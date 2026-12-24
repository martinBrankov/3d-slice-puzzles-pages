(()=>{var Si={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Mi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},ju=0,bc=1,Qu=2;var Lh=1,Dh=2,Rn=3,Qn=0,Nt=1,Pn=2,Jn=0,Yi=1,wc=2,Sc=3,Mc=4,ed=5,fi=100,td=101,nd=102,id=103,rd=104,sd=200,ad=201,od=202,ld=203,ro=204,so=205,cd=206,hd=207,ud=208,dd=209,fd=210,pd=211,md=212,gd=213,_d=214,ao=0,oo=1,lo=2,ji=3,co=4,ho=5,uo=6,fo=7,Nh=0,vd=1,xd=2,$n=0,yd=1,bd=2,wd=3,Sd=4,Md=5,Ed=6,Td=7;var Uh=300,Qi=301,er=302,po=303,mo=304,sa=306,go=1e3,mi=1001,_o=1002,Xt=1003,Ad=1004;var Kr=1005;var rn=1006,Sa=1007;var gi=1008;var Dn=1009,Oh=1010,Fh=1011,wr=1012,Pl=1013,_i=1014,In=1015,Vr=1016,Il=1017,Ll=1018,tr=1020,Vh=35902,Bh=1021,kh=1022,sn=1023,zh=1024,Gh=1025,Ki=1026,nr=1027,Wh=1028,Dl=1029,Hh=1030,Nl=1031;var Ul=1033,Ms=33776,Es=33777,Ts=33778,As=33779,vo=35840,xo=35841,yo=35842,bo=35843,wo=36196,So=37492,Mo=37496,Eo=37808,To=37809,Ao=37810,Co=37811,Ro=37812,Po=37813,Io=37814,Lo=37815,Do=37816,No=37817,Uo=37818,Oo=37819,Fo=37820,Vo=37821,Cs=36492,Bo=36494,ko=36495,Xh=36283,zo=36284,Go=36285,Wo=36286;var Ps=2300,Ho=2301,Ma=2302,Ec=2400,Tc=2401,Ac=2402;var Cd=3200,Rd=3201;var qh=0,Pd=1,Yn="",Dt="srgb",ni="srgb-linear",Ol="display-p3",aa="display-p3-linear",Is="linear",nt="srgb",Ls="rec709",Ds="p3";var Pi=7680;var Cc=519,Id=512,Ld=513,Dd=514,Yh=515,Nd=516,Ud=517,Od=518,Fd=519,Rc=35044;var Pc="300 es",Ln=2e3,Ns=2001,Nn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}},Mt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=1234567,Zi=Math.PI/180,Sr=180/Math.PI;function Ei(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mt[i&255]+Mt[i>>8&255]+Mt[i>>16&255]+Mt[i>>24&255]+"-"+Mt[e&255]+Mt[e>>8&255]+"-"+Mt[e>>16&15|64]+Mt[e>>24&255]+"-"+Mt[t&63|128]+Mt[t>>8&255]+"-"+Mt[t>>16&255]+Mt[t>>24&255]+Mt[n&255]+Mt[n>>8&255]+Mt[n>>16&255]+Mt[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function Fl(i,e){return(i%e+e)%e}function Vd(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Bd(i,e,t){return i!==e?(t-i)/(e-i):0}function vr(i,e,t){return(1-t)*i+t*e}function kd(i,e,t,n){return vr(i,e,1-Math.exp(-t*n))}function zd(i,e=1){return e-Math.abs(Fl(i,e*2)-e)}function Gd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Wd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Hd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xd(i,e){return i+Math.random()*(e-i)}function qd(i){return i*(.5-Math.random())}function Yd(i){i!==void 0&&(Ic=i);let e=Ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kd(i){return i*Zi}function Zd(i){return i*Sr}function Jd(i){return(i&i-1)===0&&i!==0}function $d(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function jd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qd(i,e,t,n,r){let s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+n)/2),h=a((e+n)/2),u=s((e-n)/2),d=a((e-n)/2),m=s((n-e)/2),g=a((n-e)/2);switch(r){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function At(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kh={DEG2RAD:Zi,RAD2DEG:Sr,generateUUID:Ei,clamp:xt,euclideanModulo:Fl,mapLinear:Vd,inverseLerp:Bd,lerp:vr,damp:kd,pingpong:zd,smoothstep:Gd,smootherstep:Wd,randInt:Hd,randFloat:Xd,randFloatSpread:qd,seededRandom:Yd,degToRad:Kd,radToDeg:Zd,isPowerOfTwo:Jd,ceilPowerOfTwo:$d,floorPowerOfTwo:jd,setQuaternionFromProperEuler:Qd,normalize:At,denormalize:Hi},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*n-a*r+e.x,this.y=s*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,r,s,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c)}set(e,t,n,r,s,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],m=n[5],g=n[8],_=r[0],f=r[3],p=r[6],M=r[1],v=r[4],b=r[7],N=r[2],P=r[5],R=r[8];return s[0]=a*_+o*M+l*N,s[3]=a*f+o*v+l*P,s[6]=a*p+o*b+l*R,s[1]=c*_+h*M+u*N,s[4]=c*f+h*v+u*P,s[7]=c*p+h*b+u*R,s[2]=d*_+m*M+g*N,s[5]=d*f+m*v+g*P,s[8]=d*p+m*b+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*s*h+n*o*l+r*s*c-r*a*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,m=c*s-a*l,g=t*u+n*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(r*c-h*n)*_,e[2]=(o*n-r*a)*_,e[3]=d*_,e[4]=(h*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,a,o){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ea.makeScale(e,t)),this}rotate(e){return this.premultiply(Ea.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ea.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ea=new Ve;function Zh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Us("canvas");return i.style.display="block",i}var Lc={};function Rs(i){i in Lc||(Lc[i]=!0,console.warn(i))}function tf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function nf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function rf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Dc=new Ve().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Nc=new Ve().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ur={[ni]:{transfer:Is,primaries:Ls,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Dt]:{transfer:nt,primaries:Ls,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[aa]:{transfer:Is,primaries:Ds,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Nc),fromReference:i=>i.applyMatrix3(Dc)},[Ol]:{transfer:nt,primaries:Ds,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Nc),fromReference:i=>i.applyMatrix3(Dc).convertLinearToSRGB()}},sf=new Set([ni,aa]),$e={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!sf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,e,t){if(this.enabled===!1||e===t||!e||!t)return i;let n=ur[e].toReference,r=ur[t].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,e){return this.convert(i,this._workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this._workingColorSpace)},getPrimaries:function(i){return ur[i].primaries},getTransfer:function(i){return i===Yn?Is:ur[i].transfer},getLuminanceCoefficients:function(i,e=this._workingColorSpace){return i.fromArray(ur[e].luminanceCoefficients)}};function Ji(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ta(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ii,Xo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ii===void 0&&(Ii=Us("canvas")),Ii.width=e.width,Ii.height=e.height;let n=Ii.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ii}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Us("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ji(s[a]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ji(t[n]/255)*255):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},af=0,Os=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Aa(r[a].image)):s.push(Aa(r[a]))}else s=Aa(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Aa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var of=0,Pt=class i extends Nn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=mi,r=mi,s=rn,a=gi,o=sn,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Ei(),this.name="",this.source=new Os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case go:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case go:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=Uh;Pt.DEFAULT_ANISOTROPY=1;var ct=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],m=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,b=(m+1)/2,N=(p+1)/2,P=(h+d)/4,R=(u+_)/4,U=(g+f)/4;return v>b&&v>N?v<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(v),r=P/n,s=R/n):b>N?b<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),n=P/r,s=U/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=R/s,r=U/s),this.set(n,r,s,t),this}let M=Math.sqrt((f-g)*(f-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(f-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qo=class extends Nn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Pt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Os(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends qo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yo=class extends Pt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,a,o){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[a+0],m=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==d||c!==m||h!==g){let f=1-o,p=l*d+c*m+h*g+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let N=Math.sqrt(v),P=Math.atan2(N,p*M);f=Math.sin(f*P)/N,o=Math.sin(o*P)/N}let b=o*M;if(l=l*f+d*b,c=c*f+m*b,h=h*f+g*b,u=u*f+_*b,f===1-o){let N=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=N,c*=N,h*=N,u*=N}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,a){let o=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[a],d=s[a+1],m=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*m-c*d,e[t+1]=l*g+h*d+c*u-o*m,e[t+2]=c*g+h*m+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(r/2),u=o(s/2),d=l(n/2),m=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"YXZ":this._x=d*h*u+c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"ZXY":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u-d*m*g;break;case"ZYX":this._x=d*h*u-c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u+d*m*g;break;case"YZX":this._x=d*h*u+c*m*g,this._y=c*m*u+d*h*g,this._z=c*h*g-d*m*u,this._w=c*h*u-d*m*g;break;case"XZY":this._x=d*h*u-c*m*g,this._y=c*m*u-d*h*g,this._z=c*h*g+d*m*u,this._w=c*h*u+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-n*c,this._z=s*h+a*c+n*l-r*o,this._w=a*h-n*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*n),h=2*(o*t-s*r),u=2*(s*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-n*l,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ca=new V,Uc=new an,on=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Qt):Qt.fromBufferAttribute(s,a),Qt.applyMatrix4(e.matrixWorld),this.expandByPoint(Qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zr.copy(n.boundingBox)),Zr.applyMatrix4(e.matrixWorld),this.union(Zr)}let r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qt),Qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Jr.subVectors(this.max,dr),Li.subVectors(e.a,dr),Di.subVectors(e.b,dr),Ni.subVectors(e.c,dr),zn.subVectors(Di,Li),Gn.subVectors(Ni,Di),ai.subVectors(Li,Ni);let t=[0,-zn.z,zn.y,0,-Gn.z,Gn.y,0,-ai.z,ai.y,zn.z,0,-zn.x,Gn.z,0,-Gn.x,ai.z,0,-ai.x,-zn.y,zn.x,0,-Gn.y,Gn.x,0,-ai.y,ai.x,0];return!Ra(t,Li,Di,Ni,Jr)||(t=[1,0,0,0,1,0,0,0,1],!Ra(t,Li,Di,Ni,Jr))?!1:($r.crossVectors(zn,Gn),t=[$r.x,$r.y,$r.z],Ra(t,Li,Di,Ni,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sn=[new V,new V,new V,new V,new V,new V,new V,new V],Qt=new V,Zr=new on,Li=new V,Di=new V,Ni=new V,zn=new V,Gn=new V,ai=new V,dr=new V,Jr=new V,$r=new V,oi=new V;function Ra(i,e,t,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){oi.fromArray(i,s);let o=r.x*Math.abs(oi.x)+r.y*Math.abs(oi.y)+r.z*Math.abs(oi.z),l=e.dot(oi),c=t.dot(oi),h=n.dot(oi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var lf=new on,fr=new V,Pa=new V,ir=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):lf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(fr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(Pa)),this.expandByPoint(fr.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Mn=new V,Ia=new V,jr=new V,Wn=new V,La=new V,Qr=new V,Da=new V,vi=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ia.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(Ia);let s=e.distanceTo(t)*.5,a=-this.direction.dot(jr),o=Wn.dot(this.direction),l=-Wn.dot(jr),c=Wn.lengthSq(),h=Math.abs(1-a*a),u,d,m,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,m=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),m=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),m=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ia).addScaledVector(jr,d),m}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);let n=Mn.dot(this.direction),r=Mn.dot(Mn)-n*n,s=e.radius*e.radius;if(r>s)return null;let a=Math.sqrt(s-r),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>r)||((o>n||n!==n)&&(n=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,r,s){La.subVectors(t,e),Qr.subVectors(n,e),Da.crossVectors(La,Qr);let a=this.direction.dot(Da),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,e);let l=o*this.direction.dot(Qr.crossVectors(Wn,Qr));if(l<0)return null;let c=o*this.direction.dot(La.cross(Wn));if(c<0||l+c>a)return null;let h=-o*Wn.dot(Da);return h<0?null:this.at(h/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,r,s,a,o,l,c,h,u,d,m,g,_,f){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,a,o,l,c,h,u,d,m,g,_,f)}set(e,t,n,r,s,a,o,l,c,h,u,d,m,g,_,f){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=m,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Ui.setFromMatrixColumn(e,0).length(),s=1/Ui.setFromMatrixColumn(e,1).length(),a=1/Ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,m=l*u,g=c*h,_=c*u;t[0]=d+_*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,m=l*u,g=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,m=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=d-_*u}else if(e.order==="XZY"){let d=a*l,m=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cf,e,hf)}lookAt(e,t,n){let r=this.elements;return Vt.subVectors(e,t),Vt.lengthSq()===0&&(Vt.z=1),Vt.normalize(),Hn.crossVectors(n,Vt),Hn.lengthSq()===0&&(Math.abs(n.z)===1?Vt.x+=1e-4:Vt.z+=1e-4,Vt.normalize(),Hn.crossVectors(n,Vt)),Hn.normalize(),es.crossVectors(Vt,Hn),r[0]=Hn.x,r[4]=es.x,r[8]=Vt.x,r[1]=Hn.y,r[5]=es.y,r[9]=Vt.y,r[2]=Hn.z,r[6]=es.z,r[10]=Vt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],m=n[13],g=n[2],_=n[6],f=n[10],p=n[14],M=n[3],v=n[7],b=n[11],N=n[15],P=r[0],R=r[4],U=r[8],W=r[12],x=r[1],w=r[5],B=r[9],J=r[13],K=r[2],ie=r[6],k=r[10],q=r[14],O=r[3],de=r[7],pe=r[11],me=r[15];return s[0]=a*P+o*x+l*K+c*O,s[4]=a*R+o*w+l*ie+c*de,s[8]=a*U+o*B+l*k+c*pe,s[12]=a*W+o*J+l*q+c*me,s[1]=h*P+u*x+d*K+m*O,s[5]=h*R+u*w+d*ie+m*de,s[9]=h*U+u*B+d*k+m*pe,s[13]=h*W+u*J+d*q+m*me,s[2]=g*P+_*x+f*K+p*O,s[6]=g*R+_*w+f*ie+p*de,s[10]=g*U+_*B+f*k+p*pe,s[14]=g*W+_*J+f*q+p*me,s[3]=M*P+v*x+b*K+N*O,s[7]=M*R+v*w+b*ie+N*de,s[11]=M*U+v*B+b*k+N*pe,s[15]=M*W+v*J+b*q+N*me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],m=e[14],g=e[3],_=e[7],f=e[11],p=e[15];return g*(+s*l*u-r*c*u-s*o*d+n*c*d+r*o*m-n*l*m)+_*(+t*l*m-t*c*d+s*a*d-r*a*m+r*c*h-s*l*h)+f*(+t*c*u-t*o*m-s*a*u+n*a*m+s*o*h-n*c*h)+p*(-r*o*h-t*l*u+t*o*d+r*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],m=e[11],g=e[12],_=e[13],f=e[14],p=e[15],M=u*f*c-_*d*c+_*l*m-o*f*m-u*l*p+o*d*p,v=g*d*c-h*f*c-g*l*m+a*f*m+h*l*p-a*d*p,b=h*_*c-g*u*c+g*o*m-a*_*m-h*o*p+a*u*p,N=g*u*l-h*_*l-g*o*d+a*_*d+h*o*f-a*u*f,P=t*M+n*v+r*b+s*N;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/P;return e[0]=M*R,e[1]=(_*d*s-u*f*s-_*r*m+n*f*m+u*r*p-n*d*p)*R,e[2]=(o*f*s-_*l*s+_*r*c-n*f*c-o*r*p+n*l*p)*R,e[3]=(u*l*s-o*d*s-u*r*c+n*d*c+o*r*m-n*l*m)*R,e[4]=v*R,e[5]=(h*f*s-g*d*s+g*r*m-t*f*m-h*r*p+t*d*p)*R,e[6]=(g*l*s-a*f*s-g*r*c+t*f*c+a*r*p-t*l*p)*R,e[7]=(a*d*s-h*l*s+h*r*c-t*d*c-a*r*m+t*l*m)*R,e[8]=b*R,e[9]=(g*u*s-h*_*s-g*n*m+t*_*m+h*n*p-t*u*p)*R,e[10]=(a*_*s-g*o*s+g*n*c-t*_*c-a*n*p+t*o*p)*R,e[11]=(h*o*s-a*u*s-h*n*c+t*u*c+a*n*m-t*o*m)*R,e[12]=N*R,e[13]=(h*_*r-g*u*r+g*n*d-t*_*d-h*n*f+t*u*f)*R,e[14]=(g*o*r-a*_*r-g*n*l+t*_*l+a*n*f-t*o*f)*R,e[15]=(a*u*r-h*o*r+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+n,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+n,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,a){return this.set(1,n,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,m=s*h,g=s*u,_=a*h,f=a*u,p=o*u,M=l*c,v=l*h,b=l*u,N=n.x,P=n.y,R=n.z;return r[0]=(1-(_+p))*N,r[1]=(m+b)*N,r[2]=(g-v)*N,r[3]=0,r[4]=(m-b)*P,r[5]=(1-(d+p))*P,r[6]=(f+M)*P,r[7]=0,r[8]=(g+v)*R,r[9]=(f-M)*R,r[10]=(1-(d+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Ui.set(r[0],r[1],r[2]).length(),a=Ui.set(r[4],r[5],r[6]).length(),o=Ui.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],en.copy(this);let c=1/s,h=1/a,u=1/o;return en.elements[0]*=c,en.elements[1]*=c,en.elements[2]*=c,en.elements[4]*=h,en.elements[5]*=h,en.elements[6]*=h,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,t.setFromRotationMatrix(en),n.x=s,n.y=a,n.z=o,this}makePerspective(e,t,n,r,s,a,o=Ln){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),m,g;if(o===Ln)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ns)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,a,o=Ln){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(a-s),d=(t+e)*c,m=(n+r)*h,g,_;if(o===Ln)g=(a+s)*u,_=-2*u;else if(o===Ns)g=s*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ui=new V,en=new rt,cf=new V(0,0,0),hf=new V(1,1,1),Hn=new V,es=new V,Vt=new V,Oc=new rt,Fc=new an,fn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fn.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,Vc=new V,Oi=new an,En=new rt,ts=new V,pr=new V,df=new V,ff=new an,Bc=new V(1,0,0),kc=new V(0,1,0),zc=new V(0,0,1),Gc={type:"added"},pf={type:"removed"},Fi={type:"childadded",child:null},Na={type:"childremoved",child:null},Tt=class i extends Nn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new fn,n=new an,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ve}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(e,t){return Oi.setFromAxisAngle(e,t),this.quaternion.premultiply(Oi),this}rotateX(e){return this.rotateOnAxis(Bc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(zc,e)}translateOnAxis(e,t){return Vc.copy(e).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ts.copy(e):ts.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(pr,ts,this.up):En.lookAt(ts,pr,this.up),this.quaternion.setFromRotationMatrix(En),r&&(En.extractRotation(r.matrixWorld),Oi.setFromRotationMatrix(En),this.quaternion.premultiply(Oi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(pf),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gc),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,e,df),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,ff,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new V(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=new V,Tn=new V,Ua=new V,An=new V,Vi=new V,Bi=new V,Wc=new V,Oa=new V,Fa=new V,Va=new V,Ba=new ct,ka=new ct,za=new ct,Kn=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),tn.subVectors(e,t),r.cross(tn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){tn.subVectors(r,t),Tn.subVectors(n,t),Ua.subVectors(e,t);let a=tn.dot(tn),o=tn.dot(Tn),l=tn.dot(Ua),c=Tn.dot(Tn),h=Tn.dot(Ua),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;let d=1/u,m=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,r,s,a,o,l){return this.getBarycoord(e,t,n,r,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,r,s,a){return Ba.setScalar(0),ka.setScalar(0),za.setScalar(0),Ba.fromBufferAttribute(e,t),ka.fromBufferAttribute(e,n),za.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ba,s.x),a.addScaledVector(ka,s.y),a.addScaledVector(za,s.z),a}static isFrontFacing(e,t,n,r){return tn.subVectors(n,t),Tn.subVectors(e,t),tn.cross(Tn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return tn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),tn.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,a,o;Vi.subVectors(r,n),Bi.subVectors(s,n),Oa.subVectors(e,n);let l=Vi.dot(Oa),c=Bi.dot(Oa);if(l<=0&&c<=0)return t.copy(n);Fa.subVectors(e,r);let h=Vi.dot(Fa),u=Bi.dot(Fa);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Vi,a);Va.subVectors(e,s);let m=Vi.dot(Va),g=Bi.dot(Va);if(g>=0&&m<=g)return t.copy(s);let _=m*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Bi,o);let f=h*g-m*u;if(f<=0&&u-h>=0&&m-g>=0)return Wc.subVectors(s,r),o=(u-h)/(u-h+(m-g)),t.copy(r).addScaledVector(Wc,o);let p=1/(f+_+d);return a=_*p,o=d*p,t.copy(n).addScaledVector(Vi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=$e.workingColorSpace){if(e=Fl(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,a=2*n-s;this.r=Ga(a,s,e+1/3),this.g=Ga(a,s,e),this.b=Ga(a,s,e-1/3)}return $e.toWorkingColorSpace(this,r),this}setStyle(e,t=Dt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=Jh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return $e.fromWorkingColorSpace(Et.copy(this),e),Math.round(xt(Et.r*255,0,255))*65536+Math.round(xt(Et.g*255,0,255))*256+Math.round(xt(Et.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Et.copy(this),t);let n=Et.r,r=Et.g,s=Et.b,a=Math.max(n,r,s),o=Math.min(n,r,s),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Dt){$e.fromWorkingColorSpace(Et.copy(this),e);let t=Et.r,n=Et.g,r=Et.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(ns);let n=vr(Xn.h,ns.h,t),r=vr(Xn.s,ns.s,t),s=vr(Xn.l,ns.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Et=new We;We.NAMES=Jh;var mf=0,ei=class extends Nn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Yi,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ro,this.blendDst=so,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ro&&(n.blendSrc=this.blendSrc),this.blendDst!==so&&(n.blendDst=this.blendDst),this.blendEquation!==fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let a=[];for(let o in s){let l=s[o];delete l.metadata,a.push(l)}return a}if(t){let s=r(e.textures),a=r(e.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Vs=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new V,is=new he,qt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)is.fromBufferAttribute(this,t),is.applyMatrix3(e),this.setXY(t,is.x,is.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=At(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=At(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=At(t,this.array),n=At(n,this.array),r=At(r,this.array),s=At(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rc&&(e.usage=this.usage),e}};var Bs=class extends qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ks=class extends qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends qt{constructor(e,t,n){super(new Float32Array(e),t,n)}},gf=0,Ht=new rt,Wa=new Tt,ki=new V,Bt=new on,mr=new on,vt=new V,Kt=class i extends Nn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?ks:Bs)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ve().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ht.makeRotationFromQuaternion(e),this.applyMatrix4(Ht),this}rotateX(e){return Ht.makeRotationX(e),this.applyMatrix4(Ht),this}rotateY(e){return Ht.makeRotationY(e),this.applyMatrix4(Ht),this}rotateZ(e){return Ht.makeRotationZ(e),this.applyMatrix4(Ht),this}translate(e,t,n){return Ht.makeTranslation(e,t,n),this.applyMatrix4(Ht),this}scale(e,t,n){return Ht.makeScale(e,t,n),this.applyMatrix4(Ht),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let s=e[n];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new yt(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Bt.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ir);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){let o=t[s];mr.setFromBufferAttribute(o),this.morphTargetsRelative?(vt.addVectors(Bt.min,mr.min),Bt.expandByPoint(vt),vt.addVectors(Bt.max,mr.max),Bt.expandByPoint(vt)):(Bt.expandByPoint(mr.min),Bt.expandByPoint(mr.max))}Bt.getCenter(n);let r=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){let o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vt.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(e,c),vt.add(ki)),r=Math.max(r,n.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let U=0;U<n.count;U++)o[U]=new V,l[U]=new V;let c=new V,h=new V,u=new V,d=new he,m=new he,g=new he,_=new V,f=new V;function p(U,W,x){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,W),u.fromBufferAttribute(n,x),d.fromBufferAttribute(s,U),m.fromBufferAttribute(s,W),g.fromBufferAttribute(s,x),h.sub(c),u.sub(c),m.sub(d),g.sub(d);let w=1/(m.x*g.y-g.x*m.y);isFinite(w)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(w),f.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(w),o[U].add(_),o[W].add(_),o[x].add(_),l[U].add(f),l[W].add(f),l[x].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,W=M.length;U<W;++U){let x=M[U],w=x.start,B=x.count;for(let J=w,K=w+B;J<K;J+=3)p(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let v=new V,b=new V,N=new V,P=new V;function R(U){N.fromBufferAttribute(r,U),P.copy(N);let W=o[U];v.copy(W),v.sub(N.multiplyScalar(N.dot(W))).normalize(),b.crossVectors(P,W);let w=b.dot(l[U])<0?-1:1;a.setXYZW(U,v.x,v.y,v.z,w)}for(let U=0,W=M.length;U<W;++U){let x=M[U],w=x.start,B=x.count;for(let J=w,K=w+B;J<K;J+=3)R(e.getX(J+0)),R(e.getX(J+1)),R(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new V,s=new V,a=new V,o=new V,l=new V,c=new V,h=new V,u=new V;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),m=0,g=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[m++]}return new qt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let o in r){let l=r[o],c=e(l,n);t.setAttribute(o,c)}let s=this.morphAttributes;for(let o in s){let l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],m=e(d,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,m=u.length;d<m;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hc=new rt,li=new vi,rs=new ir,Xc=new V,ss=new V,as=new V,os=new V,Ha=new V,ls=new V,qc=new V,cs=new V,Rt=class extends Tt{constructor(e=new Kt,t=new Vs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(s&&o){ls.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=o[l],u=s[l];h!==0&&(Ha.fromBufferAttribute(u,e),a?ls.addScaledVector(Ha,h):ls.addScaledVector(Ha.sub(t),h))}t.add(ls)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere),rs.applyMatrix4(s),li.copy(e.ray).recast(e.near),!(rs.containsPoint(li.origin)===!1&&(li.intersectSphere(rs,Xc)===null||li.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(Hc.copy(s).invert(),li.copy(e.ray).applyMatrix4(Hc),!(n.boundingBox!==null&&li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,li)))}_computeIntersections(e,t,n){let r,s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),v=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let b=M,N=v;b<N;b+=3){let P=o.getX(b),R=o.getX(b+1),U=o.getX(b+2);r=hs(this,p,e,n,c,h,u,P,R,U),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let M=o.getX(f),v=o.getX(f+1),b=o.getX(f+2);r=hs(this,a,e,n,c,h,u,M,v,b),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let f=d[g],p=a[f.materialIndex],M=Math.max(f.start,m.start),v=Math.min(l.count,Math.min(f.start+f.count,m.start+m.count));for(let b=M,N=v;b<N;b+=3){let P=b,R=b+1,U=b+2;r=hs(this,p,e,n,c,h,u,P,R,U),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let f=g,p=_;f<p;f+=3){let M=f,v=f+1,b=f+2;r=hs(this,a,e,n,c,h,u,M,v,b),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}};function _f(i,e,t,n,r,s,a,o){let l;if(e.side===Nt?l=n.intersectTriangle(a,s,r,!0,o):l=n.intersectTriangle(r,s,a,e.side===Qn,o),l===null)return null;cs.copy(o),cs.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cs);return c<t.near||c>t.far?null:{distance:c,point:cs.clone(),object:i}}function hs(i,e,t,n,r,s,a,o,l,c){i.getVertexPosition(o,ss),i.getVertexPosition(l,as),i.getVertexPosition(c,os);let h=_f(i,e,t,n,ss,as,os,qc);if(h){let u=new V;Kn.getBarycoord(qc,ss,as,os,u),r&&(h.uv=Kn.getInterpolatedAttribute(r,o,l,c,u,new he)),s&&(h.uv1=Kn.getInterpolatedAttribute(s,o,l,c,u,new he)),a&&(h.normal=Kn.getInterpolatedAttribute(a,o,l,c,u,new V),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new V,materialIndex:0};Kn.getNormal(ss,as,os,d.normal),h.face=d,h.barycoord=u}return h}var Er=class i extends Kt{constructor(e=1,t=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};let o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,s,0),g("z","y","x",1,-1,n,t,-e,a,s,1),g("x","z","y",1,1,e,n,t,r,a,2),g("x","z","y",1,-1,e,n,-t,r,a,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(_,f,p,M,v,b,N,P,R,U,W){let x=b/R,w=N/U,B=b/2,J=N/2,K=P/2,ie=R+1,k=U+1,q=0,O=0,de=new V;for(let pe=0;pe<k;pe++){let me=pe*w-J;for(let De=0;De<ie;De++){let Ne=De*x-B;de[_]=Ne*M,de[f]=me*v,de[p]=K,c.push(de.x,de.y,de.z),de[_]=0,de[f]=0,de[p]=P>0?1:-1,h.push(de.x,de.y,de.z),u.push(De/R),u.push(1-pe/U),q+=1}}for(let pe=0;pe<U;pe++)for(let me=0;me<R;me++){let De=d+me+ie*pe,Ne=d+me+ie*(pe+1),D=d+(me+1)+ie*(pe+1),I=d+(me+1)+ie*pe;l.push(De,Ne,I),l.push(Ne,D,I),O+=6}o.addGroup(m,O,W),m+=O,d+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ct(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let r in n)e[r]=n[r]}return e}function vf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var xf={clone:rr,merge:Ct},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},zs=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qn=new V,Yc=new he,Kc=new he,kt=class extends zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Sr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(Zi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,Yc,Kc),t.subVectors(Kc,Yc)}setViewOffset(e,t,n,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*n/c,r*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zi=-90,Gi=1,Ko=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(zi,Gi,e,t);r.layers=this.layers,this.add(r);let s=new kt(zi,Gi,e,t);s.layers=this.layers,this.add(s);let a=new kt(zi,Gi,e,t);a.layers=this.layers,this.add(a);let o=new kt(zi,Gi,e,t);o.layers=this.layers,this.add(o);let l=new kt(zi,Gi,e,t);l.layers=this.layers,this.add(l);let c=new kt(zi,Gi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,a,o,l]=t;for(let c of t)this.remove(c);if(e===Ln)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ns)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gs=class extends Pt{constructor(e,t,n,r,s,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Qi,super(e,t,n,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Zo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Gs(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Er(5,5,5),s=new pn({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nt,blending:Jn});s.uniforms.tEquirect.value=t;let a=new Rt(r,s),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=rn),new Ko(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,r);e.setRenderTarget(s)}},Xa=new V,wf=new V,Sf=new Ve,nn=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Xa.subVectors(n,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Xa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sf.getNormalMatrix(e),r=this.coplanarPoint(Xa).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ci=new ir,us=new V,Tr=class{constructor(e=new nn,t=new nn,n=new nn,r=new nn,s=new nn,a=new nn){this.planes=[e,t,n,r,s,a]}set(e,t,n,r,s,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ln){let n=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],m=r[8],g=r[9],_=r[10],f=r[11],p=r[12],M=r[13],v=r[14],b=r[15];if(n[0].setComponents(l-s,d-c,f-m,b-p).normalize(),n[1].setComponents(l+s,d+c,f+m,b+p).normalize(),n[2].setComponents(l+a,d+h,f+g,b+M).normalize(),n[3].setComponents(l-a,d-h,f-g,b-M).normalize(),n[4].setComponents(l-o,d-u,f-_,b-v).normalize(),t===Ln)n[5].setComponents(l+o,d+u,f+_,b+v).normalize();else if(t===Ns)n[5].setComponents(o,u,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(us.x=r.normal.x>0?e.max.x:e.min.x,us.y=r.normal.y>0?e.max.y:e.min.y,us.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(us)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let i=null,e=!1,t=null,n=null;function r(s,a){t(s,a),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Mf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<u.length;m++){let g=u[d],_=u[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let m=0,g=u.length;m<g;m++){let _=u[m];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Ar=class i extends Kt{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,a=t/2,o=Math.floor(n),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,m=[],g=[],_=[],f=[];for(let p=0;p<h;p++){let M=p*d-a;for(let v=0;v<c;v++){let b=v*u-s;g.push(b,-M,0),_.push(0,0,1),f.push(v/o),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,b=M+c*(p+1),N=M+1+c*(p+1),P=M+1+c*p;m.push(v,b,P),m.push(b,N,P)}this.setIndex(m),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(_,3)),this.setAttribute("uv",new yt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ef=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tf=`#ifdef USE_ALPHAHASH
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
#endif`,Af=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,If=`#ifdef USE_AOMAP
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
#endif`,Lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Df=`#ifdef USE_BATCHING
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
#endif`,Nf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Bf=`#ifdef USE_BUMPMAP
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Jf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",np=`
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
}`,ip=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sp=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,vp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xp=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Sp=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ap=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ip=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Np=`#if defined( USE_POINTS_UV )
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
#endif`,Up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,em=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,im=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,am=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cm=`float getShadowMask() {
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
}`,hm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_m=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#ifdef USE_TRANSMISSION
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Em=`uniform sampler2D t2D;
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Am=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`#include <common>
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
}`,Im=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lm=`#define DISTANCE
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
}`,Dm=`#define DISTANCE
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
}`,Nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Um=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Bm=`uniform vec3 diffuse;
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
}`,km=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Gm=`#define MATCAP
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
}`,Wm=`#define MATCAP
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
}`,Hm=`#define NORMAL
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
}`,Xm=`#define NORMAL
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
}`,qm=`#define PHONG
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
}`,Ym=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Zm=`#define STANDARD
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
}`,Jm=`#define TOON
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
}`,$m=`#define TOON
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
}`,jm=`uniform float size;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 color;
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
}`,n0=`uniform float rotation;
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
}`,i0=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Ef,alphahash_pars_fragment:Tf,alphamap_fragment:Af,alphamap_pars_fragment:Cf,alphatest_fragment:Rf,alphatest_pars_fragment:Pf,aomap_fragment:If,aomap_pars_fragment:Lf,batching_pars_vertex:Df,batching_vertex:Nf,begin_vertex:Uf,beginnormal_vertex:Of,bsdfs:Ff,iridescence_fragment:Vf,bumpmap_pars_fragment:Bf,clipping_planes_fragment:kf,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Gf,clipping_planes_vertex:Wf,color_fragment:Hf,color_pars_fragment:Xf,color_pars_vertex:qf,color_vertex:Yf,common:Kf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:Jf,displacementmap_pars_vertex:$f,displacementmap_vertex:jf,emissivemap_fragment:Qf,emissivemap_pars_fragment:ep,colorspace_fragment:tp,colorspace_pars_fragment:np,envmap_fragment:ip,envmap_common_pars_fragment:rp,envmap_pars_fragment:sp,envmap_pars_vertex:ap,envmap_physical_pars_fragment:_p,envmap_vertex:op,fog_vertex:lp,fog_pars_vertex:cp,fog_fragment:hp,fog_pars_fragment:up,gradientmap_pars_fragment:dp,lightmap_pars_fragment:fp,lights_lambert_fragment:pp,lights_lambert_pars_fragment:mp,lights_pars_begin:gp,lights_toon_fragment:vp,lights_toon_pars_fragment:xp,lights_phong_fragment:yp,lights_phong_pars_fragment:bp,lights_physical_fragment:wp,lights_physical_pars_fragment:Sp,lights_fragment_begin:Mp,lights_fragment_maps:Ep,lights_fragment_end:Tp,logdepthbuf_fragment:Ap,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Pp,map_fragment:Ip,map_pars_fragment:Lp,map_particle_fragment:Dp,map_particle_pars_fragment:Np,metalnessmap_fragment:Up,metalnessmap_pars_fragment:Op,morphinstance_vertex:Fp,morphcolor_vertex:Vp,morphnormal_vertex:Bp,morphtarget_pars_vertex:kp,morphtarget_vertex:zp,normal_fragment_begin:Gp,normal_fragment_maps:Wp,normal_pars_fragment:Hp,normal_pars_vertex:Xp,normal_vertex:qp,normalmap_pars_fragment:Yp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:Jp,iridescence_pars_fragment:$p,opaque_fragment:jp,packing:Qp,premultiplied_alpha_fragment:em,project_vertex:tm,dithering_fragment:nm,dithering_pars_fragment:im,roughnessmap_fragment:rm,roughnessmap_pars_fragment:sm,shadowmap_pars_fragment:am,shadowmap_pars_vertex:om,shadowmap_vertex:lm,shadowmask_pars_fragment:cm,skinbase_vertex:hm,skinning_pars_vertex:um,skinning_vertex:dm,skinnormal_vertex:fm,specularmap_fragment:pm,specularmap_pars_fragment:mm,tonemapping_fragment:gm,tonemapping_pars_fragment:_m,transmission_fragment:vm,transmission_pars_fragment:xm,uv_pars_fragment:ym,uv_pars_vertex:bm,uv_vertex:wm,worldpos_vertex:Sm,background_vert:Mm,background_frag:Em,backgroundCube_vert:Tm,backgroundCube_frag:Am,cube_vert:Cm,cube_frag:Rm,depth_vert:Pm,depth_frag:Im,distanceRGBA_vert:Lm,distanceRGBA_frag:Dm,equirect_vert:Nm,equirect_frag:Um,linedashed_vert:Om,linedashed_frag:Fm,meshbasic_vert:Vm,meshbasic_frag:Bm,meshlambert_vert:km,meshlambert_frag:zm,meshmatcap_vert:Gm,meshmatcap_frag:Wm,meshnormal_vert:Hm,meshnormal_frag:Xm,meshphong_vert:qm,meshphong_frag:Ym,meshphysical_vert:Km,meshphysical_frag:Zm,meshtoon_vert:Jm,meshtoon_frag:$m,points_vert:jm,points_frag:Qm,shadow_vert:e0,shadow_frag:t0,sprite_vert:n0,sprite_frag:i0},xe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},dn={basic:{uniforms:Ct([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Ct([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Ct([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Ct([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Ct([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new We(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Ct([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Ct([xe.points,xe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Ct([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Ct([xe.common,xe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Ct([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Ct([xe.sprite,xe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:Ct([xe.common,xe.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:Ct([xe.lights,xe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};dn.physical={uniforms:Ct([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var ds={r:0,b:0,g:0},hi=new fn,r0=new rt;function s0(i,e,t,n,r,s,a){let o=new We(0),l=s===!0?0:1,c,h,u=null,d=0,m=null;function g(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function _(M){let v=!1,b=g(M);b===null?p(o,l):b&&b.isColor&&(p(b,1),v=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(M,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===sa)?(h===void 0&&(h=new Rt(new Er(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:rr(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),hi.copy(v.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(hi)),h.material.toneMapped=$e.getTransfer(b.colorSpace)!==nt,(u!==b||d!==b.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,m=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Rt(new Ar(2,2),new pn({name:"BackgroundMaterial",uniforms:rr(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=$e.getTransfer(b.colorSpace)!==nt,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,m=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(ds,$h(i)),n.buffers.color.setClear(ds.r,ds.g,ds.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(M,v=1){o.set(M),l=v,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:f}}function a0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,a=!1;function o(x,w,B,J,K){let ie=!1,k=u(J,B,w);s!==k&&(s=k,c(s.object)),ie=m(x,J,B,K),ie&&g(x,J,B,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ie||a)&&(a=!1,b(x,w,B,J),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,w,B){let J=B.wireframe===!0,K=n[x.id];K===void 0&&(K={},n[x.id]=K);let ie=K[w.id];ie===void 0&&(ie={},K[w.id]=ie);let k=ie[J];return k===void 0&&(k=d(l()),ie[J]=k),k}function d(x){let w=[],B=[],J=[];for(let K=0;K<t;K++)w[K]=0,B[K]=0,J[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:B,attributeDivisors:J,object:x,attributes:{},index:null}}function m(x,w,B,J){let K=s.attributes,ie=w.attributes,k=0,q=B.getAttributes();for(let O in q)if(q[O].location>=0){let pe=K[O],me=ie[O];if(me===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(me=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(me=x.instanceColor)),pe===void 0||pe.attribute!==me||me&&pe.data!==me.data)return!0;k++}return s.attributesNum!==k||s.index!==J}function g(x,w,B,J){let K={},ie=w.attributes,k=0,q=B.getAttributes();for(let O in q)if(q[O].location>=0){let pe=ie[O];pe===void 0&&(O==="instanceMatrix"&&x.instanceMatrix&&(pe=x.instanceMatrix),O==="instanceColor"&&x.instanceColor&&(pe=x.instanceColor));let me={};me.attribute=pe,pe&&pe.data&&(me.data=pe.data),K[O]=me,k++}s.attributes=K,s.attributesNum=k,s.index=J}function _(){let x=s.newAttributes;for(let w=0,B=x.length;w<B;w++)x[w]=0}function f(x){p(x,0)}function p(x,w){let B=s.newAttributes,J=s.enabledAttributes,K=s.attributeDivisors;B[x]=1,J[x]===0&&(i.enableVertexAttribArray(x),J[x]=1),K[x]!==w&&(i.vertexAttribDivisor(x,w),K[x]=w)}function M(){let x=s.newAttributes,w=s.enabledAttributes;for(let B=0,J=w.length;B<J;B++)w[B]!==x[B]&&(i.disableVertexAttribArray(B),w[B]=0)}function v(x,w,B,J,K,ie,k){k===!0?i.vertexAttribIPointer(x,w,B,K,ie):i.vertexAttribPointer(x,w,B,J,K,ie)}function b(x,w,B,J){_();let K=J.attributes,ie=B.getAttributes(),k=w.defaultAttributeValues;for(let q in ie){let O=ie[q];if(O.location>=0){let de=K[q];if(de===void 0&&(q==="instanceMatrix"&&x.instanceMatrix&&(de=x.instanceMatrix),q==="instanceColor"&&x.instanceColor&&(de=x.instanceColor)),de!==void 0){let pe=de.normalized,me=de.itemSize,De=e.get(de);if(De===void 0)continue;let Ne=De.buffer,D=De.type,I=De.bytesPerElement,C=D===i.INT||D===i.UNSIGNED_INT||de.gpuType===Pl;if(de.isInterleavedBufferAttribute){let S=de.data,Q=S.stride,se=de.offset;if(S.isInstancedInterleavedBuffer){for(let $=0;$<O.locationSize;$++)p(O.location+$,S.meshPerAttribute);x.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=S.meshPerAttribute*S.count)}else for(let $=0;$<O.locationSize;$++)f(O.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let $=0;$<O.locationSize;$++)v(O.location+$,me/O.locationSize,D,pe,Q*I,(se+me/O.locationSize*$)*I,C)}else{if(de.isInstancedBufferAttribute){for(let S=0;S<O.locationSize;S++)p(O.location+S,de.meshPerAttribute);x.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let S=0;S<O.locationSize;S++)f(O.location+S);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let S=0;S<O.locationSize;S++)v(O.location+S,me/O.locationSize,D,pe,me*I,me/O.locationSize*S*I,C)}}else if(k!==void 0){let pe=k[q];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(O.location,pe);break;case 3:i.vertexAttrib3fv(O.location,pe);break;case 4:i.vertexAttrib4fv(O.location,pe);break;default:i.vertexAttrib1fv(O.location,pe)}}}}M()}function N(){U();for(let x in n){let w=n[x];for(let B in w){let J=w[B];for(let K in J)h(J[K].object),delete J[K];delete w[B]}delete n[x]}}function P(x){if(n[x.id]===void 0)return;let w=n[x.id];for(let B in w){let J=w[B];for(let K in J)h(J[K].object),delete J[K];delete w[B]}delete n[x.id]}function R(x){for(let w in n){let B=n[w];if(B[x.id]===void 0)continue;let J=B[x.id];for(let K in J)h(J[K].object),delete J[K];delete B[x.id]}}function U(){W(),a=!0,s!==r&&(s=r,c(s.object))}function W(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:W,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:f,disableUnusedAttributes:M}}function o0(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,d){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_];for(let _=0;_<d.length;_++)t.update(g,n,d[_])}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function l0(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==sn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let U=R===Vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Dn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!U)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control");if(d===!0){let R=e.get("EXT_clip_control");R.clipControlEXT(R.LOWER_LEFT_EXT,R.ZERO_TO_ONE_EXT)}let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:N,maxSamples:P}}function c0(i){let e=this,t=null,n=0,r=!1,s=!1,a=new nn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let m=u.length!==0||d||n!==0||r;return r=d,n=u.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,m){let g=u.clippingPlanes,_=u.clipIntersection,f=u.clipShadows,p=i.get(u);if(!r||g===null||g.length===0||s&&!f)s?h(null):c();else{let M=s?0:n,v=M*4,b=p.clippingState||null;l.value=b,b=h(g,d,v,m);for(let N=0;N!==v;++N)b[N]=t[N];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,m,g){let _=u!==null?u.length:0,f=null;if(_!==0){if(f=l.value,g!==!0||f===null){let p=m+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<p)&&(f=new Float32Array(p));for(let v=0,b=m;v!==_;++v,b+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(f,b),f[b+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function h0(i){let e=new WeakMap;function t(a,o){return o===po?a.mapping=Qi:o===mo&&(a.mapping=er),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===po||o===mo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){let o=a.target;o.removeEventListener("dispose",r);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var xi=class extends zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,a=n+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Xi=4,Zc=[.125,.215,.35,.446,.526,.582],pi=20,qa=new xi,Jc=new We,Ya=null,Ka=0,Za=0,Ja=!1,di=(1+Math.sqrt(5))/2,Wi=1/di,$c=[new V(-di,Wi,0),new V(di,Wi,0),new V(-Wi,0,di),new V(Wi,0,di),new V(0,di,-Wi),new V(0,di,Wi),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Ws=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,Ka,Za),this._renderer.xr.enabled=Ja,e.scissorTest=!1,fs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),Ka=this._renderer.getActiveCubeFace(),Za=this._renderer.getActiveMipmapLevel(),Ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Vr,format:sn,colorSpace:ni,depthBuffer:!1},r=jc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jc(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=u0(s)),this._blurMaterial=d0(s,e,t)}return r}_compileMaterial(e){let t=new Rt(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,r){let o=new kt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Jc),h.toneMapping=$n,h.autoClear=!1;let m=new Vs({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),g=new Rt(new Er,m),_=!1,f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,_=!0):(m.color.copy(Jc),_=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let v=this._cubeSize;fs(r,M*v,p>2?v:0,v,v),h.setRenderTarget(r),_&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=f}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Qi||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());let s=r?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;fs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,qa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=$c[(r-s-1)%$c.length];this._blur(e,s-1,s,a,o)}t.autoClear=n}_blur(e,t,n,r,s){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,"latitudinal",s),this._halfBlur(a,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*pi-1),_=s/g,f=isFinite(s)?1+Math.floor(h*_):pi;f>pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${pi}`);let p=[],M=0;for(let R=0;R<pi;++R){let U=R/_,W=Math.exp(-U*U/2);p.push(W),R===0?M+=W:R<f&&(M+=2*W)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;d.envMap.value=e.texture,d.samples.value=f,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let b=this._sizeLods[r],N=3*b*(r>v-Xi?r-v+Xi:0),P=4*(this._cubeSize-b);fs(t,N,P,3*b,2*b),l.setRenderTarget(t),l.render(u,qa)}};function u0(i){let e=[],t=[],n=[],r=i,s=i-Xi+1+Zc.length;for(let a=0;a<s;a++){let o=Math.pow(2,r);t.push(o);let l=1/o;a>i-Xi?l=Zc[a-i+Xi-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,_=3,f=2,p=1,M=new Float32Array(_*g*m),v=new Float32Array(f*g*m),b=new Float32Array(p*g*m);for(let P=0;P<m;P++){let R=P%3*2/3-1,U=P>2?0:-1,W=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];M.set(W,_*g*P),v.set(d,f*g*P);let x=[P,P,P,P,P,P];b.set(x,p*g*P)}let N=new Kt;N.setAttribute("position",new qt(M,_)),N.setAttribute("uv",new qt(v,f)),N.setAttribute("faceIndex",new qt(b,p)),e.push(N),r>Xi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jc(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=sa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function d0(i,e,t){let n=new Float32Array(pi),r=new V(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Qc(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function eh(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function f0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===po||l===mo,h=l===Qi||l===er;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ws(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&r(m)?(t===null&&(t=new Ws(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",s),u.texture):null}}}return o}function r(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function s(o){let l=o.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function p0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Rs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function m0(i,e,t,n){let r={},s=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let f=0,p=_.length;f<p;f++)e.remove(_[f])}d.removeEventListener("dispose",a),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let _=m[g];for(let f=0,p=_.length;f<p;f++)e.update(_[f],i.ARRAY_BUFFER)}}function c(u){let d=[],m=u.index,g=u.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let v=0,b=M.length;v<b;v+=3){let N=M[v+0],P=M[v+1],R=M[v+2];d.push(N,P,P,R,R,N)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,b=M.length/3-1;v<b;v+=3){let N=v+0,P=v+1,R=v+2;d.push(N,P,P,R,R,N)}}else return;let f=new(Zh(d)?ks:Bs)(d,1);f.version=_;let p=s.get(u);p&&e.remove(p),s.set(u,f)}function h(u){let d=s.get(u);if(d){let m=u.index;m!==null&&d.version<m.version&&c(u)}else c(u);return s.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function g0(i,e,t){let n;function r(d){n=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*a),t.update(m,n,1)}function c(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,s,d*a,g),t.update(m,n,g))}function h(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,g);let f=0;for(let p=0;p<g;p++)f+=m[p];t.update(f,n,1)}function u(d,m,g,_){if(g===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<d.length;p++)c(d[p]/a,m[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=m[M];for(let M=0;M<_.length;M++)t.update(p,n,_[M])}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function _0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(s/3);break;case i.LINES:t.lines+=o*(s/2);break;case i.LINE_STRIP:t.lines+=o*(s-1);break;case i.LINE_LOOP:t.lines+=o*s;break;case i.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function v0(i,e,t){let n=new WeakMap,r=new ct;function s(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let W=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;m===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let b=o.attributes.position.count*v,N=1;b>e.maxTextureSize&&(N=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*N*4*u),R=new Fs(P,b,N,u);R.type=In,R.needsUpdate=!0;let U=v*4;for(let x=0;x<u;x++){let w=f[x],B=p[x],J=M[x],K=b*N*4*x;for(let ie=0;ie<w.count;ie++){let k=ie*U;m===!0&&(r.fromBufferAttribute(w,ie),P[K+k+0]=r.x,P[K+k+1]=r.y,P[K+k+2]=r.z,P[K+k+3]=0),g===!0&&(r.fromBufferAttribute(B,ie),P[K+k+4]=r.x,P[K+k+5]=r.y,P[K+k+6]=r.z,P[K+k+7]=0),_===!0&&(r.fromBufferAttribute(J,ie),P[K+k+8]=r.x,P[K+k+9]=r.y,P[K+k+10]=r.z,P[K+k+11]=J.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new he(b,N)},n.set(o,d),o.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function x0(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function a(){r=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}var Hs=class extends Pt{constructor(e,t,n,r,s,a,o,l,c,h=Ki){if(h!==Ki&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=_i),n===void 0&&h===nr&&(n=tr),super(null,r,s,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qh=new Pt,th=new Hs(1,1),eu=new Fs,tu=new Yo,nu=new Gs,nh=[],ih=[],rh=new Float32Array(16),sh=new Float32Array(9),ah=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=nh[r];if(s===void 0&&(s=new Float32Array(r),nh[r]=s),e!==0){n.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(s,o)}return s}function pt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oa(i,e){let t=ih[e];t===void 0&&(t=new Int32Array(e),ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function y0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2fv(this.addr,e),mt(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pt(t,e))return;i.uniform3fv(this.addr,e),mt(t,e)}}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4fv(this.addr,e),mt(t,e)}}function M0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;ah.set(n),i.uniformMatrix2fv(this.addr,!1,ah),mt(t,n)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;sh.set(n),i.uniformMatrix3fv(this.addr,!1,sh),mt(t,n)}}function T0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mt(t,e)}else{if(pt(t,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),mt(t,n)}}function A0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2iv(this.addr,e),mt(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3iv(this.addr,e),mt(t,e)}}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4iv(this.addr,e),mt(t,e)}}function I0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pt(t,e))return;i.uniform2uiv(this.addr,e),mt(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pt(t,e))return;i.uniform3uiv(this.addr,e),mt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pt(t,e))return;i.uniform4uiv(this.addr,e),mt(t,e)}}function U0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(th.compareFunction=Yh,s=th):s=Qh,t.setTexture2D(e||s,r)}function O0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||tu,r)}function F0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||nu,r)}function V0(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||eu,r)}function B0(i){switch(i){case 5126:return y0;case 35664:return b0;case 35665:return w0;case 35666:return S0;case 35674:return M0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return A0;case 35667:case 35671:return C0;case 35668:case 35672:return R0;case 35669:case 35673:return P0;case 5125:return I0;case 36294:return L0;case 36295:return D0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return V0}}function k0(i,e){i.uniform1fv(this.addr,e)}function z0(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function G0(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function W0(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function H0(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function X0(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function q0(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Y0(i,e){i.uniform1iv(this.addr,e)}function K0(i,e){i.uniform2iv(this.addr,e)}function Z0(i,e){i.uniform3iv(this.addr,e)}function J0(i,e){i.uniform4iv(this.addr,e)}function $0(i,e){i.uniform1uiv(this.addr,e)}function j0(i,e){i.uniform2uiv(this.addr,e)}function Q0(i,e){i.uniform3uiv(this.addr,e)}function eg(i,e){i.uniform4uiv(this.addr,e)}function tg(i,e,t){let n=this.cache,r=e.length,s=oa(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Qh,s[a])}function ng(i,e,t){let n=this.cache,r=e.length,s=oa(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||tu,s[a])}function ig(i,e,t){let n=this.cache,r=e.length,s=oa(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||nu,s[a])}function rg(i,e,t){let n=this.cache,r=e.length,s=oa(t,r);pt(n,s)||(i.uniform1iv(this.addr,s),mt(n,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||eu,s[a])}function sg(i){switch(i){case 5126:return k0;case 35664:return z0;case 35665:return G0;case 35666:return W0;case 35674:return H0;case 35675:return X0;case 35676:return q0;case 5124:case 35670:return Y0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return J0;case 5125:return $0;case 36294:return j0;case 36295:return Q0;case 36296:return eg;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return rg}}var Jo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B0(t.type)}},$o=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},jo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let o=r[s];o.setValue(e,t[o.id],n)}}},$a=/(\w+)(\])?(\[|\.)?/g;function oh(i,e){i.seq.push(e),i.map[e.id]=e}function ag(i,e,t){let n=i.name,r=n.length;for($a.lastIndex=0;;){let s=$a.exec(n),a=$a.lastIndex,o=s[1],l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){oh(t,c===void 0?new Jo(o,i,e):new $o(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new jo(o),oh(t,u)),t=u}}}var $i=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ag(s,a,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,a=t.length;s!==a;++s){let o=t[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let a=e[r];a.id in t&&n.push(a)}return n}};function lh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var og=37297,lg=0;function cg(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function hg(i){let e=$e.getPrimaries($e.workingColorSpace),t=$e.getPrimaries(i),n;switch(e===t?n="":e===Ds&&t===Ls?n="LinearDisplayP3ToLinearSRGB":e===Ls&&t===Ds&&(n="LinearSRGBToLinearDisplayP3"),i){case ni:case aa:return[n,"LinearTransferOETF"];case Dt:case Ol:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function ch(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+cg(i.getShaderSource(e),a)}else return r}function ug(i,e){let t=hg(e);return`vec4 ${i}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function dg(i,e){let t;switch(e){case yd:t="Linear";break;case bd:t="Reinhard";break;case wd:t="Cineon";break;case Sd:t="ACESFilmic";break;case Ed:t="AgX";break;case Td:t="Neutral";break;case Md:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ps=new V;function fg(){$e.getLuminanceCoefficients(ps);let i=ps.x.toFixed(4),e=ps.y.toFixed(4),t=ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),a=s.name,o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function _r(i){return i!==""}function hh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(_g,xg)}var vg=new Map;function xg(i,e){let t=ze[e];if(t===void 0){let n=vg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Qo(t)}var yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(i){return i.replace(yg,bg)}function bg(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function wg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Lh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Sg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case er:e="ENVMAP_TYPE_CUBE";break;case sa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function Eg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case vd:e="ENVMAP_BLENDING_MIX";break;case xd:e="ENVMAP_BLENDING_ADD";break}return e}function Tg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ag(i,e,t,n){let r=i.getContext(),s=t.defines,a=t.vertexShader,o=t.fragmentShader,l=wg(t),c=Sg(t),h=Mg(t),u=Eg(t),d=Tg(t),m=pg(t),g=mg(s),_=r.createProgram(),f,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(_r).join(`
`),p.length>0&&(p+=`
`)):(f=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ze.tonemapping_pars_fragment:"",t.toneMapping!==$n?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,ug("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),a=Qo(a),a=hh(a,t),a=uh(a,t),o=Qo(o),o=hh(o,t),o=uh(o,t),a=dh(a),o=dh(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",t.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+f+a,b=M+p+o,N=lh(r,r.VERTEX_SHADER,v),P=lh(r,r.FRAGMENT_SHADER,b);r.attachShader(_,N),r.attachShader(_,P),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(w){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(_).trim(),J=r.getShaderInfoLog(N).trim(),K=r.getShaderInfoLog(P).trim(),ie=!0,k=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(ie=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,N,P);else{let q=ch(r,N,"vertex"),O=ch(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+B+`
`+q+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(J===""||K==="")&&(k=!1);k&&(w.diagnostics={runnable:ie,programLog:B,vertexShader:{log:J,prefix:f},fragmentShader:{log:K,prefix:p}})}r.deleteShader(N),r.deleteShader(P),U=new $i(r,_),W=gg(r,_)}let U;this.getUniforms=function(){return U===void 0&&R(this),U};let W;this.getAttributes=function(){return W===void 0&&R(this),W};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=r.getProgramParameter(_,og)),x},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=N,this.fragmentShader=P,this}var Cg=0,el=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new tl(e),t.set(e,n)),n}},tl=class{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}};function Rg(i,e,t,n,r,s,a){let o=new Mr,l=new el,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.reverseDepthBuffer,m=r.vertexTextures,g=r.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,B,J,K){let ie=J.fog,k=K.geometry,q=x.isMeshStandardMaterial?J.environment:null,O=(x.isMeshStandardMaterial?t:e).get(x.envMap||q),de=O&&O.mapping===sa?O.image.height:null,pe=_[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));let me=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,De=me!==void 0?me.length:0,Ne=0;k.morphAttributes.position!==void 0&&(Ne=1),k.morphAttributes.normal!==void 0&&(Ne=2),k.morphAttributes.color!==void 0&&(Ne=3);let D,I,C,S;if(pe){let Lt=dn[pe];D=Lt.vertexShader,I=Lt.fragmentShader}else D=x.vertexShader,I=x.fragmentShader,l.update(x),C=l.getVertexShaderID(x),S=l.getFragmentShaderID(x);let Q=i.getRenderTarget(),se=K.isInstancedMesh===!0,$=K.isBatchedMesh===!0,ue=!!x.map,X=!!x.matcap,E=!!O,G=!!x.aoMap,j=!!x.lightMap,ee=!!x.bumpMap,re=!!x.normalMap,F=!!x.displacementMap,L=!!x.emissiveMap,T=!!x.metalnessMap,y=!!x.roughnessMap,Z=x.anisotropy>0,oe=x.clearcoat>0,ce=x.dispersion>0,le=x.iridescence>0,Ae=x.sheen>0,ve=x.transmission>0,ye=Z&&!!x.anisotropyMap,Ge=oe&&!!x.clearcoatMap,ge=oe&&!!x.clearcoatNormalMap,be=oe&&!!x.clearcoatRoughnessMap,Ue=le&&!!x.iridescenceMap,Oe=le&&!!x.iridescenceThicknessMap,Te=Ae&&!!x.sheenColorMap,He=Ae&&!!x.sheenRoughnessMap,ke=!!x.specularMap,et=!!x.specularColorMap,z=!!x.specularIntensityMap,Me=ve&&!!x.transmissionMap,ae=ve&&!!x.thicknessMap,fe=!!x.gradientMap,we=!!x.alphaMap,Ee=x.alphaTest>0,qe=!!x.alphaHash,dt=!!x.extensions,It=$n;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(It=i.toneMapping);let Ye={shaderID:pe,shaderType:x.type,shaderName:x.name,vertexShader:D,fragmentShader:I,defines:x.defines,customVertexShaderID:C,customFragmentShaderID:S,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:$,batchingColor:$&&K._colorsTexture!==null,instancing:se,instancingColor:se&&K.instanceColor!==null,instancingMorph:se&&K.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ni,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:X,envMap:E,envMapMode:E&&O.mapping,envMapCubeUVHeight:de,aoMap:G,lightMap:j,bumpMap:ee,normalMap:re,displacementMap:m&&F,emissiveMap:L,normalMapObjectSpace:re&&x.normalMapType===Pd,normalMapTangentSpace:re&&x.normalMapType===qh,metalnessMap:T,roughnessMap:y,anisotropy:Z,anisotropyMap:ye,clearcoat:oe,clearcoatMap:Ge,clearcoatNormalMap:ge,clearcoatRoughnessMap:be,dispersion:ce,iridescence:le,iridescenceMap:Ue,iridescenceThicknessMap:Oe,sheen:Ae,sheenColorMap:Te,sheenRoughnessMap:He,specularMap:ke,specularColorMap:et,specularIntensityMap:z,transmission:ve,transmissionMap:Me,thicknessMap:ae,gradientMap:fe,opaque:x.transparent===!1&&x.blending===Yi&&x.alphaToCoverage===!1,alphaMap:we,alphaTest:Ee,alphaHash:qe,combine:x.combine,mapUv:ue&&f(x.map.channel),aoMapUv:G&&f(x.aoMap.channel),lightMapUv:j&&f(x.lightMap.channel),bumpMapUv:ee&&f(x.bumpMap.channel),normalMapUv:re&&f(x.normalMap.channel),displacementMapUv:F&&f(x.displacementMap.channel),emissiveMapUv:L&&f(x.emissiveMap.channel),metalnessMapUv:T&&f(x.metalnessMap.channel),roughnessMapUv:y&&f(x.roughnessMap.channel),anisotropyMapUv:ye&&f(x.anisotropyMap.channel),clearcoatMapUv:Ge&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:He&&f(x.sheenRoughnessMap.channel),specularMapUv:ke&&f(x.specularMap.channel),specularColorMapUv:et&&f(x.specularColorMap.channel),specularIntensityMapUv:z&&f(x.specularIntensityMap.channel),transmissionMapUv:Me&&f(x.transmissionMap.channel),thicknessMapUv:ae&&f(x.thicknessMap.channel),alphaMapUv:we&&f(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(re||Z),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!k.attributes.uv&&(ue||we),fog:!!ie,useFog:x.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:K.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:It,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&$e.getTransfer(x.map.colorSpace)===nt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Pn,flipSided:x.side===Nt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:dt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&x.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function M(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let B in x.defines)w.push(B),w.push(x.defines[B]);return x.isRawShaderMaterial===!1&&(v(w,x),b(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapCubeUVHeight),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.morphAttributeCount),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function b(x,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),x.push(o.mask)}function N(x){let w=_[x.type],B;if(w){let J=dn[w];B=xf.clone(J.uniforms)}else B=x.uniforms;return B}function P(x,w){let B;for(let J=0,K=h.length;J<K;J++){let ie=h[J];if(ie.cacheKey===w){B=ie,++B.usedTimes;break}}return B===void 0&&(B=new Ag(i,w,x,s),h.push(B)),B}function R(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),x.destroy()}}function U(x){l.remove(x)}function W(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:N,acquireProgram:P,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:W}}function Pg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function r(a,o,l){i.get(a)[o]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Ig(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ph(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function a(u,d,m,g,_,f){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:m,groupOrder:g,renderOrder:u.renderOrder,z:_,group:f},i[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=m,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=f),e++,p}function o(u,d,m,g,_,f){let p=a(u,d,m,g,_,f);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(u,d,m,g,_,f){let p=a(u,d,m,g,_,f);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ig),n.length>1&&n.sort(d||ph),r.length>1&&r.sort(d||ph)}function h(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:o,unshift:l,finish:h,sort:c}}function Lg(){let i=new WeakMap;function e(n,r){let s=i.get(n),a;return s===void 0?(a=new mh,i.set(n,[a])):r>=s.length?(a=new mh,s.push(a)):a=s[r],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new We};break;case"SpotLight":t={position:new V,direction:new V,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ug=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Fg(i){let e=new Dg,t=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let m=0,g=0,_=0,f=0,p=0,M=0,v=0,b=0,N=0,P=0,R=0;c.sort(Og);for(let W=0,x=c.length;W<x;W++){let w=c[W],B=w.color,J=w.intensity,K=w.distance,ie=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=B.r*J,u+=B.g*J,d+=B.b*J;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],J);R++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,O=t.get(w);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.directionalShadow[m]=O,n.directionalShadowMap[m]=ie,n.directionalShadowMatrix[m]=w.shadow.matrix,M++}n.directional[m]=k,m++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(B).multiplyScalar(J),k.distance=K,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[_]=k;let q=w.shadow;if(w.map&&(n.spotLightMap[N]=w.map,N++,q.updateMatrices(w),w.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,w.castShadow){let O=t.get(w);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,n.spotShadow[_]=O,n.spotShadowMap[_]=ie,b++}_++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(B).multiplyScalar(J),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[f]=k,f++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let q=w.shadow,O=t.get(w);O.shadowIntensity=q.intensity,O.shadowBias=q.bias,O.shadowNormalBias=q.normalBias,O.shadowRadius=q.radius,O.shadowMapSize=q.mapSize,O.shadowCameraNear=q.camera.near,O.shadowCameraFar=q.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=ie,n.pointShadowMatrix[g]=w.shadow.matrix,v++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(J),k.groundColor.copy(w.groundColor).multiplyScalar(J),n.hemi[p]=k,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xe.LTC_FLOAT_1,n.rectAreaLTC2=xe.LTC_FLOAT_2):(n.rectAreaLTC1=xe.LTC_HALF_1,n.rectAreaLTC2=xe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==m||U.pointLength!==g||U.spotLength!==_||U.rectAreaLength!==f||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==v||U.numSpotShadows!==b||U.numSpotMaps!==N||U.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+N-P,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=R,U.directionalLength=m,U.pointLength=g,U.spotLength=_,U.rectAreaLength=f,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=v,U.numSpotShadows=b,U.numSpotMaps=N,U.numLightProbes=R,n.version=Ug++)}function l(c,h){let u=0,d=0,m=0,g=0,_=0,f=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),u++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(f),m++}else if(v.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),a.identity(),s.copy(v.matrixWorld),s.premultiply(f),a.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),d++}else if(v.isHemisphereLight){let b=n.hemi[_];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),_++}}}return{setup:o,setupView:l,state:n}}function gh(i){let e=new Fg(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function Vg(i){let e=new WeakMap;function t(r,s=0){let a=e.get(r),o;return a===void 0?(o=new gh(i),e.set(r,[o])):s>=a.length?(o=new gh(i),a.push(o)):o=a[s],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var nl=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kg=`uniform sampler2D shadow_pass;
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
}`;function zg(i,e,t){let n=new Tr,r=new he,s=new he,a=new ct,o=new nl({depthPacking:Rd}),l=new il,c={},h=t.maxTextureSize,u={[Qn]:Nt,[Nt]:Qn,[Pn]:Pn},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Bg,fragmentShader:kg}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(g,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lh;let p=this.type;this.render=function(P,R,U){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||P.length===0)return;let W=i.getRenderTarget(),x=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Jn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let J=p!==Rn&&this.type===Rn,K=p===Rn&&this.type!==Rn;for(let ie=0,k=P.length;ie<k;ie++){let q=P[ie],O=q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let de=O.getFrameExtents();if(r.multiply(de),s.copy(O.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/de.x),r.x=s.x*de.x,O.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/de.y),r.y=s.y*de.y,O.mapSize.y=s.y)),O.map===null||J===!0||K===!0){let me=this.type!==Rn?{minFilter:Xt,magFilter:Xt}:{};O.map!==null&&O.map.dispose(),O.map=new Un(r.x,r.y,me),O.map.texture.name=q.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let pe=O.getViewportCount();for(let me=0;me<pe;me++){let De=O.getViewport(me);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),B.viewport(a),O.updateMatrices(q,me),n=O.getFrustum(),b(R,U,O.camera,q,this.type)}O.isPointLightShadow!==!0&&this.type===Rn&&M(O,U),O.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(W,x,w)};function M(P,R){let U=e.update(_);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Un(r.x,r.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,_,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value=P.mapSize,m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(R,null,U,m,_,null)}function v(P,R,U,W){let x=null,w=U.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)x=w;else if(x=U.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let B=x.uuid,J=R.uuid,K=c[B];K===void 0&&(K={},c[B]=K);let ie=K[J];ie===void 0&&(ie=x.clone(),K[J]=ie,R.addEventListener("dispose",N)),x=ie}if(x.visible=R.visible,x.wireframe=R.wireframe,W===Rn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:u[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,U.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let B=i.properties.get(x);B.light=U}return x}function b(P,R,U,W,x){if(P.visible===!1)return;if(P.layers.test(R.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===Rn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,P.matrixWorld);let J=e.update(P),K=P.material;if(Array.isArray(K)){let ie=J.groups;for(let k=0,q=ie.length;k<q;k++){let O=ie[k],de=K[O.materialIndex];if(de&&de.visible){let pe=v(P,de,W,x);P.onBeforeShadow(i,P,R,U,J,pe,O),i.renderBufferDirect(U,null,J,pe,P,O),P.onAfterShadow(i,P,R,U,J,pe,O)}}}else if(K.visible){let ie=v(P,K,W,x);P.onBeforeShadow(i,P,R,U,J,ie,null),i.renderBufferDirect(U,null,J,ie,P,null),P.onAfterShadow(i,P,R,U,J,ie,null)}}let B=P.children;for(let J=0,K=B.length;J<K;J++)b(B[J],R,U,W,x)}function N(P){P.target.removeEventListener("dispose",N);for(let U in c){let W=c[U],x=P.target.uuid;x in W&&(W[x].dispose(),delete W[x])}}}var Gg={[ao]:oo,[lo]:uo,[co]:fo,[ji]:ho,[oo]:ao,[uo]:lo,[fo]:co,[ho]:ji};function Wg(i){function e(){let z=!1,Me=new ct,ae=null,fe=new ct(0,0,0,0);return{setMask:function(we){ae!==we&&!z&&(i.colorMask(we,we,we,we),ae=we)},setLocked:function(we){z=we},setClear:function(we,Ee,qe,dt,It){It===!0&&(we*=dt,Ee*=dt,qe*=dt),Me.set(we,Ee,qe,dt),fe.equals(Me)===!1&&(i.clearColor(we,Ee,qe,dt),fe.copy(Me))},reset:function(){z=!1,ae=null,fe.set(-1,0,0,0)}}}function t(){let z=!1,Me=!1,ae=null,fe=null,we=null;return{setReversed:function(Ee){Me=Ee},setTest:function(Ee){Ee?C(i.DEPTH_TEST):S(i.DEPTH_TEST)},setMask:function(Ee){ae!==Ee&&!z&&(i.depthMask(Ee),ae=Ee)},setFunc:function(Ee){if(Me&&(Ee=Gg[Ee]),fe!==Ee){switch(Ee){case ao:i.depthFunc(i.NEVER);break;case oo:i.depthFunc(i.ALWAYS);break;case lo:i.depthFunc(i.LESS);break;case ji:i.depthFunc(i.LEQUAL);break;case co:i.depthFunc(i.EQUAL);break;case ho:i.depthFunc(i.GEQUAL);break;case uo:i.depthFunc(i.GREATER);break;case fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){we!==Ee&&(i.clearDepth(Ee),we=Ee)},reset:function(){z=!1,ae=null,fe=null,we=null}}}function n(){let z=!1,Me=null,ae=null,fe=null,we=null,Ee=null,qe=null,dt=null,It=null;return{setTest:function(Ye){z||(Ye?C(i.STENCIL_TEST):S(i.STENCIL_TEST))},setMask:function(Ye){Me!==Ye&&!z&&(i.stencilMask(Ye),Me=Ye)},setFunc:function(Ye,Lt,wn){(ae!==Ye||fe!==Lt||we!==wn)&&(i.stencilFunc(Ye,Lt,wn),ae=Ye,fe=Lt,we=wn)},setOp:function(Ye,Lt,wn){(Ee!==Ye||qe!==Lt||dt!==wn)&&(i.stencilOp(Ye,Lt,wn),Ee=Ye,qe=Lt,dt=wn)},setLocked:function(Ye){z=Ye},setClear:function(Ye){It!==Ye&&(i.clearStencil(Ye),It=Ye)},reset:function(){z=!1,Me=null,ae=null,fe=null,we=null,Ee=null,qe=null,dt=null,It=null}}}let r=new e,s=new t,a=new n,o=new WeakMap,l=new WeakMap,c={},h={},u=new WeakMap,d=[],m=null,g=!1,_=null,f=null,p=null,M=null,v=null,b=null,N=null,P=new We(0,0,0),R=0,U=!1,W=null,x=null,w=null,B=null,J=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,k=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(q)[1]),ie=k>=1):q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),ie=k>=2);let O=null,de={},pe=i.getParameter(i.SCISSOR_BOX),me=i.getParameter(i.VIEWPORT),De=new ct().fromArray(pe),Ne=new ct().fromArray(me);function D(z,Me,ae,fe){let we=new Uint8Array(4),Ee=i.createTexture();i.bindTexture(z,Ee),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ae;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(Me+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return Ee}let I={};I[i.TEXTURE_2D]=D(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=D(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=D(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=D(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),a.setClear(0),C(i.DEPTH_TEST),s.setFunc(ji),j(!1),ee(bc),C(i.CULL_FACE),E(Jn);function C(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function S(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function Q(z,Me){return h[z]!==Me?(i.bindFramebuffer(z,Me),h[z]=Me,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function se(z,Me){let ae=d,fe=!1;if(z){ae=u.get(Me),ae===void 0&&(ae=[],u.set(Me,ae));let we=z.textures;if(ae.length!==we.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Ee=0,qe=we.length;Ee<qe;Ee++)ae[Ee]=i.COLOR_ATTACHMENT0+Ee;ae.length=we.length,fe=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,fe=!0);fe&&i.drawBuffers(ae)}function $(z){return m!==z?(i.useProgram(z),m=z,!0):!1}let ue={[fi]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[nd]:i.FUNC_REVERSE_SUBTRACT};ue[id]=i.MIN,ue[rd]=i.MAX;let X={[sd]:i.ZERO,[ad]:i.ONE,[od]:i.SRC_COLOR,[ro]:i.SRC_ALPHA,[fd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[cd]:i.DST_ALPHA,[ld]:i.ONE_MINUS_SRC_COLOR,[so]:i.ONE_MINUS_SRC_ALPHA,[dd]:i.ONE_MINUS_DST_COLOR,[hd]:i.ONE_MINUS_DST_ALPHA,[pd]:i.CONSTANT_COLOR,[md]:i.ONE_MINUS_CONSTANT_COLOR,[gd]:i.CONSTANT_ALPHA,[_d]:i.ONE_MINUS_CONSTANT_ALPHA};function E(z,Me,ae,fe,we,Ee,qe,dt,It,Ye){if(z===Jn){g===!0&&(S(i.BLEND),g=!1);return}if(g===!1&&(C(i.BLEND),g=!0),z!==ed){if(z!==_||Ye!==U){if((f!==fi||v!==fi)&&(i.blendEquation(i.FUNC_ADD),f=fi,v=fi),Ye)switch(z){case Yi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFunc(i.ONE,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}p=null,M=null,b=null,N=null,P.set(0,0,0),R=0,_=z,U=Ye}return}we=we||Me,Ee=Ee||ae,qe=qe||fe,(Me!==f||we!==v)&&(i.blendEquationSeparate(ue[Me],ue[we]),f=Me,v=we),(ae!==p||fe!==M||Ee!==b||qe!==N)&&(i.blendFuncSeparate(X[ae],X[fe],X[Ee],X[qe]),p=ae,M=fe,b=Ee,N=qe),(dt.equals(P)===!1||It!==R)&&(i.blendColor(dt.r,dt.g,dt.b,It),P.copy(dt),R=It),_=z,U=!1}function G(z,Me){z.side===Pn?S(i.CULL_FACE):C(i.CULL_FACE);let ae=z.side===Nt;Me&&(ae=!ae),j(ae),z.blending===Yi&&z.transparent===!1?E(Jn):E(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),s.setFunc(z.depthFunc),s.setTest(z.depthTest),s.setMask(z.depthWrite),r.setMask(z.colorWrite);let fe=z.stencilWrite;a.setTest(fe),fe&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),F(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?C(i.SAMPLE_ALPHA_TO_COVERAGE):S(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(z){W!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),W=z)}function ee(z){z!==ju?(C(i.CULL_FACE),z!==x&&(z===bc?i.cullFace(i.BACK):z===Qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):S(i.CULL_FACE),x=z}function re(z){z!==w&&(ie&&i.lineWidth(z),w=z)}function F(z,Me,ae){z?(C(i.POLYGON_OFFSET_FILL),(B!==Me||J!==ae)&&(i.polygonOffset(Me,ae),B=Me,J=ae)):S(i.POLYGON_OFFSET_FILL)}function L(z){z?C(i.SCISSOR_TEST):S(i.SCISSOR_TEST)}function T(z){z===void 0&&(z=i.TEXTURE0+K-1),O!==z&&(i.activeTexture(z),O=z)}function y(z,Me,ae){ae===void 0&&(O===null?ae=i.TEXTURE0+K-1:ae=O);let fe=de[ae];fe===void 0&&(fe={type:void 0,texture:void 0},de[ae]=fe),(fe.type!==z||fe.texture!==Me)&&(O!==ae&&(i.activeTexture(ae),O=ae),i.bindTexture(z,Me||I[z]),fe.type=z,fe.texture=Me)}function Z(){let z=de[O];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function oe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ue(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(z){De.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),De.copy(z))}function Te(z){Ne.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),Ne.copy(z))}function He(z,Me){let ae=l.get(Me);ae===void 0&&(ae=new WeakMap,l.set(Me,ae));let fe=ae.get(z);fe===void 0&&(fe=i.getUniformBlockIndex(Me,z.name),ae.set(z,fe))}function ke(z,Me){let fe=l.get(Me).get(z);o.get(Me)!==fe&&(i.uniformBlockBinding(Me,fe,z.__bindingPointIndex),o.set(Me,fe))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},O=null,de={},h={},u=new WeakMap,d=[],m=null,g=!1,_=null,f=null,p=null,M=null,v=null,b=null,N=null,P=new We(0,0,0),R=0,U=!1,W=null,x=null,w=null,B=null,J=null,De.set(0,0,i.canvas.width,i.canvas.height),Ne.set(0,0,i.canvas.width,i.canvas.height),r.reset(),s.reset(),a.reset()}return{buffers:{color:r,depth:s,stencil:a},enable:C,disable:S,bindFramebuffer:Q,drawBuffers:se,useProgram:$,setBlending:E,setMaterial:G,setFlipSided:j,setCullFace:ee,setLineWidth:re,setPolygonOffset:F,setScissorTest:L,activeTexture:T,bindTexture:y,unbindTexture:Z,compressedTexImage2D:oe,compressedTexImage3D:ce,texImage2D:be,texImage3D:Ue,updateUBOMapping:He,uniformBlockBinding:ke,texStorage2D:Ge,texStorage3D:ge,texSubImage2D:le,texSubImage3D:Ae,compressedTexSubImage2D:ve,compressedTexSubImage3D:ye,scissor:Oe,viewport:Te,reset:et}}function _h(i,e,t,n){let r=Hg(n);switch(t){case Bh:return i*e;case zh:return i*e;case Gh:return i*e*2;case Wh:return i*e/r.components*r.byteLength;case Dl:return i*e/r.components*r.byteLength;case Hh:return i*e*2/r.components*r.byteLength;case Nl:return i*e*2/r.components*r.byteLength;case kh:return i*e*3/r.components*r.byteLength;case sn:return i*e*4/r.components*r.byteLength;case Ul:return i*e*4/r.components*r.byteLength;case Ms:case Es:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ts:case As:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xo:case bo:return Math.max(i,16)*Math.max(e,8)/4;case vo:case yo:return Math.max(i,8)*Math.max(e,8)/2;case wo:case So:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Mo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Do:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cs:case Bo:case ko:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xh:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case Wo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Hg(i){switch(i){case Dn:case Oh:return{byteLength:1,components:1};case wr:case Fh:case Vr:return{byteLength:2,components:1};case Il:case Ll:return{byteLength:2,components:4};case _i:case Pl:case In:return{byteLength:4,components:1};case Vh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xg(i,e,t,n,r,s,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return m?new OffscreenCanvas(T,y):Us("canvas")}function _(T,y,Z){let oe=1,ce=L(T);if((ce.width>Z||ce.height>Z)&&(oe=Z/Math.max(ce.width,ce.height)),oe<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let le=Math.floor(oe*ce.width),Ae=Math.floor(oe*ce.height);u===void 0&&(u=g(le,Ae));let ve=y?g(le,Ae):u;return ve.width=le,ve.height=Ae,ve.getContext("2d").drawImage(T,0,0,le,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+le+"x"+Ae+")."),ve}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),T;return T}function f(T){return T.generateMipmaps&&T.minFilter!==Xt&&T.minFilter!==rn}function p(T){i.generateMipmap(T)}function M(T,y,Z,oe,ce=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let le=y;if(y===i.RED&&(Z===i.FLOAT&&(le=i.R32F),Z===i.HALF_FLOAT&&(le=i.R16F),Z===i.UNSIGNED_BYTE&&(le=i.R8)),y===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.R8UI),Z===i.UNSIGNED_SHORT&&(le=i.R16UI),Z===i.UNSIGNED_INT&&(le=i.R32UI),Z===i.BYTE&&(le=i.R8I),Z===i.SHORT&&(le=i.R16I),Z===i.INT&&(le=i.R32I)),y===i.RG&&(Z===i.FLOAT&&(le=i.RG32F),Z===i.HALF_FLOAT&&(le=i.RG16F),Z===i.UNSIGNED_BYTE&&(le=i.RG8)),y===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RG8UI),Z===i.UNSIGNED_SHORT&&(le=i.RG16UI),Z===i.UNSIGNED_INT&&(le=i.RG32UI),Z===i.BYTE&&(le=i.RG8I),Z===i.SHORT&&(le=i.RG16I),Z===i.INT&&(le=i.RG32I)),y===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGB16UI),Z===i.UNSIGNED_INT&&(le=i.RGB32UI),Z===i.BYTE&&(le=i.RGB8I),Z===i.SHORT&&(le=i.RGB16I),Z===i.INT&&(le=i.RGB32I)),y===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),Z===i.UNSIGNED_INT&&(le=i.RGBA32UI),Z===i.BYTE&&(le=i.RGBA8I),Z===i.SHORT&&(le=i.RGBA16I),Z===i.INT&&(le=i.RGBA32I)),y===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),y===i.RGBA){let Ae=ce?Is:$e.getTransfer(oe);Z===i.FLOAT&&(le=i.RGBA32F),Z===i.HALF_FLOAT&&(le=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(le=Ae===nt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function v(T,y){let Z;return T?y===null||y===_i||y===tr?Z=i.DEPTH24_STENCIL8:y===In?Z=i.DEPTH32F_STENCIL8:y===wr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===_i||y===tr?Z=i.DEPTH_COMPONENT24:y===In?Z=i.DEPTH_COMPONENT32F:y===wr&&(Z=i.DEPTH_COMPONENT16),Z}function b(T,y){return f(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==rn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function N(T){let y=T.target;y.removeEventListener("dispose",N),R(y),y.isVideoTexture&&h.delete(y)}function P(T){let y=T.target;y.removeEventListener("dispose",P),W(y)}function R(T){let y=n.get(T);if(y.__webglInit===void 0)return;let Z=T.source,oe=d.get(Z);if(oe){let ce=oe[y.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&U(T),Object.keys(oe).length===0&&d.delete(Z)}n.remove(T)}function U(T){let y=n.get(T);i.deleteTexture(y.__webglTexture);let Z=T.source,oe=d.get(Z);delete oe[y.__cacheKey],a.memory.textures--}function W(T){let y=n.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(y.__webglFramebuffer[oe]))for(let ce=0;ce<y.__webglFramebuffer[oe].length;ce++)i.deleteFramebuffer(y.__webglFramebuffer[oe][ce]);else i.deleteFramebuffer(y.__webglFramebuffer[oe]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[oe])}else{if(Array.isArray(y.__webglFramebuffer))for(let oe=0;oe<y.__webglFramebuffer.length;oe++)i.deleteFramebuffer(y.__webglFramebuffer[oe]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let oe=0;oe<y.__webglColorRenderbuffer.length;oe++)y.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[oe]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Z=T.textures;for(let oe=0,ce=Z.length;oe<ce;oe++){let le=n.get(Z[oe]);le.__webglTexture&&(i.deleteTexture(le.__webglTexture),a.memory.textures--),n.remove(Z[oe])}n.remove(T)}let x=0;function w(){x=0}function B(){let T=x;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),x+=1,T}function J(T){let y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function K(T,y){let Z=n.get(T);if(T.isVideoTexture&&re(T),T.isRenderTargetTexture===!1&&T.version>0&&Z.__version!==T.version){let oe=T.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(Z,T,y);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+y)}function ie(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){Ne(Z,T,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+y)}function k(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){Ne(Z,T,y);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+y)}function q(T,y){let Z=n.get(T);if(T.version>0&&Z.__version!==T.version){D(Z,T,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+y)}let O={[go]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[_o]:i.MIRRORED_REPEAT},de={[Xt]:i.NEAREST,[Ad]:i.NEAREST_MIPMAP_NEAREST,[Kr]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},pe={[Id]:i.NEVER,[Fd]:i.ALWAYS,[Ld]:i.LESS,[Yh]:i.LEQUAL,[Dd]:i.EQUAL,[Od]:i.GEQUAL,[Nd]:i.GREATER,[Ud]:i.NOTEQUAL};function me(T,y){if(y.type===In&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===rn||y.magFilter===Sa||y.magFilter===Kr||y.magFilter===gi||y.minFilter===rn||y.minFilter===Sa||y.minFilter===Kr||y.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,O[y.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,O[y.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,O[y.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,de[y.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,de[y.minFilter]),y.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,pe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Xt||y.minFilter!==Kr&&y.minFilter!==gi||y.type===In&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function De(T,y){let Z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",N));let oe=y.source,ce=d.get(oe);ce===void 0&&(ce={},d.set(oe,ce));let le=J(y);if(le!==T.__cacheKey){ce[le]===void 0&&(ce[le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),ce[le].usedTimes++;let Ae=ce[T.__cacheKey];Ae!==void 0&&(ce[T.__cacheKey].usedTimes--,Ae.usedTimes===0&&U(y)),T.__cacheKey=le,T.__webglTexture=ce[le].texture}return Z}function Ne(T,y,Z){let oe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=i.TEXTURE_3D);let ce=De(T,y),le=y.source;t.bindTexture(oe,T.__webglTexture,i.TEXTURE0+Z);let Ae=n.get(le);if(le.version!==Ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+Z);let ve=$e.getPrimaries($e.workingColorSpace),ye=y.colorSpace===Yn?null:$e.getPrimaries(y.colorSpace),Ge=y.colorSpace===Yn||ve===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let ge=_(y.image,!1,r.maxTextureSize);ge=F(y,ge);let be=s.convert(y.format,y.colorSpace),Ue=s.convert(y.type),Oe=M(y.internalFormat,be,Ue,y.colorSpace,y.isVideoTexture);me(oe,y);let Te,He=y.mipmaps,ke=y.isVideoTexture!==!0,et=Ae.__version===void 0||ce===!0,z=le.dataReady,Me=b(y,ge);if(y.isDepthTexture)Oe=v(y.format===nr,y.type),et&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Oe,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,be,Ue,null));else if(y.isDataTexture)if(He.length>0){ke&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,He[0].width,He[0].height);for(let ae=0,fe=He.length;ae<fe;ae++)Te=He[ae],ke?z&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Te.width,Te.height,be,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ae,Oe,Te.width,Te.height,0,be,Ue,Te.data);y.generateMipmaps=!1}else ke?(et&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,ge.width,ge.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ge.width,ge.height,be,Ue,ge.data)):t.texImage2D(i.TEXTURE_2D,0,Oe,ge.width,ge.height,0,be,Ue,ge.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ke&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Oe,He[0].width,He[0].height,ge.depth);for(let ae=0,fe=He.length;ae<fe;ae++)if(Te=He[ae],y.format!==sn)if(be!==null)if(ke){if(z)if(y.layerUpdates.size>0){let we=_h(Te.width,Te.height,y.format,y.type);for(let Ee of y.layerUpdates){let qe=Te.data.subarray(Ee*we/Te.data.BYTES_PER_ELEMENT,(Ee+1)*we/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ee,Te.width,Te.height,1,be,qe,0,0)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Te.width,Te.height,ge.depth,be,Te.data,0,0)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Oe,Te.width,Te.height,ge.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,Te.width,Te.height,ge.depth,be,Ue,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Oe,Te.width,Te.height,ge.depth,0,be,Ue,Te.data)}else{ke&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Oe,He[0].width,He[0].height);for(let ae=0,fe=He.length;ae<fe;ae++)Te=He[ae],y.format!==sn?be!==null?ke?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,Te.width,Te.height,be,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Oe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?z&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,Te.width,Te.height,be,Ue,Te.data):t.texImage2D(i.TEXTURE_2D,ae,Oe,Te.width,Te.height,0,be,Ue,Te.data)}else if(y.isDataArrayTexture)if(ke){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Oe,ge.width,ge.height,ge.depth),z)if(y.layerUpdates.size>0){let ae=_h(ge.width,ge.height,y.format,y.type);for(let fe of y.layerUpdates){let we=ge.data.subarray(fe*ae/ge.data.BYTES_PER_ELEMENT,(fe+1)*ae/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,ge.width,ge.height,1,be,Ue,we)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,be,Ue,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ge.width,ge.height,ge.depth,0,be,Ue,ge.data);else if(y.isData3DTexture)ke?(et&&t.texStorage3D(i.TEXTURE_3D,Me,Oe,ge.width,ge.height,ge.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,be,Ue,ge.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ge.width,ge.height,ge.depth,0,be,Ue,ge.data);else if(y.isFramebufferTexture){if(et)if(ke)t.texStorage2D(i.TEXTURE_2D,Me,Oe,ge.width,ge.height);else{let ae=ge.width,fe=ge.height;for(let we=0;we<Me;we++)t.texImage2D(i.TEXTURE_2D,we,Oe,ae,fe,0,be,Ue,null),ae>>=1,fe>>=1}}else if(He.length>0){if(ke&&et){let ae=L(He[0]);t.texStorage2D(i.TEXTURE_2D,Me,Oe,ae.width,ae.height)}for(let ae=0,fe=He.length;ae<fe;ae++)Te=He[ae],ke?z&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,be,Ue,Te):t.texImage2D(i.TEXTURE_2D,ae,Oe,be,Ue,Te);y.generateMipmaps=!1}else if(ke){if(et){let ae=L(ge);t.texStorage2D(i.TEXTURE_2D,Me,Oe,ae.width,ae.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Ue,ge)}else t.texImage2D(i.TEXTURE_2D,0,Oe,be,Ue,ge);f(y)&&p(oe),Ae.__version=le.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function D(T,y,Z){if(y.image.length!==6)return;let oe=De(T,y),ce=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+Z);let le=n.get(ce);if(ce.version!==le.__version||oe===!0){t.activeTexture(i.TEXTURE0+Z);let Ae=$e.getPrimaries($e.workingColorSpace),ve=y.colorSpace===Yn?null:$e.getPrimaries(y.colorSpace),ye=y.colorSpace===Yn||Ae===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ge=y.isCompressedTexture||y.image[0].isCompressedTexture,ge=y.image[0]&&y.image[0].isDataTexture,be=[];for(let fe=0;fe<6;fe++)!Ge&&!ge?be[fe]=_(y.image[fe],!0,r.maxCubemapSize):be[fe]=ge?y.image[fe].image:y.image[fe],be[fe]=F(y,be[fe]);let Ue=be[0],Oe=s.convert(y.format,y.colorSpace),Te=s.convert(y.type),He=M(y.internalFormat,Oe,Te,y.colorSpace),ke=y.isVideoTexture!==!0,et=le.__version===void 0||oe===!0,z=ce.dataReady,Me=b(y,Ue);me(i.TEXTURE_CUBE_MAP,y);let ae;if(Ge){ke&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,Ue.width,Ue.height);for(let fe=0;fe<6;fe++){ae=be[fe].mipmaps;for(let we=0;we<ae.length;we++){let Ee=ae[we];y.format!==sn?Oe!==null?ke?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,Ee.width,Ee.height,Oe,Ee.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,He,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,0,0,Ee.width,Ee.height,Oe,Te,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we,He,Ee.width,Ee.height,0,Oe,Te,Ee.data)}}}else{if(ae=y.mipmaps,ke&&et){ae.length>0&&Me++;let fe=L(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,He,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(ge){ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,be[fe].width,be[fe].height,Oe,Te,be[fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,He,be[fe].width,be[fe].height,0,Oe,Te,be[fe].data);for(let we=0;we<ae.length;we++){let qe=ae[we].image[fe].image;ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,qe.width,qe.height,Oe,Te,qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,He,qe.width,qe.height,0,Oe,Te,qe.data)}}else{ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Oe,Te,be[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,He,Oe,Te,be[fe]);for(let we=0;we<ae.length;we++){let Ee=ae[we];ke?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,0,0,Oe,Te,Ee.image[fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+fe,we+1,He,Oe,Te,Ee.image[fe])}}}f(y)&&p(i.TEXTURE_CUBE_MAP),le.__version=ce.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function I(T,y,Z,oe,ce,le){let Ae=s.convert(Z.format,Z.colorSpace),ve=s.convert(Z.type),ye=M(Z.internalFormat,Ae,ve,Z.colorSpace);if(!n.get(y).__hasExternalTextures){let ge=Math.max(1,y.width>>le),be=Math.max(1,y.height>>le);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,le,ye,ge,be,y.depth,0,Ae,ve,null):t.texImage2D(ce,le,ye,ge,be,0,Ae,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ce,n.get(Z).__webglTexture,0,j(y)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ce,n.get(Z).__webglTexture,le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function C(T,y,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),y.depthBuffer){let oe=y.depthTexture,ce=oe&&oe.isDepthTexture?oe.type:null,le=v(y.stencilBuffer,ce),Ae=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=j(y);ee(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,le,y.width,y.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,le,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,le,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,T)}else{let oe=y.textures;for(let ce=0;ce<oe.length;ce++){let le=oe[ce],Ae=s.convert(le.format,le.colorSpace),ve=s.convert(le.type),ye=M(le.internalFormat,Ae,ve,le.colorSpace),Ge=j(y);Z&&ee(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ye,y.width,y.height):ee(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,ye,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ye,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function S(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);let oe=n.get(y.depthTexture).__webglTexture,ce=j(y);if(y.depthTexture.format===Ki)ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(y.depthTexture.format===nr)ee(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Q(T){let y=n.get(T),Z=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){let oe=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let ce=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",ce)};oe.addEventListener("dispose",ce),y.__depthDisposeCallback=ce}y.__boundDepthTexture=oe}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");S(y.__webglFramebuffer,T)}else if(Z){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=i.createRenderbuffer(),C(y.__webglDepthbuffer[oe],T,!1);else{let ce=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,le)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),C(y.__webglDepthbuffer,T,!1);else{let oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,y,Z){let oe=n.get(T);y!==void 0&&I(oe.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Q(T)}function $(T){let y=T.texture,Z=n.get(T),oe=n.get(y);T.addEventListener("dispose",P);let ce=T.textures,le=T.isWebGLCubeRenderTarget===!0,Ae=ce.length>1;if(Ae||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=y.version,a.memory.textures++),le){Z.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer[ve]=[];for(let ye=0;ye<y.mipmaps.length;ye++)Z.__webglFramebuffer[ve][ye]=i.createFramebuffer()}else Z.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ve=0;ve<y.mipmaps.length;ve++)Z.__webglFramebuffer[ve]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ve=0,ye=ce.length;ve<ye;ve++){let Ge=n.get(ce[ve]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ee(T)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ve=0;ve<ce.length;ve++){let ye=ce[ve];Z.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ve]);let Ge=s.convert(ye.format,ye.colorSpace),ge=s.convert(ye.type),be=M(ye.internalFormat,Ge,ge,ye.colorSpace,T.isXRRenderTarget===!0),Ue=j(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue,be,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),C(Z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(le){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),me(i.TEXTURE_CUBE_MAP,y);for(let ve=0;ve<6;ve++)if(y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)I(Z.__webglFramebuffer[ve][ye],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ye);else I(Z.__webglFramebuffer[ve],T,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);f(y)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let ve=0,ye=ce.length;ve<ye;ve++){let Ge=ce[ve],ge=n.get(Ge);t.bindTexture(i.TEXTURE_2D,ge.__webglTexture),me(i.TEXTURE_2D,Ge),I(Z.__webglFramebuffer,T,Ge,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),f(Ge)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ve=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,oe.__webglTexture),me(ve,y),y.mipmaps&&y.mipmaps.length>0)for(let ye=0;ye<y.mipmaps.length;ye++)I(Z.__webglFramebuffer[ye],T,y,i.COLOR_ATTACHMENT0,ve,ye);else I(Z.__webglFramebuffer,T,y,i.COLOR_ATTACHMENT0,ve,0);f(y)&&p(ve),t.unbindTexture()}T.depthBuffer&&Q(T)}function ue(T){let y=T.textures;for(let Z=0,oe=y.length;Z<oe;Z++){let ce=y[Z];if(f(ce)){let le=T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ae=n.get(ce).__webglTexture;t.bindTexture(le,Ae),p(le),t.unbindTexture()}}}let X=[],E=[];function G(T){if(T.samples>0){if(ee(T)===!1){let y=T.textures,Z=T.width,oe=T.height,ce=i.COLOR_BUFFER_BIT,le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(T),ve=y.length>1;if(ve)for(let ye=0;ye<y.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ye=0;ye<y.length;ye++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let Ge=n.get(y[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,Z,oe,0,0,Z,oe,ce,i.NEAREST),l===!0&&(X.length=0,E.length=0,X.push(i.COLOR_ATTACHMENT0+ye),T.depthBuffer&&T.resolveDepthBuffer===!1&&(X.push(le),E.push(le),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,X))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let ye=0;ye<y.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[ye]);let Ge=n.get(y[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let y=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function j(T){return Math.min(r.maxSamples,T.samples)}function ee(T){let y=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function re(T){let y=a.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function F(T,y){let Z=T.colorSpace,oe=T.format,ce=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||Z!==ni&&Z!==Yn&&($e.getTransfer(Z)===nt?(oe!==sn||ce!==Dn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),y}function L(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=w,this.setTexture2D=K,this.setTexture2DArray=ie,this.setTexture3D=k,this.setTextureCube=q,this.rebindTextures=se,this.setupRenderTarget=$,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=G,this.setupDepthRenderbuffer=Q,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ee}function qg(i,e){function t(n,r=Yn){let s,a=$e.getTransfer(r);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===Pl)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===kh)return i.RGB;if(n===sn)return i.RGBA;if(n===zh)return i.LUMINANCE;if(n===Gh)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===Wh)return i.RED;if(n===Dl)return i.RED_INTEGER;if(n===Hh)return i.RG;if(n===Nl)return i.RG_INTEGER;if(n===Ul)return i.RGBA_INTEGER;if(n===Ms||n===Es||n===Ts||n===As)if(a===nt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===As)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Es)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ts)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===As)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vo||n===xo||n===yo||n===bo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===So||n===Mo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===wo||n===So)return a===nt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Eo||n===To||n===Ao||n===Co||n===Ro||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Oo||n===Fo||n===Vo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Eo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===To)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ao)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Co)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ro)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Do)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Vo)return a===nt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cs||n===Bo||n===ko)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Cs)return a===nt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ko)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===zo||n===Go||n===Wo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Cs)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===tr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var rl=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zn=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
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

}`,sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pn({vertexShader:Kg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Rt(new Ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends Nn{constructor(e,t){super();let n=this,r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,m=null,g=null,_=new sl,f=t.getContextAttributes(),p=null,M=null,v=[],b=[],N=new he,P=null,R=new kt;R.layers.enable(1),R.viewport=new ct;let U=new kt;U.layers.enable(2),U.viewport=new ct;let W=[R,U],x=new rl;x.layers.enable(1),x.layers.enable(2);let w=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let I=v[D];return I===void 0&&(I=new xr,v[D]=I),I.getTargetRaySpace()},this.getControllerGrip=function(D){let I=v[D];return I===void 0&&(I=new xr,v[D]=I),I.getGripSpace()},this.getHand=function(D){let I=v[D];return I===void 0&&(I=new xr,v[D]=I),I.getHandSpace()};function J(D){let I=b.indexOf(D.inputSource);if(I===-1)return;let C=v[I];C!==void 0&&(C.update(D.inputSource,D.frame,c||a),C.dispatchEvent({type:D.type,data:D.inputSource}))}function K(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",ie);for(let D=0;D<v.length;D++){let I=b[D];I!==null&&(b[D]=null,v[D].disconnect(I))}w=null,B=null,_.reset(),e.setRenderTarget(p),m=null,d=null,u=null,r=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){s=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(D){if(r=D,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",K),r.addEventListener("inputsourceschange",ie),f.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(N),r.renderState.layers===void 0){let I={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,I),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Un(m.framebufferWidth,m.framebufferHeight,{format:sn,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let I=null,C=null,S=null;f.depth&&(S=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,I=f.stencil?nr:Ki,C=f.stencil?tr:_i);let Q={colorFormat:t.RGBA8,depthFormat:S,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(Q),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Un(d.textureWidth,d.textureHeight,{format:sn,type:Dn,depthTexture:new Hs(d.textureWidth,d.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,I),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ne.setContext(r),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ie(D){for(let I=0;I<D.removed.length;I++){let C=D.removed[I],S=b.indexOf(C);S>=0&&(b[S]=null,v[S].disconnect(C))}for(let I=0;I<D.added.length;I++){let C=D.added[I],S=b.indexOf(C);if(S===-1){for(let se=0;se<v.length;se++)if(se>=b.length){b.push(C),S=se;break}else if(b[se]===null){b[se]=C,S=se;break}if(S===-1)break}let Q=v[S];Q&&Q.connect(C)}}let k=new V,q=new V;function O(D,I,C){k.setFromMatrixPosition(I.matrixWorld),q.setFromMatrixPosition(C.matrixWorld);let S=k.distanceTo(q),Q=I.projectionMatrix.elements,se=C.projectionMatrix.elements,$=Q[14]/(Q[10]-1),ue=Q[14]/(Q[10]+1),X=(Q[9]+1)/Q[5],E=(Q[9]-1)/Q[5],G=(Q[8]-1)/Q[0],j=(se[8]+1)/se[0],ee=$*G,re=$*j,F=S/(-G+j),L=F*-G;if(I.matrixWorld.decompose(D.position,D.quaternion,D.scale),D.translateX(L),D.translateZ(F),D.matrixWorld.compose(D.position,D.quaternion,D.scale),D.matrixWorldInverse.copy(D.matrixWorld).invert(),Q[10]===-1)D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse);else{let T=$+F,y=ue+F,Z=ee-L,oe=re+(S-L),ce=X*ue/y*T,le=E*ue/y*T;D.projectionMatrix.makePerspective(Z,oe,ce,le,T,y),D.projectionMatrixInverse.copy(D.projectionMatrix).invert()}}function de(D,I){I===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(I.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(r===null)return;let I=D.near,C=D.far;_.texture!==null&&(_.depthNear>0&&(I=_.depthNear),_.depthFar>0&&(C=_.depthFar)),x.near=U.near=R.near=I,x.far=U.far=R.far=C,(w!==x.near||B!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),w=x.near,B=x.far);let S=D.parent,Q=x.cameras;de(x,S);for(let se=0;se<Q.length;se++)de(Q[se],S);Q.length===2?O(x,R,U):x.projectionMatrix.copy(R.projectionMatrix),pe(D,x,S)};function pe(D,I,C){C===null?D.matrix.copy(I.matrixWorld):(D.matrix.copy(C.matrixWorld),D.matrix.invert(),D.matrix.multiply(I.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Sr*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=D)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let me=null;function De(D,I){if(h=I.getViewerPose(c||a),g=I,h!==null){let C=h.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let S=!1;C.length!==x.cameras.length&&(x.cameras.length=0,S=!0);for(let se=0;se<C.length;se++){let $=C[se],ue=null;if(m!==null)ue=m.getViewport($);else{let E=u.getViewSubImage(d,$);ue=E.viewport,se===0&&(e.setRenderTargetTextures(M,E.colorTexture,d.ignoreDepthValues?void 0:E.depthStencilTexture),e.setRenderTarget(M))}let X=W[se];X===void 0&&(X=new kt,X.layers.enable(se),X.viewport=new ct,W[se]=X),X.matrix.fromArray($.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray($.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ue.x,ue.y,ue.width,ue.height),se===0&&(x.matrix.copy(X.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),S===!0&&x.cameras.push(X)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let se=u.getDepthInformation(C[0]);se&&se.isValid&&se.texture&&_.init(e,se,r.renderState)}}for(let C=0;C<v.length;C++){let S=b[C],Q=v[C];S!==null&&Q!==void 0&&Q.update(S,I,c||a)}me&&me(D,I),I.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:I}),g=null}let Ne=new jh;Ne.setAnimationLoop(De),this.setAnimationLoop=function(D){me=D},this.dispose=function(){}}},ui=new fn,Jg=new rt;function $g(i,e){function t(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,$h(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function r(f,p,M,v,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(f,p):p.isMeshToonMaterial?(s(f,p),u(f,p)):p.isMeshPhongMaterial?(s(f,p),h(f,p)):p.isMeshStandardMaterial?(s(f,p),d(f,p),p.isMeshPhysicalMaterial&&m(f,p,b)):p.isMeshMatcapMaterial?(s(f,p),g(f,p)):p.isMeshDepthMaterial?s(f,p):p.isMeshDistanceMaterial?(s(f,p),_(f,p)):p.isMeshNormalMaterial?s(f,p):p.isLineBasicMaterial?(a(f,p),p.isLineDashedMaterial&&o(f,p)):p.isPointsMaterial?l(f,p,M,v):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,t(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===Nt&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,t(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===Nt&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,t(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,t(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);let M=e.get(p),v=M.envMap,b=M.envMapRotation;v&&(f.envMap.value=v,ui.copy(b),ui.x*=-1,ui.y*=-1,ui.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),f.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(ui)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,f.aoMapTransform))}function a(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform))}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,M,v){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*M,f.scale.value=v*.5,p.map&&(f.map.value=p.map,t(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,t(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,t(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function u(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function d(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function m(f,p,M){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nt&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){let M=e.get(p).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function jg(i,e,t,n){let r={},s={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let b=v.program;n.uniformBlockBinding(M,b)}function c(M,v){let b=r[M.id];b===void 0&&(g(M),b=h(M),r[M.id]=b,M.addEventListener("dispose",f));let N=v.program;n.updateUBOMapping(M,N);let P=e.render.frame;s[M.id]!==P&&(d(M),s[M.id]=P)}function h(M){let v=u();M.__bindingPointIndex=v;let b=i.createBuffer(),N=M.__size,P=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,N,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=r[M.id],b=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let P=0,R=b.length;P<R;P++){let U=Array.isArray(b[P])?b[P]:[b[P]];for(let W=0,x=U.length;W<x;W++){let w=U[W];if(m(w,P,W,N)===!0){let B=w.__offset,J=Array.isArray(w.value)?w.value:[w.value],K=0;for(let ie=0;ie<J.length;ie++){let k=J[ie],q=_(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,B+K,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,K),K+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,v,b,N){let P=M.value,R=v+"_"+b;if(N[R]===void 0)return typeof P=="number"||typeof P=="boolean"?N[R]=P:N[R]=P.clone(),!0;{let U=N[R];if(typeof P=="number"||typeof P=="boolean"){if(U!==P)return N[R]=P,!0}else if(U.equals(P)===!1)return U.copy(P),!0}return!1}function g(M){let v=M.uniforms,b=0,N=16;for(let R=0,U=v.length;R<U;R++){let W=Array.isArray(v[R])?v[R]:[v[R]];for(let x=0,w=W.length;x<w;x++){let B=W[x],J=Array.isArray(B.value)?B.value:[B.value];for(let K=0,ie=J.length;K<ie;K++){let k=J[K],q=_(k),O=b%N,de=O%q.boundary,pe=O+de;b+=de,pe!==0&&N-pe<q.storage&&(b+=N-pe),B.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=q.storage}}}let P=b%N;return P>0&&(b+=N-P),M.__size=b,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function f(M){let v=M.target;v.removeEventListener("dispose",f);let b=a.indexOf(v.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function p(){for(let M in r)i.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Cr=class{constructor(e={}){let{canvas:t=ef(),context:n=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),g=new Int32Array(4),_=null,f=null,p=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=$n,this.toneMappingExposure=1;let v=this,b=!1,N=0,P=0,R=null,U=-1,W=null,x=new ct,w=new ct,B=null,J=new We(0),K=0,ie=t.width,k=t.height,q=1,O=null,de=null,pe=new ct(0,0,ie,k),me=new ct(0,0,ie,k),De=!1,Ne=new Tr,D=!1,I=!1,C=new rt,S=new rt,Q=new V,se=new ct,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ue=!1;function X(){return R===null?q:1}let E=n;function G(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r169"),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),E===null){let H="webgl2";if(E=G(H,A),E===null)throw G(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let j,ee,re,F,L,T,y,Z,oe,ce,le,Ae,ve,ye,Ge,ge,be,Ue,Oe,Te,He,ke,et,z;function Me(){j=new p0(E),j.init(),ke=new qg(E,j),ee=new l0(E,j,e,ke),re=new Wg(E),ee.reverseDepthBuffer&&re.buffers.depth.setReversed(!0),F=new _0(E),L=new Pg,T=new Xg(E,j,re,L,ee,ke,F),y=new h0(v),Z=new f0(v),oe=new Mf(E),et=new a0(E,oe),ce=new m0(E,oe,F,et),le=new x0(E,ce,oe,F),Oe=new v0(E,ee,T),ge=new c0(L),Ae=new Rg(v,y,Z,j,ee,et,ge),ve=new $g(v,L),ye=new Lg,Ge=new Vg(j),Ue=new s0(v,y,Z,re,le,d,l),be=new zg(v,le,ee),z=new jg(E,F,ee,re),Te=new o0(E,j,F),He=new g0(E,j,F),F.programs=Ae.programs,v.capabilities=ee,v.extensions=j,v.properties=L,v.renderLists=ye,v.shadowMap=be,v.state=re,v.info=F}Me();let ae=new al(v,E);this.xr=ae,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let A=j.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=j.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(ie,k,!1))},this.getSize=function(A){return A.set(ie,k)},this.setSize=function(A,H,te=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ie=A,k=H,t.width=Math.floor(A*q),t.height=Math.floor(H*q),te===!0&&(t.style.width=A+"px",t.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ie*q,k*q).floor()},this.setDrawingBufferSize=function(A,H,te){ie=A,k=H,q=te,t.width=Math.floor(A*te),t.height=Math.floor(H*te),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,H,te,ne){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,H,te,ne),re.viewport(x.copy(pe).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(me)},this.setScissor=function(A,H,te,ne){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,H,te,ne),re.scissor(w.copy(me).multiplyScalar(q).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(A){re.setScissorTest(De=A)},this.setOpaqueSort=function(A){O=A},this.setTransparentSort=function(A){de=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(A=!0,H=!0,te=!0){let ne=0;if(A){let Y=!1;if(R!==null){let _e=R.texture.format;Y=_e===Ul||_e===Nl||_e===Dl}if(Y){let _e=R.texture.type,Se=_e===Dn||_e===_i||_e===wr||_e===tr||_e===Il||_e===Ll,Ce=Ue.getClearColor(),Re=Ue.getClearAlpha(),Fe=Ce.r,Be=Ce.g,Ie=Ce.b;Se?(m[0]=Fe,m[1]=Be,m[2]=Ie,m[3]=Re,E.clearBufferuiv(E.COLOR,0,m)):(g[0]=Fe,g[1]=Be,g[2]=Ie,g[3]=Re,E.clearBufferiv(E.COLOR,0,g))}else ne|=E.COLOR_BUFFER_BIT}H&&(ne|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),te&&(ne|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),ye.dispose(),Ge.dispose(),L.dispose(),y.dispose(),Z.dispose(),le.dispose(),et.dispose(),z.dispose(),Ae.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",fc),ae.removeEventListener("sessionend",pc),si.stop()};function fe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let A=F.autoReset,H=be.enabled,te=be.autoUpdate,ne=be.needsUpdate,Y=be.type;Me(),F.autoReset=A,be.enabled=H,be.autoUpdate=te,be.needsUpdate=ne,be.type=Y}function Ee(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){let H=A.target;H.removeEventListener("dispose",qe),dt(H)}function dt(A){It(A),L.remove(A)}function It(A){let H=L.get(A).programs;H!==void 0&&(H.forEach(function(te){Ae.releaseProgram(te)}),A.isShaderMaterial&&Ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,te,ne,Y,_e){H===null&&(H=$);let Se=Y.isMesh&&Y.matrixWorld.determinant()<0,Ce=Ku(A,H,te,ne,Y);re.setMaterial(ne,Se);let Re=te.index,Fe=1;if(ne.wireframe===!0){if(Re=ce.getWireframeAttribute(te),Re===void 0)return;Fe=2}let Be=te.drawRange,Ie=te.attributes.position,je=Be.start*Fe,tt=(Be.start+Be.count)*Fe;_e!==null&&(je=Math.max(je,_e.start*Fe),tt=Math.min(tt,(_e.start+_e.count)*Fe)),Re!==null?(je=Math.max(je,0),tt=Math.min(tt,Re.count)):Ie!=null&&(je=Math.max(je,0),tt=Math.min(tt,Ie.count));let lt=tt-je;if(lt<0||lt===1/0)return;et.setup(Y,ne,Ce,te,Re);let Ot,Ze=Te;if(Re!==null&&(Ot=oe.get(Re),Ze=He,Ze.setIndex(Ot)),Y.isMesh)ne.wireframe===!0?(re.setLineWidth(ne.wireframeLinewidth*X()),Ze.setMode(E.LINES)):Ze.setMode(E.TRIANGLES);else if(Y.isLine){let Le=ne.linewidth;Le===void 0&&(Le=1),re.setLineWidth(Le*X()),Y.isLineSegments?Ze.setMode(E.LINES):Y.isLineLoop?Ze.setMode(E.LINE_LOOP):Ze.setMode(E.LINE_STRIP)}else Y.isPoints?Ze.setMode(E.POINTS):Y.isSprite&&Ze.setMode(E.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ze.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Ze.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let Le=Y._multiDrawStarts,bt=Y._multiDrawCounts,Je=Y._multiDrawCount,jt=Re?oe.get(Re).bytesPerElement:1,Ri=L.get(ne).currentProgram.getUniforms();for(let Ft=0;Ft<Je;Ft++)Ri.setValue(E,"_gl_DrawID",Ft),Ze.render(Le[Ft]/jt,bt[Ft])}else if(Y.isInstancedMesh)Ze.renderInstances(je,lt,Y.count);else if(te.isInstancedBufferGeometry){let Le=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,bt=Math.min(te.instanceCount,Le);Ze.renderInstances(je,lt,bt)}else Ze.render(je,lt)};function Ye(A,H,te){A.transparent===!0&&A.side===Pn&&A.forceSinglePass===!1?(A.side=Nt,A.needsUpdate=!0,Yr(A,H,te),A.side=Qn,A.needsUpdate=!0,Yr(A,H,te),A.side=Pn):Yr(A,H,te)}this.compile=function(A,H,te=null){te===null&&(te=A),f=Ge.get(te),f.init(H),M.push(f),te.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),A!==te&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(H.layers)&&(f.pushLight(Y),Y.castShadow&&f.pushShadow(Y))}),f.setupLights();let ne=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let _e=Y.material;if(_e)if(Array.isArray(_e))for(let Se=0;Se<_e.length;Se++){let Ce=_e[Se];Ye(Ce,te,Y),ne.add(Ce)}else Ye(_e,te,Y),ne.add(_e)}),M.pop(),f=null,ne},this.compileAsync=function(A,H,te=null){let ne=this.compile(A,H,te);return new Promise(Y=>{function _e(){if(ne.forEach(function(Se){L.get(Se).currentProgram.isReady()&&ne.delete(Se)}),ne.size===0){Y(A);return}setTimeout(_e,10)}j.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Lt=null;function wn(A){Lt&&Lt(A)}function fc(){si.stop()}function pc(){si.start()}let si=new jh;si.setAnimationLoop(wn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(A){Lt=A,ae.setAnimationLoop(A),A===null?si.stop():si.start()},ae.addEventListener("sessionstart",fc),ae.addEventListener("sessionend",pc),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(H),H=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,H,R),f=Ge.get(A,M.length),f.init(H),M.push(f),S.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ne.setFromProjectionMatrix(S),I=this.localClippingEnabled,D=ge.init(this.clippingPlanes,I),_=ye.get(A,p.length),_.init(),p.push(_),ae.enabled===!0&&ae.isPresenting===!0){let _e=v.xr.getDepthSensingMesh();_e!==null&&xa(_e,H,-1/0,v.sortObjects)}xa(A,H,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(O,de),ue=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,ue&&Ue.addToRenderList(_,A),this.info.render.frame++,D===!0&&ge.beginShadows();let te=f.state.shadowsArray;be.render(te,A,H),D===!0&&ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=_.opaque,Y=_.transmissive;if(f.setupLights(),H.isArrayCamera){let _e=H.cameras;if(Y.length>0)for(let Se=0,Ce=_e.length;Se<Ce;Se++){let Re=_e[Se];gc(ne,Y,A,Re)}ue&&Ue.render(A);for(let Se=0,Ce=_e.length;Se<Ce;Se++){let Re=_e[Se];mc(_,A,Re,Re.viewport)}}else Y.length>0&&gc(ne,Y,A,H),ue&&Ue.render(A),mc(_,A,H);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,H),et.resetDefaultState(),U=-1,W=null,M.pop(),M.length>0?(f=M[M.length-1],D===!0&&ge.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function xa(A,H,te,ne){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ne.intersectsSprite(A)){ne&&se.setFromMatrixPosition(A.matrixWorld).applyMatrix4(S);let Se=le.update(A),Ce=A.material;Ce.visible&&_.push(A,Se,Ce,te,se.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ne.intersectsObject(A))){let Se=le.update(A),Ce=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),se.copy(A.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),se.copy(Se.boundingSphere.center)),se.applyMatrix4(A.matrixWorld).applyMatrix4(S)),Array.isArray(Ce)){let Re=Se.groups;for(let Fe=0,Be=Re.length;Fe<Be;Fe++){let Ie=Re[Fe],je=Ce[Ie.materialIndex];je&&je.visible&&_.push(A,Se,je,te,se.z,Ie)}}else Ce.visible&&_.push(A,Se,Ce,te,se.z,null)}}let _e=A.children;for(let Se=0,Ce=_e.length;Se<Ce;Se++)xa(_e[Se],H,te,ne)}function mc(A,H,te,ne){let Y=A.opaque,_e=A.transmissive,Se=A.transparent;f.setupLightsView(te),D===!0&&ge.setGlobalState(v.clippingPlanes,te),ne&&re.viewport(x.copy(ne)),Y.length>0&&qr(Y,H,te),_e.length>0&&qr(_e,H,te),Se.length>0&&qr(Se,H,te),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function gc(A,H,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[ne.id]===void 0&&(f.state.transmissionRenderTarget[ne.id]=new Un(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Vr:Dn,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));let _e=f.state.transmissionRenderTarget[ne.id],Se=ne.viewport||x;_e.setSize(Se.z,Se.w);let Ce=v.getRenderTarget();v.setRenderTarget(_e),v.getClearColor(J),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),ue&&Ue.render(te);let Re=v.toneMapping;v.toneMapping=$n;let Fe=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),f.setupLightsView(ne),D===!0&&ge.setGlobalState(v.clippingPlanes,ne),qr(A,te,ne),T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e),j.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Ie=0,je=H.length;Ie<je;Ie++){let tt=H[Ie],lt=tt.object,Ot=tt.geometry,Ze=tt.material,Le=tt.group;if(Ze.side===Pn&&lt.layers.test(ne.layers)){let bt=Ze.side;Ze.side=Nt,Ze.needsUpdate=!0,_c(lt,te,ne,Ot,Ze,Le),Ze.side=bt,Ze.needsUpdate=!0,Be=!0}}Be===!0&&(T.updateMultisampleRenderTarget(_e),T.updateRenderTargetMipmap(_e))}v.setRenderTarget(Ce),v.setClearColor(J,K),Fe!==void 0&&(ne.viewport=Fe),v.toneMapping=Re}function qr(A,H,te){let ne=H.isScene===!0?H.overrideMaterial:null;for(let Y=0,_e=A.length;Y<_e;Y++){let Se=A[Y],Ce=Se.object,Re=Se.geometry,Fe=ne===null?Se.material:ne,Be=Se.group;Ce.layers.test(te.layers)&&_c(Ce,H,te,Re,Fe,Be)}}function _c(A,H,te,ne,Y,_e){A.onBeforeRender(v,H,te,ne,Y,_e),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,H,te,ne,A,_e),Y.transparent===!0&&Y.side===Pn&&Y.forceSinglePass===!1?(Y.side=Nt,Y.needsUpdate=!0,v.renderBufferDirect(te,H,ne,Y,A,_e),Y.side=Qn,Y.needsUpdate=!0,v.renderBufferDirect(te,H,ne,Y,A,_e),Y.side=Pn):v.renderBufferDirect(te,H,ne,Y,A,_e),A.onAfterRender(v,H,te,ne,Y,_e)}function Yr(A,H,te){H.isScene!==!0&&(H=$);let ne=L.get(A),Y=f.state.lights,_e=f.state.shadowsArray,Se=Y.state.version,Ce=Ae.getParameters(A,Y.state,_e,H,te),Re=Ae.getProgramCacheKey(Ce),Fe=ne.programs;ne.environment=A.isMeshStandardMaterial?H.environment:null,ne.fog=H.fog,ne.envMap=(A.isMeshStandardMaterial?Z:y).get(A.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",qe),Fe=new Map,ne.programs=Fe);let Be=Fe.get(Re);if(Be!==void 0){if(ne.currentProgram===Be&&ne.lightsStateVersion===Se)return xc(A,Ce),Be}else Ce.uniforms=Ae.getUniforms(A),A.onBeforeCompile(Ce,v),Be=Ae.acquireProgram(Ce,Re),Fe.set(Re,Be),ne.uniforms=Ce.uniforms;let Ie=ne.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ie.clippingPlanes=ge.uniform),xc(A,Ce),ne.needsLights=Ju(A),ne.lightsStateVersion=Se,ne.needsLights&&(Ie.ambientLightColor.value=Y.state.ambient,Ie.lightProbe.value=Y.state.probe,Ie.directionalLights.value=Y.state.directional,Ie.directionalLightShadows.value=Y.state.directionalShadow,Ie.spotLights.value=Y.state.spot,Ie.spotLightShadows.value=Y.state.spotShadow,Ie.rectAreaLights.value=Y.state.rectArea,Ie.ltc_1.value=Y.state.rectAreaLTC1,Ie.ltc_2.value=Y.state.rectAreaLTC2,Ie.pointLights.value=Y.state.point,Ie.pointLightShadows.value=Y.state.pointShadow,Ie.hemisphereLights.value=Y.state.hemi,Ie.directionalShadowMap.value=Y.state.directionalShadowMap,Ie.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ie.spotShadowMap.value=Y.state.spotShadowMap,Ie.spotLightMatrix.value=Y.state.spotLightMatrix,Ie.spotLightMap.value=Y.state.spotLightMap,Ie.pointShadowMap.value=Y.state.pointShadowMap,Ie.pointShadowMatrix.value=Y.state.pointShadowMatrix),ne.currentProgram=Be,ne.uniformsList=null,Be}function vc(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=$i.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function xc(A,H){let te=L.get(A);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function Ku(A,H,te,ne,Y){H.isScene!==!0&&(H=$),T.resetTextureUnits();let _e=H.fog,Se=ne.isMeshStandardMaterial?H.environment:null,Ce=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ni,Re=(ne.isMeshStandardMaterial?Z:y).get(ne.envMap||Se),Fe=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,Be=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Ie=!!te.morphAttributes.position,je=!!te.morphAttributes.normal,tt=!!te.morphAttributes.color,lt=$n;ne.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(lt=v.toneMapping);let Ot=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ze=Ot!==void 0?Ot.length:0,Le=L.get(ne),bt=f.state.lights;if(D===!0&&(I===!0||A!==W)){let Wt=A===W&&ne.id===U;ge.setState(ne,A,Wt)}let Je=!1;ne.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==bt.state.version||Le.outputColorSpace!==Ce||Y.isBatchedMesh&&Le.batching===!1||!Y.isBatchedMesh&&Le.batching===!0||Y.isBatchedMesh&&Le.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Le.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Le.instancing===!1||!Y.isInstancedMesh&&Le.instancing===!0||Y.isSkinnedMesh&&Le.skinning===!1||!Y.isSkinnedMesh&&Le.skinning===!0||Y.isInstancedMesh&&Le.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Le.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Le.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Le.instancingMorph===!1&&Y.morphTexture!==null||Le.envMap!==Re||ne.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ge.numPlanes||Le.numIntersection!==ge.numIntersection)||Le.vertexAlphas!==Fe||Le.vertexTangents!==Be||Le.morphTargets!==Ie||Le.morphNormals!==je||Le.morphColors!==tt||Le.toneMapping!==lt||Le.morphTargetsCount!==Ze)&&(Je=!0):(Je=!0,Le.__version=ne.version);let jt=Le.currentProgram;Je===!0&&(jt=Yr(ne,H,Y));let Ri=!1,Ft=!1,ya=!1,ht=jt.getUniforms(),kn=Le.uniforms;if(re.useProgram(jt.program)&&(Ri=!0,Ft=!0,ya=!0),ne.id!==U&&(U=ne.id,Ft=!0),Ri||W!==A){ee.reverseDepthBuffer?(C.copy(A.projectionMatrix),nf(C),rf(C),ht.setValue(E,"projectionMatrix",C)):ht.setValue(E,"projectionMatrix",A.projectionMatrix),ht.setValue(E,"viewMatrix",A.matrixWorldInverse);let Wt=ht.map.cameraPosition;Wt!==void 0&&Wt.setValue(E,Q.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&ht.setValue(E,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&ht.setValue(E,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Ft=!0,ya=!0)}if(Y.isSkinnedMesh){ht.setOptional(E,Y,"bindMatrix"),ht.setOptional(E,Y,"bindMatrixInverse");let Wt=Y.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),ht.setValue(E,"boneTexture",Wt.boneTexture,T))}Y.isBatchedMesh&&(ht.setOptional(E,Y,"batchingTexture"),ht.setValue(E,"batchingTexture",Y._matricesTexture,T),ht.setOptional(E,Y,"batchingIdTexture"),ht.setValue(E,"batchingIdTexture",Y._indirectTexture,T),ht.setOptional(E,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ht.setValue(E,"batchingColorTexture",Y._colorsTexture,T));let ba=te.morphAttributes;if((ba.position!==void 0||ba.normal!==void 0||ba.color!==void 0)&&Oe.update(Y,te,jt),(Ft||Le.receiveShadow!==Y.receiveShadow)&&(Le.receiveShadow=Y.receiveShadow,ht.setValue(E,"receiveShadow",Y.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(kn.envMap.value=Re,kn.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&H.environment!==null&&(kn.envMapIntensity.value=H.environmentIntensity),Ft&&(ht.setValue(E,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&Zu(kn,ya),_e&&ne.fog===!0&&ve.refreshFogUniforms(kn,_e),ve.refreshMaterialUniforms(kn,ne,q,k,f.state.transmissionRenderTarget[A.id]),$i.upload(E,vc(Le),kn,T)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&($i.upload(E,vc(Le),kn,T),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&ht.setValue(E,"center",Y.center),ht.setValue(E,"modelViewMatrix",Y.modelViewMatrix),ht.setValue(E,"normalMatrix",Y.normalMatrix),ht.setValue(E,"modelMatrix",Y.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let Wt=ne.uniformsGroups;for(let wa=0,$u=Wt.length;wa<$u;wa++){let yc=Wt[wa];z.update(yc,jt),z.bind(yc,jt)}}return jt}function Zu(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Ju(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,H,te){L.get(A.texture).__webglTexture=H,L.get(A.depthTexture).__webglTexture=te;let ne=L.get(A);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let te=L.get(A);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,te=0){R=A,N=H,P=te;let ne=!0,Y=null,_e=!1,Se=!1;if(A){let Re=L.get(A);if(Re.__useDefaultFramebuffer!==void 0)re.bindFramebuffer(E.FRAMEBUFFER,null),ne=!1;else if(Re.__webglFramebuffer===void 0)T.setupRenderTarget(A);else if(Re.__hasExternalTextures)T.rebindTextures(A,L.get(A.texture).__webglTexture,L.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ie=A.depthTexture;if(Re.__boundDepthTexture!==Ie){if(Ie!==null&&L.has(Ie)&&(A.width!==Ie.image.width||A.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(A)}}let Fe=A.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Se=!0);let Be=L.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Be[H])?Y=Be[H][te]:Y=Be[H],_e=!0):A.samples>0&&T.useMultisampledRTT(A)===!1?Y=L.get(A).__webglMultisampledFramebuffer:Array.isArray(Be)?Y=Be[te]:Y=Be,x.copy(A.viewport),w.copy(A.scissor),B=A.scissorTest}else x.copy(pe).multiplyScalar(q).floor(),w.copy(me).multiplyScalar(q).floor(),B=De;if(re.bindFramebuffer(E.FRAMEBUFFER,Y)&&ne&&re.drawBuffers(A,Y),re.viewport(x),re.scissor(w),re.setScissorTest(B),_e){let Re=L.get(A.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+H,Re.__webglTexture,te)}else if(Se){let Re=L.get(A.texture),Fe=H||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Re.__webglTexture,te||0,Fe)}U=-1},this.readRenderTargetPixels=function(A,H,te,ne,Y,_e,Se){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){re.bindFramebuffer(E.FRAMEBUFFER,Ce);try{let Re=A.texture,Fe=Re.format,Be=Re.type;if(!ee.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-ne&&te>=0&&te<=A.height-Y&&E.readPixels(H,te,ne,Y,ke.convert(Fe),ke.convert(Be),_e)}finally{let Re=R!==null?L.get(R).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(A,H,te,ne,Y,_e,Se){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=L.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Se!==void 0&&(Ce=Ce[Se]),Ce){let Re=A.texture,Fe=Re.format,Be=Re.type;if(!ee.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=A.width-ne&&te>=0&&te<=A.height-Y){re.bindFramebuffer(E.FRAMEBUFFER,Ce);let Ie=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Ie),E.bufferData(E.PIXEL_PACK_BUFFER,_e.byteLength,E.STREAM_READ),E.readPixels(H,te,ne,Y,ke.convert(Fe),ke.convert(Be),0);let je=R!==null?L.get(R).__webglFramebuffer:null;re.bindFramebuffer(E.FRAMEBUFFER,je);let tt=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await tf(E,tt,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Ie),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,_e),E.deleteBuffer(Ie),E.deleteSync(tt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,te=0){A.isTexture!==!0&&(Rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,A=arguments[1]);let ne=Math.pow(2,-te),Y=Math.floor(A.image.width*ne),_e=Math.floor(A.image.height*ne),Se=H!==null?H.x:0,Ce=H!==null?H.y:0;T.setTexture2D(A,0),E.copyTexSubImage2D(E.TEXTURE_2D,te,0,0,Se,Ce,Y,_e),re.unbindTexture()},this.copyTextureToTexture=function(A,H,te=null,ne=null,Y=0){A.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,A=arguments[1],H=arguments[2],Y=arguments[3]||0,te=null);let _e,Se,Ce,Re,Fe,Be;te!==null?(_e=te.max.x-te.min.x,Se=te.max.y-te.min.y,Ce=te.min.x,Re=te.min.y):(_e=A.image.width,Se=A.image.height,Ce=0,Re=0),ne!==null?(Fe=ne.x,Be=ne.y):(Fe=0,Be=0);let Ie=ke.convert(H.format),je=ke.convert(H.type);T.setTexture2D(H,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,H.unpackAlignment);let tt=E.getParameter(E.UNPACK_ROW_LENGTH),lt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ot=E.getParameter(E.UNPACK_SKIP_PIXELS),Ze=E.getParameter(E.UNPACK_SKIP_ROWS),Le=E.getParameter(E.UNPACK_SKIP_IMAGES),bt=A.isCompressedTexture?A.mipmaps[Y]:A.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,bt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,bt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ce),E.pixelStorei(E.UNPACK_SKIP_ROWS,Re),A.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Y,Fe,Be,_e,Se,Ie,je,bt.data):A.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Y,Fe,Be,bt.width,bt.height,Ie,bt.data):E.texSubImage2D(E.TEXTURE_2D,Y,Fe,Be,_e,Se,Ie,je,bt),E.pixelStorei(E.UNPACK_ROW_LENGTH,tt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,lt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ot),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ze),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Le),Y===0&&H.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),re.unbindTexture()},this.copyTextureToTexture3D=function(A,H,te=null,ne=null,Y=0){A.isTexture!==!0&&(Rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,A=arguments[2],H=arguments[3],Y=arguments[4]||0);let _e,Se,Ce,Re,Fe,Be,Ie,je,tt,lt=A.isCompressedTexture?A.mipmaps[Y]:A.image;te!==null?(_e=te.max.x-te.min.x,Se=te.max.y-te.min.y,Ce=te.max.z-te.min.z,Re=te.min.x,Fe=te.min.y,Be=te.min.z):(_e=lt.width,Se=lt.height,Ce=lt.depth,Re=0,Fe=0,Be=0),ne!==null?(Ie=ne.x,je=ne.y,tt=ne.z):(Ie=0,je=0,tt=0);let Ot=ke.convert(H.format),Ze=ke.convert(H.type),Le;if(H.isData3DTexture)T.setTexture3D(H,0),Le=E.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)T.setTexture2DArray(H,0),Le=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,H.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,H.unpackAlignment);let bt=E.getParameter(E.UNPACK_ROW_LENGTH),Je=E.getParameter(E.UNPACK_IMAGE_HEIGHT),jt=E.getParameter(E.UNPACK_SKIP_PIXELS),Ri=E.getParameter(E.UNPACK_SKIP_ROWS),Ft=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,lt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,lt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Re),E.pixelStorei(E.UNPACK_SKIP_ROWS,Fe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Be),A.isDataTexture||A.isData3DTexture?E.texSubImage3D(Le,Y,Ie,je,tt,_e,Se,Ce,Ot,Ze,lt.data):H.isCompressedArrayTexture?E.compressedTexSubImage3D(Le,Y,Ie,je,tt,_e,Se,Ce,Ot,lt.data):E.texSubImage3D(Le,Y,Ie,je,tt,_e,Se,Ce,Ot,Ze,lt),E.pixelStorei(E.UNPACK_ROW_LENGTH,bt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Je),E.pixelStorei(E.UNPACK_SKIP_PIXELS,jt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ri),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Ft),Y===0&&H.generateMipmaps&&E.generateMipmap(Le),re.unbindTexture()},this.initRenderTarget=function(A){L.get(A).__webglFramebuffer===void 0&&T.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?T.setTextureCube(A,0):A.isData3DTexture?T.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?T.setTexture2DArray(A,0):T.setTexture2D(A,0),re.unbindTexture()},this.resetState=function(){N=0,P=0,R=null,re.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Ol?"display-p3":"srgb",t.unpackColorSpace=$e.workingColorSpace===aa?"display-p3":"srgb"}};var Rr=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fn,this.environmentIntensity=1,this.environmentRotation=new fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Pr=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xs=new V,qs=new V,vh=new rt,gr=new vi,ms=new ir,ja=new V,xh=new V,ol=class extends Tt{constructor(e=new Kt,t=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Xs.fromBufferAttribute(t,r-1),qs.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Xs.distanceTo(qs);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere),ms.applyMatrix4(r),ms.radius+=s,e.ray.intersectsSphere(ms)===!1)return;vh.copy(r).invert(),gr.copy(e.ray).applyMatrix4(vh);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){let p=h.getX(_),M=h.getX(_+1),v=gs(this,e,gr,l,p,M);v&&t.push(v)}if(this.isLineLoop){let _=h.getX(g-1),f=h.getX(m),p=gs(this,e,gr,l,_,f);p&&t.push(p)}}else{let m=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=m,f=g-1;_<f;_+=c){let p=gs(this,e,gr,l,_,_+1);p&&t.push(p)}if(this.isLineLoop){let _=gs(this,e,gr,l,g-1,m);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}};function gs(i,e,t,n,r,s){let a=i.geometry.attributes.position;if(Xs.fromBufferAttribute(a,r),qs.fromBufferAttribute(a,s),t.distanceSqToSegment(Xs,qs,ja,xh)>n)return;ja.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ja);if(!(l<e.near||l>e.far))return{distance:l,point:xh.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var yh=new V,bh=new V,Ys=class extends ol{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)yh.fromBufferAttribute(t,r),bh.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+yh.distanceTo(bh);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zt=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,a;t?a=t:a=e*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===a)return r/(s-1);let h=n[r],d=n[r+1]-h,m=(a-h)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new he:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new V,r=[],s=[],a=[],o=new V,l=new rt;for(let m=0;m<=e;m++){let g=m/e;r[m]=this.getTangentAt(g,new V)}s[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(xt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,g))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(xt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],m*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends Zt{constructor(e=0,t=0,n=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);let o=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*u+this.aX,c=d*u+m*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ll=class extends Ir{constructor(e,t,n,r,s,a){super(e,t,n,n,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bl(){let i=0,e=0,t=0,n=0;function r(s,a,o,l){i=s,e=o,t=-3*s+3*a-2*o-l,n=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,u){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,m*=h,r(a,o,d,m)},calc:function(s){let a=s*s,o=a*s;return i+e*s+t*a+n*o}}}var _s=new V,Qa=new Bl,eo=new Bl,to=new Bl,cl=class extends Zt{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(_s.subVectors(r[0],r[1]).add(r[0]),c=_s);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(_s.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=_s),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),m),_=Math.pow(u.distanceToSquared(d),m),f=Math.pow(d.distanceToSquared(h),m);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),Qa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,f),eo.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,f),to.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,f)}else this.curveType==="catmullrom"&&(Qa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),eo.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),to.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Qa.calc(l),eo.calc(l),to.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function wh(i,e,t,n,r){let s=(n-e)*.5,a=(r-t)*.5,o=i*i,l=i*o;return(2*t-2*n+s+a)*l+(-3*t+3*n-2*s-a)*o+s*i+t}function Qg(i,e){let t=1-i;return t*t*e}function e1(i,e){return 2*(1-i)*i*e}function t1(i,e){return i*i*e}function yr(i,e,t,n){return Qg(i,e)+e1(i,t)+t1(i,n)}function n1(i,e){let t=1-i;return t*t*t*e}function i1(i,e){let t=1-i;return 3*t*t*i*e}function r1(i,e){return 3*(1-i)*i*i*e}function s1(i,e){return i*i*i*e}function br(i,e,t,n,r){return n1(i,e)+i1(i,t)+r1(i,n)+s1(i,r)}var Ks=class extends Zt{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(br(e,r.x,s.x,a.x,o.x),br(e,r.y,s.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hl=class extends Zt{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return n.set(br(e,r.x,s.x,a.x,o.x),br(e,r.y,s.y,a.y,o.y),br(e,r.z,s.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zs=class extends Zt{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Zt{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Js=class extends Zt{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(yr(e,r.x,s.x,a.x),yr(e,r.y,s.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Zt{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,a=this.v2;return n.set(yr(e,r.x,s.x,a.x),yr(e,r.y,s.y,a.y),yr(e,r.z,s.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$s=class extends Zt{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(wh(o,l.x,c.x,h.x,u.x),wh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:ll,CatmullRomCurve3:cl,CubicBezierCurve:Ks,CubicBezierCurve3:hl,EllipseCurve:Ir,LineCurve:Zs,LineCurve3:ul,QuadraticBezierCurve:Js,QuadraticBezierCurve3:dl,SplineCurve:$s}),pl=class extends Zt{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let a=r[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new fl[r.type]().fromJSON(r))}return this}},ln=class extends pl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zs(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Js(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,a){let o=new Ks(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $s(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,r,s,a),this}absarc(e,t,n,r,s,a){return this.absellipse(e,t,n,n,r,s,a),this}ellipse(e,t,n,r,s,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,a,o,l),this}absellipse(e,t,n,r,s,a,o,l){let c=new Ir(e,t,n,r,s,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var vs=new V,xs=new V,no=new V,ys=new Kn,js=class extends Kt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Zi*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:_,b:f,c:p}=ys;if(_.fromBufferAttribute(o,c[0]),f.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),ys.getNormal(no),u[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,u[1]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,u[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let v=(M+1)%3,b=u[M],N=u[v],P=ys[h[M]],R=ys[h[v]],U=`${b}_${N}`,W=`${N}_${b}`;W in d&&d[W]?(no.dot(d[W].normal)<=s&&(m.push(P.x,P.y,P.z),m.push(R.x,R.y,R.z)),d[W]=null):U in d||(d[U]={index0:c[M],index1:c[v],normal:no.clone()})}}for(let g in d)if(d[g]){let{index0:_,index1:f}=d[g];vs.fromBufferAttribute(o,_),xs.fromBufferAttribute(o,f),m.push(vs.x,vs.y,vs.z),m.push(xs.x,xs.y,xs.z)}this.setAttribute("position",new yt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Yt=class extends ln{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new ln().fromJSON(r))}return this}},a1={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=iu(i,0,r,t,!0),a=[];if(!s||s.next===s.prev)return a;let o,l,c,h,u,d,m;if(n&&(s=u1(i,e,s,t)),i.length>80*t){o=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);m=Math.max(c-o,h-l),m=m!==0?32767/m:0}return Lr(s,a,t,o,l,m,0),a}};function iu(i,e,t,n,r){let s,a;if(r===w1(i,e,t,n)>0)for(s=e;s<t;s+=n)a=Sh(s,i[s],i[s+1],a);else for(s=t-n;s>=e;s-=n)a=Sh(s,i[s],i[s+1],a);return a&&la(a,a.next)&&(Nr(a),a=a.next),a}function yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(la(t,t.next)||at(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,r,s,a){if(!i)return;!a&&s&&g1(i,n,r,s);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?l1(i,n,r,s):o1(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),Nr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=c1(yi(i),e,t),Lr(i,e,t,n,r,s,2)):a===2&&h1(i,e,t,n,r,s):Lr(yi(i),e,t,n,r,s,1);break}}}function o1(i){let e=i.prev,t=i,n=i.next;if(at(e,t,n)>=0)return!1;let r=e.x,s=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=r<s?r<a?r:a:s<a?s:a,u=o<l?o<c?o:c:l<c?l:c,d=r>s?r>a?r:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=m&&qi(r,o,s,l,a,c,g.x,g.y)&&at(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function l1(i,e,t,n){let r=i.prev,s=i,a=i.next;if(at(r,s,a)>=0)return!1;let o=r.x,l=s.x,c=a.x,h=r.y,u=s.y,d=a.y,m=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=o>l?o>c?o:c:l>c?l:c,f=h>u?h>d?h:d:u>d?u:d,p=ml(m,g,e,t,n),M=ml(_,f,e,t,n),v=i.prevZ,b=i.nextZ;for(;v&&v.z>=p&&b&&b.z<=M;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==r&&v!==a&&qi(o,h,l,u,c,d,v.x,v.y)&&at(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=m&&b.x<=_&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&qi(o,h,l,u,c,d,b.x,b.y)&&at(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=p;){if(v.x>=m&&v.x<=_&&v.y>=g&&v.y<=f&&v!==r&&v!==a&&qi(o,h,l,u,c,d,v.x,v.y)&&at(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=M;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=f&&b!==r&&b!==a&&qi(o,h,l,u,c,d,b.x,b.y)&&at(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function c1(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!la(r,s)&&ru(r,n,n.next,s)&&Dr(r,s)&&Dr(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),Nr(n),Nr(n.next),n=i=s),n=n.next}while(n!==i);return yi(n)}function h1(i,e,t,n,r,s){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&x1(a,o)){let l=su(a,o);a=yi(a,a.next),l=yi(l,l.next),Lr(a,e,t,n,r,s,0),Lr(l,e,t,n,r,s,0);return}o=o.next}a=a.next}while(a!==i)}function u1(i,e,t,n){let r=[],s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*n,l=s<a-1?e[s+1]*n:i.length,c=iu(i,o,l,n,!1),c===c.next&&(c.steiner=!0),r.push(v1(c));for(r.sort(d1),s=0;s<r.length;s++)t=f1(r[s],t);return t}function d1(i,e){return i.x-e.x}function f1(i,e){let t=p1(i,e);if(!t)return e;let n=su(t,i);return yi(n,n.next),yi(t,t.next)}function p1(i,e){let t=e,n=-1/0,r,s=i.x,a=i.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&qi(a<c?s:n,a,l,c,a<c?n:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),Dr(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&m1(r,t)))&&(r=t,h=u)),t=t.next;while(t!==o);return r}function m1(i,e){return at(i.prev,i,e.prev)<0&&at(e.next,i,i.next)<0}function g1(i,e,t,n){let r=i;do r.z===0&&(r.z=ml(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,_1(r)}function _1(i){let e,t,n,r,s,a,o,l,c=1;do{for(t=i,i=null,s=null,a=0;t;){for(a++,n=t,o=0,e=0;e<c&&(o++,n=n.nextZ,!!n);e++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,o--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(a>1);return i}function ml(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function v1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function qi(i,e,t,n,r,s,a,o){return(r-a)*(e-o)>=(i-a)*(s-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(n-o)}function x1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!y1(i,e)&&(Dr(i,e)&&Dr(e,i)&&b1(i,e)&&(at(i.prev,i,e.prev)||at(i,e.prev,e))||la(i,e)&&at(i.prev,i,i.next)>0&&at(e.prev,e,e.next)>0)}function at(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function la(i,e){return i.x===e.x&&i.y===e.y}function ru(i,e,t,n){let r=ws(at(i,e,t)),s=ws(at(i,e,n)),a=ws(at(t,n,i)),o=ws(at(t,n,e));return!!(r!==s&&a!==o||r===0&&bs(i,t,e)||s===0&&bs(i,n,e)||a===0&&bs(t,i,n)||o===0&&bs(t,e,n))}function bs(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ws(i){return i>0?1:i<0?-1:0}function y1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ru(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Dr(i,e){return at(i.prev,i,i.next)<0?at(i,e,i.next)>=0&&at(i,i.prev,e)>=0:at(i,e,i.prev)<0||at(i,i.next,e)<0}function b1(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function su(i,e){let t=new gl(i.i,i.x,i.y),n=new gl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Sh(i,e,t,n){let r=new gl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Nr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function gl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function w1(i,e,t,n){let r=0;for(let s=e,a=t-n;s<t;s+=n)r+=(i[a]-i[s])*(i[s+1]+i[a+1]),a=s;return r}var jn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Mh(e),Eh(n,e);let a=e.length;t.forEach(Mh);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Eh(n,t[l]);let o=a1.triangulate(n,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}};function Mh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Eh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var sr=class i extends Kt{constructor(e=new Yt([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new yt(r,3)),this.setAttribute("uv",new yt(s,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:m-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:S1,v,b=!1,N,P,R,U;p&&(v=p.getSpacedPoints(h),b=!0,d=!1,N=p.computeFrenetFrames(h,!1),P=new V,R=new V,U=new V),d||(f=0,m=0,g=0,_=0);let W=o.extractPoints(c),x=W.shape,w=W.holes;if(!jn.isClockWise(x)){x=x.reverse();for(let X=0,E=w.length;X<E;X++){let G=w[X];jn.isClockWise(G)&&(w[X]=G.reverse())}}let J=jn.triangulateShape(x,w),K=x;for(let X=0,E=w.length;X<E;X++){let G=w[X];x=x.concat(G)}function ie(X,E,G){return E||console.error("THREE.ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(E,G)}let k=x.length,q=J.length;function O(X,E,G){let j,ee,re,F=X.x-E.x,L=X.y-E.y,T=G.x-X.x,y=G.y-X.y,Z=F*F+L*L,oe=F*y-L*T;if(Math.abs(oe)>Number.EPSILON){let ce=Math.sqrt(Z),le=Math.sqrt(T*T+y*y),Ae=E.x-L/ce,ve=E.y+F/ce,ye=G.x-y/le,Ge=G.y+T/le,ge=((ye-Ae)*y-(Ge-ve)*T)/(F*y-L*T);j=Ae+F*ge-X.x,ee=ve+L*ge-X.y;let be=j*j+ee*ee;if(be<=2)return new he(j,ee);re=Math.sqrt(be/2)}else{let ce=!1;F>Number.EPSILON?T>Number.EPSILON&&(ce=!0):F<-Number.EPSILON?T<-Number.EPSILON&&(ce=!0):Math.sign(L)===Math.sign(y)&&(ce=!0),ce?(j=-L,ee=F,re=Math.sqrt(Z)):(j=F,ee=L,re=Math.sqrt(Z/2))}return new he(j/re,ee/re)}let de=[];for(let X=0,E=K.length,G=E-1,j=X+1;X<E;X++,G++,j++)G===E&&(G=0),j===E&&(j=0),de[X]=O(K[X],K[G],K[j]);let pe=[],me,De=de.concat();for(let X=0,E=w.length;X<E;X++){let G=w[X];me=[];for(let j=0,ee=G.length,re=ee-1,F=j+1;j<ee;j++,re++,F++)re===ee&&(re=0),F===ee&&(F=0),me[j]=O(G[j],G[re],G[F]);pe.push(me),De=De.concat(me)}for(let X=0;X<f;X++){let E=X/f,G=m*Math.cos(E*Math.PI/2),j=g*Math.sin(E*Math.PI/2)+_;for(let ee=0,re=K.length;ee<re;ee++){let F=ie(K[ee],de[ee],j);S(F.x,F.y,-G)}for(let ee=0,re=w.length;ee<re;ee++){let F=w[ee];me=pe[ee];for(let L=0,T=F.length;L<T;L++){let y=ie(F[L],me[L],j);S(y.x,y.y,-G)}}}let Ne=g+_;for(let X=0;X<k;X++){let E=d?ie(x[X],De[X],Ne):x[X];b?(R.copy(N.normals[0]).multiplyScalar(E.x),P.copy(N.binormals[0]).multiplyScalar(E.y),U.copy(v[0]).add(R).add(P),S(U.x,U.y,U.z)):S(E.x,E.y,0)}for(let X=1;X<=h;X++)for(let E=0;E<k;E++){let G=d?ie(x[E],De[E],Ne):x[E];b?(R.copy(N.normals[X]).multiplyScalar(G.x),P.copy(N.binormals[X]).multiplyScalar(G.y),U.copy(v[X]).add(R).add(P),S(U.x,U.y,U.z)):S(G.x,G.y,u/h*X)}for(let X=f-1;X>=0;X--){let E=X/f,G=m*Math.cos(E*Math.PI/2),j=g*Math.sin(E*Math.PI/2)+_;for(let ee=0,re=K.length;ee<re;ee++){let F=ie(K[ee],de[ee],j);S(F.x,F.y,u+G)}for(let ee=0,re=w.length;ee<re;ee++){let F=w[ee];me=pe[ee];for(let L=0,T=F.length;L<T;L++){let y=ie(F[L],me[L],j);b?S(y.x,y.y+v[h-1].y,v[h-1].x+G):S(y.x,y.y,u+G)}}}D(),I();function D(){let X=r.length/3;if(d){let E=0,G=k*E;for(let j=0;j<q;j++){let ee=J[j];Q(ee[2]+G,ee[1]+G,ee[0]+G)}E=h+f*2,G=k*E;for(let j=0;j<q;j++){let ee=J[j];Q(ee[0]+G,ee[1]+G,ee[2]+G)}}else{for(let E=0;E<q;E++){let G=J[E];Q(G[2],G[1],G[0])}for(let E=0;E<q;E++){let G=J[E];Q(G[0]+k*h,G[1]+k*h,G[2]+k*h)}}n.addGroup(X,r.length/3-X,0)}function I(){let X=r.length/3,E=0;C(K,E),E+=K.length;for(let G=0,j=w.length;G<j;G++){let ee=w[G];C(ee,E),E+=ee.length}n.addGroup(X,r.length/3-X,1)}function C(X,E){let G=X.length;for(;--G>=0;){let j=G,ee=G-1;ee<0&&(ee=X.length-1);for(let re=0,F=h+f*2;re<F;re++){let L=k*re,T=k*(re+1),y=E+j+L,Z=E+ee+L,oe=E+ee+T,ce=E+j+T;se(y,Z,oe,ce)}}}function S(X,E,G){l.push(X),l.push(E),l.push(G)}function Q(X,E,G){$(X),$(E),$(G);let j=r.length/3,ee=M.generateTopUV(n,r,j-3,j-2,j-1);ue(ee[0]),ue(ee[1]),ue(ee[2])}function se(X,E,G,j){$(X),$(E),$(j),$(E),$(G),$(j);let ee=r.length/3,re=M.generateSideWallUV(n,r,ee-6,ee-3,ee-2,ee-1);ue(re[0]),ue(re[1]),ue(re[3]),ue(re[1]),ue(re[2]),ue(re[3])}function $(X){r.push(l[X*3+0]),r.push(l[X*3+1]),r.push(l[X*3+2])}function ue(X){s.push(X.x),s.push(X.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return M1(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,a=e.shapes.length;s<a;s++){let o=t[e.shapes[s]];n.push(o)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new fl[r.type]().fromJSON(r)),new i(n,e.options)}},S1={generateTopUV:function(i,e,t,n,r){let s=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new he(s,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],m=e[r*3+1],g=e[r*3+2],_=e[s*3],f=e[s*3+1],p=e[s*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-g),new he(_,1-p)]:[new he(o,1-l),new he(h,1-u),new he(m,1-g),new he(f,1-p)]}};function M1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ti=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qh,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Ss(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function E1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ar=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let a;t:{i:if(!(e<r)){for(let o=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=r,r=t[++n],e<r)break e}a=t.length;break t}if(!(e>=s)){let o=t[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let a=0;a!==r;++a)t[a]=n[s+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_l=class extends ar{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,a=e+1,o=r[s],l=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Tc:s=e,o=2*t-n;break;case Ac:s=r.length-2,o=t+r[s]-r[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Tc:a=e,l=2*n-t;break;case Ac:a=1,l=n+r[1]-r[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(n-t)/(r-t),_=g*g,f=_*g,p=-d*f+2*d*_-d*g,M=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-m)*f+(1.5+m)*_+.5*g,b=m*f-m*_;for(let N=0;N!==o;++N)s[N]=p*a[h+N]+M*a[c+N]+v*a[l+N]+b*a[u+N];return s}},vl=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==o;++d)s[d]=a[c+d]*u+a[l+d]*h;return s}},xl=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},cn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _l(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ps:t=this.InterpolantFactoryMethodDiscrete;break;case Ho:t=this.InterpolantFactoryMethodLinear;break;case Ma:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ps;case this.InterpolantFactoryMethodLinear:return Ho;case this.InterpolantFactoryMethodSmooth:return Ma}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,a=r-1;for(;s!==r&&n[s]<e;)++s;for(;a!==-1&&n[a]>t;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(r!==void 0&&E1(r))for(let o=0,l=r.length;o!==l;++o){let c=r[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ma,s=e.length-1,a=1;for(let o=1;o<s;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(r)l=!0;else{let u=o*n,d=u-n,m=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[d+g]||_!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let m=0;m!==n;++m)t[d+m]=t[u+m]}++a}}if(s>0){e[a]=e[s];for(let o=s*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};cn.prototype.TimeBufferType=Float32Array;cn.prototype.ValueBufferType=Float32Array;cn.prototype.DefaultInterpolation=Ho;var bi=class extends cn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=Ps;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends cn{};yl.prototype.ValueTypeName="color";var bl=class extends cn{};bl.prototype.ValueTypeName="number";var wl=class extends ar{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(r-t),c=e*o;for(let h=c+o;c!==h;c+=4)an.slerpFlat(s,0,a,c-o,a,c,l);return s}},Qs=class extends cn{InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Qs.prototype.ValueTypeName="quaternion";Qs.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends cn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ps;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends cn{};Sl.prototype.ValueTypeName="vector";var Th={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ml=class{constructor(e,t,n){let r=this,s=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},T1=new Ml,or=class{constructor(e){this.manager=e!==void 0?e:T1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};or.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cn={},El=class extends Error{constructor(e,t){super(e),this.response=t}},ea=class extends or{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Th.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Cn[e]!==void 0){Cn[e].push({onLoad:t,onProgress:n,onError:r});return}Cn[e]=[],Cn[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Cn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=d?parseInt(d):0,g=m!==0,_=0,f=new ReadableStream({start(p){M();function M(){u.read().then(({done:v,value:b})=>{if(v)p.close();else{_+=b.byteLength;let N=new ProgressEvent("progress",{lengthComputable:g,loaded:_,total:m});for(let P=0,R=h.length;P<R;P++){let U=h[P];U.onProgress&&U.onProgress(N)}p.enqueue(b),M()}},v=>{p.error(v)})}}});return new Response(f)}else throw new El(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,m=new TextDecoder(d);return c.arrayBuffer().then(g=>m.decode(g))}}}).then(c=>{Th.add(e,c);let h=Cn[e];delete Cn[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onLoad&&m.onLoad(c)}}).catch(c=>{let h=Cn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Cn[e];for(let u=0,d=h.length;u<d;u++){let m=h[u];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var ta=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ur=class extends ta{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},io=new rt,Ah=new V,Ch=new V,Tl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ah),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),io.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(io),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(io)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Al=class extends Tl{constructor(){super(new xi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends ta{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Al}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var kl="\\[\\]\\.:\\/",A1=new RegExp("["+kl+"]","g"),zl="[^"+kl+"]",C1="[^"+kl.replace("\\.","")+"]",R1=/((?:WC+[\/:])*)/.source.replace("WC",zl),P1=/(WCOD+)?/.source.replace("WCOD",C1),I1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),D1=new RegExp("^"+R1+P1+I1+L1+"$"),N1=["material","materials","bones","map"],Cl=class{constructor(e,t,n){let r=n||it.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},it=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(e){let t=D1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);N1.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[r];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};it.Composite=Cl;it.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};it.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};it.prototype.GetterByBindingType=[it.prototype._getValue_direct,it.prototype._getValue_array,it.prototype._getValue_arrayElement,it.prototype._getValue_toArray];it.prototype.SetterByBindingTypeAndVersioning=[[it.prototype._setValue_direct,it.prototype._setValue_direct_setNeedsUpdate,it.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[it.prototype._setValue_array,it.prototype._setValue_array_setNeedsUpdate,it.prototype._setValue_array_setMatrixWorldNeedsUpdate],[it.prototype._setValue_arrayElement,it.prototype._setValue_arrayElement_setNeedsUpdate,it.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[it.prototype._setValue_fromArray,it.prototype._setValue_fromArray_setNeedsUpdate,it.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var Rh=new rt,na=class{constructor(e,t,n=0,r=1/0){this.ray=new vi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Rh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rh),this}intersectObject(e,t=!0,n=[]){return Rl(e,this,n,t),n.sort(Ph),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Rl(e[r],this,n,t);return n.sort(Ph),n}};function Ph(i,e){return i.distance-e.distance}function Rl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let a=0,o=s.length;a<o;a++)Rl(s[a],e,t,!0)}}var Fr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(xt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ih=new he,ia=class{constructor(e=new he(1/0,1/0),t=new he(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ih.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ih).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};var mn=class{constructor(){this.type="ShapePath",this.color=new We,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new ln,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,n,r){return this.currentPath.quadraticCurveTo(e,t,n,r),this}bezierCurveTo(e,t,n,r,s,a){return this.currentPath.bezierCurveTo(e,t,n,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){let M=[];for(let v=0,b=p.length;v<b;v++){let N=p[v],P=new Yt;P.curves=N.curves,M.push(P)}return M}function n(p,M){let v=M.length,b=!1;for(let N=v-1,P=0;P<v;N=P++){let R=M[N],U=M[P],W=U.x-R.x,x=U.y-R.y;if(Math.abs(x)>Number.EPSILON){if(x<0&&(R=M[P],W=-W,U=M[N],x=-x),p.y<R.y||p.y>U.y)continue;if(p.y===R.y){if(p.x===R.x)return!0}else{let w=x*(p.x-R.x)-W*(p.y-R.y);if(w===0)return!0;if(w<0)continue;b=!b}}else{if(p.y!==R.y)continue;if(U.x<=p.x&&p.x<=R.x||R.x<=p.x&&p.x<=U.x)return!0}}return b}let r=jn.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l,c=[];if(s.length===1)return o=s[0],l=new Yt,l.curves=o.curves,c.push(l),c;let h=!r(s[0].getPoints());h=e?!h:h;let u=[],d=[],m=[],g=0,_;d[g]=void 0,m[g]=[];for(let p=0,M=s.length;p<M;p++)o=s[p],_=o.getPoints(),a=r(_),a=e?!a:a,a?(!h&&d[g]&&g++,d[g]={s:new Yt,p:_},d[g].s.curves=o.curves,h&&g++,m[g]=[]):m[g].push({h:o,p:_[0]});if(!d[0])return t(s);if(d.length>1){let p=!1,M=0;for(let v=0,b=d.length;v<b;v++)u[v]=[];for(let v=0,b=d.length;v<b;v++){let N=m[v];for(let P=0;P<N.length;P++){let R=N[P],U=!0;for(let W=0;W<d.length;W++)n(R.p,d[W].p)&&(v!==W&&M++,U?(U=!1,u[W].push(R)):p=!0);U&&u[v].push(R)}}M>0&&p===!1&&(m=u)}let f;for(let p=0,M=d.length;p<M;p++){l=d[p].s,c.push(l),f=m[p];for(let v=0,b=f.length;v<b;v++)l.holes.push(f[v].h)}return c}},ra=class extends Nn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var ou={type:"change"},Wl={type:"start"},cu={type:"end"},ca=new vi,lu=new nn,U1=Math.cos(70*Kh.DEG2RAD),gt=new V,Ut=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gl=1e-6,ha=class extends ra{constructor(e,t=null){super(e,t),this.state=Qe.NONE,this.enabled=!0,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Si.ROTATE,MIDDLE:Si.DOLLY,RIGHT:Si.PAN},this.touches={ONE:Mi.ROTATE,TWO:Mi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new an,this._lastTargetPosition=new V,this._quat=new an().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Fr,this._sphericalDelta=new Fr,this._scale=1,this._panOffset=new V,this._rotateStart=new he,this._rotateEnd=new he,this._rotateDelta=new he,this._panStart=new he,this._panEnd=new he,this._panDelta=new he,this._dollyStart=new he,this._dollyEnd=new he,this._dollyDelta=new he,this._dollyDirection=new V,this._mouse=new he,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=F1.bind(this),this._onPointerDown=O1.bind(this),this._onPointerUp=V1.bind(this),this._onContextMenu=X1.bind(this),this._onMouseWheel=z1.bind(this),this._onKeyDown=G1.bind(this),this._onTouchStart=W1.bind(this),this._onTouchMove=H1.bind(this),this._onMouseDown=B1.bind(this),this._onMouseMove=k1.bind(this),this._interceptControlDown=q1.bind(this),this._interceptControlUp=Y1.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ou),this.update(),this.state=Qe.NONE}update(e=null){let t=this.object.position;gt.copy(t).sub(this.target),gt.applyQuaternion(this._quat),this._spherical.setFromVector3(gt),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=Ut:n>Math.PI&&(n-=Ut),r<-Math.PI?r+=Ut:r>Math.PI&&(r-=Ut),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(gt.setFromSpherical(this._spherical),gt.applyQuaternion(this._quatInverse),t.copy(this.target).add(gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=gt.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let o=new V(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(ca.origin.copy(this.object.position),ca.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ca.direction))<U1?this.object.lookAt(this.target):(lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ca.intersectPlane(lu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Gl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gl||this._lastTargetPosition.distanceToSquared(this.target)>Gl?(this.dispatchEvent(ou),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ut/60*this.autoRotateSpeed*e:Ut/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gt.setFromMatrixColumn(t,0),gt.multiplyScalar(-e),this._panOffset.add(gt)}_panUp(e,t){this.screenSpacePanning===!0?gt.setFromMatrixColumn(t,1):(gt.setFromMatrixColumn(t,0),gt.crossVectors(this.object.up,gt)),gt.multiplyScalar(e),this._panOffset.add(gt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;gt.copy(r).sub(this.target);let s=gt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/n.clientHeight,this.object.matrix),this._panUp(2*t*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,s=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Ut*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),r=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ut*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ut*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new he,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function O1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function F1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function V1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cu),this.state=Qe.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function B1(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Si.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Qe.DOLLY;break;case Si.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}break;case Si.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Wl)}function k1(i){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function z1(i){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(i.preventDefault(),this.dispatchEvent(Wl),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cu))}function G1(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function W1(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Mi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Qe.TOUCH_ROTATE;break;case Mi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case Mi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Qe.TOUCH_DOLLY_PAN;break;case Mi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Wl)}function H1(i){switch(this._trackPointer(i),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Qe.NONE}}function X1(i){this.enabled!==!1&&i.preventDefault()}function q1(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Y1(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ot=Uint8Array,zt=Uint16Array,ec=Int32Array,ua=new ot([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),da=new ot([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Kl=new ot([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),mu=function(i,e){for(var t=new zt(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new ec(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},gu=mu(ua,2),_u=gu.b,Zl=gu.r;_u[28]=258,Zl[258]=28;var vu=mu(da,0),K1=vu.b,hu=vu.r,Jl=new zt(32768);for(Ke=0;Ke<32768;++Ke)On=(Ke&43690)>>1|(Ke&21845)<<1,On=(On&52428)>>2|(On&13107)<<2,On=(On&61680)>>4|(On&3855)<<4,Jl[Ke]=((On&65280)>>8|(On&255)<<8)>>1;var On,Ke,_n=(function(i,e,t){for(var n=i.length,r=0,s=new zt(e);r<n;++r)i[r]&&++s[i[r]-1];var a=new zt(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new zt(1<<e);var l=15-e;for(r=0;r<n;++r)if(i[r])for(var c=r<<4|i[r],h=e-i[r],u=a[i[r]-1]++<<h,d=u|(1<<h)-1;u<=d;++u)o[Jl[u]>>l]=c}else for(o=new zt(n),r=0;r<n;++r)i[r]&&(o[r]=Jl[a[i[r]-1]++]>>15-i[r]);return o}),ii=new ot(288);for(Ke=0;Ke<144;++Ke)ii[Ke]=8;var Ke;for(Ke=144;Ke<256;++Ke)ii[Ke]=9;var Ke;for(Ke=256;Ke<280;++Ke)ii[Ke]=7;var Ke;for(Ke=280;Ke<288;++Ke)ii[Ke]=8;var Ke,zr=new ot(32);for(Ke=0;Ke<32;++Ke)zr[Ke]=5;var Ke,Z1=_n(ii,9,0),J1=_n(ii,9,1),$1=_n(zr,5,0),j1=_n(zr,5,1),Hl=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},hn=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},Xl=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},tc=function(i){return(i+7)/8|0},Gr=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new ot(i.subarray(e,t))};var Q1=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],St=function(i,e,t){var n=new Error(e||Q1[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,St),!t)throw n;return n},xu=function(i,e,t,n){var r=i.length,s=n?n.length:0;if(!r||e.f&&!e.l)return t||new ot(0);var a=!t,o=a||e.i!=2,l=e.i;a&&(t=new ot(r*3));var c=function(ue){var X=t.length;if(ue>X){var E=new ot(Math.max(X*2,ue));E.set(t),t=E}},h=e.f||0,u=e.p||0,d=e.b||0,m=e.l,g=e.d,_=e.m,f=e.n,p=r*8;do{if(!m){h=hn(i,u,1);var M=hn(i,u+1,3);if(u+=3,M)if(M==1)m=J1,g=j1,_=9,f=5;else if(M==2){var P=hn(i,u,31)+257,R=hn(i,u+10,15)+4,U=P+hn(i,u+5,31)+1;u+=14;for(var W=new ot(U),x=new ot(19),w=0;w<R;++w)x[Kl[w]]=hn(i,u+w*3,7);u+=R*3;for(var B=Hl(x),J=(1<<B)-1,K=_n(x,B,1),w=0;w<U;){var ie=K[hn(i,u,J)];u+=ie&15;var v=ie>>4;if(v<16)W[w++]=v;else{var k=0,q=0;for(v==16?(q=3+hn(i,u,3),u+=2,k=W[w-1]):v==17?(q=3+hn(i,u,7),u+=3):v==18&&(q=11+hn(i,u,127),u+=7);q--;)W[w++]=k}}var O=W.subarray(0,P),de=W.subarray(P);_=Hl(O),f=Hl(de),m=_n(O,_,1),g=_n(de,f,1)}else St(1);else{var v=tc(u)+4,b=i[v-4]|i[v-3]<<8,N=v+b;if(N>r){l&&St(0);break}o&&c(d+b),t.set(i.subarray(v,N),d),e.b=d+=b,e.p=u=N*8,e.f=h;continue}if(u>p){l&&St(0);break}}o&&c(d+131072);for(var pe=(1<<_)-1,me=(1<<f)-1,De=u;;De=u){var k=m[Xl(i,u)&pe],Ne=k>>4;if(u+=k&15,u>p){l&&St(0);break}if(k||St(2),Ne<256)t[d++]=Ne;else if(Ne==256){De=u,m=null;break}else{var D=Ne-254;if(Ne>264){var w=Ne-257,I=ua[w];D=hn(i,u,(1<<I)-1)+_u[w],u+=I}var C=g[Xl(i,u)&me],S=C>>4;C||St(3),u+=C&15;var de=K1[S];if(S>3){var I=da[S];de+=Xl(i,u)&(1<<I)-1,u+=I}if(u>p){l&&St(0);break}o&&c(d+131072);var Q=d+D;if(d<de){var se=s-de,$=Math.min(de,Q);for(se+d<0&&St(3);d<$;++d)t[d]=n[se+d]}for(;d<Q;++d)t[d]=t[d-de]}}e.l=m,e.p=De,e.b=d,e.f=h,m&&(h=1,e.m=_,e.d=g,e.n=f)}while(!h);return d!=t.length&&a?Gr(t,0,d):t.subarray(0,d)},Fn=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Br=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},ql=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(!r)return{t:bu,l:0};if(r==1){var a=new ot(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(N,P){return N.f-P.f}),t.push({s:-1,f:25001});var o=t[0],l=t[1],c=0,h=1,u=2;for(t[0]={s:-1,f:o.f+l.f,l:o,r:l};h!=r-1;)o=t[t[c].f<t[u].f?c++:u++],l=t[c!=h&&t[c].f<t[u].f?c++:u++],t[h++]={s:-1,f:o.f+l.f,l:o,r:l};for(var d=s[0].s,n=1;n<r;++n)s[n].s>d&&(d=s[n].s);var m=new zt(d+1),g=$l(t[h-1],m,0);if(g>e){var n=0,_=0,f=g-e,p=1<<f;for(s.sort(function(P,R){return m[R.s]-m[P.s]||P.f-R.f});n<r;++n){var M=s[n].s;if(m[M]>e)_+=p-(1<<g-m[M]),m[M]=e;else break}for(_>>=f;_>0;){var v=s[n].s;m[v]<e?_-=1<<e-m[v]++-1:++n}for(;n>=0&&_;--n){var b=s[n].s;m[b]==e&&(--m[b],++_)}g=e}return{t:new ot(m),l:g}},$l=function(i,e,t){return i.s==-1?Math.max($l(i.l,e,t+1),$l(i.r,e,t+1)):e[i.s]=t},uu=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new zt(++e),n=0,r=i[0],s=1,a=function(l){t[n++]=l},o=1;o<=e;++o)if(i[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=i[o]}return{c:t.subarray(0,n),n:e}},kr=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},yu=function(i,e,t){var n=t.length,r=tc(e+2);i[r]=n&255,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},du=function(i,e,t,n,r,s,a,o,l,c,h){Fn(e,h++,t),++r[256];for(var u=ql(r,15),d=u.t,m=u.l,g=ql(s,15),_=g.t,f=g.l,p=uu(d),M=p.c,v=p.n,b=uu(_),N=b.c,P=b.n,R=new zt(19),U=0;U<M.length;++U)++R[M[U]&31];for(var U=0;U<N.length;++U)++R[N[U]&31];for(var W=ql(R,7),x=W.t,w=W.l,B=19;B>4&&!x[Kl[B-1]];--B);var J=c+5<<3,K=kr(r,ii)+kr(s,zr)+a,ie=kr(r,d)+kr(s,_)+a+14+3*B+kr(R,x)+2*R[16]+3*R[17]+7*R[18];if(l>=0&&J<=K&&J<=ie)return yu(e,h,i.subarray(l,l+c));var k,q,O,de;if(Fn(e,h,1+(ie<K)),h+=2,ie<K){k=_n(d,m,0),q=d,O=_n(_,f,0),de=_;var pe=_n(x,w,0);Fn(e,h,v-257),Fn(e,h+5,P-1),Fn(e,h+10,B-4),h+=14;for(var U=0;U<B;++U)Fn(e,h+3*U,x[Kl[U]]);h+=3*B;for(var me=[M,N],De=0;De<2;++De)for(var Ne=me[De],U=0;U<Ne.length;++U){var D=Ne[U]&31;Fn(e,h,pe[D]),h+=x[D],D>15&&(Fn(e,h,Ne[U]>>5&127),h+=Ne[U]>>12)}}else k=Z1,q=ii,O=$1,de=zr;for(var U=0;U<o;++U){var I=n[U];if(I>255){var D=I>>18&31;Br(e,h,k[D+257]),h+=q[D+257],D>7&&(Fn(e,h,I>>23&31),h+=ua[D]);var C=I&31;Br(e,h,O[C]),h+=de[C],C>3&&(Br(e,h,I>>5&8191),h+=da[C])}else Br(e,h,k[I]),h+=q[I]}return Br(e,h,k[256]),h+q[256]},e_=new ec([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),bu=new ot(0),t_=function(i,e,t,n,r,s){var a=s.z||i.length,o=new ot(n+a+5*(1+Math.ceil(a/7e3))+r),l=o.subarray(n,o.length-r),c=s.l,h=(s.r||0)&7;if(e){h&&(l[0]=s.r>>3);for(var u=e_[e-1],d=u>>13,m=u&8191,g=(1<<t)-1,_=s.p||new zt(32768),f=s.h||new zt(g+1),p=Math.ceil(t/3),M=2*p,v=function(G){return(i[G]^i[G+1]<<p^i[G+2]<<M)&g},b=new ec(25e3),N=new zt(288),P=new zt(32),R=0,U=0,W=s.i||0,x=0,w=s.w||0,B=0;W+2<a;++W){var J=v(W),K=W&32767,ie=f[J];if(_[K]=ie,f[J]=K,w<=W){var k=a-W;if((R>7e3||x>24576)&&(k>423||!c)){h=du(i,l,0,b,N,P,U,x,B,W-B,h),x=R=U=0,B=W;for(var q=0;q<286;++q)N[q]=0;for(var q=0;q<30;++q)P[q]=0}var O=2,de=0,pe=m,me=K-ie&32767;if(k>2&&J==v(W-me))for(var De=Math.min(d,k)-1,Ne=Math.min(32767,W),D=Math.min(258,k);me<=Ne&&--pe&&K!=ie;){if(i[W+O]==i[W+O-me]){for(var I=0;I<D&&i[W+I]==i[W+I-me];++I);if(I>O){if(O=I,de=me,I>De)break;for(var C=Math.min(me,I-2),S=0,q=0;q<C;++q){var Q=W-me+q&32767,se=_[Q],$=Q-se&32767;$>S&&(S=$,ie=Q)}}}K=ie,ie=_[K],me+=K-ie&32767}if(de){b[x++]=268435456|Zl[O]<<18|hu[de];var ue=Zl[O]&31,X=hu[de]&31;U+=ua[ue]+da[X],++N[257+ue],++P[X],w=W+O,++R}else b[x++]=i[W],++N[i[W]]}}for(W=Math.max(W,w);W<a;++W)b[x++]=i[W],++N[i[W]];h=du(i,l,c,b,N,P,U,x,B,W-B,h),c||(s.r=h&7|l[h/8|0]<<3,h-=7,s.h=f,s.p=_,s.i=W,s.w=w)}else{for(var W=s.w||0;W<a+c;W+=65535){var E=W+65535;E>=a&&(l[h/8|0]=c,E=a),h=yu(l,h+1,i.subarray(W,E))}s.i=a}return Gr(o,0,n+tc(h)+r)},n_=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),i_=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=n_[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}};var r_=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new ot(s.length+i.length);a.set(s),a.set(i,s.length),i=a,r.w=s.length}return t_(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},wu=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t};var gn=function(i,e){return i[e]|i[e+1]<<8},un=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},Yl=function(i,e){return un(i,e)+un(i,e+4)*4294967296},wt=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8};var s_=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&St(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&St(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};function a_(i,e){return r_(i,e||{},0,0)}function o_(i,e){return xu(i,{i:2},e&&e.out,e&&e.dictionary)}function cr(i,e){return xu(i.subarray(s_(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var Su=function(i,e,t,n){for(var r in i){var s=i[r],a=e+r,o=n;Array.isArray(s)&&(o=wu(n,s[1]),s=s[0]),s instanceof ot?t[a]=[s,o]:(t[a+="/"]=[new ot(0),o],Su(s,a,t,n))}},fu=typeof TextEncoder<"u"&&new TextEncoder,jl=typeof TextDecoder<"u"&&new TextDecoder,l_=0;try{jl.decode(bu,{stream:!0}),l_=1}catch{}var c_=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:Gr(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}};function vn(i,e){if(e){for(var t=new ot(i.length),n=0;n<i.length;++n)t[n]=i.charCodeAt(n);return t}if(fu)return fu.encode(i);for(var r=i.length,s=new ot(i.length+(i.length>>1)),a=0,o=function(h){s[a++]=h},n=0;n<r;++n){if(a+5>s.length){var l=new ot(a+8+(r-n<<1));l.set(s),s=l}var c=i.charCodeAt(n);c<128||e?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|i.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return Gr(s,0,a)}function h_(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(jl)return jl.decode(i);var r=c_(i),s=r.s,t=r.r;return t.length&&St(8),s}}var u_=function(i,e){return e+30+gn(i,e+26)+gn(i,e+28)},d_=function(i,e,t){var n=gn(i,e+28),r=h_(i.subarray(e+46,e+46+n),!(gn(i,e+8)&2048)),s=e+46+n,a=un(i,e+20),o=t&&a==4294967295?f_(i,s):[a,un(i,e+24),un(i,e+42)],l=o[0],c=o[1],h=o[2];return[gn(i,e+10),l,c,r,s+gn(i,e+30)+gn(i,e+32),h]},f_=function(i,e){for(;gn(i,e)!=1;e+=4+gn(i,e+2));return[Yl(i,e+12),Yl(i,e+4),Yl(i,e+20)]},Ql=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;n>65535&&St(9),e+=n+4}return e},pu=function(i,e,t,n,r,s,a,o){var l=n.length,c=t.extra,h=o&&o.length,u=Ql(c);wt(i,e,a!=null?33639248:67324752),e+=4,a!=null&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression&255,i[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&St(10),wt(i,e,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(wt(i,e,t.crc),wt(i,e+4,s<0?-s-2:s),wt(i,e+8,t.size)),wt(i,e+12,l),wt(i,e+14,u),e+=16,a!=null&&(wt(i,e,h),wt(i,e+6,t.attrs),wt(i,e+10,a),e+=14),i.set(n,e),e+=l,u)for(var g in c){var _=c[g],f=_.length;wt(i,e,+g),wt(i,e+2,f),i.set(_,e+4),e+=4+f}return h&&(i.set(o,e),e+=h),e},p_=function(i,e,t,n,r){wt(i,e,101010256),wt(i,e+8,t),wt(i,e+10,t),wt(i,e+12,n),wt(i,e+16,r)};function Wr(i,e){e||(e={});var t={},n=[];Su(i,"",t,e);var r=0,s=0;for(var a in t){var o=t[a],l=o[0],c=o[1],h=c.level==0?0:8,u=vn(a),d=u.length,m=c.comment,g=m&&vn(m),_=g&&g.length,f=Ql(c.extra);d>65535&&St(11);var p=h?a_(l,c):l,M=p.length,v=i_();v.p(l),n.push(wu(c,{size:l.length,crc:v.d(),c:p,f:u,m:g,u:d!=a.length||g&&m.length!=_,o:r,compression:h})),r+=30+d+f+M,s+=76+2*(d+f)+(_||0)+M}for(var b=new ot(s+22),N=r,P=s-r,R=0;R<n.length;++R){var u=n[R];pu(b,u.o,u,u.f,u.u,u.c.length);var U=30+u.f.length+Ql(u.extra);b.set(u.c,u.o+U),pu(b,r,u,u.f,u.u,u.c.length,u.o,u.m),r+=16+U+(u.m?u.m.length:0)}return p_(b,r,n.length,P,N),b}function Mu(i,e){for(var t={},n=i.length-22;un(i,n)!=101010256;--n)(!n||i.length-n>65558)&&St(13);var r=gn(i,n+8);if(!r)return{};var s=un(i,n+16),a=s==4294967295||r==65535;if(a){var o=un(i,n-12);a=un(i,o)==101075792,a&&(r=un(i,o+32),s=un(i,o+48))}for(var l=e&&e.filter,c=0;c<r;++c){var h=d_(i,s,a),u=h[0],d=h[1],m=h[2],g=h[3],_=h[4],f=h[5],p=u_(i,f);s=_,(!l||l({name:g,size:d,originalSize:m,compression:u}))&&(u?u==8?t[g]=o_(i.subarray(p,p+d),{out:new ot(m)}):St(14,"unknown compression type "+u):t[g]=Gr(i,p,p+d))}return t}var ic=/^((?:WildV|GuardV)[A-Za-z]+|Scn\d{3})(_print_cut\.svg|_laser\.svg|_cut\.svg|\.dxf|_laser\.dxf|_laser\.zip)$/,Cu=i=>ic.test(i)||Pu(i),Jt=i=>Math.round(i*1e3)/1e3,m_=i=>(i<0?"B":i>0?"A":"C")+String(Math.abs(i)).padStart(2,"0"),Eu=i=>"M"+i.map(([e,t])=>Jt(e)+","+Jt(t)).join(" ")+"Z",Ti=new Map;async function g_(i){return Ti.has(i)||(Ti.size>=6&&Ti.delete(Ti.keys().next().value),Ti.set(i,fetch(i+".kit.bin").then(async e=>{if(!e.ok)throw Error("\u041D\u0435\u0443\u0441\u043F\u0435\u0448\u043D\u043E \u0437\u0430\u0440\u0435\u0436\u0434\u0430\u043D\u0435 \u043D\u0430 "+i);let t=JSON.parse(new TextDecoder().decode(cr(new Uint8Array(await e.arrayBuffer()))));return t.photo&&(t.parts=[...t.parts.slice(1).reverse().map(n=>({...n,i:-n.i})),...t.parts]),t}).catch(e=>{throw Ti.delete(i),e}))),Ti.get(i)}function Tu(i,e=0){let t=[];for(let n of i.parts){let r=Math.abs(n.i),s=n.i<0?-1:1;if(e&&e!==(r?2+(r-1)%3:1))continue;let a=Math.floor((r-1)/3),o=n.p.map(g=>g[0]),l=n.p.map(g=>g[1]),c=e?r?[53,148.5,244][a]:70:r?[51,150,249][a]:150,h=e?r&&s>0?66:149:r?120+80*((r-1)%3)+(s>0?0:240):41,u=Jt(c-s*(Math.min(...o)+Math.max(...o))/2),d=Jt(h-(Math.min(...l)+Math.max(...l))/2),m=g=>g.map(([_,f])=>[Jt(u+s*_),Jt(d+f)]);t.push({id:m_(n.i),x:u,y:d,cx:c,top:Jt(Math.min(...l)+d),s,p:m(n.p),h:r<7?m(i.h):[],e:n.e.map(m),art:n.art})}return{parts:t,photo:i.photo,w:e?297:300,h:e?210:560}}var fa=(i,e)=>'<g id="'+i+'" inkscape:groupmode="layer" inkscape:label="'+i+'">'+e.join(`
`)+"</g>";function nc({parts:i,w:e,h:t,photo:n},r,s){let a=[],o=[],l=[],c=[],h=[];if(n&&r==="print"){let[u,d,m,g,_]=n;a.push('<defs><image id="wildTexture" data-duplex="'+Number(s)+'" x="'+u+'" y="'+d+'" width="'+m+'" height="'+g+'" preserveAspectRatio="none" xlink:href="data:image/jpeg;base64,'+_+'"/></defs>')}for(let u of i){let{p:d,id:m,x:g,y:_,s:f,cx:p,top:M}=u,v=d.map(N=>N.join(",")).join(" "),b='<text x="'+p+'" y="'+Jt(M-2)+'" font-size="3.1" font-family="sans-serif" fill="#204036" text-anchor="middle">'+m+"</text>";if(r==="print"){let N=n?'<use xlink:href="#wildTexture"/>':u.art.map(([P,R])=>'<path fill="#'+P+'" d="'+Eu(R)+'"/>').join("");a.push('<g id="art-'+m+'"><defs><clipPath id="mask'+m+'"><polygon points="'+v+'"/></clipPath></defs><g clip-path="url(#mask'+m+')"><g transform="translate('+g+" "+_+") scale("+f+' 1)">'+N+"</g></g>"+u.h.map(([P,R])=>'<circle cx="'+P+'" cy="'+R+'" r="1.6" fill="#fff"/>').join("")+"</g>"+b)}r==="map"&&h.push(b),(r==="laser"||r==="map")&&u.e.length&&o.push('<path id="engrave-'+m+'" fill="#000000" fill-rule="evenodd" stroke="none" d="'+u.e.map(Eu).join(" ")+'"/>'),u.h.forEach(([N,P],R)=>l.push('<circle id="'+m+"_h"+(R+1)+'" cx="'+N+'" cy="'+P+'" r="1.6" fill="none" stroke="#0000ff" stroke-width="0.08"/>')),c.push('<polygon id="'+m+'" data-x="'+g+'" data-y="'+_+'" points="'+v+'" stroke="#ff0000" fill="none" stroke-width="0.08"/>')}return vn('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="'+e+'mm" height="'+t+'mm" viewBox="0 0 '+e+" "+t+'" data-thickness="2" data-duplex="'+Number(s)+'">'+(r==="print"?fa("PRINT",a):r==="cut"?"":fa("ENGRAVE",o))+fa("HOLES",l)+fa("CUT",c)+h.join("")+"</svg>")}function Au(i,e){let t=["0","SECTION",2,"HEADER",9,"$ACADVER",1,"AC1015",9,"$INSUNITS",70,4,9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"TABLES",0,"TABLE",2,"LAYER",70,4],n=512,r=()=>(n++).toString(16).toUpperCase();for(let[a,o]of[["0",7],["ENGRAVE",7],["HOLES",5],["CUT",1]])t.push(0,"LAYER",5,r(),100,"AcDbSymbolTableRecord",100,"AcDbLayerTableRecord",2,a,70,0,62,o,6,"CONTINUOUS");t.push(0,"ENDTAB",0,"ENDSEC",0,"SECTION",2,"ENTITIES");let s=(a,o)=>{t.push(0,"LWPOLYLINE",5,r(),100,"AcDbEntity",8,o,100,"AcDbPolyline",90,a.length,70,1);for(let[l,c]of a)t.push(10,l,20,Jt(i.h-c))};if(e)for(let a of i.parts)for(let o of a.e)s(o,"ENGRAVE");for(let a of i.parts)for(let[o,l]of a.h)t.push(0,"CIRCLE",5,r(),100,"AcDbEntity",8,"HOLES",100,"AcDbCircle",10,o,20,Jt(i.h-l),30,0,40,1.6);for(let a of i.parts)s(a.p,"CUT");return t.push(0,"ENDSEC",0,"EOF",""),vn(t.join(`\r
`))}async function Ru(i){if(Pu(i))return x_(i);let[,e,t]=i.match(ic),n=await g_(e),r=Tu(n);if(t.endsWith(".dxf"))return Au(r,t==="_laser.dxf");if(t.endsWith(".svg"))return nc(r,t==="_laser.svg"?"laser":t==="_cut.svg"?"cut":"print",e.startsWith("GuardV"));let s={};for(let a=0;a<=4;a++){let o=a?Tu(n,a):r,l=a?"A4/A4_"+a:e+"_laser";s[l+".svg"]=nc(o,"laser",!1),s[l+".dxf"]=Au(o,!0),s["Map/"+(a?"A4_"+a:"All")+".svg"]=nc(o,"map",!1)}return s["Instructions_BG.txt"]=vn("\uFEFF"+e+` \xB7 15 \u0441\u043B\u043E\u044F \u043F\u043E 2 \u043C\u043C
\u0418\u0437\u0431\u0435\u0440\u0438 \u043E\u0431\u0449\u0438\u044F \u043B\u0438\u0441\u0442 \u0438\u043B\u0438 \u0447\u0435\u0442\u0438\u0440\u0438\u0442\u0435 \u043B\u0438\u0441\u0442\u0430 A4. \u0418\u043D\u0441\u0442\u0440\u0443\u043A\u0446\u0438\u0438\u0442\u0435 \u0438 \u043A\u0430\u0440\u0442\u0438\u0442\u0435 \u0432 Map \u0441\u0430 \u0441\u0430\u043C\u043E \u0437\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430. \u041F\u0440\u0435\u0445\u0432\u044A\u0440\u043B\u0438 \u043A\u043E\u0434\u043E\u0432\u0435\u0442\u0435 \u0432\u044A\u0440\u0445\u0443 \u0433\u044A\u0440\u0431\u0430.
\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 SVG \u0438\u043B\u0438 DXF \u0432 \u043C\u043C \u043F\u0440\u0438 100%. \u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0441\u0440\u0435\u0437\u0430 \u0441 \u043F\u0440\u043E\u0431\u0430. \u0420\u0430\u0431\u043E\u0442\u0438 \u0432\u044A\u0437\u0440\u0430\u0441\u0442\u0435\u043D. \u041F\u044A\u0440\u0432\u043E \u0433\u0440\u0430\u0432\u0438\u0440\u0430\u0439 ENGRAVE \u043A\u0430\u0442\u043E \u0437\u0430\u043F\u044A\u043B\u0432\u0430\u043D\u0435 \u0441 \u0432\u044A\u0442\u0440\u0435\u0448\u043D\u0438 \u043E\u0441\u0442\u0440\u043E\u0432\u0438, \u0441\u043B\u0435\u0434 \u0442\u043E\u0432\u0430 \u0438\u0437\u0440\u0435\u0436\u0438 HOLES \u0438 \u043D\u0430\u043A\u0440\u0430\u044F CUT. \u041D\u044F\u043C\u0430 \u043A\u043E\u043C\u043F\u0435\u043D\u0441\u0430\u0446\u0438\u044F \u0437\u0430 \u0441\u0440\u0435\u0437\u0430.
\u041F\u0440\u0435\u043A\u0430\u0440\u0430\u0439 \u0434\u0432\u0435 \u043F\u0440\u044A\u0447\u0438\u0446\u0438 \xD8 3 \u043C\u043C \u043F\u0440\u0435\u0437 C00. \u0420\u0435\u0434\u0443\u0432\u0430\u0439 A01 \u0434\u043E A06 \u043E\u0442 \u043B\u0438\u0446\u0435\u0442\u043E \u0438 B01 \u0434\u043E B06 \u043E\u0442 \u0433\u044A\u0440\u0431\u0430, \u0441 \u0433\u0440\u0430\u0432\u044E\u0440\u0430\u0442\u0430 \u043D\u0430\u0432\u044A\u043D. \u0417\u0430\u043B\u0435\u043F\u0438, \u0438\u0437\u0432\u0430\u0434\u0438 \u043F\u0440\u044A\u0447\u0438\u0446\u0438\u0442\u0435 \u0438 \u0434\u043E\u0431\u0430\u0432\u0438 \u043A\u0430\u043F\u0430\u0446\u0438\u0442\u0435 A07 \u0438 B07.`),Wr(s,{level:3})}var Pu=i=>i.endsWith("_laser.zip")&&!ic.test(i)&&!["Taralezh_laser.zip","Ribka_laser.zip"].includes(i),__=i=>i.trim().split(/\s+/).map(e=>e.split(",").map(Number));function v_(i){let e=new DOMParser().parseFromString(new TextDecoder().decode(i),"image/svg+xml").documentElement,t=[],n="http://www.w3.org/2000/svg";for(let r of e.querySelectorAll("polygon")){let s=__(r.getAttribute("points")),a=s.map(c=>c[0]),o=s.map(c=>c[1]),l=document.createElementNS(n,"text");l.setAttribute("x",Jt((Math.min(...a)+Math.max(...a))/2)),l.setAttribute("y",Jt(Math.max(3.2,Math.min(...o)-1.4))),l.setAttribute("text-anchor","middle"),l.setAttribute("font-family","sans-serif"),l.setAttribute("font-size","3"),l.setAttribute("fill","#174335"),l.textContent=r.id,t.push(l)}if(!t.length)throw Error("\u041B\u0438\u043F\u0441\u0432\u0430\u0442 \u043A\u043E\u043D\u0442\u0443\u0440\u0438");return e.append(...t),vn(new XMLSerializer().serializeToString(e))}async function x_(i){let e=i.slice(0,-10),[t,n,r]=await Promise.all([e+"_pages.bin",e+"_laser.svg.bin",e+"_laser.dxf.bin"].map(async a=>{let o=await fetch(a);if(!o.ok)throw Error("\u041B\u0438\u043F\u0441\u0432\u0430 \u0444\u0430\u0439\u043B "+a);return new Uint8Array(await o.arrayBuffer())})),s=Mu(t);s[e+"_laser.svg"]=cr(n),s[e+"_laser.dxf"]=cr(r);for(let a of Object.keys(s))a.endsWith(".svg")&&(s["Map/"+(a.startsWith("A4/")?a.slice(3):"All.svg")]=v_(s[a]));return s["Instructions_BG.txt"]=vn("\uFEFF"+e+` \xB7 2 \u043C\u043C
\u0418\u0437\u0431\u0435\u0440\u0438 \u043E\u0431\u0449\u0438\u044F \u043B\u0438\u0441\u0442 \u0438\u043B\u0438 \u043E\u0442\u0434\u0435\u043B\u043D\u0438\u0442\u0435 \u043B\u0438\u0441\u0442\u043E\u0432\u0435 A4. \u041A\u0430\u0440\u0442\u0438\u0442\u0435 \u0432 Map \u0441\u0430 \u0441\u0430\u043C\u043E \u0437\u0430 \u0441\u043F\u0440\u0430\u0432\u043A\u0430. \u0417\u0430\u043F\u0438\u0448\u0438 \u043A\u043E\u0434\u043E\u0432\u0435\u0442\u0435 \u0432\u044A\u0440\u0445\u0443 \u0433\u044A\u0440\u0431\u0430 \u043D\u0430 \u043F\u0430\u0440\u0447\u0435\u0442\u0430\u0442\u0430.
\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 SVG \u0438\u043B\u0438 DXF \u0432 \u043C\u043C \u043F\u0440\u0438 100%. \u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0441\u0440\u0435\u0437\u0430 \u0441 \u043F\u0440\u043E\u0431\u0430. \u0420\u0430\u0431\u043E\u0442\u0438 \u0432\u044A\u0437\u0440\u0430\u0441\u0442\u0435\u043D. \u041F\u044A\u0440\u0432\u043E \u0433\u0440\u0430\u0432\u0438\u0440\u0430\u0439 ENGRAVE \u043A\u0430\u0442\u043E \u0437\u0430\u043F\u044A\u043B\u0432\u0430\u043D\u0435 \u0441 \u0432\u044A\u0442\u0440\u0435\u0448\u043D\u0438 \u043E\u0441\u0442\u0440\u043E\u0432\u0438, \u0441\u043B\u0435\u0434 \u0442\u043E\u0432\u0430 \u0438\u0437\u0440\u0435\u0436\u0438 HOLES \u0438 \u043D\u0430\u043A\u0440\u0430\u044F CUT. \u041D\u044F\u043C\u0430 \u043A\u043E\u043C\u043F\u0435\u043D\u0441\u0430\u0446\u0438\u044F \u0437\u0430 \u0441\u0440\u0435\u0437\u0430.
\u041F\u0440\u0435\u043A\u0430\u0440\u0430\u0439 \u0434\u0432\u0435 \u043F\u0440\u044A\u0447\u0438\u0446\u0438 \xD8 3 \u043C\u043C \u043F\u0440\u0435\u0437 C00. \u0420\u0435\u0434\u0443\u0432\u0430\u0439 A01 \u0438 B01, A02 \u0438 B02 \u0438 \u0442.\u043D. \u0441 \u0433\u0440\u0430\u0432\u044E\u0440\u0430\u0442\u0430 \u043D\u0430\u0432\u044A\u043D. \u0417\u0430\u043B\u0435\u043F\u0438, \u0438\u0437\u0432\u0430\u0434\u0438 \u043F\u0440\u044A\u0447\u0438\u0446\u0438\u0442\u0435 \u043F\u0440\u0435\u0434\u0438 \u0438\u0437\u0441\u044A\u0445\u0432\u0430\u043D\u0435 \u043D\u0430 \u043B\u0435\u043F\u0438\u043B\u043E\u0442\u043E \u0438 \u0434\u043E\u0431\u0430\u0432\u0438 \u043A\u0430\u043F\u0430\u0446\u0438\u0442\u0435 \u043E\u0442 \u0434\u0432\u0435\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438.`),Wr(s,{level:3})}async function pa(i){if(Cu(i))return Ru(i);let e=i.endsWith("_laser.svg")&&!["Taralezh_laser.svg","Ribka_laser.svg"].includes(i)||i.endsWith("_solid.glb")||i.endsWith("_print_cut.svg")||i.endsWith(".dxf"),t=await fetch(e?i+".bin":i);if(!t.ok)throw Error("\u0424\u0430\u0439\u043B\u044A\u0442 \u043D\u0435 \u0441\u0435 \u0437\u0430\u0440\u0435\u0434\u0438. \u041F\u0440\u0435\u0437\u0430\u0440\u0435\u0434\u0438 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0430\u0442\u0430.");let n=new Uint8Array(await t.arrayBuffer());return e?cr(n):n}function rc(i,e,t){let n=document.createElement("a");n.href=URL.createObjectURL(new Blob([e],{type:t})),n.download=i,document.body.append(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(n.href),6e4)}async function Iu(i,e,t,n={}){let r=i.textContent;i.disabled=!0;let s=0,a={};try{for(let[o,l]of Object.entries(n))a[o]=vn(l);for(let o=0;o<t.length;o+=4)i.textContent="\u041F\u043E\u0434\u0433\u043E\u0442\u0432\u044F\u043C "+s+" / "+t.length,await Promise.all(t.slice(o,o+4).map(async l=>{a[l]=await pa(l),s++}));rc(e,Wr(a,{level:0}),"application/zip")}catch(o){alert("\u0418\u0437\u0442\u0435\u0433\u043B\u044F\u043D\u0435\u0442\u043E \u043D\u0435 \u0437\u0430\u0432\u044A\u0440\u0448\u0438. \u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0432\u0440\u044A\u0437\u043A\u0430\u0442\u0430 \u0441\u0438 \u0438 \u043E\u043F\u0438\u0442\u0430\u0439 \u043E\u0442\u043D\u043E\u0432\u043E. "+o.message)}finally{i.disabled=!1,i.textContent=r}}function sc(i){let e=new Set;i.traverse(t=>{t.geometry?.dispose(),t.material&&[t.material].flat().forEach(n=>e.add(n))}),e.forEach(t=>{t.map?.dispose(),t.dispose()})}function Lu(i,e){let t=new Zn,n=new ti({color:i.laser?7750181:12028512,roughness:.91}),r=new ti({color:i.laser?14793089:13871996,roughness:.96});n.name="Kraft",n.userData.half=i.t/2e3;let s=i.texture,a=s?new Pt(e[0]):null;i.pieces.forEach((l,c)=>{let h=P=>(P-l.ox)*l.sign/1e3,u=P=>(l.oy-P)/1e3,d=new Yt(l.pts.map(([P,R])=>new he(h(P),u(R))));for(let[P,R,U]of l.holes){let W=new ln;W.absarc(h(P),u(R),U/1e3,0,Math.PI*2,!0),d.holes.push(W)}let m=new sr(d,{depth:i.t/1e3,bevelEnabled:!1,curveSegments:16}),{position:g,uv:_}=m.attributes;for(let P=0;P<g.count;P++){let R=l.ox+l.sign*g.getX(P)*1e3,U=l.oy-g.getY(P)*1e3;s?_.setXY(P,(g.getX(P)*1e3-s.x)/s.w,1-(-g.getY(P)*1e3-s.y+(l.offset||0))/s.h):_.setXY(P,(R-l.b.x)/l.b.w,1-(U-l.b.y)/l.b.h)}let f=a||new Pt(e[c]);f.colorSpace=Dt,f.needsUpdate=!0;let p=new ti({map:f,roughness:.84}),[M,v]=m.groups,b=M.count/2;m.clearGroups(),m.addGroup(M.start,b,l.sign===-1?0:2),m.addGroup(M.start+b,b,l.sign===1?0:2),m.addGroup(v.start,v.count,1);let N=new Rt(m,[p,n,s?.duplex||i.duplex?p:r]);N.name=l.id,N.position.z=(c-i.pieces.length/2)*i.t/1e3,t.add(N)});let o=new on().setFromObject(t).getCenter(new V);return t.children.forEach(l=>{l.position.x-=o.x,l.position.y-=o.y}),t}var y_=Dt,ma=class i extends or{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,n,r){let s=this,a=new ea(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},n,r)}parse(e){let t=this;function n(D,I){if(D.nodeType!==1)return;let C=b(D),S=!1,Q=null;switch(D.nodeName){case"svg":I=g(D,I);break;case"style":s(D);break;case"g":I=g(D,I);break;case"path":I=g(D,I),D.hasAttribute("d")&&(Q=r(D));break;case"rect":I=g(D,I),Q=l(D);break;case"polygon":I=g(D,I),Q=c(D);break;case"polyline":I=g(D,I),Q=h(D);break;case"circle":I=g(D,I),Q=u(D);break;case"ellipse":I=g(D,I),Q=d(D);break;case"line":I=g(D,I),Q=m(D);break;case"defs":S=!0;break;case"use":I=g(D,I);let ue=(D.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),X=D.viewportElement.getElementById(ue);X?n(X,I):console.warn("SVGLoader: 'use node' references non-existent node id: "+ue);break;default:}Q&&(I.fill!==void 0&&I.fill!=="none"&&Q.color.setStyle(I.fill,y_),P(Q,me),B.push(Q),Q.userData={node:D,style:I});let se=D.childNodes;for(let $=0;$<se.length;$++){let ue=se[$];S&&ue.nodeName!=="style"&&ue.nodeName!=="defs"||n(ue,I)}C&&(K.pop(),K.length>0?me.copy(K[K.length-1]):me.identity())}function r(D){let I=new mn,C=new he,S=new he,Q=new he,se=!0,$=!1,ue=D.getAttribute("d");if(ue===""||ue==="none")return null;let X=ue.match(/[a-df-z][^a-df-z]*/ig);for(let E=0,G=X.length;E<G;E++){let j=X[E],ee=j.charAt(0),re=j.slice(1).trim();se===!0&&($=!0,se=!1);let F;switch(ee){case"M":F=f(re);for(let L=0,T=F.length;L<T;L+=2)C.x=F[L+0],C.y=F[L+1],S.x=C.x,S.y=C.y,L===0?I.moveTo(C.x,C.y):I.lineTo(C.x,C.y),L===0&&Q.copy(C);break;case"H":F=f(re);for(let L=0,T=F.length;L<T;L++)C.x=F[L],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"V":F=f(re);for(let L=0,T=F.length;L<T;L++)C.y=F[L],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"L":F=f(re);for(let L=0,T=F.length;L<T;L+=2)C.x=F[L+0],C.y=F[L+1],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"C":F=f(re);for(let L=0,T=F.length;L<T;L+=6)I.bezierCurveTo(F[L+0],F[L+1],F[L+2],F[L+3],F[L+4],F[L+5]),S.x=F[L+2],S.y=F[L+3],C.x=F[L+4],C.y=F[L+5],L===0&&$===!0&&Q.copy(C);break;case"S":F=f(re);for(let L=0,T=F.length;L<T;L+=4)I.bezierCurveTo(_(C.x,S.x),_(C.y,S.y),F[L+0],F[L+1],F[L+2],F[L+3]),S.x=F[L+0],S.y=F[L+1],C.x=F[L+2],C.y=F[L+3],L===0&&$===!0&&Q.copy(C);break;case"Q":F=f(re);for(let L=0,T=F.length;L<T;L+=4)I.quadraticCurveTo(F[L+0],F[L+1],F[L+2],F[L+3]),S.x=F[L+0],S.y=F[L+1],C.x=F[L+2],C.y=F[L+3],L===0&&$===!0&&Q.copy(C);break;case"T":F=f(re);for(let L=0,T=F.length;L<T;L+=2){let y=_(C.x,S.x),Z=_(C.y,S.y);I.quadraticCurveTo(y,Z,F[L+0],F[L+1]),S.x=y,S.y=Z,C.x=F[L+0],C.y=F[L+1],L===0&&$===!0&&Q.copy(C)}break;case"A":F=f(re,[3,4],7);for(let L=0,T=F.length;L<T;L+=7){if(F[L+5]==C.x&&F[L+6]==C.y)continue;let y=C.clone();C.x=F[L+5],C.y=F[L+6],S.x=C.x,S.y=C.y,a(I,F[L],F[L+1],F[L+2],F[L+3],F[L+4],y,C),L===0&&$===!0&&Q.copy(C)}break;case"m":F=f(re);for(let L=0,T=F.length;L<T;L+=2)C.x+=F[L+0],C.y+=F[L+1],S.x=C.x,S.y=C.y,L===0?I.moveTo(C.x,C.y):I.lineTo(C.x,C.y),L===0&&Q.copy(C);break;case"h":F=f(re);for(let L=0,T=F.length;L<T;L++)C.x+=F[L],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"v":F=f(re);for(let L=0,T=F.length;L<T;L++)C.y+=F[L],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"l":F=f(re);for(let L=0,T=F.length;L<T;L+=2)C.x+=F[L+0],C.y+=F[L+1],S.x=C.x,S.y=C.y,I.lineTo(C.x,C.y),L===0&&$===!0&&Q.copy(C);break;case"c":F=f(re);for(let L=0,T=F.length;L<T;L+=6)I.bezierCurveTo(C.x+F[L+0],C.y+F[L+1],C.x+F[L+2],C.y+F[L+3],C.x+F[L+4],C.y+F[L+5]),S.x=C.x+F[L+2],S.y=C.y+F[L+3],C.x+=F[L+4],C.y+=F[L+5],L===0&&$===!0&&Q.copy(C);break;case"s":F=f(re);for(let L=0,T=F.length;L<T;L+=4)I.bezierCurveTo(_(C.x,S.x),_(C.y,S.y),C.x+F[L+0],C.y+F[L+1],C.x+F[L+2],C.y+F[L+3]),S.x=C.x+F[L+0],S.y=C.y+F[L+1],C.x+=F[L+2],C.y+=F[L+3],L===0&&$===!0&&Q.copy(C);break;case"q":F=f(re);for(let L=0,T=F.length;L<T;L+=4)I.quadraticCurveTo(C.x+F[L+0],C.y+F[L+1],C.x+F[L+2],C.y+F[L+3]),S.x=C.x+F[L+0],S.y=C.y+F[L+1],C.x+=F[L+2],C.y+=F[L+3],L===0&&$===!0&&Q.copy(C);break;case"t":F=f(re);for(let L=0,T=F.length;L<T;L+=2){let y=_(C.x,S.x),Z=_(C.y,S.y);I.quadraticCurveTo(y,Z,C.x+F[L+0],C.y+F[L+1]),S.x=y,S.y=Z,C.x=C.x+F[L+0],C.y=C.y+F[L+1],L===0&&$===!0&&Q.copy(C)}break;case"a":F=f(re,[3,4],7);for(let L=0,T=F.length;L<T;L+=7){if(F[L+5]==0&&F[L+6]==0)continue;let y=C.clone();C.x+=F[L+5],C.y+=F[L+6],S.x=C.x,S.y=C.y,a(I,F[L],F[L+1],F[L+2],F[L+3],F[L+4],y,C),L===0&&$===!0&&Q.copy(C)}break;case"Z":case"z":I.currentPath.autoClose=!0,I.currentPath.curves.length>0&&(C.copy(Q),I.currentPath.currentPoint.copy(C),se=!0);break;default:console.warn(j)}$=!1}return I}function s(D){if(!(!D.sheet||!D.sheet.cssRules||!D.sheet.cssRules.length))for(let I=0;I<D.sheet.cssRules.length;I++){let C=D.sheet.cssRules[I];if(C.type!==1)continue;let S=C.selectorText.split(/,/gm).filter(Boolean).map(Q=>Q.trim());for(let Q=0;Q<S.length;Q++){let se=Object.fromEntries(Object.entries(C.style).filter(([,$])=>$!==""));J[S[Q]]=Object.assign(J[S[Q]]||{},se)}}}function a(D,I,C,S,Q,se,$,ue){if(I==0||C==0){D.lineTo(ue.x,ue.y);return}S=S*Math.PI/180,I=Math.abs(I),C=Math.abs(C);let X=($.x-ue.x)/2,E=($.y-ue.y)/2,G=Math.cos(S)*X+Math.sin(S)*E,j=-Math.sin(S)*X+Math.cos(S)*E,ee=I*I,re=C*C,F=G*G,L=j*j,T=F/ee+L/re;if(T>1){let ge=Math.sqrt(T);I=ge*I,C=ge*C,ee=I*I,re=C*C}let y=ee*L+re*F,Z=(ee*re-y)/y,oe=Math.sqrt(Math.max(0,Z));Q===se&&(oe=-oe);let ce=oe*I*j/C,le=-oe*C*G/I,Ae=Math.cos(S)*ce-Math.sin(S)*le+($.x+ue.x)/2,ve=Math.sin(S)*ce+Math.cos(S)*le+($.y+ue.y)/2,ye=o(1,0,(G-ce)/I,(j-le)/C),Ge=o((G-ce)/I,(j-le)/C,(-G-ce)/I,(-j-le)/C)%(Math.PI*2);D.currentPath.absellipse(Ae,ve,I,C,ye,ye+Ge,se===0,S)}function o(D,I,C,S){let Q=D*C+I*S,se=Math.sqrt(D*D+I*I)*Math.sqrt(C*C+S*S),$=Math.acos(Math.max(-1,Math.min(1,Q/se)));return D*S-I*C<0&&($=-$),$}function l(D){let I=v(D.getAttribute("x")||0),C=v(D.getAttribute("y")||0),S=v(D.getAttribute("rx")||D.getAttribute("ry")||0),Q=v(D.getAttribute("ry")||D.getAttribute("rx")||0),se=v(D.getAttribute("width")),$=v(D.getAttribute("height")),ue=1-.551915024494,X=new mn;return X.moveTo(I+S,C),X.lineTo(I+se-S,C),(S!==0||Q!==0)&&X.bezierCurveTo(I+se-S*ue,C,I+se,C+Q*ue,I+se,C+Q),X.lineTo(I+se,C+$-Q),(S!==0||Q!==0)&&X.bezierCurveTo(I+se,C+$-Q*ue,I+se-S*ue,C+$,I+se-S,C+$),X.lineTo(I+S,C+$),(S!==0||Q!==0)&&X.bezierCurveTo(I+S*ue,C+$,I,C+$-Q*ue,I,C+$-Q),X.lineTo(I,C+Q),(S!==0||Q!==0)&&X.bezierCurveTo(I,C+Q*ue,I+S*ue,C,I+S,C),X}function c(D){function I(se,$,ue){let X=v($),E=v(ue);Q===0?S.moveTo(X,E):S.lineTo(X,E),Q++}let C=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,S=new mn,Q=0;return D.getAttribute("points").replace(C,I),S.currentPath.autoClose=!0,S}function h(D){function I(se,$,ue){let X=v($),E=v(ue);Q===0?S.moveTo(X,E):S.lineTo(X,E),Q++}let C=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,S=new mn,Q=0;return D.getAttribute("points").replace(C,I),S.currentPath.autoClose=!1,S}function u(D){let I=v(D.getAttribute("cx")||0),C=v(D.getAttribute("cy")||0),S=v(D.getAttribute("r")||0),Q=new ln;Q.absarc(I,C,S,0,Math.PI*2);let se=new mn;return se.subPaths.push(Q),se}function d(D){let I=v(D.getAttribute("cx")||0),C=v(D.getAttribute("cy")||0),S=v(D.getAttribute("rx")||0),Q=v(D.getAttribute("ry")||0),se=new ln;se.absellipse(I,C,S,Q,0,Math.PI*2);let $=new mn;return $.subPaths.push(se),$}function m(D){let I=v(D.getAttribute("x1")||0),C=v(D.getAttribute("y1")||0),S=v(D.getAttribute("x2")||0),Q=v(D.getAttribute("y2")||0),se=new mn;return se.moveTo(I,C),se.lineTo(S,Q),se.currentPath.autoClose=!1,se}function g(D,I){I=Object.assign({},I);let C={};if(D.hasAttribute("class")){let $=D.getAttribute("class").split(/\s/).filter(Boolean).map(ue=>ue.trim());for(let ue=0;ue<$.length;ue++)C=Object.assign(C,J["."+$[ue]])}D.hasAttribute("id")&&(C=Object.assign(C,J["#"+D.getAttribute("id")]));function S($,ue,X){X===void 0&&(X=function(G){return G.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),G}),D.hasAttribute($)&&(I[ue]=X(D.getAttribute($))),C[$]&&(I[ue]=X(C[$])),D.style&&D.style[$]!==""&&(I[ue]=X(D.style[$]))}function Q($){return Math.max(0,Math.min(1,v($)))}function se($){return Math.max(0,v($))}return S("fill","fill"),S("fill-opacity","fillOpacity",Q),S("fill-rule","fillRule"),S("opacity","opacity",Q),S("stroke","stroke"),S("stroke-opacity","strokeOpacity",Q),S("stroke-width","strokeWidth",se),S("stroke-linejoin","strokeLineJoin"),S("stroke-linecap","strokeLineCap"),S("stroke-miterlimit","strokeMiterLimit",se),S("visibility","visibility"),I}function _(D,I){return D-(I-D)}function f(D,I,C){if(typeof D!="string")throw new TypeError("Invalid input: "+typeof D);let S={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},Q=0,se=1,$=2,ue=3,X=Q,E=!0,G="",j="",ee=[];function re(y,Z,oe){let ce=new SyntaxError('Unexpected character "'+y+'" at index '+Z+".");throw ce.partial=oe,ce}function F(){G!==""&&(j===""?ee.push(Number(G)):ee.push(Number(G)*Math.pow(10,Number(j)))),G="",j=""}let L,T=D.length;for(let y=0;y<T;y++){if(L=D[y],Array.isArray(I)&&I.includes(ee.length%C)&&S.FLAGS.test(L)){X=se,G=L,F();continue}if(X===Q){if(S.WHITESPACE.test(L))continue;if(S.DIGIT.test(L)||S.SIGN.test(L)){X=se,G=L;continue}if(S.POINT.test(L)){X=$,G=L;continue}S.COMMA.test(L)&&(E&&re(L,y,ee),E=!0)}if(X===se){if(S.DIGIT.test(L)){G+=L;continue}if(S.POINT.test(L)){G+=L,X=$;continue}if(S.EXP.test(L)){X=ue;continue}S.SIGN.test(L)&&G.length===1&&S.SIGN.test(G[0])&&re(L,y,ee)}if(X===$){if(S.DIGIT.test(L)){G+=L;continue}if(S.EXP.test(L)){X=ue;continue}S.POINT.test(L)&&G[G.length-1]==="."&&re(L,y,ee)}if(X===ue){if(S.DIGIT.test(L)){j+=L;continue}if(S.SIGN.test(L)){if(j===""){j+=L;continue}j.length===1&&S.SIGN.test(j)&&re(L,y,ee)}}S.WHITESPACE.test(L)?(F(),X=Q,E=!1):S.COMMA.test(L)?(F(),X=Q,E=!0):S.SIGN.test(L)?(F(),X=se,G=L):S.POINT.test(L)?(F(),X=$,G=L):re(L,y,ee)}return F(),ee}let p=["mm","cm","in","pt","pc","px"],M={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function v(D){let I="px";if(typeof D=="string"||D instanceof String)for(let S=0,Q=p.length;S<Q;S++){let se=p[S];if(D.endsWith(se)){I=se,D=D.substring(0,D.length-se.length);break}}let C;return I==="px"&&t.defaultUnit!=="px"?C=M.in[t.defaultUnit]/t.defaultDPI:(C=M[I][t.defaultUnit],C<0&&(C=M[I].in*t.defaultDPI)),C*parseFloat(D)}function b(D){if(!(D.hasAttribute("transform")||D.nodeName==="use"&&(D.hasAttribute("x")||D.hasAttribute("y"))))return null;let I=N(D);return K.length>0&&I.premultiply(K[K.length-1]),me.copy(I),K.push(I),I}function N(D){let I=new Ve,C=ie;if(D.nodeName==="use"&&(D.hasAttribute("x")||D.hasAttribute("y"))){let S=v(D.getAttribute("x")),Q=v(D.getAttribute("y"));I.translate(S,Q)}if(D.hasAttribute("transform")){let S=D.getAttribute("transform").split(")");for(let Q=S.length-1;Q>=0;Q--){let se=S[Q].trim();if(se==="")continue;let $=se.indexOf("("),ue=se.length;if($>0&&$<ue){let X=se.slice(0,$),E=f(se.slice($+1));switch(C.identity(),X){case"translate":if(E.length>=1){let G=E[0],j=0;E.length>=2&&(j=E[1]),C.translate(G,j)}break;case"rotate":if(E.length>=1){let G=0,j=0,ee=0;G=E[0]*Math.PI/180,E.length>=3&&(j=E[1],ee=E[2]),k.makeTranslation(-j,-ee),q.makeRotation(G),O.multiplyMatrices(q,k),k.makeTranslation(j,ee),C.multiplyMatrices(k,O)}break;case"scale":if(E.length>=1){let G=E[0],j=G;E.length>=2&&(j=E[1]),C.scale(G,j)}break;case"skewX":E.length===1&&C.set(1,Math.tan(E[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":E.length===1&&C.set(1,0,0,Math.tan(E[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":E.length===6&&C.set(E[0],E[2],E[4],E[1],E[3],E[5],0,0,1);break}}I.premultiply(C)}}return I}function P(D,I){function C($){pe.set($.x,$.y,1).applyMatrix3(I),$.set(pe.x,pe.y)}function S($){let ue=$.xRadius,X=$.yRadius,E=Math.cos($.aRotation),G=Math.sin($.aRotation),j=new V(ue*E,ue*G,0),ee=new V(-X*G,X*E,0),re=j.applyMatrix3(I),F=ee.applyMatrix3(I),L=ie.set(re.x,F.x,0,re.y,F.y,0,0,0,1),T=k.copy(L).invert(),oe=q.copy(T).transpose().multiply(T).elements,ce=w(oe[0],oe[1],oe[4]),le=Math.sqrt(ce.rt1),Ae=Math.sqrt(ce.rt2);if($.xRadius=1/le,$.yRadius=1/Ae,$.aRotation=Math.atan2(ce.sn,ce.cs),!(($.aEndAngle-$.aStartAngle)%(2*Math.PI)<Number.EPSILON)){let ye=k.set(le,0,0,0,Ae,0,0,0,1),Ge=q.set(ce.cs,ce.sn,0,-ce.sn,ce.cs,0,0,0,1),ge=ye.multiply(Ge).multiply(L),be=Ue=>{let{x:Oe,y:Te}=new V(Math.cos(Ue),Math.sin(Ue),0).applyMatrix3(ge);return Math.atan2(Te,Oe)};$.aStartAngle=be($.aStartAngle),$.aEndAngle=be($.aEndAngle),R(I)&&($.aClockwise=!$.aClockwise)}}function Q($){let ue=W(I),X=x(I);$.xRadius*=ue,$.yRadius*=X;let E=ue>Number.EPSILON?Math.atan2(I.elements[1],I.elements[0]):Math.atan2(-I.elements[3],I.elements[4]);$.aRotation+=E,R(I)&&($.aStartAngle*=-1,$.aEndAngle*=-1,$.aClockwise=!$.aClockwise)}let se=D.subPaths;for(let $=0,ue=se.length;$<ue;$++){let E=se[$].curves;for(let G=0;G<E.length;G++){let j=E[G];j.isLineCurve?(C(j.v1),C(j.v2)):j.isCubicBezierCurve?(C(j.v0),C(j.v1),C(j.v2),C(j.v3)):j.isQuadraticBezierCurve?(C(j.v0),C(j.v1),C(j.v2)):j.isEllipseCurve&&(de.set(j.aX,j.aY),C(de),j.aX=de.x,j.aY=de.y,U(I)?S(j):Q(j))}}}function R(D){let I=D.elements;return I[0]*I[4]-I[1]*I[3]<0}function U(D){let I=D.elements,C=I[0]*I[3]+I[1]*I[4];if(C===0)return!1;let S=W(D),Q=x(D);return Math.abs(C/(S*Q))>Number.EPSILON}function W(D){let I=D.elements;return Math.sqrt(I[0]*I[0]+I[1]*I[1])}function x(D){let I=D.elements;return Math.sqrt(I[3]*I[3]+I[4]*I[4])}function w(D,I,C){let S,Q,se,$,ue,X=D+C,E=D-C,G=Math.sqrt(E*E+4*I*I);return X>0?(S=.5*(X+G),ue=1/S,Q=D*ue*C-I*ue*I):X<0?Q=.5*(X-G):(S=.5*G,Q=-.5*G),E>0?se=E+G:se=E-G,Math.abs(se)>2*Math.abs(I)?(ue=-2*I/se,$=1/Math.sqrt(1+ue*ue),se=ue*$):Math.abs(I)===0?(se=1,$=0):(ue=-.5*se/I,se=1/Math.sqrt(1+ue*ue),$=ue*se),E>0&&(ue=se,se=-$,$=ue),{rt1:S,rt2:Q,cs:se,sn:$}}let B=[],J={},K=[],ie=new Ve,k=new Ve,q=new Ve,O=new Ve,de=new he,pe=new V,me=new Ve,De=new DOMParser().parseFromString(e,"image/svg+xml");return n(De.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:B,xml:De.documentElement}}static createShapes(e){let n={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},r={loc:n.ORIGIN,t:0};function s(_,f,p,M){let v=_.x,b=f.x,N=p.x,P=M.x,R=_.y,U=f.y,W=p.y,x=M.y,w=(P-N)*(R-W)-(x-W)*(v-N),B=(b-v)*(R-W)-(U-R)*(v-N),J=(x-W)*(b-v)-(P-N)*(U-R),K=w/J,ie=B/J;if(J===0&&w!==0||K<=0||K>=1||ie<0||ie>1)return null;if(w===0&&J===0){for(let k=0;k<2;k++)if(a(k===0?p:M,_,f),r.loc==n.ORIGIN){let q=k===0?p:M;return{x:q.x,y:q.y,t:r.t}}else if(r.loc==n.BETWEEN){let q=+(v+r.t*(b-v)).toPrecision(10),O=+(R+r.t*(U-R)).toPrecision(10);return{x:q,y:O,t:r.t}}return null}else{for(let O=0;O<2;O++)if(a(O===0?p:M,_,f),r.loc==n.ORIGIN){let de=O===0?p:M;return{x:de.x,y:de.y,t:r.t}}let k=+(v+K*(b-v)).toPrecision(10),q=+(R+K*(U-R)).toPrecision(10);return{x:k,y:q,t:K}}}function a(_,f,p){let M=p.x-f.x,v=p.y-f.y,b=_.x-f.x,N=_.y-f.y,P=M*N-b*v;if(_.x===f.x&&_.y===f.y){r.loc=n.ORIGIN,r.t=0;return}if(_.x===p.x&&_.y===p.y){r.loc=n.DESTINATION,r.t=1;return}if(P<-Number.EPSILON){r.loc=n.LEFT;return}if(P>Number.EPSILON){r.loc=n.RIGHT;return}if(M*b<0||v*N<0){r.loc=n.BEHIND;return}if(Math.sqrt(M*M+v*v)<Math.sqrt(b*b+N*N)){r.loc=n.BEYOND;return}let R;M!==0?R=b/M:R=N/v,r.loc=n.BETWEEN,r.t=R}function o(_,f){let p=[],M=[];for(let v=1;v<_.length;v++){let b=_[v-1],N=_[v];for(let P=1;P<f.length;P++){let R=f[P-1],U=f[P],W=s(b,N,R,U);W!==null&&p.find(x=>x.t<=W.t+Number.EPSILON&&x.t>=W.t-Number.EPSILON)===void 0&&(p.push(W),M.push(new he(W.x,W.y)))}}return M}function l(_,f,p){let M=new he;f.getCenter(M);let v=[];return p.forEach(b=>{b.boundingBox.containsPoint(M)&&o(_,b.points).forEach(P=>{v.push({identifier:b.identifier,isCW:b.isCW,point:P})})}),v.sort((b,N)=>b.point.x-N.point.x),v}function c(_,f,p,M,v){(v==null||v==="")&&(v="nonzero");let b=new he;_.boundingBox.getCenter(b);let N=[new he(p,b.y),new he(M,b.y)],P=l(N,_.boundingBox,f);P.sort((B,J)=>B.point.x-J.point.x);let R=[],U=[];P.forEach(B=>{B.identifier===_.identifier?R.push(B):U.push(B)});let W=R[0].point.x,x=[],w=0;for(;w<U.length&&U[w].point.x<W;)x.length>0&&x[x.length-1]===U[w].identifier?x.pop():x.push(U[w].identifier),w++;if(x.push(_.identifier),v==="evenodd"){let B=x.length%2===0,J=x[x.length-2];return{identifier:_.identifier,isHole:B,for:J}}else if(v==="nonzero"){let B=!0,J=null,K=null;for(let ie=0;ie<x.length;ie++){let k=x[ie];B?(K=f[k].isCW,B=!1,J=k):K!==f[k].isCW&&(K=f[k].isCW,B=!0)}return{identifier:_.identifier,isHole:B,for:J}}else console.warn('fill-rule: "'+v+'" is currently not implemented.')}let h=999999999,u=-999999999,d=e.subPaths.map(_=>{let f=_.getPoints(),p=-999999999,M=999999999,v=-999999999,b=999999999;for(let N=0;N<f.length;N++){let P=f[N];P.y>p&&(p=P.y),P.y<M&&(M=P.y),P.x>v&&(v=P.x),P.x<b&&(b=P.x)}return u<=v&&(u=v+1),h>=b&&(h=b-1),{curves:_.curves,points:f,isCW:jn.isClockWise(f),identifier:-1,boundingBox:new ia(new he(b,M),new he(v,p))}});d=d.filter(_=>_.points.length>1);for(let _=0;_<d.length;_++)d[_].identifier=_;let m=d.map(_=>c(_,d,h,u,e.userData?e.userData.style.fillRule:void 0)),g=[];return d.forEach(_=>{if(!m[_.identifier].isHole){let p=new Yt;p.curves=_.curves,m.filter(v=>v.isHole&&v.for===_.identifier).forEach(v=>{let b=d[v.identifier],N=new ln;N.curves=b.curves,p.holes.push(N)}),g.push(p)}}),g}static getStrokeStyle(e,t,n,r,s){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",n=n!==void 0?n:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(e,t,n,r){let s=[],a=[],o=[];if(i.pointsToStrokeWithBuffers(e,t,n,r,s,a,o)===0)return null;let l=new Kt;return l.setAttribute("position",new yt(s,3)),l.setAttribute("normal",new yt(a,3)),l.setAttribute("uv",new yt(o,2)),l}static pointsToStrokeWithBuffers(e,t,n,r,s,a,o,l){let c=new he,h=new he,u=new he,d=new he,m=new he,g=new he,_=new he,f=new he,p=new he,M=new he,v=new he,b=new he,N=new he,P=new he,R=new he,U=new he,W=new he;n=n!==void 0?n:12,r=r!==void 0?r:.001,l=l!==void 0?l:0,e=E(e);let x=e.length;if(x<2)return 0;let w=e[0].equals(e[x-1]),B,J=e[0],K,ie=t.strokeWidth/2,k=1/(x-1),q=0,O,de,pe,me,De=!1,Ne=0,D=l*3,I=l*2;C(e[0],e[1],c).multiplyScalar(ie),f.copy(e[0]).sub(c),p.copy(e[0]).add(c),M.copy(f),v.copy(p);for(let G=1;G<x;G++){B=e[G],G===x-1?w?K=e[1]:K=void 0:K=e[G+1];let j=c;if(C(J,B,j),u.copy(j).multiplyScalar(ie),b.copy(B).sub(u),N.copy(B).add(u),O=q+k,de=!1,K!==void 0){C(B,K,h),u.copy(h).multiplyScalar(ie),P.copy(B).sub(u),R.copy(B).add(u),pe=!0,u.subVectors(K,J),j.dot(u)<0&&(pe=!1),G===1&&(De=pe),u.subVectors(K,B),u.normalize();let ee=Math.abs(j.dot(u));if(ee>Number.EPSILON){let re=ie/ee;u.multiplyScalar(-re),d.subVectors(B,J),m.copy(d).setLength(re).add(u),U.copy(m).negate();let F=m.length(),L=d.length();d.divideScalar(L),g.subVectors(K,B);let T=g.length();switch(g.divideScalar(T),d.dot(U)<L&&g.dot(U)<T&&(de=!0),W.copy(m).add(B),U.add(B),me=!1,de?pe?(R.copy(U),N.copy(U)):(P.copy(U),b.copy(U)):se(),t.strokeLineJoin){case"bevel":$(pe,de,O);break;case"round":ue(pe,de),pe?Q(B,b,P,O,0):Q(B,R,N,O,1);break;default:let y=ie*t.strokeMiterLimit/F;if(y<1)if(t.strokeLineJoin!=="miter-clip"){$(pe,de,O);break}else ue(pe,de),pe?(g.subVectors(W,b).multiplyScalar(y).add(b),_.subVectors(W,P).multiplyScalar(y).add(P),S(b,O,0),S(g,O,0),S(B,O,.5),S(B,O,.5),S(g,O,0),S(_,O,0),S(B,O,.5),S(_,O,0),S(P,O,0)):(g.subVectors(W,N).multiplyScalar(y).add(N),_.subVectors(W,R).multiplyScalar(y).add(R),S(N,O,1),S(g,O,1),S(B,O,.5),S(B,O,.5),S(g,O,1),S(_,O,1),S(B,O,.5),S(_,O,1),S(R,O,1));else de?(pe?(S(p,q,1),S(f,q,0),S(W,O,0),S(p,q,1),S(W,O,0),S(U,O,1)):(S(p,q,1),S(f,q,0),S(W,O,1),S(f,q,0),S(U,O,0),S(W,O,1)),pe?P.copy(W):R.copy(W)):pe?(S(b,O,0),S(W,O,0),S(B,O,.5),S(B,O,.5),S(W,O,0),S(P,O,0)):(S(N,O,1),S(W,O,1),S(B,O,.5),S(B,O,.5),S(W,O,1),S(R,O,1)),me=!0;break}}else se()}else se();!w&&G===x-1&&X(e[0],M,v,pe,!0,q),q=O,J=B,f.copy(P),p.copy(R)}if(!w)X(B,b,N,pe,!1,O);else if(de&&s){let G=W,j=U;De!==pe&&(G=U,j=W),pe?(me||De)&&(j.toArray(s,0),j.toArray(s,9),me&&G.toArray(s,3)):(me||!De)&&(j.toArray(s,3),j.toArray(s,9),me&&G.toArray(s,0))}return Ne;function C(G,j,ee){return ee.subVectors(j,G),ee.set(-ee.y,ee.x).normalize()}function S(G,j,ee){s&&(s[D]=G.x,s[D+1]=G.y,s[D+2]=0,a&&(a[D]=0,a[D+1]=0,a[D+2]=1),D+=3,o&&(o[I]=j,o[I+1]=ee,I+=2)),Ne+=3}function Q(G,j,ee,re,F){c.copy(j).sub(G).normalize(),h.copy(ee).sub(G).normalize();let L=Math.PI,T=c.dot(h);Math.abs(T)<1&&(L=Math.abs(Math.acos(T))),L/=n,u.copy(j);for(let y=0,Z=n-1;y<Z;y++)d.copy(u).rotateAround(G,L),S(u,re,F),S(d,re,F),S(G,re,.5),u.copy(d);S(d,re,F),S(ee,re,F),S(G,re,.5)}function se(){S(p,q,1),S(f,q,0),S(b,O,0),S(p,q,1),S(b,O,0),S(N,O,1)}function $(G,j,ee){j?G?(S(p,q,1),S(f,q,0),S(b,O,0),S(p,q,1),S(b,O,0),S(U,O,1),S(b,ee,0),S(P,ee,0),S(U,ee,.5)):(S(p,q,1),S(f,q,0),S(N,O,1),S(f,q,0),S(U,O,0),S(N,O,1),S(N,ee,1),S(U,ee,0),S(R,ee,1)):G?(S(b,ee,0),S(P,ee,0),S(B,ee,.5)):(S(N,ee,1),S(R,ee,0),S(B,ee,.5))}function ue(G,j){j&&(G?(S(p,q,1),S(f,q,0),S(b,O,0),S(p,q,1),S(b,O,0),S(U,O,1),S(b,q,0),S(B,O,.5),S(U,O,1),S(B,O,.5),S(P,q,0),S(U,O,1)):(S(p,q,1),S(f,q,0),S(N,O,1),S(f,q,0),S(U,O,0),S(N,O,1),S(N,q,1),S(U,O,0),S(B,O,.5),S(B,O,.5),S(U,O,0),S(R,q,1)))}function X(G,j,ee,re,F,L){switch(t.strokeLineCap){case"round":F?Q(G,ee,j,L,.5):Q(G,j,ee,L,.5);break;case"square":if(F)c.subVectors(j,G),h.set(c.y,-c.x),u.addVectors(c,h).add(G),d.subVectors(h,c).add(G),re?(u.toArray(s,3),d.toArray(s,0),d.toArray(s,9)):(u.toArray(s,3),o[7]===1?d.toArray(s,9):u.toArray(s,9),d.toArray(s,0));else{c.subVectors(ee,G),h.set(c.y,-c.x),u.addVectors(c,h).add(G),d.subVectors(h,c).add(G);let T=s.length;re?(u.toArray(s,T-3),d.toArray(s,T-6),d.toArray(s,T-12)):(d.toArray(s,T-6),u.toArray(s,T-3),d.toArray(s,T-12))}break;default:break}}function E(G){let j=!1;for(let re=1,F=G.length-1;re<F;re++)if(G[re].distanceTo(G[re+1])<r){j=!0;break}if(!j)return G;let ee=[];ee.push(G[0]);for(let re=1,F=G.length-1;re<F;re++)G[re].distanceTo(G[re+1])>=r&&ee.push(G[re]);return ee.push(G[G.length-1]),ee}}};var xn=i=>new XMLSerializer().serializeToString(i),ut=i=>{throw new Error(i)},Du=i=>{/<!DOCTYPE|<!ENTITY|<\?xml-stylesheet/i.test(i)&&ut("\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u043E\u0431\u0438\u043A\u043D\u043E\u0432\u0435\u043D SVG \u0431\u0435\u0437 \u0432\u044A\u043D\u0448\u043D\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0438.");let e=new DOMParser().parseFromString(i,"image/svg+xml"),t=e.documentElement;(t.localName!=="svg"||e.querySelector("parsererror"))&&ut("\u0418\u0437\u0431\u0435\u0440\u0438 \u0432\u0430\u043B\u0438\u0434\u0435\u043D SVG \u0444\u0430\u0439\u043B.");let n=new Set("svg g defs clipPath polygon path circle text title desc image use".split(" "));for(let r of[t,...t.querySelectorAll("*")]){(!n.has(r.localName)||r.namespaceURI!=="http://www.w3.org/2000/svg")&&ut("\u041D\u0435\u043F\u043E\u0434\u0434\u044A\u0440\u0436\u0430\u043D SVG \u043E\u0431\u0435\u043A\u0442. \u041F\u0440\u0435\u043E\u0431\u0440\u0430\u0437\u0443\u0432\u0430\u0439 \u0444\u0438\u0433\u0443\u0440\u0438\u0442\u0435 \u0432 \u043A\u043E\u043D\u0442\u0443\u0440\u0438.");for(let s of r.attributes)s.localName==="href"&&(r.localName==="image"&&r.id==="wildTexture"&&s.value.length<15e5&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(s.value)||r.localName==="use"&&s.value==="#wildTexture")||(/^on|^style$|href|^base$/i.test(s.localName)||/url\s*\(/i.test(s.value)&&!/^url\(#[\w.-]+\)$/.test(s.value))&&ut("\u0424\u0430\u0439\u043B\u044A\u0442 \u0441\u044A\u0434\u044A\u0440\u0436\u0430 \u0432\u044A\u043D\u0448\u043D\u0438 \u0440\u0435\u0441\u0443\u0440\u0441\u0438 \u0438\u043B\u0438 \u0441\u043A\u0440\u0438\u043F\u0442\u043E\u0432\u0435.")}return t},Vn=i=>+i.toFixed(4),Nu=i=>{let e=i.map(s=>s[0]),t=i.map(s=>s[1]),n=Math.min(...e),r=Math.min(...t);return{x:n,y:r,w:Math.max(...e)-n,h:Math.max(...t)-r}},Uu=i=>i.trim().split(/[ ,\n\t\r]+/).map(Number);function Ou(i){let e=Uu(i.getAttribute("viewBox")||""),t=["width","height"].map(n=>i.getAttribute(n)||"");return(e.length!==4||!e.every(Number.isFinite)||!t.every(n=>/^[\d.]+mm$/.test(n)&&parseFloat(n)>0)||e[2]<=0||e[3]<=0)&&ut("SVG \u0444\u0430\u0439\u043B\u044A\u0442 \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0438\u043C\u0430 viewBox \u0438 \u0440\u0430\u0437\u043C\u0435\u0440\u0438 \u0432 \u043C\u043C."),{v:e,W:parseFloat(t[0]),H:parseFloat(t[1])}}function b_(i,e){let{v:t,W:n,H:r}=Ou(i),s=[...i.children].filter(_=>!["desc","title","defs"].includes(_.localName));(s.length<2||s.length>80||!s.every(_=>["polygon","path"].includes(_.localName)&&!_.hasAttribute("transform")))&&ut("\u0417\u0430\u0434\u0430\u0439 \u043E\u0442 2 \u0434\u043E 80 \u0437\u0430\u0442\u0432\u043E\u0440\u0435\u043D\u0438 path \u0438\u043B\u0438 polygon \u043A\u043E\u043D\u0442\u0443\u0440\u0430, \u0431\u0435\u0437 \u0433\u0440\u0443\u043F\u0438 \u0438\u043B\u0438 \u0442\u0440\u0430\u043D\u0441\u0444\u043E\u0440\u043C\u0430\u0446\u0438\u0438.");let a=s.map((_,f)=>{let p=_.getAttribute("d")||"";_.localName==="path"&&(!/[zZ]\s*$/.test(p)||(p.match(/[mM]/g)||[]).length!==1)&&ut("\u0412\u0441\u0435\u043A\u0438 \u0441\u043B\u043E\u0439 \u0442\u0440\u044F\u0431\u0432\u0430 \u0434\u0430 \u0435 \u0435\u0434\u0438\u043D \u0437\u0430\u0442\u0432\u043E\u0440\u0435\u043D \u043A\u043E\u043D\u0442\u0443\u0440.");let M=_.getAttribute("fill")||i.getAttribute("fill")||"#aa6536";(!/^(?:#[0-9a-f]{3,8}|[a-z]+|rgb\([\d.,% ]+\))$/i.test(M)||M==="none")&&ut("\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u043F\u043B\u044A\u0442\u0435\u043D \u0446\u0432\u044F\u0442 \u043D\u0430 \u0432\u0441\u0435\u043A\u0438 \u043A\u043E\u043D\u0442\u0443\u0440.");let v=new ma().parse('<svg xmlns="http://www.w3.org/2000/svg">'+xn(_)+"</svg>").paths;(v.length!==1||v[0].subPaths.length!==1)&&ut("\u0418\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u043F\u043E \u0435\u0434\u0438\u043D \u043A\u043E\u043D\u0442\u0443\u0440 \u0437\u0430 \u0432\u0441\u044F\u043A\u043E \u043F\u0430\u0440\u0447\u0435.");let b=v[0].subPaths[0].getPoints(32).map(P=>[Vn((P.x-t[0])*n/t[2]),Vn((P.y-t[1])*r/t[3])]);String(b[0])===String(b.at(-1))&&b.pop(),(b.length<3||b.length>6e3||!b.flat().every(Number.isFinite))&&ut("\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u0438\u043B\u0438 \u043F\u0440\u0435\u043A\u0430\u043B\u0435\u043D\u043E \u0441\u043B\u043E\u0436\u0435\u043D \u043A\u043E\u043D\u0442\u0443\u0440.");let N=Nu(b);return(N.w<.2||N.h<.2||N.w>1e3||N.h>1e3)&&ut("\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u0440\u0430\u0437\u043C\u0435\u0440\u0438\u0442\u0435 \u043D\u0430 \u043F\u0430\u0440\u0447\u0435\u0442\u0430\u0442\u0430 \u0432 \u043C\u043C."),{pts:b,fill:M,b:N,id:"P"+String(f+1).padStart(2,"0")}}),o=Math.ceil(Math.max(...a.map(_=>_.b.w)))+12,l=Math.ceil(Math.max(...a.map(_=>_.b.h)))+16,c=Math.min(a.length,Math.max(1,Math.floor(300/o))),h=Math.ceil(a.length/c),u="",d="";a.forEach(({pts:_,fill:f,b:p,id:M},v)=>{let b=Vn(o*(v%c)+(o-p.w)/2-p.x),N=Vn(Math.floor(v/c)*l+(l-p.h)/2+2-p.y),P=_.map(([R,U])=>[Vn(R+b),Vn(U+N)].join(",")).join(" ");u+='<g id="art-'+M+'"><polygon fill="'+f+'" points="'+P+'"/></g><text x="'+Vn(b+p.x)+'" y="'+Vn(N+p.y-2)+'" font-size="3">'+M+"</text>",d+='<polygon id="'+M+'" data-x="'+b+'" data-y="'+N+'" points="'+P+'" stroke="#ff0000" stroke-width="0.08" fill="none"/>'});let m=c*o,g=l*h;return Du('<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" width="'+m+'mm" height="'+g+'mm" viewBox="0 0 '+m+" "+g+'" data-thickness="'+e+'">'+[["PRINT",u],["HOLES",""],["CUT",d]].map(([_,f])=>'<g id="'+_+'" inkscape:label="'+_+'" inkscape:groupmode="layer">'+f+"</g>").join("")+"</svg>")}function Fu(i,e,t=900,n=!1){let r=Du(i);r.querySelector("#CUT")||(r=b_(r,2));let s=2;r.setAttribute("data-thickness",s);let{W:a,H:o}=Ou(r),l=r.querySelector("#CUT"),c=r.querySelector("#ENGRAVE"),h=c||r.querySelector("#PRINT"),u=r.querySelector("#HOLES");(!l||!h||!u||l.children.length<2||l.children.length>80)&&ut("\u041B\u0438\u043F\u0441\u0432\u0430\u0442 \u0441\u043B\u043E\u0435\u0432\u0435 PRINT, HOLES \u0438\u043B\u0438 CUT. \u0418\u0437\u0431\u0435\u0440\u0438 \u043E\u0431\u0449\u0438\u044F SVG \u0437\u0430 \u043F\u0435\u0447\u0430\u0442 \u0438 \u0440\u044F\u0437\u0430\u043D\u0435.");let d=h.querySelector("image#wildTexture");r.querySelector("use,image")&&(!d||r.querySelectorAll("image").length!==1||d.childElementCount)&&ut("\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u0430.");let m=null;if(d){let[M,v,b,N]=["x","y","width","height"].map(R=>Number(d.getAttribute(R))),P=d.getAttributeNS("http://www.w3.org/1999/xlink","href");(!P||!Number.isFinite(M+v+b+N)||b<=0||N<=0)&&ut("\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u0430."),m={x:M,y:v,w:b,h:N,url:P,duplex:d.getAttribute("data-duplex")==="1"}}let g=[...u.children],_=[...l.children].map(M=>{let v=M.id;(!/^[ABCP]\d\d$/.test(v)||!M.hasAttribute("data-x")||!M.hasAttribute("data-y"))&&ut("\u041B\u0438\u043F\u0441\u0432\u0430 \u043A\u043E\u0434 \u0438\u043B\u0438 \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043D\u0430 \u043F\u0430\u0440\u0447\u0435.");let b=h.querySelector((c?"#engrave-":"#art-")+v)||(c&&!d?r.ownerDocument.createElementNS(r.namespaceURI,"g"):null);b||ut("\u041B\u0438\u043F\u0441\u0432\u0430 \u0446\u0432\u0435\u0442\u043D\u0430 \u0440\u0438\u0441\u0443\u043D\u043A\u0430 \u0437\u0430 "+v);let N=Uu(M.getAttribute("points")||"");(N.length<6||N.length%2||N.length>12e3||!N.every(Number.isFinite))&&ut("\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u043A\u043E\u043D\u0442\u0443\u0440\u0430 \u043D\u0430 "+v);let P=Array.from({length:N.length/2},(q,O)=>[N[2*O],N[2*O+1]]),R=+M.getAttribute("data-x"),U=+M.getAttribute("data-y"),W=v.startsWith("B")?-1:1,x=Nu(P);(!Number.isFinite(R+U)||x.w<=0||x.h<=0)&&ut("\u041F\u0440\u043E\u0432\u0435\u0440\u0438 \u043A\u043E\u043E\u0440\u0434\u0438\u043D\u0430\u0442\u0438\u0442\u0435 \u043D\u0430 "+v);let w=g.filter(q=>q.id.startsWith(v+"_")),B=w.map(q=>["cx","cy","r"].map(O=>Number(q.getAttribute(O))));B.some(q=>!q.every(Number.isFinite)||q[2]<=0)&&ut("\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u0435\u043D \u043E\u0442\u0432\u043E\u0440.");let J=(q,O)=>{let de=Math.max(x.w,x.h),pe=t/de;return'<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.ceil((x.w+2*O)*pe)+'" height="'+Math.ceil((x.h+2*O)*pe)+'" preserveAspectRatio="none" viewBox="'+[x.x-O,x.y-O,x.w+O*2,x.h+O*2].join(" ")+'">'+q+"</svg>"},K=xn(M)+w.map(xn).join(""),ie,k=0;if(d){let q=b.cloneNode(!0),O=q.querySelectorAll("use");if(O.length!==1&&ut("\u041B\u0438\u043F\u0441\u0432\u0430 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u0430 \u0437\u0430 "+v),k=-Number(O[0].getAttribute("y")||0),k!==0&&(!Number.isFinite(k)||d.getAttribute("data-faces")!=="2"||Math.abs(k-m.h/2)>1e-5)&&ut("\u041D\u0435\u0432\u0430\u043B\u0438\u0434\u043D\u0430 \u043F\u043E\u0437\u0438\u0446\u0438\u044F \u043D\u0430 \u0442\u0435\u043A\u0441\u0442\u0443\u0440\u0430\u0442\u0430."),n)ie="";else{q.setAttributeNS("http://www.w3.org/2000/xmlns/","xmlns:xlink","http://www.w3.org/1999/xlink");let de=d.cloneNode(!1);de.setAttribute("y",String(m.y-k)),O[0].replaceWith(de),ie=xn(q)}}else ie=xn(b);if(c){let q=M.cloneNode(!0),O=b.cloneNode(!0);q.setAttribute("fill","#eec78a"),q.setAttribute("stroke","#62351c"),q.setAttribute("stroke-width",".18"),O.setAttribute("fill","#512b13");let de=w.map(pe=>{let me=pe.cloneNode(!0);return me.setAttribute("fill","#fffef9"),me.setAttribute("stroke","#633713"),me.setAttribute("stroke-width",".17"),xn(me)}).join("");ie=xn(q)+xn(O)+de}return{id:v,b:x,pts:P,ox:R,oy:U,sign:W,holes:B,offset:k,art:J(ie,0),lines:J(K.replace(/stroke-width="[^"]+"/g,'stroke-width="'+Vn(Math.max(x.w,x.h)/140)+'"'),1)}}),f=xn(r);h.remove();let p=xn(r);return{combined:f,cut:p,W:a,H:o,pieces:_,t:s,texture:m,duplex:r.getAttribute("data-duplex")==="1",laser:!!c}}var st={Taralezh:{g:2,name:"\u0422\u0430\u0440\u0430\u043B\u0435\u0436",prop:!1,thumb:"poster.jpg",w:84.85,h:60.56,d:50,theme:"forest",t:2},Ribka:{g:4,name:"\u0420\u0438\u0431\u043A\u0430",prop:!1,thumb:"Ribka.png",w:87.59,h:58,d:26,theme:"sea",t:2},Kateritsa:{g:2,name:"\u041A\u0430\u0442\u0435\u0440\u0438\u0446\u0430",prop:!1,thumb:"Kateritsa.png",w:79.69,h:61.94,d:38,theme:"forest",t:2},Lisitsa:{g:2,name:"\u041B\u0438\u0441\u0438\u0446\u0430",prop:!1,thumb:"Lisitsa.png",w:80,h:62.35,d:38,theme:"forest",t:2},Zayche:{g:2,name:"\u0417\u0430\u0439\u0447\u0435",prop:!1,thumb:"Zayche.png",w:64.79,h:62.73,d:38,theme:"farm",t:2},Buhal:{g:3,name:"\u0411\u0443\u0445\u0430\u043B",prop:!1,thumb:"Buhal.png",w:49.49,h:62.71,d:38,theme:"forest",t:2},Kote:{g:0,name:"\u041A\u043E\u0442\u0435",prop:!1,thumb:"Kote.png",w:72.87,h:62.36,d:38,theme:"farm",t:2},Slonche:{g:1,name:"\u0421\u043B\u043E\u043D\u0447\u0435",prop:!1,thumb:"Slonche.png",w:80.34,h:53.5,d:38,theme:"savanna",t:2},Kostenurka:{g:5,name:"\u041A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430",prop:!1,thumb:"Kostenurka.png",w:83.43,h:47.5,d:38,theme:"river",t:2},Pingvin:{g:3,name:"\u041F\u0438\u043D\u0433\u0432\u0438\u043D",prop:!1,thumb:"Pingvin.png",w:61.83,h:58.99,d:38,theme:"south",t:2},Kit:{g:4,name:"\u041A\u0438\u0442",prop:!1,thumb:"Kit.png",w:80.7,h:50.7,d:38,theme:"sea",t:2},Ohlyuv:{g:2,name:"\u041E\u0445\u043B\u044E\u0432",prop:!1,thumb:"Ohlyuv.png",w:76.49,h:53.07,d:38,theme:"forest",t:2},Kuche:{g:0,name:"\u041A\u0443\u0447\u0435",prop:!1,thumb:"Kuche.webp",w:80.79,h:56.4,d:38,theme:"farm",t:2},Kon:{g:0,name:"\u041A\u043E\u043D",prop:!1,thumb:"Kon.webp",w:83.39,h:63.06,d:38,theme:"farm",t:2},Magare:{g:0,name:"\u041C\u0430\u0433\u0430\u0440\u0435",prop:!1,thumb:"Magare.webp",w:78.89,h:63.26,d:38,theme:"farm",t:2},Krava:{g:0,name:"\u041A\u0440\u0430\u0432\u0430",prop:!1,thumb:"Krava.webp",w:83.89,h:59.06,d:38,theme:"farm",t:2},Ovtsa:{g:0,name:"\u041E\u0432\u0446\u0430",prop:!1,thumb:"Ovtsa.webp",w:78.99,h:56.06,d:38,theme:"farm",t:2},Koza:{g:0,name:"\u041A\u043E\u0437\u0430",prop:!1,thumb:"Koza.webp",w:74.99,h:63.06,d:38,theme:"farm",t:2},Prase:{g:0,name:"\u041F\u0440\u0430\u0441\u0435",prop:!1,thumb:"Prase.webp",w:90.45,h:58.06,d:38,theme:"farm",t:2},Alpaka:{g:0,name:"\u0410\u043B\u043F\u0430\u043A\u0430",prop:!1,thumb:"Alpaka.webp",w:69.99,h:63.25,d:38,theme:"farm",t:2},Hamster:{g:0,name:"\u0425\u0430\u043C\u0441\u0442\u0435\u0440",prop:!1,thumb:"Hamster.webp",w:61.99,h:50.13,d:38,theme:"farm",t:2},Mishka:{g:0,name:"\u041C\u0438\u0448\u043A\u0430",prop:!1,thumb:"Mishka.webp",w:78.09,h:46.83,d:38,theme:"farm",t:2},Zebra:{g:1,name:"\u0417\u0435\u0431\u0440\u0430",prop:!1,thumb:"Zebra.webp",w:81.89,h:62.06,d:38,theme:"savanna",t:2},Zhiraf:{g:1,name:"\u0416\u0438\u0440\u0430\u0444",prop:!1,thumb:"Zhiraf.webp",w:71.88,h:63.71,d:38,theme:"savanna",t:2},Nosorog:{g:1,name:"\u041D\u043E\u0441\u043E\u0440\u043E\u0433",prop:!1,thumb:"Nosorog.webp",w:87.88,h:53.06,d:38,theme:"savanna",t:2},Hipopotam:{g:1,name:"\u0425\u0438\u043F\u043E\u043F\u043E\u0442\u0430\u043C",prop:!1,thumb:"Hipopotam.webp",w:88.89,h:47.08,d:38,theme:"savanna",t:2},Kamila:{g:1,name:"\u041A\u0430\u043C\u0438\u043B\u0430",prop:!1,thumb:"Kamila.webp",w:80.89,h:59.16,d:38,theme:"desert",t:2},Gazela:{g:1,name:"\u0413\u0430\u0437\u0435\u043B\u0430",prop:!1,thumb:"Gazela.webp",w:75.89,h:63.06,d:38,theme:"savanna",t:2},Bizon:{g:1,name:"\u0411\u0438\u0437\u043E\u043D",prop:!1,thumb:"Bizon.webp",w:82.89,h:58.06,d:38,theme:"savanna",t:2},Tigar:{g:1,name:"\u0422\u0438\u0433\u044A\u0440",prop:!1,thumb:"Tigar.webp",w:83.84,h:50.91,d:38,theme:"tropic",t:2},Gepard:{g:1,name:"\u0413\u0435\u043F\u0430\u0440\u0434",prop:!1,thumb:"Gepard.webp",w:82.84,h:52.41,d:38,theme:"savanna",t:2},Lav:{g:1,name:"\u041B\u044A\u0432",prop:!1,thumb:"Lav.webp",w:49.94,h:63.4,d:38,theme:"savanna",t:2},Kapibara:{g:2,name:"\u041A\u0430\u043F\u0438\u0431\u0430\u0440\u0430",prop:!1,thumb:"Kapibara.webp",w:71.99,h:46.36,d:38,theme:"river",t:2},Valk:{g:2,name:"\u0412\u044A\u043B\u043A",prop:!1,thumb:"Valk.webp",w:85,h:63.26,d:38,theme:"forest",t:2},Elen:{g:2,name:"\u0415\u043B\u0435\u043D",prop:!1,thumb:"Elen.webp",w:73.99,h:63.06,d:38,theme:"forest",t:2},Los:{g:2,name:"\u041B\u043E\u0441",prop:!1,thumb:"Los.webp",w:83.89,h:63.07,d:38,theme:"forest",t:2},Ris:{g:2,name:"\u0420\u0438\u0441",prop:!1,thumb:"Ris.webp",w:73.99,h:63.26,d:38,theme:"forest",t:2},Yazovets:{g:2,name:"\u042F\u0437\u043E\u0432\u0435\u0446",prop:!1,thumb:"Yazovets.webp",w:81.99,h:39.41,d:38,theme:"forest",t:2},Skunks:{g:2,name:"\u0421\u043A\u0443\u043D\u043A\u0441",prop:!1,thumb:"Skunks.webp",w:86.55,h:58.47,d:38,theme:"forest",t:2},Bobar:{g:2,name:"\u0411\u043E\u0431\u044A\u0440",prop:!1,thumb:"Bobar.webp",w:87.99,h:45.36,d:38,theme:"river",t:2},ChervenaPanda:{g:2,name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u043F\u0430\u043D\u0434\u0430",prop:!1,thumb:"ChervenaPanda.webp",w:83.25,h:56.62,d:38,theme:"tropic",t:2},DivoPrase:{g:2,name:"\u0414\u0438\u0432\u043E \u043F\u0440\u0430\u0441\u0435",prop:!1,thumb:"DivoPrase.webp",w:85.75,h:57.06,d:38,theme:"forest",t:2},Panda:{g:2,name:"\u041F\u0430\u043D\u0434\u0430",prop:!1,thumb:"Panda.webp",w:41.85,h:58.7,d:38,theme:"tropic",t:2},Koala:{g:2,name:"\u041A\u043E\u0430\u043B\u0430",prop:!1,thumb:"Koala.webp",w:51.63,h:58,d:38,theme:"tropic",t:2},Maymuna:{g:2,name:"\u041C\u0430\u0439\u043C\u0443\u043D\u0430",prop:!1,thumb:"Maymuna.webp",w:61.5,h:55.9,d:38,theme:"tropic",t:2},Mechka:{g:2,name:"\u041A\u0430\u0444\u044F\u0432\u0430 \u043C\u0435\u0447\u043A\u0430",prop:!1,thumb:"Mechka.webp",w:41.55,h:58.7,d:38,theme:"forest",t:2},Lemur:{g:2,name:"\u041B\u0435\u043C\u0443\u0440",prop:!1,thumb:"Lemur.webp",w:58.77,h:62.3,d:38,theme:"tropic",t:2},Lenivets:{g:2,name:"\u041B\u0435\u043D\u0438\u0432\u0435\u0446",prop:!1,thumb:"Lenivets.webp",w:41.54,h:56.9,d:38,theme:"tropic",t:2},Enot:{g:2,name:"\u0415\u043D\u043E\u0442",prop:!1,thumb:"Enot.webp",w:58.77,h:62.3,d:38,theme:"forest",t:2},Vidra:{g:2,name:"\u0412\u0438\u0434\u0440\u0430",prop:!1,thumb:"Vidra.webp",w:58.77,h:53.91,d:38,theme:"river",t:2},Patitsa:{g:3,name:"\u041F\u0430\u0442\u0438\u0446\u0430",prop:!1,thumb:"Patitsa.webp",w:80.48,h:55,d:38,theme:"farm",t:2},Kokoshka:{g:3,name:"\u041A\u043E\u043A\u043E\u0448\u043A\u0430",prop:!1,thumb:"Kokoshka.webp",w:67.99,h:58.77,d:38,theme:"farm",t:2},Petel:{g:3,name:"\u041F\u0435\u0442\u0435\u043B",prop:!1,thumb:"Petel.webp",w:84.29,h:58.78,d:38,theme:"farm",t:2},Flamingo:{g:3,name:"\u0424\u043B\u0430\u043C\u0438\u043D\u0433\u043E",prop:!1,thumb:"Flamingo.webp",w:74.49,h:62,d:38,theme:"river",t:2},Tukan:{g:3,name:"\u0422\u0443\u043A\u0430\u043D",prop:!1,thumb:"Tukan.webp",w:81.9,h:58,d:38,theme:"tropic",t:2},Papagal:{g:3,name:"\u041F\u0430\u043F\u0430\u0433\u0430\u043B",prop:!1,thumb:"Papagal.webp",w:72.89,h:59.49,d:38,theme:"tropic",t:2},Tupik:{g:3,name:"\u0410\u0442\u043B\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0442\u0443\u043F\u0438\u043A",prop:!1,thumb:"Tupik.webp",w:67.59,h:58,d:38,theme:"sea",t:2},Chervenogrudka:{g:3,name:"\u0427\u0435\u0440\u0432\u0435\u043D\u043E\u0433\u0440\u044A\u0434\u043A\u0430",prop:!1,thumb:"Chervenogrudka.webp",w:79.99,h:53,d:38,theme:"birds",t:2},Kalvach:{g:3,name:"\u041A\u044A\u043B\u0432\u0430\u0447",prop:!1,thumb:"Kalvach.webp",w:76.99,h:59.49,d:38,theme:"birds",t:2},Lebed:{g:3,name:"\u041B\u0435\u0431\u0435\u0434",prop:!1,thumb:"Lebed.webp",w:84,h:61,d:38,theme:"river",t:2},Delfin:{g:4,name:"\u0414\u0435\u043B\u0444\u0438\u043D",prop:!1,thumb:"Delfin.webp",w:90.91,h:42.35,d:38,theme:"sea",t:2},Kosatka:{g:4,name:"\u041A\u043E\u0441\u0430\u0442\u043A\u0430",prop:!1,thumb:"Kosatka.webp",w:91.71,h:46.35,d:38,theme:"sea",t:2},Akula:{g:4,name:"\u0410\u043A\u0443\u043B\u0430",prop:!1,thumb:"Akula.webp",w:92.49,h:45.24,d:38,theme:"sea",t:2},RibaKloun:{g:4,name:"\u0420\u0438\u0431\u0430 \u043A\u043B\u043E\u0443\u043D",prop:!1,thumb:"RibaKloun.webp",w:87,h:52,d:38,theme:"sea",t:2},RibaBalon:{g:4,name:"\u0420\u0438\u0431\u0430 \u0431\u0430\u043B\u043E\u043D",prop:!1,thumb:"RibaBalon.webp",w:75,h:59.68,d:38,theme:"sea",t:2},Tyulen:{g:4,name:"\u0422\u044E\u043B\u0435\u043D",prop:!1,thumb:"Tyulen.webp",w:86.89,h:50,d:38,theme:"north",t:2},Morzh:{g:4,name:"\u041C\u043E\u0440\u0436",prop:!1,thumb:"Morzh.webp",w:86.89,h:50,d:38,theme:"north",t:2},ByalaMechka:{g:4,name:"\u0411\u044F\u043B\u0430 \u043C\u0435\u0447\u043A\u0430",prop:!1,thumb:"ByalaMechka.webp",w:81.99,h:50.16,d:38,theme:"north",t:2},Zhaba:{g:5,name:"\u0416\u0430\u0431\u0430",prop:!1,thumb:"Zhaba.webp",w:54.6,h:62.95,d:38,theme:"river",t:2},Krokodil:{g:5,name:"\u041A\u0440\u043E\u043A\u043E\u0434\u0438\u043B",prop:!1,thumb:"Krokodil.webp",w:96.28,h:38.24,d:38,theme:"river",t:2},Stego:{g:6,name:"\u0421\u0442\u0435\u0433\u043E\u0437\u0430\u0432\u044A\u0440",prop:!1,thumb:"Stego.webp",w:90.28,h:56.99,d:38,theme:"dino",t:2},Trikera:{g:6,name:"\u0422\u0440\u0438\u0446\u0435\u0440\u0430\u0442\u043E\u043F\u0441",prop:!1,thumb:"Trikera.webp",w:84.49,h:57.29,d:38,theme:"dino",t:2},MorskoPrase:{g:0,name:"\u041C\u043E\u0440\u0441\u043A\u043E \u0441\u0432\u0438\u043D\u0447\u0435",prop:!1,thumb:"MorskoPrase.webp",w:63.99,h:42.44,d:38,theme:"farm",t:2},Porche:{g:0,name:"\u0414\u043E\u043C\u0430\u0448\u0435\u043D \u043F\u043E\u0440",prop:!1,thumb:"Porche.webp",w:93.39,h:47.28,d:38,theme:"farm",t:2},Gaska:{g:0,name:"\u0413\u044A\u0441\u043A\u0430",prop:!1,thumb:"Gaska.webp",w:78.99,h:58.99,d:38,theme:"farm",t:2},Puyak:{g:0,name:"\u041F\u0443\u044F\u043A",prop:!1,thumb:"Puyak.webp",w:81.09,h:58.74,d:38,theme:"farm",t:2},Hiena:{g:1,name:"\u0425\u0438\u0435\u043D\u0430",prop:!1,thumb:"Hiena.webp",w:84.29,h:52.59,d:38,theme:"savanna",t:2},Okapi:{g:1,name:"\u041E\u043A\u0430\u043F\u0438",prop:!1,thumb:"Okapi.webp",w:77.79,h:63.2,d:38,theme:"tropic",t:2},Fenek:{g:1,name:"\u0424\u0435\u043D\u0435\u043A",prop:!1,thumb:"Fenek.webp",w:86.81,h:62.96,d:38,theme:"desert",t:2},Leopard:{g:1,name:"\u041B\u0435\u043E\u043F\u0430\u0440\u0434",prop:!1,thumb:"Leopard.webp",w:86.99,h:53,d:38,theme:"savanna",t:2},Armadilo:{g:1,name:"\u0411\u0440\u043E\u043D\u0435\u043D\u043E\u0441\u0435\u0446",prop:!1,thumb:"Armadilo.webp",w:91.24,h:42,d:38,theme:"desert",t:2},Tapir:{g:2,name:"\u0422\u0430\u043F\u0438\u0440",prop:!1,thumb:"Tapir.webp",w:77.69,h:49.72,d:38,theme:"tropic",t:2},Kartitsa:{g:2,name:"\u041A\u044A\u0440\u0442\u0438\u0446\u0430",prop:!1,thumb:"Kartitsa.webp",w:69.99,h:37,d:38,theme:"forest",t:2},Marmot:{g:2,name:"\u041C\u0430\u0440\u043C\u043E\u0442",prop:!1,thumb:"Marmot.webp",w:73.69,h:48.44,d:38,theme:"mountains",t:2},Gorila:{g:2,name:"\u0413\u043E\u0440\u0438\u043B\u0430",prop:!1,thumb:"Gorila.webp",w:52.68,h:57.8,d:38,theme:"tropic",t:2},Orel:{g:3,name:"\u041E\u0440\u0435\u043B",prop:!1,thumb:"Orel.webp",w:75.39,h:58,d:38,theme:"mountains",t:2},Zemerodno:{g:3,name:"\u0417\u0435\u043C\u0435\u0440\u043E\u0434\u043D\u043E \u0440\u0438\u0431\u0430\u0440\u0447\u0435",prop:!1,thumb:"Zemerodno.webp",w:81.99,h:57,d:38,theme:"birds",t:2},Pelikan:{g:3,name:"\u041F\u0435\u043B\u0438\u043A\u0430\u043D",prop:!1,thumb:"Pelikan.webp",w:82.89,h:59,d:38,theme:"sea",t:2},Shtarkel:{g:3,name:"\u0429\u044A\u0440\u043A\u0435\u043B",prop:!1,thumb:"Shtarkel.webp",w:80,h:61,d:38,theme:"farm",t:2},Kakadu:{g:3,name:"\u041A\u0430\u043A\u0430\u0434\u0443",prop:!1,thumb:"Kakadu.webp",w:76.39,h:62.34,d:38,theme:"tropic",t:2},SeverenElen:{g:4,name:"\u0421\u0435\u0432\u0435\u0440\u0435\u043D \u0435\u043B\u0435\u043D",prop:!1,thumb:"SeverenElen.webp",w:78.79,h:63.56,d:38,theme:"north",t:2},Narval:{g:4,name:"\u041D\u0430\u0440\u0432\u0430\u043B",prop:!1,thumb:"Narval.webp",w:90.82,h:46,d:38,theme:"north",t:2},Hirurg:{g:4,name:"\u0421\u0438\u043D \u0445\u0438\u0440\u0443\u0440\u0433",prop:!1,thumb:"Hirurg.webp",w:81,h:42,d:38,theme:"sea",t:2},Beluga:{g:4,name:"\u0411\u0435\u043B\u0443\u0433\u0430",prop:!1,thumb:"Beluga.webp",w:90.41,h:35.6,d:38,theme:"north",t:2},Hameleon:{g:5,name:"\u0425\u0430\u043C\u0435\u043B\u0435\u043E\u043D",prop:!1,thumb:"Hameleon.webp",w:84.99,h:56.35,d:38,theme:"tropic",t:2},Iguana:{g:5,name:"\u0418\u0433\u0443\u0430\u043D\u0430",prop:!1,thumb:"Iguana.webp",w:91.44,h:49.41,d:38,theme:"tropic",t:2},Salamandar:{g:5,name:"\u0414\u044A\u0436\u0434\u043E\u0432\u043D\u0438\u043A",prop:!1,thumb:"Salamandar.webp",w:90.44,h:30.8,d:38,theme:"river",t:2},Brahio:{g:6,name:"\u0411\u0440\u0430\u0445\u0438\u043E\u0437\u0430\u0432\u044A\u0440",prop:!1,thumb:"Brahio.webp",w:88.93,h:62,d:38,theme:"dino",t:2},Ankilo:{g:6,name:"\u0410\u043D\u043A\u0438\u043B\u043E\u0437\u0430\u0432\u044A\u0440",prop:!1,thumb:"Ankilo.webp",w:88.99,h:44.76,d:38,theme:"dino",t:2},Para:{g:6,name:"\u041F\u0430\u0440\u0430\u0437\u0430\u0443\u0440\u043E\u043B\u043E\u0444",prop:!1,thumb:"Para.webp",w:89.28,h:58,d:38,theme:"dino",t:2},Stable:{g:0,name:"\u041A\u043E\u043D\u044E\u0448\u043D\u044F",prop:!0,thumb:"Stable.webp",w:90,h:60.97,d:38,theme:"farm",t:2},Barn:{g:0,name:"\u041E\u0431\u043E\u0440",prop:!0,thumb:"Barn.webp",w:77.75,h:60.99,d:38,theme:"farm",t:2},Coop:{g:0,name:"\u041A\u043E\u043A\u043E\u0448\u0430\u0440\u043D\u0438\u043A",prop:!0,thumb:"Coop.webp",w:64,h:51,d:38,theme:"farm",t:2},Farm:{g:0,name:"\u0424\u0435\u0440\u043C\u0435\u0440\u0441\u043A\u0430 \u043A\u044A\u0449\u0430",prop:!0,thumb:"Farm.webp",w:82,h:59,d:38,theme:"farm",t:2},Tractor:{g:0,name:"\u0422\u0440\u0430\u043A\u0442\u043E\u0440",prop:!0,thumb:"Tractor.webp",w:84,h:60,d:38,theme:"farm",t:2},Hay:{g:0,name:"\u0411\u0430\u043B\u0438 \u0441\u0435\u043D\u043E",prop:!0,thumb:"Hay.webp",w:77,h:55,d:38,theme:"farm",t:2},Gate:{g:0,name:"\u0414\u044A\u0440\u0432\u0435\u043D\u0430 \u043E\u0433\u0440\u0430\u0434\u0430",prop:!0,thumb:"Gate.webp",w:88,h:41.88,d:38,theme:"farm",t:2},Apple:{g:0,name:"\u042F\u0431\u044A\u043B\u043A\u043E\u0432\u043E \u0434\u044A\u0440\u0432\u043E",prop:!0,thumb:"Apple.webp",w:55.99,h:61,d:38,theme:"farm",t:2},Well:{g:0,name:"\u041A\u0430\u043C\u0435\u043D\u0435\u043D \u043A\u043B\u0430\u0434\u0435\u043D\u0435\u0446",prop:!0,thumb:"Well.webp",w:64,h:56,d:38,theme:"farm",t:2},Hill:{g:0,name:"\u041A\u0430\u043C\u044A\u043D\u0438 \u043D\u0430 \u043F\u043E\u043B\u044F\u043D\u0430\u0442\u0430",prop:!0,thumb:"Hill.webp",w:87.98,h:32.8,d:38,theme:"farm",t:2},Ranger:{g:1,name:"\u0421\u0430\u0444\u0430\u0440\u0438 \u0445\u0438\u0436\u0430",prop:!0,thumb:"Ranger.webp",w:72,h:52,d:38,theme:"savanna",t:2},Acacia:{g:1,name:"\u0410\u043A\u0430\u0446\u0438\u044F",prop:!0,thumb:"Acacia.webp",w:83.98,h:58,d:38,theme:"savanna",t:2},Baobab:{g:1,name:"\u0411\u0430\u043E\u0431\u0430\u0431",prop:!0,thumb:"Baobab.webp",w:70.99,h:61,d:38,theme:"savanna",t:2},Kopje:{g:1,name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0438 \u0441\u043A\u0430\u043B\u0438",prop:!0,thumb:"Kopje.webp",w:87.98,h:46.8,d:38,theme:"savanna",t:2},Safari:{g:1,name:"\u0421\u0430\u0444\u0430\u0440\u0438 \u0434\u0436\u0438\u043F",prop:!0,thumb:"Safari.webp",w:84,h:59,d:38,theme:"savanna",t:2},Palm:{g:1,name:"\u041F\u0430\u043B\u043C\u0430 \u043F\u0440\u0438 \u043E\u0430\u0437\u0438\u0441\u0430",prop:!0,thumb:"Palm.webp",w:72.2,h:60.6,d:38,theme:"savanna",t:2},Oasis:{g:1,name:"\u0412\u043E\u0434\u043E\u043F\u043E\u0439",prop:!0,thumb:"Oasis.webp",w:87.95,h:24,d:38,theme:"savanna",t:2},Cabin:{g:2,name:"\u0413\u043E\u0440\u0441\u043A\u0430 \u0445\u0438\u0436\u0430",prop:!0,thumb:"Cabin.webp",w:74,h:60.96,d:38,theme:"forest",t:2},Pine:{g:2,name:"\u0411\u043E\u0440",prop:!0,thumb:"Pine.webp",w:47.94,h:61.7,d:38,theme:"forest",t:2},Oak:{g:2,name:"\u0415\u0441\u0435\u043D\u0435\u043D \u0434\u044A\u0431",prop:!0,thumb:"Oak.webp",w:66.99,h:61,d:38,theme:"forest",t:2},Mushroom:{g:2,name:"\u0413\u043E\u0440\u0441\u043A\u0438 \u0433\u044A\u0431\u0438",prop:!0,thumb:"Mushroom.webp",w:75.94,h:58,d:38,theme:"forest",t:2},Cascade:{g:2,name:"\u0412\u043E\u0434\u043E\u043F\u0430\u0434",prop:!0,thumb:"Cascade.webp",w:84.97,h:51.8,d:38,theme:"forest",t:2},Mountain:{g:2,name:"\u041F\u043B\u0430\u043D\u0438\u043D\u0441\u043A\u0438 \u0432\u0440\u044A\u0445",prop:!0,thumb:"Mountain.webp",w:84.97,h:61.79,d:38,theme:"forest",t:2},Bamboo:{g:2,name:"\u0411\u0430\u043C\u0431\u0443\u043A",prop:!0,thumb:"Bamboo.webp",w:69.97,h:59.09,d:38,theme:"tropic",t:2},Birdhut:{g:3,name:"\u041A\u044A\u0449\u0438\u0447\u043A\u0430 \u0437\u0430 \u043F\u0442\u0438\u0446\u0438",prop:!0,thumb:"Birdhut.webp",w:54,h:59,d:38,theme:"birds",t:2},Tower:{g:3,name:"\u041D\u0430\u0431\u043B\u044E\u0434\u0430\u0442\u0435\u043B\u043D\u0430 \u043A\u0443\u043B\u0430",prop:!0,thumb:"Tower.webp",w:64,h:60.97,d:38,theme:"birds",t:2},Nest:{g:3,name:"\u0413\u043D\u0435\u0437\u0434\u043E \u0441 \u044F\u0439\u0446\u0430",prop:!0,thumb:"Nest.webp",w:71.94,h:37,d:38,theme:"birds",t:2},Birch:{g:3,name:"\u0411\u0440\u0435\u0437\u0430",prop:!0,thumb:"Birch.webp",w:43,h:61.96,d:38,theme:"forest",t:2},Crags:{g:3,name:"\u0421\u043A\u0430\u043B\u043D\u0438 \u0437\u044A\u0431\u0435\u0440\u0438",prop:!0,thumb:"Crags.webp",w:81.97,h:55.79,d:38,theme:"mountains",t:2},Feeder:{g:3,name:"\u0425\u0440\u0430\u043D\u0438\u043B\u043A\u0430 \u0437\u0430 \u043F\u0442\u0438\u0446\u0438",prop:!0,thumb:"Feeder.webp",w:64,h:56,d:38,theme:"birds",t:2},Beacon:{g:4,name:"\u041C\u043E\u0440\u0441\u043A\u0438 \u0444\u0430\u0440",prop:!0,thumb:"Beacon.webp",w:56,h:62,d:38,theme:"sea",t:2},Coral:{g:4,name:"\u041A\u043E\u0440\u0430\u043B\u043E\u0432 \u0440\u0438\u0444",prop:!0,thumb:"Coral.webp",w:76,h:45.09,d:38,theme:"sea",t:2},Reef:{g:4,name:"\u041F\u043E\u0434\u0432\u043E\u0434\u043D\u0438 \u0441\u043A\u0430\u043B\u0438",prop:!0,thumb:"Reef.webp",w:87.98,h:39.8,d:38,theme:"sea",t:2},Iceberg:{g:4,name:"\u0410\u0439\u0441\u0431\u0435\u0440\u0433",prop:!0,thumb:"Iceberg.webp",w:80.97,h:50.8,d:38,theme:"north",t:2},Igloo:{g:4,name:"\u0418\u0433\u043B\u0443",prop:!0,thumb:"Igloo.webp",w:68,h:43,d:38,theme:"north",t:2},Snowfir:{g:4,name:"\u0417\u0430\u0441\u043D\u0435\u0436\u0435\u043D\u0430 \u0435\u043B\u0430",prop:!0,thumb:"Snowfir.webp",w:55.94,h:61.7,d:38,theme:"mountains",t:2},Kelp:{g:4,name:"\u0412\u043E\u0434\u043E\u0440\u0430\u0441\u043B\u0438",prop:!0,thumb:"Kelp.webp",w:76,h:55.09,d:38,theme:"sea",t:2},Bridge:{g:5,name:"\u0414\u044A\u0440\u0432\u0435\u043D \u043C\u043E\u0441\u0442",prop:!0,thumb:"Bridge.webp",w:86,h:47.81,d:38,theme:"river",t:2},Willow:{g:5,name:"\u0412\u044A\u0440\u0431\u0430",prop:!0,thumb:"Willow.webp",w:65,h:60,d:38,theme:"birds",t:2},Bank:{g:5,name:"\u041A\u0440\u0430\u0439\u0440\u0435\u0447\u043D\u0438 \u0441\u043A\u0430\u043B\u0438",prop:!0,thumb:"Bank.webp",w:86.98,h:28.8,d:38,theme:"mountains",t:2},Reeds:{g:5,name:"\u041F\u0430\u043F\u0443\u0440",prop:!0,thumb:"Reeds.webp",w:69.97,h:55.09,d:38,theme:"river",t:2},Lily:{g:5,name:"\u0415\u0437\u0435\u0440\u043E \u0441 \u0432\u043E\u0434\u043D\u0438 \u043B\u0438\u043B\u0438\u0438",prop:!0,thumb:"Lily.webp",w:87.95,h:21,d:38,theme:"river",t:2},Temple:{g:5,name:"\u0425\u0440\u0430\u043C \u0432 \u0434\u0436\u0443\u043D\u0433\u043B\u0430\u0442\u0430",prop:!0,thumb:"Temple.webp",w:80,h:59,d:38,theme:"tropic",t:2},Jungle:{g:5,name:"\u0422\u0440\u043E\u043F\u0438\u0447\u0435\u0441\u043A\u043E \u0434\u044A\u0440\u0432\u043E",prop:!0,thumb:"Jungle.webp",w:72.2,h:62,d:38,theme:"tropic",t:2},Volcano:{g:6,name:"\u0412\u0443\u043B\u043A\u0430\u043D",prop:!0,thumb:"Volcano.webp",w:87.99,h:51.8,d:38,theme:"dino",t:2},Camp:{g:6,name:"\u041F\u0430\u043B\u0430\u0442\u043A\u0430 \u043D\u0430 \u043F\u0430\u043B\u0435\u043E\u043D\u0442\u043E\u043B\u043E\u0433",prop:!0,thumb:"Camp.webp",w:79.6,h:61,d:38,theme:"dino",t:2},Granite:{g:6,name:"\u0421\u043A\u0430\u043B\u043D\u0430 \u0441\u0442\u0435\u043D\u0430",prop:!0,thumb:"Granite.webp",w:87.99,h:49.8,d:38,theme:"dino",t:2},Cycad:{g:6,name:"\u0426\u0438\u043A\u0430\u0441",prop:!0,thumb:"Cycad.webp",w:69.99,h:60.59,d:38,theme:"dino",t:2},Araucaria:{g:6,name:"\u0410\u0440\u0430\u0443\u043A\u0430\u0440\u0438\u044F",prop:!0,thumb:"Araucaria.webp",w:39.96,h:61.7,d:38,theme:"dino",t:2},DinoNest:{g:6,name:"\u0413\u043D\u0435\u0437\u0434\u043E \u043D\u0430 \u0434\u0438\u043D\u043E\u0437\u0430\u0432\u044A\u0440",prop:!0,thumb:"DinoNest.webp",w:71.94,h:40.99,d:38,theme:"dino",t:2},WildFox:{g:2,name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u043B\u0438\u0441\u0438\u0446\u0430",prop:!1,thumb:"WildFox.webp",w:56.65,h:63.56,d:30,t:2,theme:"forest",wild:!0},WildLynx:{g:2,name:"\u0415\u0432\u0440\u0430\u0437\u0438\u0439\u0441\u043A\u0438 \u0440\u0438\u0441",prop:!1,thumb:"WildLynx.webp",w:57.3,h:61.69,d:30,t:2,theme:"forest",wild:!0},WildHare:{g:2,name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0438 \u0437\u0430\u0435\u043A",prop:!1,thumb:"WildHare.webp",w:63.74,h:62.46,d:30,t:2,theme:"forest",wild:!0},WildSquirrel:{g:2,name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u043A\u0430\u0442\u0435\u0440\u0438\u0446\u0430",prop:!1,thumb:"WildSquirrel.webp",w:60.1,h:61.86,d:30,t:2,theme:"forest",wild:!0},WildTiger:{g:1,name:"\u0411\u0435\u043D\u0433\u0430\u043B\u0441\u043A\u0438 \u0442\u0438\u0433\u044A\u0440",prop:!1,thumb:"WildTiger.webp",w:86.48,h:42.84,d:30,t:2,theme:"tropic",wild:!0},WildWolf:{g:2,name:"\u0421\u0438\u0432 \u0432\u044A\u043B\u043A",prop:!1,thumb:"WildWolf.webp",w:86.07,h:44.87,d:30,t:2,theme:"forest",wild:!0},WildBear:{g:4,name:"\u041F\u043E\u043B\u044F\u0440\u043D\u0430 \u043C\u0435\u0447\u043A\u0430",prop:!1,thumb:"WildBear.webp",w:85.66,h:43.38,d:30,t:2,theme:"north",wild:!0},WildIrbis:{g:2,name:"\u0421\u043D\u0435\u0436\u0435\u043D \u043B\u0435\u043E\u043F\u0430\u0440\u0434",prop:!1,thumb:"WildIrbis.webp",w:85.88,h:43.16,d:30,t:2,theme:"mountains",wild:!0},WildEagle:{g:3,name:"\u0421\u043A\u0430\u043B\u0435\u043D \u043E\u0440\u0435\u043B",prop:!1,thumb:"WildEagle.webp",w:48.69,h:64.87,d:30,t:2,theme:"mountains",wild:!0},WildOwl:{g:3,name:"\u0415\u0432\u0440\u0430\u0437\u0438\u0439\u0441\u043A\u0438 \u0431\u0443\u0445\u0430\u043B",prop:!1,thumb:"WildOwl.webp",w:39.08,h:61.85,d:30,t:2,theme:"birds",wild:!0},GuardLion:{g:7,name:"\u041B\u044A\u0432\u044A\u0442 \u043A\u0440\u0430\u043B",prop:!1,thumb:"GuardLion.webp",w:48.56,h:62.07,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardBoar:{g:7,name:"\u0413\u043B\u0438\u0433\u0430\u043D \u0442\u0430\u0440\u0430\u043D",prop:!1,thumb:"GuardBoar.webp",w:81.88,h:61.63,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardDragon:{g:7,name:"\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u0435\u043D \u0434\u0440\u0430\u043A\u043E\u043D",prop:!1,thumb:"GuardDragon.webp",w:63.97,h:60.89,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardWolf:{g:7,name:"\u041B\u0443\u043D\u0435\u043D \u0432\u044A\u043B\u043A",prop:!1,thumb:"GuardWolf.webp",w:65.58,h:61.99,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardFalcon:{g:7,name:"\u0417\u043B\u0430\u0442\u0435\u043D \u0441\u043E\u043A\u043E\u043B",prop:!1,thumb:"GuardFalcon.webp",w:53.22,h:61.82,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardRhino:{g:7,name:"\u0416\u0435\u043B\u0435\u0437\u0435\u043D \u043D\u043E\u0441\u043E\u0440\u043E\u0433",prop:!1,thumb:"GuardRhino.webp",w:84.5,h:59.23,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardBear:{g:7,name:"\u041B\u0435\u0434\u0435\u043D\u0430 \u043C\u0435\u0447\u043A\u0430",prop:!1,thumb:"GuardBear.webp",w:77.48,h:61.75,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardFox:{g:7,name:"\u041B\u0438\u0441\u0438\u0446\u0430 \u043C\u0430\u0433\u044C\u043E\u0441\u043D\u0438\u0446\u0430",prop:!1,thumb:"GuardFox.webp",w:58.02,h:62.32,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardTurtle:{g:7,name:"\u041A\u0440\u0438\u0441\u0442\u0430\u043B\u043D\u0430 \u043A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430",prop:!1,thumb:"GuardTurtle.webp",w:69.97,h:62.06,d:30,t:2,theme:"guild",wild:!0,guild:!0},GuardTiger:{g:7,name:"\u0422\u0438\u0433\u044A\u0440 \u0441\u0430\u043C\u0443\u0440\u0430\u0439",prop:!1,thumb:"GuardTiger.webp",w:53.65,h:62.28,d:30,t:2,theme:"guild",wild:!0,guild:!0},WildVRibka:{name:"\u0417\u043B\u0430\u0442\u043D\u0430 \u0440\u0438\u0431\u043A\u0430",g:4,theme:"sea",prop:!1,thumb:"WildVRibka.webp",w:73.91,h:61.05,t:2,d:30,wild:!0,guild:!1,alias:"\u0420\u0438\u0431\u043A\u0430"},GuardVRibka:{name:"\u0420\u0438\u0431\u043A\u0430 \u043D\u0430 \u0436\u0435\u043B\u0430\u043D\u0438\u044F\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVRibka.webp",w:65.38,h:61.35,t:2,d:30,wild:!0,guild:!0,alias:"\u0420\u0438\u0431\u043A\u0430"},WildVKote:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0430 \u0434\u0438\u0432\u0430 \u043A\u043E\u0442\u043A\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVKote.webp",w:49.97,h:61.23,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u0442\u0435"},GuardVKote:{name:"\u041A\u043E\u0442\u043A\u0430 \u043D\u0430 \u0441\u0435\u043D\u043A\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVKote.webp",w:57.6,h:61.43,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u0442\u0435"},WildVSlonche:{name:"\u0418\u043D\u0434\u0438\u0439\u0441\u043A\u0438 \u0441\u043B\u043E\u043D",g:1,theme:"savanna",prop:!1,thumb:"WildVSlonche.webp",w:75.81,h:61.06,t:2,d:30,wild:!0,guild:!1,alias:"\u0421\u043B\u043E\u043D\u0447\u0435"},GuardVSlonche:{name:"\u0421\u043B\u043E\u043D \u0431\u0430\u0441\u0442\u0438\u043E\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVSlonche.webp",w:72.83,h:61.02,t:2,d:30,wild:!0,guild:!0,alias:"\u0421\u043B\u043E\u043D\u0447\u0435"},WildVKostenurka:{name:"\u0428\u0438\u043F\u043E\u0431\u0435\u0434\u0440\u0435\u043D\u0430 \u043A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430",g:5,theme:"river",prop:!1,thumb:"WildVKostenurka.webp",w:87.36,h:51.1,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430"},GuardVKostenurka:{name:"\u041A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430 \u043D\u0430 \u0440\u0443\u043D\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVKostenurka.webp",w:70.02,h:60.09,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u0441\u0442\u0435\u043D\u0443\u0440\u043A\u0430"},WildVPingvin:{name:"\u0418\u043C\u043F\u0435\u0440\u0430\u0442\u043E\u0440\u0441\u043A\u0438 \u043F\u0438\u043D\u0433\u0432\u0438\u043D",g:3,theme:"south",prop:!1,thumb:"WildVPingvin.webp",w:30,h:61.47,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0438\u043D\u0433\u0432\u0438\u043D"},GuardVPingvin:{name:"\u041F\u043E\u043B\u044F\u0440\u0435\u043D \u0430\u0434\u043C\u0438\u0440\u0430\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVPingvin.webp",w:46.13,h:61.58,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0438\u043D\u0433\u0432\u0438\u043D"},WildVKit:{name:"\u0421\u0438\u043D \u043A\u0438\u0442",g:4,theme:"sea",prop:!1,thumb:"WildVKit.webp",w:87.16,h:25.28,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0438\u0442"},GuardVKit:{name:"\u041A\u0438\u0442 \u043D\u0430 \u043F\u0440\u0438\u043B\u0438\u0432\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVKit.webp",w:87.41,h:57.97,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0438\u0442"},WildVOhlyuv:{name:"\u041B\u043E\u0437\u043E\u0432 \u043E\u0445\u043B\u044E\u0432",g:2,theme:"forest",prop:!1,thumb:"WildVOhlyuv.webp",w:87.13,h:55.03,t:2,d:30,wild:!0,guild:!1,alias:"\u041E\u0445\u043B\u044E\u0432"},GuardVOhlyuv:{name:"\u041E\u0445\u043B\u044E\u0432 \u0441 \u043A\u0443\u043B\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVOhlyuv.webp",w:62.97,h:61.43,t:2,d:30,wild:!0,guild:!0,alias:"\u041E\u0445\u043B\u044E\u0432"},WildVKuche:{name:"\u0414\u0438\u043D\u0433\u043E",g:0,theme:"farm",prop:!1,thumb:"WildVKuche.webp",w:66.05,h:61.45,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0443\u0447\u0435"},GuardVKuche:{name:"\u041A\u0440\u0430\u043B\u0441\u043A\u0438 \u0441\u043B\u0435\u0434\u043E\u0442\u044A\u0440\u0441\u0430\u0447",g:7,theme:"guild",prop:!1,thumb:"GuardVKuche.webp",w:62.1,h:61.35,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0443\u0447\u0435"},WildVKon:{name:"\u041F\u0440\u0436\u0435\u0432\u0430\u043B\u0441\u043A\u0438 \u043A\u043E\u043D",g:0,theme:"farm",prop:!1,thumb:"WildVKon.webp",w:74.48,h:60.92,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u043D"},GuardVKon:{name:"\u041E\u0433\u043D\u0435\u043D \u0436\u0440\u0435\u0431\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVKon.webp",w:64.8,h:60.96,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u043D"},WildVMagare:{name:"\u0410\u0444\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u043E \u0434\u0438\u0432\u043E \u043C\u0430\u0433\u0430\u0440\u0435",g:0,theme:"farm",prop:!1,thumb:"WildVMagare.webp",w:67.01,h:60.9,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u0430\u0433\u0430\u0440\u0435"},GuardVMagare:{name:"\u041F\u043B\u0430\u043D\u0438\u043D\u0441\u043A\u0438 \u043A\u0443\u0440\u0438\u0435\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVMagare.webp",w:64.58,h:61,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u0430\u0433\u0430\u0440\u0435"},WildVKrava:{name:"\u0428\u043E\u0442\u043B\u0430\u043D\u0434\u0441\u043A\u043E \u0433\u043E\u0432\u0435\u0434\u043E",g:0,theme:"farm",prop:!1,thumb:"WildVKrava.webp",w:69.11,h:55.23,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0440\u0430\u0432\u0430"},GuardVKrava:{name:"\u041C\u0435\u0434\u0435\u043D \u0431\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVKrava.webp",w:60.89,h:58.9,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0440\u0430\u0432\u0430"},WildVOvtsa:{name:"\u041C\u0435\u0440\u0438\u043D\u043E\u0441\u043E\u0432\u0430 \u043E\u0432\u0446\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVOvtsa.webp",w:68.37,h:60.9,t:2,d:30,wild:!0,guild:!1,alias:"\u041E\u0432\u0446\u0430"},GuardVOvtsa:{name:"\u041F\u0430\u0441\u0442\u0438\u0440 \u043D\u0430 \u043E\u0431\u043B\u0430\u0446\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVOvtsa.webp",w:60.2,h:61.21,t:2,d:30,wild:!0,guild:!0,alias:"\u041E\u0432\u0446\u0430"},WildVKoza:{name:"\u0410\u043B\u043F\u0438\u0439\u0441\u043A\u0430 \u043A\u043E\u0437\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVKoza.webp",w:64.83,h:61.52,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u0437\u0430"},GuardVKoza:{name:"\u041A\u043E\u0437\u0430 \u043D\u0430 \u0432\u044A\u0440\u0445\u043E\u0432\u0435\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVKoza.webp",w:55.78,h:61.52,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u0437\u0430"},WildVPrase:{name:"\u0413\u043E\u043B\u044F\u043C\u0430 \u0431\u044F\u043B\u0430 \u0441\u0432\u0438\u043D\u044F",g:0,theme:"farm",prop:!1,thumb:"WildVPrase.webp",w:87.49,h:51.8,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0440\u0430\u0441\u0435"},GuardVPrase:{name:"\u041F\u0440\u0430\u0441\u0435\u043D\u0446\u0435 \u043E\u0440\u044A\u0436\u0435\u043D\u043E\u0441\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVPrase.webp",w:66.86,h:61.14,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0440\u0430\u0441\u0435"},WildVAlpaka:{name:"\u0410\u043B\u043F\u0430\u043A\u0430 \u0443\u0430\u043A\u0430\u044F",g:0,theme:"farm",prop:!1,thumb:"WildVAlpaka.webp",w:62.27,h:61.19,t:2,d:30,wild:!0,guild:!1,alias:"\u0410\u043B\u043F\u0430\u043A\u0430"},GuardVAlpaka:{name:"\u0410\u043B\u043F\u0430\u043A\u0430 \u0430\u043B\u0445\u0438\u043C\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVAlpaka.webp",w:53.11,h:61.39,t:2,d:30,wild:!0,guild:!0,alias:"\u0410\u043B\u043F\u0430\u043A\u0430"},WildVHamster:{name:"\u0417\u043B\u0430\u0442\u0438\u0441\u0442 \u0445\u0430\u043C\u0441\u0442\u0435\u0440",g:0,theme:"farm",prop:!1,thumb:"WildVHamster.webp",w:84.71,h:60.61,t:2,d:30,wild:!0,guild:!1,alias:"\u0425\u0430\u043C\u0441\u0442\u0435\u0440"},GuardVHamster:{name:"\u0425\u0430\u043C\u0441\u0442\u0435\u0440 \u043A\u043E\u0432\u0430\u0447",g:7,theme:"guild",prop:!1,thumb:"GuardVHamster.webp",w:67.78,h:61.29,t:2,d:30,wild:!0,guild:!0,alias:"\u0425\u0430\u043C\u0441\u0442\u0435\u0440"},WildVMishka:{name:"\u041F\u043E\u043B\u0441\u043A\u0430 \u043C\u0438\u0448\u043A\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVMishka.webp",w:86.52,h:57.87,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u0438\u0448\u043A\u0430"},GuardVMishka:{name:"\u041C\u0438\u0448\u043A\u0430 \u0440\u0430\u0437\u0443\u0437\u043D\u0430\u0432\u0430\u0447",g:7,theme:"guild",prop:!1,thumb:"GuardVMishka.webp",w:69.14,h:61.2,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u0438\u0448\u043A\u0430"},WildVZebra:{name:"\u0420\u0430\u0432\u043D\u0438\u043D\u043D\u0430 \u0437\u0435\u0431\u0440\u0430",g:1,theme:"savanna",prop:!1,thumb:"WildVZebra.webp",w:75.08,h:60.36,t:2,d:30,wild:!0,guild:!1,alias:"\u0417\u0435\u0431\u0440\u0430"},GuardVZebra:{name:"\u0417\u0435\u0431\u0440\u0430 \u043D\u0430 \u043C\u044A\u043B\u043D\u0438\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVZebra.webp",w:60.77,h:61.31,t:2,d:30,wild:!0,guild:!0,alias:"\u0417\u0435\u0431\u0440\u0430"},WildVZhiraf:{name:"\u041C\u0430\u0441\u0430\u0439\u0441\u043A\u0438 \u0436\u0438\u0440\u0430\u0444",g:1,theme:"savanna",prop:!1,thumb:"WildVZhiraf.webp",w:45.21,h:60.05,t:2,d:30,wild:!0,guild:!1,alias:"\u0416\u0438\u0440\u0430\u0444"},GuardVZhiraf:{name:"\u0421\u0442\u0440\u0430\u0436 \u043D\u0430 \u0445\u043E\u0440\u0438\u0437\u043E\u043D\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVZhiraf.webp",w:51.34,h:61.32,t:2,d:30,wild:!0,guild:!0,alias:"\u0416\u0438\u0440\u0430\u0444"},WildVNosorog:{name:"\u0411\u044F\u043B \u043D\u043E\u0441\u043E\u0440\u043E\u0433",g:1,theme:"savanna",prop:!1,thumb:"WildVNosorog.webp",w:86.74,h:49.11,t:2,d:30,wild:!0,guild:!1,alias:"\u041D\u043E\u0441\u043E\u0440\u043E\u0433"},GuardVNosorog:{name:"\u041D\u043E\u0441\u043E\u0440\u043E\u0433 \u0442\u0438\u0442\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVNosorog.webp",w:80.44,h:60.61,t:2,d:30,wild:!0,guild:!0,alias:"\u041D\u043E\u0441\u043E\u0440\u043E\u0433"},WildVHipopotam:{name:"\u041D\u0438\u043B\u0441\u043A\u0438 \u0445\u0438\u043F\u043E\u043F\u043E\u0442\u0430\u043C",g:1,theme:"savanna",prop:!1,thumb:"WildVHipopotam.webp",w:87.31,h:49.12,t:2,d:30,wild:!0,guild:!1,alias:"\u0425\u0438\u043F\u043E\u043F\u043E\u0442\u0430\u043C"},GuardVHipopotam:{name:"\u0420\u0435\u0447\u0435\u043D \u0432\u0435\u043B\u0438\u043A\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVHipopotam.webp",w:78.47,h:59.99,t:2,d:30,wild:!0,guild:!0,alias:"\u0425\u0438\u043F\u043E\u043F\u043E\u0442\u0430\u043C"},WildVKamila:{name:"\u0415\u0434\u043D\u043E\u0433\u044A\u0440\u0431\u0430 \u043A\u0430\u043C\u0438\u043B\u0430",g:1,theme:"desert",prop:!1,thumb:"WildVKamila.webp",w:74.72,h:60.7,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0430\u043C\u0438\u043B\u0430"},GuardVKamila:{name:"\u041A\u0430\u043C\u0438\u043B\u0430 \u043D\u0430 \u043E\u0430\u0437\u0438\u0441\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVKamila.webp",w:68.83,h:60.77,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0430\u043C\u0438\u043B\u0430"},WildVGazela:{name:"\u0413\u0430\u0437\u0435\u043B\u0430 \u043D\u0430 \u0422\u043E\u043C\u0441\u044A\u043D",g:1,theme:"savanna",prop:!1,thumb:"WildVGazela.webp",w:59.12,h:61.37,t:2,d:30,wild:!0,guild:!1,alias:"\u0413\u0430\u0437\u0435\u043B\u0430"},GuardVGazela:{name:"\u0413\u0430\u0437\u0435\u043B\u0430 \u043D\u0430 \u0432\u044F\u0442\u044A\u0440\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVGazela.webp",w:58.26,h:59.72,t:2,d:30,wild:!0,guild:!0,alias:"\u0413\u0430\u0437\u0435\u043B\u0430"},WildVBizon:{name:"\u0410\u043C\u0435\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u0438 \u0431\u0438\u0437\u043E\u043D",g:1,theme:"savanna",prop:!1,thumb:"WildVBizon.webp",w:85.44,h:60.85,t:2,d:30,wild:!0,guild:!1,alias:"\u0411\u0438\u0437\u043E\u043D"},GuardVBizon:{name:"\u0411\u0438\u0437\u043E\u043D \u0433\u0440\u044A\u043C\u043E\u0432\u0435\u0440\u0436\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVBizon.webp",w:71.67,h:61.28,t:2,d:30,wild:!0,guild:!0,alias:"\u0411\u0438\u0437\u043E\u043D"},WildVGepard:{name:"\u0410\u0444\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u0438 \u0433\u0435\u043F\u0430\u0440\u0434",g:1,theme:"savanna",prop:!1,thumb:"WildVGepard.webp",w:87.37,h:46.07,t:2,d:30,wild:!0,guild:!1,alias:"\u0413\u0435\u043F\u0430\u0440\u0434"},GuardVGepard:{name:"\u0421\u0432\u0435\u0442\u043A\u0430\u0432\u0438\u0447\u0435\u043D \u0433\u0435\u043F\u0430\u0440\u0434",g:7,theme:"guild",prop:!1,thumb:"GuardVGepard.webp",w:87.52,h:59.02,t:2,d:30,wild:!0,guild:!0,alias:"\u0413\u0435\u043F\u0430\u0440\u0434"},WildVLav:{name:"\u0410\u0444\u0440\u0438\u043A\u0430\u043D\u0441\u043A\u0438 \u043B\u044A\u0432",g:1,theme:"savanna",prop:!1,thumb:"WildVLav.webp",w:61.12,h:61.22,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u044A\u0432"},GuardVLav:{name:"\u041B\u044A\u0432 \u043D\u0430 \u0437\u043E\u0440\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVLav.webp",w:58.47,h:61.34,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u044A\u0432"},WildVKapibara:{name:"\u0413\u043E\u043B\u044F\u043C\u0430 \u043A\u0430\u043F\u0438\u0431\u0430\u0440\u0430",g:2,theme:"river",prop:!1,thumb:"WildVKapibara.webp",w:84.65,h:59.74,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0430\u043F\u0438\u0431\u0430\u0440\u0430"},GuardVKapibara:{name:"\u041A\u0430\u043F\u0438\u0431\u0430\u0440\u0430 \u043B\u0435\u0447\u0438\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVKapibara.webp",w:69.78,h:60.03,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0430\u043F\u0438\u0431\u0430\u0440\u0430"},WildVElen:{name:"\u0411\u043B\u0430\u0433\u043E\u0440\u043E\u0434\u0435\u043D \u0435\u043B\u0435\u043D",g:2,theme:"forest",prop:!1,thumb:"WildVElen.webp",w:54.58,h:56.53,t:2,d:30,wild:!0,guild:!1,alias:"\u0415\u043B\u0435\u043D"},GuardVElen:{name:"\u0415\u043B\u0435\u043D \u043D\u0430 \u0437\u0432\u0435\u0437\u0434\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVElen.webp",w:45.84,h:59.08,t:2,d:30,wild:!0,guild:!0,alias:"\u0415\u043B\u0435\u043D"},WildVLos:{name:"\u0415\u0432\u0440\u0430\u0437\u0438\u0439\u0441\u043A\u0438 \u043B\u043E\u0441",g:2,theme:"forest",prop:!1,thumb:"WildVLos.webp",w:61.76,h:60.17,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u043E\u0441"},GuardVLos:{name:"\u041B\u043E\u0441 \u043D\u0430 \u0441\u0435\u0432\u0435\u0440\u043D\u0438\u044F \u0432\u044F\u0442\u044A\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVLos.webp",w:61.02,h:60.61,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u043E\u0441"},WildVYazovets:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0438 \u044F\u0437\u043E\u0432\u0435\u0446",g:2,theme:"forest",prop:!1,thumb:"WildVYazovets.webp",w:87.27,h:47.43,t:2,d:30,wild:!0,guild:!1,alias:"\u042F\u0437\u043E\u0432\u0435\u0446"},GuardVYazovets:{name:"\u042F\u0437\u043E\u0432\u0435\u0446 \u043C\u0438\u043D\u044C\u043E\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVYazovets.webp",w:83.31,h:60.97,t:2,d:30,wild:!0,guild:!0,alias:"\u042F\u0437\u043E\u0432\u0435\u0446"},WildVSkunks:{name:"\u0418\u0432\u0438\u0447\u0435\u0441\u0442 \u0441\u043A\u0443\u043D\u043A\u0441",g:2,theme:"forest",prop:!1,thumb:"WildVSkunks.webp",w:69.97,h:60.41,t:2,d:30,wild:!0,guild:!1,alias:"\u0421\u043A\u0443\u043D\u043A\u0441"},GuardVSkunks:{name:"\u0421\u043A\u0443\u043D\u043A\u0441 \u043D\u0430 \u043C\u044A\u0433\u043B\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVSkunks.webp",w:63.46,h:61.04,t:2,d:30,wild:!0,guild:!0,alias:"\u0421\u043A\u0443\u043D\u043A\u0441"},WildVBobar:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0438 \u0431\u043E\u0431\u044A\u0440",g:2,theme:"river",prop:!1,thumb:"WildVBobar.webp",w:86.57,h:45.62,t:2,d:30,wild:!0,guild:!1,alias:"\u0411\u043E\u0431\u044A\u0440"},GuardVBobar:{name:"\u0411\u043E\u0431\u044A\u0440 \u0441\u0442\u0440\u043E\u0438\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVBobar.webp",w:75.35,h:61.12,t:2,d:30,wild:!0,guild:!0,alias:"\u0411\u043E\u0431\u044A\u0440"},WildVChervenaPanda:{name:"\u0425\u0438\u043C\u0430\u043B\u0430\u0439\u0441\u043A\u0430 \u0447\u0435\u0440\u0432\u0435\u043D\u0430 \u043F\u0430\u043D\u0434\u0430",g:2,theme:"tropic",prop:!1,thumb:"WildVChervenaPanda.webp",w:86.89,h:45.8,t:2,d:30,wild:!0,guild:!1,alias:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u043F\u0430\u043D\u0434\u0430"},GuardVChervenaPanda:{name:"\u0410\u043B\u0435\u043D \u043F\u0430\u0437\u0438\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVChervenaPanda.webp",w:87.03,h:59.2,t:2,d:30,wild:!0,guild:!0,alias:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u043F\u0430\u043D\u0434\u0430"},WildVDivoPrase:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0438 \u0433\u043B\u0438\u0433\u0430\u043D",g:2,theme:"forest",prop:!1,thumb:"WildVDivoPrase.webp",w:87.09,h:57.92,t:2,d:30,wild:!0,guild:!1,alias:"\u0414\u0438\u0432\u043E \u043F\u0440\u0430\u0441\u0435"},GuardVDivoPrase:{name:"\u0413\u043B\u0438\u0433\u0430\u043D \u043D\u0430 \u0431\u0443\u0440\u044F\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVDivoPrase.webp",w:83.11,h:60.52,t:2,d:30,wild:!0,guild:!0,alias:"\u0414\u0438\u0432\u043E \u043F\u0440\u0430\u0441\u0435"},WildVPanda:{name:"\u0413\u043E\u043B\u044F\u043C\u0430 \u043F\u0430\u043D\u0434\u0430",g:2,theme:"tropic",prop:!1,thumb:"WildVPanda.webp",w:60.71,h:61.26,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0430\u043D\u0434\u0430"},GuardVPanda:{name:"\u041F\u0430\u043D\u0434\u0430 \u043C\u043E\u043D\u0430\u0445",g:7,theme:"guild",prop:!1,thumb:"GuardVPanda.webp",w:57.38,h:61.41,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0430\u043D\u0434\u0430"},WildVKoala:{name:"\u0410\u0432\u0441\u0442\u0440\u0430\u043B\u0438\u0439\u0441\u043A\u0430 \u043A\u043E\u0430\u043B\u0430",g:2,theme:"tropic",prop:!1,thumb:"WildVKoala.webp",w:59.44,h:61.04,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u0430\u043B\u0430"},GuardVKoala:{name:"\u041A\u043E\u0430\u043B\u0430 \u0441\u044A\u043D\u043E\u0432\u0438\u0434\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVKoala.webp",w:52.55,h:61.49,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u0430\u043B\u0430"},WildVMaymuna:{name:"\u041C\u0430\u043A\u0430\u043A \u0440\u0435\u0437\u0443\u0441",g:2,theme:"tropic",prop:!1,thumb:"WildVMaymuna.webp",w:71.03,h:60.83,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u0430\u0439\u043C\u0443\u043D\u0430"},GuardVMaymuna:{name:"\u041C\u0430\u0439\u043C\u0443\u043D\u0430 \u0430\u043A\u0440\u043E\u0431\u0430\u0442",g:7,theme:"guild",prop:!1,thumb:"GuardVMaymuna.webp",w:57.89,h:60.87,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u0430\u0439\u043C\u0443\u043D\u0430"},WildVMechka:{name:"\u0415\u0432\u0440\u0430\u0437\u0438\u0439\u0441\u043A\u0430 \u043A\u0430\u0444\u044F\u0432\u0430 \u043C\u0435\u0447\u043A\u0430",g:2,theme:"forest",prop:!1,thumb:"WildVMechka.webp",w:85.34,h:60.54,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0430\u0444\u044F\u0432\u0430 \u043C\u0435\u0447\u043A\u0430"},GuardVMechka:{name:"\u0413\u043E\u0440\u0441\u043A\u0438 \u0431\u0435\u0440\u0441\u0435\u0440\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVMechka.webp",w:77.05,h:60.55,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0430\u0444\u044F\u0432\u0430 \u043C\u0435\u0447\u043A\u0430"},WildVLemur:{name:"\u041A\u043E\u0442\u0435\u0448\u043A\u0438 \u043B\u0435\u043C\u0443\u0440",g:2,theme:"tropic",prop:!1,thumb:"WildVLemur.webp",w:58.12,h:61.3,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u0435\u043C\u0443\u0440"},GuardVLemur:{name:"\u041B\u0435\u043C\u0443\u0440 \u044F\u0441\u043D\u043E\u0432\u0438\u0434\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVLemur.webp",w:62.24,h:60.58,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u0435\u043C\u0443\u0440"},WildVLenivets:{name:"\u0422\u0440\u0438\u043F\u0440\u044A\u0441\u0442 \u043B\u0435\u043D\u0438\u0432\u0435\u0446",g:2,theme:"tropic",prop:!1,thumb:"WildVLenivets.webp",w:87.25,h:59.07,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u0435\u043D\u0438\u0432\u0435\u0446"},GuardVLenivets:{name:"\u041B\u0435\u043D\u0438\u0432\u0435\u0446 \u043E\u0442\u0448\u0435\u043B\u043D\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVLenivets.webp",w:71.91,h:61.29,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u0435\u043D\u0438\u0432\u0435\u0446"},WildVEnot:{name:"\u041C\u0438\u0435\u0449\u0430 \u043C\u0435\u0447\u043A\u0430",g:2,theme:"forest",prop:!1,thumb:"WildVEnot.webp",w:85.45,h:60.4,t:2,d:30,wild:!0,guild:!1,alias:"\u0415\u043D\u043E\u0442"},GuardVEnot:{name:"\u0415\u043D\u043E\u0442 \u043A\u0440\u0430\u0434\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVEnot.webp",w:75.02,h:60.08,t:2,d:30,wild:!0,guild:!0,alias:"\u0415\u043D\u043E\u0442"},WildVVidra:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0430 \u0432\u0438\u0434\u0440\u0430",g:2,theme:"river",prop:!1,thumb:"WildVVidra.webp",w:87.11,h:55.1,t:2,d:30,wild:!0,guild:!1,alias:"\u0412\u0438\u0434\u0440\u0430"},GuardVVidra:{name:"\u0412\u0438\u0434\u0440\u0430 \u043C\u043E\u0440\u0435\u043F\u043B\u0430\u0432\u0430\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVVidra.webp",w:64.15,h:61.47,t:2,d:30,wild:!0,guild:!0,alias:"\u0412\u0438\u0434\u0440\u0430"},WildVPatitsa:{name:"\u0417\u0435\u043B\u0435\u043D\u043E\u0433\u043B\u0430\u0432\u0430 \u043F\u0430\u0442\u0438\u0446\u0430",g:3,theme:"farm",prop:!1,thumb:"WildVPatitsa.webp",w:73.79,h:60.49,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0430\u0442\u0438\u0446\u0430"},GuardVPatitsa:{name:"\u041F\u0430\u0442\u0438\u0446\u0430 \u0430\u0440\u0431\u0430\u043B\u0435\u0442\u0447\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVPatitsa.webp",w:65.66,h:61.42,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0430\u0442\u0438\u0446\u0430"},WildVKokoshka:{name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u0431\u0430\u043D\u043A\u0438\u0432\u0441\u043A\u0430 \u043A\u043E\u043A\u043E\u0448\u043A\u0430",g:3,theme:"farm",prop:!1,thumb:"WildVKokoshka.webp",w:64.71,h:60.62,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u043A\u043E\u0448\u043A\u0430"},GuardVKokoshka:{name:"\u041A\u043E\u043A\u043E\u0448\u043A\u0430 \u043D\u0430 \u0436\u0430\u0440\u0430\u0432\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVKokoshka.webp",w:61.55,h:61.44,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u043A\u043E\u0448\u043A\u0430"},WildVPetel:{name:"\u0411\u0430\u043D\u043A\u0438\u0432\u0441\u043A\u0438 \u043F\u0435\u0442\u0435\u043B",g:3,theme:"farm",prop:!1,thumb:"WildVPetel.webp",w:68.5,h:60.15,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0435\u0442\u0435\u043B"},GuardVPetel:{name:"\u041F\u0435\u0442\u0435\u043B \u0432\u0435\u0441\u0442\u043E\u043D\u043E\u0441\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVPetel.webp",w:65.82,h:61.61,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0435\u0442\u0435\u043B"},WildVFlamingo:{name:"\u0420\u043E\u0437\u043E\u0432\u043E \u0444\u043B\u0430\u043C\u0438\u043D\u0433\u043E",g:3,theme:"river",prop:!1,thumb:"WildVFlamingo.webp",w:42.14,h:61.69,t:2,d:30,wild:!0,guild:!1,alias:"\u0424\u043B\u0430\u043C\u0438\u043D\u0433\u043E"},GuardVFlamingo:{name:"\u0424\u043B\u0430\u043C\u0438\u043D\u0433\u043E \u043D\u0430 \u0437\u0430\u043B\u0435\u0437\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVFlamingo.webp",w:53.08,h:61.45,t:2,d:30,wild:!0,guild:!0,alias:"\u0424\u043B\u0430\u043C\u0438\u043D\u0433\u043E"},WildVTukan:{name:"\u0413\u043E\u043B\u044F\u043C \u0442\u0443\u043A\u0430\u043D",g:3,theme:"tropic",prop:!1,thumb:"WildVTukan.webp",w:68.83,h:59.71,t:2,d:30,wild:!0,guild:!1,alias:"\u0422\u0443\u043A\u0430\u043D"},GuardVTukan:{name:"\u0422\u0443\u043A\u0430\u043D \u043A\u0430\u0440\u0442\u043E\u0433\u0440\u0430\u0444",g:7,theme:"guild",prop:!1,thumb:"GuardVTukan.webp",w:60.98,h:61.51,t:2,d:30,wild:!0,guild:!0,alias:"\u0422\u0443\u043A\u0430\u043D"},WildVPapagal:{name:"\u0427\u0435\u0440\u0432\u0435\u043D\u0430 \u0430\u0440\u0430",g:3,theme:"tropic",prop:!1,thumb:"WildVPapagal.webp",w:56.14,h:58.36,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0430\u043F\u0430\u0433\u0430\u043B"},GuardVPapagal:{name:"\u041F\u0430\u043F\u0430\u0433\u0430\u043B \u043A\u043E\u0440\u0441\u0430\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVPapagal.webp",w:55,h:61.58,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0430\u043F\u0430\u0433\u0430\u043B"},WildVTupik:{name:"\u0421\u0435\u0432\u0435\u0440\u0435\u043D \u0430\u0442\u043B\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0442\u0443\u043F\u0438\u043A",g:3,theme:"sea",prop:!1,thumb:"WildVTupik.webp",w:61.79,h:61.36,t:2,d:30,wild:!0,guild:!1,alias:"\u0410\u0442\u043B\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0442\u0443\u043F\u0438\u043A"},GuardVTupik:{name:"\u0422\u0443\u043F\u0438\u043A \u0431\u043E\u0446\u043C\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVTupik.webp",w:60.7,h:61.55,t:2,d:30,wild:!0,guild:!0,alias:"\u0410\u0442\u043B\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u0442\u0443\u043F\u0438\u043A"},WildVChervenogrudka:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0430 \u0447\u0435\u0440\u0432\u0435\u043D\u043E\u0433\u0440\u044A\u0434\u043A\u0430",g:3,theme:"birds",prop:!1,thumb:"WildVChervenogrudka.webp",w:58.84,h:60.16,t:2,d:30,wild:!0,guild:!1,alias:"\u0427\u0435\u0440\u0432\u0435\u043D\u043E\u0433\u0440\u044A\u0434\u043A\u0430"},GuardVChervenogrudka:{name:"\u041C\u0430\u043B\u044A\u043A \u0432\u0435\u0441\u0442\u0438\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVChervenogrudka.webp",w:55.5,h:61.58,t:2,d:30,wild:!0,guild:!0,alias:"\u0427\u0435\u0440\u0432\u0435\u043D\u043E\u0433\u0440\u044A\u0434\u043A\u0430"},WildVKalvach:{name:"\u0413\u043E\u043B\u044F\u043C \u043F\u044A\u0441\u0442\u044A\u0440 \u043A\u044A\u043B\u0432\u0430\u0447",g:3,theme:"birds",prop:!1,thumb:"WildVKalvach.webp",w:47.81,h:55.78,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u044A\u043B\u0432\u0430\u0447"},GuardVKalvach:{name:"\u041A\u044A\u043B\u0432\u0430\u0447 \u0431\u0430\u0440\u0430\u0431\u0430\u043D\u0447\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVKalvach.webp",w:51.23,h:61.36,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u044A\u043B\u0432\u0430\u0447"},WildVLebed:{name:"\u041D\u044F\u043C \u043B\u0435\u0431\u0435\u0434",g:3,theme:"river",prop:!1,thumb:"WildVLebed.webp",w:87,h:60.55,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u0435\u0431\u0435\u0434"},GuardVLebed:{name:"\u041B\u0435\u0431\u0435\u0434 \u043D\u0430 \u0441\u0432\u0435\u0442\u043B\u0438\u043D\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVLebed.webp",w:61.89,h:61.41,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u0435\u0431\u0435\u0434"},WildVDelfin:{name:"\u0410\u0444\u0430\u043B\u0430",g:4,theme:"sea",prop:!1,thumb:"WildVDelfin.webp",w:87.31,h:48.42,t:2,d:30,wild:!0,guild:!1,alias:"\u0414\u0435\u043B\u0444\u0438\u043D"},GuardVDelfin:{name:"\u0414\u0435\u043B\u0444\u0438\u043D \u043D\u0430 \u0432\u044A\u043B\u043D\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVDelfin.webp",w:86.21,h:61,t:2,d:30,wild:!0,guild:!0,alias:"\u0414\u0435\u043B\u0444\u0438\u043D"},WildVKosatka:{name:"\u041A\u043E\u0441\u0430\u0442\u043A\u0430 \u043E\u0442 \u0422\u0438\u0445\u0438\u044F \u043E\u043A\u0435\u0430\u043D",g:4,theme:"sea",prop:!1,thumb:"WildVKosatka.webp",w:87.33,h:47.39,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u043E\u0441\u0430\u0442\u043A\u0430"},GuardVKosatka:{name:"\u041A\u043E\u0441\u0430\u0442\u043A\u0430 \u0430\u0434\u043C\u0438\u0440\u0430\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVKosatka.webp",w:75.51,h:61.31,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u043E\u0441\u0430\u0442\u043A\u0430"},WildVAkula:{name:"\u0413\u043E\u043B\u044F\u043C\u0430 \u0431\u044F\u043B\u0430 \u0430\u043A\u0443\u043B\u0430",g:4,theme:"sea",prop:!1,thumb:"WildVAkula.webp",w:87.63,h:41.27,t:2,d:30,wild:!0,guild:!1,alias:"\u0410\u043A\u0443\u043B\u0430"},GuardVAkula:{name:"\u0410\u043A\u0443\u043B\u0430 \u0441\u0440\u0435\u0431\u044A\u0440\u0435\u043D \u0437\u044A\u0431",g:7,theme:"guild",prop:!1,thumb:"GuardVAkula.webp",w:87.8,h:58.79,t:2,d:30,wild:!0,guild:!0,alias:"\u0410\u043A\u0443\u043B\u0430"},WildVRibaKloun:{name:"\u041E\u0446\u0435\u043B\u0430\u0440\u0438\u0441",g:4,theme:"sea",prop:!1,thumb:"WildVRibaKloun.webp",w:87.01,h:54.18,t:2,d:30,wild:!0,guild:!1,alias:"\u0420\u0438\u0431\u0430 \u043A\u043B\u043E\u0443\u043D"},GuardVRibaKloun:{name:"\u0428\u0443\u0442 \u043D\u0430 \u0440\u0438\u0444\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVRibaKloun.webp",w:64.56,h:61.24,t:2,d:30,wild:!0,guild:!0,alias:"\u0420\u0438\u0431\u0430 \u043A\u043B\u043E\u0443\u043D"},WildVRibaBalon:{name:"\u0417\u0432\u0435\u0437\u0434\u0435\u043D \u0438\u0433\u043B\u043E\u0431\u0440\u044E\u0445",g:4,theme:"sea",prop:!1,thumb:"WildVRibaBalon.webp",w:87.07,h:46.06,t:2,d:30,wild:!0,guild:!1,alias:"\u0420\u0438\u0431\u0430 \u0431\u0430\u043B\u043E\u043D"},GuardVRibaBalon:{name:"\u0411\u043E\u0434\u043B\u0438\u0432 \u043F\u0430\u0437\u0438\u0442\u0435\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVRibaBalon.webp",w:59.28,h:61.36,t:2,d:30,wild:!0,guild:!0,alias:"\u0420\u0438\u0431\u0430 \u0431\u0430\u043B\u043E\u043D"},WildVTyulen:{name:"\u041F\u0440\u0438\u0441\u0442\u0430\u043D\u0438\u0449\u0435\u043D \u0442\u044E\u043B\u0435\u043D",g:4,theme:"north",prop:!1,thumb:"WildVTyulen.webp",w:87.25,h:39.13,t:2,d:30,wild:!0,guild:!1,alias:"\u0422\u044E\u043B\u0435\u043D"},GuardVTyulen:{name:"\u0422\u044E\u043B\u0435\u043D \u043D\u0430 \u043B\u0435\u0434\u043E\u0432\u0435\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVTyulen.webp",w:82.64,h:60.96,t:2,d:30,wild:!0,guild:!0,alias:"\u0422\u044E\u043B\u0435\u043D"},WildVMorzh:{name:"\u0410\u0442\u043B\u0430\u043D\u0442\u0438\u0447\u0435\u0441\u043A\u0438 \u043C\u043E\u0440\u0436",g:4,theme:"north",prop:!1,thumb:"WildVMorzh.webp",w:87.45,h:44.77,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u043E\u0440\u0436"},GuardVMorzh:{name:"\u041C\u043E\u0440\u0436 \u0441 \u0434\u0432\u0430 \u043A\u0438\u043D\u0436\u0430\u043B\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVMorzh.webp",w:84.27,h:61.24,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u043E\u0440\u0436"},WildVZhaba:{name:"\u0417\u0435\u043B\u0435\u043D\u0430 \u0432\u043E\u0434\u043D\u0430 \u0436\u0430\u0431\u0430",g:5,theme:"river",prop:!1,thumb:"WildVZhaba.webp",w:87.27,h:53.82,t:2,d:30,wild:!0,guild:!1,alias:"\u0416\u0430\u0431\u0430"},GuardVZhaba:{name:"\u0416\u0430\u0431\u0430 \u043C\u0430\u0433\u044C\u043E\u0441\u043D\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVZhaba.webp",w:63.01,h:61.48,t:2,d:30,wild:!0,guild:!0,alias:"\u0416\u0430\u0431\u0430"},WildVKrokodil:{name:"\u041D\u0438\u043B\u0441\u043A\u0438 \u043A\u0440\u043E\u043A\u043E\u0434\u0438\u043B",g:5,theme:"river",prop:!1,thumb:"WildVKrokodil.webp",w:85.95,h:25.49,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0440\u043E\u043A\u043E\u0434\u0438\u043B"},GuardVKrokodil:{name:"\u041A\u0440\u043E\u043A\u043E\u0434\u0438\u043B \u043D\u0430 \u0431\u043B\u0430\u0442\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVKrokodil.webp",w:79.88,h:61.07,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0440\u043E\u043A\u043E\u0434\u0438\u043B"},WildVStego:{name:"\u0421\u0442\u0435\u0433\u043E\u0437\u0430\u0432\u044A\u0440 \u0441\u0442\u0435\u043D\u043E\u043F\u0441",g:6,theme:"dino",prop:!1,thumb:"WildVStego.webp",w:85.66,h:55.49,t:2,d:30,wild:!0,guild:!1,alias:"\u0421\u0442\u0435\u0433\u043E\u0437\u0430\u0432\u044A\u0440"},GuardVStego:{name:"\u0421\u0442\u0435\u0433\u043E\u0437\u0430\u0432\u044A\u0440 \u0441 \u0440\u0443\u0431\u0438\u043D\u0438",g:7,theme:"guild",prop:!1,thumb:"GuardVStego.webp",w:69.91,h:60.03,t:2,d:30,wild:!0,guild:!0,alias:"\u0421\u0442\u0435\u0433\u043E\u0437\u0430\u0432\u044A\u0440"},WildVTrikera:{name:"\u0422\u0440\u0438\u0446\u0435\u0440\u0430\u0442\u043E\u043F\u0441 \u0445\u043E\u0440\u0438\u0434\u0443\u0441",g:6,theme:"dino",prop:!1,thumb:"WildVTrikera.webp",w:81.82,h:54.43,t:2,d:30,wild:!0,guild:!1,alias:"\u0422\u0440\u0438\u0446\u0435\u0440\u0430\u0442\u043E\u043F\u0441"},GuardVTrikera:{name:"\u0422\u0440\u0438\u0440\u043E\u0433 \u0437\u0430\u0449\u0438\u0442\u043D\u0438\u043A",g:7,theme:"guild",prop:!1,thumb:"GuardVTrikera.webp",w:74.32,h:59.79,t:2,d:30,wild:!0,guild:!0,alias:"\u0422\u0440\u0438\u0446\u0435\u0440\u0430\u0442\u043E\u043F\u0441"},WildVMorskoPrase:{name:"\u041F\u0435\u0440\u0443\u0430\u043D\u0441\u043A\u043E \u043C\u043E\u0440\u0441\u043A\u043E \u0441\u0432\u0438\u043D\u0447\u0435",g:0,theme:"farm",prop:!1,thumb:"WildVMorskoPrase.webp",w:86.49,h:53.54,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u043E\u0440\u0441\u043A\u043E \u0441\u0432\u0438\u043D\u0447\u0435"},GuardVMorskoPrase:{name:"\u041F\u0443\u0445\u043A\u0430\u0432 \u043F\u0430\u0436",g:7,theme:"guild",prop:!1,thumb:"GuardVMorskoPrase.webp",w:69.98,h:61.23,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u043E\u0440\u0441\u043A\u043E \u0441\u0432\u0438\u043D\u0447\u0435"},WildVPorche:{name:"\u0427\u0435\u0440\u0435\u043D \u043F\u043E\u0440",g:0,theme:"farm",prop:!1,thumb:"WildVPorche.webp",w:74.09,h:44.43,t:2,d:30,wild:!0,guild:!1,alias:"\u0414\u043E\u043C\u0430\u0448\u0435\u043D \u043F\u043E\u0440"},GuardVPorche:{name:"\u041F\u043E\u0440 \u043D\u0430 \u043D\u043E\u0449\u043D\u0438\u044F \u043F\u0430\u0442\u0440\u0443\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVPorche.webp",w:79.08,h:60.15,t:2,d:30,wild:!0,guild:!0,alias:"\u0414\u043E\u043C\u0430\u0448\u0435\u043D \u043F\u043E\u0440"},WildVGaska:{name:"\u0421\u0438\u0432\u0430 \u0433\u044A\u0441\u043A\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVGaska.webp",w:60.25,h:61.16,t:2,d:30,wild:!0,guild:!1,alias:"\u0413\u044A\u0441\u043A\u0430"},GuardVGaska:{name:"\u0413\u044A\u0441\u043A\u0430 \u043A\u0430\u043F\u0438\u0442\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVGaska.webp",w:52.93,h:61.47,t:2,d:30,wild:!0,guild:!0,alias:"\u0413\u044A\u0441\u043A\u0430"},WildVPuyak:{name:"\u0414\u0438\u0432\u0430 \u043F\u0443\u0439\u043A\u0430",g:0,theme:"farm",prop:!1,thumb:"WildVPuyak.webp",w:61.07,h:61.33,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0443\u044F\u043A"},GuardVPuyak:{name:"\u041F\u0443\u0435\u0448\u043A\u0438 \u043C\u0430\u0440\u0448\u0430\u043B",g:7,theme:"guild",prop:!1,thumb:"GuardVPuyak.webp",w:59.57,h:61.59,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0443\u044F\u043A"},WildVHiena:{name:"\u041F\u0435\u0442\u043D\u0438\u0441\u0442\u0430 \u0445\u0438\u0435\u043D\u0430",g:1,theme:"savanna",prop:!1,thumb:"WildVHiena.webp",w:78.41,h:60.79,t:2,d:30,wild:!0,guild:!1,alias:"\u0425\u0438\u0435\u043D\u0430"},GuardVHiena:{name:"\u0425\u0438\u0435\u043D\u0430 \u043D\u0430 \u0437\u0434\u0440\u0430\u0447\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVHiena.webp",w:72.26,h:60.52,t:2,d:30,wild:!0,guild:!0,alias:"\u0425\u0438\u0435\u043D\u0430"},WildVOkapi:{name:"\u0413\u043E\u0440\u0441\u043A\u043E \u043E\u043A\u0430\u043F\u0438",g:1,theme:"tropic",prop:!1,thumb:"WildVOkapi.webp",w:64.13,h:61.09,t:2,d:30,wild:!0,guild:!1,alias:"\u041E\u043A\u0430\u043F\u0438"},GuardVOkapi:{name:"\u041E\u043A\u0430\u043F\u0438 \u043D\u0430 \u0442\u0430\u0439\u043D\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVOkapi.webp",w:58.55,h:61.06,t:2,d:30,wild:!0,guild:!0,alias:"\u041E\u043A\u0430\u043F\u0438"},WildVFenek:{name:"\u041F\u0443\u0441\u0442\u0438\u043D\u0435\u043D \u0444\u0435\u043D\u0435\u043A",g:1,theme:"desert",prop:!1,thumb:"WildVFenek.webp",w:65.6,h:60.99,t:2,d:30,wild:!0,guild:!1,alias:"\u0424\u0435\u043D\u0435\u043A"},GuardVFenek:{name:"\u0424\u0435\u043D\u0435\u043A \u043D\u0430 \u043F\u044F\u0441\u044A\u0446\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVFenek.webp",w:60.92,h:61.15,t:2,d:30,wild:!0,guild:!0,alias:"\u0424\u0435\u043D\u0435\u043A"},WildVLeopard:{name:"\u0410\u043C\u0443\u0440\u0441\u043A\u0438 \u043B\u0435\u043E\u043F\u0430\u0440\u0434",g:1,theme:"savanna",prop:!1,thumb:"WildVLeopard.webp",w:87.32,h:55.06,t:2,d:30,wild:!0,guild:!1,alias:"\u041B\u0435\u043E\u043F\u0430\u0440\u0434"},GuardVLeopard:{name:"\u041B\u0435\u043E\u043F\u0430\u0440\u0434 \u043D\u0438\u043D\u0434\u0436\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVLeopard.webp",w:80.89,h:60.89,t:2,d:30,wild:!0,guild:!0,alias:"\u041B\u0435\u043E\u043F\u0430\u0440\u0434"},WildVArmadilo:{name:"\u0414\u0435\u0432\u0435\u0442\u043F\u043E\u044F\u0441\u0435\u043D \u0431\u0440\u043E\u043D\u0435\u043D\u043E\u0441\u0435\u0446",g:1,theme:"desert",prop:!1,thumb:"WildVArmadilo.webp",w:76.36,h:45.07,t:2,d:30,wild:!0,guild:!1,alias:"\u0411\u0440\u043E\u043D\u0435\u043D\u043E\u0441\u0435\u0446"},GuardVArmadilo:{name:"\u0411\u0440\u043E\u043D\u0435\u043D\u043E\u0441\u0435\u0446 \u0449\u0438\u0442\u043E\u043D\u043E\u0441\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVArmadilo.webp",w:83.56,h:57.46,t:2,d:30,wild:!0,guild:!0,alias:"\u0411\u0440\u043E\u043D\u0435\u043D\u043E\u0441\u0435\u0446"},WildVTapir:{name:"\u041C\u0430\u043B\u0430\u0439\u0441\u043A\u0438 \u0442\u0430\u043F\u0438\u0440",g:2,theme:"tropic",prop:!1,thumb:"WildVTapir.webp",w:87.28,h:55.47,t:2,d:30,wild:!0,guild:!1,alias:"\u0422\u0430\u043F\u0438\u0440"},GuardVTapir:{name:"\u0422\u0430\u043F\u0438\u0440 \u0434\u0440\u0443\u0438\u0434",g:7,theme:"guild",prop:!1,thumb:"GuardVTapir.webp",w:72.97,h:60.07,t:2,d:30,wild:!0,guild:!0,alias:"\u0422\u0430\u043F\u0438\u0440"},WildVKartitsa:{name:"\u0415\u0432\u0440\u043E\u043F\u0435\u0439\u0441\u043A\u0430 \u043A\u044A\u0440\u0442\u0438\u0446\u0430",g:2,theme:"forest",prop:!1,thumb:"WildVKartitsa.webp",w:87.21,h:42.49,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u044A\u0440\u0442\u0438\u0446\u0430"},GuardVKartitsa:{name:"\u041A\u044A\u0440\u0442\u0438\u0446\u0430 \u0441\u0430\u043F\u044C\u043E\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVKartitsa.webp",w:87.37,h:57.72,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u044A\u0440\u0442\u0438\u0446\u0430"},WildVMarmot:{name:"\u0410\u043B\u043F\u0438\u0439\u0441\u043A\u0438 \u043C\u0430\u0440\u043C\u043E\u0442",g:2,theme:"mountains",prop:!1,thumb:"WildVMarmot.webp",w:52.7,h:61.02,t:2,d:30,wild:!0,guild:!1,alias:"\u041C\u0430\u0440\u043C\u043E\u0442"},GuardVMarmot:{name:"\u041C\u0430\u0440\u043C\u043E\u0442 \u043D\u0430 \u0441\u043A\u0430\u043B\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVMarmot.webp",w:56.61,h:61.46,t:2,d:30,wild:!0,guild:!0,alias:"\u041C\u0430\u0440\u043C\u043E\u0442"},WildVGorila:{name:"\u041F\u043B\u0430\u043D\u0438\u043D\u0441\u043A\u0430 \u0433\u043E\u0440\u0438\u043B\u0430",g:2,theme:"tropic",prop:!1,thumb:"WildVGorila.webp",w:56.83,h:61.57,t:2,d:30,wild:!0,guild:!1,alias:"\u0413\u043E\u0440\u0438\u043B\u0430"},GuardVGorila:{name:"\u0413\u043E\u0440\u0438\u043B\u0430 \u0433\u043B\u0430\u0434\u0438\u0430\u0442\u043E\u0440",g:7,theme:"guild",prop:!1,thumb:"GuardVGorila.webp",w:58.64,h:61.41,t:2,d:30,wild:!0,guild:!0,alias:"\u0413\u043E\u0440\u0438\u043B\u0430"},WildVZemerodno:{name:"\u041E\u0431\u0438\u043A\u043D\u043E\u0432\u0435\u043D\u043E \u0437\u0435\u043C\u0435\u0440\u043E\u0434\u043D\u043E \u0440\u0438\u0431\u0430\u0440\u0447\u0435",g:3,theme:"birds",prop:!1,thumb:"WildVZemerodno.webp",w:64.75,h:59.03,t:2,d:30,wild:!0,guild:!1,alias:"\u0417\u0435\u043C\u0435\u0440\u043E\u0434\u043D\u043E \u0440\u0438\u0431\u0430\u0440\u0447\u0435"},GuardVZemerodno:{name:"\u0421\u0438\u043D\u044F \u0441\u0442\u0440\u0435\u043B\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVZemerodno.webp",w:67.87,h:60.78,t:2,d:30,wild:!0,guild:!0,alias:"\u0417\u0435\u043C\u0435\u0440\u043E\u0434\u043D\u043E \u0440\u0438\u0431\u0430\u0440\u0447\u0435"},WildVPelikan:{name:"\u0420\u043E\u0437\u043E\u0432 \u043F\u0435\u043B\u0438\u043A\u0430\u043D",g:3,theme:"sea",prop:!1,thumb:"WildVPelikan.webp",w:61.99,h:61.43,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0435\u043B\u0438\u043A\u0430\u043D"},GuardVPelikan:{name:"\u041F\u0435\u043B\u0438\u043A\u0430\u043D \u043A\u043E\u0440\u043C\u0447\u0438\u044F",g:7,theme:"guild",prop:!1,thumb:"GuardVPelikan.webp",w:63.22,h:61.47,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0435\u043B\u0438\u043A\u0430\u043D"},WildVShtarkel:{name:"\u0411\u044F\u043B \u0449\u044A\u0440\u043A\u0435\u043B",g:3,theme:"farm",prop:!1,thumb:"WildVShtarkel.webp",w:53.35,h:61.49,t:2,d:30,wild:!0,guild:!1,alias:"\u0429\u044A\u0440\u043A\u0435\u043B"},GuardVShtarkel:{name:"\u0429\u044A\u0440\u043A\u0435\u043B \u043D\u0435\u0431\u0435\u0441\u0435\u043D \u0441\u0442\u0440\u0430\u0436",g:7,theme:"guild",prop:!1,thumb:"GuardVShtarkel.webp",w:57.58,h:61.19,t:2,d:30,wild:!0,guild:!0,alias:"\u0429\u044A\u0440\u043A\u0435\u043B"},WildVKakadu:{name:"\u0416\u044A\u043B\u0442\u043E\u043A\u0430\u0447\u0443\u043B\u0430\u0442\u043E \u043A\u0430\u043A\u0430\u0434\u0443",g:3,theme:"tropic",prop:!1,thumb:"WildVKakadu.webp",w:54.06,h:58.47,t:2,d:30,wild:!0,guild:!1,alias:"\u041A\u0430\u043A\u0430\u0434\u0443"},GuardVKakadu:{name:"\u041A\u0430\u043A\u0430\u0434\u0443 \u043F\u0440\u0438\u0434\u0432\u043E\u0440\u0435\u043D \u043C\u0430\u0433",g:7,theme:"guild",prop:!1,thumb:"GuardVKakadu.webp",w:58.45,h:61.58,t:2,d:30,wild:!0,guild:!0,alias:"\u041A\u0430\u043A\u0430\u0434\u0443"},WildVSeverenElen:{name:"\u0413\u043E\u0440\u0441\u043A\u0438 \u0441\u0435\u0432\u0435\u0440\u0435\u043D \u0435\u043B\u0435\u043D",g:4,theme:"north",prop:!1,thumb:"WildVSeverenElen.webp",w:58.71,h:61.15,t:2,d:30,wild:!0,guild:!1,alias:"\u0421\u0435\u0432\u0435\u0440\u0435\u043D \u0435\u043B\u0435\u043D"},GuardVSeverenElen:{name:"\u0415\u043B\u0435\u043D \u043D\u0430 \u0441\u0438\u044F\u043D\u0438\u0435\u0442\u043E",g:7,theme:"guild",prop:!1,thumb:"GuardVSeverenElen.webp",w:62.98,h:60.83,t:2,d:30,wild:!0,guild:!0,alias:"\u0421\u0435\u0432\u0435\u0440\u0435\u043D \u0435\u043B\u0435\u043D"},WildVNarval:{name:"\u041D\u0430\u0440\u0432\u0430\u043B \u043E\u0442 \u0413\u0440\u0435\u043D\u043B\u0430\u043D\u0434\u0438\u044F",g:4,theme:"north",prop:!1,thumb:"WildVNarval.webp",w:84.88,h:24.63,t:2,d:30,wild:!0,guild:!1,alias:"\u041D\u0430\u0440\u0432\u0430\u043B"},GuardVNarval:{name:"\u041D\u0430\u0440\u0432\u0430\u043B \u043A\u043E\u043F\u0438\u0435\u043D\u043E\u0441\u0435\u0446",g:7,theme:"guild",prop:!1,thumb:"GuardVNarval.webp",w:85.77,h:54.69,t:2,d:30,wild:!0,guild:!0,alias:"\u041D\u0430\u0440\u0432\u0430\u043B"},WildVHirurg:{name:"\u041A\u0440\u0430\u043B\u0441\u043A\u0438 \u0445\u0438\u0440\u0443\u0440\u0433",g:4,theme:"sea",prop:!1,thumb:"WildVHirurg.webp",w:87.07,h:48.03,t:2,d:30,wild:!0,guild:!1,alias:"\u0421\u0438\u043D \u0445\u0438\u0440\u0443\u0440\u0433"},GuardVHirurg:{name:"\u041B\u0430\u0437\u0443\u0440\u0435\u043D \u0434\u0443\u0435\u043B\u0438\u0441\u0442",g:7,theme:"guild",prop:!1,thumb:"GuardVHirurg.webp",w:84.47,h:60.25,t:2,d:30,wild:!0,guild:!0,alias:"\u0421\u0438\u043D \u0445\u0438\u0440\u0443\u0440\u0433"},WildVBeluga:{name:"\u0411\u044F\u043B \u043A\u0438\u0442",g:4,theme:"north",prop:!1,thumb:"WildVBeluga.webp",w:87.43,h:35.64,t:2,d:30,wild:!0,guild:!1,alias:"\u0411\u0435\u043B\u0443\u0433\u0430"},GuardVBeluga:{name:"\u0411\u0435\u043B\u0443\u0433\u0430 \u043D\u0430 \u043F\u0435\u0440\u043B\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVBeluga.webp",w:87.36,h:50.6,t:2,d:30,wild:!0,guild:!0,alias:"\u0411\u0435\u043B\u0443\u0433\u0430"},WildVHameleon:{name:"\u0419\u0435\u043C\u0435\u043D\u0441\u043A\u0438 \u0445\u0430\u043C\u0435\u043B\u0435\u043E\u043D",g:5,theme:"tropic",prop:!1,thumb:"WildVHameleon.webp",w:82.73,h:61.34,t:2,d:30,wild:!0,guild:!1,alias:"\u0425\u0430\u043C\u0435\u043B\u0435\u043E\u043D"},GuardVHameleon:{name:"\u0425\u0430\u043C\u0435\u043B\u0435\u043E\u043D \u0438\u043B\u044E\u0437\u0438\u043E\u043D\u0438\u0441\u0442",g:7,theme:"guild",prop:!1,thumb:"GuardVHameleon.webp",w:66.67,h:61.27,t:2,d:30,wild:!0,guild:!0,alias:"\u0425\u0430\u043C\u0435\u043B\u0435\u043E\u043D"},WildVIguana:{name:"\u0417\u0435\u043B\u0435\u043D\u0430 \u0438\u0433\u0443\u0430\u043D\u0430",g:5,theme:"tropic",prop:!1,thumb:"WildVIguana.webp",w:87.27,h:50.18,t:2,d:30,wild:!0,guild:!1,alias:"\u0418\u0433\u0443\u0430\u043D\u0430"},GuardVIguana:{name:"\u0418\u0433\u0443\u0430\u043D\u0430 \u043D\u0430 \u0438\u0437\u0443\u043C\u0440\u0443\u0434\u0438\u0442\u0435",g:7,theme:"guild",prop:!1,thumb:"GuardVIguana.webp",w:82.42,h:60.77,t:2,d:30,wild:!0,guild:!0,alias:"\u0418\u0433\u0443\u0430\u043D\u0430"},WildVSalamandar:{name:"\u041E\u0433\u043D\u0435\u043D \u0441\u0430\u043B\u0430\u043C\u0430\u043D\u0434\u044A\u0440",g:5,theme:"river",prop:!1,thumb:"WildVSalamandar.webp",w:87.22,h:38.24,t:2,d:30,wild:!0,guild:!1,alias:"\u0414\u044A\u0436\u0434\u043E\u0432\u043D\u0438\u043A"},GuardVSalamandar:{name:"\u0421\u0430\u043B\u0430\u043C\u0430\u043D\u0434\u044A\u0440 \u043D\u0430 \u043B\u0430\u0432\u0430\u0442\u0430",g:7,theme:"guild",prop:!1,thumb:"GuardVSalamandar.webp",w:87.48,h:48.78,t:2,d:30,wild:!0,guild:!0,alias:"\u0414\u044A\u0436\u0434\u043E\u0432\u043D\u0438\u043A"},WildVBrahio:{name:"\u0411\u0440\u0430\u0445\u0438\u043E\u0437\u0430\u0432\u044A\u0440 \u0430\u043B\u0442\u0438\u0442\u043E\u0440\u0430\u043A\u0441",g:6,theme:"dino",prop:!1,thumb:"WildVBrahio.webp",w:52.03,h:61.5,t:2,d:30,wild:!0,guild:!1,alias:"\u0411\u0440\u0430\u0445\u0438\u043E\u0437\u0430\u0432\u044A\u0440"},GuardVBrahio:{name:"\u0411\u0440\u0430\u0445\u0438\u043E\u0437\u0430\u0432\u044A\u0440 \u0442\u0438\u0442\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVBrahio.webp",w:52.53,h:61.2,t:2,d:30,wild:!0,guild:!0,alias:"\u0411\u0440\u0430\u0445\u0438\u043E\u0437\u0430\u0432\u044A\u0440"},WildVAnkilo:{name:"\u0410\u043D\u043A\u0438\u043B\u043E\u0437\u0430\u0432\u044A\u0440 \u043C\u0430\u0433\u043D\u0438\u0432\u0435\u043D\u0442\u0440\u0438\u0441",g:6,theme:"dino",prop:!1,thumb:"WildVAnkilo.webp",w:87.36,h:39.95,t:2,d:30,wild:!0,guild:!1,alias:"\u0410\u043D\u043A\u0438\u043B\u043E\u0437\u0430\u0432\u044A\u0440"},GuardVAnkilo:{name:"\u0410\u043D\u043A\u0438\u043B\u043E\u0437\u0430\u0432\u044A\u0440 \u0441 \u0431\u043E\u0437\u0434\u0443\u0433\u0430\u043D",g:7,theme:"guild",prop:!1,thumb:"GuardVAnkilo.webp",w:87.04,h:52.69,t:2,d:30,wild:!0,guild:!0,alias:"\u0410\u043D\u043A\u0438\u043B\u043E\u0437\u0430\u0432\u044A\u0440"},WildVPara:{name:"\u041F\u0430\u0440\u0430\u0437\u0430\u0443\u0440\u043E\u043B\u043E\u0444 \u0443\u043E\u043A\u044A\u0440\u0438",g:6,theme:"dino",prop:!1,thumb:"WildVPara.webp",w:79.78,h:56.45,t:2,d:30,wild:!0,guild:!1,alias:"\u041F\u0430\u0440\u0430\u0437\u0430\u0443\u0440\u043E\u043B\u043E\u0444"},GuardVPara:{name:"\u041F\u0430\u0440\u0430\u0437\u0430\u0443\u0440\u043E\u043B\u043E\u0444 \u0442\u0440\u044A\u0431\u0430\u0447",g:7,theme:"guild",prop:!1,thumb:"GuardVPara.webp",w:65.68,h:61.38,t:2,d:30,wild:!0,guild:!0,alias:"\u041F\u0430\u0440\u0430\u0437\u0430\u0443\u0440\u043E\u043B\u043E\u0444"},Scn051:{name:"\u041F\u043B\u0435\u0432\u043D\u044F \u0441 \u043F\u043E\u0440\u0442\u0438",g:0,theme:"farm",prop:!0,thumb:"Scn051.webp",w:77.92,h:59.93,t:2,d:30},Scn052:{name:"\u041C\u043B\u0435\u043A\u0430\u0440\u043D\u0438\u0446\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn052.webp",w:65.93,h:59.93,t:2,d:30},Scn053:{name:"\u0412\u043E\u0434\u0435\u043D\u0438\u0446\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn053.webp",w:69.06,h:59.98,t:2,d:30},Scn054:{name:"\u041A\u043E\u0432\u0430\u0447\u043D\u0438\u0446\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn054.webp",w:75.92,h:59.95,t:2,d:30},Scn055:{name:"\u041F\u0435\u043A\u0430\u0440\u043D\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn055.webp",w:61.93,h:59.96,t:2,d:30},Scn056:{name:"\u0410\u043B\u043F\u0438\u0439\u0441\u043A\u0430 \u0445\u0438\u0436\u0430",g:2,theme:"mountains",prop:!0,thumb:"Scn056.webp",w:81.92,h:59.92,t:2,d:30},Scn057:{name:"\u0414\u043E\u043C \u043D\u0430 \u043B\u0435\u0441\u043D\u0438\u0447\u0435\u044F",g:2,theme:"forest",prop:!0,thumb:"Scn057.webp",w:65.93,h:59.94,t:2,d:30},Scn058:{name:"\u0420\u0438\u0431\u0430\u0440\u0441\u043A\u0430 \u043A\u044A\u0449\u0430",g:5,theme:"river",prop:!0,thumb:"Scn058.webp",w:73.92,h:59.92,t:2,d:30},Scn059:{name:"\u041F\u043E\u043B\u044F\u0440\u043D\u0430 \u0441\u0442\u0430\u043D\u0446\u0438\u044F",g:4,theme:"north",prop:!0,thumb:"Scn059.webp",w:61.94,h:60.08,t:2,d:30},Scn060:{name:"\u041A\u0440\u0430\u043B\u0441\u043A\u0430 \u0441\u044A\u043A\u0440\u043E\u0432\u0438\u0449\u043D\u0438\u0446\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn060.webp",w:71.92,h:59.92,t:2,d:30},Scn061:{name:"\u0417\u0430\u043F\u0430\u0434\u043D\u0430 \u043A\u0443\u043B\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn061.webp",w:37.98,h:52.98,t:2,d:30},Scn062:{name:"\u041A\u0443\u043B\u0430 \u043D\u0430 \u043C\u0430\u0433\u044C\u043E\u0441\u043D\u0438\u043A\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn062.webp",w:47.3,h:61.96,t:2,d:30},Scn063:{name:"\u041A\u0430\u043C\u0431\u0430\u043D\u0430\u0440\u0438\u044F",g:7,theme:"guild",prop:!0,thumb:"Scn063.webp",w:52.7,h:61.94,t:2,d:30},Scn064:{name:"\u0412\u044F\u0442\u044A\u0440\u043D\u0430 \u043C\u0435\u043B\u043D\u0438\u0446\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn064.webp",w:58.12,h:61.92,t:2,d:30},Scn065:{name:"\u0421\u0438\u043B\u043E\u0437 \u0437\u0430 \u0437\u044A\u0440\u043D\u043E",g:0,theme:"farm",prop:!0,thumb:"Scn065.webp",w:33.98,h:61.96,t:2,d:30},Scn066:{name:"\u041C\u0438\u043D\u0430\u0440\u0435",g:1,theme:"desert",prop:!0,thumb:"Scn066.webp",w:39.4,h:61.96,t:2,d:30},Scn067:{name:"\u041A\u0443\u043B\u0430 \u0441 \u0447\u0430\u0441\u043E\u0432\u043D\u0438\u043A",g:2,theme:"mountains",prop:!0,thumb:"Scn067.webp",w:52.7,h:61.98,t:2,d:30},Scn068:{name:"\u0424\u0430\u0440 \u043D\u0430 \u043B\u0435\u0434\u0435\u043D\u0438\u044F \u043D\u043E\u0441",g:4,theme:"south",prop:!0,thumb:"Scn068.webp",w:58.09,h:61.95,t:2,d:30},Scn069:{name:"\u0421\u0442\u044A\u043F\u0430\u043B\u043E\u0432\u0438\u0434\u043D\u0430 \u043F\u0438\u0440\u0430\u043C\u0438\u0434\u0430",g:5,theme:"tropic",prop:!0,thumb:"Scn069.webp",w:67.98,h:50,t:2,d:30},Scn070:{name:"\u041A\u0443\u043B\u0430 \u0441\u044A\u0441 \u0441\u0438\u0433\u043D\u0430\u043B\u043D\u043E \u0437\u043D\u0430\u043C\u0435",g:4,theme:"sea",prop:!0,thumb:"Scn070.webp",w:47.33,h:61.96,t:2,d:30},Scn071:{name:"\u041B\u0438\u043F\u0430",g:2,theme:"forest",prop:!0,thumb:"Scn071.webp",w:57.03,h:60.97,t:2,d:30},Scn072:{name:"\u041A\u043B\u0435\u043D",g:2,theme:"forest",prop:!0,thumb:"Scn072.webp",w:67.95,h:61.98,t:2,d:30},Scn073:{name:"\u041A\u0440\u0443\u0448\u043E\u0432\u043E \u0434\u044A\u0440\u0432\u043E",g:0,theme:"farm",prop:!0,thumb:"Scn073.webp",w:48.96,h:60.97,t:2,d:30},Scn074:{name:"\u0427\u0435\u0440\u0435\u0448\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn074.webp",w:61.72,h:60.99,t:2,d:30},Scn075:{name:"\u0426\u044A\u0444\u043D\u0430\u043B\u0430 \u0441\u043B\u0438\u0432\u0430",g:3,theme:"birds",prop:!0,thumb:"Scn075.webp",w:64.78,h:59.99,t:2,d:30},Scn076:{name:"\u041A\u0435\u0441\u0442\u0435\u043D",g:2,theme:"forest",prop:!0,thumb:"Scn076.webp",w:56.94,h:62,t:2,d:30},Scn077:{name:"\u041C\u0430\u043D\u0433\u043E\u0432\u043E \u0434\u044A\u0440\u0432\u043E",g:5,theme:"tropic",prop:!0,thumb:"Scn077.webp",w:60.87,h:61.97,t:2,d:30},Scn078:{name:"\u0427\u0430\u0434\u044A\u0440\u043E\u0432\u0438\u0434\u043D\u0430 \u0430\u043A\u0430\u0446\u0438\u044F",g:1,theme:"savanna",prop:!0,thumb:"Scn078.webp",w:79.51,h:49.33,t:2,d:30},Scn079:{name:"\u0422\u043E\u043F\u043E\u043B\u0430",g:5,theme:"river",prop:!0,thumb:"Scn079.webp",w:33.86,h:61.98,t:2,d:30},Scn080:{name:"\u0417\u043B\u0430\u0442\u043D\u043E \u0434\u044A\u0440\u0432\u043E",g:7,theme:"guild",prop:!0,thumb:"Scn080.webp",w:63.11,h:62,t:2,d:30},Scn081:{name:"\u0421\u043C\u044A\u0440\u0447",g:2,theme:"mountains",prop:!0,thumb:"Scn081.webp",w:49.93,h:60.97,t:2,d:30},Scn082:{name:"\u041B\u0438\u0441\u0442\u0432\u0435\u043D\u0438\u0446\u0430",g:2,theme:"mountains",prop:!0,thumb:"Scn082.webp",w:39.94,h:60.96,t:2,d:30},Scn083:{name:"\u041C\u043B\u0430\u0434\u0430 \u0435\u043B\u0430",g:2,theme:"forest",prop:!0,thumb:"Scn083.webp",w:37.94,h:60.96,t:2,d:30},Scn084:{name:"\u0413\u043E\u0440\u0441\u043A\u0438 \u0431\u043E\u0440",g:2,theme:"forest",prop:!0,thumb:"Scn084.webp",w:57.92,h:60.97,t:2,d:30},Scn085:{name:"\u0421\u0440\u0435\u0431\u0440\u0438\u0441\u0442 \u0441\u043C\u044A\u0440\u0447",g:2,theme:"mountains",prop:!0,thumb:"Scn085.webp",w:51.93,h:60.97,t:2,d:30},Scn086:{name:"\u0410\u043B\u043F\u0438\u0439\u0441\u043A\u0438 \u043A\u043B\u0435\u043A",g:2,theme:"mountains",prop:!0,thumb:"Scn086.webp",w:74.93,h:60.97,t:2,d:30},Scn087:{name:"\u0417\u0430\u0441\u043A\u0440\u0435\u0436\u0435\u043D \u0431\u043E\u0440",g:4,theme:"north",prop:!0,thumb:"Scn087.webp",w:49.93,h:60.97,t:2,d:30},Scn088:{name:"\u0421\u0438\u043D\u044F \u0435\u043B\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn088.webp",w:47.93,h:60.96,t:2,d:30},Scn089:{name:"\u041A\u0438\u043F\u0430\u0440\u0438\u0441",g:3,theme:"birds",prop:!0,thumb:"Scn089.webp",w:29.93,h:60.96,t:2,d:30},Scn090:{name:"\u0414\u0440\u0435\u0432\u043D\u0430 \u0438\u0433\u043B\u043E\u043B\u0438\u0441\u0442\u043D\u0430 \u0433\u043E\u0440\u0430",g:6,theme:"dino",prop:!0,thumb:"Scn090.webp",w:74.93,h:60.96,t:2,d:30},Scn091:{name:"\u0421\u043B\u044A\u043D\u0447\u043E\u0433\u043B\u0435\u0434\u0438",g:0,theme:"farm",prop:!0,thumb:"Scn091.webp",w:63.79,h:62,t:2,d:30},Scn092:{name:"\u041F\u043E\u043B\u0441\u043A\u0438 \u043C\u0430\u043A\u043E\u0432\u0435",g:3,theme:"birds",prop:!0,thumb:"Scn092.webp",w:62.61,h:60.43,t:2,d:30},Scn093:{name:"\u041B\u0430\u043B\u0435\u0442\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn093.webp",w:63.79,h:59.97,t:2,d:30},Scn094:{name:"\u041C\u0430\u0440\u0433\u0430\u0440\u0438\u0442\u043A\u0438",g:2,theme:"forest",prop:!0,thumb:"Scn094.webp",w:63.42,h:56.71,t:2,d:30},Scn095:{name:"\u0415\u0434\u0435\u043B\u0432\u0430\u0439\u0441",g:2,theme:"mountains",prop:!0,thumb:"Scn095.webp",w:63.18,h:62,t:2,d:30},Scn096:{name:"\u0418\u0440\u0438\u0441",g:5,theme:"river",prop:!0,thumb:"Scn096.webp",w:62.61,h:60.43,t:2,d:30},Scn097:{name:"\u041E\u0440\u0445\u0438\u0434\u0435\u0438",g:5,theme:"tropic",prop:!0,thumb:"Scn097.webp",w:63.79,h:57.71,t:2,d:30},Scn098:{name:"\u041F\u0443\u0441\u0442\u0438\u043D\u043D\u0430 \u0440\u043E\u0437\u0430",g:1,theme:"savanna",prop:!0,thumb:"Scn098.webp",w:62.61,h:56.43,t:2,d:30},Scn099:{name:"\u0412\u044A\u043B\u0448\u0435\u0431\u043D\u043E \u0446\u0432\u0435\u0442\u0435",g:7,theme:"guild",prop:!0,thumb:"Scn099.webp",w:63.79,h:61.98,t:2,d:30},Scn100:{name:"\u041C\u0438\u043D\u0437\u0443\u0445\u0430\u0440\u0438",g:3,theme:"birds",prop:!0,thumb:"Scn100.webp",w:63.79,h:59.71,t:2,d:30},Scn101:{name:"\u041F\u044F\u0441\u044A\u0447\u043D\u0430 \u0430\u0440\u043A\u0430",g:1,theme:"desert",prop:!0,thumb:"Scn101.webp",w:72.46,h:55.09,t:2,d:30},Scn102:{name:"\u0427\u0435\u0440\u0432\u0435\u043D \u043A\u0430\u043D\u044C\u043E\u043D",g:1,theme:"savanna",prop:!0,thumb:"Scn102.webp",w:75.63,h:55.07,t:2,d:30},Scn103:{name:"\u041C\u044A\u0445\u0435\u0441\u0442\u0430 \u043F\u0435\u0449\u0435\u0440\u0430",g:5,theme:"river",prop:!0,thumb:"Scn103.webp",w:78.81,h:55.07,t:2,d:30},Scn104:{name:"\u041F\u0435\u0449\u0435\u0440\u0430 \u043D\u0430 \u0434\u0438\u043D\u043E\u0437\u0430\u0432\u044A\u0440",g:6,theme:"dino",prop:!0,thumb:"Scn104.webp",w:81.99,h:55.07,t:2,d:30},Scn105:{name:"\u041B\u0435\u0434\u0435\u043D\u0430 \u0430\u0440\u043A\u0430",g:4,theme:"north",prop:!0,thumb:"Scn105.webp",w:72.46,h:55.07,t:2,d:30},Scn106:{name:"\u041C\u043E\u0440\u0441\u043A\u0430 \u043F\u0435\u0449\u0435\u0440\u0430",g:4,theme:"sea",prop:!0,thumb:"Scn106.webp",w:75.63,h:55.07,t:2,d:30},Scn107:{name:"\u041B\u0435\u0434\u043D\u0438\u043A\u043E\u0432 \u0442\u0443\u043D\u0435\u043B",g:4,theme:"south",prop:!0,thumb:"Scn107.webp",w:78.81,h:55.07,t:2,d:30},Scn108:{name:"\u0421\u043A\u0430\u043B\u043D\u0430 \u043F\u043E\u0440\u0442\u0430",g:2,theme:"mountains",prop:!0,thumb:"Scn108.webp",w:81.99,h:55.07,t:2,d:30},Scn109:{name:"\u041E\u0431\u0440\u0430\u0441\u043B\u0438 \u0440\u0443\u0438\u043D\u0438",g:5,theme:"tropic",prop:!0,thumb:"Scn109.webp",w:72.46,h:55.07,t:2,d:30},Scn110:{name:"\u041F\u043E\u0440\u0442\u0430\u043B \u043D\u0430 \u0441\u0435\u043D\u043A\u0438\u0442\u0435",g:7,theme:"guild",prop:!0,thumb:"Scn110.webp",w:75.63,h:57.94,t:2,d:30},Scn111:{name:"\u0410\u043C\u0435\u0442\u0438\u0441\u0442\u043E\u0432\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438",g:7,theme:"guild",prop:!0,thumb:"Scn111.webp",w:77.96,h:56.26,t:2,d:30},Scn112:{name:"\u0418\u0437\u0443\u043C\u0440\u0443\u0434\u0435\u043D\u0430 \u043C\u0438\u043D\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn112.webp",w:81.95,h:55.32,t:2,d:30},Scn113:{name:"\u0420\u0443\u0431\u0438\u043D\u0435\u043D\u0430 \u0436\u0438\u043B\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn113.webp",w:85.93,h:51.77,t:2,d:30},Scn114:{name:"\u041B\u0435\u0434\u0435\u043D\u0438 \u0438\u0433\u043B\u0438",g:4,theme:"north",prop:!0,thumb:"Scn114.webp",w:77.96,h:57.22,t:2,d:30},Scn115:{name:"\u0421\u0438\u043D \u043B\u0435\u0434\u043D\u0438\u043A",g:4,theme:"south",prop:!0,thumb:"Scn115.webp",w:81.95,h:55.41,t:2,d:30},Scn116:{name:"\u041F\u043B\u0430\u043D\u0438\u043D\u0441\u043A\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B",g:2,theme:"mountains",prop:!0,thumb:"Scn116.webp",w:85.93,h:51.93,t:2,d:30},Scn117:{name:"\u0421\u043E\u043B\u043D\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438",g:4,theme:"sea",prop:!0,thumb:"Scn117.webp",w:77.96,h:57.9,t:2,d:30},Scn118:{name:"\u041A\u0435\u0445\u043B\u0438\u0431\u0430\u0440\u0435\u043D\u0438 \u0441\u043A\u0430\u043B\u0438",g:6,theme:"dino",prop:!0,thumb:"Scn118.webp",w:81.95,h:53.55,t:2,d:30},Scn119:{name:"\u041F\u0443\u0441\u0442\u0438\u043D\u043D\u0438 \u043A\u0440\u0438\u0441\u0442\u0430\u043B\u0438",g:1,theme:"desert",prop:!0,thumb:"Scn119.webp",w:85.94,h:50.87,t:2,d:30},Scn120:{name:"\u041B\u0443\u043D\u0435\u043D \u043E\u0431\u0435\u043B\u0438\u0441\u043A",g:7,theme:"guild",prop:!0,thumb:"Scn120.webp",w:77.96,h:57.5,t:2,d:30},Scn121:{name:"\u0412\u044A\u0440\u0445\u043E\u0432\u0435 \u0431\u043B\u0438\u0437\u043D\u0430\u0446\u0438",g:2,theme:"mountains",prop:!0,thumb:"Scn121.webp",w:71.95,h:60,t:2,d:30},Scn122:{name:"\u0421\u043D\u0435\u0436\u0435\u043D \u0445\u0440\u0435\u0431\u0435\u0442",g:2,theme:"mountains",prop:!0,thumb:"Scn122.webp",w:75.94,h:58,t:2,d:30},Scn123:{name:"\u0417\u043B\u0430\u0442\u043D\u0438 \u0434\u044E\u043D\u0438",g:1,theme:"desert",prop:!0,thumb:"Scn123.webp",w:79.99,h:60.97,t:2,d:30},Scn124:{name:"\u041A\u0430\u043C\u0435\u043D\u043D\u043E \u043F\u043B\u0430\u0442\u043E",g:1,theme:"savanna",prop:!0,thumb:"Scn124.webp",w:77.95,h:54,t:2,d:30},Scn125:{name:"\u0414\u0438\u043C\u0435\u043D \u043A\u0440\u0430\u0442\u0435\u0440",g:6,theme:"dino",prop:!0,thumb:"Scn125.webp",w:73.96,h:60,t:2,d:30},Scn126:{name:"\u0417\u0435\u043B\u0435\u043D \u0432\u0443\u043B\u043A\u0430\u043D",g:5,theme:"tropic",prop:!0,thumb:"Scn126.webp",w:77.96,h:58,t:2,d:30},Scn127:{name:"\u041A\u0440\u0430\u0439\u0440\u0435\u0447\u043D\u0438 \u0445\u044A\u043B\u043C\u043E\u0432\u0435",g:5,theme:"river",prop:!0,thumb:"Scn127.webp",w:76,h:60.95,t:2,d:30},Scn128:{name:"\u041F\u043E\u043B\u044F\u0440\u043D\u0438 \u0432\u044A\u0440\u0445\u043E\u0432\u0435",g:4,theme:"north",prop:!0,thumb:"Scn128.webp",w:79.94,h:54,t:2,d:30},Scn129:{name:"\u0410\u0439\u0441\u0431\u0435\u0440\u0433 \u0441 \u0434\u0432\u0430 \u0432\u044A\u0440\u0445\u0430",g:4,theme:"south",prop:!0,thumb:"Scn129.webp",w:75.94,h:60,t:2,d:30},Scn130:{name:"\u0427\u0435\u0440\u043D\u0430\u0442\u0430 \u043F\u043B\u0430\u043D\u0438\u043D\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn130.webp",w:73.94,h:58,t:2,d:30},Scn131:{name:"\u0420\u0438\u0431\u0430\u0440\u0441\u043A\u0430 \u043B\u043E\u0434\u043A\u0430",g:4,theme:"sea",prop:!0,thumb:"Scn131.webp",w:81.95,h:59,t:2,d:30},Scn132:{name:"\u042F\u0445\u0442\u0430 \u0441 \u0434\u0432\u0435 \u043F\u043B\u0430\u0442\u043D\u0430",g:4,theme:"sea",prop:!0,thumb:"Scn132.webp",w:81.95,h:60,t:2,d:30},Scn133:{name:"\u041F\u0438\u0440\u0430\u0442\u0441\u043A\u0438 \u043A\u043E\u0440\u0430\u0431",g:4,theme:"sea",prop:!0,thumb:"Scn133.webp",w:81.95,h:60,t:2,d:30},Scn134:{name:"\u041B\u043E\u0434\u043A\u0430 \u0441 \u043A\u0430\u0431\u0438\u043D\u0430",g:5,theme:"river",prop:!0,thumb:"Scn134.webp",w:81.95,h:43,t:2,d:30},Scn135:{name:"\u0420\u0435\u0447\u0435\u043D \u043F\u0430\u0440\u0430\u0445\u043E\u0434",g:5,theme:"river",prop:!0,thumb:"Scn135.webp",w:81.95,h:56,t:2,d:30},Scn136:{name:"\u041B\u0435\u0434\u043E\u0440\u0430\u0437\u0431\u0438\u0432\u0430\u0447",g:4,theme:"south",prop:!0,thumb:"Scn136.webp",w:85.93,h:59.99,t:2,d:30},Scn137:{name:"\u041F\u043E\u043B\u044F\u0440\u0435\u043D \u043A\u043E\u0440\u0430\u0431",g:4,theme:"north",prop:!0,thumb:"Scn137.webp",w:81.95,h:56,t:2,d:30},Scn138:{name:"\u0414\u0436\u043E\u043D\u043A\u0430",g:5,theme:"tropic",prop:!0,thumb:"Scn138.webp",w:81.95,h:59,t:2,d:30},Scn139:{name:"\u041A\u043E\u0440\u0430\u0431 \u043D\u0430 \u043A\u0440\u0430\u043B\u044F",g:7,theme:"guild",prop:!0,thumb:"Scn139.webp",w:81.95,h:60,t:2,d:30},Scn140:{name:"\u0421\u043F\u0430\u0441\u0438\u0442\u0435\u043B\u0435\u043D \u043A\u0430\u0442\u0435\u0440",g:4,theme:"sea",prop:!0,thumb:"Scn140.webp",w:81.95,h:56,t:2,d:30},Scn141:{name:"\u041A\u0430\u0440\u0443\u0446\u0430 \u0441\u044A\u0441 \u0441\u0435\u043D\u043E",g:0,theme:"farm",prop:!0,thumb:"Scn141.webp",w:82.85,h:58.79,t:2,d:30},Scn142:{name:"\u0420\u0435\u043C\u0430\u0440\u043A\u0435 \u0441 \u0442\u0438\u043A\u0432\u0438",g:0,theme:"farm",prop:!0,thumb:"Scn142.webp",w:77.98,h:46.9,t:2,d:30},Scn143:{name:"\u041A\u0430\u043C\u0438\u043E\u043D \u0437\u0430 \u043C\u043B\u044F\u043A\u043E",g:0,theme:"farm",prop:!0,thumb:"Scn143.webp",w:78,h:42.99,t:2,d:30},Scn144:{name:"\u0427\u0435\u0440\u0432\u0435\u043D \u043F\u0438\u043A\u0430\u043F",g:0,theme:"farm",prop:!0,thumb:"Scn144.webp",w:77.98,h:40.99,t:2,d:30},Scn145:{name:"\u041F\u043B\u0430\u043D\u0438\u043D\u0441\u043A\u0438 \u0434\u0436\u0438\u043F",g:2,theme:"mountains",prop:!0,thumb:"Scn145.webp",w:83,h:40.99,t:2,d:30},Scn146:{name:"\u0421\u0430\u0444\u0430\u0440\u0438 \u0430\u0432\u0442\u043E\u0431\u0443\u0441",g:1,theme:"savanna",prop:!0,thumb:"Scn146.webp",w:77.98,h:51.99,t:2,d:30},Scn147:{name:"\u041A\u0435\u0440\u0432\u0430\u043D\u043D\u0430 \u043A\u0430\u0440\u0443\u0446\u0430",g:1,theme:"desert",prop:!0,thumb:"Scn147.webp",w:77.98,h:50.99,t:2,d:30},Scn148:{name:"\u041A\u0430\u043C\u0438\u043E\u043D \u0441 \u0442\u0440\u0443\u043F\u0438",g:2,theme:"forest",prop:!0,thumb:"Scn148.webp",w:77.98,h:58.79,t:2,d:30},Scn149:{name:"\u0411\u043E\u0439\u043D\u0430 \u043A\u043E\u043B\u0435\u0441\u043D\u0438\u0446\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn149.webp",w:77.98,h:41.99,t:2,d:30},Scn150:{name:"\u0412\u0435\u0440\u0438\u0436\u0435\u043D \u0441\u043D\u0435\u0433\u043E\u0440\u0438\u043D",g:4,theme:"north",prop:!0,thumb:"Scn150.webp",w:84.98,h:40.98,t:2,d:30},Scn151:{name:"\u041A\u0430\u043C\u0435\u043D\u0435\u043D \u0437\u0438\u0434",g:0,theme:"farm",prop:!0,thumb:"Scn151.webp",w:79.98,h:32.96,t:2,d:30},Scn152:{name:"\u0412\u0440\u0430\u0442\u0430 \u043D\u0430 \u043A\u043E\u0448\u0430\u0440\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn152.webp",w:87.98,h:52.97,t:2,d:30},Scn153:{name:"\u0413\u0440\u0430\u0434\u0438\u043D\u0441\u043A\u0430 \u043E\u0433\u0440\u0430\u0434\u0430",g:3,theme:"birds",prop:!0,thumb:"Scn153.webp",w:87.98,h:47.97,t:2,d:30},Scn154:{name:"\u0414\u044A\u0441\u0447\u0435\u043D \u043A\u0435\u0439",g:5,theme:"river",prop:!0,thumb:"Scn154.webp",w:88,h:32.97,t:2,d:30},Scn155:{name:"\u0414\u044A\u0440\u0432\u0435\u043D \u043F\u0430\u0440\u0430\u043F\u0435\u0442",g:2,theme:"mountains",prop:!0,thumb:"Scn155.webp",w:87.98,h:47.97,t:2,d:30},Scn156:{name:"\u041A\u0440\u0435\u043F\u043E\u0441\u0442\u043D\u0430 \u0441\u0442\u0435\u043D\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn156.webp",w:80,h:50.96,t:2,d:30},Scn157:{name:"\u0421\u0432\u044A\u0440\u0437\u0432\u0430\u0449\u0430 \u043F\u043E\u0440\u0442\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn157.webp",w:80,h:50.96,t:2,d:30},Scn158:{name:"\u0411\u0430\u043C\u0431\u0443\u043A\u043E\u0432\u0430 \u043E\u0433\u0440\u0430\u0434\u0430",g:5,theme:"tropic",prop:!0,thumb:"Scn158.webp",w:87.98,h:47.97,t:2,d:30},Scn159:{name:"\u0414\u044A\u0440\u0432\u0435\u043D\u0430 \u043F\u0430\u043B\u0438\u0441\u0430\u0434\u0430",g:6,theme:"dino",prop:!0,thumb:"Scn159.webp",w:87.98,h:52.97,t:2,d:30},Scn160:{name:"\u0412\u044A\u043B\u043D\u043E\u043B\u043E\u043C",g:4,theme:"sea",prop:!0,thumb:"Scn160.webp",w:82,h:37.96,t:2,d:30},Scn161:{name:"\u041C\u043E\u043D\u0441\u0442\u0435\u0440\u0430",g:5,theme:"tropic",prop:!0,thumb:"Scn161.webp",w:71.97,h:58.45,t:2,d:30},Scn162:{name:"\u041F\u0430\u043F\u0440\u0430\u0442",g:5,theme:"tropic",prop:!0,thumb:"Scn162.webp",w:77.7,h:54,t:2,d:30},Scn163:{name:"\u0413\u0438\u0433\u0430\u043D\u0442\u0441\u043A\u0430 \u043F\u0430\u043F\u0440\u0430\u0442",g:6,theme:"dino",prop:!0,thumb:"Scn163.webp",w:83.4,h:53.1,t:2,d:30},Scn164:{name:"\u0425\u0432\u043E\u0449",g:6,theme:"dino",prop:!0,thumb:"Scn164.webp",w:68.15,h:54.2,t:2,d:30},Scn165:{name:"\u0410\u0433\u0430\u0432\u0435",g:1,theme:"desert",prop:!0,thumb:"Scn165.webp",w:73.88,h:55.41,t:2,d:30},Scn166:{name:"\u0410\u043B\u043E\u0435",g:1,theme:"desert",prop:!0,thumb:"Scn166.webp",w:79.61,h:58.77,t:2,d:30},Scn167:{name:"\u041C\u043E\u0440\u0441\u043A\u0430 \u0442\u0440\u0435\u0432\u0430",g:4,theme:"sea",prop:!0,thumb:"Scn167.webp",w:68.16,h:55.61,t:2,d:30},Scn168:{name:"\u0422\u0440\u044A\u0441\u0442\u0438\u043A\u0430",g:5,theme:"river",prop:!0,thumb:"Scn168.webp",w:66.87,h:57.92,t:2,d:30},Scn169:{name:"\u0421\u0443\u0445\u0430 \u0442\u0440\u0435\u0432\u0430",g:1,theme:"savanna",prop:!0,thumb:"Scn169.webp",w:79.61,h:59.4,t:2,d:30},Scn170:{name:"\u041B\u0443\u043D\u043D\u0438 \u043B\u0438\u0441\u0442\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn170.webp",w:71.97,h:58.62,t:2,d:30},Scn171:{name:"\u041A\u0430\u043A\u0442\u0443\u0441 \u0441\u0430\u0433\u0443\u0430\u0440\u043E",g:1,theme:"desert",prop:!0,thumb:"Scn171.webp",w:59.98,h:57.98,t:2,d:30},Scn172:{name:"\u0426\u044A\u0444\u043D\u0430\u043B \u043A\u0430\u043A\u0442\u0443\u0441",g:1,theme:"desert",prop:!0,thumb:"Scn172.webp",w:63.98,h:58,t:2,d:30},Scn173:{name:"\u0413\u0440\u0443\u043F\u0430 \u043A\u0430\u043A\u0442\u0443\u0441\u0438",g:1,theme:"desert",prop:!0,thumb:"Scn173.webp",w:64,h:57.98,t:2,d:30},Scn174:{name:"\u0427\u0435\u0440\u0432\u0435\u043D \u043A\u043E\u0440\u0430\u043B",g:4,theme:"sea",prop:!0,thumb:"Scn174.webp",w:80.32,h:58.96,t:2,d:30},Scn175:{name:"\u0415\u043B\u0435\u043D\u043E\u0432 \u043A\u043E\u0440\u0430\u043B",g:4,theme:"sea",prop:!0,thumb:"Scn175.webp",w:82.32,h:58.96,t:2,d:30},Scn176:{name:"\u0412\u0438\u043E\u043B\u0435\u0442\u043E\u0432 \u043A\u043E\u0440\u0430\u043B",g:4,theme:"sea",prop:!0,thumb:"Scn176.webp",w:84.31,h:58.98,t:2,d:30},Scn177:{name:"\u041E\u0433\u0440\u043E\u043C\u043D\u043E \u0430\u043B\u043E\u0435",g:5,theme:"tropic",prop:!0,thumb:"Scn177.webp",w:74.32,h:58.98,t:2,d:30},Scn178:{name:"\u041F\u0440\u0430\u0438\u0441\u0442\u043E\u0440\u0438\u0447\u0435\u0441\u043A\u0438 \u043A\u043E\u0440\u0430\u043B",g:6,theme:"dino",prop:!0,thumb:"Scn178.webp",w:76.32,h:58.96,t:2,d:30},Scn179:{name:"\u0412\u043A\u0430\u043C\u0435\u043D\u0435\u043D\u043E \u0434\u044A\u0440\u0432\u043E",g:7,theme:"guild",prop:!0,thumb:"Scn179.webp",w:78.31,h:58.98,t:2,d:30},Scn180:{name:"\u0417\u0430\u0441\u043D\u0435\u0436\u0435\u043D\u0430 \u0432\u044A\u0440\u0431\u0430",g:4,theme:"north",prop:!0,thumb:"Scn180.webp",w:80.32,h:58.98,t:2,d:30},Scn181:{name:"\u0421\u0430\u043D\u0434\u044A\u0446\u0438 \u0441 \u044F\u0431\u044A\u043B\u043A\u0438",g:0,theme:"farm",prop:!0,thumb:"Scn181.webp",w:66,h:40.99,t:2,d:30},Scn182:{name:"\u041A\u043E\u0448\u043D\u0438\u0446\u0430 \u0441 \u043C\u043E\u0440\u043A\u043E\u0432\u0438",g:0,theme:"farm",prop:!0,thumb:"Scn182.webp",w:66,h:42.81,t:2,d:30},Scn183:{name:"\u041A\u0443\u043F\u0447\u0438\u043D\u0430 \u0434\u044A\u0440\u0432\u0430",g:0,theme:"farm",prop:!0,thumb:"Scn183.webp",w:66,h:45.99,t:2,d:30},Scn184:{name:"\u041C\u0430\u043D\u0430\u0442\u0430\u0440\u043A\u0438",g:2,theme:"forest",prop:!0,thumb:"Scn184.webp",w:79.98,h:47.98,t:2,d:30},Scn185:{name:"\u041C\u0443\u0445\u043E\u043C\u043E\u0440\u043A\u0438",g:2,theme:"forest",prop:!0,thumb:"Scn185.webp",w:79.98,h:48,t:2,d:30},Scn186:{name:"\u0413\u043D\u0435\u0437\u0434\u043E \u0441 \u0442\u0440\u0438 \u044F\u0439\u0446\u0430",g:3,theme:"birds",prop:!0,thumb:"Scn186.webp",w:66,h:49.98,t:2,d:30},Scn187:{name:"\u0418\u0437\u043B\u044E\u043F\u0432\u0430\u0449\u043E \u0441\u0435 \u044F\u0439\u0446\u0435",g:6,theme:"dino",prop:!0,thumb:"Scn187.webp",w:66,h:55.99,t:2,d:30},Scn188:{name:"\u0421\u0430\u043D\u0434\u044A\u043A \u0441\u044A\u0441 \u0437\u043B\u0430\u0442\u043E",g:7,theme:"guild",prop:!0,thumb:"Scn188.webp",w:66,h:40.99,t:2,d:30},Scn189:{name:"\u041A\u0440\u0430\u043B\u0441\u043A\u0438 \u0449\u0438\u0442",g:7,theme:"guild",prop:!0,thumb:"Scn189.webp",w:51.74,h:53.87,t:2,d:30},Scn190:{name:"\u041A\u0443\u043F\u0447\u0438\u043D\u0430 \u043C\u0438\u0434\u0438",g:4,theme:"sea",prop:!0,thumb:"Scn190.webp",w:66,h:45.17,t:2,d:30},Scn191:{name:"\u0411\u0435\u0434\u0443\u0438\u043D\u0441\u043A\u0430 \u0448\u0430\u0442\u0440\u0430",g:1,theme:"desert",prop:!0,thumb:"Scn191.webp",w:77.89,h:56.98,t:2,d:30},Scn192:{name:"\u0421\u0430\u0444\u0430\u0440\u0438 \u043F\u0430\u043B\u0430\u0442\u043A\u0430",g:1,theme:"savanna",prop:!0,thumb:"Scn192.webp",w:67.9,h:53.98,t:2,d:30},Scn193:{name:"\u0410\u043B\u043F\u0438\u0439\u0441\u043A\u0430 \u043F\u0430\u043B\u0430\u0442\u043A\u0430",g:2,theme:"mountains",prop:!0,thumb:"Scn193.webp",w:88.44,h:50.97,t:2,d:30},Scn194:{name:"\u0420\u0438\u0446\u0430\u0440\u0441\u043A\u0438 \u043F\u0430\u0432\u0438\u043B\u0438\u043E\u043D",g:7,theme:"guild",prop:!0,thumb:"Scn194.webp",w:67.96,h:60.98,t:2,d:30},Scn195:{name:"\u0428\u0430\u0442\u0440\u0430 \u043D\u0430 \u0430\u043B\u0445\u0438\u043C\u0438\u043A\u0430",g:7,theme:"guild",prop:!0,thumb:"Scn195.webp",w:77.95,h:60.98,t:2,d:30},Scn196:{name:"\u041D\u0430\u0443\u0447\u0435\u043D \u043A\u0443\u043F\u043E\u043B",g:4,theme:"south",prop:!0,thumb:"Scn196.webp",w:68,h:46.99,t:2,d:30},Scn197:{name:"\u0421\u043D\u0435\u0436\u0435\u043D \u0437\u0430\u0441\u043B\u043E\u043D",g:4,theme:"north",prop:!0,thumb:"Scn197.webp",w:78,h:51.99,t:2,d:30},Scn198:{name:"\u041D\u0430\u0432\u0435\u0441 \u0437\u0430 \u043D\u0430\u0431\u043B\u044E\u0434\u0435\u043D\u0438\u0435",g:3,theme:"birds",prop:!0,thumb:"Scn198.webp",w:67.9,h:47.96,t:2,d:30},Scn199:{name:"\u0413\u043E\u0440\u0441\u043A\u0438 \u0431\u0438\u0432\u0430\u043A",g:2,theme:"forest",prop:!0,thumb:"Scn199.webp",w:88.47,h:56.96,t:2,d:30},Scn200:{name:"\u0421\u043B\u0430\u043C\u0435\u043D\u0430 \u043A\u043E\u043B\u0438\u0431\u0430",g:5,theme:"tropic",prop:!0,thumb:"Scn200.webp",w:67.92,h:53.93,t:2,d:30}},yn={farm:{name:"\u0424\u0435\u0440\u043C\u0430\u0442\u0430",color:"bcca84",slots:["Stable","Barn","Farm","Apple","Kon","Krava",null,"Coop","Gate",null,"Tractor","Kokoshka"],related:["Stable","Barn","Farm","Apple","Kon","Krava","Coop","Gate","Tractor","Kokoshka","Hay","Well","Hill","Petel","Patitsa","Gaska","Puyak","Kuche","Kote","Magare","Prase","Koza","Ovtsa","Alpaka","Zayche","Mishka","Hamster","MorskoPrase","Porche","Shtarkel","WildVKote","WildVKuche","WildVKon","WildVMagare","WildVKrava","WildVOvtsa","WildVKoza","WildVPrase","WildVAlpaka","WildVHamster","WildVMishka","WildVPatitsa","WildVKokoshka","WildVPetel","WildVMorskoPrase","WildVPorche","WildVGaska","WildVPuyak","WildVShtarkel","Scn051","Scn052","Scn053","Scn054","Scn055","Scn064","Scn065","Scn073","Scn074","Scn091","Scn093","Scn141","Scn142","Scn143","Scn144","Scn151","Scn152","Scn181","Scn182","Scn183"],g:0},savanna:{name:"\u0421\u0430\u0432\u0430\u043D\u0430",color:"e1bc77",slots:["Baobab","Ranger","Acacia","Kopje","Zhiraf",null,"Slonche","Zebra","Safari","Gazela","Oasis",null],related:["Baobab","Ranger","Acacia","Kopje","Zhiraf","Slonche","Zebra","Safari","Gazela","Oasis","Lav","Leopard","Hiena","Gepard","Nosorog","Hipopotam","Bizon","Palm","WildVSlonche","WildVZebra","WildVZhiraf","WildVNosorog","WildVHipopotam","WildVGazela","WildVBizon","WildVGepard","WildVLav","WildVHiena","WildVLeopard","Scn078","Scn098","Scn102","Scn124","Scn146","Scn169","Scn192"],g:1},desert:{name:"\u041E\u0430\u0437\u0438\u0441",color:"ebcc92",slots:["Palm","Kopje",null,"Ranger","Kamila",null,"Palm","Safari","Hill","Fenek","Oasis",null],related:["Palm","Kopje","Ranger","Kamila","Safari","Hill","Fenek","Oasis","Armadilo","Acacia","WildVKamila","WildVFenek","WildVArmadilo","Scn066","Scn101","Scn119","Scn123","Scn147","Scn165","Scn166","Scn171","Scn172","Scn173","Scn191"],g:1},forest:{name:"\u0413\u043E\u0440\u0441\u043A\u0430 \u043F\u043E\u043B\u044F\u043D\u0430",color:"aac586",slots:["Pine","Cabin","Oak","Birch","Elen",null,"Kateritsa","Lisitsa","Mushroom","Taralezh",null,"Hill"],related:["Pine","Cabin","Oak","Birch","Elen","Kateritsa","Lisitsa","Mushroom","Taralezh","Hill","Zayche","Buhal","Ohlyuv","Kartitsa","DivoPrase","Enot","Skunks","Yazovets","Valk","Mechka","Los","Ris","Cascade","Mountain","WildFox","WildLynx","WildHare","WildSquirrel","WildWolf","WildVOhlyuv","WildVElen","WildVLos","WildVYazovets","WildVSkunks","WildVDivoPrase","WildVMechka","WildVEnot","WildVKartitsa","Scn057","Scn071","Scn072","Scn076","Scn083","Scn084","Scn094","Scn148","Scn184","Scn185","Scn199"],g:2},mountains:{name:"\u0412 \u043F\u043B\u0430\u043D\u0438\u043D\u0430\u0442\u0430",color:"b4c6a0",slots:["Mountain","Pine","Crags","Cabin","Mechka",null,"Cascade","Orel","Marmot","Bank",null,"Ris"],related:["Mountain","Pine","Crags","Cabin","Mechka","Cascade","Orel","Marmot","Bank","Ris","Los","Valk","Elen","Snowfir","Birch","WildIrbis","WildEagle","WildVElen","WildVLos","WildVMechka","WildVMarmot","Scn056","Scn067","Scn081","Scn082","Scn085","Scn086","Scn095","Scn108","Scn116","Scn121","Scn122","Scn145","Scn155","Scn193"],g:2},birds:{name:"\u041F\u0442\u0438\u0447\u0430 \u0433\u0440\u0430\u0434\u0438\u043D\u0430",color:"c3d898",slots:["Tower","Birch","Birdhut","Pine","Kalvach","Feeder",null,"Buhal","Nest",null,"Chervenogrudka","Hill"],related:["Tower","Birch","Birdhut","Pine","Kalvach","Feeder","Buhal","Nest","Chervenogrudka","Hill","Shtarkel","Gaska","Patitsa","Puyak","Petel","Kokoshka","Crags","Willow","Zemerodno","WildOwl","WildVPatitsa","WildVKokoshka","WildVPetel","WildVChervenogrudka","WildVKalvach","WildVGaska","WildVPuyak","WildVZemerodno","WildVShtarkel","Scn075","Scn089","Scn092","Scn100","Scn153","Scn186","Scn198"],g:3},sea:{name:"\u041C\u043E\u0440\u0441\u043A\u0438 \u0431\u0440\u044F\u0433",color:"80cdd5",slots:["Beacon","Crags","Palm","Kit","Delfin","Reef",null,"Akula","Coral","RibaKloun","Kelp",null],related:["Beacon","Crags","Palm","Kit","Delfin","Reef","Akula","Coral","RibaKloun","Kelp","Hirurg","RibaBalon","Ribka","Kosatka","Pelikan","Tupik","WildVRibka","WildVKit","WildVTupik","WildVDelfin","WildVKosatka","WildVAkula","WildVRibaKloun","WildVRibaBalon","WildVPelikan","WildVHirurg","Scn070","Scn106","Scn117","Scn131","Scn132","Scn133","Scn140","Scn160","Scn167","Scn174","Scn175","Scn176","Scn190"],g:4},north:{name:"\u0410\u0440\u043A\u0442\u0438\u043A\u0430",color:"c9e6ef",slots:["Mountain","Igloo","Snowfir","Iceberg","SeverenElen",null,"ByalaMechka","Morzh","Tyulen","Reef",null,"Narval"],related:["Mountain","Igloo","Snowfir","Iceberg","SeverenElen","ByalaMechka","Morzh","Tyulen","Reef","Narval","Beluga","Kosatka","Tupik","Beacon","WildBear","WildVTupik","WildVKosatka","WildVTyulen","WildVMorzh","WildVSeverenElen","WildVNarval","WildVBeluga","Scn059","Scn087","Scn105","Scn114","Scn128","Scn137","Scn150","Scn180","Scn197"],g:4},south:{name:"\u0410\u043D\u0442\u0430\u0440\u043A\u0442\u0438\u043A\u0430",color:"bcdfea",slots:["Mountain","Iceberg",null,"Crags","Tyulen",null,"Pingvin","Iceberg","Reef","Pingvin",null,"Kosatka"],related:["Mountain","Iceberg","Crags","Tyulen","Pingvin","Reef","Kosatka","Kit","Kelp","WildVPingvin","WildVKit","WildVKosatka","WildVTyulen","Scn068","Scn107","Scn115","Scn129","Scn136","Scn196"],g:4},river:{name:"\u041A\u0440\u0430\u0439 \u0440\u0435\u043A\u0430\u0442\u0430",color:"9fcdc0",slots:["Willow","Bridge","Reeds","Tower","Shtarkel",null,"Bobar","Patitsa","Bank","Zhaba","Lily",null],related:["Willow","Bridge","Reeds","Tower","Shtarkel","Bobar","Patitsa","Bank","Zhaba","Lily","Kostenurka","Salamandar","Zemerodno","Pelikan","Flamingo","Vidra","Lebed","Krokodil","Kapibara","Gaska","Cascade","WildVKostenurka","WildVKapibara","WildVBobar","WildVVidra","WildVPatitsa","WildVFlamingo","WildVLebed","WildVZhaba","WildVKrokodil","WildVGaska","WildVZemerodno","WildVPelikan","WildVShtarkel","WildVSalamandar","Scn058","Scn079","Scn096","Scn103","Scn127","Scn134","Scn135","Scn154","Scn168"],g:5},tropic:{name:"\u0422\u0440\u043E\u043F\u0438\u0447\u0435\u0441\u043A\u0430 \u0433\u043E\u0440\u0430",color:"8cbd89",slots:["Bamboo","Temple","Jungle","Cascade","Tukan",null,"Gorila","Hameleon","Bank",null,"Iguana","Lily"],related:["Bamboo","Temple","Jungle","Cascade","Tukan","Gorila","Hameleon","Bank","Iguana","Lily","Okapi","Tapir","Tigar","Leopard","Koala","Panda","ChervenaPanda","Maymuna","Lemur","Lenivets","Papagal","Kakadu","Krokodil","Palm","Reeds","WildTiger","WildVChervenaPanda","WildVPanda","WildVKoala","WildVMaymuna","WildVLemur","WildVLenivets","WildVTukan","WildVPapagal","WildVKrokodil","WildVOkapi","WildVLeopard","WildVTapir","WildVGorila","WildVKakadu","WildVHameleon","WildVIguana","Scn069","Scn077","Scn097","Scn109","Scn126","Scn138","Scn158","Scn161","Scn162","Scn177","Scn200"],g:5},dino:{name:"\u041F\u0440\u0435\u0434\u0438 \u043C\u0438\u043B\u0438\u043E\u043D\u0438 \u0433\u043E\u0434\u0438\u043D\u0438",color:"c2b17b",slots:["Araucaria","Volcano","Granite","Cycad","Brahio",null,"Trikera","Stego","Camp","DinoNest",null,"Ankilo"],related:["Araucaria","Volcano","Granite","Cycad","Brahio","Trikera","Stego","Camp","DinoNest","Ankilo","Para","Cascade","WildVStego","WildVTrikera","WildVBrahio","WildVAnkilo","WildVPara","Scn090","Scn104","Scn118","Scn125","Scn159","Scn163","Scn164","Scn178","Scn187"],g:6},guild:{name:"\u041F\u0430\u0437\u0438\u0442\u0435\u043B\u0438 \u043D\u0430 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0442\u0430",color:"a0bc9b",slots:["GuardFalcon","GuardDragon","GuardLion","GuardFox","GuardRhino","GuardWolf","GuardTiger","GuardBear","GuardBoar",null,null,"GuardTurtle"],related:["GuardLion","GuardBoar","GuardDragon","GuardWolf","GuardFalcon","GuardRhino","GuardBear","GuardFox","GuardTurtle","GuardTiger","Tower","Gate","Mountain","Crags","Bridge","Pine","GuardVRibka","GuardVKote","GuardVSlonche","GuardVKostenurka","GuardVPingvin","GuardVKit","GuardVOhlyuv","GuardVKuche","GuardVKon","GuardVMagare","GuardVKrava","GuardVOvtsa","GuardVKoza","GuardVPrase","GuardVAlpaka","GuardVHamster","GuardVMishka","GuardVZebra","GuardVZhiraf","GuardVNosorog","GuardVHipopotam","GuardVKamila","GuardVGazela","GuardVBizon","GuardVGepard","GuardVLav","GuardVKapibara","GuardVElen","GuardVLos","GuardVYazovets","GuardVSkunks","GuardVBobar","GuardVChervenaPanda","GuardVDivoPrase","GuardVPanda","GuardVKoala","GuardVMaymuna","GuardVMechka","GuardVLemur","GuardVLenivets","GuardVEnot","GuardVVidra","GuardVPatitsa","GuardVKokoshka","GuardVPetel","GuardVFlamingo","GuardVTukan","GuardVPapagal","GuardVTupik","GuardVChervenogrudka","GuardVKalvach","GuardVLebed","GuardVDelfin","GuardVKosatka","GuardVAkula","GuardVRibaKloun","GuardVRibaBalon","GuardVTyulen","GuardVMorzh","GuardVZhaba","GuardVKrokodil","GuardVStego","GuardVTrikera","GuardVMorskoPrase","GuardVPorche","GuardVGaska","GuardVPuyak","GuardVHiena","GuardVOkapi","GuardVFenek","GuardVLeopard","GuardVArmadilo","GuardVTapir","GuardVKartitsa","GuardVMarmot","GuardVGorila","GuardVZemerodno","GuardVPelikan","GuardVShtarkel","GuardVKakadu","GuardVSeverenElen","GuardVNarval","GuardVHirurg","GuardVBeluga","GuardVHameleon","GuardVIguana","GuardVSalamandar","GuardVBrahio","GuardVAnkilo","GuardVPara","Scn060","Scn061","Scn062","Scn063","Scn080","Scn088","Scn099","Scn110","Scn111","Scn112","Scn113","Scn120","Scn130","Scn139","Scn149","Scn156","Scn157","Scn170","Scn179","Scn188","Scn189","Scn194","Scn195"],g:7}},Vu=["\u0423 \u0434\u043E\u043C\u0430 \u0438 \u0432\u044A\u0432 \u0444\u0435\u0440\u043C\u0430\u0442\u0430","\u0421\u0430\u0432\u0430\u043D\u0430 \u0438 \u0441\u0442\u0435\u043F","\u0413\u043E\u0440\u0438 \u0438 \u043F\u043B\u0430\u043D\u0438\u043D\u0438","\u041F\u0442\u0438\u0446\u0438","\u041C\u043E\u0440\u0435\u0442\u0430 \u0438 \u043F\u043E\u043B\u044F\u0440\u043D\u0438 \u0437\u0435\u043C\u0438","\u0412\u043B\u0435\u0447\u0443\u0433\u0438 \u0438 \u0437\u0435\u043C\u043D\u043E\u0432\u043E\u0434\u043D\u0438","\u0414\u0438\u043D\u043E\u0437\u0430\u0432\u0440\u0438","\u041F\u0430\u0437\u0438\u0442\u0435\u043B\u0438 \u043D\u0430 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0442\u0430"];var ac=[[[0,0],[104,0],[104,28],[103.7,28.7],[102.9,29],[101.6,28.55],[101.536,28.562],[100.878,28.301],[100.193,28.12],[99.492,28.02],[98.784,28.004],[98.08,28.071],[97.388,28.221],[96.718,28.451],[96.08,28.758],[95.483,29.139],[94.935,29.587],[94.444,30.096],[94.015,30.66],[93.657,31.271],[93.372,31.919],[93.167,32.596],[93.042,33.293],[93,34],[93.042,34.707],[93.167,35.404],[93.372,36.081],[93.657,36.729],[94.015,37.34],[94.444,37.904],[94.935,38.413],[95.483,38.861],[96.08,39.242],[96.718,39.549],[97.388,39.779],[98.08,39.929],[98.784,39.996],[99.492,39.98],[100.193,39.88],[100.878,39.699],[101.536,39.438],[102.9,39],[103.7,39.3],[104,40],[104,68],[58,68],[57.3,68.3],[57,69.1],[57.438,70.464],[57.699,71.122],[57.88,71.807],[57.98,72.508],[57.996,73.216],[57.929,73.92],[57.779,74.612],[57.549,75.282],[57.242,75.92],[56.861,76.517],[56.413,77.065],[55.904,77.556],[55.34,77.985],[54.729,78.343],[54.081,78.628],[53.404,78.833],[52.707,78.958],[52,79],[51.293,78.958],[50.596,78.833],[49.919,78.628],[49.271,78.343],[48.66,77.985],[48.096,77.556],[47.587,77.065],[47.139,76.517],[46.758,75.92],[46.451,75.282],[46.221,74.612],[46.071,73.92],[46.004,73.216],[46.02,72.508],[46.12,71.807],[46.301,71.122],[46.562,70.464],[46.55,70.4],[47,69.1],[46.7,68.3],[46,68],[0,68]],[[104,0],[208,0],[208,28],[207.7,28.7],[206.9,29],[205.6,28.55],[205.536,28.562],[204.878,28.301],[204.193,28.12],[203.492,28.02],[202.784,28.004],[202.08,28.071],[201.388,28.221],[200.718,28.451],[200.08,28.758],[199.483,29.139],[198.935,29.587],[198.444,30.096],[198.015,30.66],[197.657,31.271],[197.372,31.919],[197.167,32.596],[197.042,33.293],[197,34],[197.042,34.707],[197.167,35.404],[197.372,36.081],[197.657,36.729],[198.015,37.34],[198.444,37.904],[198.935,38.413],[199.483,38.861],[200.08,39.242],[200.718,39.549],[201.388,39.779],[202.08,39.929],[202.784,39.996],[203.492,39.98],[204.193,39.88],[204.878,39.699],[205.536,39.438],[206.9,39],[207.7,39.3],[208,40],[208,68],[162,68],[161.3,68.3],[161,69.1],[161.438,70.464],[161.699,71.122],[161.88,71.807],[161.98,72.508],[161.996,73.216],[161.929,73.92],[161.779,74.612],[161.549,75.282],[161.242,75.92],[160.861,76.517],[160.413,77.065],[159.904,77.556],[159.34,77.985],[158.729,78.343],[158.081,78.628],[157.404,78.833],[156.707,78.958],[156,79],[155.293,78.958],[154.596,78.833],[153.919,78.628],[153.271,78.343],[152.66,77.985],[152.096,77.556],[151.587,77.065],[151.139,76.517],[150.758,75.92],[150.451,75.282],[150.221,74.612],[150.071,73.92],[150.004,73.216],[150.02,72.508],[150.12,71.807],[150.301,71.122],[150.562,70.464],[150.55,70.4],[151,69.1],[150.7,68.3],[150,68],[104,68],[104,40],[103.7,39.3],[102.9,39],[101.536,39.438],[100.878,39.699],[100.193,39.88],[99.492,39.98],[98.784,39.996],[98.08,39.929],[97.388,39.779],[96.718,39.549],[96.08,39.242],[95.483,38.861],[94.935,38.413],[94.444,37.904],[94.015,37.34],[93.657,36.729],[93.372,36.081],[93.167,35.404],[93.042,34.707],[93,34],[93.042,33.293],[93.167,32.596],[93.372,31.919],[93.657,31.271],[94.015,30.66],[94.444,30.096],[94.935,29.587],[95.483,29.139],[96.08,28.758],[96.718,28.451],[97.388,28.221],[98.08,28.071],[98.784,28.004],[99.492,28.02],[100.193,28.12],[100.878,28.301],[101.536,28.562],[101.6,28.55],[102.9,29],[103.7,28.7],[104,28]],[[208,0],[312,0],[312,28],[311.7,28.7],[310.9,29],[309.6,28.55],[309.536,28.562],[308.878,28.301],[308.193,28.12],[307.492,28.02],[306.784,28.004],[306.08,28.071],[305.388,28.221],[304.718,28.451],[304.08,28.758],[303.483,29.139],[302.935,29.587],[302.444,30.096],[302.015,30.66],[301.657,31.271],[301.372,31.919],[301.167,32.596],[301.042,33.293],[301,34],[301.042,34.707],[301.167,35.404],[301.372,36.081],[301.657,36.729],[302.015,37.34],[302.444,37.904],[302.935,38.413],[303.483,38.861],[304.08,39.242],[304.718,39.549],[305.388,39.779],[306.08,39.929],[306.784,39.996],[307.492,39.98],[308.193,39.88],[308.878,39.699],[309.536,39.438],[310.9,39],[311.7,39.3],[312,40],[312,68],[266,68],[265.3,68.3],[265,69.1],[265.438,70.464],[265.699,71.122],[265.88,71.807],[265.98,72.508],[265.996,73.216],[265.929,73.92],[265.779,74.612],[265.549,75.282],[265.242,75.92],[264.861,76.517],[264.413,77.065],[263.904,77.556],[263.34,77.985],[262.729,78.343],[262.081,78.628],[261.404,78.833],[260.707,78.958],[260,79],[259.293,78.958],[258.596,78.833],[257.919,78.628],[257.271,78.343],[256.66,77.985],[256.096,77.556],[255.587,77.065],[255.139,76.517],[254.758,75.92],[254.451,75.282],[254.221,74.612],[254.071,73.92],[254.004,73.216],[254.02,72.508],[254.12,71.807],[254.301,71.122],[254.562,70.464],[254.55,70.4],[255,69.1],[254.7,68.3],[254,68],[208,68],[208,40],[207.7,39.3],[206.9,39],[205.536,39.438],[204.878,39.699],[204.193,39.88],[203.492,39.98],[202.784,39.996],[202.08,39.929],[201.388,39.779],[200.718,39.549],[200.08,39.242],[199.483,38.861],[198.935,38.413],[198.444,37.904],[198.015,37.34],[197.657,36.729],[197.372,36.081],[197.167,35.404],[197.042,34.707],[197,34],[197.042,33.293],[197.167,32.596],[197.372,31.919],[197.657,31.271],[198.015,30.66],[198.444,30.096],[198.935,29.587],[199.483,29.139],[200.08,28.758],[200.718,28.451],[201.388,28.221],[202.08,28.071],[202.784,28.004],[203.492,28.02],[204.193,28.12],[204.878,28.301],[205.536,28.562],[205.6,28.55],[206.9,29],[207.7,28.7],[208,28]],[[312,0],[416,0],[416,68],[370,68],[369.3,68.3],[369,69.1],[369.438,70.464],[369.699,71.122],[369.88,71.807],[369.98,72.508],[369.996,73.216],[369.929,73.92],[369.779,74.612],[369.549,75.282],[369.242,75.92],[368.861,76.517],[368.413,77.065],[367.904,77.556],[367.34,77.985],[366.729,78.343],[366.081,78.628],[365.404,78.833],[364.707,78.958],[364,79],[363.293,78.958],[362.596,78.833],[361.919,78.628],[361.271,78.343],[360.66,77.985],[360.096,77.556],[359.587,77.065],[359.139,76.517],[358.758,75.92],[358.451,75.282],[358.221,74.612],[358.071,73.92],[358.004,73.216],[358.02,72.508],[358.12,71.807],[358.301,71.122],[358.562,70.464],[358.55,70.4],[359,69.1],[358.7,68.3],[358,68],[312,68],[312,40],[311.7,39.3],[310.9,39],[309.536,39.438],[308.878,39.699],[308.193,39.88],[307.492,39.98],[306.784,39.996],[306.08,39.929],[305.388,39.779],[304.718,39.549],[304.08,39.242],[303.483,38.861],[302.935,38.413],[302.444,37.904],[302.015,37.34],[301.657,36.729],[301.372,36.081],[301.167,35.404],[301.042,34.707],[301,34],[301.042,33.293],[301.167,32.596],[301.372,31.919],[301.657,31.271],[302.015,30.66],[302.444,30.096],[302.935,29.587],[303.483,29.139],[304.08,28.758],[304.718,28.451],[305.388,28.221],[306.08,28.071],[306.784,28.004],[307.492,28.02],[308.193,28.12],[308.878,28.301],[309.536,28.562],[309.6,28.55],[310.9,29],[311.7,28.7],[312,28]],[[0,68],[46,68],[46.7,68.3],[47,69.1],[46.55,70.4],[46.562,70.464],[46.301,71.122],[46.12,71.807],[46.02,72.508],[46.004,73.216],[46.071,73.92],[46.221,74.612],[46.451,75.282],[46.758,75.92],[47.139,76.517],[47.587,77.065],[48.096,77.556],[48.66,77.985],[49.271,78.343],[49.919,78.628],[50.596,78.833],[51.293,78.958],[52,79],[52.707,78.958],[53.404,78.833],[54.081,78.628],[54.729,78.343],[55.34,77.985],[55.904,77.556],[56.413,77.065],[56.861,76.517],[57.242,75.92],[57.549,75.282],[57.779,74.612],[57.929,73.92],[57.996,73.216],[57.98,72.508],[57.88,71.807],[57.699,71.122],[57.438,70.464],[57,69.1],[57.3,68.3],[58,68],[104,68],[104,96],[103.7,96.7],[102.9,97],[101.6,96.55],[101.536,96.562],[100.878,96.301],[100.193,96.12],[99.492,96.02],[98.784,96.004],[98.08,96.071],[97.388,96.221],[96.718,96.451],[96.08,96.758],[95.483,97.139],[94.935,97.587],[94.444,98.096],[94.015,98.66],[93.657,99.271],[93.372,99.919],[93.167,100.596],[93.042,101.293],[93,102],[93.042,102.707],[93.167,103.404],[93.372,104.081],[93.657,104.729],[94.015,105.34],[94.444,105.904],[94.935,106.413],[95.483,106.861],[96.08,107.242],[96.718,107.549],[97.388,107.779],[98.08,107.929],[98.784,107.996],[99.492,107.98],[100.193,107.88],[100.878,107.699],[101.536,107.438],[102.9,107],[103.7,107.3],[104,108],[104,136],[58,136],[57.3,136.3],[57,137.1],[57.438,138.464],[57.699,139.122],[57.88,139.807],[57.98,140.508],[57.996,141.216],[57.929,141.92],[57.779,142.612],[57.549,143.282],[57.242,143.92],[56.861,144.517],[56.413,145.065],[55.904,145.556],[55.34,145.985],[54.729,146.343],[54.081,146.628],[53.404,146.833],[52.707,146.958],[52,147],[51.293,146.958],[50.596,146.833],[49.919,146.628],[49.271,146.343],[48.66,145.985],[48.096,145.556],[47.587,145.065],[47.139,144.517],[46.758,143.92],[46.451,143.282],[46.221,142.612],[46.071,141.92],[46.004,141.216],[46.02,140.508],[46.12,139.807],[46.301,139.122],[46.562,138.464],[46.55,138.4],[47,137.1],[46.7,136.3],[46,136],[0,136]],[[104,68],[150,68],[150.7,68.3],[151,69.1],[150.55,70.4],[150.562,70.464],[150.301,71.122],[150.12,71.807],[150.02,72.508],[150.004,73.216],[150.071,73.92],[150.221,74.612],[150.451,75.282],[150.758,75.92],[151.139,76.517],[151.587,77.065],[152.096,77.556],[152.66,77.985],[153.271,78.343],[153.919,78.628],[154.596,78.833],[155.293,78.958],[156,79],[156.707,78.958],[157.404,78.833],[158.081,78.628],[158.729,78.343],[159.34,77.985],[159.904,77.556],[160.413,77.065],[160.861,76.517],[161.242,75.92],[161.549,75.282],[161.779,74.612],[161.929,73.92],[161.996,73.216],[161.98,72.508],[161.88,71.807],[161.699,71.122],[161.438,70.464],[161,69.1],[161.3,68.3],[162,68],[208,68],[208,96],[207.7,96.7],[206.9,97],[205.6,96.55],[205.536,96.562],[204.878,96.301],[204.193,96.12],[203.492,96.02],[202.784,96.004],[202.08,96.071],[201.388,96.221],[200.718,96.451],[200.08,96.758],[199.483,97.139],[198.935,97.587],[198.444,98.096],[198.015,98.66],[197.657,99.271],[197.372,99.919],[197.167,100.596],[197.042,101.293],[197,102],[197.042,102.707],[197.167,103.404],[197.372,104.081],[197.657,104.729],[198.015,105.34],[198.444,105.904],[198.935,106.413],[199.483,106.861],[200.08,107.242],[200.718,107.549],[201.388,107.779],[202.08,107.929],[202.784,107.996],[203.492,107.98],[204.193,107.88],[204.878,107.699],[205.536,107.438],[206.9,107],[207.7,107.3],[208,108],[208,136],[162,136],[161.3,136.3],[161,137.1],[161.438,138.464],[161.699,139.122],[161.88,139.807],[161.98,140.508],[161.996,141.216],[161.929,141.92],[161.779,142.612],[161.549,143.282],[161.242,143.92],[160.861,144.517],[160.413,145.065],[159.904,145.556],[159.34,145.985],[158.729,146.343],[158.081,146.628],[157.404,146.833],[156.707,146.958],[156,147],[155.293,146.958],[154.596,146.833],[153.919,146.628],[153.271,146.343],[152.66,145.985],[152.096,145.556],[151.587,145.065],[151.139,144.517],[150.758,143.92],[150.451,143.282],[150.221,142.612],[150.071,141.92],[150.004,141.216],[150.02,140.508],[150.12,139.807],[150.301,139.122],[150.562,138.464],[150.55,138.4],[151,137.1],[150.7,136.3],[150,136],[104,136],[104,108],[103.7,107.3],[102.9,107],[101.536,107.438],[100.878,107.699],[100.193,107.88],[99.492,107.98],[98.784,107.996],[98.08,107.929],[97.388,107.779],[96.718,107.549],[96.08,107.242],[95.483,106.861],[94.935,106.413],[94.444,105.904],[94.015,105.34],[93.657,104.729],[93.372,104.081],[93.167,103.404],[93.042,102.707],[93,102],[93.042,101.293],[93.167,100.596],[93.372,99.919],[93.657,99.271],[94.015,98.66],[94.444,98.096],[94.935,97.587],[95.483,97.139],[96.08,96.758],[96.718,96.451],[97.388,96.221],[98.08,96.071],[98.784,96.004],[99.492,96.02],[100.193,96.12],[100.878,96.301],[101.536,96.562],[101.6,96.55],[102.9,97],[103.7,96.7],[104,96]],[[208,68],[254,68],[254.7,68.3],[255,69.1],[254.55,70.4],[254.562,70.464],[254.301,71.122],[254.12,71.807],[254.02,72.508],[254.004,73.216],[254.071,73.92],[254.221,74.612],[254.451,75.282],[254.758,75.92],[255.139,76.517],[255.587,77.065],[256.096,77.556],[256.66,77.985],[257.271,78.343],[257.919,78.628],[258.596,78.833],[259.293,78.958],[260,79],[260.707,78.958],[261.404,78.833],[262.081,78.628],[262.729,78.343],[263.34,77.985],[263.904,77.556],[264.413,77.065],[264.861,76.517],[265.242,75.92],[265.549,75.282],[265.779,74.612],[265.929,73.92],[265.996,73.216],[265.98,72.508],[265.88,71.807],[265.699,71.122],[265.438,70.464],[265,69.1],[265.3,68.3],[266,68],[312,68],[312,96],[311.7,96.7],[310.9,97],[309.6,96.55],[309.536,96.562],[308.878,96.301],[308.193,96.12],[307.492,96.02],[306.784,96.004],[306.08,96.071],[305.388,96.221],[304.718,96.451],[304.08,96.758],[303.483,97.139],[302.935,97.587],[302.444,98.096],[302.015,98.66],[301.657,99.271],[301.372,99.919],[301.167,100.596],[301.042,101.293],[301,102],[301.042,102.707],[301.167,103.404],[301.372,104.081],[301.657,104.729],[302.015,105.34],[302.444,105.904],[302.935,106.413],[303.483,106.861],[304.08,107.242],[304.718,107.549],[305.388,107.779],[306.08,107.929],[306.784,107.996],[307.492,107.98],[308.193,107.88],[308.878,107.699],[309.536,107.438],[310.9,107],[311.7,107.3],[312,108],[312,136],[266,136],[265.3,136.3],[265,137.1],[265.438,138.464],[265.699,139.122],[265.88,139.807],[265.98,140.508],[265.996,141.216],[265.929,141.92],[265.779,142.612],[265.549,143.282],[265.242,143.92],[264.861,144.517],[264.413,145.065],[263.904,145.556],[263.34,145.985],[262.729,146.343],[262.081,146.628],[261.404,146.833],[260.707,146.958],[260,147],[259.293,146.958],[258.596,146.833],[257.919,146.628],[257.271,146.343],[256.66,145.985],[256.096,145.556],[255.587,145.065],[255.139,144.517],[254.758,143.92],[254.451,143.282],[254.221,142.612],[254.071,141.92],[254.004,141.216],[254.02,140.508],[254.12,139.807],[254.301,139.122],[254.562,138.464],[254.55,138.4],[255,137.1],[254.7,136.3],[254,136],[208,136],[208,108],[207.7,107.3],[206.9,107],[205.536,107.438],[204.878,107.699],[204.193,107.88],[203.492,107.98],[202.784,107.996],[202.08,107.929],[201.388,107.779],[200.718,107.549],[200.08,107.242],[199.483,106.861],[198.935,106.413],[198.444,105.904],[198.015,105.34],[197.657,104.729],[197.372,104.081],[197.167,103.404],[197.042,102.707],[197,102],[197.042,101.293],[197.167,100.596],[197.372,99.919],[197.657,99.271],[198.015,98.66],[198.444,98.096],[198.935,97.587],[199.483,97.139],[200.08,96.758],[200.718,96.451],[201.388,96.221],[202.08,96.071],[202.784,96.004],[203.492,96.02],[204.193,96.12],[204.878,96.301],[205.536,96.562],[205.6,96.55],[206.9,97],[207.7,96.7],[208,96]],[[312,68],[358,68],[358.7,68.3],[359,69.1],[358.55,70.4],[358.562,70.464],[358.301,71.122],[358.12,71.807],[358.02,72.508],[358.004,73.216],[358.071,73.92],[358.221,74.612],[358.451,75.282],[358.758,75.92],[359.139,76.517],[359.587,77.065],[360.096,77.556],[360.66,77.985],[361.271,78.343],[361.919,78.628],[362.596,78.833],[363.293,78.958],[364,79],[364.707,78.958],[365.404,78.833],[366.081,78.628],[366.729,78.343],[367.34,77.985],[367.904,77.556],[368.413,77.065],[368.861,76.517],[369.242,75.92],[369.549,75.282],[369.779,74.612],[369.929,73.92],[369.996,73.216],[369.98,72.508],[369.88,71.807],[369.699,71.122],[369.438,70.464],[369,69.1],[369.3,68.3],[370,68],[416,68],[416,136],[370,136],[369.3,136.3],[369,137.1],[369.438,138.464],[369.699,139.122],[369.88,139.807],[369.98,140.508],[369.996,141.216],[369.929,141.92],[369.779,142.612],[369.549,143.282],[369.242,143.92],[368.861,144.517],[368.413,145.065],[367.904,145.556],[367.34,145.985],[366.729,146.343],[366.081,146.628],[365.404,146.833],[364.707,146.958],[364,147],[363.293,146.958],[362.596,146.833],[361.919,146.628],[361.271,146.343],[360.66,145.985],[360.096,145.556],[359.587,145.065],[359.139,144.517],[358.758,143.92],[358.451,143.282],[358.221,142.612],[358.071,141.92],[358.004,141.216],[358.02,140.508],[358.12,139.807],[358.301,139.122],[358.562,138.464],[358.55,138.4],[359,137.1],[358.7,136.3],[358,136],[312,136],[312,108],[311.7,107.3],[310.9,107],[309.536,107.438],[308.878,107.699],[308.193,107.88],[307.492,107.98],[306.784,107.996],[306.08,107.929],[305.388,107.779],[304.718,107.549],[304.08,107.242],[303.483,106.861],[302.935,106.413],[302.444,105.904],[302.015,105.34],[301.657,104.729],[301.372,104.081],[301.167,103.404],[301.042,102.707],[301,102],[301.042,101.293],[301.167,100.596],[301.372,99.919],[301.657,99.271],[302.015,98.66],[302.444,98.096],[302.935,97.587],[303.483,97.139],[304.08,96.758],[304.718,96.451],[305.388,96.221],[306.08,96.071],[306.784,96.004],[307.492,96.02],[308.193,96.12],[308.878,96.301],[309.536,96.562],[309.6,96.55],[310.9,97],[311.7,96.7],[312,96]],[[0,136],[46,136],[46.7,136.3],[47,137.1],[46.55,138.4],[46.562,138.464],[46.301,139.122],[46.12,139.807],[46.02,140.508],[46.004,141.216],[46.071,141.92],[46.221,142.612],[46.451,143.282],[46.758,143.92],[47.139,144.517],[47.587,145.065],[48.096,145.556],[48.66,145.985],[49.271,146.343],[49.919,146.628],[50.596,146.833],[51.293,146.958],[52,147],[52.707,146.958],[53.404,146.833],[54.081,146.628],[54.729,146.343],[55.34,145.985],[55.904,145.556],[56.413,145.065],[56.861,144.517],[57.242,143.92],[57.549,143.282],[57.779,142.612],[57.929,141.92],[57.996,141.216],[57.98,140.508],[57.88,139.807],[57.699,139.122],[57.438,138.464],[57,137.1],[57.3,136.3],[58,136],[104,136],[104,164],[103.7,164.7],[102.9,165],[101.6,164.55],[101.536,164.562],[100.878,164.301],[100.193,164.12],[99.492,164.02],[98.784,164.004],[98.08,164.071],[97.388,164.221],[96.718,164.451],[96.08,164.758],[95.483,165.139],[94.935,165.587],[94.444,166.096],[94.015,166.66],[93.657,167.271],[93.372,167.919],[93.167,168.596],[93.042,169.293],[93,170],[93.042,170.707],[93.167,171.404],[93.372,172.081],[93.657,172.729],[94.015,173.34],[94.444,173.904],[94.935,174.413],[95.483,174.861],[96.08,175.242],[96.718,175.549],[97.388,175.779],[98.08,175.929],[98.784,175.996],[99.492,175.98],[100.193,175.88],[100.878,175.699],[101.536,175.438],[102.9,175],[103.7,175.3],[104,176],[104,204],[0,204]],[[104,136],[150,136],[150.7,136.3],[151,137.1],[150.55,138.4],[150.562,138.464],[150.301,139.122],[150.12,139.807],[150.02,140.508],[150.004,141.216],[150.071,141.92],[150.221,142.612],[150.451,143.282],[150.758,143.92],[151.139,144.517],[151.587,145.065],[152.096,145.556],[152.66,145.985],[153.271,146.343],[153.919,146.628],[154.596,146.833],[155.293,146.958],[156,147],[156.707,146.958],[157.404,146.833],[158.081,146.628],[158.729,146.343],[159.34,145.985],[159.904,145.556],[160.413,145.065],[160.861,144.517],[161.242,143.92],[161.549,143.282],[161.779,142.612],[161.929,141.92],[161.996,141.216],[161.98,140.508],[161.88,139.807],[161.699,139.122],[161.438,138.464],[161,137.1],[161.3,136.3],[162,136],[208,136],[208,164],[207.7,164.7],[206.9,165],[205.6,164.55],[205.536,164.562],[204.878,164.301],[204.193,164.12],[203.492,164.02],[202.784,164.004],[202.08,164.071],[201.388,164.221],[200.718,164.451],[200.08,164.758],[199.483,165.139],[198.935,165.587],[198.444,166.096],[198.015,166.66],[197.657,167.271],[197.372,167.919],[197.167,168.596],[197.042,169.293],[197,170],[197.042,170.707],[197.167,171.404],[197.372,172.081],[197.657,172.729],[198.015,173.34],[198.444,173.904],[198.935,174.413],[199.483,174.861],[200.08,175.242],[200.718,175.549],[201.388,175.779],[202.08,175.929],[202.784,175.996],[203.492,175.98],[204.193,175.88],[204.878,175.699],[205.536,175.438],[206.9,175],[207.7,175.3],[208,176],[208,204],[104,204],[104,176],[103.7,175.3],[102.9,175],[101.536,175.438],[100.878,175.699],[100.193,175.88],[99.492,175.98],[98.784,175.996],[98.08,175.929],[97.388,175.779],[96.718,175.549],[96.08,175.242],[95.483,174.861],[94.935,174.413],[94.444,173.904],[94.015,173.34],[93.657,172.729],[93.372,172.081],[93.167,171.404],[93.042,170.707],[93,170],[93.042,169.293],[93.167,168.596],[93.372,167.919],[93.657,167.271],[94.015,166.66],[94.444,166.096],[94.935,165.587],[95.483,165.139],[96.08,164.758],[96.718,164.451],[97.388,164.221],[98.08,164.071],[98.784,164.004],[99.492,164.02],[100.193,164.12],[100.878,164.301],[101.536,164.562],[101.6,164.55],[102.9,165],[103.7,164.7],[104,164]],[[208,136],[254,136],[254.7,136.3],[255,137.1],[254.55,138.4],[254.562,138.464],[254.301,139.122],[254.12,139.807],[254.02,140.508],[254.004,141.216],[254.071,141.92],[254.221,142.612],[254.451,143.282],[254.758,143.92],[255.139,144.517],[255.587,145.065],[256.096,145.556],[256.66,145.985],[257.271,146.343],[257.919,146.628],[258.596,146.833],[259.293,146.958],[260,147],[260.707,146.958],[261.404,146.833],[262.081,146.628],[262.729,146.343],[263.34,145.985],[263.904,145.556],[264.413,145.065],[264.861,144.517],[265.242,143.92],[265.549,143.282],[265.779,142.612],[265.929,141.92],[265.996,141.216],[265.98,140.508],[265.88,139.807],[265.699,139.122],[265.438,138.464],[265,137.1],[265.3,136.3],[266,136],[312,136],[312,164],[311.7,164.7],[310.9,165],[309.6,164.55],[309.536,164.562],[308.878,164.301],[308.193,164.12],[307.492,164.02],[306.784,164.004],[306.08,164.071],[305.388,164.221],[304.718,164.451],[304.08,164.758],[303.483,165.139],[302.935,165.587],[302.444,166.096],[302.015,166.66],[301.657,167.271],[301.372,167.919],[301.167,168.596],[301.042,169.293],[301,170],[301.042,170.707],[301.167,171.404],[301.372,172.081],[301.657,172.729],[302.015,173.34],[302.444,173.904],[302.935,174.413],[303.483,174.861],[304.08,175.242],[304.718,175.549],[305.388,175.779],[306.08,175.929],[306.784,175.996],[307.492,175.98],[308.193,175.88],[308.878,175.699],[309.536,175.438],[310.9,175],[311.7,175.3],[312,176],[312,204],[208,204],[208,176],[207.7,175.3],[206.9,175],[205.536,175.438],[204.878,175.699],[204.193,175.88],[203.492,175.98],[202.784,175.996],[202.08,175.929],[201.388,175.779],[200.718,175.549],[200.08,175.242],[199.483,174.861],[198.935,174.413],[198.444,173.904],[198.015,173.34],[197.657,172.729],[197.372,172.081],[197.167,171.404],[197.042,170.707],[197,170],[197.042,169.293],[197.167,168.596],[197.372,167.919],[197.657,167.271],[198.015,166.66],[198.444,166.096],[198.935,165.587],[199.483,165.139],[200.08,164.758],[200.718,164.451],[201.388,164.221],[202.08,164.071],[202.784,164.004],[203.492,164.02],[204.193,164.12],[204.878,164.301],[205.536,164.562],[205.6,164.55],[206.9,165],[207.7,164.7],[208,164]],[[312,136],[358,136],[358.7,136.3],[359,137.1],[358.55,138.4],[358.562,138.464],[358.301,139.122],[358.12,139.807],[358.02,140.508],[358.004,141.216],[358.071,141.92],[358.221,142.612],[358.451,143.282],[358.758,143.92],[359.139,144.517],[359.587,145.065],[360.096,145.556],[360.66,145.985],[361.271,146.343],[361.919,146.628],[362.596,146.833],[363.293,146.958],[364,147],[364.707,146.958],[365.404,146.833],[366.081,146.628],[366.729,146.343],[367.34,145.985],[367.904,145.556],[368.413,145.065],[368.861,144.517],[369.242,143.92],[369.549,143.282],[369.779,142.612],[369.929,141.92],[369.996,141.216],[369.98,140.508],[369.88,139.807],[369.699,139.122],[369.438,138.464],[369,137.1],[369.3,136.3],[370,136],[416,136],[416,204],[312,204],[312,176],[311.7,175.3],[310.9,175],[309.536,175.438],[308.878,175.699],[308.193,175.88],[307.492,175.98],[306.784,175.996],[306.08,175.929],[305.388,175.779],[304.718,175.549],[304.08,175.242],[303.483,174.861],[302.935,174.413],[302.444,173.904],[302.015,173.34],[301.657,172.729],[301.372,172.081],[301.167,171.404],[301.042,170.707],[301,170],[301.042,169.293],[301.167,168.596],[301.372,167.919],[301.657,167.271],[302.015,166.66],[302.444,166.096],[302.935,165.587],[303.483,165.139],[304.08,164.758],[304.718,164.451],[305.388,164.221],[306.08,164.071],[306.784,164.004],[307.492,164.02],[308.193,164.12],[308.878,164.301],[309.536,164.562],[309.6,164.55],[310.9,165],[311.7,164.7],[312,164]]];var Pe=i=>document.getElementById(i),w_=Object.keys,lc=(i,e)=>Object.hasOwn(i,e),$t,Xe=[],_t=0,Gt=!1,Hr=!1,bn=!1,ri=[],ga,oc=0,Ai=null,S_=()=>location.hash.slice(1).replace(/^laser-/,""),Ci=i=>"ABC"[i>>2]+(i%4+1),uc=i=>yn[i].slots.map(e=>e?{id:e}:null),_a=(i,e)=>Pe(i).setAttribute("aria-pressed",String(e));function dc(){try{localStorage.setItem("puzzle-scene-"+$t,JSON.stringify(Xe))}catch{Pe("memo").textContent="\u0411\u0440\u0430\u0443\u0437\u044A\u0440\u044A\u0442 \u043D\u0435 \u0443\u0441\u043F\u044F \u0434\u0430 \u0437\u0430\u043F\u0430\u0437\u0438 \u043F\u0440\u043E\u043C\u0435\u043D\u0438\u0442\u0435. \u0421\u0432\u0430\u043B\u0438 \u0441\u0445\u0435\u043C\u0430\u0442\u0430, \u0437\u0430 \u0434\u0430 \u0437\u0430\u043F\u0430\u0437\u0438\u0448 \u043F\u043E\u0434\u0440\u0435\u0434\u0431\u0430\u0442\u0430."}}function Bu(i,e){$t=i,Xe=uc(i),ri=[],bn=!1,_t=Xe.indexOf(null);try{let n=JSON.parse(localStorage.getItem("puzzle-scene-"+i));Array.isArray(n)&&n.length===12&&n.every(r=>r===null||r&&lc(st,r.id)&&typeof r.id=="string")&&(Xe=n)}catch{}_t=Math.max(0,Xe.indexOf(null));let t="";if(e){let n=Xe.findIndex(r=>r?.id===e);n<0?Xe.includes(null)?(ri.push(Xe.slice()),Xe[_t]={id:e},dc(),t="\u0414\u043E\u0431\u0430\u0432\u0435\u043D \u043C\u043E\u0434\u0435\u043B \u201E"+st[e].name+"\u201C."):t="\u0412\u0441\u0438\u0447\u043A\u0438 \u043C\u0435\u0441\u0442\u0430 \u0441\u0430 \u0437\u0430\u0435\u0442\u0438. \u0418\u0437\u0431\u0435\u0440\u0438 \u043C\u044F\u0441\u0442\u043E \u0438 \u0434\u043E\u0431\u0430\u0432\u0438 \u201E"+st[e].name+"\u201C \u043E\u0442 \u0441\u043F\u0438\u0441\u044A\u043A\u0430.":_t=n}Pe("theme").value=i,Pe("find").value="",Pe("filter").value="here",Pe("board").style.setProperty("--land","#"+yn[i].color),document.title=yn[i].name+" \u2022 \u041A\u043E\u043C\u043F\u043E\u0437\u0438\u0446\u0438\u0438",hr(),va(e),Bn(!e||Hr),t&&!Hr&&(Pe("status").textContent=t)}function ku(){Gt=location.hash.startsWith("#laser-");let i=S_(),e=lc(st,i)?i:null;Bu(e?st[e].theme:lc(yn,i)?i:"farm",e)}function zu(){history.replaceState(null,"","#"+(Gt?"laser-":"")+$t)}for(let[i,e]of Object.entries(yn))Pe("theme").add(new Option(e.name,i));Vu.forEach((i,e)=>Pe("filter").add(new Option(i,String(e))));Pe("theme").onchange=()=>{Bu(Pe("theme").value),zu()};window.addEventListener("hashchange",ku);function Gu(i,e=!1){let t=new Image;return t.alt="",t.loading="lazy",t.src=Gt?i+"_laser.jpg":st[i].thumb,t.draggable=!1,e&&(t.style.transform="scaleX(-1)"),t}function Wu(i){let e=document.createElement("span");return e.textContent=st[i].name+(st[i].guild?" \xB7 \u041F\u0430\u0437\u0438\u0442\u0435\u043B":st[i].wild?" \xB7 8+":""),e}function va(i){let e=Pe("find").value.trim().toLocaleLowerCase("bg"),t=Pe("filter").value,n=t==="here"&&!e?yn[$t].related.slice():w_(st).filter(s=>{let a=st[s];return(e&&t==="here"||t==="all"||(t==="wild"?a.wild&&!a.guild:t==="guild"?a.guild:t==="young"?!a.wild&&!a.prop:t==="props"?a.prop:t==="animals"?!a.prop:a.g===+t))&&(a.name+" "+(a.alias||"")).toLocaleLowerCase("bg").includes(e)}).sort((s,a)=>st[s].name.localeCompare(st[a].name,"bg"));n.includes(i)&&(n=[i,...n.filter(s=>s!==i)]);let r=Pe("rack");r.replaceChildren(),r.scrollTop=0,Pe("results").textContent=n.length===1?"1 \u043C\u043E\u0434\u0435\u043B":n.length+" \u043C\u043E\u0434\u0435\u043B\u0430";for(let s of n){let a=document.createElement("button");a.title=st[s].name,a.dataset.id=s,a.append(Gu(s),Wu(s)),a.onclick=()=>{let o=Hu();Xr(()=>{Xe[o]={id:s},_t=o}),matchMedia("(max-width:800px)").matches&&Pe("board").parentElement.scrollIntoView({block:"start",behavior:"smooth"})},r.append(a)}n.length||(r.textContent="\u041D\u044F\u043C\u0430 \u0441\u044A\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u044F.")}Pe("find").oninput=()=>va();Pe("filter").onchange=()=>{Pe("find").value="",va()};function Hu(){return!Xe[_t]||!Xe.includes(null)?_t:Xe.indexOf(null)}function Xr(i){ri.length>40&&ri.shift(),ri.push(Xe.slice()),i(),bn=!1,dc(),hr(),Bn(!1)}function Xu(i,e){Xr(()=>{[Xe[i],Xe[e]]=[Xe[e],Xe[i]],_t=e})}function cc(i){if(bn&&i!==_t)return Xu(_t,i);bn=!1,_t=i,hr()}function hr(){let i=Pe("board");i.replaceChildren(),Xe.forEach((n,r)=>{let s=document.createElement("button"),a=document.createElement("i");a.textContent=Ci(r),s.append(a),s.title=Ci(r)+" \xB7 "+(n?st[n.id].name:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u043C\u044F\u0441\u0442\u043E"),s.setAttribute("aria-label",s.title),s.setAttribute("aria-pressed",String(_t===r)),n?(s.append(Gu(n.id,n.flip),Wu(n.id)),n.flip&&(a.textContent+=" \u2194"),s.draggable=!0,s.ondragstart=o=>{Ai=r,o.dataTransfer.setData("text/plain",String(r))},s.ondragend=()=>Ai=null):(s.className="empty",s.append("+")),s.ondragover=o=>{Ai!==null&&o.preventDefault()},s.ondrop=o=>{o.preventDefault(),Ai!==null&&Ai!==r&&Xu(Ai,r),Ai=null},s.onclick=()=>cc(r),i.append(s)});let e=Xe[_t],t=Hu();Pe("pos").textContent="\u041C\u044F\u0441\u0442\u043E "+Ci(_t),Pe("active").textContent=e?st[e.id].name+" \xB7 2 \u043C\u043C"+(e.flip?" \xB7 \u043E\u0431\u044A\u0440\u043D\u0430\u0442\u043E":""):"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E \u043C\u044F\u0441\u0442\u043E",Pe("open").hidden=!e,e&&(Pe("open").href="./#"+(Gt?"laser-":"")+e.id);for(let n of["move","turn","del"])Pe(n).disabled=!e;Pe("move").textContent=bn?"\u041E\u0442\u043A\u0430\u0437":"\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438",Pe("undo").disabled=!ri.length,Pe("action").textContent=Xe[t]?"\u041F\u044A\u043B\u0435\u043D \u043F\u043B\u0430\u043D. \u041C\u043E\u0434\u0435\u043B\u044A\u0442 \u0449\u0435 \u0437\u0430\u043C\u0435\u043D\u0438 \u201E"+st[Xe[t].id].name+"\u201C \u043D\u0430 "+Ci(t)+".":"\u0418\u0437\u0431\u0435\u0440\u0438 \u043C\u043E\u0434\u0435\u043B \u0437\u0430 \u043C\u044F\u0441\u0442\u043E "+Ci(t)+".",Pe("num").textContent=Xe.filter(Boolean).length+" / 12",Pe("pack").disabled=hc,Pe("how").textContent=(Gt?"\u0413\u0440\u0430\u0432\u0438\u0440\u0430\u043D\u0435 \u0438 \u0440\u044F\u0437\u0430\u043D\u0435 \xB7 SVG \u0438 DXF \u043F\u043E \u043C\u043E\u0434\u0435\u043B\u0438.":"\u0426\u0432\u0435\u0442\u043D\u0438 \u043B\u0438\u0441\u0442\u043E\u0432\u0435 A4, SVG \u0437\u0430 \u043F\u0435\u0447\u0430\u0442 \u0438 DXF \u0437\u0430 \u0440\u044F\u0437\u0430\u043D\u0435.")+" \u0412\u043A\u043B\u044E\u0447\u0435\u043D\u0438 \u0441\u0430 \u043E\u0441\u043D\u043E\u0432\u0430\u0442\u0430, \u0441\u0445\u0435\u043C\u0430\u0442\u0430 \u0438 \u0431\u0440\u043E\u044F\u0442 \u043D\u0430 \u043A\u043E\u043F\u0438\u044F\u0442\u0430. \u0412\u0441\u0438\u0447\u043A\u0438 \u0441\u043B\u043E\u0435\u0432\u0435 \u0441\u0430 \u043F\u043E 2 \u043C\u043C.",_a("laser",Gt),_a("color",!Gt),Hr||qu()}function qu(){Pe("status").textContent=bn?"\u0418\u0437\u0431\u0435\u0440\u0438 \u043A\u044A\u0434\u0435 \u0434\u0430 \u043F\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u0448 \u0444\u0438\u0433\u0443\u0440\u0430\u0442\u0430. \u0414\u0432\u0435 \u0437\u0430\u0435\u0442\u0438 \u043C\u0435\u0441\u0442\u0430 \u0441\u0435 \u0440\u0430\u0437\u043C\u0435\u043D\u044F\u0442.":"\u0418\u0437\u0431\u0435\u0440\u0438 \u043C\u044F\u0441\u0442\u043E \u0438 \u0434\u043E\u0431\u0430\u0432\u0438 \u043C\u043E\u0434\u0435\u043B. \u041F\u043B\u044A\u0437\u043D\u0438 \u0444\u0438\u0433\u0443\u0440\u0430 \u0438\u043B\u0438 \u0438\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u201E\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438\u201C."}Pe("move").onclick=()=>{bn=!bn,Bn(!1),hr()};Pe("del").onclick=()=>Xr(()=>Xe[_t]=null);Pe("turn").onclick=()=>Xr(()=>Xe[_t]={...Xe[_t],flip:!Xe[_t].flip});Pe("undo").onclick=()=>{ri.length&&(Xe=ri.pop(),bn=!1,dc(),hr(),Bn(!1))};Pe("reset").onclick=()=>Xr(()=>{Xe=uc($t),_t=Xe.indexOf(null)});for(let i of["laser","color"])Pe(i).onclick=()=>{Gt=i==="laser",zu(),hr(),va(),Bn(Hr)};var M_=async(i,e)=>{let t=await pa(i+(e?"_laser.svg":"_print_cut.svg")),n=Fu(new TextDecoder().decode(t),void 0,218,!0),r=await Promise.all((n.texture?[n.texture]:n.pieces).map(s=>new Promise((a,o)=>{let l=new Image;l.onload=()=>a(l),l.onerror=()=>o(Error(i)),l.src=s.url||"data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s.art)})));return Lu(n,r)};function E_(){let i=Pe("space"),e=new Cr({antialias:!0,alpha:!0});e.setPixelRatio(Math.min(1.7,devicePixelRatio)),i.append(e.domElement);let t=new Rr,n=new xi(-1,1,1,-1,.01,4),r=new ha(n,e.domElement);r.enablePan=!1,r.minZoom=.65,r.maxZoom=4,r.maxPolarAngle=Math.PI*.493;let s=()=>e.render(t,n);function a(){if(!i.clientHeight)return;e.setSize(i.clientWidth,i.clientHeight,!1);let g=i.clientWidth/i.clientHeight,_=Math.max(.49,.256*g);Object.assign(n,{left:-_/2,right:_/2,top:_/(2*g),bottom:-_/(2*g)}),n.updateProjectionMatrix(),s()}function o(){r.target.set(0,.023,0),n.position.set(-.174,.568,.82),n.zoom=1,n.updateProjectionMatrix(),r.update(),a()}let l=new Or(16774888,2.1);l.position.set(-.5,1.3,1.6),t.add(l,new Ur(16776693,16770771,1.85));let c=ac.map(g=>{let _=new Yt(g.map(([v,b])=>new he((v-208)/1e3,(102-b)/1e3))),f=new sr(_,{depth:.002,bevelEnabled:!1});f.rotateX(-Math.PI/2),f.translate(0,-.002,0);let p=new Rt(f,new ti({roughness:1})),M=new Ys(new js(f),new Pr({color:7693130,transparent:!0,opacity:.48}));return p.add(M),t.add(p),p}),h=[];function u(){for(let g of h)t.remove(g),sc(g);h=[]}function d(g,_,f){g.position.set((_%4-1.5)*.104,-new on().setFromObject(g).min.y,(Math.floor(_/4)-1)*.068),g.rotation.y=f?Math.PI:0,g.userData.idx=_,h.push(g),t.add(g),s()}let m;return e.domElement.addEventListener("pointerdown",g=>m=[g.clientX,g.clientY]),e.domElement.addEventListener("pointerup",g=>{if(!m||Math.hypot(g.clientX-m[0],g.clientY-m[1])>5)return;let _=e.domElement.getBoundingClientRect(),f=new na;f.setFromCamera(new he((g.clientX-_.left)/_.width*2-1,1-(g.clientY-_.top)/_.height*2),n);let p=f.intersectObjects(h,!0)[0];if(p){cc(p.object.parent.userData.idx);return}let M=f.intersectObjects(c,!1)[0];M&&cc(c.indexOf(M.object))}),r.addEventListener("change",s),new ResizeObserver(a).observe(i),o(),e.domElement.addEventListener("webglcontextlost",()=>{Bn(!1),Pe("status").textContent="3D \u043F\u0440\u0435\u0433\u043B\u0435\u0434\u044A\u0442 \u0435 \u043F\u0440\u0435\u043A\u044A\u0441\u043D\u0430\u0442. \u041C\u043E\u0436\u0435\u0448 \u0434\u0430 \u0440\u0430\u0431\u043E\u0442\u0438\u0448 \u043F\u043E \u043F\u043B\u0430\u043D\u0430."}),{home:o,add:d,clear:u,prepare(){u(),c.forEach((g,_)=>g.material.color.set("#"+yn[$t].color).multiplyScalar((_+(_>>2))%2?.9:1)),a()}}}async function Bn(i){let e=++oc;if(Hr=i,Pe("board").hidden=i,Pe("space").hidden=Pe("home").hidden=!i,Pe("num").hidden=i,_a("view",i),_a("plan",!i),!i){qu();return}bn=!1,Pe("move").textContent="\u041F\u0440\u0435\u043C\u0435\u0441\u0442\u0438";let t=!Gt&&JSON.stringify(uc($t))===JSON.stringify(Xe);Pe("still").hidden=!t,t&&(Pe("still").src="set-"+$t+".webp");try{ga??=E_(),ga.prepare()}catch{t||Bn(!1),Pe("status").textContent="\u0417\u0430 \u0432\u044A\u0440\u0442\u0435\u043D\u0435 \u0435 \u043D\u0443\u0436\u0435\u043D WebGL. \u0418\u0437\u0431\u0435\u0440\u0438 \u201E\u041F\u043E\u0434\u0440\u0435\u0434\u0438\u201C, \u0437\u0430 \u0434\u0430 \u0440\u0435\u0434\u0430\u043A\u0442\u0438\u0440\u0430\u0448 \u043F\u043B\u0430\u043D\u0430.";return}let n=Xe.map((a,o)=>[a,o]).filter(([a])=>a),r=0,s=[];Pe("status").textContent="\u0417\u0430\u0440\u0435\u0436\u0434\u0430\u043D\u0435 \u043D\u0430 \u0441\u043B\u043E\u0435\u0432\u0435\u0442\u0435\u2026";for(let[a,o]of n){try{let l=await M_(a.id,Gt);if(oc!==e){sc(l);return}ga.add(l,o,a.flip)}catch{if(e!==oc)return;s.push(st[a.id].name)}Pe("status").textContent="\u0417\u0430\u0440\u0435\u0434\u0435\u043D\u0438 "+ ++r+" / "+n.length}Pe("still").hidden=!0,Pe("status").textContent=s.length?"\u041D\u0435 \u0441\u0435 \u0437\u0430\u0440\u0435\u0434\u0438\u0445\u0430 "+s.join(", ")+". \u041F\u0440\u043E\u0431\u0432\u0430\u0439 \u043F\u0430\u043A \u0441 \u201E3D \u0438\u0437\u0433\u043B\u0435\u0434\u201C.":"\u041F\u043B\u044A\u0437\u043D\u0438 \u0437\u0430 \u0437\u0430\u0432\u044A\u0440\u0442\u0430\u043D\u0435. \u041D\u0430\u0442\u0438\u0441\u043D\u0438 \u0444\u0438\u0433\u0443\u0440\u0430, \u0437\u0430 \u0434\u0430 \u044F \u0438\u0437\u0431\u0435\u0440\u0435\u0448."}Pe("view").onclick=()=>Bn(!0);Pe("plan").onclick=()=>Bn(!1);Pe("home").onclick=()=>ga?.home();function Yu(){return'<svg xmlns="http://www.w3.org/2000/svg" width="420mm" height="208mm" viewBox="-2 -2 420 208" font-family="sans-serif" fill="#163e34" text-anchor="middle">'+ac.map((i,e)=>'<polygon points="'+i.join(" ")+'" fill="#'+yn[$t].color+'" stroke="#ffffff" stroke-width=".4"/>').join("")+Xe.map((i,e)=>{let t=i?st[i.id]:null;return'<g transform="translate('+(52+e%4*104)+" "+(34+(e>>2)*68)+')">'+(t?'<rect x="'+-t.w/2+'" y="'+-t.d/2+'" width="'+t.w+'" height="'+t.d+'" rx="2" fill="#ffffff" opacity=".77"/>':"")+'<text y="-7" font-size="5" font-weight="bold">'+Ci(e)+'</text><text y="2" font-size="4.3">'+(t?t.name:"\u2014")+"</text>"+(t?'<text y="10" font-size="3.5">'+(i.flip?"180\xB0":"0\xB0")+" \xB7 "+t.w+" \xD7 "+t.d+" \u043C\u043C</text>":"")+"</g>"}).join("")+"</svg>"}var hc=!1;Pe("map").onclick=()=>rc($t+"_plan.svg",Yu(),"image/svg+xml;charset=utf-8");Pe("pack").onclick=async()=>{hc=!0;let i={},e=[yn[$t].name,Gt?"\u041B\u0430\u0437\u0435\u0440\u0435\u043D \u0432\u0430\u0440\u0438\u0430\u043D\u0442":"\u0426\u0432\u0435\u0442\u0435\u043D \u0432\u0430\u0440\u0438\u0430\u043D\u0442","\u0417\u0430 \u0432\u0441\u0438\u0447\u043A\u0438 \u043C\u043E\u0434\u0435\u043B\u0438 \u0438\u0437\u043F\u043E\u043B\u0437\u0432\u0430\u0439 \u043C\u0430\u0442\u0435\u0440\u0438\u0430\u043B \u0441 \u0434\u0435\u0431\u0435\u043B\u0438\u043D\u0430 2 \u043C\u043C. \u041F\u0435\u0447\u0430\u0442 \u043F\u0440\u0438 100%. \u041D\u0430\u043F\u0440\u0430\u0432\u0438 \u043F\u0440\u043E\u0431\u0430 \u0437\u0430 \u0448\u0438\u0440\u0438\u043D\u0430\u0442\u0430 \u043D\u0430 \u0441\u0440\u0435\u0437\u0430.","Base_cut.svg \u2014 12 \u0441\u0432\u044A\u0440\u0437\u0432\u0430\u0449\u0438 \u0441\u0435 \u043F\u043B\u043E\u0447\u043A\u0438, \u043E\u0431\u0449 \u0440\u0430\u0437\u043C\u0435\u0440 416 \xD7 204 \u043C\u043C. \u0412\u044A\u043D\u0448\u043D\u0430\u0442\u0430 \u0440\u0430\u043C\u043A\u0430 \u0441\u0435 \u0440\u0435\u0436\u0435 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0430.","Plan.svg \u2014 \u0440\u0430\u0437\u043F\u043E\u043B\u043E\u0436\u0435\u043D\u0438\u0435 \u043E\u0442\u0433\u043E\u0440\u0435. \u041F\u0440\u0430\u0432\u043E\u044A\u0433\u044A\u043B\u043D\u0438\u0446\u0438\u0442\u0435 \u043F\u043E\u043A\u0430\u0437\u0432\u0430\u0442 \u0433\u0430\u0431\u0430\u0440\u0438\u0442\u0438. \u041F\u043E\u0441\u0442\u0430\u0432\u0438 \u0444\u0438\u0433\u0443\u0440\u0438\u0442\u0435 \u0441\u0432\u043E\u0431\u043E\u0434\u043D\u043E. \u041F\u0440\u0438 \u043D\u0443\u0436\u0434\u0430 \u0433\u0438 \u0437\u0430\u043A\u0440\u0435\u043F\u0438.","\u0413\u043E\u0440\u043D\u0438\u044F\u0442 \u0440\u0435\u0434 A \u0435 \u043E\u0442\u0437\u0430\u0434. \u041F\u0440\u0438 0\xB0 \u0441\u0442\u0440\u0430\u043D\u0430 A \u0433\u043B\u0435\u0434\u0430 \u043D\u0430\u043F\u0440\u0435\u0434, \u043F\u0440\u0438 180\xB0 \u043D\u0430\u043F\u0440\u0435\u0434 \u0435 \u0441\u0442\u0440\u0430\u043D\u0430 B.",""];Xe.forEach((n,r)=>{n&&(i[n.id]=(i[n.id]||0)+1,e.push(Ci(r)+"   "+st[n.id].name+"   "+(n.flip?180:0)+"\xB0"))}),e.push("","\u0411\u0440\u043E\u0439 \u043A\u043E\u043C\u043F\u043B\u0435\u043A\u0442\u0438 \u0437\u0430 \u0438\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0430");let t=["Base_cut.svg"];for(let[n,r]of Object.entries(i))e.push(r+" \xD7 "+st[n].name+" ("+n+") \xB7 "+(st[n].t||2)+" \u043C\u043C"),Gt?t.push(n+"_laser.zip"):t.push(n+(st[n].guild?"_duplex.pdf":"_A4.pdf"),n+"_print_cut.svg",n+".dxf");await Iu(Pe("pack"),$t+(Gt?"_laser":"_color")+".zip",t,{"Plan.svg":Yu(),"Models.txt":"\uFEFF"+e.join(`\r
`)}),hc=!1};ku();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
