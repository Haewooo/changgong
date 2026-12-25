var Xo="170";var bh=0,Sc=1,Sh=2;var wl=1,wh=2,Un=3,ii=0,Ge=1,ae=2,ni=0,$i=1,sn=2,wc=3,Ec=4,ps=5,Fn=100,Eh=101,Th=102,Ah=103,Rh=104,Yo=200,zr=201,Ch=202,Ph=203,Ua=204,ji=205,Ih=206,Lh=207,$o=208,Uh=209,Dh=210,Fh=211,Nh=212,zh=213,Oh=214,Da=0,Fa=1,Na=2,si=3,za=4,Oa=5,Ba=6,ka=7,El=0,Bh=1,kh=2,bn=0,Hh=1,Vh=2,Gh=3,Wh=4,qh=5,Xh=6,Yh=7;var Tl=300,Qi=301,ts=302,Ha=303,Va=304,Or=306,es=1e3,_i=1001,Ga=1002,ze=1003,$h=1004;var Xs=1005;var xe=1006,na=1007;var nn=1008;var Bn=1009,Al=1010,Rl=1011,Ls=1012,Zo=1013,kn=1014,dn=1015,mn=1016,Ko=1017,Jo=1018,ns=1020,Cl=35902,Pl=1021,Br=1022,we=1023,Il=1024,Ll=1025,Zi=1026,is=1027,Os=1028,jo=1029,Ul=1030,Qo=1031;var tc=1033,vr=33776,xr=33777,yr=33778,_r=33779,Wa=35840,qa=35841,Xa=35842,Ya=35843,$a=36196,Za=37492,Ka=37496,Ja=37808,ja=37809,Qa=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,co=37819,lo=37820,ho=37821,Mr=36492,uo=36494,fo=36495,Dl=36283,po=36284,mo=36285,go=36286;var br=2300,vo=2301,ia=2302,Tc=2400,Ac=2401,Rc=2402;var Zh=3200,Kh=3201;var Jh=0,jh=1,ei="",en="srgb",oi="srgb-linear",kr="linear",le="srgb";var Li=7680;var Cc=519,Qh=512,tu=513,eu=514,Hr=515,nu=516,iu=517,su=518,ru=519,Pc=35044,Je=35048;var ye="300 es",zn=2e3,Sr=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ic=1234567,Cs=Math.PI/180,Us=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function au(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function ou(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function cu(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function lu(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function hu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function fu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function du(i,t){return i+Math.random()*(t-i)}function pu(i){return i*(.5-Math.random())}function mu(i){i!==void 0&&(Ic=i);let t=Ic+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gu(i){return i*Cs}function vu(i){return i*Us}function xu(i){return(i&i-1)===0&&i!==0}function yu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function _u(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Mu(i,t,e,n,s){let r=Math.cos,c=Math.sin,a=r(e/2),l=c(e/2),h=r((t+n)/2),f=c((t+n)/2),m=r((t-n)/2),p=c((t-n)/2),d=r((n-t)/2),o=c((n-t)/2);switch(s){case"XYX":i.set(a*f,l*m,l*p,a*h);break;case"YZY":i.set(l*p,a*f,l*m,a*h);break;case"ZXZ":i.set(l*m,l*p,a*f,a*h);break;case"XZX":i.set(a*f,l*o,l*d,a*h);break;case"YXY":i.set(l*d,a*f,l*o,a*h);break;case"ZYZ":i.set(l*o,l*d,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vr={DEG2RAD:Cs,RAD2DEG:Us,generateUUID:ms,clamp:Re,euclideanModulo:ec,mapLinear:au,inverseLerp:ou,lerp:Ps,damp:cu,pingpong:lu,smoothstep:hu,smootherstep:uu,randInt:fu,randFloat:du,randFloatSpread:pu,seededRandom:mu,degToRad:gu,radToDeg:vu,isPowerOfTwo:xu,ceilPowerOfTwo:yu,floorPowerOfTwo:_u,setQuaternionFromProperEuler:Mu,normalize:Fe,denormalize:Xi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,c,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h)}set(t,e,n,s,r,c,a,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=c,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[3],l=n[6],h=n[1],f=n[4],m=n[7],p=n[2],d=n[5],o=n[8],b=s[0],v=s[3],u=s[6],I=s[1],P=s[4],_=s[7],D=s[2],T=s[5],w=s[8];return r[0]=c*b+a*I+l*D,r[3]=c*v+a*P+l*T,r[6]=c*u+a*_+l*w,r[1]=h*b+f*I+m*D,r[4]=h*v+f*P+m*T,r[7]=h*u+f*_+m*w,r[2]=p*b+d*I+o*D,r[5]=p*v+d*P+o*T,r[8]=p*u+d*_+o*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8];return e*c*f-e*a*h-n*r*f+n*a*l+s*r*h-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8],m=f*c-a*h,p=a*l-f*r,d=h*r-c*l,o=e*m+n*p+s*d;if(o===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/o;return t[0]=m*b,t[1]=(s*h-f*n)*b,t[2]=(a*n-s*c)*b,t[3]=p*b,t[4]=(f*e-s*l)*b,t[5]=(s*r-a*e)*b,t[6]=d*b,t[7]=(n*l-h*e)*b,t[8]=(c*e-n*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*c+h*a)+c+t,-s*h,s*l,-s*(-h*c+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa=new Yt;function Fl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bu(){let i=wr("canvas");return i.style.display="block",i}var Lc={};function As(i){i in Lc||(Lc[i]=!0,console.warn(i))}function Su(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Uc=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],Fc=[.3127,.329],Nc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[oi]:{primaries:Uc,whitePoint:Fc,transfer:kr,toXYZ:Nc,fromXYZ:zc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Uc,whitePoint:Fc,transfer:le,toXYZ:Nc,fromXYZ:zc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Ui,xo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=wr("canvas")),Ui.width=t.width,Ui.height=t.height;let n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=On(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Tu=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,a=s.length;c<a;c++)s[c].isDataTexture?r.push(ra(s[c].image)):r.push(ra(s[c]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Au=0,Ze=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=xe,c=nn,a=we,l=Bn,h=i.DEFAULT_ANISOTROPY,f=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ms(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Tl;Ze.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],f=l[4],m=l[8],p=l[1],d=l[5],o=l[9],b=l[2],v=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-b)<.01&&Math.abs(o-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+b)<.1&&Math.abs(o+v)<.1&&Math.abs(h+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,_=(d+1)/2,D=(u+1)/2,T=(f+p)/4,w=(m+b)/4,E=(o+v)/4;return P>_&&P>D?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=w/n):_>D?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=T/s,r=E/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=w/r,s=E/r),this.set(n,s,r,e),this}let I=Math.sqrt((v-o)*(v-o)+(m-b)*(m-b)+(p-f)*(p-f));return Math.abs(I)<.001&&(I=1),this.x=(v-o)/I,this.y=(m-b)/I,this.z=(p-f)/I,this.w=Math.acos((h+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let c=n.count;for(let a=0;a<c;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ss=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ds=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,a){let l=n[s+0],h=n[s+1],f=n[s+2],m=n[s+3],p=r[c+0],d=r[c+1],o=r[c+2],b=r[c+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=o,t[e+3]=b;return}if(m!==b||l!==p||h!==d||f!==o){let v=1-a,u=l*p+h*d+f*o+m*b,I=u>=0?1:-1,P=1-u*u;if(P>Number.EPSILON){let D=Math.sqrt(P),T=Math.atan2(D,u*I);v=Math.sin(v*T)/D,a=Math.sin(a*T)/D}let _=a*I;if(l=l*v+p*_,h=h*v+d*_,f=f*v+o*_,m=m*v+b*_,v===1-a){let D=1/Math.sqrt(l*l+h*h+f*f+m*m);l*=D,h*=D,f*=D,m*=D}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,c){let a=n[s],l=n[s+1],h=n[s+2],f=n[s+3],m=r[c],p=r[c+1],d=r[c+2],o=r[c+3];return t[e]=a*o+f*m+l*d-h*p,t[e+1]=l*o+f*p+h*m-a*d,t[e+2]=h*o+f*d+a*p-l*m,t[e+3]=f*o-a*m-l*p-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(s/2),m=a(r/2),p=l(n/2),d=l(s/2),o=l(r/2);switch(c){case"XYZ":this._x=p*f*m+h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m-p*d*o;break;case"YXZ":this._x=p*f*m+h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m+p*d*o;break;case"ZXY":this._x=p*f*m-h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m-p*d*o;break;case"ZYX":this._x=p*f*m-h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m+p*d*o;break;case"YZX":this._x=p*f*m+h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m-p*d*o;break;case"XZY":this._x=p*f*m-h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m+p*d*o;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],a=e[5],l=e[9],h=e[2],f=e[6],m=e[10],p=n+a+m;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(c-s)*d}else if(n>a&&n>m){let d=2*Math.sqrt(1+n-a-m);this._w=(f-l)/d,this._x=.25*d,this._y=(s+c)/d,this._z=(r+h)/d}else if(a>m){let d=2*Math.sqrt(1+a-n-m);this._w=(r-h)/d,this._x=(s+c)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+m-n-a);this._w=(c-s)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,a=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+c*a+s*h-r*l,this._y=s*f+c*l+r*a-n*h,this._z=r*f+c*h+n*l-s*a,this._w=c*f-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,a=c*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*c+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,a),m=Math.sin((1-e)*f)/h,p=Math.sin(e*f)/h;return this._w=c*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,a=t.z,l=t.w,h=2*(c*s-a*n),f=2*(a*e-r*s),m=2*(r*n-c*e);return this.x=e+l*h+c*m-a*f,this.y=n+l*f+a*h-r*m,this.z=s+l*m+r*f-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*c-n*l,this.z=n*a-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new G,Oc=new jt,Mi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=r.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,hn):hn.fromBufferAttribute(r,c),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),$s.subVectors(this.max,Ss),Di.subVectors(t.a,Ss),Fi.subVectors(t.b,Ss),Ni.subVectors(t.c,Ss),Zn.subVectors(Fi,Di),Kn.subVectors(Ni,Fi),ui.subVectors(Di,Ni);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!oa(e,Di,Fi,Ni,$s)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Di,Fi,Ni,$s))?!1:(Zs.crossVectors(Zn,Kn),e=[Zs.x,Zs.y,Zs.z],oa(e,Di,Fi,Ni,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new G,new G,new G,new G,new G,new G,new G,new G],hn=new G,Ys=new Mi,Di=new G,Fi=new G,Ni=new G,Zn=new G,Kn=new G,ui=new G,Ss=new G,$s=new G,Zs=new G,fi=new G;function oa(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){fi.fromArray(i,r);let a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),h=e.dot(fi),f=n.dot(fi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var Ru=new Mi,ws=new G,ca=new G,rn=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ru.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);let e=ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(ca)),this.expandByPoint(ws.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new G,la=new G,Ks=new G,Jn=new G,ha=new G,Js=new G,ua=new G,Tr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(la);let r=t.distanceTo(e)*.5,c=-this.direction.dot(Ks),a=Jn.dot(this.direction),l=-Jn.dot(Ks),h=Jn.lengthSq(),f=Math.abs(1-c*c),m,p,d,o;if(f>0)if(m=c*l-a,p=c*a-l,o=r*f,m>=0)if(p>=-o)if(p<=o){let b=1/f;m*=b,p*=b,d=m*(m+c*p+2*a)+p*(c*m+p+2*l)+h}else p=r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;else p=-r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;else p<=-o?(m=Math.max(0,-(-c*r+a)),p=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+h):p<=o?(m=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+h):(m=Math.max(0,-(c*r+a)),p=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+h);else p=c>0?-r:r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(la).addScaledVector(Ks,p),d}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),a=n-c,l=n+c;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,a,l,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),f>=0?(r=(t.min.y-p.y)*f,c=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,c=(t.min.y-p.y)*f),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),m>=0?(a=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){ha.subVectors(e,t),Js.subVectors(n,t),ua.crossVectors(ha,Js);let c=this.direction.dot(ua),a;if(c>0){if(s)return null;a=1}else if(c<0)a=-1,c=-c;else return null;Jn.subVectors(this.origin,t);let l=a*this.direction.dot(Js.crossVectors(Jn,Js));if(l<0)return null;let h=a*this.direction.dot(ha.cross(Jn));if(h<0||l+h>c)return null;let f=-a*Jn.dot(ua);return f<0?null:this.at(f/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class i{constructor(t,e,n,s,r,c,a,l,h,f,m,p,d,o,b,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h,f,m,p,d,o,b,v)}set(t,e,n,s,r,c,a,l,h,f,m,p,d,o,b,v){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=c,u[9]=a,u[13]=l,u[2]=h,u[6]=f,u[10]=m,u[14]=p,u[3]=d,u[7]=o,u[11]=b,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),c=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=c*f,d=c*m,o=a*f,b=a*m;e[0]=l*f,e[4]=-l*m,e[8]=h,e[1]=d+o*h,e[5]=p-b*h,e[9]=-a*l,e[2]=b-p*h,e[6]=o+d*h,e[10]=c*l}else if(t.order==="YXZ"){let p=l*f,d=l*m,o=h*f,b=h*m;e[0]=p+b*a,e[4]=o*a-d,e[8]=c*h,e[1]=c*m,e[5]=c*f,e[9]=-a,e[2]=d*a-o,e[6]=b+p*a,e[10]=c*l}else if(t.order==="ZXY"){let p=l*f,d=l*m,o=h*f,b=h*m;e[0]=p-b*a,e[4]=-c*m,e[8]=o+d*a,e[1]=d+o*a,e[5]=c*f,e[9]=b-p*a,e[2]=-c*h,e[6]=a,e[10]=c*l}else if(t.order==="ZYX"){let p=c*f,d=c*m,o=a*f,b=a*m;e[0]=l*f,e[4]=o*h-d,e[8]=p*h+b,e[1]=l*m,e[5]=b*h+p,e[9]=d*h-o,e[2]=-h,e[6]=a*l,e[10]=c*l}else if(t.order==="YZX"){let p=c*l,d=c*h,o=a*l,b=a*h;e[0]=l*f,e[4]=b-p*m,e[8]=o*m+d,e[1]=m,e[5]=c*f,e[9]=-a*f,e[2]=-h*f,e[6]=d*m+o,e[10]=p-b*m}else if(t.order==="XZY"){let p=c*l,d=c*h,o=a*l,b=a*h;e[0]=l*f,e[4]=-m,e[8]=h*f,e[1]=p*m+b,e[5]=c*f,e[9]=d*m-o,e[2]=o*m-d,e[6]=a*f,e[10]=b*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cu,t,Pu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),jn.crossVectors(n,Ye),jn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),jn.crossVectors(n,Ye)),jn.normalize(),js.crossVectors(Ye,jn),s[0]=jn.x,s[4]=js.x,s[8]=Ye.x,s[1]=jn.y,s[5]=js.y,s[9]=Ye.y,s[2]=jn.z,s[6]=js.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[4],l=n[8],h=n[12],f=n[1],m=n[5],p=n[9],d=n[13],o=n[2],b=n[6],v=n[10],u=n[14],I=n[3],P=n[7],_=n[11],D=n[15],T=s[0],w=s[4],E=s[8],x=s[12],g=s[1],S=s[5],U=s[9],A=s[13],C=s[2],z=s[6],N=s[10],H=s[14],F=s[3],nt=s[7],B=s[11],j=s[15];return r[0]=c*T+a*g+l*C+h*F,r[4]=c*w+a*S+l*z+h*nt,r[8]=c*E+a*U+l*N+h*B,r[12]=c*x+a*A+l*H+h*j,r[1]=f*T+m*g+p*C+d*F,r[5]=f*w+m*S+p*z+d*nt,r[9]=f*E+m*U+p*N+d*B,r[13]=f*x+m*A+p*H+d*j,r[2]=o*T+b*g+v*C+u*F,r[6]=o*w+b*S+v*z+u*nt,r[10]=o*E+b*U+v*N+u*B,r[14]=o*x+b*A+v*H+u*j,r[3]=I*T+P*g+_*C+D*F,r[7]=I*w+P*S+_*z+D*nt,r[11]=I*E+P*U+_*N+D*B,r[15]=I*x+P*A+_*H+D*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],a=t[5],l=t[9],h=t[13],f=t[2],m=t[6],p=t[10],d=t[14],o=t[3],b=t[7],v=t[11],u=t[15];return o*(+r*l*m-s*h*m-r*a*p+n*h*p+s*a*d-n*l*d)+b*(+e*l*d-e*h*p+r*c*p-s*c*d+s*h*f-r*l*f)+v*(+e*h*m-e*a*d-r*c*m+n*c*d+r*a*f-n*h*f)+u*(-s*a*f-e*l*m+e*a*p+s*c*m-n*c*p+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8],m=t[9],p=t[10],d=t[11],o=t[12],b=t[13],v=t[14],u=t[15],I=m*v*h-b*p*h+b*l*d-a*v*d-m*l*u+a*p*u,P=o*p*h-f*v*h-o*l*d+c*v*d+f*l*u-c*p*u,_=f*b*h-o*m*h+o*a*d-c*b*d-f*a*u+c*m*u,D=o*m*l-f*b*l-o*a*p+c*b*p+f*a*v-c*m*v,T=e*I+n*P+s*_+r*D;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=I*w,t[1]=(b*p*r-m*v*r-b*s*d+n*v*d+m*s*u-n*p*u)*w,t[2]=(a*v*r-b*l*r+b*s*h-n*v*h-a*s*u+n*l*u)*w,t[3]=(m*l*r-a*p*r-m*s*h+n*p*h+a*s*d-n*l*d)*w,t[4]=P*w,t[5]=(f*v*r-o*p*r+o*s*d-e*v*d-f*s*u+e*p*u)*w,t[6]=(o*l*r-c*v*r-o*s*h+e*v*h+c*s*u-e*l*u)*w,t[7]=(c*p*r-f*l*r+f*s*h-e*p*h-c*s*d+e*l*d)*w,t[8]=_*w,t[9]=(o*m*r-f*b*r-o*n*d+e*b*d+f*n*u-e*m*u)*w,t[10]=(c*b*r-o*a*r+o*n*h-e*b*h-c*n*u+e*a*u)*w,t[11]=(f*a*r-c*m*r-f*n*h+e*m*h+c*n*d-e*a*d)*w,t[12]=D*w,t[13]=(f*b*s-o*m*s+o*n*p-e*b*p-f*n*v+e*m*v)*w,t[14]=(o*a*s-c*b*s-o*n*l+e*b*l+c*n*v-e*a*v)*w,t[15]=(c*m*s-f*a*s+f*n*l-e*m*l-c*n*p+e*a*p)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,a=t.y,l=t.z,h=r*c,f=r*a;return this.set(h*c+n,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+n,f*l-s*c,0,h*l-s*a,f*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,a=e._z,l=e._w,h=r+r,f=c+c,m=a+a,p=r*h,d=r*f,o=r*m,b=c*f,v=c*m,u=a*m,I=l*h,P=l*f,_=l*m,D=n.x,T=n.y,w=n.z;return s[0]=(1-(b+u))*D,s[1]=(d+_)*D,s[2]=(o-P)*D,s[3]=0,s[4]=(d-_)*T,s[5]=(1-(p+u))*T,s[6]=(v+I)*T,s[7]=0,s[8]=(o+P)*w,s[9]=(v-I)*w,s[10]=(1-(p+b))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),c=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let h=1/r,f=1/c,m=1/a;return un.elements[0]*=h,un.elements[1]*=h,un.elements[2]*=h,un.elements[4]*=f,un.elements[5]*=f,un.elements[6]*=f,un.elements[8]*=m,un.elements[9]*=m,un.elements[10]*=m,e.setFromRotationMatrix(un),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,s,r,c,a=zn){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),d,o;if(a===zn)d=-(c+r)/(c-r),o=-2*c*r/(c-r);else if(a===Sr)d=-c/(c-r),o=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=o,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,a=zn){let l=this.elements,h=1/(e-t),f=1/(n-s),m=1/(c-r),p=(e+t)*h,d=(n+s)*f,o,b;if(a===zn)o=(c+r)*m,b=-2*m;else if(a===Sr)o=r*m,b=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=b,l[14]=-o,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new G,un=new kt,Cu=new G(0,0,0),Pu=new G(1,1,1),jn=new G,js=new G,Ye=new G,Bc=new kt,kc=new jt,Ue=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],a=s[8],l=s[1],h=s[5],f=s[9],m=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kc.setFromEuler(this),this.setFromQuaternion(kc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Iu=0,Hc=new G,Oi=new jt,Pn=new kt,Qs=new G,Es=new G,Lu=new G,Uu=new jt,Vc=new G(1,0,0),Gc=new G(0,1,0),Wc=new G(0,0,1),qc={type:"added"},Du={type:"removed"},Bi={type:"childadded",child:null},fa={type:"childremoved",child:null},Ke=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Ue,n=new jt,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new Yt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Vc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Wc,t)}translateOnAxis(t,e){return Hc.copy(t).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Vc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Es,Qs,this.up):Pn.lookAt(Qs,Es,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Uu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=c(t.geometries),l=c(t.materials),h=c(t.textures),f=c(t.images),m=c(t.shapes),p=c(t.skeletons),d=c(t.animations),o=c(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),o.length>0&&(n.nodes=o)}return n.object=s,n;function c(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new G(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new G,In=new G,da=new G,Ln=new G,ki=new G,Hi=new G,Xc=new G,pa=new G,ma=new G,ga=new G,va=new oe,xa=new oe,ya=new oe,xi=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),In.subVectors(n,e),da.subVectors(t,e);let c=fn.dot(fn),a=fn.dot(In),l=fn.dot(da),h=In.dot(In),f=In.dot(da),m=c*h-a*a;if(m===0)return r.set(0,0,0),null;let p=1/m,d=(h*l-a*f)*p,o=(c*f-a*l)*p;return r.set(1-d-o,o,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,c,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(c,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,c){return va.setScalar(0),xa.setScalar(0),ya.setScalar(0),va.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(va,r.x),c.addScaledVector(xa,r.y),c.addScaledVector(ya,r.z),c}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),In.subVectors(t,e),fn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),fn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,a;ki.subVectors(s,n),Hi.subVectors(r,n),pa.subVectors(t,n);let l=ki.dot(pa),h=Hi.dot(pa);if(l<=0&&h<=0)return e.copy(n);ma.subVectors(t,s);let f=ki.dot(ma),m=Hi.dot(ma);if(f>=0&&m<=f)return e.copy(s);let p=l*m-f*h;if(p<=0&&l>=0&&f<=0)return c=l/(l-f),e.copy(n).addScaledVector(ki,c);ga.subVectors(t,r);let d=ki.dot(ga),o=Hi.dot(ga);if(o>=0&&d<=o)return e.copy(r);let b=d*h-l*o;if(b<=0&&h>=0&&o<=0)return a=h/(h-o),e.copy(n).addScaledVector(Hi,a);let v=f*o-d*m;if(v<=0&&m-f>=0&&d-o>=0)return Xc.subVectors(r,s),a=(m-f)/(m-f+(d-o)),e.copy(s).addScaledVector(Xc,a);let u=1/(v+b+p);return c=b*u,a=p*u,e.copy(n).addScaledVector(ki,c).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=ec(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=_a(c,r,t+1/3),this.g=_a(c,r,t),this.b=_a(c,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],a=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Nl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Qt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Re(Le.r*255,0,255))*65536+Math.round(Re(Le.g*255,0,255))*256+Math.round(Re(Le.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,c=Math.max(n,s,r),a=Math.min(n,s,r),l,h,f=(a+c)/2;if(a===c)l=0,h=0;else{let m=c-a;switch(h=f<=.5?m/(c+a):m/(2-c-a),c){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=en){Qt.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(tr);let n=Ps(Qn.h,tr.h,e),s=Ps(Qn.s,tr.s,e),r=Ps(Qn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new ee;ee.NAMES=Nl;var Fu=0,bi=class extends ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=ms(),this.name="",this.blending=$i,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=ji,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let a in r){let l=r[a];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rr=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nn=Nu();function Nu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),c=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,f=0;for(;!(h&8388608);)h<<=1,f-=8388608;h&=-8388609,f+=947912704,r[l]=h|f}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)c[l]=l<<23;c[31]=1199570944,c[32]=2147483648;for(let l=33;l<63;++l)c[l]=2147483648+(l-32<<23);c[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:c,offsetTable:a}}function zu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Re(i,-65504,65504),Nn.floatView[0]=i;let t=Nn.uint32View[0],e=t>>23&511;return Nn.baseTable[e]+((t&8388607)>>Nn.shiftTable[e])}function Ou(i){let t=i>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[t]+(i&1023)]+Nn.exponentTable[t],Nn.floatView[0]}var zl={toHalfFloat:zu,fromHalfFloat:Ou},Se=new G,er=new Kt,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pc,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pc&&(t.usage=this.usage),t}};var Cr=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bu=0,tn=new kt,Ma=new Ke,Vi=new G,$e=new Mi,Ts=new Mi,Ae=new G,se=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fl(t)?Pr:Cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let c=t[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let a=e[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors($e.min,Ts.min),$e.expandByPoint(Ae),Ae.addVectors($e.max,Ts.max),$e.expandByPoint(Ae)):($e.expandByPoint(Ts.min),$e.expandByPoint(Ts.max))}$e.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,c=e.length;r<c;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Ae.fromBufferAttribute(a,h),l&&(Vi.fromBufferAttribute(t,h),Ae.add(Vi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new G,l[E]=new G;let h=new G,f=new G,m=new G,p=new Kt,d=new Kt,o=new Kt,b=new G,v=new G;function u(E,x,g){h.fromBufferAttribute(n,E),f.fromBufferAttribute(n,x),m.fromBufferAttribute(n,g),p.fromBufferAttribute(r,E),d.fromBufferAttribute(r,x),o.fromBufferAttribute(r,g),f.sub(h),m.sub(h),d.sub(p),o.sub(p);let S=1/(d.x*o.y-o.x*d.y);isFinite(S)&&(b.copy(f).multiplyScalar(o.y).addScaledVector(m,-d.y).multiplyScalar(S),v.copy(m).multiplyScalar(d.x).addScaledVector(f,-o.x).multiplyScalar(S),a[E].add(b),a[x].add(b),a[g].add(b),l[E].add(v),l[x].add(v),l[g].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let E=0,x=I.length;E<x;++E){let g=I[E],S=g.start,U=g.count;for(let A=S,C=S+U;A<C;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let P=new G,_=new G,D=new G,T=new G;function w(E){D.fromBufferAttribute(s,E),T.copy(D);let x=a[E];P.copy(x),P.sub(D.multiplyScalar(D.dot(x))).normalize(),_.crossVectors(T,x);let S=_.dot(l[E])<0?-1:1;c.setXYZW(E,P.x,P.y,P.z,S)}for(let E=0,x=I.length;E<x;++E){let g=I[E],S=g.start,U=g.count;for(let A=S,C=S+U;A<C;A+=3)w(t.getX(A+0)),w(t.getX(A+1)),w(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new G,r=new G,c=new G,a=new G,l=new G,h=new G,f=new G,m=new G;if(t)for(let p=0,d=t.count;p<d;p+=3){let o=t.getX(p+0),b=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,o),r.fromBufferAttribute(e,b),c.fromBufferAttribute(e,v),f.subVectors(c,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,o),l.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),a.add(f),l.add(f),h.add(f),n.setXYZ(o,a.x,a.y,a.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),f.subVectors(c,r),m.subVectors(s,r),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){let h=a.array,f=a.itemSize,m=a.normalized,p=new h.constructor(l.length*f),d=0,o=0;for(let b=0,v=l.length;b<v;b++){a.isInterleavedBufferAttribute?d=l[b]*a.data.stride+a.offset:d=l[b]*f;for(let u=0;u<f;u++)p[o++]=h[d++]}return new $t(p,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,m=h.length;f<m;f++){let p=h[f],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let a=0,l=c.length;a<l;a++){let h=c[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let m=0,p=h.length;m<p;m++){let d=h[m];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],m=r[h];for(let p=0,d=m.length;p<d;p++)f.push(m[p].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,f=c.length;h<f;h++){let m=c[h];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yc=new kt,di=new Tr,nr=new rn,$c=new G,ir=new G,sr=new G,rr=new G,ba=new G,ar=new G,Zc=new G,or=new G,Ht=class extends Ke{constructor(t=new se,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let f=a[l],m=r[l];f!==0&&(ba.fromBufferAttribute(m,t),c?ar.addScaledVector(ba,f):ar.addScaledVector(ba.sub(e),f))}e.add(ar)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(nr.containsPoint(di.origin)===!1&&(di.intersectSphere(nr,$c)===null||di.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Yc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Yc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(c))for(let o=0,b=p.length;o<b;o++){let v=p[o],u=c[v.materialIndex],I=Math.max(v.start,d.start),P=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let _=I,D=P;_<D;_+=3){let T=a.getX(_),w=a.getX(_+1),E=a.getX(_+2);s=cr(this,u,t,n,h,f,m,T,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let o=Math.max(0,d.start),b=Math.min(a.count,d.start+d.count);for(let v=o,u=b;v<u;v+=3){let I=a.getX(v),P=a.getX(v+1),_=a.getX(v+2);s=cr(this,c,t,n,h,f,m,I,P,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let o=0,b=p.length;o<b;o++){let v=p[o],u=c[v.materialIndex],I=Math.max(v.start,d.start),P=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let _=I,D=P;_<D;_+=3){let T=_,w=_+1,E=_+2;s=cr(this,u,t,n,h,f,m,T,w,E),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let o=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let v=o,u=b;v<u;v+=3){let I=v,P=v+1,_=v+2;s=cr(this,c,t,n,h,f,m,I,P,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function ku(i,t,e,n,s,r,c,a){let l;if(t.side===Ge?l=n.intersectTriangle(c,r,s,!0,a):l=n.intersectTriangle(s,r,c,t.side===ii,a),l===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(or);return h<e.near||h>e.far?null:{distance:h,point:or.clone(),object:i}}function cr(i,t,e,n,s,r,c,a,l,h){i.getVertexPosition(a,ir),i.getVertexPosition(l,sr),i.getVertexPosition(h,rr);let f=ku(i,t,e,n,ir,sr,rr,Zc);if(f){let m=new G;xi.getBarycoord(Zc,ir,sr,rr,m),s&&(f.uv=xi.getInterpolatedAttribute(s,a,l,h,m,new Kt)),r&&(f.uv1=xi.getInterpolatedAttribute(r,a,l,h,m,new Kt)),c&&(f.normal=xi.getInterpolatedAttribute(c,a,l,h,m,new G),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new G,materialIndex:0};xi.getNormal(ir,sr,rr,p.normal),f.face=p,f.barycoord=m}return f}var Fs=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let a=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],h=[],f=[],m=[],p=0,d=0;o("z","y","x",-1,-1,n,e,t,c,r,0),o("z","y","x",1,-1,n,e,-t,c,r,1),o("x","z","y",1,1,t,n,e,s,c,2),o("x","z","y",1,-1,t,n,-e,s,c,3),o("x","y","z",1,-1,t,e,n,s,r,4),o("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function o(b,v,u,I,P,_,D,T,w,E,x){let g=_/w,S=D/E,U=_/2,A=D/2,C=T/2,z=w+1,N=E+1,H=0,F=0,nt=new G;for(let B=0;B<N;B++){let j=B*S-A;for(let ot=0;ot<z;ot++){let at=ot*g-U;nt[b]=at*I,nt[v]=j*P,nt[u]=C,h.push(nt.x,nt.y,nt.z),nt[b]=0,nt[v]=0,nt[u]=T>0?1:-1,f.push(nt.x,nt.y,nt.z),m.push(ot/w),m.push(1-B/E),H+=1}}for(let B=0;B<E;B++)for(let j=0;j<w;j++){let ot=p+j+z*B,at=p+j+z*(B+1),k=p+(j+1)+z*(B+1),Q=p+(j+1)+z*B;l.push(ot,at,Q),l.push(at,k,Q),F+=6}a.addGroup(d,F,x),d+=F,p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Hu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ol(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Vu={clone:rs,merge:Ne},Gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gu,this.fragmentShader=Wu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Hu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},as=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new G,Kc=new Kt,Jc=new Kt,Ce=class extends as{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,Jc),e.subVectors(Jc,Kc)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,h=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/h,s*=c.width/l,n*=c.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,_o=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Gi,Wi,t,e);r.layers=this.layers,this.add(r);let c=new Ce(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let a=new Ce(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let l=new Ce(Gi,Wi,t,e);l.layers=this.layers,this.add(l);let h=new Ce(Gi,Wi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,a,l]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,a,l,h,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),o=t.xr.enabled;t.xr.enabled=!1;let b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=b,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(m,p,d),t.xr.enabled=o,n.texture.needsPMREMUpdate=!0}},Ir=class extends Ze{constructor(t,e,n,s,r,c,a,l,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,c,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ni});r.uniforms.tEquirect.value=e;let c=new Ht(s,r),a=e.minFilter;return e.minFilter===nn&&(e.minFilter=xe),new _o(1,10,this).update(t,c),e.minFilter=a,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},Sa=new G,qu=new G,Xu=new Yt,Dn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sa.subVectors(n,e).cross(qu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xu.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new rn,lr=new G,ai=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,c=new Dn){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],c=s[1],a=s[2],l=s[3],h=s[4],f=s[5],m=s[6],p=s[7],d=s[8],o=s[9],b=s[10],v=s[11],u=s[12],I=s[13],P=s[14],_=s[15];if(n[0].setComponents(l-r,p-h,v-d,_-u).normalize(),n[1].setComponents(l+r,p+h,v+d,_+u).normalize(),n[2].setComponents(l+c,p+f,v+o,_+I).normalize(),n[3].setComponents(l-c,p-f,v-o,_-I).normalize(),n[4].setComponents(l-a,p-m,v-b,_-P).normalize(),e===zn)n[5].setComponents(l+a,p+m,v+b,_+P).normalize();else if(e===Sr)n[5].setComponents(a,m,b,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bl(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yu(i){let t=new WeakMap;function e(a,l){let h=a.array,f=a.usage,m=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,l,h){let f=l.array,m=l.updateRanges;if(i.bindBuffer(h,a),m.length===0)i.bufferSubData(h,0,f);else{m.sort((d,o)=>d.start-o.start);let p=0;for(let d=1;d<m.length;d++){let o=m[p],b=m[d];b.start<=o.start+o.count+1?o.count=Math.max(o.count,b.start+b.count-o.start):(++p,m[p]=b)}m.length=p+1;for(let d=0,o=m.length;d<o;d++){let b=m[d];i.bufferSubData(h,b.start*f.BYTES_PER_ELEMENT,f,b.start,b.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:c}}var os=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,f=l+1,m=t/a,p=e/l,d=[],o=[],b=[],v=[];for(let u=0;u<f;u++){let I=u*p-c;for(let P=0;P<h;P++){let _=P*m-r;o.push(_,-I,0),b.push(0,0,1),v.push(P/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let I=0;I<a;I++){let P=I+h*u,_=I+h*(u+1),D=I+1+h*(u+1),T=I+1+h*u;d.push(P,_,T),d.push(_,D,T)}this.setIndex(d),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},$u=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zu=`#ifdef USE_ALPHAHASH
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
#endif`,Ku=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ju=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,ef=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nf=`#ifdef USE_BATCHING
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
#endif`,sf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,of=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,lf=`#ifdef USE_BUMPMAP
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
#endif`,hf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xf=`#define PI 3.141592653589793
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
} // validated`,yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ef="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Af=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Lf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Uf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Df=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ff=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Of=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kf=`uniform bool receiveShadow;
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
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,$f=`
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
#endif`,Zf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ed=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,id=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sd=`#if defined( USE_POINTS_UV )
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
#endif`,rd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ad=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,od=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ld=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hd=`#ifdef USE_MORPHTARGETS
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
#endif`,ud=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vd=`#ifdef USE_NORMALMAP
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
#endif`,xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ed=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ad=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ud=`float getShadowMask() {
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
}`,Dd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Fd=`#ifdef USE_SKINNING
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
#endif`,Nd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,zd=`#ifdef USE_SKINNING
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
#endif`,Od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vd=`#ifdef USE_TRANSMISSION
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
#endif`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$d=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zd=`uniform sampler2D t2D;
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`#include <common>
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
}`,ep=`#if DEPTH_PACKING == 3200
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
}`,np=`#define DISTANCE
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
}`,ip=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,lp=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,up=`#define LAMBERT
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
}`,fp=`#define MATCAP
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
}`,dp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,xp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,_p=`#define TOON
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
}`,Mp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 color;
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
}`,Tp=`uniform float rotation;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:$u,alphahash_pars_fragment:Zu,alphamap_fragment:Ku,alphamap_pars_fragment:Ju,alphatest_fragment:ju,alphatest_pars_fragment:Qu,aomap_fragment:tf,aomap_pars_fragment:ef,batching_pars_vertex:nf,batching_vertex:sf,begin_vertex:rf,beginnormal_vertex:af,bsdfs:of,iridescence_fragment:cf,bumpmap_pars_fragment:lf,clipping_planes_fragment:hf,clipping_planes_pars_fragment:uf,clipping_planes_pars_vertex:ff,clipping_planes_vertex:df,color_fragment:pf,color_pars_fragment:mf,color_pars_vertex:gf,color_vertex:vf,common:xf,cube_uv_reflection_fragment:yf,defaultnormal_vertex:_f,displacementmap_pars_vertex:Mf,displacementmap_vertex:bf,emissivemap_fragment:Sf,emissivemap_pars_fragment:wf,colorspace_fragment:Ef,colorspace_pars_fragment:Tf,envmap_fragment:Af,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Cf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Hf,envmap_vertex:If,fog_vertex:Lf,fog_pars_vertex:Uf,fog_fragment:Df,fog_pars_fragment:Ff,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:zf,lights_lambert_fragment:Of,lights_lambert_pars_fragment:Bf,lights_pars_begin:kf,lights_toon_fragment:Vf,lights_toon_pars_fragment:Gf,lights_phong_fragment:Wf,lights_phong_pars_fragment:qf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:$f,lights_fragment_maps:Zf,lights_fragment_end:Kf,logdepthbuf_fragment:Jf,logdepthbuf_pars_fragment:jf,logdepthbuf_pars_vertex:Qf,logdepthbuf_vertex:td,map_fragment:ed,map_pars_fragment:nd,map_particle_fragment:id,map_particle_pars_fragment:sd,metalnessmap_fragment:rd,metalnessmap_pars_fragment:ad,morphinstance_vertex:od,morphcolor_vertex:cd,morphnormal_vertex:ld,morphtarget_pars_vertex:hd,morphtarget_vertex:ud,normal_fragment_begin:fd,normal_fragment_maps:dd,normal_pars_fragment:pd,normal_pars_vertex:md,normal_vertex:gd,normalmap_pars_fragment:vd,clearcoat_normal_fragment_begin:xd,clearcoat_normal_fragment_maps:yd,clearcoat_pars_fragment:_d,iridescence_pars_fragment:Md,opaque_fragment:bd,packing:Sd,premultiplied_alpha_fragment:wd,project_vertex:Ed,dithering_fragment:Td,dithering_pars_fragment:Ad,roughnessmap_fragment:Rd,roughnessmap_pars_fragment:Cd,shadowmap_pars_fragment:Pd,shadowmap_pars_vertex:Id,shadowmap_vertex:Ld,shadowmask_pars_fragment:Ud,skinbase_vertex:Dd,skinning_pars_vertex:Fd,skinning_vertex:Nd,skinnormal_vertex:zd,specularmap_fragment:Od,specularmap_pars_fragment:Bd,tonemapping_fragment:kd,tonemapping_pars_fragment:Hd,transmission_fragment:Vd,transmission_pars_fragment:Gd,uv_pars_fragment:Wd,uv_pars_vertex:qd,uv_vertex:Xd,worldpos_vertex:Yd,background_vert:$d,background_frag:Zd,backgroundCube_vert:Kd,backgroundCube_frag:Jd,cube_vert:jd,cube_frag:Qd,depth_vert:tp,depth_frag:ep,distanceRGBA_vert:np,distanceRGBA_frag:ip,equirect_vert:sp,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:op,meshbasic_vert:cp,meshbasic_frag:lp,meshlambert_vert:hp,meshlambert_frag:up,meshmatcap_vert:fp,meshmatcap_frag:dp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:vp,meshphysical_vert:xp,meshphysical_frag:yp,meshtoon_vert:_p,meshtoon_frag:Mp,points_vert:bp,points_frag:Sp,shadow_vert:wp,shadow_frag:Ep,sprite_vert:Tp,sprite_frag:Ap},Pt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ne([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ne([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ne([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ne([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ne([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ne([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ne([Pt.points,Pt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ne([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ne([Pt.common,Pt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ne([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ne([Pt.sprite,Pt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ne([Pt.common,Pt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ne([Pt.lights,Pt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Mn.physical={uniforms:Ne([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var hr={r:0,b:0,g:0},mi=new Ue,Rp=new kt;function Cp(i,t,e,n,s,r,c){let a=new ee(0),l=r===!0?0:1,h,f,m=null,p=0,d=null;function o(I){let P=I.isScene===!0?I.background:null;return P&&P.isTexture&&(P=(I.backgroundBlurriness>0?e:t).get(P)),P}function b(I){let P=!1,_=o(I);_===null?u(a,l):_&&_.isColor&&(u(_,1),P=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,c):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(I,P){let _=o(P);_&&(_.isCubeTexture||_.mapping===Or)?(f===void 0&&(f=new Ht(new Fs(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:rs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),mi.copy(P.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),f.material.uniforms.envMap.value=_,f.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Rp.makeRotationFromEuler(mi)),f.material.toneMapped=Qt.getTransfer(_.colorSpace)!==le,(m!==_||p!==_.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,m=_,p=_.version,d=i.toneMapping),f.layers.enableAll(),I.unshift(f,f.geometry,f.material,0,0,null)):_&&_.isTexture&&(h===void 0&&(h=new Ht(new os(2,2),new Be({name:"BackgroundMaterial",uniforms:rs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=_,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),h.material.uniforms.uvTransform.value.copy(_.matrix),(m!==_||p!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,m=_,p=_.version,d=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function u(I,P){I.getRGB(hr,Ol(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,P,c)}return{getClearColor:function(){return a},setClearColor:function(I,P=1){a.set(I),l=P,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,u(a,l)},render:b,addToRenderList:v}}function Pp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,c=!1;function a(g,S,U,A,C){let z=!1,N=m(A,U,S);r!==N&&(r=N,h(r.object)),z=d(g,A,U,C),z&&o(g,A,U,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(z||c)&&(c=!1,_(g,S,U,A),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function h(g){return i.bindVertexArray(g)}function f(g){return i.deleteVertexArray(g)}function m(g,S,U){let A=U.wireframe===!0,C=n[g.id];C===void 0&&(C={},n[g.id]=C);let z=C[S.id];z===void 0&&(z={},C[S.id]=z);let N=z[A];return N===void 0&&(N=p(l()),z[A]=N),N}function p(g){let S=[],U=[],A=[];for(let C=0;C<e;C++)S[C]=0,U[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:U,attributeDivisors:A,object:g,attributes:{},index:null}}function d(g,S,U,A){let C=r.attributes,z=S.attributes,N=0,H=U.getAttributes();for(let F in H)if(H[F].location>=0){let B=C[F],j=z[F];if(j===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(j=g.instanceColor)),B===void 0||B.attribute!==j||j&&B.data!==j.data)return!0;N++}return r.attributesNum!==N||r.index!==A}function o(g,S,U,A){let C={},z=S.attributes,N=0,H=U.getAttributes();for(let F in H)if(H[F].location>=0){let B=z[F];B===void 0&&(F==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),F==="instanceColor"&&g.instanceColor&&(B=g.instanceColor));let j={};j.attribute=B,B&&B.data&&(j.data=B.data),C[F]=j,N++}r.attributes=C,r.attributesNum=N,r.index=A}function b(){let g=r.newAttributes;for(let S=0,U=g.length;S<U;S++)g[S]=0}function v(g){u(g,0)}function u(g,S){let U=r.newAttributes,A=r.enabledAttributes,C=r.attributeDivisors;U[g]=1,A[g]===0&&(i.enableVertexAttribArray(g),A[g]=1),C[g]!==S&&(i.vertexAttribDivisor(g,S),C[g]=S)}function I(){let g=r.newAttributes,S=r.enabledAttributes;for(let U=0,A=S.length;U<A;U++)S[U]!==g[U]&&(i.disableVertexAttribArray(U),S[U]=0)}function P(g,S,U,A,C,z,N){N===!0?i.vertexAttribIPointer(g,S,U,C,z):i.vertexAttribPointer(g,S,U,A,C,z)}function _(g,S,U,A){b();let C=A.attributes,z=U.getAttributes(),N=S.defaultAttributeValues;for(let H in z){let F=z[H];if(F.location>=0){let nt=C[H];if(nt===void 0&&(H==="instanceMatrix"&&g.instanceMatrix&&(nt=g.instanceMatrix),H==="instanceColor"&&g.instanceColor&&(nt=g.instanceColor)),nt!==void 0){let B=nt.normalized,j=nt.itemSize,ot=t.get(nt);if(ot===void 0)continue;let at=ot.buffer,k=ot.type,Q=ot.bytesPerElement,V=k===i.INT||k===i.UNSIGNED_INT||nt.gpuType===Zo;if(nt.isInterleavedBufferAttribute){let q=nt.data,K=q.stride,st=nt.offset;if(q.isInstancedInterleavedBuffer){for(let ht=0;ht<F.locationSize;ht++)u(F.location+ht,q.meshPerAttribute);g.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<F.locationSize;ht++)v(F.location+ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ht=0;ht<F.locationSize;ht++)P(F.location+ht,j/F.locationSize,k,B,K*Q,(st+j/F.locationSize*ht)*Q,V)}else{if(nt.isInstancedBufferAttribute){for(let q=0;q<F.locationSize;q++)u(F.location+q,nt.meshPerAttribute);g.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let q=0;q<F.locationSize;q++)v(F.location+q);i.bindBuffer(i.ARRAY_BUFFER,at);for(let q=0;q<F.locationSize;q++)P(F.location+q,j/F.locationSize,k,B,j*Q,j/F.locationSize*q*Q,V)}}else if(N!==void 0){let B=N[H];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(F.location,B);break;case 3:i.vertexAttrib3fv(F.location,B);break;case 4:i.vertexAttrib4fv(F.location,B);break;default:i.vertexAttrib1fv(F.location,B)}}}}I()}function D(){E();for(let g in n){let S=n[g];for(let U in S){let A=S[U];for(let C in A)f(A[C].object),delete A[C];delete S[U]}delete n[g]}}function T(g){if(n[g.id]===void 0)return;let S=n[g.id];for(let U in S){let A=S[U];for(let C in A)f(A[C].object),delete A[C];delete S[U]}delete n[g.id]}function w(g){for(let S in n){let U=n[S];if(U[g.id]===void 0)continue;let A=U[g.id];for(let C in A)f(A[C].object),delete A[C];delete U[g.id]}}function E(){x(),c=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfProgram:w,initAttributes:b,enableAttribute:v,disableUnusedAttributes:I}}function Ip(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function c(h,f,m){m!==0&&(i.drawArraysInstanced(n,h,f,m),e.update(f,n,m))}function a(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,m);let d=0;for(let o=0;o<m;o++)d+=f[o];e.update(d,n,1)}function l(h,f,m,p){if(m===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let o=0;o<h.length;o++)c(h[o],f[o],p[o]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,p,0,m);let o=0;for(let b=0;b<m;b++)o+=f[b]*p[b];e.update(o,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(w){return!(w!==we&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let E=w===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Bn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==dn&&!E)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),o=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=o>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:c,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:o,maxTextureSize:b,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:I,maxVaryings:P,maxFragmentUniforms:_,vertexTextures:D,maxSamples:T}}function Up(i){let t=this,e=null,n=0,s=!1,r=!1,c=new Dn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let d=m.length!==0||p||n!==0||s;return s=p,n=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,d){let o=m.clippingPlanes,b=m.clipIntersection,v=m.clipShadows,u=i.get(m);if(!s||o===null||o.length===0||r&&!v)r?f(null):h();else{let I=r?0:n,P=I*4,_=u.clippingState||null;l.value=_,_=f(o,p,P,d);for(let D=0;D!==P;++D)_[D]=e[D];u.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=I}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,d,o){let b=m!==null?m.length:0,v=null;if(b!==0){if(v=l.value,o!==!0||v===null){let u=d+b*4,I=p.matrixWorldInverse;a.getNormalMatrix(I),(v===null||v.length<u)&&(v=new Float32Array(u));for(let P=0,_=d;P!==b;++P,_+=4)c.copy(m[P]).applyMatrix4(I,a),c.normal.toArray(v,_),v[_+3]=c.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function Dp(i){let t=new WeakMap;function e(c,a){return a===Ha?c.mapping=Qi:a===Va&&(c.mapping=ts),c}function n(c){if(c&&c.isTexture){let a=c.mapping;if(a===Ha||a===Va)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let h=new Mo(l.height);return h.fromEquirectangularTexture(i,c),t.set(c,h),c.addEventListener("dispose",s),e(h.texture,c.mapping)}else return null}}return c}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ns=class extends as{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,c=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,c,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,jc=[.125,.215,.35,.446,.526,.582],yi=20,wa=new Ns,Qc=new ee,Ea=null,Ta=0,Aa=0,Ra=!1,vi=(1+Math.sqrt(5))/2,qi=1/vi,tl=[new G(-vi,qi,0),new G(vi,qi,0),new G(-qi,0,vi),new G(qi,0,vi),new G(0,vi,-qi),new G(0,vi,qi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],Lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:mn,format:we,colorSpace:oi,depthBuffer:!1},s=el(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fp(r)),this._blurMaterial=Np(r,t,e)}return s}_compileMaterial(t){let e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){let a=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(Qc),f.toneMapping=bn,f.autoClear=!1;let d=new Rr({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),o=new Ht(new Fs,d),b=!1,v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,b=!0):(d.color.copy(Qc),b=!0);for(let u=0;u<6;u++){let I=u%3;I===0?(a.up.set(0,l[u],0),a.lookAt(h[u],0,0)):I===1?(a.up.set(0,0,l[u]),a.lookAt(0,h[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,h[u]));let P=this._cubeSize;ur(s,I*P,u>2?P:0,P,P),f.setRenderTarget(s),b&&f.render(o,a),f.render(t,a)}o.geometry.dispose(),o.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new Ht(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tl[(s-r-1)%tl.length];this._blur(t,r-1,r,c,a)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,a){let l=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new Ht(this._lodPlanes[s],h),p=h.uniforms,d=this._sizeLods[n]-1,o=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),b=r/o,v=isFinite(r)?1+Math.floor(f*b):yi;v>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${yi}`);let u=[],I=0;for(let w=0;w<yi;++w){let E=w/b,x=Math.exp(-E*E/2);u.push(x),w===0?I+=x:w<v&&(I+=2*x)}for(let w=0;w<u.length;w++)u[w]=u[w]/I;p.envMap.value=t.texture,p.samples.value=v,p.weights.value=u,p.latitudinal.value=c==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:P}=this;p.dTheta.value=o,p.mipInt.value=P-n;let _=this._sizeLods[s],D=3*_*(s>P-Yi?s-P+Yi:0),T=4*(this._cubeSize-_);ur(e,D,T,3*_,2*_),l.setRenderTarget(e),l.render(m,wa)}};function Fp(i){let t=[],e=[],n=[],s=i,r=i-Yi+1+jc.length;for(let c=0;c<r;c++){let a=Math.pow(2,s);e.push(a);let l=1/a;c>i-Yi?l=jc[c-i+Yi-1]:c===0&&(l=0),n.push(l);let h=1/(a-2),f=-h,m=1+h,p=[f,f,m,f,m,m,f,f,m,m,f,m],d=6,o=6,b=3,v=2,u=1,I=new Float32Array(b*o*d),P=new Float32Array(v*o*d),_=new Float32Array(u*o*d);for(let T=0;T<d;T++){let w=T%3*2/3-1,E=T>2?0:-1,x=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];I.set(x,b*o*T),P.set(p,v*o*T);let g=[T,T,T,T,T,T];_.set(g,u*o*T)}let D=new se;D.setAttribute("position",new $t(I,b)),D.setAttribute("uv",new $t(P,v)),D.setAttribute("faceIndex",new $t(_,u)),t.push(D),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function el(i,t,e){let n=new Oe(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Np(i,t,e){let n=new Float32Array(yi),s=new G(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function nl(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function il(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function nc(){return`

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
	`}function zp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ha||l===Va,f=l===Qi||l===ts;if(h||f){let m=t.get(a),p=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Lr(i)),m=h?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let d=a.image;return h&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Lr(i)),m=h?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function Op(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bp(i,t,e,n){let s={},r=new WeakMap;function c(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let o in p.attributes)t.remove(p.attributes[o]);for(let o in p.morphAttributes){let b=p.morphAttributes[o];for(let v=0,u=b.length;v<u;v++)t.remove(b[v])}p.removeEventListener("dispose",c),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(m,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let o in p)t.update(p[o],i.ARRAY_BUFFER);let d=m.morphAttributes;for(let o in d){let b=d[o];for(let v=0,u=b.length;v<u;v++)t.update(b[v],i.ARRAY_BUFFER)}}function h(m){let p=[],d=m.index,o=m.attributes.position,b=0;if(d!==null){let I=d.array;b=d.version;for(let P=0,_=I.length;P<_;P+=3){let D=I[P+0],T=I[P+1],w=I[P+2];p.push(D,T,T,w,w,D)}}else if(o!==void 0){let I=o.array;b=o.version;for(let P=0,_=I.length/3-1;P<_;P+=3){let D=P+0,T=P+1,w=P+2;p.push(D,T,T,w,w,D)}}else return;let v=new(Fl(p)?Pr:Cr)(p,1);v.version=b;let u=r.get(m);u&&t.remove(u),r.set(m,v)}function f(m){let p=r.get(m);if(p){let d=m.index;d!==null&&p.version<d.version&&h(m)}else h(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function kp(i,t,e){let n;function s(p){n=p}let r,c;function a(p){r=p.type,c=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*c),e.update(d,n,1)}function h(p,d,o){o!==0&&(i.drawElementsInstanced(n,d,r,p*c,o),e.update(d,n,o))}function f(p,d,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,o);let v=0;for(let u=0;u<o;u++)v+=d[u];e.update(v,n,1)}function m(p,d,o,b){if(o===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<p.length;u++)h(p[u]/c,d[u],b[u]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,b,0,o);let u=0;for(let I=0;I<o;I++)u+=d[I]*b[I];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Hp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,a){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vp(i,t,e){let n=new WeakMap,s=new oe;function r(c,a,l){let h=c.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==m){let x=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,o=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],I=a.morphAttributes.color||[],P=0;d===!0&&(P=1),o===!0&&(P=2),b===!0&&(P=3);let _=a.attributes.position.count*P,D=1;_>t.maxTextureSize&&(D=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let T=new Float32Array(_*D*4*m),w=new ss(T,_,D,m);w.type=dn,w.needsUpdate=!0;let E=P*4;for(let g=0;g<m;g++){let S=v[g],U=u[g],A=I[g],C=_*D*4*g;for(let z=0;z<S.count;z++){let N=z*E;d===!0&&(s.fromBufferAttribute(S,z),T[C+N+0]=s.x,T[C+N+1]=s.y,T[C+N+2]=s.z,T[C+N+3]=0),o===!0&&(s.fromBufferAttribute(U,z),T[C+N+4]=s.x,T[C+N+5]=s.y,T[C+N+6]=s.z,T[C+N+7]=0),b===!0&&(s.fromBufferAttribute(A,z),T[C+N+8]=s.x,T[C+N+9]=s.y,T[C+N+10]=s.z,T[C+N+11]=A.itemSize===4?s.w:1)}}p={count:m,texture:w,size:new Kt(_,D)},n.set(a,p),a.addEventListener("dispose",x)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let d=0;for(let b=0;b<h.length;b++)d+=h[b];let o=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",o),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Gp(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return m}function c(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:c}}var cs=class extends Ze{constructor(t,e,n,s,r,c,a,l,h,f=Zi){if(f!==Zi&&f!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Zi&&(n=kn),n===void 0&&f===is&&(n=ns),super(null,s,r,c,a,l,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kl=new Ze,sl=new cs(1,1),Hl=new ss,Vl=new Ds,Gl=new Ir,rl=[],al=[],ol=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rl[s];if(r===void 0&&(r=new Float32Array(s),rl[s]=r),t!==0){n.toArray(r,0);for(let c=1,a=0;c!==t;++c)a+=e,i[c].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=al[t];e===void 0&&(e=new Int32Array(t),al[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function $p(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),Te(e,n)}}function Zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Te(e,n)}}function Kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ol.set(n),i.uniformMatrix4fv(this.addr,!1,ol),Te(e,n)}}function Jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sl.compareFunction=Hr,r=sl):r=kl,e.setTexture2D(t||r,s)}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vl,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Gl,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hl,s)}function lm(i){switch(i){case 5126:return Wp;case 35664:return qp;case 35665:return Xp;case 35666:return Yp;case 35674:return $p;case 35675:return Zp;case 35676:return Kp;case 5124:case 35670:return Jp;case 35667:case 35671:return jp;case 35668:case 35672:return Qp;case 35669:case 35673:return tm;case 5125:return em;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return cm}}function hm(i,t){i.uniform1fv(this.addr,t)}function um(i,t){let e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function fm(i,t){let e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function dm(i,t){let e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function pm(i,t){let e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mm(i,t){let e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gm(i,t){let e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vm(i,t){i.uniform1iv(this.addr,t)}function xm(i,t){i.uniform2iv(this.addr,t)}function ym(i,t){i.uniform3iv(this.addr,t)}function _m(i,t){i.uniform4iv(this.addr,t)}function Mm(i,t){i.uniform1uiv(this.addr,t)}function bm(i,t){i.uniform2uiv(this.addr,t)}function Sm(i,t){i.uniform3uiv(this.addr,t)}function wm(i,t){i.uniform4uiv(this.addr,t)}function Em(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||kl,r[c])}function Tm(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Vl,r[c])}function Am(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Gl,r[c])}function Rm(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Hl,r[c])}function Cm(i){switch(i){case 5126:return hm;case 35664:return um;case 35665:return fm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return vm;case 35667:case 35671:return xm;case 35668:case 35672:return ym;case 35669:case 35673:return _m;case 5125:return Mm;case 36294:return bm;case 36295:return Sm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Em;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return Rm}}var bo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lm(e.type)}},So=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cm(e.type)}},wo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function hl(i,t){i.seq.push(t),i.map[t.id]=t}function Pm(i,t,e){let n=i.name,s=n.length;for(Ca.lastIndex=0;;){let r=Ca.exec(n),c=Ca.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&c+2===s){hl(e,h===void 0?new bo(a,i,t):new So(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new wo(a),hl(e,m)),e=m}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);Pm(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function ul(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Im=37297,Lm=0;function Um(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let a=c+1;n.push(`${a===t?">":" "} ${a}: ${e[c]}`)}return n.join(`
`)}var fl=new Yt;function Dm(i){Qt._getMatrix(fl,Qt.workingColorSpace,i);let t=`mat3( ${fl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Um(i.getShaderSource(t),c)}else return s}function Fm(i,t){let e=Dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Nm(i,t){let e;switch(t){case Hh:e="Linear";break;case Vh:e="Reinhard";break;case Gh:e="Cineon";break;case Wh:e="ACESFilmic";break;case Xh:e="AgX";break;case Yh:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fr=new G;function zm(){Qt.getLuminanceCoefficients(fr);let i=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Om(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Bm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function km(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:a}}return e}function Rs(i){return i!==""}function pl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(Hm,Gm)}var Vm=new Map;function Gm(i,t){let e=Zt[t];if(e===void 0){let n=Vm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eo(e)}var Wm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(i){return i.replace(Wm,qm)}function qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Xm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===wh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function Ym(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $m(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Zm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case El:t="ENVMAP_BLENDING_MULTIPLY";break;case Bh:t="ENVMAP_BLENDING_MIX";break;case kh:t="ENVMAP_BLENDING_ADD";break}return t}function Km(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Jm(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,a=e.fragmentShader,l=Xm(e),h=Ym(e),f=$m(e),m=Zm(e),p=Km(e),d=Om(e),o=Bm(r),b=s.createProgram(),v,u,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o].filter(Rs).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o].filter(Rs).join(`
`),u.length>0&&(u+=`
`)):(v=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),u=[vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bn?Nm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Fm("linearToOutputTexel",e.outputColorSpace),zm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),c=Eo(c),c=pl(c,e),c=ml(c,e),a=Eo(a),a=pl(a,e),a=ml(a,e),c=gl(c),a=gl(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===ye?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ye?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let P=I+v+c,_=I+u+a,D=ul(s,s.VERTEX_SHADER,P),T=ul(s,s.FRAGMENT_SHADER,_);s.attachShader(b,D),s.attachShader(b,T),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function w(S){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(b).trim(),A=s.getShaderInfoLog(D).trim(),C=s.getShaderInfoLog(T).trim(),z=!0,N=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,b,D,T);else{let H=dl(s,D,"vertex"),F=dl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+U+`
`+H+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(A===""||C==="")&&(N=!1);N&&(S.diagnostics={runnable:z,programLog:U,vertexShader:{log:A,prefix:v},fragmentShader:{log:C,prefix:u}})}s.deleteShader(D),s.deleteShader(T),E=new Ji(s,b),x=km(s,b)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let x;this.getAttributes=function(){return x===void 0&&w(this),x};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(b,Im)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lm++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=D,this.fragmentShader=T,this}var jm=0,To=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ao(t),e.set(t,n)),n}},Ao=class{constructor(t){this.id=jm++,this.code=t,this.usedTimes=0}};function Qm(i,t,e,n,s,r,c){let a=new Ar,l=new To,h=new Set,f=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(x){return h.add(x),x===0?"uv":`uv${x}`}function v(x,g,S,U,A){let C=U.fog,z=A.geometry,N=x.isMeshStandardMaterial?U.environment:null,H=(x.isMeshStandardMaterial?e:t).get(x.envMap||N),F=H&&H.mapping===Or?H.image.height:null,nt=o[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=B!==void 0?B.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let at,k,Q,V;if(nt){let re=Mn[nt];at=re.vertexShader,k=re.fragmentShader}else at=x.vertexShader,k=x.fragmentShader,l.update(x),Q=l.getVertexShaderID(x),V=l.getFragmentShaderID(x);let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),st=A.isInstancedMesh===!0,ht=A.isBatchedMesh===!0,Mt=!!x.map,J=!!x.matcap,Z=!!H,R=!!x.aoMap,lt=!!x.lightMap,Y=!!x.bumpMap,W=!!x.normalMap,dt=!!x.displacementMap,At=!!x.emissiveMap,ut=!!x.metalnessMap,M=!!x.roughnessMap,y=x.anisotropy>0,O=x.clearcoat>0,it=x.dispersion>0,rt=x.iridescence>0,ct=x.sheen>0,bt=x.transmission>0,xt=y&&!!x.anisotropyMap,St=O&&!!x.clearcoatMap,Ft=O&&!!x.clearcoatNormalMap,wt=O&&!!x.clearcoatRoughnessMap,$=rt&&!!x.iridescenceMap,gt=rt&&!!x.iridescenceThicknessMap,yt=ct&&!!x.sheenColorMap,vt=ct&&!!x.sheenRoughnessMap,Lt=!!x.specularMap,Rt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,X=bt&&!!x.transmissionMap,Et=bt&&!!x.thicknessMap,ft=!!x.gradientMap,_t=!!x.alphaMap,Ct=x.alphaTest>0,It=!!x.alphaHash,Vt=!!x.extensions,ue=bn;x.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ce={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:at,fragmentShader:k,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:V,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ht,batchingColor:ht&&A._colorsTexture!==null,instancing:st,instancingColor:st&&A.instanceColor!==null,instancingMorph:st&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:oi,alphaToCoverage:!!x.alphaToCoverage,map:Mt,matcap:J,envMap:Z,envMapMode:Z&&H.mapping,envMapCubeUVHeight:F,aoMap:R,lightMap:lt,bumpMap:Y,normalMap:W,displacementMap:p&&dt,emissiveMap:At,normalMapObjectSpace:W&&x.normalMapType===jh,normalMapTangentSpace:W&&x.normalMapType===Jh,metalnessMap:ut,roughnessMap:M,anisotropy:y,anisotropyMap:xt,clearcoat:O,clearcoatMap:St,clearcoatNormalMap:Ft,clearcoatRoughnessMap:wt,dispersion:it,iridescence:rt,iridescenceMap:$,iridescenceThicknessMap:gt,sheen:ct,sheenColorMap:yt,sheenRoughnessMap:vt,specularMap:Lt,specularColorMap:Rt,specularIntensityMap:Gt,transmission:bt,transmissionMap:X,thicknessMap:Et,gradientMap:ft,opaque:x.transparent===!1&&x.blending===$i&&x.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ct,alphaHash:It,combine:x.combine,mapUv:Mt&&b(x.map.channel),aoMapUv:R&&b(x.aoMap.channel),lightMapUv:lt&&b(x.lightMap.channel),bumpMapUv:Y&&b(x.bumpMap.channel),normalMapUv:W&&b(x.normalMap.channel),displacementMapUv:dt&&b(x.displacementMap.channel),emissiveMapUv:At&&b(x.emissiveMap.channel),metalnessMapUv:ut&&b(x.metalnessMap.channel),roughnessMapUv:M&&b(x.roughnessMap.channel),anisotropyMapUv:xt&&b(x.anisotropyMap.channel),clearcoatMapUv:St&&b(x.clearcoatMap.channel),clearcoatNormalMapUv:Ft&&b(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&b(x.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&b(x.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&b(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&b(x.sheenColorMap.channel),sheenRoughnessMapUv:vt&&b(x.sheenRoughnessMap.channel),specularMapUv:Lt&&b(x.specularMap.channel),specularColorMapUv:Rt&&b(x.specularColorMap.channel),specularIntensityMapUv:Gt&&b(x.specularIntensityMap.channel),transmissionMapUv:X&&b(x.transmissionMap.channel),thicknessMapUv:Et&&b(x.thicknessMap.channel),alphaMapUv:_t&&b(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(W||y),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!z.attributes.uv&&(Mt||_t),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:K,skinning:A.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ot,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&S.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Mt&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ae,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Vt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&x.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ce.vertexUv1s=h.has(1),ce.vertexUv2s=h.has(2),ce.vertexUv3s=h.has(3),h.clear(),ce}function u(x){let g=[];if(x.shaderID?g.push(x.shaderID):(g.push(x.customVertexShaderID),g.push(x.customFragmentShaderID)),x.defines!==void 0)for(let S in x.defines)g.push(S),g.push(x.defines[S]);return x.isRawShaderMaterial===!1&&(I(g,x),P(g,x),g.push(i.outputColorSpace)),g.push(x.customProgramCacheKey),g.join()}function I(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}function P(x,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),x.push(a.mask)}function _(x){let g=o[x.type],S;if(g){let U=Mn[g];S=Vu.clone(U.uniforms)}else S=x.uniforms;return S}function D(x,g){let S;for(let U=0,A=f.length;U<A;U++){let C=f[U];if(C.cacheKey===g){S=C,++S.usedTimes;break}}return S===void 0&&(S=new Jm(i,g,x,r),f.push(S)),S}function T(x){if(--x.usedTimes===0){let g=f.indexOf(x);f[g]=f[f.length-1],f.pop(),x.destroy()}}function w(x){l.remove(x)}function E(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:_,acquireProgram:D,releaseProgram:T,releaseShaderCache:w,programs:f,dispose:E}}function t0(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let a=i.get(c);return a===void 0&&(a={},i.set(c,a)),a}function n(c){i.delete(c)}function s(c,a,l){i.get(c)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function e0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function yl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(m,p,d,o,b,v){let u=i[t];return u===void 0?(u={id:m.id,object:m,geometry:p,material:d,groupOrder:o,renderOrder:m.renderOrder,z:b,group:v},i[t]=u):(u.id=m.id,u.object=m,u.geometry=p,u.material=d,u.groupOrder=o,u.renderOrder=m.renderOrder,u.z=b,u.group=v),t++,u}function a(m,p,d,o,b,v){let u=c(m,p,d,o,b,v);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(m,p,d,o,b,v){let u=c(m,p,d,o,b,v);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function h(m,p){e.length>1&&e.sort(m||e0),n.length>1&&n.sort(p||xl),s.length>1&&s.sort(p||xl)}function f(){for(let m=t,p=i.length;m<p;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:h}}function n0(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new yl,i.set(n,[c])):s>=r.length?(c=new yl,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function i0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new ee};break;case"SpotLight":e={position:new G,direction:new G,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function s0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var r0=0;function a0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function o0(i){let t=new i0,e=s0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new G);let s=new G,r=new kt,c=new kt;function a(h){let f=0,m=0,p=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,o=0,b=0,v=0,u=0,I=0,P=0,_=0,D=0,T=0,w=0;h.sort(a0);for(let x=0,g=h.length;x<g;x++){let S=h[x],U=S.color,A=S.intensity,C=S.distance,z=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)f+=U.r*A,m+=U.g*A,p+=U.b*A;else if(S.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(S.sh.coefficients[N],A);w++}else if(S.isDirectionalLight){let N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let H=S.shadow,F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=S.shadow.matrix,I++}n.directional[d]=N,d++}else if(S.isSpotLight){let N=t.get(S);N.position.setFromMatrixPosition(S.matrixWorld),N.color.copy(U).multiplyScalar(A),N.distance=C,N.coneCos=Math.cos(S.angle),N.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),N.decay=S.decay,n.spot[b]=N;let H=S.shadow;if(S.map&&(n.spotLightMap[D]=S.map,D++,H.updateMatrices(S),S.castShadow&&T++),n.spotLightMatrix[b]=H.matrix,S.castShadow){let F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,n.spotShadow[b]=F,n.spotShadowMap[b]=z,_++}b++}else if(S.isRectAreaLight){let N=t.get(S);N.color.copy(U).multiplyScalar(A),N.halfWidth.set(S.width*.5,0,0),N.halfHeight.set(0,S.height*.5,0),n.rectArea[v]=N,v++}else if(S.isPointLight){let N=t.get(S);if(N.color.copy(S.color).multiplyScalar(S.intensity),N.distance=S.distance,N.decay=S.decay,S.castShadow){let H=S.shadow,F=e.get(S);F.shadowIntensity=H.intensity,F.shadowBias=H.bias,F.shadowNormalBias=H.normalBias,F.shadowRadius=H.radius,F.shadowMapSize=H.mapSize,F.shadowCameraNear=H.camera.near,F.shadowCameraFar=H.camera.far,n.pointShadow[o]=F,n.pointShadowMap[o]=z,n.pointShadowMatrix[o]=S.shadow.matrix,P++}n.point[o]=N,o++}else if(S.isHemisphereLight){let N=t.get(S);N.skyColor.copy(S.color).multiplyScalar(A),N.groundColor.copy(S.groundColor).multiplyScalar(A),n.hemi[u]=N,u++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=p;let E=n.hash;(E.directionalLength!==d||E.pointLength!==o||E.spotLength!==b||E.rectAreaLength!==v||E.hemiLength!==u||E.numDirectionalShadows!==I||E.numPointShadows!==P||E.numSpotShadows!==_||E.numSpotMaps!==D||E.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=b,n.rectArea.length=v,n.point.length=o,n.hemi.length=u,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=_+D-T,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=w,E.directionalLength=d,E.pointLength=o,E.spotLength=b,E.rectAreaLength=v,E.hemiLength=u,E.numDirectionalShadows=I,E.numPointShadows=P,E.numSpotShadows=_,E.numSpotMaps=D,E.numLightProbes=w,n.version=r0++)}function l(h,f){let m=0,p=0,d=0,o=0,b=0,v=f.matrixWorldInverse;for(let u=0,I=h.length;u<I;u++){let P=h[u];if(P.isDirectionalLight){let _=n.directional[m];_.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),m++}else if(P.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),d++}else if(P.isRectAreaLight){let _=n.rectArea[o];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(v),c.identity(),r.copy(P.matrixWorld),r.premultiply(v),c.extractRotation(r),_.halfWidth.set(P.width*.5,0,0),_.halfHeight.set(0,P.height*.5,0),_.halfWidth.applyMatrix4(c),_.halfHeight.applyMatrix4(c),o++}else if(P.isPointLight){let _=n.point[p];_.position.setFromMatrixPosition(P.matrixWorld),_.position.applyMatrix4(v),p++}else if(P.isHemisphereLight){let _=n.hemi[b];_.direction.setFromMatrixPosition(P.matrixWorld),_.direction.transformDirection(v),b++}}}return{setup:a,setupView:l,state:n}}function _l(i){let t=new o0(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function c(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:c}}function c0(i){let t=new WeakMap;function e(s,r=0){let c=t.get(s),a;return c===void 0?(a=new _l(i),t.set(s,[a])):r>=c.length?(a=new _l(i),c.push(a)):a=c[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ro=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},l0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,h0=`uniform sampler2D shadow_pass;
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
}`;function u0(i,t,e){let n=new ai,s=new Kt,r=new Kt,c=new oe,a=new Ro({depthPacking:Kh}),l=new Co,h={},f=e.maxTextureSize,m={[ii]:Ge,[Ge]:ii,[ae]:ae},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:l0,fragmentShader:h0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let o=new se;o.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ht(o,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wl;let u=this.type;this.render=function(T,w,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||T.length===0)return;let x=i.getRenderTarget(),g=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ni),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let A=u!==Un&&this.type===Un,C=u===Un&&this.type!==Un;for(let z=0,N=T.length;z<N;z++){let H=T[z],F=H.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let nt=F.getFrameExtents();if(s.multiply(nt),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/nt.x),s.x=r.x*nt.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/nt.y),s.y=r.y*nt.y,F.mapSize.y=r.y)),F.map===null||A===!0||C===!0){let j=this.type!==Un?{minFilter:ze,magFilter:ze}:{};F.map!==null&&F.map.dispose(),F.map=new Oe(s.x,s.y,j),F.map.texture.name=H.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let B=F.getViewportCount();for(let j=0;j<B;j++){let ot=F.getViewport(j);c.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),U.viewport(c),F.updateMatrices(H,j),n=F.getFrustum(),_(w,E,F.camera,H,this.type)}F.isPointLightShadow!==!0&&this.type===Un&&I(F,E),F.needsUpdate=!1}u=this.type,v.needsUpdate=!1,i.setRenderTarget(x,g,S)};function I(T,w){let E=t.update(b);p.defines.VSM_SAMPLES!==T.blurSamples&&(p.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Oe(s.x,s.y)),p.uniforms.shadow_pass.value=T.map.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,E,p,b,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,E,d,b,null)}function P(T,w,E,x){let g=null,S=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(S!==void 0)g=S;else if(g=E.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let U=g.uuid,A=w.uuid,C=h[U];C===void 0&&(C={},h[U]=C);let z=C[A];z===void 0&&(z=g.clone(),C[A]=z,w.addEventListener("dispose",D)),g=z}if(g.visible=w.visible,g.wireframe=w.wireframe,x===Un?g.side=w.shadowSide!==null?w.shadowSide:w.side:g.side=w.shadowSide!==null?w.shadowSide:m[w.side],g.alphaMap=w.alphaMap,g.alphaTest=w.alphaTest,g.map=w.map,g.clipShadows=w.clipShadows,g.clippingPlanes=w.clippingPlanes,g.clipIntersection=w.clipIntersection,g.displacementMap=w.displacementMap,g.displacementScale=w.displacementScale,g.displacementBias=w.displacementBias,g.wireframeLinewidth=w.wireframeLinewidth,g.linewidth=w.linewidth,E.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let U=i.properties.get(g);U.light=E}return g}function _(T,w,E,x,g){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&g===Un)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let A=t.update(T),C=T.material;if(Array.isArray(C)){let z=A.groups;for(let N=0,H=z.length;N<H;N++){let F=z[N],nt=C[F.materialIndex];if(nt&&nt.visible){let B=P(T,nt,x,g);T.onBeforeShadow(i,T,w,E,A,B,F),i.renderBufferDirect(E,null,A,B,T,F),T.onAfterShadow(i,T,w,E,A,B,F)}}}else if(C.visible){let z=P(T,C,x,g);T.onBeforeShadow(i,T,w,E,A,z,null),i.renderBufferDirect(E,null,A,z,T,null),T.onAfterShadow(i,T,w,E,A,z,null)}}let U=T.children;for(let A=0,C=U.length;A<C;A++)_(U[A],w,E,x,g)}function D(T){T.target.removeEventListener("dispose",D);for(let E in h){let x=h[E],g=T.target.uuid;g in x&&(x[g].dispose(),delete x[g])}}}var f0={[Da]:Fa,[Na]:Ba,[za]:ka,[si]:Oa,[Fa]:Da,[Ba]:Na,[ka]:za,[Oa]:si};function d0(i,t){function e(){let X=!1,Et=new oe,ft=null,_t=new oe(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!X&&(i.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){X=Ct},setClear:function(Ct,It,Vt,ue,ce){ce===!0&&(Ct*=ue,It*=ue,Vt*=ue),Et.set(Ct,It,Vt,ue),_t.equals(Et)===!1&&(i.clearColor(Ct,It,Vt,ue),_t.copy(Et))},reset:function(){X=!1,ft=null,_t.set(-1,0,0,0)}}}function n(){let X=!1,Et=!1,ft=null,_t=null,Ct=null;return{setReversed:function(It){if(Et!==It){let Vt=t.get("EXT_clip_control");Et?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let ue=Ct;Ct=null,this.setClear(ue)}Et=It},getReversed:function(){return Et},setTest:function(It){It?q(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(It){ft!==It&&!X&&(i.depthMask(It),ft=It)},setFunc:function(It){if(Et&&(It=f0[It]),_t!==It){switch(It){case Da:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=It}},setLocked:function(It){X=It},setClear:function(It){Ct!==It&&(Et&&(It=1-It),i.clearDepth(It),Ct=It)},reset:function(){X=!1,ft=null,_t=null,Ct=null,Et=!1}}}function s(){let X=!1,Et=null,ft=null,_t=null,Ct=null,It=null,Vt=null,ue=null,ce=null;return{setTest:function(re){X||(re?q(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(re){Et!==re&&!X&&(i.stencilMask(re),Et=re)},setFunc:function(re,cn,Tn){(ft!==re||_t!==cn||Ct!==Tn)&&(i.stencilFunc(re,cn,Tn),ft=re,_t=cn,Ct=Tn)},setOp:function(re,cn,Tn){(It!==re||Vt!==cn||ue!==Tn)&&(i.stencilOp(re,cn,Tn),It=re,Vt=cn,ue=Tn)},setLocked:function(re){X=re},setClear:function(re){ce!==re&&(i.clearStencil(re),ce=re)},reset:function(){X=!1,Et=null,ft=null,_t=null,Ct=null,It=null,Vt=null,ue=null,ce=null}}}let r=new e,c=new n,a=new s,l=new WeakMap,h=new WeakMap,f={},m={},p=new WeakMap,d=[],o=null,b=!1,v=null,u=null,I=null,P=null,_=null,D=null,T=null,w=new ee(0,0,0),E=0,x=!1,g=null,S=null,U=null,A=null,C=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,H=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=H>=1):F.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=H>=2);let nt=null,B={},j=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),at=new oe().fromArray(j),k=new oe().fromArray(ot);function Q(X,Et,ft,_t){let Ct=new Uint8Array(4),It=i.createTexture();i.bindTexture(X,It),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ft;Vt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(Et+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return It}let V={};V[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),a.setClear(0),q(i.DEPTH_TEST),c.setFunc(si),Y(!1),W(Sc),q(i.CULL_FACE),R(ni);function q(X){f[X]!==!0&&(i.enable(X),f[X]=!0)}function K(X){f[X]!==!1&&(i.disable(X),f[X]=!1)}function st(X,Et){return m[X]!==Et?(i.bindFramebuffer(X,Et),m[X]=Et,X===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Et),X===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function ht(X,Et){let ft=d,_t=!1;if(X){ft=p.get(Et),ft===void 0&&(ft=[],p.set(Et,ft));let Ct=X.textures;if(ft.length!==Ct.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Vt=Ct.length;It<Vt;It++)ft[It]=i.COLOR_ATTACHMENT0+It;ft.length=Ct.length,_t=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,_t=!0);_t&&i.drawBuffers(ft)}function Mt(X){return o!==X?(i.useProgram(X),o=X,!0):!1}let J={[Fn]:i.FUNC_ADD,[Eh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};J[Ah]=i.MIN,J[Rh]=i.MAX;let Z={[Yo]:i.ZERO,[zr]:i.ONE,[Ch]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[Dh]:i.SRC_ALPHA_SATURATE,[$o]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[Uh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Nh]:i.ONE_MINUS_CONSTANT_COLOR,[zh]:i.CONSTANT_ALPHA,[Oh]:i.ONE_MINUS_CONSTANT_ALPHA};function R(X,Et,ft,_t,Ct,It,Vt,ue,ce,re){if(X===ni){b===!0&&(K(i.BLEND),b=!1);return}if(b===!1&&(q(i.BLEND),b=!0),X!==ps){if(X!==v||re!==x){if((u!==Fn||_!==Fn)&&(i.blendEquation(i.FUNC_ADD),u=Fn,_=Fn),re)switch(X){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ec:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}I=null,P=null,D=null,T=null,w.set(0,0,0),E=0,v=X,x=re}return}Ct=Ct||Et,It=It||ft,Vt=Vt||_t,(Et!==u||Ct!==_)&&(i.blendEquationSeparate(J[Et],J[Ct]),u=Et,_=Ct),(ft!==I||_t!==P||It!==D||Vt!==T)&&(i.blendFuncSeparate(Z[ft],Z[_t],Z[It],Z[Vt]),I=ft,P=_t,D=It,T=Vt),(ue.equals(w)===!1||ce!==E)&&(i.blendColor(ue.r,ue.g,ue.b,ce),w.copy(ue),E=ce),v=X,x=!1}function lt(X,Et){X.side===ae?K(i.CULL_FACE):q(i.CULL_FACE);let ft=X.side===Ge;Et&&(ft=!ft),Y(ft),X.blending===$i&&X.transparent===!1?R(ni):R(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),r.setMask(X.colorWrite);let _t=X.stencilWrite;a.setTest(_t),_t&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),At(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(X){g!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),g=X)}function W(X){X!==bh?(q(i.CULL_FACE),X!==S&&(X===Sc?i.cullFace(i.BACK):X===Sh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),S=X}function dt(X){X!==U&&(N&&i.lineWidth(X),U=X)}function At(X,Et,ft){X?(q(i.POLYGON_OFFSET_FILL),(A!==Et||C!==ft)&&(i.polygonOffset(Et,ft),A=Et,C=ft)):K(i.POLYGON_OFFSET_FILL)}function ut(X){X?q(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function M(X){X===void 0&&(X=i.TEXTURE0+z-1),nt!==X&&(i.activeTexture(X),nt=X)}function y(X,Et,ft){ft===void 0&&(nt===null?ft=i.TEXTURE0+z-1:ft=nt);let _t=B[ft];_t===void 0&&(_t={type:void 0,texture:void 0},B[ft]=_t),(_t.type!==X||_t.texture!==Et)&&(nt!==ft&&(i.activeTexture(ft),nt=ft),i.bindTexture(X,Et||V[X]),_t.type=X,_t.texture=Et)}function O(){let X=B[nt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ft(){try{i.texStorage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{i.texImage3D.apply(i,arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(X){at.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),at.copy(X))}function vt(X){k.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),k.copy(X))}function Lt(X,Et){let ft=h.get(Et);ft===void 0&&(ft=new WeakMap,h.set(Et,ft));let _t=ft.get(X);_t===void 0&&(_t=i.getUniformBlockIndex(Et,X.name),ft.set(X,_t))}function Rt(X,Et){let _t=h.get(Et).get(X);l.get(Et)!==_t&&(i.uniformBlockBinding(Et,_t,X.__bindingPointIndex),l.set(Et,_t))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},nt=null,B={},m={},p=new WeakMap,d=[],o=null,b=!1,v=null,u=null,I=null,P=null,_=null,D=null,T=null,w=new ee(0,0,0),E=0,x=!1,g=null,S=null,U=null,A=null,C=null,at.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),a.reset()}return{buffers:{color:r,depth:c,stencil:a},enable:q,disable:K,bindFramebuffer:st,drawBuffers:ht,useProgram:Mt,setBlending:R,setMaterial:lt,setFlipSided:Y,setCullFace:W,setLineWidth:dt,setPolygonOffset:At,setScissorTest:ut,activeTexture:M,bindTexture:y,unbindTexture:O,compressedTexImage2D:it,compressedTexImage3D:rt,texImage2D:$,texImage3D:gt,updateUBOMapping:Lt,uniformBlockBinding:Rt,texStorage2D:Ft,texStorage3D:wt,texSubImage2D:ct,texSubImage3D:bt,compressedTexSubImage2D:xt,compressedTexSubImage3D:St,scissor:yt,viewport:vt,reset:Gt}}function Ml(i,t,e,n){let s=p0(n);switch(e){case Pl:return i*t;case Il:return i*t;case Ll:return i*t*2;case Os:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case Ul:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case Br:return i*t*3/s.components*s.byteLength;case we:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mr:case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p0(i){switch(i){case Bn:case Al:return{byteLength:1,components:1};case Ls:case Rl:case mn:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case kn:case Zo:case dn:return{byteLength:4,components:1};case Cl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function m0(i,t,e,n,s,r,c){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,f=new WeakMap,m,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(M,y){return d?new OffscreenCanvas(M,y):wr("canvas")}function b(M,y,O){let it=1,rt=ut(M);if((rt.width>O||rt.height>O)&&(it=O/Math.max(rt.width,rt.height)),it<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let ct=Math.floor(it*rt.width),bt=Math.floor(it*rt.height);m===void 0&&(m=o(ct,bt));let xt=y?o(ct,bt):m;return xt.width=ct,xt.height=bt,xt.getContext("2d").drawImage(M,0,0,ct,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+ct+"x"+bt+")."),xt}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),M;return M}function v(M){return M.generateMipmaps}function u(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(M,y,O,it,rt=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let ct=y;if(y===i.RED&&(O===i.FLOAT&&(ct=i.R32F),O===i.HALF_FLOAT&&(ct=i.R16F),O===i.UNSIGNED_BYTE&&(ct=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.R8UI),O===i.UNSIGNED_SHORT&&(ct=i.R16UI),O===i.UNSIGNED_INT&&(ct=i.R32UI),O===i.BYTE&&(ct=i.R8I),O===i.SHORT&&(ct=i.R16I),O===i.INT&&(ct=i.R32I)),y===i.RG&&(O===i.FLOAT&&(ct=i.RG32F),O===i.HALF_FLOAT&&(ct=i.RG16F),O===i.UNSIGNED_BYTE&&(ct=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RG8UI),O===i.UNSIGNED_SHORT&&(ct=i.RG16UI),O===i.UNSIGNED_INT&&(ct=i.RG32UI),O===i.BYTE&&(ct=i.RG8I),O===i.SHORT&&(ct=i.RG16I),O===i.INT&&(ct=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),O===i.UNSIGNED_INT&&(ct=i.RGB32UI),O===i.BYTE&&(ct=i.RGB8I),O===i.SHORT&&(ct=i.RGB16I),O===i.INT&&(ct=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),O===i.UNSIGNED_INT&&(ct=i.RGBA32UI),O===i.BYTE&&(ct=i.RGBA8I),O===i.SHORT&&(ct=i.RGBA16I),O===i.INT&&(ct=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),y===i.RGBA){let bt=rt?kr:Qt.getTransfer(it);O===i.FLOAT&&(ct=i.RGBA32F),O===i.HALF_FLOAT&&(ct=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ct=bt===le?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(M,y){let O;return M?y===null||y===kn||y===ns?O=i.DEPTH24_STENCIL8:y===dn?O=i.DEPTH32F_STENCIL8:y===Ls&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===kn||y===ns?O=i.DEPTH_COMPONENT24:y===dn?O=i.DEPTH_COMPONENT32F:y===Ls&&(O=i.DEPTH_COMPONENT16),O}function D(M,y){return v(M)===!0||M.isFramebufferTexture&&M.minFilter!==ze&&M.minFilter!==xe?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function T(M){let y=M.target;y.removeEventListener("dispose",T),E(y),y.isVideoTexture&&f.delete(y)}function w(M){let y=M.target;y.removeEventListener("dispose",w),g(y)}function E(M){let y=n.get(M);if(y.__webglInit===void 0)return;let O=M.source,it=p.get(O);if(it){let rt=it[y.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&x(M),Object.keys(it).length===0&&p.delete(O)}n.remove(M)}function x(M){let y=n.get(M);i.deleteTexture(y.__webglTexture);let O=M.source,it=p.get(O);delete it[y.__cacheKey],c.memory.textures--}function g(M){let y=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(y.__webglFramebuffer[it]))for(let rt=0;rt<y.__webglFramebuffer[it].length;rt++)i.deleteFramebuffer(y.__webglFramebuffer[it][rt]);else i.deleteFramebuffer(y.__webglFramebuffer[it]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[it])}else{if(Array.isArray(y.__webglFramebuffer))for(let it=0;it<y.__webglFramebuffer.length;it++)i.deleteFramebuffer(y.__webglFramebuffer[it]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let it=0;it<y.__webglColorRenderbuffer.length;it++)y.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[it]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=M.textures;for(let it=0,rt=O.length;it<rt;it++){let ct=n.get(O[it]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),c.memory.textures--),n.remove(O[it])}n.remove(M)}let S=0;function U(){S=0}function A(){let M=S;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),S+=1,M}function C(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function z(M,y){let O=n.get(M);if(M.isVideoTexture&&dt(M),M.isRenderTargetTexture===!1&&M.version>0&&O.__version!==M.version){let it=M.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(O,M,y);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function N(M,y){let O=n.get(M);if(M.version>0&&O.__version!==M.version){k(O,M,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function H(M,y){let O=n.get(M);if(M.version>0&&O.__version!==M.version){k(O,M,y);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function F(M,y){let O=n.get(M);if(M.version>0&&O.__version!==M.version){Q(O,M,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let nt={[es]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},B={[ze]:i.NEAREST,[$h]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[xe]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[nn]:i.LINEAR_MIPMAP_LINEAR},j={[Qh]:i.NEVER,[ru]:i.ALWAYS,[tu]:i.LESS,[Hr]:i.LEQUAL,[eu]:i.EQUAL,[su]:i.GEQUAL,[nu]:i.GREATER,[iu]:i.NOTEQUAL};function ot(M,y){if(y.type===dn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===xe||y.magFilter===na||y.magFilter===Xs||y.magFilter===nn||y.minFilter===xe||y.minFilter===na||y.minFilter===Xs||y.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,nt[y.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,nt[y.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,nt[y.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,B[y.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,B[y.minFilter]),y.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,j[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ze||y.minFilter!==Xs&&y.minFilter!==nn||y.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function at(M,y){let O=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",T));let it=y.source,rt=p.get(it);rt===void 0&&(rt={},p.set(it,rt));let ct=C(y);if(ct!==M.__cacheKey){rt[ct]===void 0&&(rt[ct]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,O=!0),rt[ct].usedTimes++;let bt=rt[M.__cacheKey];bt!==void 0&&(rt[M.__cacheKey].usedTimes--,bt.usedTimes===0&&x(y)),M.__cacheKey=ct,M.__webglTexture=rt[ct].texture}return O}function k(M,y,O){let it=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(it=i.TEXTURE_3D);let rt=at(M,y),ct=y.source;e.bindTexture(it,M.__webglTexture,i.TEXTURE0+O);let bt=n.get(ct);if(ct.version!==bt.__version||rt===!0){e.activeTexture(i.TEXTURE0+O);let xt=Qt.getPrimaries(Qt.workingColorSpace),St=y.colorSpace===ei?null:Qt.getPrimaries(y.colorSpace),Ft=y.colorSpace===ei||xt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);let wt=b(y.image,!1,s.maxTextureSize);wt=At(y,wt);let $=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),yt=P(y.internalFormat,$,gt,y.colorSpace,y.isVideoTexture);ot(it,y);let vt,Lt=y.mipmaps,Rt=y.isVideoTexture!==!0,Gt=bt.__version===void 0||rt===!0,X=ct.dataReady,Et=D(y,wt);if(y.isDepthTexture)yt=_(y.format===is,y.type),Gt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,yt,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,yt,wt.width,wt.height,0,$,gt,null));else if(y.isDataTexture)if(Lt.length>0){Rt&&Gt&&e.texStorage2D(i.TEXTURE_2D,Et,yt,Lt[0].width,Lt[0].height);for(let ft=0,_t=Lt.length;ft<_t;ft++)vt=Lt[ft],Rt?X&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,$,gt,vt.data):e.texImage2D(i.TEXTURE_2D,ft,yt,vt.width,vt.height,0,$,gt,vt.data);y.generateMipmaps=!1}else Rt?(Gt&&e.texStorage2D(i.TEXTURE_2D,Et,yt,wt.width,wt.height),X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,$,gt,wt.data)):e.texImage2D(i.TEXTURE_2D,0,yt,wt.width,wt.height,0,$,gt,wt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Rt&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,yt,Lt[0].width,Lt[0].height,wt.depth);for(let ft=0,_t=Lt.length;ft<_t;ft++)if(vt=Lt[ft],y.format!==we)if($!==null)if(Rt){if(X)if(y.layerUpdates.size>0){let Ct=Ml(vt.width,vt.height,y.format,y.type);for(let It of y.layerUpdates){let Vt=vt.data.subarray(It*Ct/vt.data.BYTES_PER_ELEMENT,(It+1)*Ct/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,It,vt.width,vt.height,1,$,Vt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,wt.depth,$,vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ft,yt,vt.width,vt.height,wt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?X&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ft,0,0,0,vt.width,vt.height,wt.depth,$,gt,vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ft,yt,vt.width,vt.height,wt.depth,0,$,gt,vt.data)}else{Rt&&Gt&&e.texStorage2D(i.TEXTURE_2D,Et,yt,Lt[0].width,Lt[0].height);for(let ft=0,_t=Lt.length;ft<_t;ft++)vt=Lt[ft],y.format!==we?$!==null?Rt?X&&e.compressedTexSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,$,vt.data):e.compressedTexImage2D(i.TEXTURE_2D,ft,yt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?X&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,vt.width,vt.height,$,gt,vt.data):e.texImage2D(i.TEXTURE_2D,ft,yt,vt.width,vt.height,0,$,gt,vt.data)}else if(y.isDataArrayTexture)if(Rt){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,yt,wt.width,wt.height,wt.depth),X)if(y.layerUpdates.size>0){let ft=Ml(wt.width,wt.height,y.format,y.type);for(let _t of y.layerUpdates){let Ct=wt.data.subarray(_t*ft/wt.data.BYTES_PER_ELEMENT,(_t+1)*ft/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,wt.width,wt.height,1,$,gt,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,$,gt,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,wt.width,wt.height,wt.depth,0,$,gt,wt.data);else if(y.isData3DTexture)Rt?(Gt&&e.texStorage3D(i.TEXTURE_3D,Et,yt,wt.width,wt.height,wt.depth),X&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,$,gt,wt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,wt.width,wt.height,wt.depth,0,$,gt,wt.data);else if(y.isFramebufferTexture){if(Gt)if(Rt)e.texStorage2D(i.TEXTURE_2D,Et,yt,wt.width,wt.height);else{let ft=wt.width,_t=wt.height;for(let Ct=0;Ct<Et;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,yt,ft,_t,0,$,gt,null),ft>>=1,_t>>=1}}else if(Lt.length>0){if(Rt&&Gt){let ft=ut(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Et,yt,ft.width,ft.height)}for(let ft=0,_t=Lt.length;ft<_t;ft++)vt=Lt[ft],Rt?X&&e.texSubImage2D(i.TEXTURE_2D,ft,0,0,$,gt,vt):e.texImage2D(i.TEXTURE_2D,ft,yt,$,gt,vt);y.generateMipmaps=!1}else if(Rt){if(Gt){let ft=ut(wt);e.texStorage2D(i.TEXTURE_2D,Et,yt,ft.width,ft.height)}X&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,gt,wt)}else e.texImage2D(i.TEXTURE_2D,0,yt,$,gt,wt);v(y)&&u(it),bt.__version=ct.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function Q(M,y,O){if(y.image.length!==6)return;let it=at(M,y),rt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+O);let ct=n.get(rt);if(rt.version!==ct.__version||it===!0){e.activeTexture(i.TEXTURE0+O);let bt=Qt.getPrimaries(Qt.workingColorSpace),xt=y.colorSpace===ei?null:Qt.getPrimaries(y.colorSpace),St=y.colorSpace===ei||bt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);let Ft=y.isCompressedTexture||y.image[0].isCompressedTexture,wt=y.image[0]&&y.image[0].isDataTexture,$=[];for(let _t=0;_t<6;_t++)!Ft&&!wt?$[_t]=b(y.image[_t],!0,s.maxCubemapSize):$[_t]=wt?y.image[_t].image:y.image[_t],$[_t]=At(y,$[_t]);let gt=$[0],yt=r.convert(y.format,y.colorSpace),vt=r.convert(y.type),Lt=P(y.internalFormat,yt,vt,y.colorSpace),Rt=y.isVideoTexture!==!0,Gt=ct.__version===void 0||it===!0,X=rt.dataReady,Et=D(y,gt);ot(i.TEXTURE_CUBE_MAP,y);let ft;if(Ft){Rt&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Lt,gt.width,gt.height);for(let _t=0;_t<6;_t++){ft=$[_t].mipmaps;for(let Ct=0;Ct<ft.length;Ct++){let It=ft[Ct];y.format!==we?yt!==null?Rt?X&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,It.width,It.height,yt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Lt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,0,0,It.width,It.height,yt,vt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct,Lt,It.width,It.height,0,yt,vt,It.data)}}}else{if(ft=y.mipmaps,Rt&&Gt){ft.length>0&&Et++;let _t=ut($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Lt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(wt){Rt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,$[_t].width,$[_t].height,yt,vt,$[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,$[_t].width,$[_t].height,0,yt,vt,$[_t].data);for(let Ct=0;Ct<ft.length;Ct++){let Vt=ft[Ct].image[_t].image;Rt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,Vt.width,Vt.height,yt,vt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Lt,Vt.width,Vt.height,0,yt,vt,Vt.data)}}else{Rt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,yt,vt,$[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,Lt,yt,vt,$[_t]);for(let Ct=0;Ct<ft.length;Ct++){let It=ft[Ct];Rt?X&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,0,0,yt,vt,It.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ct+1,Lt,yt,vt,It.image[_t])}}}v(y)&&u(i.TEXTURE_CUBE_MAP),ct.__version=rt.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function V(M,y,O,it,rt,ct){let bt=r.convert(O.format,O.colorSpace),xt=r.convert(O.type),St=P(O.internalFormat,bt,xt,O.colorSpace),Ft=n.get(y),wt=n.get(O);if(wt.__renderTarget=y,!Ft.__hasExternalTextures){let $=Math.max(1,y.width>>ct),gt=Math.max(1,y.height>>ct);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,ct,St,$,gt,y.depth,0,bt,xt,null):e.texImage2D(rt,ct,St,$,gt,0,bt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),W(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,rt,wt.__webglTexture,0,Y(y)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,rt,wt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(M,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,M),y.depthBuffer){let it=y.depthTexture,rt=it&&it.isDepthTexture?it.type:null,ct=_(y.stencilBuffer,rt),bt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Y(y);W(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,ct,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,ct,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ct,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,M)}else{let it=y.textures;for(let rt=0;rt<it.length;rt++){let ct=it[rt],bt=r.convert(ct.format,ct.colorSpace),xt=r.convert(ct.type),St=P(ct.internalFormat,bt,xt,ct.colorSpace),Ft=Y(y);O&&W(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,St,y.width,y.height):W(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ft,St,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,St,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let it=n.get(y.depthTexture);it.__renderTarget=y,(!it.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),z(y.depthTexture,0);let rt=it.__webglTexture,ct=Y(y);if(y.depthTexture.format===Zi)W(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(y.depthTexture.format===is)W(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(M){let y=n.get(M),O=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let it=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),it){let rt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,it.removeEventListener("dispose",rt)};it.addEventListener("dispose",rt),y.__depthDisposeCallback=rt}y.__boundDepthTexture=it}if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");K(y.__webglFramebuffer,M)}else if(O){y.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[it]),y.__webglDepthbuffer[it]===void 0)y.__webglDepthbuffer[it]=i.createRenderbuffer(),q(y.__webglDepthbuffer[it],M,!1);else{let rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=y.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),q(y.__webglDepthbuffer,M,!1);else{let it=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(M,y,O){let it=n.get(M);y!==void 0&&V(it.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&st(M)}function Mt(M){let y=M.texture,O=n.get(M),it=n.get(y);M.addEventListener("dispose",w);let rt=M.textures,ct=M.isWebGLCubeRenderTarget===!0,bt=rt.length>1;if(bt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=y.version,c.memory.textures++),ct){O.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[xt]=[];for(let St=0;St<y.mipmaps.length;St++)O.__webglFramebuffer[xt][St]=i.createFramebuffer()}else O.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let xt=0;xt<y.mipmaps.length;xt++)O.__webglFramebuffer[xt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(bt)for(let xt=0,St=rt.length;xt<St;xt++){let Ft=n.get(rt[xt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture(),c.memory.textures++)}if(M.samples>0&&W(M)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let xt=0;xt<rt.length;xt++){let St=rt[xt];O.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[xt]);let Ft=r.convert(St.format,St.colorSpace),wt=r.convert(St.type),$=P(St.internalFormat,Ft,wt,St.colorSpace,M.isXRRenderTarget===!0),gt=Y(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,O.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),q(O.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),ot(i.TEXTURE_CUBE_MAP,y);for(let xt=0;xt<6;xt++)if(y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)V(O.__webglFramebuffer[xt][St],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,St);else V(O.__webglFramebuffer[xt],M,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);v(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let xt=0,St=rt.length;xt<St;xt++){let Ft=rt[xt],wt=n.get(Ft);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),ot(i.TEXTURE_2D,Ft),V(O.__webglFramebuffer,M,Ft,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),v(Ft)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(xt=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),ot(xt,y),y.mipmaps&&y.mipmaps.length>0)for(let St=0;St<y.mipmaps.length;St++)V(O.__webglFramebuffer[St],M,y,i.COLOR_ATTACHMENT0,xt,St);else V(O.__webglFramebuffer,M,y,i.COLOR_ATTACHMENT0,xt,0);v(y)&&u(xt),e.unbindTexture()}M.depthBuffer&&st(M)}function J(M){let y=M.textures;for(let O=0,it=y.length;O<it;O++){let rt=y[O];if(v(rt)){let ct=I(M),bt=n.get(rt).__webglTexture;e.bindTexture(ct,bt),u(ct),e.unbindTexture()}}}let Z=[],R=[];function lt(M){if(M.samples>0){if(W(M)===!1){let y=M.textures,O=M.width,it=M.height,rt=i.COLOR_BUFFER_BIT,ct=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(M),xt=y.length>1;if(xt)for(let St=0;St<y.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let St=0;St<y.length;St++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ft=n.get(y[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,O,it,0,0,O,it,rt,i.NEAREST),l===!0&&(Z.length=0,R.length=0,Z.push(i.COLOR_ATTACHMENT0+St),M.depthBuffer&&M.resolveDepthBuffer===!1&&(Z.push(ct),R.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let St=0;St<y.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,bt.__webglColorRenderbuffer[St]);let Ft=n.get(y[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let y=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Y(M){return Math.min(s.maxSamples,M.samples)}function W(M){let y=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function dt(M){let y=c.render.frame;f.get(M)!==y&&(f.set(M,y),M.update())}function At(M,y){let O=M.colorSpace,it=M.format,rt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||O!==oi&&O!==ei&&(Qt.getTransfer(O)===le?(it!==we||rt!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function ut(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(h.width=M.naturalWidth||M.width,h.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(h.width=M.displayWidth,h.height=M.displayHeight):(h.width=M.width,h.height=M.height),h}this.allocateTextureUnit=A,this.resetTextureUnits=U,this.setTexture2D=z,this.setTexture2DArray=N,this.setTexture3D=H,this.setTextureCube=F,this.rebindTextures=ht,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=V,this.useMultisampledRTT=W}function g0(i,t){function e(n,s=ei){let r,c=Qt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Al)return i.BYTE;if(n===Rl)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Pl)return i.ALPHA;if(n===Br)return i.RGB;if(n===we)return i.RGBA;if(n===Il)return i.LUMINANCE;if(n===Ll)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Ul)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===vr||n===xr||n===yr||n===_r)if(c===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===qa||n===Xa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Za)return c===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===uo||n===fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return c===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Po=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,n),u=this._getHandJoint(h,b);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],p=f.position.distanceTo(m.position),d=.02,o=.005;h.inputState.pinching&&p>d+o?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=d-o&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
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

}`,Io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:x0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lo=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,c=null,a="local-floor",l=1,h=null,f=null,m=null,p=null,d=null,o=null,b=new Io,v=e.getContextAttributes(),u=null,I=null,P=[],_=[],D=new Kt,T=null,w=new Ce;w.viewport=new oe;let E=new Ce;E.viewport=new oe;let x=[w,E],g=new Po,S=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Q=P[k];return Q===void 0&&(Q=new Is,P[k]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(k){let Q=P[k];return Q===void 0&&(Q=new Is,P[k]=Q),Q.getGripSpace()},this.getHand=function(k){let Q=P[k];return Q===void 0&&(Q=new Is,P[k]=Q),Q.getHandSpace()};function A(k){let Q=_.indexOf(k.inputSource);if(Q===-1)return;let V=P[Q];V!==void 0&&(V.update(k.inputSource,k.frame,h||c),V.dispatchEvent({type:k.type,data:k.inputSource}))}function C(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",z);for(let k=0;k<P.length;k++){let Q=_[k];Q!==null&&(_[k]=null,P[k].disconnect(Q))}S=null,U=null,b.reset(),t.setRenderTarget(u),d=null,p=null,m=null,s=null,I=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return m},this.getFrame=function(){return o},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",C),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let Q={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),I=new Oe(d.framebufferWidth,d.framebufferHeight,{format:we,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let Q=null,V=null,q=null;v.depth&&(q=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=v.stencil?is:Zi,V=v.stencil?ns:kn);let K={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};m=new XRWebGLBinding(s,e),p=m.createProjectionLayer(K),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),I=new Oe(p.textureWidth,p.textureHeight,{format:we,type:Bn,depthTexture:new cs(p.textureWidth,p.textureHeight,V,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(l),h=null,c=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function z(k){for(let Q=0;Q<k.removed.length;Q++){let V=k.removed[Q],q=_.indexOf(V);q>=0&&(_[q]=null,P[q].disconnect(V))}for(let Q=0;Q<k.added.length;Q++){let V=k.added[Q],q=_.indexOf(V);if(q===-1){for(let st=0;st<P.length;st++)if(st>=_.length){_.push(V),q=st;break}else if(_[st]===null){_[st]=V,q=st;break}if(q===-1)break}let K=P[q];K&&K.connect(V)}}let N=new G,H=new G;function F(k,Q,V){N.setFromMatrixPosition(Q.matrixWorld),H.setFromMatrixPosition(V.matrixWorld);let q=N.distanceTo(H),K=Q.projectionMatrix.elements,st=V.projectionMatrix.elements,ht=K[14]/(K[10]-1),Mt=K[14]/(K[10]+1),J=(K[9]+1)/K[5],Z=(K[9]-1)/K[5],R=(K[8]-1)/K[0],lt=(st[8]+1)/st[0],Y=ht*R,W=ht*lt,dt=q/(-R+lt),At=dt*-R;if(Q.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(At),k.translateZ(dt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),K[10]===-1)k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let ut=ht+dt,M=Mt+dt,y=Y-At,O=W+(q-At),it=J*Mt/M*ut,rt=Z*Mt/M*ut;k.projectionMatrix.makePerspective(y,O,it,rt,ut,M),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function nt(k,Q){Q===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Q.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let Q=k.near,V=k.far;b.texture!==null&&(b.depthNear>0&&(Q=b.depthNear),b.depthFar>0&&(V=b.depthFar)),g.near=E.near=w.near=Q,g.far=E.far=w.far=V,(S!==g.near||U!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),S=g.near,U=g.far),w.layers.mask=k.layers.mask|2,E.layers.mask=k.layers.mask|4,g.layers.mask=w.layers.mask|E.layers.mask;let q=k.parent,K=g.cameras;nt(g,q);for(let st=0;st<K.length;st++)nt(K[st],q);K.length===2?F(g,w,E):g.projectionMatrix.copy(w.projectionMatrix),B(k,g,q)};function B(k,Q,V){V===null?k.matrix.copy(Q.matrixWorld):(k.matrix.copy(V.matrixWorld),k.matrix.invert(),k.matrix.multiply(Q.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Q.projectionMatrix),k.projectionMatrixInverse.copy(Q.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Us*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(k){l=k,p!==null&&(p.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(g)};let j=null;function ot(k,Q){if(f=Q.getViewerPose(h||c),o=Q,f!==null){let V=f.views;d!==null&&(t.setRenderTargetFramebuffer(I,d.framebuffer),t.setRenderTarget(I));let q=!1;V.length!==g.cameras.length&&(g.cameras.length=0,q=!0);for(let st=0;st<V.length;st++){let ht=V[st],Mt=null;if(d!==null)Mt=d.getViewport(ht);else{let Z=m.getViewSubImage(p,ht);Mt=Z.viewport,st===0&&(t.setRenderTargetTextures(I,Z.colorTexture,p.ignoreDepthValues?void 0:Z.depthStencilTexture),t.setRenderTarget(I))}let J=x[st];J===void 0&&(J=new Ce,J.layers.enable(st),J.viewport=new oe,x[st]=J),J.matrix.fromArray(ht.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(ht.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),st===0&&(g.matrix.copy(J.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),q===!0&&g.cameras.push(J)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let st=m.getDepthInformation(V[0]);st&&st.isValid&&st.texture&&b.init(t,st,s.renderState)}}for(let V=0;V<P.length;V++){let q=_[V],K=P[V];q!==null&&K!==void 0&&K.update(q,Q,h||c)}j&&j(k,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),o=null}let at=new Bl;at.setAnimationLoop(ot),this.setAnimationLoop=function(k){j=k},this.dispose=function(){}}},gi=new Ue,_0=new kt;function M0(i,t){function e(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function n(v,u){u.color.getRGB(v.fogColor.value,Ol(i)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function s(v,u,I,P,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(v,u):u.isMeshToonMaterial?(r(v,u),m(v,u)):u.isMeshPhongMaterial?(r(v,u),f(v,u)):u.isMeshStandardMaterial?(r(v,u),p(v,u),u.isMeshPhysicalMaterial&&d(v,u,_)):u.isMeshMatcapMaterial?(r(v,u),o(v,u)):u.isMeshDepthMaterial?r(v,u):u.isMeshDistanceMaterial?(r(v,u),b(v,u)):u.isMeshNormalMaterial?r(v,u):u.isLineBasicMaterial?(c(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,I,P):u.isSpriteMaterial?h(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,e(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,e(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Ge&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,e(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Ge&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,e(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,e(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);let I=t.get(u),P=I.envMap,_=I.envMapRotation;P&&(v.envMap.value=P,gi.copy(_),gi.x*=-1,gi.y*=-1,gi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),v.envMapRotation.value.setFromMatrix4(_0.makeRotationFromEuler(gi)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,v.aoMapTransform))}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,e(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,I,P){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*I,v.scale.value=P*.5,u.map&&(v.map.value=u.map,e(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,e(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function f(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function m(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function p(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function d(v,u,I){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ge&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=I.texture,v.transmissionSamplerSize.value.set(I.width,I.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,v.specularIntensityMapTransform))}function o(v,u){u.matcap&&(v.matcap.value=u.matcap)}function b(v,u){let I=t.get(u).light;v.referencePosition.value.setFromMatrixPosition(I.matrixWorld),v.nearDistance.value=I.shadow.camera.near,v.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function b0(i,t,e,n){let s={},r={},c=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(I,P){let _=P.program;n.uniformBlockBinding(I,_)}function h(I,P){let _=s[I.id];_===void 0&&(o(I),_=f(I),s[I.id]=_,I.addEventListener("dispose",v));let D=P.program;n.updateUBOMapping(I,D);let T=t.render.frame;r[I.id]!==T&&(p(I),r[I.id]=T)}function f(I){let P=m();I.__bindingPointIndex=P;let _=i.createBuffer(),D=I.__size,T=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,D,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,_),_}function m(){for(let I=0;I<a;I++)if(c.indexOf(I)===-1)return c.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(I){let P=s[I.id],_=I.uniforms,D=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,w=_.length;T<w;T++){let E=Array.isArray(_[T])?_[T]:[_[T]];for(let x=0,g=E.length;x<g;x++){let S=E[x];if(d(S,T,x,D)===!0){let U=S.__offset,A=Array.isArray(S.value)?S.value:[S.value],C=0;for(let z=0;z<A.length;z++){let N=A[z],H=b(N);typeof N=="number"||typeof N=="boolean"?(S.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,U+C,S.__data)):N.isMatrix3?(S.__data[0]=N.elements[0],S.__data[1]=N.elements[1],S.__data[2]=N.elements[2],S.__data[3]=0,S.__data[4]=N.elements[3],S.__data[5]=N.elements[4],S.__data[6]=N.elements[5],S.__data[7]=0,S.__data[8]=N.elements[6],S.__data[9]=N.elements[7],S.__data[10]=N.elements[8],S.__data[11]=0):(N.toArray(S.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(I,P,_,D){let T=I.value,w=P+"_"+_;if(D[w]===void 0)return typeof T=="number"||typeof T=="boolean"?D[w]=T:D[w]=T.clone(),!0;{let E=D[w];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return D[w]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function o(I){let P=I.uniforms,_=0,D=16;for(let w=0,E=P.length;w<E;w++){let x=Array.isArray(P[w])?P[w]:[P[w]];for(let g=0,S=x.length;g<S;g++){let U=x[g],A=Array.isArray(U.value)?U.value:[U.value];for(let C=0,z=A.length;C<z;C++){let N=A[C],H=b(N),F=_%D,nt=F%H.boundary,B=F+nt;_+=nt,B!==0&&D-B<H.storage&&(_+=D-B),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=_,_+=H.storage}}}let T=_%D;return T>0&&(_+=D-T),I.__size=_,I.__cache={},this}function b(I){let P={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(P.boundary=4,P.storage=4):I.isVector2?(P.boundary=8,P.storage=8):I.isVector3||I.isColor?(P.boundary=16,P.storage=12):I.isVector4?(P.boundary=16,P.storage=16):I.isMatrix3?(P.boundary=48,P.storage=48):I.isMatrix4?(P.boundary=64,P.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),P}function v(I){let P=I.target;P.removeEventListener("dispose",v);let _=c.indexOf(P.__bindingPointIndex);c.splice(_,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let I in s)i.deleteBuffer(s[I]);c=[],s={},r={}}return{bind:l,update:h,dispose:u}}var Ur=class{constructor(t={}){let{canvas:e=bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=c;let o=new Uint32Array(4),b=new Int32Array(4),v=null,u=null,I=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=bn,this.toneMappingExposure=1;let _=this,D=!1,T=0,w=0,E=null,x=-1,g=null,S=new oe,U=new oe,A=null,C=new ee(0),z=0,N=e.width,H=e.height,F=1,nt=null,B=null,j=new oe(0,0,N,H),ot=new oe(0,0,N,H),at=!1,k=new ai,Q=!1,V=!1,q=new kt,K=new kt,st=new G,ht=new oe,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function Z(){return E===null?F:1}let R=n;function lt(L,tt){return e.getContext(L,tt)}try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xo}`),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",It,!1),R===null){let tt="webgl2";if(R=lt(tt,L),R===null)throw lt(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Y,W,dt,At,ut,M,y,O,it,rt,ct,bt,xt,St,Ft,wt,$,gt,yt,vt,Lt,Rt,Gt,X;function Et(){Y=new Op(R),Y.init(),Rt=new g0(R,Y),W=new Lp(R,Y,t,Rt),dt=new d0(R,Y),W.reverseDepthBuffer&&p&&dt.buffers.depth.setReversed(!0),At=new Hp(R),ut=new t0,M=new m0(R,Y,dt,ut,W,Rt,At),y=new Dp(_),O=new zp(_),it=new Yu(R),Gt=new Pp(R,it),rt=new Bp(R,it,At,Gt),ct=new Gp(R,rt,it,At),yt=new Vp(R,W,M),wt=new Up(ut),bt=new Qm(_,y,O,Y,W,Gt,wt),xt=new M0(_,ut),St=new n0,Ft=new c0(Y),gt=new Cp(_,y,O,dt,ct,d,l),$=new u0(_,ct,W),X=new b0(R,At,W,dt),vt=new Ip(R,Y,At),Lt=new kp(R,Y,At),At.programs=bt.programs,_.capabilities=W,_.extensions=Y,_.properties=ut,_.renderLists=St,_.shadowMap=$,_.state=dt,_.info=At}Et();let ft=new Lo(_,R);this.xr=ft,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let L=Y.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Y.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(L){L!==void 0&&(F=L,this.setSize(N,H,!1))},this.getSize=function(L){return L.set(N,H)},this.setSize=function(L,tt,pt=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=L,H=tt,e.width=Math.floor(L*F),e.height=Math.floor(tt*F),pt===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(N*F,H*F).floor()},this.setDrawingBufferSize=function(L,tt,pt){N=L,H=tt,F=pt,e.width=Math.floor(L*pt),e.height=Math.floor(tt*pt),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(S)},this.getViewport=function(L){return L.copy(j)},this.setViewport=function(L,tt,pt,mt){L.isVector4?j.set(L.x,L.y,L.z,L.w):j.set(L,tt,pt,mt),dt.viewport(S.copy(j).multiplyScalar(F).round())},this.getScissor=function(L){return L.copy(ot)},this.setScissor=function(L,tt,pt,mt){L.isVector4?ot.set(L.x,L.y,L.z,L.w):ot.set(L,tt,pt,mt),dt.scissor(U.copy(ot).multiplyScalar(F).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(L){dt.setScissorTest(at=L)},this.setOpaqueSort=function(L){nt=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(gt.getClearColor())},this.setClearColor=function(){gt.setClearColor.apply(gt,arguments)},this.getClearAlpha=function(){return gt.getClearAlpha()},this.setClearAlpha=function(){gt.setClearAlpha.apply(gt,arguments)},this.clear=function(L=!0,tt=!0,pt=!0){let mt=0;if(L){let et=!1;if(E!==null){let Tt=E.texture.format;et=Tt===tc||Tt===Qo||Tt===jo}if(et){let Tt=E.texture.type,Ut=Tt===Bn||Tt===kn||Tt===Ls||Tt===ns||Tt===Ko||Tt===Jo,Nt=gt.getClearColor(),zt=gt.getClearAlpha(),Wt=Nt.r,Xt=Nt.g,Ot=Nt.b;Ut?(o[0]=Wt,o[1]=Xt,o[2]=Ot,o[3]=zt,R.clearBufferuiv(R.COLOR,0,o)):(b[0]=Wt,b[1]=Xt,b[2]=Ot,b[3]=zt,R.clearBufferiv(R.COLOR,0,b))}else mt|=R.COLOR_BUFFER_BIT}tt&&(mt|=R.DEPTH_BUFFER_BIT),pt&&(mt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",It,!1),St.dispose(),Ft.dispose(),ut.dispose(),y.dispose(),O.dispose(),ct.dispose(),Gt.dispose(),X.dispose(),bt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",mc),ft.removeEventListener("sessionend",gc),hi.stop()};function _t(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let L=At.autoReset,tt=$.enabled,pt=$.autoUpdate,mt=$.needsUpdate,et=$.type;Et(),At.autoReset=L,$.enabled=tt,$.autoUpdate=pt,$.needsUpdate=mt,$.type=et}function It(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Vt(L){let tt=L.target;tt.removeEventListener("dispose",Vt),ue(tt)}function ue(L){ce(L),ut.remove(L)}function ce(L){let tt=ut.get(L).programs;tt!==void 0&&(tt.forEach(function(pt){bt.releaseProgram(pt)}),L.isShaderMaterial&&bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,pt,mt,et,Tt){tt===null&&(tt=Mt);let Ut=et.isMesh&&et.matrixWorld.determinant()<0,Nt=yh(L,tt,pt,mt,et);dt.setMaterial(mt,Ut);let zt=pt.index,Wt=1;if(mt.wireframe===!0){if(zt=rt.getWireframeAttribute(pt),zt===void 0)return;Wt=2}let Xt=pt.drawRange,Ot=pt.attributes.position,te=Xt.start*Wt,de=(Xt.start+Xt.count)*Wt;Tt!==null&&(te=Math.max(te,Tt.start*Wt),de=Math.min(de,(Tt.start+Tt.count)*Wt)),zt!==null?(te=Math.max(te,0),de=Math.min(de,zt.count)):Ot!=null&&(te=Math.max(te,0),de=Math.min(de,Ot.count));let pe=de-te;if(pe<0||pe===1/0)return;Gt.setup(et,mt,Nt,pt,zt);let Ve,ne=vt;if(zt!==null&&(Ve=it.get(zt),ne=Lt,ne.setIndex(Ve)),et.isMesh)mt.wireframe===!0?(dt.setLineWidth(mt.wireframeLinewidth*Z()),ne.setMode(R.LINES)):ne.setMode(R.TRIANGLES);else if(et.isLine){let Bt=mt.linewidth;Bt===void 0&&(Bt=1),dt.setLineWidth(Bt*Z()),et.isLineSegments?ne.setMode(R.LINES):et.isLineLoop?ne.setMode(R.LINE_LOOP):ne.setMode(R.LINE_STRIP)}else et.isPoints?ne.setMode(R.POINTS):et.isSprite&&ne.setMode(R.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)ne.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))ne.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let Bt=et._multiDrawStarts,An=et._multiDrawCounts,ie=et._multiDrawCount,ln=zt?it.get(zt).bytesPerElement:1,Ii=ut.get(mt).currentProgram.getUniforms();for(let Xe=0;Xe<ie;Xe++)Ii.setValue(R,"_gl_DrawID",Xe),ne.render(Bt[Xe]/ln,An[Xe])}else if(et.isInstancedMesh)ne.renderInstances(te,pe,et.count);else if(pt.isInstancedBufferGeometry){let Bt=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,An=Math.min(pt.instanceCount,Bt);ne.renderInstances(te,pe,An)}else ne.render(te,pe)};function re(L,tt,pt){L.transparent===!0&&L.side===ae&&L.forceSinglePass===!1?(L.side=Ge,L.needsUpdate=!0,qs(L,tt,pt),L.side=ii,L.needsUpdate=!0,qs(L,tt,pt),L.side=ae):qs(L,tt,pt)}this.compile=function(L,tt,pt=null){pt===null&&(pt=L),u=Ft.get(pt),u.init(tt),P.push(u),pt.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),L!==pt&&L.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(u.pushLight(et),et.castShadow&&u.pushShadow(et))}),u.setupLights();let mt=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Ut=0;Ut<Tt.length;Ut++){let Nt=Tt[Ut];re(Nt,pt,et),mt.add(Nt)}else re(Tt,pt,et),mt.add(Tt)}),P.pop(),u=null,mt},this.compileAsync=function(L,tt,pt=null){let mt=this.compile(L,tt,pt);return new Promise(et=>{function Tt(){if(mt.forEach(function(Ut){ut.get(Ut).currentProgram.isReady()&&mt.delete(Ut)}),mt.size===0){et(L);return}setTimeout(Tt,10)}Y.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let cn=null;function Tn(L){cn&&cn(L)}function mc(){hi.stop()}function gc(){hi.start()}let hi=new Bl;hi.setAnimationLoop(Tn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(L){cn=L,ft.setAnimationLoop(L),L===null?hi.stop():hi.start()},ft.addEventListener("sessionstart",mc),ft.addEventListener("sessionend",gc),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(tt),tt=ft.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,tt,E),u=Ft.get(L,P.length),u.init(tt),P.push(u),K.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),k.setFromProjectionMatrix(K),V=this.localClippingEnabled,Q=wt.init(this.clippingPlanes,V),v=St.get(L,I.length),v.init(),I.push(v),ft.enabled===!0&&ft.isPresenting===!0){let Tt=_.xr.getDepthSensingMesh();Tt!==null&&ea(Tt,tt,-1/0,_.sortObjects)}ea(L,tt,0,_.sortObjects),v.finish(),_.sortObjects===!0&&v.sort(nt,B),J=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,J&&gt.addToRenderList(v,L),this.info.render.frame++,Q===!0&&wt.beginShadows();let pt=u.state.shadowsArray;$.render(pt,L,tt),Q===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=v.opaque,et=v.transmissive;if(u.setupLights(),tt.isArrayCamera){let Tt=tt.cameras;if(et.length>0)for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++){let zt=Tt[Ut];xc(mt,et,L,zt)}J&&gt.render(L);for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++){let zt=Tt[Ut];vc(v,L,zt,zt.viewport)}}else et.length>0&&xc(mt,et,L,tt),J&&gt.render(L),vc(v,L,tt);E!==null&&(M.updateMultisampleRenderTarget(E),M.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(_,L,tt),Gt.resetDefaultState(),x=-1,g=null,P.pop(),P.length>0?(u=P[P.length-1],Q===!0&&wt.setGlobalState(_.clippingPlanes,u.state.camera)):u=null,I.pop(),I.length>0?v=I[I.length-1]:v=null};function ea(L,tt,pt,mt){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)pt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)u.pushLight(L),L.castShadow&&u.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){mt&&ht.setFromMatrixPosition(L.matrixWorld).applyMatrix4(K);let Ut=ct.update(L),Nt=L.material;Nt.visible&&v.push(L,Ut,Nt,pt,ht.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){let Ut=ct.update(L),Nt=L.material;if(mt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ht.copy(L.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ht.copy(Ut.boundingSphere.center)),ht.applyMatrix4(L.matrixWorld).applyMatrix4(K)),Array.isArray(Nt)){let zt=Ut.groups;for(let Wt=0,Xt=zt.length;Wt<Xt;Wt++){let Ot=zt[Wt],te=Nt[Ot.materialIndex];te&&te.visible&&v.push(L,Ut,te,pt,ht.z,Ot)}}else Nt.visible&&v.push(L,Ut,Nt,pt,ht.z,null)}}let Tt=L.children;for(let Ut=0,Nt=Tt.length;Ut<Nt;Ut++)ea(Tt[Ut],tt,pt,mt)}function vc(L,tt,pt,mt){let et=L.opaque,Tt=L.transmissive,Ut=L.transparent;u.setupLightsView(pt),Q===!0&&wt.setGlobalState(_.clippingPlanes,pt),mt&&dt.viewport(S.copy(mt)),et.length>0&&Ws(et,tt,pt),Tt.length>0&&Ws(Tt,tt,pt),Ut.length>0&&Ws(Ut,tt,pt),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function xc(L,tt,pt,mt){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[mt.id]===void 0&&(u.state.transmissionRenderTarget[mt.id]=new Oe(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?mn:Bn,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let Tt=u.state.transmissionRenderTarget[mt.id],Ut=mt.viewport||S;Tt.setSize(Ut.z,Ut.w);let Nt=_.getRenderTarget();_.setRenderTarget(Tt),_.getClearColor(C),z=_.getClearAlpha(),z<1&&_.setClearColor(16777215,.5),_.clear(),J&&gt.render(pt);let zt=_.toneMapping;_.toneMapping=bn;let Wt=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),u.setupLightsView(mt),Q===!0&&wt.setGlobalState(_.clippingPlanes,mt),Ws(L,pt,mt),M.updateMultisampleRenderTarget(Tt),M.updateRenderTargetMipmap(Tt),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,te=tt.length;Ot<te;Ot++){let de=tt[Ot],pe=de.object,Ve=de.geometry,ne=de.material,Bt=de.group;if(ne.side===ae&&pe.layers.test(mt.layers)){let An=ne.side;ne.side=Ge,ne.needsUpdate=!0,yc(pe,pt,mt,Ve,ne,Bt),ne.side=An,ne.needsUpdate=!0,Xt=!0}}Xt===!0&&(M.updateMultisampleRenderTarget(Tt),M.updateRenderTargetMipmap(Tt))}_.setRenderTarget(Nt),_.setClearColor(C,z),Wt!==void 0&&(mt.viewport=Wt),_.toneMapping=zt}function Ws(L,tt,pt){let mt=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,Tt=L.length;et<Tt;et++){let Ut=L[et],Nt=Ut.object,zt=Ut.geometry,Wt=mt===null?Ut.material:mt,Xt=Ut.group;Nt.layers.test(pt.layers)&&yc(Nt,tt,pt,zt,Wt,Xt)}}function yc(L,tt,pt,mt,et,Tt){L.onBeforeRender(_,tt,pt,mt,et,Tt),L.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(_,tt,pt,mt,L,Tt),et.transparent===!0&&et.side===ae&&et.forceSinglePass===!1?(et.side=Ge,et.needsUpdate=!0,_.renderBufferDirect(pt,tt,mt,et,L,Tt),et.side=ii,et.needsUpdate=!0,_.renderBufferDirect(pt,tt,mt,et,L,Tt),et.side=ae):_.renderBufferDirect(pt,tt,mt,et,L,Tt),L.onAfterRender(_,tt,pt,mt,et,Tt)}function qs(L,tt,pt){tt.isScene!==!0&&(tt=Mt);let mt=ut.get(L),et=u.state.lights,Tt=u.state.shadowsArray,Ut=et.state.version,Nt=bt.getParameters(L,et.state,Tt,tt,pt),zt=bt.getProgramCacheKey(Nt),Wt=mt.programs;mt.environment=L.isMeshStandardMaterial?tt.environment:null,mt.fog=tt.fog,mt.envMap=(L.isMeshStandardMaterial?O:y).get(L.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,Wt===void 0&&(L.addEventListener("dispose",Vt),Wt=new Map,mt.programs=Wt);let Xt=Wt.get(zt);if(Xt!==void 0){if(mt.currentProgram===Xt&&mt.lightsStateVersion===Ut)return Mc(L,Nt),Xt}else Nt.uniforms=bt.getUniforms(L),L.onBeforeCompile(Nt,_),Xt=bt.acquireProgram(Nt,zt),Wt.set(zt,Xt),mt.uniforms=Nt.uniforms;let Ot=mt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ot.clippingPlanes=wt.uniform),Mc(L,Nt),mt.needsLights=Mh(L),mt.lightsStateVersion=Ut,mt.needsLights&&(Ot.ambientLightColor.value=et.state.ambient,Ot.lightProbe.value=et.state.probe,Ot.directionalLights.value=et.state.directional,Ot.directionalLightShadows.value=et.state.directionalShadow,Ot.spotLights.value=et.state.spot,Ot.spotLightShadows.value=et.state.spotShadow,Ot.rectAreaLights.value=et.state.rectArea,Ot.ltc_1.value=et.state.rectAreaLTC1,Ot.ltc_2.value=et.state.rectAreaLTC2,Ot.pointLights.value=et.state.point,Ot.pointLightShadows.value=et.state.pointShadow,Ot.hemisphereLights.value=et.state.hemi,Ot.directionalShadowMap.value=et.state.directionalShadowMap,Ot.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Ot.spotShadowMap.value=et.state.spotShadowMap,Ot.spotLightMatrix.value=et.state.spotLightMatrix,Ot.spotLightMap.value=et.state.spotLightMap,Ot.pointShadowMap.value=et.state.pointShadowMap,Ot.pointShadowMatrix.value=et.state.pointShadowMatrix),mt.currentProgram=Xt,mt.uniformsList=null,Xt}function _c(L){if(L.uniformsList===null){let tt=L.currentProgram.getUniforms();L.uniformsList=Ji.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function Mc(L,tt){let pt=ut.get(L);pt.outputColorSpace=tt.outputColorSpace,pt.batching=tt.batching,pt.batchingColor=tt.batchingColor,pt.instancing=tt.instancing,pt.instancingColor=tt.instancingColor,pt.instancingMorph=tt.instancingMorph,pt.skinning=tt.skinning,pt.morphTargets=tt.morphTargets,pt.morphNormals=tt.morphNormals,pt.morphColors=tt.morphColors,pt.morphTargetsCount=tt.morphTargetsCount,pt.numClippingPlanes=tt.numClippingPlanes,pt.numIntersection=tt.numClipIntersection,pt.vertexAlphas=tt.vertexAlphas,pt.vertexTangents=tt.vertexTangents,pt.toneMapping=tt.toneMapping}function yh(L,tt,pt,mt,et){tt.isScene!==!0&&(tt=Mt),M.resetTextureUnits();let Tt=tt.fog,Ut=mt.isMeshStandardMaterial?tt.environment:null,Nt=E===null?_.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:oi,zt=(mt.isMeshStandardMaterial?O:y).get(mt.envMap||Ut),Wt=mt.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Xt=!!pt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Ot=!!pt.morphAttributes.position,te=!!pt.morphAttributes.normal,de=!!pt.morphAttributes.color,pe=bn;mt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(pe=_.toneMapping);let Ve=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,ne=Ve!==void 0?Ve.length:0,Bt=ut.get(mt),An=u.state.lights;if(Q===!0&&(V===!0||L!==g)){let Qe=L===g&&mt.id===x;wt.setState(mt,L,Qe)}let ie=!1;mt.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==An.state.version||Bt.outputColorSpace!==Nt||et.isBatchedMesh&&Bt.batching===!1||!et.isBatchedMesh&&Bt.batching===!0||et.isBatchedMesh&&Bt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Bt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Bt.instancing===!1||!et.isInstancedMesh&&Bt.instancing===!0||et.isSkinnedMesh&&Bt.skinning===!1||!et.isSkinnedMesh&&Bt.skinning===!0||et.isInstancedMesh&&Bt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Bt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Bt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Bt.instancingMorph===!1&&et.morphTexture!==null||Bt.envMap!==zt||mt.fog===!0&&Bt.fog!==Tt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==wt.numPlanes||Bt.numIntersection!==wt.numIntersection)||Bt.vertexAlphas!==Wt||Bt.vertexTangents!==Xt||Bt.morphTargets!==Ot||Bt.morphNormals!==te||Bt.morphColors!==de||Bt.toneMapping!==pe||Bt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,Bt.__version=mt.version);let ln=Bt.currentProgram;ie===!0&&(ln=qs(mt,tt,et));let Ii=!1,Xe=!1,Ms=!1,me=ln.getUniforms(),_n=Bt.uniforms;if(dt.useProgram(ln.program)&&(Ii=!0,Xe=!0,Ms=!0),mt.id!==x&&(x=mt.id,Xe=!0),Ii||g!==L){dt.buffers.depth.getReversed()?(q.copy(L.projectionMatrix),wu(q),Eu(q),me.setValue(R,"projectionMatrix",q)):me.setValue(R,"projectionMatrix",L.projectionMatrix),me.setValue(R,"viewMatrix",L.matrixWorldInverse);let Yn=me.map.cameraPosition;Yn!==void 0&&Yn.setValue(R,st.setFromMatrixPosition(L.matrixWorld)),W.logarithmicDepthBuffer&&me.setValue(R,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&me.setValue(R,"isOrthographic",L.isOrthographicCamera===!0),g!==L&&(g=L,Xe=!0,Ms=!0)}if(et.isSkinnedMesh){me.setOptional(R,et,"bindMatrix"),me.setOptional(R,et,"bindMatrixInverse");let Qe=et.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),me.setValue(R,"boneTexture",Qe.boneTexture,M))}et.isBatchedMesh&&(me.setOptional(R,et,"batchingTexture"),me.setValue(R,"batchingTexture",et._matricesTexture,M),me.setOptional(R,et,"batchingIdTexture"),me.setValue(R,"batchingIdTexture",et._indirectTexture,M),me.setOptional(R,et,"batchingColorTexture"),et._colorsTexture!==null&&me.setValue(R,"batchingColorTexture",et._colorsTexture,M));let bs=pt.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&yt.update(et,pt,ln),(Xe||Bt.receiveShadow!==et.receiveShadow)&&(Bt.receiveShadow=et.receiveShadow,me.setValue(R,"receiveShadow",et.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(_n.envMap.value=zt,_n.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&tt.environment!==null&&(_n.envMapIntensity.value=tt.environmentIntensity),Xe&&(me.setValue(R,"toneMappingExposure",_.toneMappingExposure),Bt.needsLights&&_h(_n,Ms),Tt&&mt.fog===!0&&xt.refreshFogUniforms(_n,Tt),xt.refreshMaterialUniforms(_n,mt,F,H,u.state.transmissionRenderTarget[L.id]),Ji.upload(R,_c(Bt),_n,M)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(Ji.upload(R,_c(Bt),_n,M),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&me.setValue(R,"center",et.center),me.setValue(R,"modelViewMatrix",et.modelViewMatrix),me.setValue(R,"normalMatrix",et.normalMatrix),me.setValue(R,"modelMatrix",et.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let Qe=mt.uniformsGroups;for(let Yn=0,$n=Qe.length;Yn<$n;Yn++){let bc=Qe[Yn];X.update(bc,ln),X.bind(bc,ln)}}return ln}function _h(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Mh(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,tt,pt){ut.get(L.texture).__webglTexture=tt,ut.get(L.depthTexture).__webglTexture=pt;let mt=ut.get(L);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=pt===void 0,mt.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,tt){let pt=ut.get(L);pt.__webglFramebuffer=tt,pt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(L,tt=0,pt=0){E=L,T=tt,w=pt;let mt=!0,et=null,Tt=!1,Ut=!1;if(L){let zt=ut.get(L);if(zt.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(R.FRAMEBUFFER,null),mt=!1;else if(zt.__webglFramebuffer===void 0)M.setupRenderTarget(L);else if(zt.__hasExternalTextures)M.rebindTextures(L,ut.get(L.texture).__webglTexture,ut.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ot=L.depthTexture;if(zt.__boundDepthTexture!==Ot){if(Ot!==null&&ut.has(Ot)&&(L.width!==Ot.image.width||L.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(L)}}let Wt=L.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ut=!0);let Xt=ut.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Xt[tt])?et=Xt[tt][pt]:et=Xt[tt],Tt=!0):L.samples>0&&M.useMultisampledRTT(L)===!1?et=ut.get(L).__webglMultisampledFramebuffer:Array.isArray(Xt)?et=Xt[pt]:et=Xt,S.copy(L.viewport),U.copy(L.scissor),A=L.scissorTest}else S.copy(j).multiplyScalar(F).floor(),U.copy(ot).multiplyScalar(F).floor(),A=at;if(dt.bindFramebuffer(R.FRAMEBUFFER,et)&&mt&&dt.drawBuffers(L,et),dt.viewport(S),dt.scissor(U),dt.setScissorTest(A),Tt){let zt=ut.get(L.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+tt,zt.__webglTexture,pt)}else if(Ut){let zt=ut.get(L.texture),Wt=tt||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,zt.__webglTexture,pt||0,Wt)}x=-1},this.readRenderTargetPixels=function(L,tt,pt,mt,et,Tt,Ut){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){dt.bindFramebuffer(R.FRAMEBUFFER,Nt);try{let zt=L.texture,Wt=zt.format,Xt=zt.type;if(!W.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!W.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-mt&&pt>=0&&pt<=L.height-et&&R.readPixels(tt,pt,mt,et,Rt.convert(Wt),Rt.convert(Xt),Tt)}finally{let zt=E!==null?ut.get(E).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,pt,mt,et,Tt,Ut){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ut.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ut!==void 0&&(Nt=Nt[Ut]),Nt){let zt=L.texture,Wt=zt.format,Xt=zt.type;if(!W.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!W.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=L.width-mt&&pt>=0&&pt<=L.height-et){dt.bindFramebuffer(R.FRAMEBUFFER,Nt);let Ot=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ot),R.bufferData(R.PIXEL_PACK_BUFFER,Tt.byteLength,R.STREAM_READ),R.readPixels(tt,pt,mt,et,Rt.convert(Wt),Rt.convert(Xt),0);let te=E!==null?ut.get(E).__webglFramebuffer:null;dt.bindFramebuffer(R.FRAMEBUFFER,te);let de=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Su(R,de,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ot),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Tt),R.deleteBuffer(Ot),R.deleteSync(de),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,tt=null,pt=0){L.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,L=arguments[1]);let mt=Math.pow(2,-pt),et=Math.floor(L.image.width*mt),Tt=Math.floor(L.image.height*mt),Ut=tt!==null?tt.x:0,Nt=tt!==null?tt.y:0;M.setTexture2D(L,0),R.copyTexSubImage2D(R.TEXTURE_2D,pt,0,0,Ut,Nt,et,Tt),dt.unbindTexture()},this.copyTextureToTexture=function(L,tt,pt=null,mt=null,et=0){L.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,L=arguments[1],tt=arguments[2],et=arguments[3]||0,pt=null);let Tt,Ut,Nt,zt,Wt,Xt,Ot,te,de,pe=L.isCompressedTexture?L.mipmaps[et]:L.image;pt!==null?(Tt=pt.max.x-pt.min.x,Ut=pt.max.y-pt.min.y,Nt=pt.isBox3?pt.max.z-pt.min.z:1,zt=pt.min.x,Wt=pt.min.y,Xt=pt.isBox3?pt.min.z:0):(Tt=pe.width,Ut=pe.height,Nt=pe.depth||1,zt=0,Wt=0,Xt=0),mt!==null?(Ot=mt.x,te=mt.y,de=mt.z):(Ot=0,te=0,de=0);let Ve=Rt.convert(tt.format),ne=Rt.convert(tt.type),Bt;tt.isData3DTexture?(M.setTexture3D(tt,0),Bt=R.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(M.setTexture2DArray(tt,0),Bt=R.TEXTURE_2D_ARRAY):(M.setTexture2D(tt,0),Bt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,tt.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,tt.unpackAlignment);let An=R.getParameter(R.UNPACK_ROW_LENGTH),ie=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ln=R.getParameter(R.UNPACK_SKIP_PIXELS),Ii=R.getParameter(R.UNPACK_SKIP_ROWS),Xe=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,zt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xt);let Ms=L.isDataArrayTexture||L.isData3DTexture,me=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let _n=ut.get(L),bs=ut.get(tt),Qe=ut.get(_n.__renderTarget),Yn=ut.get(bs.__renderTarget);dt.bindFramebuffer(R.READ_FRAMEBUFFER,Qe.__webglFramebuffer),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let $n=0;$n<Nt;$n++)Ms&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(L).__webglTexture,et,Xt+$n),L.isDepthTexture?(me&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ut.get(tt).__webglTexture,et,de+$n),R.blitFramebuffer(zt,Wt,Tt,Ut,Ot,te,Tt,Ut,R.DEPTH_BUFFER_BIT,R.NEAREST)):me?R.copyTexSubImage3D(Bt,et,Ot,te,de+$n,zt,Wt,Tt,Ut):R.copyTexSubImage2D(Bt,et,Ot,te,de+$n,zt,Wt,Tt,Ut);dt.bindFramebuffer(R.READ_FRAMEBUFFER,null),dt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else me?L.isDataTexture||L.isData3DTexture?R.texSubImage3D(Bt,et,Ot,te,de,Tt,Ut,Nt,Ve,ne,pe.data):tt.isCompressedArrayTexture?R.compressedTexSubImage3D(Bt,et,Ot,te,de,Tt,Ut,Nt,Ve,pe.data):R.texSubImage3D(Bt,et,Ot,te,de,Tt,Ut,Nt,Ve,ne,pe):L.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,et,Ot,te,Tt,Ut,Ve,ne,pe.data):L.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,et,Ot,te,pe.width,pe.height,Ve,pe.data):R.texSubImage2D(R.TEXTURE_2D,et,Ot,te,Tt,Ut,Ve,ne,pe);R.pixelStorei(R.UNPACK_ROW_LENGTH,An),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ie),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ln),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ii),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe),et===0&&tt.generateMipmaps&&R.generateMipmap(Bt),dt.unbindTexture()},this.copyTextureToTexture3D=function(L,tt,pt=null,mt=null,et=0){return L.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),pt=arguments[0]||null,mt=arguments[1]||null,L=arguments[2],tt=arguments[3],et=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,tt,pt,mt,et)},this.initRenderTarget=function(L){ut.get(L).__webglFramebuffer===void 0&&M.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?M.setTextureCube(L,0):L.isData3DTexture?M.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?M.setTexture2DArray(L,0):M.setTexture2D(L,0),dt.unbindTexture()},this.resetState=function(){T=0,w=0,E=null,dt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var ls=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hs=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends Ze{constructor(t=null,e=1,n=1,s,r,c,a,l,h=ze,f=ze,m,p){super(null,c,a,l,h,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Uo=class extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bl=new kt,Do=new Tr,dr=new rn,pr=new G,us=class extends Ke{constructor(t=new se,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;bl.copy(s).invert(),Do.copy(t.ray).applyMatrix4(bl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,m=n.attributes.position;if(h!==null){let p=Math.max(0,c.start),d=Math.min(h.count,c.start+c.count);for(let o=p,b=d;o<b;o++){let v=h.getX(o);pr.fromBufferAttribute(m,v),Sl(pr,v,l,s,t,e,this)}}else{let p=Math.max(0,c.start),d=Math.min(m.count,c.start+c.count);for(let o=p,b=d;o<b;o++)pr.fromBufferAttribute(m,o),Sl(pr,o,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sl(i,t,e,n,s,r,c){let a=Do.distanceSqToPoint(i);if(a<e){let l=new G;Do.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}var Fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let c=1;c<=t;c++)n=this.getPoint(c/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,c;e?c=e:c=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-c,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===c)return s/(r-1);let f=n[s],p=n[s+1]-f,d=(c-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let c=this.getPoint(s),a=this.getPoint(r),l=e||(c.isVector2?new Kt:new G);return l.copy(a).sub(c).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new G,s=[],r=[],c=[],a=new G,l=new kt;for(let d=0;d<=t;d++){let o=d/t;s[d]=this.getTangentAt(o,new G)}r[0]=new G,c[0]=new G;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),c[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),c[d]=c[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let o=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,o))}c[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let o=1;o<=t;o++)r[o].applyMatrix4(l.makeRotationAxis(s[o],d*o)),c[o].crossVectors(s[o],r[o])}return{tangents:s,normals:r,binormals:c}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ic(){let i=0,t=0,e=0,n=0;function s(r,c,a,l){i=r,t=a,e=-3*r+3*c-2*a-l,n=2*r-2*c+a+l}return{initCatmullRom:function(r,c,a,l,h){s(c,a,h*(a-r),h*(l-c))},initNonuniformCatmullRom:function(r,c,a,l,h,f,m){let p=(c-r)/h-(a-r)/(h+f)+(a-c)/f,d=(a-c)/f-(l-c)/(f+m)+(l-a)/m;p*=f,d*=f,s(c,a,p,d)},calc:function(r){let c=r*r,a=c*r;return i+t*r+e*c+n*a}}}var mr=new G,Pa=new ic,Ia=new ic,La=new ic,fs=class extends Fo{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,c=(r-(this.closed?0:1))*t,a=Math.floor(c),l=c-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),h=mr);let m=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,o=Math.pow(h.distanceToSquared(m),d),b=Math.pow(m.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d);b<1e-4&&(b=1),o<1e-4&&(o=b),v<1e-4&&(v=b),Pa.initNonuniformCatmullRom(h.x,m.x,p.x,f.x,o,b,v),Ia.initNonuniformCatmullRom(h.y,m.y,p.y,f.y,o,b,v),La.initNonuniformCatmullRom(h.z,m.z,p.z,f.z,o,b,v)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(h.x,m.x,p.x,f.x,this.tension),Ia.initCatmullRom(h.y,m.y,p.y,f.y,this.tension),La.initCatmullRom(h.z,m.z,p.z,f.z,this.tension));return n.set(Pa.calc(l),Ia.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Dr=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],c=[],a=[],l=[],h=new G,f=new Kt;c.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let d=n+m/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),c.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(c[p]/t+1)/2,f.y=(c[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zs=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],d=[],o=0,b=[],v=n/2,u=0;I(),c===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(d,2));function I(){let _=new G,D=new G,T=0,w=(e-t)/n;for(let E=0;E<=r;E++){let x=[],g=E/r,S=g*(e-t)+t;for(let U=0;U<=s;U++){let A=U/s,C=A*l+a,z=Math.sin(C),N=Math.cos(C);D.x=S*z,D.y=-g*n+v,D.z=S*N,m.push(D.x,D.y,D.z),_.set(z,w,N).normalize(),p.push(_.x,_.y,_.z),d.push(A,1-g),x.push(o++)}b.push(x)}for(let E=0;E<s;E++)for(let x=0;x<r;x++){let g=b[x][E],S=b[x+1][E],U=b[x+1][E+1],A=b[x][E+1];(t>0||x!==0)&&(f.push(g,S,A),T+=3),(e>0||x!==r-1)&&(f.push(S,U,A),T+=3)}h.addGroup(u,T,0),u+=T}function P(_){let D=o,T=new Kt,w=new G,E=0,x=_===!0?t:e,g=_===!0?1:-1;for(let U=1;U<=s;U++)m.push(0,v*g,0),p.push(0,g,0),d.push(.5,.5),o++;let S=o;for(let U=0;U<=s;U++){let C=U/s*l+a,z=Math.cos(C),N=Math.sin(C);w.x=x*N,w.y=v*g,w.z=x*z,m.push(w.x,w.y,w.z),p.push(0,g,0),T.x=z*.5+.5,T.y=N*.5*g+.5,d.push(T.x,T.y),o++}for(let U=0;U<s;U++){let A=D+U,C=S+U;_===!0?f.push(C,C+1,A):f.push(C+1,C,A),E+=3}h.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fr=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+a,Math.PI),h=0,f=[],m=new G,p=new G,d=[],o=[],b=[],v=[];for(let u=0;u<=n;u++){let I=[],P=u/n,_=0;u===0&&c===0?_=.5/e:u===n&&l===Math.PI&&(_=-.5/e);for(let D=0;D<=e;D++){let T=D/e;m.x=-t*Math.cos(s+T*r)*Math.sin(c+P*a),m.y=t*Math.cos(c+P*a),m.z=t*Math.sin(s+T*r)*Math.sin(c+P*a),o.push(m.x,m.y,m.z),p.copy(m).normalize(),b.push(p.x,p.y,p.z),v.push(T+_,1-P),I.push(h++)}f.push(I)}for(let u=0;u<n;u++)for(let I=0;I<e;I++){let P=f[u][I+1],_=f[u][I],D=f[u+1][I],T=f[u+1][I+1];(u!==0||c>0)&&d.push(P,_,T),(u!==n-1||l<Math.PI)&&d.push(_,D,T)}this.setIndex(d),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(b,3)),this.setAttribute("uv",new qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _e=class extends Be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function S0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let a=n+c>>>1;t<e[a]?c=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tc,endingEnd:Tc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,a=s[r],l=s[c];if(a===void 0)switch(this.getSettings_().endingStart){case Ac:r=t,a=2*e-n;break;case Rc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ac:c=t,l=2*n-e;break;case Rc:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=c*f}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,d=this._weightNext,o=(n-e)/(s-e),b=o*o,v=b*o,u=-p*v+2*p*b-p*o,I=(1+p)*v+(-1.5-2*p)*b+(-.5+p)*o+1,P=(-1-d)*v+(1.5+d)*b+.5*o,_=d*v-d*b;for(let D=0;D!==a;++D)r[D]=u*c[f+D]+I*c[h+D]+P*c[l+D]+_*c[m+D];return r}},zo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=(n-e)/(s-e),m=1-f;for(let p=0;p!==a;++p)r[p]=c[h+p]*m+c[l+p]*f;return r}},Oo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let a=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*a,c*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,c),t=!1;break}c=l}if(s!==void 0&&S0(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=t.length-1,c=1;for(let a=1;a<r;++a){let l=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)l=!0;else{let m=a*n,p=m-n,d=m+n;for(let o=0;o!==n;++o){let b=e[m+o];if(b!==e[p+o]||b!==e[d+o]){l=!0;break}}}if(l){if(a!==c){t[c]=t[a];let m=a*n,p=c*n;for(let d=0;d!==n;++d)e[p+d]=e[m+d]}++c}}if(r>0){t[c]=t[r];for(let a=r*n,l=c*n,h=0;h!==n;++h)e[l+h]=e[a+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=vo;var wi=class extends pn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=br;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends pn{};Bo.prototype.ValueTypeName="color";var ko=class extends pn{};ko.prototype.ValueTypeName="number";var Ho=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)jt.slerpFlat(r,0,c,h-a,c,h,l);return r}},Nr=class extends pn{InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends pn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=br;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends pn{};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,c=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,c,a),r=!0},this.itemEnd=function(f){c++,s.onProgress!==void 0&&s.onProgress(f,c,a),c===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=h.length;m<p;m+=2){let d=h[m],o=h[m+1];if(d.global&&(d.lastIndex=0),d.test(f))return o}return null}}},w0=new Go,Wo=class{constructor(t){this.manager=t!==void 0?t:w0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var be=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc="\\[\\]\\.:\\/",E0=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",T0="[^"+sc.replace("\\.","")+"]",A0=/((?:WC+[\/:])*)/.source.replace("WC",rc),R0=/(WCOD+)?/.source.replace("WCOD",T0),C0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),I0=new RegExp("^"+A0+R0+C0+P0+"$"),L0=["material","materials","bones","map"],qo=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(E0,"")}static parseTrackName(t){let e=I0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);L0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let a=r[c];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[s];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=qo;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);var Bs=Math.PI/180,Wl=(i,t)=>[Math.sin(i*Bs)*Math.cos(t*Bs),Math.sin(t*Bs),-Math.cos(i*Bs)*Math.cos(t*Bs)],ql={day:{sun:Wl(-100,30),sunE:5.6,sunC:[1,.87,.68],amb:.86,exposure:1.28,eye:.42,fog:{a:.0011,h:70,sky:[.46,.53,.62],sun:[1.5,1.24,.88]},night:.34,lampE:2.6,bloom:.1,rays:.3,tint:[1.02,1,.965],sat:1,flare:[1,.92,.78],hall:{amb:2.5,leaf:2.6,day:[5.2,5.9,6.8],air:[.16,.2,.235,.0017],beam:[1,.94,.84,.032]}},dusk:{sun:Wl(8.5,9),sunE:4.6,sunC:[1,.7,.42],amb:1.45,exposure:1.28,eye:.34,fog:{a:.001,h:60,sky:[.16,.19,.25],sun:[1.4,.98,.64]},night:1,lampE:5,bloom:.17,rays:.75,tint:[1.01,1,.985],sat:1,flare:[1,.66,.36],hall:{amb:4.6,leaf:2.2,day:[.95,.66,.85],air:[.055,.055,.066,.0026],beam:[.75,.72,.9,.006]}}};var Jt=`
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler2DArray; precision highp sampler3D;
uniform vec3 uSun, uSunC, uEye, uFogSky, uFogSun; uniform vec4 uFog; // a, 1/h, night, lamps
uniform float uTime, uSoft;
uniform sampler2DShadow uSh0, uSh1, uSh2; uniform mat4 uShM0, uShM1, uShM2; uniform vec3 uShOn;
uniform vec4 uHallF; uniform sampler3D uAirH; uniform float uAirHR; // the hall in the house: the colour of its air and how thick, and its own light in the air
uniform sampler2D uSky; uniform sampler3D uAir; uniform vec4 uAirR; // range, x0, y0, z0
const float PI = 3.14159265;
float h11(float p) { p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec2 h22(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float sq(float x) { return x * x; }
float sat(float x) { return clamp(x, 0., 1.); }
vec2 skyUV(vec3 d) { return vec2(atan(d.x, -d.z) / (2. * PI) + .5, sqrt(clamp(d.y, 0., 1.)) * .998 + .001); }
vec3 skyAt(vec3 d, float lod) { vec3 c = textureLod(uSky, skyUV(d), lod).rgb; return c * c * 4.; }
bool inHall(vec3 p) { return p.z < -262. && p.z > -540. && abs(p.x + 72.) < 76. && p.y < 335.; }
#ifndef VERT
float ign() { return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))); }
float tap(sampler2DShadow m, vec3 q, float r, float rot) { float s = 0.; const int N = TAPS; for (int i = 0; i < N; i++) { float a = float(i) * 2.399963 + rot, l = sqrt((float(i) + .5) / float(N)) * r; s += texture(m, vec3(q.xy + vec2(cos(a), sin(a)) * l, q.z)); } return s / float(N); }
// How much of the sun reaches p: the still world's two maps, and the small one that follows whoever walks.
float shade(vec3 p, vec3 n) {
  if (inHall(p)) return 0.;
  float rot = ign() * 6.2832, s = 1.; vec3 q = (uShM0 * vec4(p + n * .09, 1.)).xyz; vec2 e = abs(q.xy - .5);
  if (max(e.x, e.y) < .495 && q.z < 1.) s = tap(uSh0, q, .00042 * uSoft, rot);
  else { q = (uShM1 * vec4(p + n * .4, 1.)).xyz; e = abs(q.xy - .5); if (max(e.x, e.y) < .495 && q.z < 1.) s = tap(uSh1, q, .0007 * uSoft, rot); }
  if (uShOn.z > .5) { q = (uShM2 * vec4(p + n * .02, 1.)).xyz; e = abs(q.xy - .5); if (max(e.x, e.y) < .49 && q.z < 1.) s = min(s, tap(uSh2, q, .0014 * uSoft, rot)); }
  return s; }
#endif
vec3 airOut(vec3 p) { vec3 q = (p - uAirR.yzw) / 3.; q = (q + .5) / vec3(90., 12., 110.); vec3 o = max(vec3(0.), abs(q - .5) - .49); vec3 c = texture(uAir, clamp(q, vec3(.006, .05, .006), vec3(.994, .95, .994))).rgb; return c * c * uAirR.x; }
vec3 airAt(vec3 p) { float k = smoothstep(-216., -246., p.z) * step(abs(p.x + 72.), 56.) * step(p.y, 62.); if (k <= 0.) return airOut(p); vec3 q = ((p - vec3(-124., -1., -416.)) / 3. + .5) / vec3(35., 20., 72.); vec3 c = texture(uAirH, clamp(q, vec3(.02, .03, .01), vec3(.98, .97, .99))).rgb; c = c * c * uAirHR; return k >= 1. ? c : mix(airOut(p), c, k); }
float ggx(vec3 n, vec3 v, vec3 l, float r, float f0) { vec3 h = normalize(v + l); float a = r * r, nh = sat(dot(n, h)), nv = abs(dot(n, v)) + 1e-3, nl = sat(dot(n, l)), a2 = a * a, d = a2 / (PI * sq(nh * nh * (a2 - 1.) + 1.) + 1e-6), k = a * .5, g = .25 / ((nv * (1. - k) + k) * (nl * (1. - k) + k)); return min(d * g * (f0 + (1. - f0) * pow(1. - sat(dot(v, h)), 5.)), 60.); }
vec3 haze(vec3 c, vec3 p) {
  if (inHall(p)) { vec3 d = p - uEye; float l = length(d), li = uEye.z < -262. ? l : l * (-262. - p.z) / max(1e-3, uEye.z - p.z); float deep = smoothstep(-416., -440., p.z); c = mix(c, uHallF.rgb * (1. + 1.1 * deep), 1. - exp(-li * uHallF.w * (1. + .7 * deep))); if (uEye.z < -262.) return c; p = uEye + d * (1. - li / l); }
  vec3 d = p - uEye; float l = length(d); vec3 v = d / max(l, 1e-3); float y0 = max(uEye.y, -5.), y1 = max(p.y, -5.), k = uFog.y, dy = (y1 - y0) * k, m = abs(dy) < .01 ? exp(-y0 * k) : (exp(-y0 * k) - exp(-y1 * k)) / dy;
  float up = max(0., p.y - max(uEye.y, 170.)), t = 1. - exp(-uFog.x * m * l), hi = 1. - exp(-pow(up * .00125, 1.7) - (up > 0. ? .00028 * l : 0.) * smoothstep(0., 400., up)), mu = dot(v, uSun); vec3 f = mix(uFogSky, uFogSun, .62 * pow(sat(mu * .5 + .5), 7.) + .55 * pow(sat(mu), 48.)); c = mix(c, f, t); if (hi > .002) c = mix(c, mix(skyAt(normalize(v), 3.), uFogSky * 1.15, .35), min(hi, 1.)); return c; }
`,he=`layout(location = 0) out vec4 outC;
`;var Xl=`
float g22h(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 glass22(vec3 v, vec3 n, vec2 uv, vec2 pane, vec3 inside, vec3 sun, vec3 sunC, float shade, float dim) {
  vec2 id = floor(uv / pane), f = fract(uv / pane) - .5, px = fwidth(uv / pane); float far = clamp(max(px.x, px.y) * 1.6 - .2, 0., 1.); // sheets too small to see are one smooth face
  vec3 t = normalize(cross(vec3(0., 1., 1e-3), n)), b = cross(n, t); vec2 tilt = (vec2(g22h(id), g22h(id + 7.7)) - .5) * .020 + f * vec2(.010, .014); // no two sheets hang quite true, and each is a little full
  vec3 m = normalize(n + (t * tilt.x + b * tilt.y) * (1. - far)); float nv = clamp(dot(m, v), 0., 1.), fr = .075 + .925 * pow(1. - nv, 5.); vec3 r = reflect(-v, m);
  vec3 sky = GLASS_SKY(vec3(r.x, abs(r.y), r.z), .06 + .16 * far); if (r.y < 0.) sky *= mix(vec3(.30, .30, .29), vec3(1.), smoothstep(-.12, 0., r.y)); // below the skyline it is the town that lies in it
  vec3 body = vec3(.30, .38, .43); float path = mix(1., .55, 1. - nv); // smoked, a cold blue in the thickness
  vec3 c = inside * body * path * (1. - fr) * 1.9 + sky * dim * (fr * 1.05 + .035) * vec3(.93, .98, 1.04);
  vec3 h = normalize(v + sun); float a = mix(.0016, .012, far), nh = clamp(dot(m, h), 0., 1.), d = a / (3.14159 * (nh * nh * (a - 1.) + 1.) * (nh * nh * (a - 1.) + 1.)); c += sunC * min(d, 60.) * fr * .25 * clamp(dot(n, sun) * 4., 0., 1.) * shade;
  return c; }
// How much of a joint between two sheets lies here: 0 none, 1 all; wide in metres.
float glass22joint(vec2 uv, vec2 pane, float wide) { vec2 q = abs(fract(uv / pane) - .5) * pane, px = fwidth(uv) * .75; vec2 j = smoothstep(pane * .5 - wide - px, pane * .5 - wide + px, q) * clamp(wide * 2. / max(px, vec2(1e-4)), 0., 1.); return max(j.x, j.y); }
`;var vs=`#define VERT
${Jt}
in vec4 aP; in vec3 aN; in vec2 aU, aL; in vec3 aT; uniform vec3 uLo, uSz;
out vec3 vP, vN, vT; out vec2 vU, vL; flat out int vM;
void main() { vec3 p = uLo + aP.xyz / 65535. * uSz; vP = p; vN = aN; vU = aU; vL = aL; vT = aT; vM = int(aP.w + .5); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,xs=`${Jt}${he}

#ifdef HALL
vec3 GLASS_SKY(vec3 d, float blur) { return uHallF.rgb * (.4 + .5 * d.y); }
#else
vec3 GLASS_SKY(vec3 d, float blur) { return skyAt(d, blur * 9.); }
#endif
${Xl}
in vec3 vP, vN, vT; in vec2 vU, vL; flat in int vM;
#ifdef WING
const bool SUNLIT = false; // its light has the sun in it already
#else
const bool SUNLIT = true;
#endif
#ifdef HALL
uniform sampler2D uMir; uniform vec2 uRes; uniform float uMirOn; uniform vec3 uDay;
#endif
uniform sampler2DArray uA, uB; uniform sampler2D uLM; uniform float uLMR; uniform float uDetail;
vec3 room(vec3 v, vec3 n, vec2 uv, vec3 tint, out float lit) { // uv in metres on the glass; v looks in
  vec3 t = normalize(cross(vec3(0, 1, 0), n)); vec3 d = vec3(dot(v, t), v.y, -dot(v, n)); float fh = 3.3, w = 5.2, dep = 6.5; vec2 id = floor(uv / vec2(w, fh)); float r = h21(id + floor(tint.y * 512. + .5) * .37), r2 = h21(id.yx * 1.7 + 3.1), r3 = h21(id * 2.3 + 9.); vec3 o = vec3(mod(uv.x, w), mod(uv.y, fh), 0.);
  vec3 inv = 1. / (d + vec3(1e-5)); float tx = ((d.x > 0. ? w : 0.) - o.x) * inv.x, ty = ((d.y > 0. ? fh : 0.) - o.y) * inv.y, tz = dep * inv.z, q = min(min(tx, ty), tz); vec3 h = o + d * q;
  lit = step(r, tint.x) * mix(.45, 1.25, r2); vec3 lc = mix(vec3(1., .66, .36), vec3(1., .82, .60), r3), wall = mix(vec3(.55, .50, .44), vec3(.42, .30, .20), step(.6, r2)); vec3 c; float glow = exp(-abs(h.y - fh + .3) * .55);
  if (q == ty) { c = d.y > 0. ? vec3(.62) + 5. * step(abs(fract(h.x / 1.7) - .5), .09) * step(abs(fract(h.z / 2.4) - .5), .33) : wall * .5; }
  else if (q == tz) { float s = h.x + r * 7.; c = wall * (.65 + .5 * glow); c *= 1. - .55 * step(.35, fract(s / 1.3)) * step(h.y, 2.1) * step(.3, fract(h.y / .42)) * step(.4, r3); c += .9 * step(abs(h.x - w * .5) , .7) * step(abs(h.y - 1.7), .42) * step(.72, r2) * vec3(.5, .7, .9); }
  else c = wall * (.55 + .6 * glow);
  if (q == ty && d.y < 0.) { c = mix(vec3(.30, .19, .11), vec3(.34, .32, .29), step(.5, r3)) * (.95 + .10 * h11(floor(h.x / .16) + id.x * 7.)); float pool = 0.; for (int k = 0; k < 3; k++) pool += exp(-dot(h.xz - vec2(w * (.2 + .3 * float(k)), 1.6 + 1.9 * h11(r * 9. + float(k))), h.xz - vec2(w * (.2 + .3 * float(k)), 1.6 + 1.9 * h11(r * 9. + float(k)))) * 1.1); c *= .30 + 1.3 * pool; }
  for (int k = 0; k < 3; k++) { vec2 o2 = vec2(w * (.2 + .3 * float(k)), 1.6 + 1.9 * h11(r * 9. + float(k))); if (h11(r2 * 13. + float(k)) < .25) continue; float tt = (.74 - o.y) * inv.y; vec3 g = o + d * tt; if (tt > 0. && tt < q && length(g.xz - o2) < .48) { q = tt; c = mix(vec3(.62, .55, .46), vec3(.30, .17, .09), step(.5, r2)) * 1.25; }
    vec3 lp = vec3(o2.x, 2.35, o2.y), od = o - lp; float bb = dot(od, d), dd = bb * bb - dot(od, od) + .030; if (dd > 0. && -bb < q && -bb > 0.) { q = -bb; c = vec3(5.); }
    float cx = o2.x + (h11(r3 * 5. + float(k)) > .5 ? .72 : -.72), tm = o2.y * inv.z; vec3 f = o + d * tm; if (tm < q) { vec2 z = vec2(f.x - cx, f.y); float g2 = smoothstep(.02, -.02, abs(z.x) - .19 + .11 * smoothstep(.9, .3, z.y)) * step(z.y, 1.02) * step(.42, z.y); g2 = max(g2, smoothstep(.115, .09, length(z - vec2(0., 1.17)))); g2 = max(g2, step(abs(z.x), .22) * step(.40, z.y) * step(z.y, .46)); if (h11(r * 3. + float(k) * 5.) > .35 && g2 > .5) { q = tm; c = mix(vec3(.10, .09, .085), vec3(.42, .36, .30), h11(r + float(k) * 3.7)); } } }
  float m = 3.4 + r * 1.5, tm = m * inv.z; vec3 f = o + d * tm; if (tm < q && distance(uEye, vP) > 22.) { float g = 0.; for (int k = 0; k < 2; k++) { float x0 = w * (.3 + .4 * float(k)) + (h11(r * 31. + float(k)) - .5) * .8, k1 = h11(r2 * 17. + float(k)); if (k1 > .45) { float hh = 1.62 + .16 * k1; vec2 z = vec2(f.x - x0, f.y); g = max(g, smoothstep(.02, -.02, abs(z.x) - .17 + .10 * smoothstep(.8, 0., z.y)) * step(z.y, hh - .26)); g = max(g, smoothstep(.13, .10, length(z - vec2(0., hh - .12)))); } } c = mix(c, vec3(.07, .06, .055), g); }
  return c * lc * exp(-q * .06); }
void main() {
  vec3 n = normalize(vN), v = uEye - vP; float dist = length(v); v /= dist; vec3 lm = texture(uLM, vL).rgb; lm = lm * lm * uLMR; int m = vM; vec3 tint = vT;
  if (m == 9 && tint.x < 0.) { vec2 q = vU; float t = uTime * .12 + tint.y * 9., a = 0.; for (int i = 0; i < 4; i++) { float k = float(i); a += sin(q.x * (.21 + .13 * k) + q.y * (.10 + .07 * k) * (i == 1 ? -1. : 1.) + t * (1. + k * .4) + 2. * sin(q.y * .12 + t * .7 + k)); } vec3 c = .5 + .5 * cos(vec3(.0, .6, 1.4) + a * .8 + tint.z * 6.3); c = mix(c, vec3(1., .82, .6), .35); c *= .35 + .65 * smoothstep(-.6, .9, sin(a * 1.7 + q.x * .3)); vec2 px = fract(q / vec2(.35)); float near = sat(1.5 - fwidth(q.x) * 6.); c *= mix(1., smoothstep(.0, .15, px.x) * smoothstep(.0, .15, px.y) * 1.25, near); outC = vec4(haze(c * c * mix(.9, 1.5, uFog.z) , vP), 1.); return; }
#ifdef HALL
  if (uMirOn < 0. && vP.y < .10) discard;
  if (m == 14) { outC = vec4(haze(uDay, vP), 1.); return; }
  if (m == 13) { // black stone, polished flat
    vec2 p = vP.xz, sz = vec2(3.6, 7.2), id = floor(p / sz + vec2(.5 * mod(floor(p.y / sz.y), 2.), 0.)), f = abs(fract(p / sz + vec2(.5 * mod(floor(p.y / sz.y), 2.), 0.)) - .5) * sz; float px = fwidth(p.x) + fwidth(p.y), joint = smoothstep(.012 + px, .012, min(sz.x * .5 - f.x, sz.y * .5 - f.y)) * sat(.05 / px), r = h21(id);
    vec2 q = p * .35 + r * 31.; q += vec2(vn(q * 1.3), vn(q * 1.3 + 9.)) * 1.6; float ve = abs(vn(q * 1.1) - .5), vein = smoothstep(.012, .0, ve) * smoothstep(.45, .8, vn(q * 2.7 + 3.)) * .7 * sat(.06 / px), cl = .45 + .25 * vn(p * 3.1 + r * 9.); vec3 c13 = mix(vec3(.018, .020, .023), vec3(.050, .052, .055), cl * cl) * (.8 + .4 * r) + vec3(.045, .045, .042) * vein; c13 *= 1. - .6 * joint;
    float nv = sat(v.y), F = .055 + .90 * pow(1. - nv, 5.); vec2 nn = (vec2(r, h11(r * 91.)) - .5) * .0016; // each slab lies a hair off its neighbour, and nothing else troubles it
    vec3 re; if (uMirOn > .5) { vec2 uv = gl_FragCoord.xy / uRes + nn * vec2(1., 2.5) * min(1., 9. / dist + .15); float s = .0016 + .0045 * (1. - nv); re = textureLod(uMir, uv, .2).rgb * .52 + textureLod(uMir, uv + vec2(0., s), 1.2).rgb * .24 + textureLod(uMir, uv - vec2(0., s), 1.2).rgb * .24; } else re = lm * .5 + uHallF.rgb * .4;
    outC = vec4(min(haze(c13 * lm + re * F * (1. - .5 * joint), vP), vec3(24.)), 1.); return; }
#endif
  if (m == 9) { outC = vec4(haze(tint * uFog.w, vP), 1.); return; }
  if (m == 12) { // the house's own glass: floors 4.5 m apart behind it, lit here and there, whole storeys together
    float fh = 4.5, fl = floor(vU.y / fh), seg = floor(vU.x / 5.4 + .5 * h11(fl)), pxl = fwidth(vU.y / fh), far = sat(pxl * 1.7 - .25); float storey = h11(fl * 1.7 + tint.y * 9.), on = step(storey, .13) * .8 + step(h21(vec2(seg, fl)), .03 + tint.x * .08); on *= .35 + .9 * h21(vec2(seg + 3., fl * 3.));
    vec2 f = vec2(fract(vU.x / 5.4 + .5 * h11(fl)), fract(vU.y / fh)); vec3 warm = mix(vec3(1.25, .46, .15), vec3(1.2, .66, .36), h21(vec2(seg, fl + 9.))); float band = smoothstep(.10, .16, f.y) * smoothstep(.93, .80, f.y); // the depth of a floor: its ceiling is seen from below, and the lamps in it
    float down = sat(v.y * -1. * -1.), ceil_ = smoothstep(.35, .95, f.y); vec3 in_ = warm * on * band * (.16 + .55 * ceil_ + 2.6 * step(.76, f.y) * step(f.y, .84) * step(abs(f.x - .5), .30)) + vec3(.012, .016, .020) * band; in_ = mix(in_, warm * on * .34, far * .9); in_ *= tint.z > .5 ? 1. : .5;
    float dim = mix(.55, 1., sat(dot(lm, vec3(.8)) * 1.4 + step(tint.z, .5))), sh = shade(vP, n); vec3 c = glass22(v, n, vU, vec2(2.7, 4.5), in_ * mix(.55, 2.6, uFog.z), uSun, uSunC, sh, dim); float j = glass22joint(vU, vec2(2.7, 4.5), .05), sl = smoothstep(.07 + pxl, .07, f.y) * (1. - far) + .07 * far; vec3 fr = vec3(.50, .50, .49) * (lm + uSunC / PI * sat(dot(n, uSun)) * sh); c = mix(c, fr * .22, j); c = mix(c, fr, sl * .85); outC = vec4(min(haze(c, vP), vec3(24.)), 1.); return; }
#ifdef WING
  if (m == 15) { // long sheets with few joints; behind them whole lengths of a floor are lit, and stop
    float fh = 4.6, fl = floor(vU.y / fh), fy = fract(vU.y / fh), px = fwidth(vU.y / fh), far = sat(px * 1.6 - .3), seg = 17. + 23. * h11(fl * 3.1 + tint.y), id = floor(vU.x / seg + h11(fl + 7.) * 9.), on = step(h21(vec2(id, fl)), mix(.16, .30, uFog.z) * tint.x * 2.); vec3 warm = mix(vec3(1.25, .56, .20), vec3(1.2, .74, .42), h21(vec2(id, fl + 3.))); float dots = mix(step(.35, fract(vU.x / 1.6)), .65, sat(fwidth(vU.x) * 1.2)), band = smoothstep(.52, .60, fy) * smoothstep(.92, .84, fy); vec3 in_ = warm * on * (mix(band * dots * 2.2, .5, far) + .10) + vec3(.010, .013, .016);
    vec3 c = glass22(v, n, vU, vec2(38., 60.), in_ * mix(.7, 2.6, uFog.z), uSun, uSunC, 0., mix(.5, 1., sat(dot(lm, vec3(.8))))); float j = glass22joint(vU, vec2(38., 60.), .16); c = mix(c, vec3(.05) * (lm + .05), j * .8); outC = vec4(min(haze(c, vP), vec3(24.)), 1.); return; }
#endif
  if (m == 8) {
    float lit; vec3 in_ = room(-v, n, vU, tint, lit); vec2 g = vU / vec2(tint.z < .6 ? 2.6 : 1.3, 3.3); vec2 e = fwidth(vU); float bar = max(smoothstep(.035 + e.x, .035, abs(fract(g.x) - .5) * (tint.z < .6 ? 2.6 : 1.3)), smoothstep(.05 + e.y, .05, abs(fract(g.y) - .02) * 3.3)); bar *= sat(1.5 - e.x); if (tint.z > 1.5) bar = 0.;
    float occ = sat(dot(lm, vec3(.4)) * 1.6);
    float sh = shade(vP, n); vec3 c = glass22(v, n, vU, vec2(tint.z < .6 ? 2.6 : 1.3, 3.3), (in_ * mix(.32, 1.05, uFog.z) * mix(.12, 1.7, lit) + in_ * lm * .25) * 1.35, uSun, uSunC, sh, mix(.25, 1., occ)); vec3 fr = vec3(.10, .095, .09) * (lm + uSunC / PI * sat(dot(n, uSun)) * sh); outC = vec4(min(haze(mix(c, fr, bar), vP), vec3(24.)), 1.); return; }
  // ---- which surface, how big its tile, and what is painted on it
  float layer = float(m), s = .25; if (m == 3 || m == 5 || m == 7 || m == 10) s = .5; if (m == 10) layer = 9.; if (m == 11) layer = 1.; vec2 uv = vU * s; if (m == 1) uv = vU * .25 + vec2(0., .37); if (m == 6) uv = vU * .25;
  vec4 a = texture(uA, vec3(uv, layer)), b = texture(uB, vec3(uv, layer)); vec3 c = a.rgb * a.rgb;
  float big = vn(vP.xz * .11 + vP.y * .07), mid = vn(vP.xz * .43 + vP.yy * .37 + 5.); 
  if (m == 6) { vec4 a2 = texture(uA, vec3(uv.yx * .23 + .31, layer)); c = mix(c, a2.rgb * a2.rgb, .5) * mix(.75, 1.2, big) * vec3(.88, .74, .60); }
  else if (m == 4) { float x = (vU.y - tint.x * .5) , w = tint.x, ln = floor(tint.y * 16. + .5), g = w - 1.4, lw = g / ln, q = abs(fract((x + g * .5) / lw) - .5) * lw, ed = step(abs(x), g * .5 + .1), dash = step(fract(vU.x / 12.), .42), px = fwidth(vU.y); float k = smoothstep(.09 + px, .09, abs(lw * .5 - q)) * ed; bool out_ = abs(x) > g * .5 - lw * .4, mid_ = abs(x) < lw * .4; k *= out_ || (mid_ && ln > 3.) ? 1. : dash; c = mix(c, vec3(.62, .60, .55), k * .8 * (.55 + .45 * mid)); float tr = smoothstep(.55, .1, abs(q - lw * .27)); c *= 1. - .22 * tr; b.b -= .10 * tr; }
  else if (m != 5) { if (m == 11) c = mix(vec3(.40, .395, .38), c, .30); c *= tint; if (m != 3) c *= mix(.86, 1.10, big) * mix(.93, 1.05, mid); if (m == 7) c *= .8; }
#ifdef HALL
  if (m == 0) { // cast in lifts, sheet by sheet: the joints between, the four ties in each, no two sheets the same grey
    c = mix(vec3(.40, .395, .38) * tint * (.80 + .22 * vn(vU * .11) + .20 * vn(vU * vec2(.9, .16) + 7.)), c, sat(16. / dist)); // from far it is one stone, not a pattern
    vec2 z = vec2(14.4, 7.2), id = floor(vU / z), f = fract(vU / z) * z; vec2 e = min(f, z - f), px = fwidth(vU); float j = max(smoothstep(.022 + px.x, .022, e.x) * sat(.045 / px.x), smoothstep(.022 + px.y, .022, e.y) * sat(.045 / px.y)); vec2 h = abs(abs(f - z * .5) - z * vec2(.30, .28)) ; float hole = smoothstep(.055 + px.x, .055, length(h)) * sat(.06 / max(px.x, px.y)); c *= (.86 + .24 * h21(id)) * (1. - .55 * j) * (1. - .7 * hole); c = mix(c, vec3(dot(c, vec3(.33))) * vec3(1.02, 1., .97), .5); }
#else
#ifdef WING
  c = mix((m == 2 ? vec3(.34, .335, .32) : vec3(.40, .395, .38)) * tint * mix(.92, 1.06, big), c, sat(60. / dist)); // from far it is one stone, not a pattern
  { vec2 z = m == 0 ? vec2(18., 9.) : vec2(24., 24.), e = min(fract(vU / z), 1. - fract(vU / z)) * z, px = fwidth(vU); c *= 1. - .35 * max(smoothstep(.07 + px.x, .07, e.x) * sat(.14 / px.x), smoothstep(.07 + px.y, .07, e.y) * sat(.14 / px.y)); c = mix(c, vec3(dot(c, vec3(.33))) * vec3(1.02, 1., .97), .5); }
#endif
  // weather: rain runs down the walls from their tops, moss keeps to what is damp and does not see the sun much
  if (m == 0 || m == 1) { float up = n.y; float run = vn(vec2(dot(vP.xz, vec2(.9, 1.1)) * 2.3, vP.y * .13)) * vn(vec2(dot(vP.xz, vec2(1.3, -.7)) * .9, 3.)); c *= 1. - .42 * smoothstep(.30, .62, run) * (1. - abs(up)); float moss = smoothstep(.55, .85, vn(vP.xz * 1.7 + vP.y) * .6 + big * .6) * smoothstep(-.2, .7, up); c = mix(c, vec3(.085, .105, .045), moss * .55); }
#endif
  vec3 p1 = dFdx(vP), p2 = dFdy(vP); vec2 t1 = dFdx(vU), t2 = dFdy(vU); vec3 q1 = cross(p2, n), q2 = cross(n, p1), T = q1 * t1.x + q2 * t2.x, B = q1 * t1.y + q2 * t2.y; float im = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-12)); float fine = sat(1.6 - length(fwidth(uv)) * 220.); vec2 nn = (b.xy * 2. - 1.) * uDetail * (m == 6 ? .5 : m == 2 ? .7 : 1.) * mix(.35, 1., fine); vec3 N = normalize(T * im * nn.x + B * im * -nn.y + n * sqrt(max(.1, 1. - dot(nn, nn))));
  float rough = clamp(b.b, .12, 1.); if (m == 7) rough = .42; rough = mix(max(rough, .62), rough, fine); float wet = 0.; if (m == 2 || m == 4) { wet = smoothstep(.62, .80, vn(vP.xz * .16) * .7 + vn(vP.xz * .9) * .3) * .55; rough = mix(rough, .36, wet); c *= 1. - .25 * wet; }
  float nl = sat(dot(N, uSun)), g0 = dot(n, uSun), sh = SUNLIT && g0 > -.05 ? shade(vP, n) * smoothstep(-.05, .1, g0) : 0.; if (m == 6) nl = mix(nl, .55, .45);
  float f0 = m == 7 ? .35 : .04; vec3 amb = lm * (1. + .35 * (dot(N, normalize(n + vec3(0, .4, 0))) - 1.)); vec3 r = reflect(-v, N); float occ = sat(dot(lm, vec3(.45)) * 1.3), fr = f0 + (max(1. - rough, f0) - f0) * pow(1. - sat(dot(v, N)), 5.); 
#ifdef HALL
  vec3 env = lm * (.45 + .4 * r.y);
#else
  vec3 env = skyAt(vec3(r.x, abs(r.y), r.z), 2. + rough * 6.) * occ;
#endif
 
  vec3 col = c * (amb + uSunC / PI * nl * sh) * (1. - .5 * float(m == 7)) + env * fr * (m == 6 ? .2 : 1.) + uSunC * ggx(N, v, uSun, max(rough, .16), f0) * nl * sh;
  if (m == 6) { float th = pow(sat(dot(-v, uSun)), 4.); col += c * vec3(1.5, 1.4, .4) * uSunC / PI * th * sh * .9; }
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,Yl="precision highp float; in vec4 aP; uniform vec3 uLo, uSz; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uLo + aP.xyz / 65535. * uSz, 1.); }",$l="precision mediump float; out vec4 o; void main() { o = vec4(1.); }";var U0=i=>`#define VERT
${i?"precision highp float; uniform float uTime;":Jt}
in vec3 aP; in vec3 aN; in vec2 aU; in vec4 aC; in vec4 iP; in vec2 iR; uniform float uVine; uniform float uWind;
out vec2 vU; out float vWood; ${i?"":"out vec3 vP, vN, vAir; out vec3 vC;"}
void main() { float c = cos(iR.x), s = sin(iR.x), k = iP.w; vec3 p = aP * (uVine > .5 ? vec3(mix(.6, 1.15, fract(iR.y * 7.)), k * 1.35, .6 + .5 * fract(iR.y * 3.)) : vec3(k)); if (uVine < .5) p.xz *= .9 + .25 * fract(iR.y * 13.); vec3 n = aN; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
  vec3 w = iP.xyz + p; float t = uTime * 1.1 + dot(iP.xz, vec2(.13, .17)), f = aC.a * uWind; w.xz += vec2(sin(t + p.y * .9 + p.x), cos(t * .83 + p.z * 1.3)) * f * (.018 + .010 * min(length(aP), 5.)) + vec2(sin(uTime * 5.3 + p.x * 9. + p.y * 7.), cos(uTime * 4.7 + p.z * 8.)) * f * .008; 
  vU = aU; vWood = aC.b; ${i?"":"vP = w; vN = n; vC = vec3(aC.r, aC.g, iR.y); vAir = airAt(w + n * .3);"} gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,D0=`${Jt}${he}
in vec2 vU; in float vWood; in vec3 vP, vN, vAir, vC; uniform sampler2D uLeaf, uLeafN; uniform sampler2DArray uA, uB; uniform float uCut;
void main() {
  vec3 v = uEye - vP; float d = length(v); v /= d; vec3 n = normalize(vN), c, col; vec3 sun = uSunC / PI;
  if (vWood > .5) { c = texture(uA, vec3(vU * vec2(1., 1.), 8.)).rgb; c *= c; vec3 b = texture(uB, vec3(vU, 8.)).rgb; vec3 t = normalize(cross(n, vec3(0, 1, .01))); n = normalize(n + t * (b.x * 2. - 1.) * .9); float nl = sat(dot(n, uSun)); c = mix(c, vec3(.07, .09, .03), .35 * smoothstep(.5, .8, vn(vP.xz * 3. + vP.y * 2.))); col = c * (vAir * .9 + sun * nl * shade(vP, n)); outC = vec4(haze(col, vP), 1.); return; }
  vec4 a = texture(uLeaf, vU); float lod = max(0., .5 * log2(max(dot(dFdx(vU), dFdx(vU)), dot(dFdy(vU), dFdy(vU))) * 4194304.)); vec3 gn = normalize(cross(dFdx(vP), dFdy(vP))); float al = a.a * (1. + min(lod, 5.) * .11) * smoothstep(.06, .15, abs(dot(gn, v))); al = (al - uCut) / clamp(fwidth(al), .02, .22) + .5; if (al < .06) discard;
  vec4 b = texture(uLeafN, vU); c = a.rgb * a.rgb; float tone = vC.y * .55 + vC.z * .45; c *= mix(vec3(.58, .62, .62), vec3(1.02, .80, .52), tone); c = mix(vec3(dot(c, vec3(.3, .6, .1))), c, .88); 
  float petal = smoothstep(1.02, 1.12, a.r / max(a.g, .02)) * step(.30, a.r); if (petal > 0.) { float hu = vn(vP.xz * .16 + 3.) * 1.6 - .3 + .35 * (vC.z - .5); vec3 k = hu < .33 ? vec3(.78, .20, .12) : hu < .55 ? vec3(.86, .78, .66) : hu < .8 ? vec3(.80, .46, .08) : vec3(.40, .20, .62); c = mix(c, k * (.55 + .6 * a.g), petal); }
  vec3 t = normalize(cross(vec3(0, 1, 0), n) + vec3(1e-4)), bt = cross(n, t); vec2 q = b.xy * 2. - 1.; vec3 N = normalize(n + (t * q.x + bt * q.y) * 1.15);
  float nl = dot(N, uSun), sh = shade(vP + uSun * .12, n * .5), sd = vC.x * mix(.55, 1., b.a), wrap = sat((nl + .30) / 1.30), mu = sat(dot(-v, uSun)), th = b.b * (.30 + .85 * mu * mu * mu * mu) * sat(.75 - .45 * dot(n, uSun)); vec3 yel = c * vec3(1.85, 1.75, .55) + vec3(.012, .016, 0.);
  col = c * vAir * mix(.60, 1.3, N.y * .5 + .5) * sd * 1.3 + sun * sh * (c * wrap * mix(.55, 1., sd) + yel * th * 1.55 * mix(.45, 1., sd)); vec3 h = normalize(v + uSun); float sp = pow(sat(dot(N, h)), 28.) * .10 + .02 * pow(1. - sat(dot(N, v)), 4.); col += sp * (uSunC * sh * sat(nl) + vAir * .9) * sd;
  outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`,F0="precision mediump float; in vec2 vU; in float vWood; uniform sampler2D uLeaf; out vec4 o; void main() { if (vWood < .5 && texture(uLeaf, vU).a < .40) discard; o = vec4(1.); }",N0={treeXL:[26,95,900],treeL:[22,80,900],treeM:[18,64,800],treeS:[16,52,500],treeF:[150,900],bush:[14,45,260],shrub:[11,34,130],flower:[11,32,110],fern:[11,34,120],leafy:[12,36,130],grass:[10,30,100],vine:[14,60,330],clump:[110,700]};function Zl({data:i,buf:t,uniforms:e,leaf:n,leafN:s,atlas:r,reach:c=1}){let a=new ve,l=[],h=i.plantbin,f={...e,uLeaf:{value:n},uLeafN:{value:s},uA:r.uA,uB:r.uB,uWind:{value:1},uCut:{value:.42}},m=(w,E)=>new _e({glslVersion:ye,vertexShader:fe+U0(E),fragmentShader:E?F0:D0,uniforms:{...f,uVine:{value:w?1:0}},side:ae,defines:{TAPS:5},alphaToCoverage:!E}),p=[m(!1,!1),m(!0,!1)],d=[m(!1,!0),m(!0,!0)],o=w=>{let E=new be,x=(g,S,U,A,C)=>new $t(new g(t,h+S,U),A,C);return E.setAttribute("aP",x(Float32Array,w.p,w.v*3,3)),E.setAttribute("aN",x(Int8Array,w.n,w.v*4,4,!0)),E.setAttribute("aU",x(Float32Array,w.u,w.v*2,2)),E.setAttribute("aC",x(Uint8Array,w.c,w.v*4,4,!0)),E.setIndex(x(w.v>65535?Uint32Array:Uint16Array,w.f,w.i,1)),E};for(let[w,E]of Object.entries(i.plants)){let x=new Float32Array(t,E.o,E.n*6),g=i.meshes[w],S=w==="vine"?1:0,U=N0[w],A={name:w,n:E.n,src:x,R:U,r:g[0].r,sets:[],cells:[],tris:g.map(C=>C.i/3)};for(let C=0;C<E.n;){let z=Math.floor(x[C*6]/14),N=Math.floor(x[C*6+2]/14),H=C,F=1e9,nt=-1e9;for(;H<E.n&&Math.floor(x[H*6]/14)===z&&Math.floor(x[H*6+2]/14)===N;)F=Math.min(F,x[H*6+1]),nt=Math.max(nt,x[H*6+1]),H++;A.cells.push({a:C,b:H,x:z*14+7,z:N*14+7,y:(F+nt)/2,r:10+(nt-F)/2+A.r*1.6}),C=H}g.forEach((C,z)=>{let N=o(C),H=new Me(new Float32Array(E.n*4),4),F=new Me(new Float32Array(E.n*2),2);H.setUsage(Je),F.setUsage(Je),N.setAttribute("iP",H),N.setAttribute("iR",F),N.instanceCount=0;let nt=new Ht(N,p[S]);nt.frustumCulled=!1,nt.userData={mat:p[S],dep:d[S],kind:w},a.add(nt),A.sets.push({o:nt,g:N,a:H,b:F,n:0})}),l.push(A)}let b=new ai,v=new kt,u=new rn,I={p:new G(1e9,0,0),d:new G,t:-9},P=new G,_=(w,E,x)=>{let g=w.n++,S=w.a.array,U=w.b.array,A=x*6;S[g*4]=E[A],S[g*4+1]=E[A+1],S[g*4+2]=E[A+2],S[g*4+3]=E[A+3],U[g*2]=E[A+4],U[g*2+1]=E[A+5]},D=w=>{w.g.instanceCount=w.n,w.o.visible=w.n>0,w.n&&(w.a.clearUpdateRanges(),w.b.clearUpdateRanges(),w.a.addUpdateRange(0,w.n*4),w.b.addUpdateRange(0,w.n*2),w.a.needsUpdate=w.b.needsUpdate=!0)},T={group:a,kinds:l,uniforms:f,reach:c,thin:1,update(w,E,x){if(w.getWorldDirection(P),!x&&w.position.distanceTo(I.p)<1.5&&P.dot(I.d)>.985)return!1;I.p.copy(w.position),I.d.copy(P);let g=w.projectionMatrix.clone();g.elements[0]*=.8,g.elements[5]*=.8,b.setFromProjectionMatrix(v.multiplyMatrices(g,w.matrixWorldInverse));let S=w.position,U=T.reach*Math.min(2.2,Math.max(1,w.projectionMatrix.elements[5]/1.9));for(let A of l){for(let N of A.sets)N.n=0;let C=A.R[A.R.length-1]*(A.R[A.R.length-1]>400?1:U),z=A.sets.length;for(let N of A.cells)if(u.center.set(N.x,N.y,N.z),u.radius=N.r,!(Math.hypot(N.x-S.x,N.y-S.y,N.z-S.z)-N.r>C||!b.intersectsSphere(u)))for(let F=N.a;F<N.b;F++){let nt=F*6,B=Math.hypot(A.src[nt]-S.x,A.src[nt+1]-S.y,A.src[nt+2]-S.z);if(B>C)continue;let j=0;for(;j<z-1&&B>A.R[j]*U;)j++;T.thin<1&&j>0&&F*.618%1>T.thin||_(A.sets[j],A.src,F)}A.sets.forEach(D)}return!0},forShade(w,E){for(let x of l){for(let U of x.sets)U.n=0;let g=Math.min(E,x.sets.length-1),S=x.sets[g];for(let U=0;U<x.n;U++){let A=x.src[U*6],C=x.src[U*6+2];A>w.x0&&A<w.x1&&C>w.z0&&C<w.z1&&_(S,x.src,U)}x.sets.forEach(D)}I.p.x=1e9},tris(){let w=0;for(let E of l)E.sets.forEach((x,g)=>{w+=x.n*E.tris[g]});return w}};return T}var fe=`uniform mat4 projectionMatrix, viewMatrix;
`;function Kl({data:i,buf:t,uniforms:e,leaf:n,leafN:s,lawn:r,high:c,count:a=120,span:l=30}){let h=i.meshes.tuft[0],f=i.plantbin,m=new be;m.setAttribute("aP",new $t(new Float32Array(t,f+h.p,h.v*3),3)),m.setAttribute("aU",new $t(new Float32Array(t,f+h.u,h.v*2),2)),m.setAttribute("aC",new $t(new Uint8Array(t,f+h.c,h.v*4),4,!0)),m.setIndex(new $t(new Uint16Array(t,f+h.f,h.i),1)),m.instanceCount=a*a;let p=new _e({glslVersion:ye,side:ae,alphaToCoverage:!0,defines:{TAPS:4},uniforms:{...e,uLeaf:{value:n},uLeafN:{value:s},uLawn:{value:r},uHigh:{value:c},uCount:{value:a},uSpan:{value:l}},vertexShader:fe+`#define VERT
${Jt}
in vec3 aP; in vec2 aU; in vec4 aC; uniform sampler2D uLawn, uHigh; uniform float uCount, uSpan; out vec2 vU; out vec3 vP, vAir; out vec2 vC;
void main() { float i = float(gl_InstanceID), st = uSpan * 2. / uCount; vec2 g = vec2(mod(i, uCount), floor(i / uCount)), o = floor(uEye.xz / st); vec2 c = o - uCount * .5 + mod(g - o + uCount * .5, uCount); vec2 j = h22(mod(c, 997.)); vec2 w = (c + j) * st; vec2 uv = (w + vec2(160., 210.)) / vec2(160., 341.); float on = uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1. ? step(.5, textureLod(uLawn, uv, 0.).r) : 0.; float d = distance(w, uEye.xz), k = on * smoothstep(uSpan, uSpan * .65, d) * (.55 + .8 * j.x) * mix(.6, 1.25, vn(w * .35));
  float y = textureLod(uHigh, (w + vec2(160.5, 210.5)) / vec2(161., 341.), 0.).r, a = j.y * 6.28; vec3 p = aP * vec3(.80, .58, .80) * k; p = vec3(p.x * cos(a) + p.z * sin(a), p.y, -p.x * sin(a) + p.z * cos(a)); float t = uTime * 1.4 + dot(w, vec2(.4, .3)); p.xz += vec2(sin(t), cos(t * .9)) * .035 * aC.a * aC.a; vP = vec3(w.x, y - .03, w.y) + p; vU = aU; vC = vec2(aC.r, vn(w * .8)); vAir = airAt(vP + vec3(0, .4, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(k > .02 ? vP : vec3(0., -99., 0.), 1.); }`,fragmentShader:`${Jt}${he}
in vec2 vU; in vec3 vP, vAir; in vec2 vC; uniform sampler2D uLeaf, uLeafN;
void main() { vec4 a = texture(uLeaf, vU); float al = (a.a * 1.25 - .4) / max(fwidth(a.a), .02) + .5; if (al < .06) discard; vec3 v = normalize(uEye - vP), c = a.rgb * a.rgb * mix(vec3(.46, .56, .42), vec3(.74, .70, .42), vC.y); float mu = sat(dot(-v, uSun)), sh = shade(vP, vec3(0, .6, 0)); vec3 col = c * vAir * vC.x * 1.1 + uSunC / PI * sh * (c * (.35 + .5 * uSun.y) + c * vec3(1.35, 1.35, .42) * (.20 + .8 * mu * mu * mu)) * mix(.5, 1., vC.x); outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`}),d=new Ht(m,p);return d.frustumCulled=!1,d.userData.kind="tuft",d}var Ti=i=>new _e({glslVersion:ye,defines:{TAPS:4},...i});function Jl(i){let t=new se;t.setAttribute("position",new $t(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3));let e={value:new kt},n=Ti({depthWrite:!1,depthFunc:si,uniforms:{...i,uInv:e},vertexShader:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1., 1.); vD = a.xyz / a.w; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`${Jt}${he} in vec3 vD; void main() { vec3 d = normalize(vD - uEye); vec3 c = skyAt(d, 0.); float mu = dot(d, uSun); float disc = smoothstep(.99985, .99995, mu); c += uSunC * (disc * 14. + .55 * pow(sat(mu), 900.) + .10 * pow(sat(mu), 60.)); float t = exp(-max(d.y, 0.) * 9.); vec3 f = mix(uFogSky, uFogSun, .62 * pow(sat(mu * .5 + .5), 7.) + .55 * pow(sat(mu), 48.)); c = mix(c, f, t * .85); outC = vec4(min(c, vec3(24.)), 1.); }`}),s=new Ht(t,n);return s.frustumCulled=!1,s.renderOrder=50,s.onBeforeRender=(r,c,a)=>{e.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert()},s}function jl(i){let t=new os(1,1,60,60),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=c=>Math.sign(c)*Math.pow(Math.abs(c)*2,3)*7e3;e.setXYZ(s,r(e.getX(s))-200,0,r(e.getY(s))-300)}t.computeBoundingSphere();let n=Ti({uniforms:{...i,uY:{value:-4.6},uAmp:{value:1}},side:ae,vertexShader:fe+"in vec3 position; uniform float uY; out vec3 vP; void main() { vP = vec3(position.x, position.y + uY, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; uniform float uAmp;
vec2 slope(vec2 p, float l) { vec2 s = vec2(0.); float a = .10, f = .13; for (int i = 0; i < 6; i++) { float w = float(i) * 1.9 + .4; vec2 d = vec2(cos(w), sin(w)); float ph = dot(p, d) * f + uTime * sqrt(f) * 1.7 + 2.5 * vn(p * f * .4 + float(i) * 7.); s += d * cos(ph) * a * exp(-l * f * .0045); f *= 1.93; a *= .86; } return s; }
float turn(float z) { float t = clamp((-z - 180.) / 820., 0., 1.); return 480. * t * t * (3. - 2. * t); }
void main() { if (inHall(vP)) discard; vec3 v = uEye - vP; float l = length(v); v /= l; float bank = vP.x + 148. - turn(vP.z);
  if (uAmp > .5 && bank > 6.) { if (vP.z > -462. && vP.z < 332. && vP.x < 900.) discard; } if (uAmp > .5 && (bank > 6. || bank < -930.)) { float g = vn(vP.xz * .02), sh = shade(vP, vec3(0, 1, 0)); vec3 c = mix(vec3(.16, .155, .145), vec3(.05, .075, .025), smoothstep(.45, .6, g + .2 * vn(vP.xz * .11))); outC = vec4(min(haze(c * (uFogSky * .7 + uSunC / PI * uSun.y * sh), vP), vec3(24.)), 1.); return; }
  vec2 s = slope(vP.xz, l) * .20 * uAmp * mix(.35, 1., vn(vP.xz * .012 + uTime * .01)); vec3 n = normalize(vec3(-s.x, 1., -s.y)); vec3 r = reflect(-v, n); r.y = abs(r.y); float f = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); vec3 deep = uAmp > .5 ? vec3(.012, .026, .028) : vec3(.020, .034, .022); float sh = shade(vP, vec3(0, 1, 0)); vec3 c = deep * (airAt(vP + vec3(0, 4, 0)) + .3 * uSunC * uSun.y * sh) * 2. + skyAt(r, 1.5 + min(l * .004, 3.)) * f * mix(.25, 1., uAmp > .5 ? 1. : sat(dot(airAt(vP + vec3(0, 3, 0)), vec3(1.2)))); float rg = .10 + min(l * .0004, .22); c += uSunC * ggx(n, v, uSun, rg, .02) * sat(dot(n, uSun)) * sh; outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`});return{group:new Ht(t,n),river:n}}function Ql(i,t){let e=new Dr(1,48),n=i.clone();n.uniforms={...i.uniforms,uY:{value:-.16},uAmp:{value:.22}};let s=e.attributes.position,r=Math.cos(t[4]),c=Math.sin(t[4]);for(let a=0;a<s.count;a++){let l=s.getX(a)*t[2]*1.05,h=s.getY(a)*t[3]*1.06;s.setXYZ(a,t[0]+l*r-h*c,0,t[1]+l*c+h*r)}return e.computeBoundingSphere(),new Ht(e,n)}function z0(i=16){let t=[],e=[],n=[],s=a=>{let l=(a+.5)/i*6.28319,h=Math.cos(l),f=Math.sin(l),m=.5*(Math.abs(h)**5+Math.abs(f)**5)**-.2;return[h*m,f*m,h,f]};for(let a=0;a<=i;a++){let[l,h,f,m]=s(a),p=Math.hypot(Math.sign(f)*Math.abs(f)**3,Math.sign(m)*Math.abs(m)**3);for(let d of[0,1])t.push(l,d,h),e.push(Math.sign(f)*Math.abs(f)**3/p,0,Math.sign(m)*Math.abs(m)**3/p);if(a<i){let d=a*2;n.push(d,d+1,d+2,d+2,d+1,d+3)}}let r=t.length/3;for(let a=0;a<i;a++){let[l,h]=s(a);t.push(l,1,h),e.push(0,1,0),a>1&&n.push(r,r+a,r+a-1)}let c=new se;return c.setAttribute("position",new qt(t,3)),c.setAttribute("normal",new qt(e,3)),c.setIndex(n),c}function th(i,t,e){let n=[],s=(p,d,o,b,v,u=-1)=>n.push([p,u,d,o,v,b,e()]),r=p=>-148+t(p),c=(p,d,o)=>!(p>-170&&p<330&&d>-470&&d<330)&&p>r(d)+40+o;for(let p=0;p<2600&&n.length<620;p++){let d=e()*6.283,o=330+2600*e()**1.5,b=Math.cos(d)*o+60,v=Math.sin(d)*o-40,u=22+26*e(),I=22+26*e(),P=Math.exp(-o/1500),_=30+150*P*e()**1.2+(e()<.1?120*P:0)+20*e();c(b,v,u)&&(Math.abs(b-(24+t(v)))<70&&v<0||(s(b,v,u,I,_),e()<.7&&s(b,v,u*1.6,I*1.6,9+12*e())))}let a=n.length;for(let p=0;p<760;p++){let d=e(),o=1700-d*4200,b=950+60*Math.sin(o/400),v=r(o)-b-1500*e()**1.7,u=24+30*e(),I=Math.exp(-Math.pow((o+900)/800,2));s(v,o,u,24+24*e(),28+60*e()+(60+190*e()**2)*I)}for(let p=0;p<260;p++){let d=-900+3e3*e(),o=-1750-1500*e()**1.4;d>r(o)-900&&d<r(o)+60||s(d,o,26+30*e(),26+30*e(),36+150*e()**1.6)}let l=new be,h=z0();l.setAttribute("position",h.attributes.position),l.setAttribute("normal",h.attributes.normal),l.setIndex(h.index),l.setAttribute("iA",new Me(new Float32Array(n.flatMap(p=>p.slice(0,4))),4)),l.setAttribute("iB",new Me(new Float32Array(n.flatMap(p=>p.slice(4))),3)),l.instanceCount=n.length;let f=Ti({uniforms:{...i},vertexShader:fe+"in vec3 position, normal; in vec4 iA; in vec3 iB; out vec3 vP, vN; out vec2 vU; flat out vec2 vS; out float vH; void main() { float a = floor(iB.z * 7.) * .22, c = cos(a), s = sin(a); vec3 q = position * vec3(iA.w, iB.x, iB.y); vU = vec2(position.y > .999 && normal.y > .5 ? 0. : (abs(normal.x) > abs(normal.z) ? q.z : q.x), q.y); q.xz *= 1. - .10 * position.y * position.y; q = vec3(q.x * c + q.z * s, q.y, -q.x * s + q.z * c); vN = vec3(normal.x * c + normal.z * s, normal.y, -normal.x * s + normal.z * c); vP = q + iA.xyz; vS = vec2(iB.z, iB.x); vH = q.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec2 vU; flat in vec2 vS; in float vH;
void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float s = vS.x, fh = 4.2, bay = 3.2 + 3. * fract(s * 17.); vec2 id = floor(vec2(vU.x / bay, vH / fh)), f = fract(vec2(vU.x / bay, vH / fh)); vec2 px = fwidth(vec2(vU.x / bay, vH / fh)); float aa = sat(1.4 - px.y * 1.6); vec3 con = mix(vec3(.30, .29, .27), vec3(.50, .48, .44), fract(s * 7.3)) * mix(.85, 1.1, vn(vP.xz * .05 + vH * .03));
  float strip = step(.40, fract(s * 3.7)), win = smoothstep(.30, .30 + px.y, f.y) * smoothstep(.92, .92 - px.y, f.y) * (strip > .5 ? 1. : smoothstep(.12, .12 + px.x, f.x) * smoothstep(.88, .88 - px.x, f.x)); float blank = step(h21(vec2(floor(id.x / 3.), s * 77.)), .22); win *= 1. - blank; float terr = step(h21(vec2(id.y, s * 31.)), .10); if (n.y > .5) win = 0.; win = mix(.45 * (1. - blank), win, aa);
  float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 amb = mix(uFogSky, skyAt(vec3(n.x, .4, n.z), 7.), .5) * mix(.45, .95, sat(vH / 60.)) * (.7 + .3 * n.y); vec3 c = con * (amb + uSunC / PI * nl * sh); vec3 r = reflect(-v, n); vec3 gl = vec3(.02) + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * (.10 + .8 * pow(1. - sat(dot(v, n)), 4.)); c = mix(c, gl, win * .85);
  vec3 grn = vec3(.045, .075, .022) * (amb * 1.1 + uSunC / PI * (.3 + .7 * nl) * sh); float veg = n.y > .5 ? step(.45, vn(vP.xz * .15 + s * 9.)) : max(terr * step(f.y, .45 + .3 * vn(vU * 1.3)), step(vS.y - 2.5, vH + 2. * vn(vU * .8)) * step(.5, fract(s * 5.))); c = mix(c, grn, veg * .9);
  float on = step(h21(id + s * 131.), .30 * uFog.z + .05) * win * (1. - veg); vec3 lc = mix(vec3(1., .62, .32), vec3(1., .84, .66), h21(id.yx + s)); c += lc * on * uFog.z * mix(1.1, 1.9, h21(id * 1.7)); outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`}),m=new Ht(l,f);return m.frustumCulled=!1,m.userData.near=a,m}function eh(i,t,e,n=1){let s=[],r=t.map(w=>{let E=[0];for(let x=1;x<w.p.length;x++)E.push(E[x-1]+Math.hypot(w.p[x][0]-w.p[x-1][0],w.p[x][1]-w.p[x-1][1],w.p[x][2]-w.p[x-1][2]));return{...w,d:E,L:E[E.length-1]}});for(let w of r)for(let E=e()*w.gap;E<w.L;E+=w.gap*(.6+1.1*e()**2)/n)s.push({p:w,s:E,v:w.v,k:e(),air:!!w.air,i:0});let c=[[-2.35,.3,.55],[-2.25,.3,.95],[-1.3,.25,1.22],[-.3,.22,1.36],[.7,.22,1.22],[1.6,.25,.92],[2.2,.32,.74],[2.35,.36,.58]],a=[],l=[],h=[],f=[],m=7;c.forEach(([w,E,x],g)=>{for(let S=0;S<=m;S++){let U=S/m*Math.PI,A=.94*(1-.1*Math.abs(w)/2.35),C=Math.cos(U),z=Math.sign(C)*Math.abs(C)**.35*A,N=E+(x-E)*Math.sin(U)**.55;a.push(z*(N>.85?.8:1),N,w);let H=Math.cos(U),F=Math.sin(U)+.2;l.push(H,F,g>4?.5:g<2?-.6:0),f.push(N>.82&&N<x-.04?1:0)}});let p=m+1;for(let w=0;w<c.length-1;w++)for(let E=0;E<m;E++){let x=w*p+E;h.push(x,x+1,x+p+1,x,x+p+1,x+p)}for(let w of[0,c.length-1])for(let E=1;E<m;E++)h.push(w*p,w*p+E,w*p+E+1);let d=new be;d.setAttribute("position",new qt(a,3)),d.setAttribute("normal",new qt(l,3)),d.setAttribute("aG",new qt(f,1)),d.setIndex(h);let o=new Me(new Float32Array(s.length*4),4),b=new Me(new Float32Array(s.length*4),4);o.setUsage(Je),b.setUsage(Je),d.setAttribute("iA",o),d.setAttribute("iB",b),d.instanceCount=s.length;let v="vec3 f = normalize(iB.xyz), r = normalize(cross(vec3(0, 1, 0), f)), u = cross(f, r);",u=Ti({side:ae,uniforms:{...i},vertexShader:fe+`#define VERT
${Jt} in vec3 position, normal; in float aG; in vec4 iA, iB; out vec3 vP, vN, vAir; out float vG, vK; out vec3 vL; void main() { ${v} float k = iB.w > 1.5 ? 1.35 : 1.; vL = position; vP = iA.xyz + (r * position.x + u * position.y + f * position.z) * k; vN = r * normal.x + u * normal.y + f * normal.z; vG = aG; vK = iA.w; vAir = airAt(vP + vec3(0, 1.5, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`${Jt}${he} in vec3 vP, vN, vAir, vL; in float vG, vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (dot(n, v) < 0.) n = -n; vec3 c = vK < .34 ? vec3(.62, .61, .58) : vK < .60 ? vec3(.055, .06, .065) : vK < .8 ? vec3(.25, .26, .27) : vK < .9 ? vec3(.34, .10, .05) : vec3(.10, .16, .21); float g = smoothstep(.45, .55, vG); c = mix(c, vec3(.012), g); float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 r = reflect(-v, n); float f = .05 + .95 * pow(1. - sat(dot(n, v)), 5.); vec3 col = c * (vAir + uSunC / PI * nl * sh) + skyAt(vec3(r.x, abs(r.y), r.z), 2.5) * (f + .05) * sat(dot(vAir, vec3(1.5))) + uSunC * ggx(n, v, uSun, .22, .05) * nl * sh; float hd = smoothstep(2.12, 2.2, vL.z) * smoothstep(.40, .50, vL.y) * smoothstep(.72, .66, vL.y), tl = smoothstep(-2.2, -2.28, vL.z) * smoothstep(.66, .72, vL.y); col += vec3(1., .92, .78) * hd * mix(1., 9., uFog.z) + vec3(1., .06, .02) * tl * mix(.7, 5., uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}),I=new Ht(d,u);I.frustumCulled=!1;let P=new be;P.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),P.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),P.setAttribute("iA",o),P.setAttribute("iB",b),P.instanceCount=s.length;let _=Ti({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...i},vertexShader:fe+`#define VERT
${Jt} in vec3 position; in vec4 iA, iB; out vec2 vQ; out vec3 vC; void main() { ${v} vec3 v = normalize(uEye - iA.xyz); float a = dot(v, f), k = position.z < .5 ? sat(a * 1.2) : sat(-a * 1.2); vec3 c = iA.xyz + u * .62 + f * (position.z < .5 ? 2.4 : -2.4); float d = distance(c, uEye), s = (position.z < .5 ? .9 : .55) + d * .0052; vec3 rt = normalize(cross(vec3(0, 1, 0), v)), up = cross(v, rt); vec3 p = c + (rt * position.x * 1.5 + up * position.y) * s; vQ = position.xy; vC = (position.z < .5 ? vec3(1., .85, .62) * 1.5 : vec3(1., .10, .04) * 1.1) * k * uFog.z * exp(-uFog.x * d * .6) * (iB.w > 1.5 ? .7 : 1.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${Jt}${he} in vec2 vQ; in vec3 vC; void main() { float r = length(vQ); float k = max(0., 1. - r); outC = vec4(vC * (k * k * k * .9 + .8 * smoothstep(.22, .05, r)), 0.); }`}),D=new Ht(P,_);D.frustumCulled=!1,D.renderOrder=60;let T=new ve;return T.add(I,D),{group:T,mesh:I,n:s.length,step(w){let E=o.array,x=b.array;s.forEach((g,S)=>{let U=g.p,A=U.d;for(g.s+=g.v*w,g.s>=U.L&&(g.s-=U.L,g.i=0);g.i<A.length-2&&A[g.i+1]<g.s;)g.i++;let C=g.i,z=(g.s-A[C])/Math.max(.001,A[C+1]-A[C]),N=U.p[C],H=U.p[C+1],F=S*4;E[F]=N[0]+(H[0]-N[0])*z,E[F+1]=N[1]+(H[1]-N[1])*z+(g.air?Math.sin(g.k*40+g.s*.01)*1.2:0),E[F+2]=N[2]+(H[2]-N[2])*z,E[F+3]=g.k,x[F]=H[0]-N[0],x[F+1]=H[1]-N[1],x[F+2]=H[2]-N[2],x[F+3]=g.air?2:1}),o.needsUpdate=b.needsUpdate=!0}}}function Wr(i,t,e,n=1,s=null){let r=new ve,c=5200,a=[96,1500,-440],l=[],h=(T,w)=>{let E=new fs(T.map(U=>new G(...U)),!1,"centripetal"),x=E.getLength(),g=160,S=E.getSpacedPoints(g);return{a:w?S:S.reverse(),L:x,n:g}};t.forEach(({p:T,n:w},E)=>{let x=[T[0]+w[0]*60,T[1]+6,T[2]+w[2]*60],g=E!==2&&E!==4,S=E-2;l.push(h([[T[0]-w[0]*16,T[1]-2,T[2]-w[2]*16],[T[0]+w[0]*24,T[1],T[2]+w[2]*24],x,[64+S*9,Math.max(T[1]+40,190)+S*12,-196+S*8],[a[0]+S*13,Math.max(T[1]+130,330)+S*10,-320],[a[0]+S*13,760,a[2]],[a[0]+S*11,a[1],a[2]],[a[0]+S*9,c,a[2]]],g))});let f=[];if(l.forEach((T,w)=>{let E=Math.round((w===2||w===4?52:64)*n);for(let x=0;x<E;x++)f.push({w:T,s:(x+.2+.6*e())/E,k:.75+.7*e()*e(),roll:e()*6.28,tone:e()})}),s)for(let[T,w,E]of s)for(let x=0;x<w;x++)f.push({w:T,s:(x+.3*e())/w,k:E,roll:e()*6.28,tone:e()});let m=[],p=[],d=[],o=[],b=(T,w,E,x=0,g=0,S=0)=>{let U=m.length/3;for(let[A,C,z,N]of T)for(let H=0;H<w;H++){let F=(H+.5)/w*6.28319,nt=Math.cos(F),B=Math.sin(F),j=(Math.abs(nt)**N+Math.abs(B)**N)**(-1/N);m.push(x+nt*j*C,g+B*j*z,S+A);let ot=Math.hypot(nt/C,B/z);p.push(nt/C/ot,B/z/ot,0),d.push(E)}for(let A=0;A<T.length-1;A++)for(let C=0;C<w;C++){let z=U+A*w+C,N=U+A*w+(C+1)%w;o.push(z,N,z+w,N,N+w,z+w)}};b([[-15,.5,.35,2],[-13.6,1.9,1,2.2],[-9,3.4,1.9,2.5],[0,4,2.3,2.6],[8,3.5,2,2.5],[13,2,1.1,2.2],[15.4,.4,.3,2]],14,0,0,1.4),b([[-9.5,.8,.5,2.4],[-8.4,2.4,1.6,3],[8.4,2.4,1.6,3],[9.5,.8,.5,2.4]],12,1,0,-1.2);for(let T of[-5.2,5.2])b([[-9.5,.3,.2,2],[-8,1.1,.75,2],[7,1.1,.75,2],[9.5,.3,.2,2]],8,2,T,.6,0);let v=new be;v.setAttribute("aP",new qt(m,3)),v.setAttribute("aN",new qt(p,3)),v.setAttribute("aK",new qt(d,1)),v.setIndex(o);let u=new Me(new Float32Array(f.length*4),4),I=new Me(new Float32Array(f.length*4),4);u.setUsage(Je),I.setUsage(Je),v.setAttribute("iA",u),v.setAttribute("iD",I);let P=new Ht(v,Ti({side:ae,uniforms:i,vertexShader:fe+"in vec3 aP, aN; in float aK; in vec4 iA, iD; out vec3 vP, vN, vR; flat out vec2 vK; void main() { vec3 f = normalize(vec3(iD.x, 0., iD.z) + vec3(1e-4, 0., 0.)), r = vec3(f.z, 0., -f.x); vec3 p = (r * aP.x + vec3(0, 1, 0) * aP.y + f * aP.z) * iA.w; vP = iA.xyz + p; vN = r * aN.x + vec3(0, 1, 0) * aN.y + f * aN.z; vR = aP; vK = vec2(aK, iD.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN, vR; flat in vec2 vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (!gl_FrontFacing) n = -n; vec3 c = vK.x < .5 ? vec3(.62, .61, .59) : vK.x < 1.5 ? mix(vec3(.30, .32, .34), vec3(.44, .30, .18), step(.7, vK.y)) : vec3(.10); if (vK.x < .5 && vR.z > 8.6 && vR.y > 1.7) c = vec3(.02); c *= 1. - .35 * step(abs(fract(vR.z * .30) - .5), .03); vec3 col = c * (mix(uFogSky * .5, uFogSky * 1.35, n.y * .5 + .5) + uSunC / PI * sat(dot(n, uSun)) * shade(vP, n)); col += skyAt(reflect(-v, n), 5.) * .05; if (vK.x > 1.5 && n.y < -.2) col += vec3(.55, .75, 1.) * 1.6; if (vK.x < .5 && abs(vR.y - 1.5) < .16 && abs(vR.z) < 8.) col += vec3(1., .74, .46) * (.5 + 1.6 * uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));P.frustumCulled=!1;let _=new be;_.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),_.setIndex([0,1,2,0,2,3]),_.setAttribute("iA",u),_.setAttribute("iD",I);let D=new Ht(_,Ti({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...i,uAsp:{value:new Kt(1,1)}},vertexShader:fe+"in vec3 position; in vec4 iA, iD; uniform vec2 uAsp; uniform vec4 uFog; uniform vec3 uEye; uniform float uTime; out vec2 vU; out vec3 vC; void main() { vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz + vec3(0., -1.5, 0.), 1.); float l = distance(iA.xyz, uEye), r = max(.0026 * c.w, 3.6 * iA.w * (l < 1500. ? .5 : .8)); vU = position.xy; float b = step(.86, fract(uTime * .8 + iD.w * 9.)); vC = (iD.y < 0. ? vec3(.75, .87, 1.) : vec3(1., .62, .30)) * mix(.5, 1.7, uFog.z) * (.55 + 2.2 * b) * smoothstep(9000., 1200., l) * smoothstep(60., 320., l); gl_Position = c + vec4(position.xy * r * uAsp, -.002 * c.w, 0.); }",fragmentShader:"precision highp float; in vec2 vU; in vec3 vC; layout(location = 0) out vec4 o; void main() { float d = dot(vU, vU); o = vec4(vC * (exp(-d * 9.) * 1.6 + exp(-d * 60.) * 5.) * smoothstep(1., .6, d), 1.); }"}));return D.frustumCulled=!1,D.renderOrder=60,r.add(P,D),v.instanceCount=_.instanceCount=f.length,{group:r,lamps:D,list:f,tris:o.length/3,step(T,w){f.forEach((g,S)=>{let U=(g.s+T*17/g.w.L)%1*g.w.n,A=Math.min(g.w.n-1,Math.floor(U)),C=U-A,z=g.w.a[A],N=g.w.a[A+1];u.array.set([z.x+(N.x-z.x)*C,z.y+(N.y-z.y)*C,z.z+(N.z-z.z)*C,g.k],S*4);let H=N.x-z.x,F=N.y-z.y,nt=N.z-z.z;I.array.set([H,F,nt,g.tone],S*4)}),u.needsUpdate=I.needsUpdate=!0;let x=w.projectionMatrix.elements;D.material.uniforms.uAsp.value.set(x[0],x[5])}}}var O0="in vec3 position; out vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",B0="precision highp float; in vec2 vU; layout(location = 0) out vec4 o; ";function nh(i,{samples:t=4,light:e=!1}={}){let n=i.getContext(),s=e&&!!n.getExtension("EXT_color_buffer_float"),r=new se;r.setAttribute("position",new $t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new as,a=new ls,l=new Ht(r,null);l.frustumCulled=!1,a.add(l);let h=(x,g,S=0)=>{let U=new Oe(Math.max(1,x|0),Math.max(1,g|0),{type:mn,format:s?Br:we,samples:S,depthBuffer:S>0||S===-1,minFilter:xe,magFilter:xe,generateMipmaps:!1});return s&&(U.texture.internalFormat="R11F_G11F_B10F"),U},f=(x,g)=>new _e({glslVersion:ye,vertexShader:O0,fragmentShader:B0+x,uniforms:g,depthTest:!1,depthWrite:!1}),m=()=>({value:null}),p=()=>({value:new Kt}),d=f("uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 d) { vec3 c = texture(t, vU + d * px).rgb; return first > .5 ? c / (1. + .12 * max(c.r, max(c.g, c.b))) : c; } void main() { vec3 c = g(vec2(0.)) * .25 + (g(vec2(1, 1)) + g(vec2(-1, 1)) + g(vec2(1, -1)) + g(vec2(-1, -1))) * .125 + (g(vec2(2, 0)) + g(vec2(-2, 0)) + g(vec2(0, 2)) + g(vec2(0, -2))) * .0625; if (first > .5) { c = max(c - .75, 0.) * .85 + c * .06; } o = vec4(c, 1.); }",{t:m(),px:p(),first:{value:0}}),o=f("uniform sampler2D t, b; uniform vec2 px; uniform float k; void main() { vec3 c = texture(t, vU).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.); c += texture(t, vU + d * px).rgb * 2. + texture(t, vU + vec2(d.x, 0.) * px * (float(i >> 1))).rgb + texture(t, vU + vec2(0., d.y) * px * float(i & 1)).rgb; } o = vec4(texture(b, vU).rgb + c / 16. * k, 1.); }",{t:m(),b:m(),px:p(),k:{value:1}}),b=f("uniform sampler2D t; uniform vec3 s; uniform float asp; void main() { vec2 d = s.xy - vU; float l = length(d * vec2(asp, 1.)); vec2 st = d / 26. * min(1., .95 / max(l, 1e-3)) ; float j = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < 26; i++) { vec3 a = texture(t, vU + st * (float(i) + j)).rgb; vec2 q = (vU + st * (float(i) + j) - s.xy) * vec2(asp, 1.); c += max(a - 1.1, 0.) * w * smoothstep(.75, .0, length(q)); w *= .955; } o = vec4(c / 26. * s.z * smoothstep(1.3, .1, l), 1.); }",{t:m(),s:{value:new G},asp:{value:1}}),v=f(`uniform sampler2D t, b, r; uniform vec2 px; uniform float ex, kb, kr, sat, time, asp, soft; uniform vec3 tint, lift, gain;
vec3 film(vec3 x) { x = max(x, 0.) * mat3(.842, .0784, .0792, .0423, .878, .0792, .0424, .0784, .879) ; x = clamp((log2(max(x, 1e-6)) + 10.) / 14.4, 0., 1.); vec3 x2 = x * x, x4 = x2 * x2; x = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + .4298 * x2 + .1191 * x - .00232; return x; }
void main() { vec3 c = texture(t, vU).rgb; vec3 m = (texture(t, vU + vec2(px.x, 0)).rgb + texture(t, vU - vec2(px.x, 0)).rgb + texture(t, vU + vec2(0, px.y)).rgb + texture(t, vU - vec2(0, px.y)).rgb) * .25; c = max(c + clamp(c - m, -.12, .12) * soft, 0.); vec3 g = texture(b, vU).rgb; c = mix(c, g, 0.) + g * kb + texture(r, vU).rgb * kr; c *= ex * tint; vec2 q = (vU - .5) * vec2(min(asp, 1.6), 1.); c *= 1. - .34 * smoothstep(.25, 1.15, dot(q, q) * 1.6);
  c = film(c); c = c * mat3(1.1969, -.0980, -.0990, -.0529, 1.1519, -.0990, -.0530, -.0980, 1.1511); c = clamp(c, 0., 1.); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat); c = mix(c, c * c * (3. - 2. * c), .75); c = c * gain + lift * (1. - c); float n = fract(sin(dot(gl_FragCoord.xy + time * 61., vec2(12.9898, 78.233))) * 43758.5453); c += (n - .5) * .018; o = vec4(c, 1.); }`,{t:m(),b:m(),r:m(),px:p(),ex:{value:1},kb:{value:.1},kr:{value:.5},sat:{value:1},time:{value:0},asp:{value:1},soft:{value:.35},tint:{value:new G(1,1,1)},lift:{value:new G},gain:{value:new G(1,1,1)}}),u=null,I=[],P=[],_=null,D=0,T=0,w=new oe,E=(x,g)=>{l.material=x,i.setRenderTarget(g),i.render(a,c)};return{get target(){return u},samples:t,size(x,g){if(x===D&&g===T)return;D=x,T=g,[u,_,...I,...P].forEach(A=>A&&A.dispose()),u=h(x,g,t||-1),I=[],P=[];let S=x/2,U=g/2;for(let A=0;A<6&&Math.min(S,U)>6;A++)I.push(h(S,U)),A&&P.push(null),S/=2,U/=2;P=I.slice(0,-1).map(A=>h(A.width,A.height)),_=h(x/4,g/4)},memory(){let x=s?4:8;return D*T*(x+(t?t*(x+4):4))+D*T*x*.72},draw(x,g,S,U,A=null,C=1){let z=u.texture;I.forEach((nt,B)=>{d.uniforms.t.value=z,d.uniforms.px.value.set(1/z.image.width,1/z.image.height),d.uniforms.first.value=B?0:1,E(d,nt),z=nt.texture});let N=I[I.length-1].texture;for(let nt=P.length-1;nt>=0;nt--)o.uniforms.t.value=N,o.uniforms.b.value=I[nt].texture,o.uniforms.px.value.set(1/N.image.width,1/N.image.height),o.uniforms.k.value=.95,E(o,P[nt]),N=P[nt].texture;w.set(g.x,g.y,g.z,0).applyMatrix4(S.matrixWorldInverse);let H=-w.z;w.applyMatrix4(S.projectionMatrix),b.uniforms.s.value.set(w.x/w.w*.5+.5,w.y/w.w*.5+.5,Math.max(0,Math.min(1,H*3))),H<=.02&&b.uniforms.s.value.set(.5,.5,0),b.uniforms.t.value=I[0].texture,b.uniforms.asp.value=D/T,E(b,_);let F=v.uniforms;F.t.value=u.texture,F.b.value=P.length?P[0].texture:I[0].texture,F.r.value=_.texture,F.px.value.set(1/D,1/T),F.ex.value=x.exposure*C,F.kb.value=x.bloom,F.kr.value=x.rays,F.sat.value=x.sat,F.time.value=U%10,F.asp.value=D/T,F.tint.value.set(...x.tint),F.lift.value.set(...x.lift||[0,0,0]),F.gain.value.set(...x.gain||[1,1,1]),E(v,A),i.setRenderTarget(null)}}}function ih({solids:i,H:t,w:e,h:n,x0:s,z0:r,road:c=-6,river:a=-4.6}){let h=new Map,f=i.map(_=>{let D=_.r.length/2,T=1e9,w=-1e9,E=1e9,x=-1e9;for(let g=0;g<D;g++)T=Math.min(T,_.r[g*2]),w=Math.max(w,_.r[g*2]),E=Math.min(E,_.r[g*2+1]),x=Math.max(x,_.r[g*2+1]);return{r:_.r,h:_.h,y0:_.y0,y1:_.y1,pl:_.pl,x0:T,x1:w,z0:E,z1:x}});for(let _ of f)for(let D=Math.floor((_.x0-1)/8);D<=Math.floor((_.x1+1)/8);D++)for(let T=Math.floor((_.z0-1)/8);T<=Math.floor((_.z1+1)/8);T++){let w=D*65536+T,E=h.get(w);E||h.set(w,E=[]),E.push(_)}let m=[],p=(_,D)=>h.get(Math.floor(_/8)*65536+Math.floor(D/8))||m,d=(_,D,T)=>{let w=!1;for(let E=0,x=_.length/2,g=x-1;E<x;g=E++){let S=_[E*2],U=_[E*2+1],A=_[g*2],C=_[g*2+1];U>T!=C>T&&D<(A-S)*(T-U)/(C-U)+S&&(w=!w)}return w},o=(_,D,T)=>D>=_.x0&&D<=_.x1&&T>=_.z0&&T<=_.z1&&d(_.r,D,T)&&!(_.h&&d(_.h,D,T)),b=(_,D,T)=>_.pl?Math.min(_.y1,_.pl[0]*D+_.pl[1]*T+_.pl[2]):_.y1,v=[0,0,0],u=(_,D,T,w)=>{let E=w;for(let x=0,g=_.length/2;x<g;x++){let S=(x+1)%g,U=_[x*2],A=_[x*2+1],C=_[S*2]-U,z=_[S*2+1]-A,N=Math.min(1,Math.max(0,((D-U)*C+(T-A)*z)/(C*C+z*z||1))),H=U+C*N,F=A+z*N,nt=Math.hypot(D-H,T-F);nt<E&&(E=nt,v[1]=H,v[2]=F)}return v[0]=E,E},I=(_,D)=>{let T=_-s,w=D-r;if(T<0||w<0||T>=e-1||w>=n-1)return _>0&&_<48?c:_<-140?a:0;let E=Math.floor(T),x=Math.floor(w),g=T-E,S=w-x,U=x*e+E;return(t[U]*(1-g)+t[U+1]*g)*(1-S)+(t[U+e]*(1-g)+t[U+e+1]*g)*S},P=(_,D)=>_>-1&&_<49?c:I(_,D);return{base:P,wet:(_,D)=>P(_,D)<=a+.6&&_<-100,inside:o,near:p,solids:f,floor(_,D,T){let w=P(_,D);w>T&&(w=Math.min(w,T));for(let E of p(_,D)){if(E.y0>T)continue;let x=b(E,_,D);x>w&&x<=T&&o(E,_,D)&&(w=x)}return w},roof(_,D,T){let w=1/0;for(let E of p(_,D))E.y0>T&&E.y0<w&&o(E,_,D)&&(w=E.y0);return w},push(_,D,T,w){let E=0,x=0,g=!1;for(let U=0;U<5;U++){let A=!1;for(let C of p(_,D)){if(_<C.x0-w.r||_>C.x1+w.r||D<C.z0-w.r||D>C.z1+w.r||T+w.tall<C.y0||T>b(C,_,D)-w.step)continue;let z=o(C,_,D),N=u(C.r,_,D,1e9);if(C.h&&(N=u(C.h,_,D,N)),!z&&N>=w.r)continue;let H=v[1],F=v[2],nt=z?H-_:_-H,B=z?F-D:D-F,j=Math.hypot(nt,B);j<1e-6?(nt=1,B=0):(nt/=j,B/=j),_=H+nt*(w.r+.001),D=F+B*(w.r+.001),E+=nt,x+=B,g=A=!0}if(!A)break;if(U===4){let C=Math.hypot(E,x)||1;return{x:_,z:D,nx:E/C,nz:x/C,stuck:!0}}}if(!g)return null;let S=Math.hypot(E,x)||1;return{x:_,z:D,nx:E/S,nz:x/S,stuck:!1}}}}var ac=(i,t)=>t<-5||i>48&&t<1.2,qr={x0:-172,x1:126,z0:-410,z1:121},oc=.9;function sh(i,t,e=.55){return{height:(n,s)=>i.floor(n,s,t()+e),wet:(n,s)=>i.wet(n,s)&&t()<-3,roof:()=>-1/0,push(n,s,r,c){let a=Math.min(qr.x1,Math.max(qr.x0,n)),l=Math.min(qr.z1,Math.max(qr.z0,s)),h=i.push(a,l,r,c.tall>1?{...c,tall:oc}:c);return h||(a!==n||l!==s?{x:a,z:l,nx:Math.sign(a-n),nz:Math.sign(l-s),stuck:!1}:null)}}}var ks=.138,qe=4,ys={};for(let[i,t]of[["L",1],["R",-1]])for(let e=0;e<qe;e++)ys[`tail${i}${e}`]=[t*(.034+.0025*e),1-ks*e,-.137];var lc=Object.keys(ys),cc={drag:7,g:9.81,side:.35};function rh(i,t,e){let n=()=>new G,s=new G(0,.98,0),r=new G(0,-1,0),c=n(),a=n(),l=n(),h=n(),f=new jt,m=new jt,p=new jt,d=new kt,o=["L","R"].map(u=>({n:u,root:new G(...ys[`tail${u}0`]).sub(s),p:Array.from({length:qe+1},n),o:Array.from({length:qe+1},n)})),b=!1,v=0;for(let u of lc)i[u]=new hs,i[u].name=u,i.hips.add(i[u]),i[u].position.set(...ys[u]).sub(s);return{step(u,I,P=null){if(!(I>0))return;v+=I,d.compose(u.position,u.quaternion,c.set(1,1,1)),m.copy(u.quaternion).multiply(t.hips);let _=[];for(let D of["L","R"])for(let[T,w,E]of[["legU_"+D,"legF_"+D,.082],["legF_"+D,"foot_"+D,.068]])_.push([e[T].clone().applyMatrix4(d),e[w].clone().applyMatrix4(d),E]);for(let D of o){if(h.copy(D.root).applyQuaternion(t.hips).add(e.hips).applyMatrix4(d),!b||h.distanceTo(D.p[0])>3)for(let g=0;g<=qe;g++)D.p[g].copy(h).addScaledVector(r,ks*g),D.o[g].copy(D.p[g]);let T=3,w=I/T,E=a.copy(D.p[0]).clone();for(let g=1;g<=T;g++){D.p[0].lerpVectors(E,h,g/T);let S=Math.exp(-cc.drag*w);for(let U=1;U<=qe;U++){let A=D.p[U],C=D.o[U];c.copy(A).sub(C).multiplyScalar(S);let z=c.length()/w;C.copy(A),A.add(c),A.y-=cc.g*w*w;let N=Math.min(z,22)*cc.side*U*w*w;A.x+=Math.sin(v*31+U*1.1+D.root.x*30)*N*6,A.y+=Math.sin(v*23+U*1.7+D.root.x*50)*N*9}for(let U=0;U<5;U++){for(let A=1;A<=qe;A++){c.copy(D.p[A]).sub(D.p[A-1]);let C=c.length()||1e-6,z=(C-ks)/C;A===1?D.p[A].addScaledVector(c,-z):(D.p[A].addScaledVector(c,-z*.5),D.p[A-1].addScaledVector(c,z*.5))}for(let A=2;A<=qe;A++)c.copy(D.p[A-1]).multiplyScalar(2).sub(D.p[A-2]).sub(D.p[A]),D.p[A].addScaledVector(c,.055),D.p[A-1].addScaledVector(c,-.0275);for(let A=1;A<=qe;A++){let C=D.p[A];l.set(0,0,-1).applyQuaternion(m),c.copy(C).sub(h);let z=c.dot(l);z<-.01&&C.addScaledVector(l,-.01-z);for(let[N,H,F]of _){c.copy(H).sub(N);let nt=Math.min(1,Math.max(0,a.copy(C).sub(N).dot(c)/c.lengthSq()));c.multiplyScalar(nt).add(N),a.copy(C).sub(c);let B=a.length();B<F&&B>1e-5&&C.addScaledVector(a,(F-B)/B)}P!==null&&C.y<P+.02&&(C.y=P+.02)}}D.p[0].lerpVectors(E,h,g/T)}p.copy(m).invert();let x=m;for(let g=0;g<qe;g++){c.copy(D.p[g+1]).sub(D.p[g]).normalize(),a.copy(r).applyQuaternion(x),f.setFromUnitVectors(a,c).multiply(x);let S=i[`tail${D.n}${g}`];S.quaternion.copy(p).multiply(f),S.position.copy(D.p[g]).sub(l.copy(e.hips).applyMatrix4(d)).applyQuaternion(p),x=D.q||=new jt,x.copy(f)}}b=!0},get stream(){let u=o[0];return Math.hypot(u.p[qe].x-u.p[0].x,u.p[qe].z-u.p[0].z)/(ks*qe)},get rise(){let u=o[0];return(u.p[qe].y-u.p[0].y)/(ks*qe)},reset(){b=!1}}}var Pe=(i=0,t=0,e=0)=>new G(i,t,e),Ri=(i,t,e)=>Math.min(e,Math.max(t,i)),Dt=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>(e=Ri((e-i)/(t-i),0,1),e*e*(3-2*e)),gn={hips:[null,[0,.98,0]],spine:["hips",[0,1.09,-.005]],chest:["spine",[0,1.235,-.015]],head:["chest",[0,1.525,-.006]],armU_L:["chest",[.143,1.426,-.018]],armF_L:["armU_L",[.297,1.19,-.033]],hand_L:["armF_L",[.424,.976,-.002]],armU_R:["chest",[-.143,1.426,-.018]],armF_R:["armU_R",[-.297,1.19,-.033]],hand_R:["armF_R",[-.424,.976,-.002]],legU_L:["hips",[.092,.925,0]],legF_L:["legU_L",[.108,.5,.012]],foot_L:["legF_L",[.112,.088,-.02]],legU_R:["hips",[-.092,.925,0]],legF_R:["legU_R",[-.108,.5,.012]],foot_R:["legF_R",[-.112,.088,-.02]]},vn=Object.keys(gn),an=.088,hc=.15,uc=["hx","hy","hz","hp","hw","hr","sp","sw","sr","cp","cw","cr","np","nw"];for(let i of["L","R"])for(let t of["fx","fy","fz","fp","fw","ko","ax","ay","az","ex","ey","ez","wp"])uc.push(t+i);var Sn=Object.fromEntries(uc.map((i,t)=>[i,t])),Hs=uc.length,on=8,fc=20;function Yr(i){let t=De(1.8,4.2,i),e=De(4,on,i),n=De(on,fc,i),s=Dt(Dt(Dt(1.05,.66,t),.5,e),.36,n),r=Math.min(Dt(Dt(.6,.36,t),.26,e),1.2/(Math.max(i,.1)*s)),c=Math.min(1,Math.max(.55,i/1.1));return{run:t,hi:e,far:n,T:s,st:r,rate:c,a:i*s*r*.5/c}}var Ai=[[0,-1,0,0,.95],[.18,-1,-.12,.34,1.55],[.36,-.42,-.1,.52,1.35],[.55,.15,.04,.46,.55],[.74,.62,.14,.34,.12],[.9,1,.06,.13,-.1],[1,1,0,0,0]],k0=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function Xr(i,t){let e=0;for(;e<Ai.length-2&&i>Ai[e+1][0];)e++;let n=s=>Ai[Ri(s,0,Ai.length-1)][t];return k0(n(e-1),n(e),n(e+1),n(e+2),(i-Ai[e][0])/(Ai[e+1][0]-Ai[e][0]))}function $r(){let i=new ve,t={},e={};for(let Z of vn)t[Z]=new hs,t[Z].name=Z,e[Z]=Pe(...gn[Z][1]);for(let Z of vn){let R=gn[Z][0];R?(t[R].add(t[Z]),t[Z].position.copy(e[Z]).sub(e[R])):(i.add(t[Z]),t[Z].position.copy(e[Z]))}let n={},s={};for(let Z of vn)n[Z]=new jt,s[Z]=e[Z].clone();let r=new jt,c=new jt,a=Pe(),l=Pe(),h=Pe(),f=new kt,m=new Ue,p=(Z,R)=>e[R].clone().sub(e[Z]),d=(Z,R,lt)=>{let Y=a.copy(Z).normalize(),W=l.crossVectors(Y,R).normalize(),dt=h.crossVectors(W,Y);return f.makeBasis(W,Y,dt),lt.setFromRotationMatrix(f)},o={},b=Pe(0,0,1),v=Pe(0,0,-1);for(let[Z,R,lt]of[["legU_L","legF_L",b],["legF_L","foot_L",b],["legU_R","legF_R",b],["legF_R","foot_R",b],["armU_L","armF_L",v],["armF_L","hand_L",v],["armU_R","armF_R",v],["armF_R","hand_R",v]])o[Z]=d(p(Z,R),lt,new jt).clone().invert();let u=Z=>{let R=gn[Z][0];return s[Z].copy(e[Z]).sub(e[R]).applyQuaternion(n[R]).add(s[R])},I=(Z,R,lt)=>{d(R,lt,n[Z]).multiply(o[Z])},P=Pe(),_=Pe(),D=Pe(),T=Pe(),w=Pe(),E=Pe();function x(Z,R,lt,Y,W){P.copy(u(Z));let dt=e[R].distanceTo(e[Z]),At=e[lt].distanceTo(e[R]);_.copy(Y).sub(P);let ut=_.length(),M=(dt+At)*.9975;ut>M&&(_.multiplyScalar(M/ut),ut=M),ut=Math.max(ut,.16),D.copy(_).normalize(),T.copy(W).addScaledVector(D,-W.dot(D)),T.lengthSq()<1e-6&&T.set(0,0,1),T.normalize();let y=Ri((dt*dt+ut*ut-At*At)/(2*dt*ut),-1,1),O=Math.sqrt(1-y*y);w.copy(D).multiplyScalar(dt*y).addScaledVector(T,dt*O),I(Z,w,T),u(R),E.copy(D).multiplyScalar(ut).sub(w),I(R,E,T),u(lt)}let g={ph:0,step:0,hipY:0,t:0,v:0,mode:"stand",off:new Float32Array(Hs),offT:1,offD:.14,lean:[0,0],plant:{L:null,R:null},was:{L:!1,R:!1},jet:[0,0],feet:{L:Pe(),R:Pe()},side:1,look:[0,0],cl:0,tread:!1,first:"L"},S=new Float32Array(Hs),U=new Float32Array(Hs),A=null,C=Z=>{for(let R in Z)S[Sn[R]]=Z[R]},z=Z=>{Z("L",1),Z("R",-1)};function N(Z){let R=Math.sin(g.t*1.7),lt=Math.sin(g.t*.55);C({hx:-.02+.006*lt,hy:.969+.002*R,hz:.004,hp:-.02,hw:.07,hr:-.045+.008*lt,sp:.01,sw:-.02,sr:.035,cp:.02+.012*R,cw:-.05,cr:.03-.006*lt,np:.01,nw:0}),z((Y,W)=>{let dt=W>0;C({["fx"+Y]:dt?.125:-.098,["fy"+Y]:an,["fz"+Y]:dt?.05:-.025,["fp"+Y]:0,["fw"+Y]:dt?.34:-.16,["ko"+Y]:dt?.22:.1,["ax"+Y]:W*(dt?.095:.08),["ay"+Y]:-.512+.003*R,["az"+Y]:dt?.035:.02,["ex"+Y]:W*.35,["ey"+Y]:0,["ez"+Y]:-1,["wp"+Y]:.1})})}function H(Z,R){let lt=Z.v,{run:Y,hi:W,far:dt,T:At,st:ut,a:M,rate:y}=Yr(lt);g.ph=(g.ph+R/At*y)%1;let O=g.ph,it=Math.PI*2,rt=Math.sin(O*it+.35),ct=O*2%1,bt=Dt(.905,.795,Y)-.035*W-.015*dt-.13*(Z.dip||0),xt=Math.cos((ct-ut)*it)*Dt(.016,.03,Y),[St,Ft]=g.lean,wt=Dt(.05,.24,Y)+.24*W+.26*dt+Ft+.16*(Z.dip||0);C({hx:Math.cos(O*it-ut*Math.PI)*Dt(.028,.012,Y),hy:bt-xt,hz:-.02-.06*Y,hp:wt*.62+.06*Y,hw:-rt*Dt(.1,.2,Y),hr:Math.cos(O*it-ut*Math.PI)*-.05-St*.75,sp:wt*.3,sw:rt*Dt(.08,.15,Y),sr:Math.cos(O*it-ut*Math.PI)*.03-St*.12,cp:wt*.32+.04*Y,cw:rt*Dt(.1,.27,Y),cr:-St*.12,np:.04*Y,nw:0}),z(($,gt)=>{let yt=(O+(gt>0?0:.5))%1,vt,Lt,Rt,Gt=gt*Dt(.105,.06,Y);if(yt<ut){let ce=yt/ut;Lt=Dt(M,-M,ce),Rt=ce<.22?-.14*(1-Y)*(1-ce/.22):De(.5,1,ce)*Dt(.55,.95,Y),vt=0,g.was[$]||(g.step=gt,g.was[$]=!0)}else{let ce=(yt-ut)/(1-ut);g.was[$]=!1,Lt=Xr(ce,1)*M+Xr(ce,2)*Dt(.35,1,Y),vt=Math.max(0,Xr(ce,3))*Dt(.3,1,Y)*Dt(1,1.08,W),Rt=Xr(ce,4)*Dt(.55,1,Y),ce>.985&&(Rt=Dt(Rt,-.14*(1-Y),(ce-.985)/.015))}let X=Math.cos(Math.max(0,Rt)),Et=Math.sin(Math.max(0,Rt)),ft=an*X+hc*Et,_t=hc-hc*X+an*Et,Ct=Z.ground?Z.ground(Gt,Lt):0;C({["fx"+$]:Gt+.02*gt*(1-Y),["fy"+$]:vt+ft+Ct*(vt>.1?.5:1),["fz"+$]:Lt+_t-.02-.15*W-.03*Y,["fp"+$]:Rt,["fw"+$]:gt*Dt(.1,.03,Y),["ko"+$]:Dt(.1,.05,Y)});let It=-Math.sin(yt*it+.55)*(1+.18*dt),Vt=Math.max(0,It),ue=Math.max(0,-It);C({["ax"+$]:gt*Dt(.1,.075-.13*Vt+.05*ue,Y),["ay"+$]:Dt(-.485+.05*Vt,-.3+.2*Vt+.03*ue,Y),["az"+$]:Dt(.07+.2*It,.1+.25*Vt-.36*ue,Y),["ex"+$]:gt*Dt(.4,.2,Y),["ey"+$]:Dt(0,-.3,Y)+.22*ue*Y,["ez"+$]:-1,["wp"+$]:.1})})}function F(Z){let R=g.side;C({hx:0,hy:.515,hz:-.1,hp:.86,hw:.1*R,hr:-g.lean[0]*1.1,sp:.2,sw:0,sr:0,cp:.1,cw:-.12*R,cr:0,np:-.02,nw:0}),z((lt,Y)=>{let W=Y===R;C({["fx"+lt]:Y*.115,["fy"+lt]:W?an:an+.115,["fz"+lt]:W?.16:-.46,["fp"+lt]:W?.05:.95,["fw"+lt]:Y*.08,["ko"+lt]:.16,["ax"+lt]:Y*.1,["ay"+lt]:W?-.3:-.36,["az"+lt]:W?-.26:.3,["ex"+lt]:Y*.5,["ey"+lt]:W?.6:-.2,["ez"+lt]:-.8,["wp"+lt]:.1})})}function nt(Z){let R=Z.x,lt=De(0,.12,R),Y=De(.7,1,R),W=De(.04,.3,R)*(1-Y),dt=g.side,At=Dt(Dt(.95,1.17,lt),.62,Y),ut=Dt(Dt(.66,.77,lt),.8,Y),M=-.12,y=.85,O=Math.sin(At-.02)*y,it=Math.cos(At-.02)*y;C({hx:0,hy:ut,hz:M,hp:At,hw:.1*dt*(1-W),hr:-g.lean[0]*.9,sp:0,sw:-.05*dt,sr:0,cp:-.16*(1-Y)+.1*Y,cw:-.05*dt,cr:0,np:-.06,nw:0}),z((rt,ct)=>{let bt=ct===dt,xt=Math.sin(g.t*47+ct)*.005;C({["fx"+rt]:ct*Dt(.085,.06,W),["fy"+rt]:bt?Dt(Dt(.36,.44,W),.16,Y):ut-.05-it+.1*Y,["fz"+rt]:bt?Dt(Dt(.24,-.34,W),.42,Y):M-O,["fp"+rt]:bt?Dt(Dt(.55,1.35,W),-.1,Y):At+.55,["fw"+rt]:0,["ko"+rt]:bt?.1:.03,["ax"+rt]:ct*Dt(.115,.2,Y)+xt,["ay"+rt]:Dt(-.485,-.36,Y),["az"+rt]:Dt(-.175,bt?-.2:.2,Y)+xt,["ex"+rt]:ct*.35,["ey"+rt]:.1,["ez"+rt]:-1,["wp"+rt]:-.12})})}function B(Z){let R=Z.k,lt=g.side,Y=De(.55,.95,R);C({hx:-.05*lt,hy:Dt(.875,.545,R),hz:-.17*R,hp:Dt(.15,.1,R),hw:-.75*lt*R,hr:.1*lt*R,sp:.22*R,sw:.25*lt*R,sr:0,cp:.3*R,cw:.28*lt*R,cr:-.06*lt*R,np:.02,nw:0}),z((W,dt)=>{C(dt===lt?{["fx"+W]:dt*Dt(.095,.16,R),["fz"+W]:.46*R+.13,["fp"+W]:-.2*R,["fw"+W]:-.95*lt*R+.25*lt,["ko"+W]:Dt(.08,.3,R),["fy"+W]:an+.012,["ax"+W]:dt*Dt(.13,.24,R),["ay"+W]:Dt(-.36,-.16,Y),["az"+W]:Dt(.1,.33,Y),["ex"+W]:dt*Dt(.4,1,R),["ey"+W]:-.5,["ez"+W]:-.3,["wp"+W]:.2}:{["fx"+W]:dt*Dt(.095,.17,R),["fz"+W]:-.4*R-.07,["fp"+W]:.42*R,["fy"+W]:an+.045*R,["fw"+W]:-.7*lt*R,["ko"+W]:Dt(.1,.5,R),["ax"+W]:dt*Dt(.13,.3,R),["ay"+W]:-.36,["az"+W]:-.12,["ex"+W]:dt*.7,["ey"+W]:.4,["ez"+W]:-.8,["wp"+W]:-.2})})}function j(Z){let R=Z.k,lt=g.side;C({hx:0,hy:Dt(.88,.6,R),hz:-.13*R,hp:.14+.66*R,hw:0,hr:0,sp:.04+.14*R,sw:0,sr:0,cp:.06+.12*R,cw:0,cr:0,np:0,nw:0}),z((Y,W)=>C({["fx"+Y]:W*.135,["fy"+Y]:an+.02*R,["fz"+Y]:W===lt?.09:-.07,["fp"+Y]:.13*R,["fw"+Y]:W*.12,["ko"+Y]:.22,["ax"+Y]:W*.15,["ay"+Y]:-.46+.1*R,["az"+Y]:.02-.38*R,["ex"+Y]:W*.45,["ey"+Y]:.35*R,["ez"+Y]:-1,["wp"+Y]:0}))}function ot(Z){let R=Z.e||0,lt=De(.4,.09,Z.tg),Y=g.side,W=Ri((Z.vy||0)/9,-1,1),dt=Math.sin(g.t*3.1)*(1-lt)*(1-R),At=(1-De(1,5.5,Math.abs(Z.vy||0)))*De(.25,.7,Z.big||0),ut=Math.max(De(1.5,5,Z.v),.9*At),M=O=>Dt(Dt(Dt(O[1],O[3]??O[1],At),O[0],R),O[2],lt),y=(O,it)=>Dt(M(O),M(it),ut);C({hx:0,hy:y([.99,.95,.955],[.985,.95,.93]),hz:0,hp:y([.02,.17,.2,.3],[.13,.2,.15,.36]),hw:-.17*Y*ut*(1-.4*lt),hr:-g.lean[0]*.5,sp:y([0,.09,.12],[.04,.1,.07]),sw:.08*Y*ut,sr:0,cp:y([-.08,.07,.12,.13],[.02,.09,.1,.16]),cw:.26*Y*ut*(1-.35*lt),cr:0,np:y([-.05,.02,.14],[0,.02,.08]),nw:0}),z((O,it)=>{let rt=it===Y;C({["fx"+O]:it*y([.105,.115,.135],[.075,.08,.075]),["fw"+O]:it*.06,["ko"+O]:y([.1,.2,.24],[.06,.08,.08]),["fy"+O]:an+(rt?y([0,.24,.05,.4],[.5,.36-.05*W,.04,.42]):y([0,.17,.035,.32],[.09,.35-.05*W,.3,.4])),["fz"+O]:rt?y([-.04,.1,.13,.17],[.25,.34+.05*dt,.35,.16]):y([-.08,-.08,-.05,-.04],[-.5,-.42-.05*W-.04*dt,-.33,-.24]),["fp"+O]:rt?y([1,.55,.02],[.35,.15,-.1,.4]):y([1,.7,.12],[1.25,1.4,1.25,1.2]),["ax"+O]:it*(rt?y([.13,.21,.24],[.14,.2,.18,.26]):y([.13,.21,.24],[.02,.09,.1,.2])),["ay"+O]:(rt?y([-.02,-.31,-.38],[-.3,-.27,-.32,-.36]):y([-.04,-.29,-.36],[-.13,-.19,-.28,-.33]))+.015*dt,["az"+O]:(rt?y([.38,.17,.06],[-.27,-.2,-.12,-.24]):y([.38,.21,.13],[.29,.29,.24,.02]))+.04*dt*(rt?1:-1),["ex"+O]:it*y([.6,.7,.8],[.3,.4,.45]),["ey"+O]:rt?y([-1,-.3,0],[.15,.05,0]):y([-1,-.3,0],[-.5,-.4,-.2]),["ez"+O]:-.9,["wp"+O]:0})})}function at(Z){let R=Ri(Z.v/on,0,1),lt=g.side,Y=Math.sin(g.t*2.6);C({hx:0,hy:.95+.012*Y,hz:0,hp:.1+.26*R,hw:.06*lt,hr:-g.lean[0]*.7,sp:.04,sw:0,sr:0,cp:.03,cw:-.06*lt,cr:0,np:0,nw:0}),z((W,dt)=>{let At=dt===lt;C({["fx"+W]:dt*.1,["fy"+W]:an+(At?.14:.2)+.012*Y*dt,["fz"+W]:(At?.06:-.2)-.16*R,["fp"+W]:At?.45:.85,["fw"+W]:dt*.08,["ko"+W]:.14,["ax"+W]:dt*.25,["ay"+W]:-.4,["az"+W]:-.03-.1*R+.015*Y,["ex"+W]:dt*.6,["ey"+W]:0,["ez"+W]:-1,["wp"+W]:-.1})})}function k(Z){let R=Z.k,lt=g.side,Y=De(.45,.8,R);C({hx:0,hy:Dt(.86,.43,R),hz:-.13*R,hp:.25+.42*R,hw:.12*lt*Y,hr:.05*lt*Y,sp:.12+.22*R,sw:0,sr:0,cp:.1+.28*R,cw:.22*lt*Y,cr:-.06*lt*Y,np:.1*R,nw:0}),z((W,dt)=>{let At=dt===lt;C({["fx"+W]:dt*Dt(.14,.19,R),["fy"+W]:an+(At?0:.085*Y),["fz"+W]:At?.18:-.2-.14*Y,["fp"+W]:At?0:.75*Y,["fw"+W]:dt*.22,["ko"+W]:.35});let ut=Y*(At?0:1);C({["ax"+W]:dt*Dt(Dt(.2,.3,Y),.03,ut),["ay"+W]:Dt(-.36,-.5,ut),["az"+W]:Dt(At?.14-.28*Y:.18,.1,ut),["ex"+W]:dt,["ey"+W]:.2,["ez"+W]:-.6,["wp"+W]:ut*.9})})}function Q(){C({hx:0,hy:.98,hz:0,hp:-.22,hw:0,hr:0,sp:.06,sw:0,sr:0,cp:.1,cw:0,cr:0,np:0,nw:0}),z((Z,R)=>C({["fx"+Z]:R*.13,["fy"+Z]:.53,["fz"+Z]:.6,["fp"+Z]:0,["fw"+Z]:R*.1,["ko"+Z]:.12,["ax"+Z]:R*.165,["ay"+Z]:-.3,["az"+Z]:.33,["ex"+Z]:R*.6,["ey"+Z]:-.9,["ez"+Z]:-.3,["wp"+Z]:.1}))}function V(Z){let R=g.side;C({hx:0,hy:.92,hz:0,hp:.35,hw:0,hr:.22*R,sp:.15,sw:0,sr:.05*R,cp:.12,cw:0,cr:0,np:.2,nw:0}),z((lt,Y)=>{let W=Y===R;C({["fx"+lt]:Y*.1,["fy"+lt]:an+(W?.46:.34),["fz"+lt]:W?.16:-.1,["fp"+lt]:W?.3:.7,["fw"+lt]:0,["ko"+lt]:.2,["ax"+lt]:Y*.22,["ay"+lt]:W?-.2:-.46,["az"+lt]:W?.18:.02,["ex"+lt]:Y,["ey"+lt]:0,["ez"+lt]:-.7,["wp"+lt]:0})})}let q={stand:N,gait:H,coil:F,dash:nt,skid:B,crouch:j,air:ot,glide:at,land:k,sit:Q,vault:V},K=Pe(),st=Pe(),ht=Pe(),Mt=new Ue;function J(Z,R){g.t+=R,g.step=0,g.v=Z.v||0;let lt=M=>1-Math.exp(-R*M),Y=Z.lean||[0,0];g.lean[0]+=(Y[0]-g.lean[0])*lt(11),g.lean[1]+=(Y[1]-g.lean[1])*lt(11);let W=Z.look||[0,0];g.look[0]+=(W[0]-g.look[0])*lt(9),g.look[1]+=(W[1]-g.look[1])*lt(9),Z.mode!=="gait"&&(g.was.L=g.was.R=!0);let dt=Z.mode!==g.mode;if(dt&&(Z.mode==="gait"&&g.mode!=="gait"&&(g.ph=g.mode==="air"?g.side>0?0:.5:g.side>0?.92:.42),g.tread=Z.mode==="stand"&&g.mode!=="air"&&g.mode!=="vault",g.mode=Z.mode),q[Z.mode](Z,R),dt&&A){for(let y=0;y<Hs;y++)g.off[y]=U[y]-S[y];g.offT=0,g.offD=Z.blend||.13;let M=y=>Math.hypot(g.off[Sn["fx"+y]],g.off[Sn["fz"+y]]);g.first=M("L")>M("R")?"L":"R"}A=U,g.offT+=R;let At=1-De(0,1,g.offT/g.offD);for(let M=0;M<Hs;M++)U[M]=S[M]+g.off[M]*At;let ut=M=>U[Sn[M]];if(g.tread&&g.offT<g.offD)for(let M of["L","R"]){let y=g.offT/g.offD,O=M===g.first?1-De(0,.58,y):1-De(.42,1,y);for(let it of["fx","fy","fz","fp","fw"])U[Sn[it+M]]=S[Sn[it+M]]+g.off[Sn[it+M]]*O;U[Sn["fy"+M]]+=Math.min(.08,.35*Math.hypot(g.off[Sn["fx"+M]],g.off[Sn["fz"+M]]))*4*O*(1-O)}g.hipY=ut("hy")-.98,s.hips.set(ut("hx"),ut("hy"),ut("hz")),n.hips.setFromEuler(m.set(ut("hp"),ut("hw"),ut("hr"),"YXZ")),u("spine"),n.spine.copy(n.hips).multiply(c.setFromEuler(m.set(ut("sp"),ut("sw"),ut("sr"),"YXZ"))),u("chest"),n.chest.copy(n.spine).multiply(c.setFromEuler(m.set(ut("cp"),ut("cw"),ut("cr"),"YXZ"))),u("head"),Mt.setFromQuaternion(n.chest,"YXZ"),n.head.setFromEuler(m.set(Ri(ut("np")-g.look[1]*.6,Mt.x-1.15,Mt.x+.6),Ri(ut("nw")+g.look[0],Mt.y-1.1,Mt.y+1.1),Mt.z*.25,"YXZ"));for(let[M,y]of[["L",1],["R",-1]]){let O=ht.set(ut("fx"+M),ut("fy"+M),ut("fz"+M));st.set(y*ut("ko"+M),.1,1).applyAxisAngle(a.set(0,1,0),ut("hw")*.6+ut("fw"+M)*.45),ut("hp")>.5&&(st.y+=(ut("hp")-.5)*.4),x("legU_"+M,"legF_"+M,"foot_"+M,O,st),n["foot_"+M].setFromEuler(m.set(ut("fp"+M),ut("fw"+M),0,"YXZ")),g.feet[M].copy(s["foot_"+M]),u("armU_"+M),K.set(ut("ax"+M),ut("ay"+M),ut("az"+M)).applyQuaternion(n.chest).add(s["armU_"+M]),st.set(ut("ex"+M),ut("ey"+M),ut("ez"+M)).applyQuaternion(n.chest),x("armU_"+M,"armF_"+M,"hand_"+M,K,st),n["hand_"+M].copy(n["armF_"+M]).multiply(c.setFromEuler(m.set(ut("wp"+M),0,0)))}for(let M of vn){let y=gn[M][0];y?t[M].quaternion.copy(r.copy(n[y]).invert().multiply(n[M])):(t[M].quaternion.copy(n[M]),t[M].position.copy(s[M]))}}return{root:i,B:t,P0:{...Object.fromEntries(vn.map(Z=>[Z,gn[Z][1]])),...ys},pose:J,s:g,L:s,W:n,tail:rh(t,n,s),TAILS:lc}}var ah=`uniform mat4 projectionMatrix, viewMatrix;
`,dc=vn.length,ci=Math.PI*2,Gn=32,Vn=(i,t,e)=>new G(i,t,e),Hn=Object.fromEntries(vn.map(i=>[i,Vn(...gn[i][1])])),H0=i=>vn.filter(t=>{let e=t;for(;e;){if(e===i)return!0;e=gn[e][0]}return!1});function V0(){let i=$r(),{W:t,L:e}=i,n=new jt,s=Vn(),r=Vn(),c=Vn(),a=Vn(),l=new Ue,h=(S,U,A=0,C=0)=>{n.setFromEuler(l.set(U,A,C,"YXZ"));let z=e[S].clone();for(let N of H0(S))t[N].premultiply(n),e[N].sub(z).applyQuaternion(n).add(z)},f=(S,U,A)=>{for(let C of vn)e[C].add(s.set(S,U,A))},m=(S,U,A,C)=>{let z="armU_"+S,N="armF_"+S,H="hand_"+S,F=e[z],nt=Hn[N].distanceTo(Hn[z]),B=Hn[H].distanceTo(Hn[N]),j=Vn(...U);C?j.sub(F):j.applyQuaternion(t.chest);let ot=j.length(),at=(nt+B)*.995;ot>at&&(j.multiplyScalar(at/ot),ot=at);let k=j.clone().normalize(),Q=Vn(...A).applyQuaternion(t.chest);Q.addScaledVector(k,-Q.dot(k)).normalize();let V=Math.max(-1,Math.min(1,(nt*nt+ot*ot-B*B)/(2*nt*ot)));r.copy(k).multiplyScalar(nt*V).addScaledVector(Q,nt*Math.sqrt(1-V*V));let q=r.clone(),K=(st,ht,Mt)=>{let J=ht.clone().applyQuaternion(t.chest).normalize();t[st].setFromUnitVectors(J,c.copy(Mt).normalize()).multiply(t.chest)};K(z,Hn[N].clone().sub(Hn[z]),q),e[N].copy(F).add(q),K(N,Hn[H].clone().sub(Hn[N]),a.copy(j).sub(q)),e[H].copy(F).add(j),t[H].copy(t[N])},p=S=>i.pose(S,0),d=()=>{i.s.mode="stand",i.s.offT=9},o=(S,U=()=>{})=>({v:S,run(A){i.s.mode="gait",i.s.offT=9,i.s.ph=A,p({mode:"gait",v:S}),U(A)}}),b=(S=()=>{})=>({run(U){d(),i.s.t=U*ci/.55,p({mode:"stand"}),S(U)}}),v=(S=()=>{})=>({run(U){i.s.mode="sit",i.s.offT=9,p({mode:"sit"}),f(0,-.43,.02),h("spine",.2+.01*Math.sin(U*ci)),S(U)}}),u=(S,U=1,A=0)=>Math.sin(S*ci*U+A),I=S=>m(S,[S==="L"?.075:-.075,-.475,.055],[S==="L"?.9:-.9,0,-.6]),P=(S,U)=>m(S,[S==="L"?.1:-.1,-.5,.06+.035*u(U,1,S==="L"?Math.PI:0)],[S==="L"?.4:-.4,0,-1]),_={walkA:o(1.32),walkB:o(1.18,S=>{P("L",S)}),walkC:o(1.45,()=>{h("spine",.03)}),walkD:o(1.05,S=>{I("L"),I("R"),h("head",.1,.05*u(S,1))}),walkE:o(1.12,()=>{m("R",[.03,-.2,.31],[-.7,-.6,-.2]),h("head",.38)}),walkF:o(1.22,()=>{m("L",[-.02,-.27,.27],[.8,-.5,-.3]),h("head",0,.3)}),idle:b(S=>{h("head",.03,.35*u(S))}),fold:b(S=>{m("R",[.17,-.235,.215+.004*u(S,3)],[-.8,-.8,.1]),m("L",[-.13,-.205,.245],[.8,-.8,.1]),h("head",.05,.2*u(S,1,1))}),talk:b(S=>{m("R",[.02+.05*u(S,3),-.24+.05*u(S,4,1),.3],[-.8,-.6,-.2]),m("L",[.02-.04*u(S,3,1),-.3+.04*u(S,2),.25],[.8,-.6,-.2]),h("head",.04+.05*u(S,5),.1*u(S,2))}),hear:b(S=>{I("R"),h("head",.04+.05*Math.max(0,u(S,4)),-.12+.05*u(S))}),phone:b(()=>{m("R",[.04,-.19,.29],[-.7,-.7,-.2]),I("L"),h("head",.42)}),lean:b(S=>{f(0,-.03,-.2),h("spine",.52),h("head",-.36,.25*u(S)),m("L",[.1,1.13,.4],[1,.1,-.5],!0),m("R",[-.1,1.13,.4],[-1,.1,-.5],!0)}),sitA:v(S=>{h("head",.02,.25*u(S))}),sitB:v(S=>{h("spine",.1),m("R",[.03+.03*u(S,3),-.26+.04*u(S,2),.32],[-.8,-.7,-.1]),h("head",.04+.05*u(S,4))}),sitC:v(()=>{h("spine",.05),m("L",[-.06,-.24,.3],[.8,-.7,-.1]),m("R",[.06,-.24,.3],[-.8,-.7,-.1]),h("head",.4)})},D=Object.keys(_),T=new Float32Array(dc*3*4*Gn*D.length),w=new kt,E=Vn(),x={};D.forEach((S,U)=>{x[S]={base:U*Gn,cyc:_[S].v?_[S].v*Yr(_[S].v).T/Yr(_[S].v).rate:0,v:_[S].v||0};for(let A=0;A<Gn;A++)_[S].run(A/Gn),vn.forEach((C,z)=>{w.makeRotationFromQuaternion(t[C]),E.copy(Hn[C]).applyQuaternion(t[C]);let N=w.elements,H=((U*Gn+A)*dc*3+z*3)*4;for(let F=0;F<3;F++)T[H+F*4]=N[F],T[H+F*4+1]=N[4+F],T[H+F*4+2]=N[8+F];T[H+3]=e[C].x-E.x,T[H+7]=e[C].y-E.y,T[H+11]=e[C].z-E.z})});let g=new Si(T,dc*3,Gn*D.length,we,dn);return g.minFilter=g.magFilter=ze,g.needsUpdate=!0,{tex:g,at:x,names:D}}var G0=i=>`#define VERT
${i?"precision highp float; precision highp int;":Jt}
precision highp sampler2D; in vec3 aP; in vec4 aN; in vec4 aJ, aW; in vec4 iP, iF, iA, iB; uniform sampler2D uPose; out vec3 vP; ${i?"":"out vec3 vN, vAir, vR; flat out int vK; flat out vec4 vA, vB;"}
mat3x4 bone(int r, int j) { return mat3x4(texelFetch(uPose, ivec2(j * 3, r), 0), texelFetch(uPose, ivec2(j * 3 + 1, r), 0), texelFetch(uPose, ivec2(j * 3 + 2, r), 0)); }
void main() { ivec4 j = ivec4(aJ + .5); int a = int(iF.x + .5), b = int(iF.y + .5); mat3x4 m = mat3x4(0.);
#ifdef NEAR
  for (int i = 0; i < 4; i++) { if (aW[i] < .004) continue; mat3x4 x = bone(a, j[i]), y = bone(b, j[i]); m += aW[i] * (x * (1. - iF.z) + y * iF.z); }
#else
  int r = iF.z > .5 ? b : a; m = bone(r, j[0]) * aW[0] + bone(r, j[1]) * (1. - aW[0]);
#endif
  float c = cos(iP.w), s = sin(iP.w); vec3 p = vec4(aP, 1.) * m, n = vec4(aN.xyz, 0.) * m; p *= iF.w * vec3(abs(iB.w), 1., abs(iB.w)); vP = iP.xyz + vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  ${i?"":"vN = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c); vK = int(aN.w * 127. + .5); vR = aP; vA = iA; vB = iB; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,W0=`${Jt}${he}
in vec3 vP, vN, vAir, vR; flat in int vK; flat in vec4 vA, vB;
vec3 skinOf(float t) { return mix(mix(vec3(.58, .36, .26), vec3(.42, .23, .145), sat(t * 2.)), vec3(.11, .052, .032), sat(t * 2. - 1.)); }
void main() { vec3 v = uEye - vP; float d = length(v); v /= d; vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n; float fine = sat(1.4 - d / 14.); vec3 c; float rough = .8, wrap = .25, sheen = .0, ao = 1.; vec3 sss = vec3(0.);
  float back = mix(1., .72, smoothstep(.10, .0, abs(vR.x)) * step(vR.y, .80)); // between the legs
  if (vK == 0) { c = skinOf(vA.w); float lip = smoothstep(.012, .004, abs(vR.y - 1.632)) * smoothstep(.026, .014, abs(vR.x)) * step(.08, vR.z); c = mix(c, c * vec3(.86, .52, .50), lip * .7); rough = .52; sss = c * vec3(.9, .25, .12); wrap = .35; }
  else if (vK == 1) { c = vA.rgb; float open = smoothstep(.0045, .002, abs(vR.x)) * step(.0, vR.z) * step(vR.y, 1.46) * step(0., vB.w); c *= 1. - .45 * open * fine; c *= 1. - .25 * fine * smoothstep(.006, .0, abs(vR.y - 1.0)) ; c *= .90 + .20 * vn(vR.xy * vec2(9., 5.) + vA.w * 40.); sheen = .5; ao = back; }
  else if (vK == 2) { c = vB.rgb; c *= .88 + .22 * vn(vR.xy * vec2(12., 5.) + 3.); sheen = .3; ao = back; }
  else if (vK == 3) { float h = fract(vA.w * 7.31 + vB.r * 9.); c = mix(vec3(.012, .009, .008), h > .82 ? vec3(.16, .095, .045) : vec3(.045, .026, .016), h); rough = .38; c *= .7 + .6 * vn(vec2(vR.x * 160. + vR.z * 90., vR.y * 9.)); }
  else if (vK == 4) { c = mix(vec3(.02), vec3(.55, .53, .50), step(.62, fract(vB.g * 17. + vA.w * 3.))); if (vR.y < .018) c = vec3(.10); rough = .5; }
  else if (vK == 5) { c = mix(vec3(.10, .055, .028), vec3(.055, .06, .05), step(.5, fract(vB.b * 23.))); rough = .55; }
  else if (vK == 7) { c = vec3(.02, .013, .01); rough = .12; } else c = vec3(.2);
  if (vK == 1 || vK == 2) { float close = sat(1.5 - d / 4.); vec3 q = vR * 900.; n = normalize(n + close * .07 * vec3(sin(q.x + q.y), sin(q.y * 1.3), sin(q.z - q.y))); }
  float nl = dot(n, uSun), sh = shade(vP + n * .02, n * .3), w = sat((nl + wrap) / (1. + wrap)), rim = pow(1. - sat(dot(n, v)), 3.), mu = sat(dot(-v, uSun)); float foot = mix(.55, 1., smoothstep(.0, .5, vR.y));
  vec3 amb = vAir * mix(.55, 1.15, n.y * .5 + .5) * ao * foot; vec3 col = c * (amb + uSunC / PI * w * sh * mix(1., ao, .5)) + sss * uSunC / PI * sh * sat(.35 - abs(nl)) * .9; col += (c * 1.6 + .02) * sheen * rim * (amb * .6 + uSunC / PI * sh * mu * 1.2) + rim * mu * mu * uSunC * sh * (vK == 3 ? .10 : .035);
  col += uSunC * ggx(n, v, uSun, max(rough, .3), .04) * sat(nl) * sh * (vK == 1 || vK == 2 ? .3 : 1.) + rim * amb * .12; outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,q0="precision mediump float; in vec3 vP; out vec4 o; void main() { o = vec4(1.); }",X0=ah+"precision highp float; in vec3 aP; in vec4 iP, iF; out vec2 vU; void main() { vU = aP.xz; float c = cos(iP.w), s = sin(iP.w); vec3 p = aP * vec3(.40, 1., .46) * iF.w; gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + vec3(p.x * c + p.z * s, .035, -p.x * s + p.z * c), 1.); }",Y0="precision mediump float; in vec2 vU; layout(location = 0) out vec4 o; void main() { float k = max(0., 1. - length(vU)); o = vec4(vec3(1. - .55 * k * k), 1.); }",$0=[[.52,.49,.43],[.6,.58,.54],[.36,.33,.27],[.16,.19,.15],[.085,.095,.11],[.045,.045,.05],[.24,.27,.31],[.4,.26,.15],[.3,.095,.05],[.46,.4,.3],[.13,.165,.21],[.55,.47,.36]],Z0=[[.045,.05,.065],[.1,.1,.1],[.28,.25,.2],[.16,.15,.13],[.07,.085,.12],[.42,.39,.33]];function oh({data:i,buf:t,uniforms:e,ground:n,rnd:s,crowd:r=1}){let c=V0(),a=i.people,l=i.peoplebin,h=new ve,f={...e,uPose:{value:c.tex}},m=a.meshes.length,p=640,d=(V,q)=>new _e({glslVersion:ye,vertexShader:ah+G0(q),fragmentShader:q?q0:W0,uniforms:f,side:ae,defines:{TAPS:5,...V?{NEAR:1}:{}}}),o=[d(!0),d(!1)],b=[d(!0,!0),d(!1,!0)],v=[],u=V=>{let q={};for(let K of["iP","iF","iA","iB"])q[K]=new Me(new Float32Array(p*4),4),q[K].setUsage(Je),V.setAttribute(K,q[K]);return V.instanceCount=0,q};a.meshes.forEach((V,q)=>V.forEach((K,st)=>{let ht=new be,Mt=(R,lt,Y,W,dt)=>new $t(new R(t,l+lt,Y),W,dt);ht.setAttribute("aP",Mt(Float32Array,K.p,K.v*3,3)),ht.setAttribute("aN",Mt(Int8Array,K.n,K.v*4,4,!0)),ht.setAttribute("aJ",Mt(Uint8Array,K.j,K.v*4,4)),ht.setAttribute("aW",Mt(Uint8Array,K.w,K.v*4,4,!0)),ht.setIndex(Mt(Uint16Array,K.f,K.i,1));let J=st?1:0,Z=new Ht(ht,o[J]);Z.frustumCulled=!1,Z.userData={mat:o[J],dep:b[J]},h.add(Z),(v[q]||=[])[st]={o:Z,g:ht,a:u(ht),n:0,tris:K.i/3}}));let I=new be,P=[0,0,0],_=[];for(let V=0;V<14;V++)P.push(Math.cos(V/14*ci),0,Math.sin(V/14*ci)),_.push(0,1+(V+1)%14,1+V);I.setAttribute("aP",new qt(P,3)),I.setIndex(_);let D=u(I),T=new Ht(I,new _e({glslVersion:ye,vertexShader:X0,fragmentShader:Y0,transparent:!0,depthWrite:!1,blending:ps,blendEquation:Fn,blendSrc:$o,blendDst:Yo,side:ae}));T.frustumCulled=!1,T.renderOrder=2,T.userData={blob:!0},h.add(T);let w=[],E=V=>V[Math.floor(s()*V.length)],x=V=>{let q=V.kind??Math.floor(s()*m),K=q===0||q===1||q===4,st=E($0),ht=E(Z0),Mt=.85+s()*.3,J={kind:q,k:(K?.885:.95)+s()*.075,wide:.95+s()*.12,a:[st[0]*Mt,st[1]*Mt,st[2]*Mt,s()<.72?s()*.45:s()],b:[ht[0],ht[1],ht[2]],ph:s(),pace:.9+s()*.2,x:0,y:0,z:0,yaw:0,...V};return w.push(J),J},g=(V,q,K)=>{let st=[],ht=W=>{for(let dt=0;dt<W.length;dt++){let At=W[Math.max(0,dt-1)],ut=W[Math.min(W.length-1,dt+1)],M=Math.hypot(ut[0]-At[0],ut[2]-At[2])||1,y=-(ut[2]-At[2])/M,O=(ut[0]-At[0])/M;st.push([W[dt][0]+y*q,W[dt][1],W[dt][2]+O*q])}},Mt=(W,dt)=>{let At=Math.hypot(W[0]-dt[0],W[2]-dt[2])||1,ut=(W[0]-dt[0])/At,M=(W[2]-dt[2])/At;for(let y=0;y<7;y++){let O=y/6*Math.PI,it=Math.cos(O),rt=Math.sin(O);st.push([W[0]-M*q*it+ut*q*rt,W[1],W[2]+ut*q*it+M*q*rt])}};if(K)ht(V.concat([V[0]]));else{ht(V),Mt(V[V.length-1],V[V.length-2]);let W=V.slice().reverse();ht(W),Mt(W[W.length-1],W[W.length-2]),st.push(st[0])}let J=[0];for(let W=1;W<st.length;W++)J.push(J[W-1]+Math.hypot(st[W][0]-st[W-1][0],st[W][2]-st[W-1][2]));let Z=J[J.length-1],R=Math.max(8,Math.round(Z/.5)),lt=new Float32Array(R*3),Y=0;for(let W=0;W<R;W++){let dt=W/R*Z;for(;Y<J.length-2&&J[Y+1]<dt;)Y++;let At=(dt-J[Y])/(J[Y+1]-J[Y]||1);for(let ut=0;ut<3;ut++)lt[W*3+ut]=st[Y][ut]+(st[Y+1][ut]-st[Y][ut])*At}return{o:lt,n:R,L:Z}},S=(V,q,K)=>{let st=(q%V.L+V.L)%V.L/V.L*V.n,ht=Math.floor(st)%V.n,Mt=(ht+1)%V.n,J=st-Math.floor(st);return V.o[ht*3+K]+(V.o[Mt*3+K]-V.o[ht*3+K])*J},U=["walkA","walkB","walkC","walkD","walkE","walkF","walkA","walkB"],A=(V,q,K,st,ht)=>{let Mt=g(V,q,ht),J=Math.floor(Mt.L/st*r);for(let Z=0;Z<J;Z++){let R=E(U),lt=(Z+.15+s()*.7)/J*Mt.L;s()<.05&&(R="walkE"),x({way:Mt,s:lt,v:K,move:R})}};i.walks.forEach((V,q)=>{let K=q<2||V.air&&i.walks.findIndex(st=>st.air)===q;A(V.p,V.w*.16,1.12,K?13:21),A(V.p,V.w*.29,1.34,K?17:26)});let C={r:.32,tall:1.7,step:.3},z=(V,q,K)=>!n.push(V,q,K+.02,C)&&Math.abs(n.floor(V,q,K+.4)-K)<.12,N=[],H=(V,q,K)=>N.every(st=>Math.hypot(st[0]-V,st[1]-q)>1.3||Math.abs(st[2]-K)>2)&&z(V,q,K),F=(V,q,K,st,ht,Mt={})=>{N.push([V,q,K]),x({x:V,y:K,z:q,yaw:st,move:ht,...Mt})};i.seats.forEach(([V,q,K,st],ht)=>{N.push([V,K,q-.46]),s()<.62&&x({x:V,y:q-.46,z:K,yaw:st,move:["sitA","sitB","sitC"][ht%3],kind:E([0,1,2,4,5])})});for(let[V,q]of i.roofs){let K=0,st=0,ht=0;V.forEach((lt,Y)=>{let W=V[(Y+1)%V.length],dt=lt[0]*W[1]-W[0]*lt[1];ht+=dt,K+=lt[0]+W[0],st+=lt[1]+W[1]}),K/=V.length*2,st/=V.length*2;let Mt=Math.abs(ht)/2;if(Mt<60||q>40||Math.abs(st)>170||K>95)continue;let J=K>60,Z=q>17&&q<19&&st>0&&!J?16:0,R=Math.round((Mt/(J?150:46)+Z)*r);for(let lt=0;lt<R;lt++)for(let Y=0;Y<7;Y++){let W=Math.floor(s()*V.length),dt=V[W],At=V[(W+V.length-1)%V.length],ut=V[(W+1)%V.length],M=Math.hypot(ut[0]-At[0],ut[1]-At[1])||1,y=(ut[1]-At[1])/M,O=-(ut[0]-At[0])/M;if(ht<0&&(y=-y,O=-O),lt<Z&&(dt[0]<-14||dt[1]<12||dt[1]>62))continue;let it=.45+s()*s()*(lt<Z?1.6:5),rt=dt[0]-y*it,ct=dt[1]-O*it;if(!H(rt,ct,q))continue;let bt=Math.atan2(y,O);if(s()<.42){let xt=s()*ci,St=rt+Math.sin(xt)*.95,Ft=ct+Math.cos(xt)*.95;if(!H(St,Ft,q))continue;if(F(rt,ct,q,xt,"talk"),F(St,Ft,q,xt+Math.PI+.2,E(["hear","fold"])),s()<.35){let wt=rt+Math.sin(xt+1.05)*1,$=ct+Math.cos(xt+1.05)*1;H(wt,$,q)&&F(wt,$,q,xt+1.05+Math.PI,"hear")}}else F(rt,ct,q,bt+(s()-.5)*.9,it<1.2?E(["idle","fold","phone"]):E(["idle","phone","fold"]));break}}if(i.fore){let V=i.fore,q=(K,st)=>{let ht=!1;for(let Mt=0,J=V.length-1;Mt<V.length;J=Mt++)V[Mt][1]>st!=V[J][1]>st&&K<(V[J][0]-V[Mt][0])*(st-V[Mt][1])/(V[J][1]-V[Mt][1])+V[Mt][0]&&(ht=!ht);return ht};for(let[K,st]of[[[[-57,.1,-112],[-62,.1,-140],[-70,.1,-175],[-73,.1,-205],[-73,.1,-248]],5],[[[-97,.1,-108],[-92,.1,-132],[-84,.1,-165],[-79,.1,-200],[-78,.1,-246]],5],[[[-20,.1,-160],[-44,.1,-178],[-62,.1,-198],[-68,.1,-240]],6],[[[-124,.1,-176],[-104,.1,-184],[-88,.1,-204],[-83,.1,-240]],6],[[[-122,.1,-198],[-90,.1,-172],[-56,.1,-168],[-20,.1,-190]],9]]){let ht=new fs(K.map(J=>Vn(...J))),Mt=ht.getSpacedPoints(Math.round(ht.getLength()/3)).map(J=>[J.x,J.y,J.z]);A(Mt,.8,1.14,st),A(Mt,2.2,1.3,st*1.2),A(Mt,3.7,1.02,st*1.5)}for(let K=0;K<230*r;K++){let st=-128+s()*114,ht=-204+s()*70,Mt=.06;if(!q(st,ht)||!H(st,ht,Mt))continue;let J=s()*ci,Z=s()<.3?1:2+Math.floor(s()*3);for(let R=0;R<Z;R++){let lt=J+R*ci/Math.max(2,Z)*(Z>2,1),Y=st+Math.sin(lt)*.62,W=ht+Math.cos(lt)*.62;Z===1?F(st,ht,Mt,Math.PI+(s()-.5)*1.2,E(["idle","phone","fold"])):z(Y,W,Mt)&&(N.push([Y,W,Mt]),x({x:Y,y:Mt,z:W,yaw:lt+Math.PI+(s()-.5)*.3,move:R===0?"talk":E(["hear","fold","idle","hear"])}))}}}{let V=i.walks.find(q=>q.air);if(V)for(let q=4;q<V.p.length-4;q+=3+Math.floor(s()*4)){let K=V.p[q],st=V.p[q+1],ht=Math.hypot(st[0]-K[0],st[2]-K[2]),Mt=s()<.65?-1:1,J=-(st[2]-K[2])/ht*Mt,Z=(st[0]-K[0])/ht*Mt,R=V.w/2-.5;F(K[0]+J*R,K[2]+Z*R,K[1],Math.atan2(J,Z),"lean")}}let nt=new ai,B=new kt,j=new rn(new G,1.4),ot=(V,q,K)=>{if(V.n>=p)return;let st=V.n++*4,ht=V.a;ht.iP.array.set([q.x,q.y,q.z,q.yaw],st),ht.iF.array.set(K,st),ht.iA.array.set(q.a,st),ht.iB.array.set(q.b,st),ht.iB.array[st+3]=q.kind===0||q.kind===2||q.kind===3?q.wide:-q.wide},at={a:D,n:0},k=v.flat().map(V=>V.o),Q={group:h,all:w,meshes:k,moves:c,near:null,shadow:34,reach:[15,46,110,420],tris:0,drawn:0,update(V,q,K=V.position){nt.setFromProjectionMatrix(B.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse));for(let J of v)for(let Z of J)Z.n=0;at.n=0,Q.tris=0;let st=Q.reach,ht=Math.min(2.2,Math.max(1,V.projectionMatrix.elements[5]/1.9));for(let J of w){let Z=c.at[J.move],R;if(J.way){let y=J.s+J.v*q;J.x=S(J.way,y,0),J.y=S(J.way,y,1),J.z=S(J.way,y,2);let O=S(J.way,y+.45,0)-S(J.way,y-.25,0),it=S(J.way,y+.45,2)-S(J.way,y-.25,2);J.yaw=Math.atan2(O,it),R=(y/(Z.cyc*J.k)+J.ph)%1}else R=(q/11.4*J.pace+J.ph)%1;if(Q.near){let y=J.x-Q.near.x,O=J.z-Q.near.z,it=Math.hypot(y,O),rt=Math.abs(J.y-Q.near.y)>1.6||it>1.15,ct=rt?0:1.15-it,bt=.16;J.ox=(J.ox||0)+(y/(it||1)*ct-(J.ox||0))*bt,J.oz=(J.oz||0)+(O/(it||1)*ct-(J.oz||0))*bt,!J.way&&J.hx===void 0&&(J.hx=J.x,J.hz=J.z),J.way?(J.x+=J.ox,J.z+=J.oz):(J.x=J.hx+J.ox,J.z=J.hz+J.oz)}let lt=Math.hypot(J.x-K.x,J.y-K.y,J.z-K.z);if(lt>st[3]*ht)continue;j.center.set(J.x,J.y+.9,J.z);let Y=nt.intersectsSphere(j);if(!Y&&lt>Q.shadow)continue;let W=Y?lt<st[0]*ht?0:lt<st[1]*ht?1:lt<st[2]*ht?2:3:2,dt=v[J.kind][W],At=R*Gn,ut=Math.floor(At)%Gn,M=[Z.base+ut,Z.base+(ut+1)%Gn,At-Math.floor(At),J.k];ot(dt,J,M),Q.tris+=dt.tris,lt<90&&ot(at,J,M)}let Mt=(J,Z,R)=>{if(Z.instanceCount=J.n,R.visible=J.n>0,J.n)for(let lt in J.a){let Y=J.a[lt];Y.clearUpdateRanges(),Y.addUpdateRange(0,J.n*4),Y.needsUpdate=!0}};for(let J of v)for(let Z of J)Mt(Z,Z.g,Z.o);Mt(at,I,T),Q.drawn=v.flat().reduce((J,Z)=>J+Z.n,0)}};return Q}var K0=.07,Wn=i=>new _e({glslVersion:ye,side:ae,defines:{TAPS:2},...i}),Vs={transparent:!0,depthWrite:!1,blending:ps,blendSrc:zr,blendDst:ji},J0=[[-168,66,-156,71,-128,70,-110,73,-84,74,-80,66,-94,60,-92,57,-82,55,-79,51,-77,60,-70,62,-64,59,-56,52,-66,45,-70,42,-76,36,-81,31,-80,25,-83,29,-90,29,-97,27,-97,20,-90,21,-87,16,-83,10,-78,8,-86,12,-95,16,-105,20,-112,28,-118,34,-124,41,-124,48,-132,55,-143,60,-158,57,-165,61],[-80,8,-72,12,-61,10,-50,1,-35,-6,-39,-15,-41,-22,-49,-27,-57,-36,-65,-42,-68,-51,-74,-51,-73,-38,-70,-20,-80,-5],[-54,82,-30,83,-20,74,-32,67,-44,60,-54,68,-60,76],[-17,15,-16,24,-6,35,10,37,20,32,33,31,38,18,43,12,51,11,41,-3,40,-15,35,-24,28,-33,18,-34,12,-18,13,-5,8,4,-8,4],[44,-25,47,-25,50,-16,48,-13,44,-17],[-9,37,-9,43,-1,44,-4,48,4,52,9,54,20,54,24,59,30,60,22,65,18,62,17,57,11,59,5,61,14,68,28,71,44,67,60,69,72,73,100,77,114,74,140,73,170,70,180,67,178,63,163,60,156,51,156,60,140,59,137,53,141,48,130,42,129,35,126,37,121,40,122,31,116,23,108,21,109,12,103,10,103,2,98,9,94,17,87,21,80,14,77,8,72,20,66,25,57,26,50,30,56,25,59,22,52,16,43,13,39,21,34,29,36,36,27,37,28,41,23,37,19,42,13,45,18,40,15,38,9,44,3,42,0,38],[-5,50,1,51,-2,56,-4,58,-5,54],[130,32,136,34,141,36,142,40,140,41,136,36,131,34],[141,42,145,43,142,45],[95,5,104,-3,106,-6,101,-2],[106,-7,114,-8,108,-6],[109,1,113,-3,116,-4,119,5,116,6],[120,-5,122,-4,121,1,125,1,119,0],[131,-1,141,-3,147,-6,150,-10,143,-8,138,-8],[114,-22,122,-18,130,-12,136,-12,140,-17,142,-11,146,-19,153,-27,150,-37,141,-38,136,-34,129,-32,116,-35],[173,-35,178,-38,174,-41],[172,-41,173,-43,167,-46],[120,18,122,18,126,7,122,7],[-24,65,-14,66,-15,64,-22,64],[-84,22,-75,20,-78,22]],j0=(i,t)=>{if(t<-72+4*Math.sin(i*.05))return!0;for(let e of J0){let n=!1;for(let s=0,r=e.length-2;s<e.length;r=s,s+=2)e[s+1]>t!=e[r+1]>t&&i<(e[r]-e[s])*(t-e[s+1])/(e[r+1]-e[s+1])+e[s]&&(n=!n);if(n)return!0}return!1};function ch({data:i,buf:t,uniforms:e,atlas:n,Q:s,chunk:r,rnd:c}){let a=i.hall,l=new ve,h=new ve,f=a.cx,p={...e,...n,uLM:{value:null},uLMR:{value:1},uDetail:{value:1},uMir:{value:null},uRes:{value:new Kt(1,1)},uMirOn:{value:0},uDay:{value:new G(1,1,1)}},d=0;for(let g of a.chunks){let{g:S,box:U}=r(g),A=new Ht(S,Wn({defines:{TAPS:2,HALL:1},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...p,...U}}));l.add(A),d+=g.i/3}let o=a.window,b=[o.reduce((g,S)=>g+S[0],0)/o.length,o.reduce((g,S)=>g+S[1],0)/o.length],v=new se;{let g=[b[0],b[1],a.wz],S=[];o.forEach((U,A)=>{g.push(U[0],U[1],a.wz),S.push(0,1+A,1+(A+1)%o.length)}),v.setAttribute("position",new qt(g,3)),v.setIndex(S)}let u=new Ht(v,Wn({...Vs,uniforms:{...e,uDay:p.uDay},vertexShader:fe+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} uniform vec3 uDay; in vec3 vP;
void main() { vec3 v = normalize(uEye - vP), n = vec3(.012 * sin(vP.x * .13 + 1.), .010 * sin(vP.y * .17), 1.); n = normalize(n); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); // the hall as it would lie on it: its floor dark, its slit bright
  float t = 88. / max(r.y, .02); vec3 q = vP + r * t; float s = q.x - ${f.toFixed(1)}; float slit = smoothstep(-34., -24., s) * smoothstep(6., -4., s) * step(q.z, ${a.z0.toFixed(1)} + 0.) * step(.02, r.y); vec3 c = mix(uHallF.rgb * .5, uDay * .55, slit); outC = vec4(c * F, F * .8 + .06); }`}));u.renderOrder=70,h.add(u);{let g=a.mouth.filter(N=>N[1]>7.4),S=[],U=[],A=a.z0+.6;g.forEach((N,H)=>{if(S.push(N[0],7.2,A,N[0],N[1]-.3,A),H){let F=H*2;U.push(F-2,F-1,F,F,F-1,F+1)}});let C=new se;C.setAttribute("position",new qt(S,3)),C.setIndex(U);let z=new Ht(C,Wn({...Vs,uniforms:{...e,uDay:p.uDay},vertexShader:fe+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; void main() { vec3 v = normalize(uEye - vP), n = normalize(vec3(.010 * sin(vP.x * .11), .012 * sin(vP.y * .14 + 1.), 1.)); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); vec3 c = uEye.z > vP.z ? mix(vec3(.30, .30, .29) * uFogSky, skyAt(vec3(r.x, abs(r.y), r.z), 1.5), smoothstep(-.05, .08, r.y)) * .8 : uHallF.rgb; float e = smoothstep(.14, .10, abs(vP.y - 7.3)); vec3 lamp = vec3(1., .72, .42) * mix(.9, 1.7, uFog.z); outC = vec4(c * F + lamp * e, max(F * .8 + .04, e)); }`}));z.renderOrder=78,h.add(z)}{let g=new be,S=[[f-9.5,2.2,a.ring[1]+19,.42,4.6,2.5,0],[f+9.5,2.2,a.ring[1]+19,-.42,4.6,2.5,1],[f+20.3,1.62,a.ring[1]+14.6,-1.2,1.3,.78,0],[f+19.4,1.62,a.ring[1]+12,-1.45,1.3,.78,1],[f+20.3,1.62,a.ring[1]+9.4,-1.75,1.3,.78,0]];g.setAttribute("position",new qt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("iA",new Me(new Float32Array(S.flatMap(A=>A.slice(0,4))),4)),g.setAttribute("iB",new Me(new Float32Array(S.flatMap(A=>A.slice(4))),3)),g.instanceCount=S.length;let U=new Ht(g,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position; in vec4 iA; in vec3 iB; out vec2 vU; flat out vec3 vB; void main() { float c = cos(iA.w), s = sin(iA.w); vec3 p = position * vec3(iB.xy, 1.); vU = p.xy; vB = iB; p = vec3(p.x * c, p.y, -p.x * s); gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + p, 1.); }",fragmentShader:`${Jt}${he} in vec2 vU; flat in vec3 vB; float ln(float d, float w) { float px = fwidth(d) + 1e-5; return smoothstep(w + px, w, abs(d)) * sat(w * 2. / px + .25); }
void main() { vec2 h = vB.xy * .5, q = vU / vB.y; vec2 b = abs(vU) - h + .06 * vB.y; float r = length(max(b, 0.)) - .06 * vB.y; if (r > 0.) discard; vec3 ink = vec3(.72, .86, 1.), amber = vec3(1., .66, .30); float w = .0035, edge = ln(r + .012 * vB.y, w * vB.y); vec3 c = ink * edge * .6; float T = uTime;
  if (vB.z < .5) { vec2 o = vec2(-.10, -1.55); float d = length(q - o); c += ink * ln(d - 1.28, w * 1.4) + ink * .35 * ln(d - 1.33, w * .7) + ink * .10 * smoothstep(1.28, 1.10, d); for (int i = 0; i < 3; i++) c += ink * .16 * ln(d - 1.45 - .13 * float(i), w * .5); float rr = d - 1.94; c += ink * .8 * ln(rr, w); // the ground, the air over it, the great ship's height
    float x = q.x + .52, k = sat(x / .95); vec2 p = o + vec2(sin((-.42 + .72 * k) * .75), cos((-.42 + .72 * k) * .75)) * (1.28 + .66 * (1. - pow(1. - k, 2.2))); float path = ln(q.y - p.y, w * 1.6) * step(0., x) * step(x, .95); c += amber * path * (.35 + 1.4 * smoothstep(.10, 0., abs(fract(T * .09) - k))); c += amber * smoothstep(.030, .018, length(q - (o + vec2(sin(.225), cos(.225)) * 1.94))) * (.8 + .3 * sin(T * 2.)); }
  else { for (int i = 0; i < 3; i++) { float x0 = -.45 + .45 * float(i); c += ink * .28 * (ln(q.x - x0 - .13, w * .7) + ln(q.x - x0 + .13, w * .7)) * step(abs(q.y), .36); float y = mod(q.y + (i == 1 ? T : -T) * .035 + h11(float(i) * 3.) , .36) - .18; vec2 e = vec2(q.x - x0, y); float s = length(max(abs(e) - vec2(.055, .010), 0.)) - .016; c += (i == 1 ? amber : ink) * (ln(s, w) + .25 * step(s, 0.)) * step(abs(q.y), .36); c += ink * .3 * ln(q.y - .36, w * .6) * step(abs(q.x - x0), .13); } c += ink * .18 * ln(fract(q.y * 12.) / 12. - .04, w * .5) * step(abs(abs(q.x) - .72), .02); }
  float k = mix(1.15, .75, uFog.z); outC = vec4(c * k + vec3(.02, .03, .04) * uHallF.g * 4., .16 + .5 * max(c.r, c.b)); }`}));U.frustumCulled=!1,U.renderOrder=73,h.add(U)}{let g=[],S=[],U=[];for(let C of a.glass){let z=g.length/3,N=0;C.p.forEach((H,F)=>{if(F&&(N+=Math.hypot(H[0]-C.p[F-1][0],H[2]-C.p[F-1][2])),g.push(H[0],H[1]+.04,H[2],H[0],H[1]+C.h,H[2]),S.push(N,0,N,1),F){let nt=z+F*2;U.push(nt-2,nt-1,nt,nt,nt-1,nt+1)}})}let A=new se;A.setAttribute("position",new qt(g,3)),A.setAttribute("k",new qt(S,2)),A.setIndex(U),h.add(new Ht(A,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position; in vec2 k; out vec3 vP; out vec2 vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; in vec2 vK; void main() { vec3 a = airAt(vP); float e = smoothstep(.985, 1., vK.y); outC = vec4(a * (.10 + .5 * e), .10 + .3 * e); }`})))}{let g=new zs(2.95,2.95,1,40,1,!0),S=new be;S.setAttribute("position",g.attributes.position),S.setAttribute("normal",g.attributes.normal),S.setIndex(g.index),S.setAttribute("iL",new Me(new Float32Array(a.lifts.flatMap((N,H)=>[...N,H])),4)),S.instanceCount=a.lifts.length;let U=new Ht(S,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position, normal; in vec4 iL; out vec3 vP, vN; void main() { vP = vec3(iL.x + position.x, (position.y + .5) * (iL.z - 4.1) + 4.1, iL.y + position.z); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; void main() { vec3 v = normalize(uEye - vP), n = normalize(vN); float nv = abs(dot(v, n)), F = .04 + .9 * pow(1. - nv, 3.); vec3 a = airAt(vP + n * 1.5); float ring = smoothstep(.10, .05, abs(mod(vP.y, 9.) - 4.5)); outC = vec4(a * (F * 1.1 + ring * .35) , F * .55 + .04 + ring * .6); }`}));U.frustumCulled=!1,U.renderOrder=66,h.add(U);let A=new zs(2.45,2.45,3.1,28,1,!1),C=new be;C.setAttribute("position",A.attributes.position),C.setAttribute("normal",A.attributes.normal),C.setIndex(A.index),C.setAttribute("iL",S.attributes.iL),C.instanceCount=a.lifts.length;let z=new Ht(C,Wn({uniforms:e,vertexShader:fe+"in vec3 position, normal; in vec4 iL; uniform float uTime; out vec3 vP, vN; out vec2 vK; void main() { float T = 46. + iL.w * 7., s = fract(uTime / T + iL.w * .29), k = s < .5 ? smoothstep(.06, .44, s) : 1. - smoothstep(.56, .94, s), y = mix(1.75, iL.z - 14., k); vP = vec3(iL.x, y, iL.y) + position; vN = normal; vK = vec2(position.y / 3.1 + .5, iL.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec2 vK; void main() { vec3 n = normalize(vN); vec3 a = airAt(vP + n); float y = vK.x; vec3 c; if (abs(n.y) > .5) c = a * .25; else { float band = smoothstep(.10, .13, y) * smoothstep(.93, .90, y), g = .35 + .65 * exp(-(1. - y) * 2.6), p = smoothstep(.16, .12, abs(fract(atan(n.x, n.z) * 1.27 + vK.y * .3) - .5)) * step(y, .62); c = mix(a * .3, vec3(1.25, .78, .42) * g * mix(1.3, 1., uFog.z) * (1. - .85 * p), band); } outC = vec4(haze(c, vP), 1.); }`}));z.frustumCulled=!1,l.add(z)}{let S=new Float32Array(36e3),U=0,A=(H,F,nt)=>j0(Math.atan2(-nt,H)*57.29578,Math.asin(F)*57.29578);for(let H=0;H<9e3*3&&U<8100;H++){let F=1-2*(H+.5)/27e3,nt=H*2.399963,B=Math.sqrt(1-F*F),j=Math.cos(nt)*B,ot=Math.sin(nt)*B;A(j,F,ot)&&S.set([j,F,ot,1],U++*4)}for(let H=0;H<620;H++){let F=H/620*6.28319;S.set([Math.cos(F)*1.22,Math.sin(F)*.3,Math.sin(F)*1.18,.5],U++*4)}for(let H=0;H<160;H++){let F=H/160;S.set([-.62*(1+F*.32)+F*F*.1,.55+.02*F,.56*(1+F*.5),2+F],U++*4)}let C=new se;C.setAttribute("aP",new $t(S,4)),C.setDrawRange(0,U);let z=new us(C,Wn({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...e,uRes:p.uRes,uC:{value:new G(a.ring[0],8.4,a.ring[1])}},vertexShader:fe+"in vec4 aP; uniform vec3 uC, uEye; uniform vec2 uRes; uniform vec4 uFog; uniform float uTime; out vec3 vC; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = aP.xyz; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vec3 q = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vec3 w = uC + q * 5.6; vec4 e = viewMatrix * vec4(w, 1.); gl_Position = projectionMatrix * e; float l = -e.z, front = dot(normalize(q), normalize(uEye - uC)); gl_PointSize = clamp(uRes.y * .066 / l * (aP.w > 1.5 ? 1.5 : 1.), 1.1, 5.); float run = aP.w > 1.5 ? .4 + 1.6 * smoothstep(.12, 0., abs(fract(uTime * .22) - (aP.w - 2.))) : 1.; vC = mix(vec3(.72, .86, 1.), vec3(1., .62, .28), step(1.5, aP.w)) * min(aP.w, 1.) * run * mix(.06, 1., smoothstep(-.05, .30, front)) * mix(2.6, 1.5, uFog.z) * min(1., l * .05 + .4); }",fragmentShader:"precision highp float; in vec3 vC; layout(location = 0) out vec4 o; void main() { float r = length(gl_PointCoord - .5); o = vec4(vC * smoothstep(.5, .25, r) * 1.25, 1.); }"}));z.frustumCulled=!1,z.renderOrder=72,h.add(z);let N=new Ht(new Fr(1,s.name==="low"?40:64,s.name==="low"?24:40),new _e({glslVersion:ye,defines:{TAPS:1},transparent:!0,depthWrite:!1,blending:ps,blendSrc:zr,blendDst:ji,uniforms:{...e,uC:z.material.uniforms.uC},vertexShader:fe+"in vec3 position; uniform vec3 uC; uniform float uTime; out vec3 vL, vP, vN; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = position; vL = p; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vN = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vP = uC + vN * 5.52; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vL, vP, vN; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float nv = sat(dot(n, v)), rim = pow(1. - nv, 3.); vec2 g = vec2(atan(vL.z, vL.x), asin(clamp(vL.y, -1., 1.))) * 57.29578 / 15., d = abs(fract(g + .5) - .5), w = max(fwidth(g), vec2(1e-4)); w.x = min(w.x, .4); float net = max(smoothstep(w.x * 1.3, 0., d.x) * smoothstep(.98, .90, abs(vL.y)), smoothstep(w.y * 1.3, 0., d.y)); outC = vec4(vec3(.012, .035, .060) * .7 + vec3(.30, .62, .95) * (rim * mix(1.6, 1.0, uFog.z) + net * .16 * (.3 + nv)), mix(.72, .9, rim)); }`}));N.frustumCulled=!1,N.renderOrder=71,h.add(N)}let I={value:new oe(1,1,1,0)};{let g=s.light?16:26,S=[],U=[],A=[],[C,z]=a.edges;for(let F=0;F<g;F++){let nt=(F+.5)/g,B=nt*(C.length-1),j=Math.floor(B),ot=B-j,at=K=>K[j].map((st,ht)=>st+(K[Math.min(K.length-1,j+1)][ht]-st)*ot),k=at(C),Q=at(z),V=S.length/3,q=k[2];S.push(k[0]-3,89,q,k[0]+6,89,q,k[0]+60,10,q-8,k[0]+69,10,q-8),U.push(0,1,nt,1,1,nt,0,0,nt,1,0,nt),A.push(V,V+2,V+1,V+1,V+2,V+3)}let N=new se;N.setAttribute("position",new qt(S,3)),N.setAttribute("k",new qt(U,3)),N.setIndex(A);let H=new Ht(N,Wn({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...e,uB:I},vertexShader:fe+"in vec3 position, k; out vec3 vP, vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} uniform vec4 uB; in vec3 vP, vK; void main() { float e = smoothstep(0., .22, vK.x) * smoothstep(1., .78, vK.x), h = smoothstep(.0, .25, vK.y) * mix(.45, 1., vK.y), n = .55 + .9 * vn(vP.xy * vec2(.10, .05) + vec2(uTime * .03 + vK.z * 40., vK.z * 9.)); float l = distance(uEye, vP); outC = vec4(uB.rgb * uB.w * e * h * n * smoothstep(1., 14., l), 1.); }`}));H.frustumCulled=!1,H.renderOrder=74,h.add(H)}let P=a.well,_=(g,S,U)=>{let A=P[0]+Math.sin(g)*S,C=P[1]-Math.cos(g)*S,z=60,N=[];for(let H=0;H<=z;H++)N.push(new G(A+.6*Math.sin(H*.4),-64+394*(U?H:z-H)/z,C));return{a:N,L:394*2.7,n:z}},D=Wr(e,[],c,1,[[_(2.45,30,1),5,1.15],[_(3.8,28,1),5,1.35],[_(3.1,4,0),4,.95]]);l.add(D.group);let T=new Ce,w=new kt().set(1,0,0,0,0,-1,0,2*K0,0,0,1,0,0,0,0,1);T.matrixAutoUpdate=T.matrixWorldAutoUpdate=!1;let E=null,x={low:.34,mid:.42,high:.55}[s.name]||.4;return{group:l,glass:h,own:p,tris:d,ships:D,beam:I,near:g=>g.z<a.z0+46&&Math.abs(g.x-f)<60&&g.y<70&&g.y>0,reflect(g,S,U,A,C,z){if(p.uRes.value.set(A,C),!this.near(U.position))return p.uMirOn.value=0,0;let N=Math.max(2,Math.round(A*x)),H=Math.max(2,Math.round(C*x));(!E||E.width!==N||E.height!==H)&&(E?.dispose(),E=new Oe(N,H,{type:mn,minFilter:nn,magFilter:xe,generateMipmaps:!0})),T.projectionMatrix.copy(U.projectionMatrix),T.projectionMatrixInverse.copy(U.projectionMatrixInverse),T.matrixWorld.copy(U.matrixWorld).premultiply(w),T.matrixWorldInverse.copy(T.matrixWorld).invert();let F=z.map(nt=>nt.visible);return z.forEach(nt=>{nt.visible=!1}),p.uMirOn.value=-1,p.uMir.value=null,e.uEye.value.setFromMatrixPosition(T.matrixWorld),g.setRenderTarget(E),g.autoClear=!1,g.clear(),g.render(S,T),z.forEach((nt,B)=>{nt.visible=F[B]}),p.uMir.value=E.texture,p.uMirOn.value=1,e.uEye.value.copy(U.position),1},memory:()=>E?E.width*E.height*(8*1.333+4):0}}var pc=i=>new _e({glslVersion:ye,side:ae,defines:{TAPS:2},...i}),wn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));async function lh({data:i,uniforms:t,atlas:e,chunk:n,load:s}){let r=i.wing,c=new ve,a={...t,...e,uLM:{value:null},uLMR:{value:1},uDetail:{value:.6}},l=0;for(let B of r.chunks){let{g:j,box:ot}=n(B);c.add(new Ht(j,pc({defines:{TAPS:2,WING:1},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...a,...ot}}))),l+=B.i/3}let[h,f]=await Promise.all([s.json("craft.dat"),s.bytes("craft.bin")]),m=r.pads,p=B=>new G(...B),d=new G(r.out[0],0,r.out[1]),o=p(r.tip),b=new G(0,1,0),v={jet:2.3,sakpung:2.7},u=(B,j)=>p(m[B].slice(0,3)).add(new G(0,v[j],0)),I=B=>d.clone().multiplyScalar(1).addScaledVector(o.clone().sub(p(m[B].slice(0,3))).setY(0).normalize(),.5).normalize(),P=[{k:"jet",does:"go",at:1,t0:.3,T:34},{k:"sakpung",does:"come",at:3,t0:.42,T:41},{k:"jet",does:"stay",at:0,yaw:.5},{k:"sakpung",does:"stay",at:2,yaw:-.35},{k:"jet",does:"in",at:1,yaw:0},{k:"jet",does:"in",at:2,yaw:.1}],_={};for(let B of["jet","sakpung"]){let j=h[B],ot=P.filter(V=>V.k===B),at=new be;at.setAttribute("aP",new $t(new Float32Array(f,j.p,j.v*3),3)),at.setAttribute("aN",new $t(new Int8Array(f,j.n,j.v*4),4,!0)),at.setAttribute("aC",new $t(new Uint8Array(f,j.c,j.v*4),4,!0)),at.setIndex(new $t(new Uint32Array(f,j.f,j.i),1));let k=[0,1,2,3].map(()=>new Me(new Float32Array(ot.length*4),4));k.forEach((V,q)=>{V.setUsage(Je),at.setAttribute("m"+q,V)}),at.instanceCount=ot.length,l+=j.i/3*ot.length;let Q=new Ht(at,pc({uniforms:t,vertexShader:fe+"in vec3 aP; in vec4 aN, aC, m0, m1, m2, m3; out vec3 vP, vN; out vec4 vC; out float vJ; void main() { mat4 M = mat4(m0.xyz, 0., m1.xyz, 0., m2.xyz, 0., m3.xyz, 1.); vP = (M * vec4(aP, 1.)).xyz; vN = mat3(M) * aN.xyz; vC = aC; vC.rgb *= mix(.22, 1., smoothstep(-1.75, -1.3, aP.y));  vJ = m0.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec4 vC; in float vJ; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); vec3 c = vC.rgb * vC.rgb; float under = smoothstep(135., 90., vP.y) * vJ; vec3 amb = mix(uFogSky * .45 + vec3(.16, .10, .05) * uFog.z, uFogSky * 1.5, n.y * .5 + .5) * mix(1., .75, under); vec3 l = amb + uSunC / PI * sat(dot(n, uSun)) * (1. - .8 * under); vec3 r = reflect(-v, n); float F = .05 + .6 * pow(1. - sat(dot(v, n)), 5.); vec3 col = c * l + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * F * .55; col = mix(col, c * 7., vC.a); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));Q.frustumCulled=!1,c.add(Q),_[B]={m:Q,M:k,list:ot}}let D=P.length,T=new Float32Array(D*4),w=new be;w.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),w.setIndex([0,1,2,0,2,3]);let E=new Me(T,4);E.setUsage(Je),w.setAttribute("iA",E),w.instanceCount=D;let x=new Ht(w,pc({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...t,uAsp:{value:new Kt(1,1)}},vertexShader:fe+"in vec3 position; in vec4 iA; uniform vec2 uAsp; out vec2 vU; out float vK; void main() { vU = position.xy; vK = iA.w; vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz, 1.); gl_Position = c + vec4(position.xy * 7. * uAsp, -.4, 0.); }",fragmentShader:`${Jt}${he} in vec2 vU; in float vK; void main() { if (vK < .01) discard; float d = dot(vU, vU), f = .9 + .1 * sin(uTime * 61.); outC = vec4((vec3(1., .48, .16) * exp(-d * 6.) * 1.3 + vec3(1., .80, .55) * exp(-d * 34.) * 5.) * vK * f * smoothstep(1., .6, d), 1.); }`}));x.frustumCulled=!1,x.renderOrder=61,c.add(x);let g=new G,S=new G,U=new jt,A=new jt,C=new kt,z=new G(1,1,1),N=new G,H=new G;function F(B,j,ot){let at=I(B.at),k=u(B.at,B.k),Q=15*wn(.5,6,j),V=Math.max(0,j-5),q=2.2*V*V*(V<9?1:0)+(V>=9?2.2*81+39.6*(V-9):0),K=.16*Math.max(0,V-3)**2.2;return ot.copy(k).addScaledVector(at,q),ot.y+=Q+K,at}let nt={jet:0,sakpung:0};return{group:c,own:a,tris:l,craft:P,step(B,j){nt.jet=nt.sakpung=0,P.forEach((at,k)=>{let Q=0,V=1,q=0,K=I(at.at);if(at.does==="stay"||at.does==="in"){if(at.does==="in"){let Z=r.mouths[at.at];g.set(Z[0],Z[1]+v[at.k],Z[2]).addScaledVector(d,-20)}else g.copy(u(at.at,at.k));S.copy(d).applyAxisAngle(b,at.yaw)}else{let Z=(B/at.T+at.t0)%1*at.T,R=at.does==="go"?Z:at.T-Z;F(at,R,N),F(at,R+.2,H),S.copy(H).sub(N);let lt=S.length()/.2;if(g.copy(N),S.y*=.6,(lt<4||S.lengthSq()<1e-6)&&S.lerp(K,1-Math.min(1,lt/4)),at.does==="come"){S.y*=-.4,S.x*=-1,S.z*=-1;let Y=wn(26,9,R);S.normalize().applyAxisAngle(b,Math.PI*Y*0),q=.35*wn(20,14,R)*wn(8,12,R)}S.normalize(),S.y+=at.does==="go"?-.05*wn(5,8,R)*wn(14,9,R):.1*wn(16,8,R),S.normalize(),Q=wn(0,1.2,R)*(1.2-.5*wn(8,16,R)),V=1-wn(90,160,N.distanceTo(u(at.at,at.k)))}C.lookAt(S,N.set(0,0,0),b),U.setFromRotationMatrix(C),U.multiply(A.setFromAxisAngle(N.set(0,0,1),q)),C.compose(g,U,z);let st=C.elements,ht=_[at.k],Mt=at.does==="in"&&g.distanceTo(j.position)>260,J=Mt?-1:nt[at.k]++;if(J>=0)for(let Z=0;Z<4;Z++)ht.M[Z].array.set([st[Z*4],st[Z*4+1],st[Z*4+2],Z===0?V:1],J*4);N.copy(g).addScaledVector(S,-3),T.set([N.x,N.y-1.4,N.z,Q],k*4)});for(let at in _)_[at].m.geometry.instanceCount=nt[at];for(let at in _)_[at].M.forEach(k=>{k.needsUpdate=!0});E.needsUpdate=!0;let ot=j.projectionMatrix.elements;x.material.uniforms.uAsp.value.set(ot[0],ot[5])}}}var Q0={high:{samples:4,shadow:[4096,2048],tex:1024,taps:8,grass:230,reach:1.25,thin:1,light:!1,dpr:1.5,crowd:1,near:2048},mid:{samples:4,shadow:[3072,2048],tex:512,taps:5,grass:150,reach:.9,thin:.8,light:!0,dpr:1.25,crowd:.75,near:1536},low:{samples:2,shadow:[2048,1024],tex:512,taps:3,grass:90,reach:.62,thin:.55,light:!0,dpr:1,crowd:.5,near:1024}},tg=i=>{let t=(-i-180)/820;return t=Math.min(1,Math.max(0,t)),480*t*t*(3-2*t)},Zr=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};async function hh({renderer:i,load:t,quality:e="high",hour:n="day",onStep:s=()=>{}}){let r={...Q0[e],name:e},c=new ls,a=($=[0,0,0])=>new G(...$);s("shapes");let[l,h]=await Promise.all([t.json("district.dat"),t.bytes("district.bin")]);s("surfaces");let f=Math.min(8,i.capabilities.getMaxAnisotropy()),m=($,gt)=>{let{width:yt,height:vt,data:Lt}=$;for(;yt>gt;){let Rt=yt>>1,Gt=vt>>1,X=new Uint8Array(Rt*Gt*4);for(let Et=0;Et<Gt;Et++)for(let ft=0;ft<Rt;ft++)for(let _t=0;_t<4;_t++){let Ct=(Et*2*yt+ft*2)*4+_t;X[(Et*Rt+ft)*4+_t]=Lt[Ct]+Lt[Ct+4]+Lt[Ct+yt*4]+Lt[Ct+yt*4+4]>>2}yt=Rt,vt=Gt,Lt=X}return{width:yt,height:vt,data:Lt}},p=async $=>{let gt=r.tex,yt=new Uint8Array(gt*gt*4*10);await Promise.all([...Array(10).keys()].map(async Lt=>{yt.set(m(await t.pixels(`${$}_${Lt}.webp`),gt).data,Lt*gt*gt*4)}));let vt=new ss(yt,gt,gt,10);return vt.format=we,vt.wrapS=vt.wrapT=es,vt.minFilter=nn,vt.magFilter=xe,vt.generateMipmaps=!0,vt.anisotropy=f,vt.needsUpdate=!0,vt},d=($,gt={})=>{let yt=new Si($.data,$.width,$.height,we);return yt.minFilter=gt.mip?nn:xe,yt.magFilter=xe,yt.generateMipmaps=!!gt.mip,gt.wrap&&(yt.wrapS=es),yt.anisotropy=gt.aniso||1,yt.needsUpdate=!0,yt},[o,b,v,u,I,P]=await Promise.all([p("a"),p("n"),t.pixels("leaves.webp"),t.pixels("leaves_n.webp"),t.pixels("leaves_a.webp"),t.pixels("lawn.png")]);{let $=v.data,gt=u.data,yt=I.data;for(let vt=0;vt<$.length;vt+=4)$[vt+3]=yt[vt],gt[vt+3]=yt[vt+1]}let _=e==="low"?1024:2048,D=d(m(v,_),{mip:!0,aniso:4}),T=d(m(u,_),{mip:!0}),w=d(P),E=l.ground,x=new Float32Array(h,E.o,E.w*E.h),g=new Uint16Array(x.length);for(let $=0;$<x.length;$++)g[$]=zl.toHalfFloat(x[$]);let S=new Si(g,E.w,E.h,Os,mn);S.minFilter=S.magFilter=xe,S.needsUpdate=!0;let U={},A=$=>C(l.probes[$],l.grid),C=($,gt)=>{let yt=new Ds(new Uint8Array(h,$.o,gt.nx*gt.ny*gt.nz*4),gt.nx,gt.ny,gt.nz);return yt.format=we,yt.minFilter=yt.magFilter=xe,yt.needsUpdate=!0,yt},z=async $=>U[$]||=await(async()=>{let[gt,yt]=await Promise.all([t.pixels(`lm_${$}.webp`),t.pixels(`sky_${$}.webp`)]);return{lm:d(gt,{aniso:2}),wing:l.wing?d(m(await t.pixels(`wing_${$}.webp`),e==="high"?2048:1024),{aniso:4}):null,hall:l.hall?d(m(await t.pixels(`hall_${$}.webp`),e==="low"?1024:2048),{aniso:2}):null,airH:l.hall?C(l.hall.probes[$],l.hall.grid):null,sky:d(yt,{mip:!0,wrap:!0}),air:A($)}})(),N=$=>{let gt=new cs($,$,kn);return gt.compareFunction=Hr,gt.minFilter=gt.magFilter=xe,new Oe($,$,{depthTexture:gt,depthBuffer:!0,format:Os})},H=[N(r.shadow[0]),N(r.shadow[1]),N(r.near)];for(let $ of H)i.setRenderTarget($),i.clear();i.setRenderTarget(null);let F={uSun:{value:a()},uSunC:{value:a()},uEye:{value:a()},uFogSky:{value:a()},uFogSun:{value:a()},uFog:{value:new oe},uTime:{value:0},uSoft:{value:1},uSh0:{value:H[0].depthTexture},uSh1:{value:H[1].depthTexture},uSh2:{value:H[2].depthTexture},uShM0:{value:new kt},uShM1:{value:new kt},uShM2:{value:new kt},uShOn:{value:a([1,1,0])},uSky:{value:null},uAir:{value:null},uAirR:{value:new oe(1,l.grid.x0,l.grid.y0,l.grid.z0)},uHallF:{value:new oe},uAirH:{value:null},uAirHR:{value:0}},nt={uA:{value:o},uB:{value:b}},B={...F,...nt,uLM:{value:null},uLMR:{value:1},uDetail:{value:1}};s("building");let j=new ve,ot=0,at=$=>{let gt=new se,yt=(vt,Lt,Rt,Gt,X)=>gt.setAttribute(vt,new $t(new Lt(h,Rt,$.n*Gt),Gt,X));return yt("aP",Uint16Array,$.p,4),yt("aN",Int8Array,$.N,4,!0),yt("aU",Float32Array,$.u,2),yt("aL",Uint16Array,$.l,2,!0),yt("aT",Float32Array,$.t,3),gt.setIndex(new $t(new Uint16Array(h,$.f,$.i),1)),gt.boundingSphere=new rn(a([$.lo[0]+$.s[0]/2,$.lo[1]+$.s[1]/2,$.lo[2]+$.s[2]/2]),Math.hypot(...$.s)/2),{g:gt,box:{uLo:{value:a($.lo)},uSz:{value:a($.s)}}}};for(let $ of l.chunks){let{g:gt,box:yt}=at($),vt=new _e({glslVersion:ye,defines:{TAPS:r.taps},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...B,...yt},side:ae}),Lt=new _e({glslVersion:ye,vertexShader:fe+Yl,fragmentShader:$l,uniforms:yt,side:ae}),Rt=new Ht(gt,vt);Rt.userData={mat:vt,dep:Lt},j.add(Rt),ot+=$.i/3}c.add(j);let k=l.hall?ch({data:l,buf:h,uniforms:F,atlas:nt,Q:r,chunk:at,rnd:Zr(77)}):null;k&&c.add(k.group,k.glass);let Q=l.wing?await lh({data:l,uniforms:F,atlas:nt,chunk:at,load:t}):null;Q&&c.add(Q.group);let V=Zl({data:l,buf:h,uniforms:F,leaf:D,leafN:T,atlas:nt,reach:r.reach});V.thin=r.thin,c.add(V.group);let q=Kl({data:l,buf:h,uniforms:F,leaf:D,leafN:T,lawn:w,high:S,count:r.grass,span:r.grass*.12});c.add(q);let K=Zr(5),st=l.lanes.concat(eg()),ht=th(F,tg,K),Mt=eh(F,st,K,e==="low"?.5:1),J=jl(F),Z=Jl(F),R=Wr(F,l.ports,Zr(9),e==="low"?.5:1);c.add(R.group,ht,Mt.group,J.group,Ql(J.river,l.pond),Z);let lt=ih({solids:l.solids,H:x,w:E.w,h:E.h,x0:E.x0,z0:E.z0}),Y=oh({data:l,buf:h,uniforms:F,ground:lt,rnd:Zr(41),crowd:r.crowd});c.add(Y.group);let W=nh(i,{samples:r.samples,light:r.light}),dt=new Ns,At=new kt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ut=[];function M($,gt,yt,vt,Lt,Rt){return $.left=$.bottom=-yt,$.right=$.top=yt,$.near=0,$.far=Lt*2,$.position.copy(gt).addScaledVector(vt,Lt),$.up.set(0,1,0),$.lookAt(gt),$.updateMatrixWorld(),$.updateProjectionMatrix(),new kt().multiplyMatrices(At,$.projectionMatrix).multiply($.matrixWorldInverse).premultiply(new kt().makeTranslation(0,0,-Rt))}let y=($,gt,yt=!0)=>{let vt=c.children.map(Lt=>Lt.visible);c.children.forEach(Lt=>{Lt.visible=$.includes(Lt)}),i.setRenderTarget(gt),i.autoClear=!1,yt&&i.clear(),i.render(c,dt),i.setRenderTarget(null),c.children.forEach((Lt,Rt)=>{Lt.visible=vt[Rt]})};function O(){let $=F.uSun.value,gt=$.y<.3;j.children.forEach(vt=>{vt.material=vt.userData.dep,vt.frustumCulled=!1}),V.group.children.forEach(vt=>{vt.material=vt.userData.dep});let yt=gt?[a([-48,6,-12]),128]:[a([-52,8,-8]),124];F.uShM0.value.copy(M(dt,yt[0],yt[1],$,520,16e-5)),V.forShade({x0:-230,x1:130,z0:-260,z1:190},0),y([j,V.group],H[0]),F.uShM1.value.copy(M(dt,a([40,40,-120]),430,$,900,5e-4)),V.forShade({x0:-400,x1:500,z0:-600,z1:500},1),y([j,V.group],H[1]),j.children.forEach(vt=>{vt.material=vt.userData.mat,vt.frustumCulled=!0}),V.group.children.forEach(vt=>{vt.material=vt.userData.mat})}let it=null,rt=n,ct=a(),bt=($,gt)=>{let yt=k&&$.z<-240&&Math.abs($.x+72)<50,vt=yt?l.hall.grid:l.grid,Lt=(yt?l.hall:l).probes[gt],Rt=Math.min(vt.nx-1,Math.max(0,Math.round(($.x-vt.x0)/3))),Gt=Math.min(vt.ny-1,Math.max(1,Math.round(($.y-vt.y0)/3))),X=Math.min(vt.nz-1,Math.max(0,Math.round(($.z-vt.z0)/3))),Et=Lt.o+(X*vt.ny*vt.nx+Gt*vt.nx+Rt)*4,ft=_t=>(_t/255)**2;return(ft(xt[Et])*.3+ft(xt[Et+1])*.6+ft(xt[Et+2])*.1)*Lt.r},xt=new Uint8Array(h),St={},Ft=0,wt={scene:c,data:l,U:F,plants:V,hall:k,wing:Q,traffic:Mt,post:W,Q:r,city:ht,grass:q,still:j,solidTris:ot,extras:ut,ground:lt,people:Y,cargo:R,sunMaps:O,atlas:nt,get hour(){return rt},get L(){return it},heights:x,async setHour($){Ft=0;let gt=ql[$],yt=await z($);if(rt=$,it=gt,F.uSun.value.set(...gt.sun).normalize(),F.uSunC.value.set(...gt.sunC).multiplyScalar(gt.sunE),F.uFogSky.value.set(...gt.fog.sky),F.uFogSun.value.set(...gt.fog.sun),F.uFog.value.set(gt.fog.a,1/gt.fog.h,gt.night,gt.lampE),F.uSky.value=yt.sky,F.uAir.value=yt.air,F.uAirR.value.x=l.probes[$].r*gt.amb,Q&&(Q.own.uLM.value=yt.wing,Q.own.uLMR.value=l.wing.lm[$]*gt.amb*($==="day"?1.3:1)),k){let vt=gt.hall;F.uAirH.value=yt.airH,F.uAirHR.value=l.hall.probes[$].r*vt.amb*vt.leaf,F.uHallF.value.set(...vt.air),k.own.uLM.value=yt.hall,k.own.uLMR.value=l.hall.lm[$]*vt.amb,k.own.uDay.value.set(...vt.day),k.beam.value.set(...vt.beam)}B.uLM.value=yt.lm,B.uLMR.value=l.lm[$]*gt.amb,O()},nearShade($,gt=ut,yt=40){if(gt=gt.concat(Y.meshes).filter(Rt=>Rt.visible),!gt.length){F.uShOn.value.z=0;return}let vt=gt.map(Rt=>Rt.material);gt.forEach(Rt=>{Rt.material=Rt.userData.dep}),F.uShM2.value.copy(M(dt,$,yt,F.uSun.value,90,3e-4));let Lt=c.children.filter(Rt=>gt.some(Gt=>{let X=Gt;for(;X.parent&&X.parent!==c;)X=X.parent;return X===Rt}));y(Lt,H[2]),gt.forEach((Rt,Gt)=>{Rt.material=vt[Gt]}),F.uShOn.value.z=1},frame($,gt,yt,vt=null){F.uTime.value=gt,F.uEye.value.copy($.position),$.updateMatrixWorld(),V.update($,gt),R.step(gt,$),Q&&Q.step(gt,$),Y.update($,gt);{let Gt=St[rt]||=(()=>{let Et=[];for(let ft=0;ft<400;ft++)Et.push(bt({x:-130+ft%20*7,y:4+ft%3*7,z:-100+Math.floor(ft/20)*10},rt));return Et.sort((ft,_t)=>ft-_t),Et[260]})(),X=Math.min(1.9,Math.max(.85,(Gt/Math.max(.001,bt($.position,rt)))**it.eye));Ft=Ft?Ft+(X-Ft)*(1-Math.exp(-(yt||9)*1.6)):X}wt.nearShade($.getWorldDirection(ct).setY(0).normalize().multiplyScalar(26).add($.position)),yt&&Mt.step(yt);let Lt=0,Rt=0;k&&(k.ships.step(gt,$),k.reflect(i,c,$,W.target.width,W.target.height,[j,V.group,q,ht,Mt.group,J.group,Z,R.group,k.glass,...Q?[Q.group]:[]])&&(Lt=i.info.render.calls,Rt=i.info.render.triangles,i.info.autoReset===!1&&(Lt=Rt=0))),i.setRenderTarget(W.target),i.autoClear=!1,i.clear(),i.render(c,$),wt.calls=i.info.render.calls+Lt,wt.tris=i.info.render.triangles+Rt,W.draw(it,F.uSun.value,$,gt,vt,Ft)},memory(){let $=1.3333333333333333;return{surfaces:r.tex**2*4*10*2*$,leaves:_*_*8*$,hall:k?k.memory():0,light:Object.keys(U).length*((2048*2048+(k?(e==="low"?1024:2048)**2:0)+(Q?(e==="high"?2048:1024)**2:0))*4+2048*1024*4*$),sun:(r.shadow[0]**2+r.shadow[1]**2+r.near**2)*5,shapes:l.bytes+V.kinds.reduce((gt,yt)=>gt+yt.sets.length*yt.n*24,0),screen:W.memory()}}};return s("light"),await wt.setHour(n),wt}function eg(){let i=[],t=(e,n,s)=>{let r=[];for(let c=0;c<e.length-1;c++)for(let a=0;a<12;a++){let l=a/12;r.push(e[c].map((h,f)=>h+(e[c+1][f]-h)*l))}i.push({p:r,v:n,gap:s,air:1})};for(let[e,n,s]of[[0,0,1],[9,6,1],[-14,14,-1]]){let r=[[430+e,96+n,520],[62+e,88+n,120],[58+e,84+n,-160],[140+e,92+n,-480],[620+e,120+n,-1500]];t(s>0?r:r.reverse(),34,34)}for(let[e,n]of[[0,1],[9,-1]]){let s=[[-1500,150+e,-700],[-500,130+e,-420],[-60,124+e,-330],[500,150+e,-260],[1500,200+e,100]];t(n>0?s:s.reverse(),42,42)}return i}var xn={y:.19,z:2.66},Ci={x:1.62,y:1.05,z:2.46};var li={v:29,t:.34,wind:.078,chain:.17,turn:1.5},En={g:9.81,low:4.6,high:9.4,press:.09,cut:.16,vmax:40},Kr={v:1.7,t:.42,down:2.6},_s={r:.32,tall:1.8,step:.55},ng=.34,ig=1.3,sg=.16,{clamp:He}=Vr,yn=(i,t,e)=>i+(t-i)*e,je=(i,t,e)=>(e=He((e-i)/(t-i),0,1),e*e*(3-2*e)),ke=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gs=(i=0,t=0,e=0)=>new G(i,t,e),Jr=Gs(0,1,0),uh=Math.PI/2,jr={out:1,deck:1.52,off:1.76,v:5.2,vy:3.7};function fh({rig:i,ship:t,land:e,hatch:n,fx:s,snd:r,input:c}){let a=Gs(),l=Gs(),h=Gs(),f=new jt,m=new jt,p=new Ue,d=i.root,o={mode:"off",t:0,time:0,m:"gait",mt:0,p:Gs(),y:0,vx:0,vz:0,vy:0,yaw:0,cyaw:0,look:[0,0],idle:0,cd:0,next:null,dir:0,land:0,landT:.1,airDash:1,sprint:!1,air:!1,pu:!1,pd:!1,bufU:0,bufD:0,jet:[0,0],jup:0,boost:0,skid:0,sk0:0,sd:0,dashK:0,gT:0,sp:0,shake:0,kick:0,onShip:!1,onRoof:!1,wet:!1,soft:0,out:0,held:0,hung:0,hang:0,fall:0,far:0,go:null,f:0,f2:0,x:0,hop:0,big:0,dip:0,move:!1},b=(B,j,ot,at)=>at.set(B,j,ot).applyQuaternion(t.q).add(t.p),v=(B,j,ot,at)=>at.set(B,j,ot).sub(t.p).applyQuaternion(m.copy(t.q).invert()),u=(B,j,ot,at,k=0)=>{b(B,j,ot,d.position),f.setFromEuler(p.set(0,at,0)),d.quaternion.copy(t.q).multiply(f),k&&(l.set(0,0,1).applyQuaternion(d.quaternion),f.setFromEuler(p.set(0,Math.atan2(l.x,l.z),0)),d.quaternion.slerp(f,k))},I=()=>(l.set(0,0,1).applyQuaternion(t.q),Math.atan2(l.x,l.z));function P(){o.mode="leave",o.t=o.out=0,o.f=0,o.f2=0,o.soft=0,n.st.to=1,r.hatch(),o.look=[0,0],o.leap=!1,i.s.side=1,o.vx=o.vz=o.vy=0,o.jet[0]=o.jet[1]=0,o.cyaw=I()+Math.PI-.42}let _=()=>{o.leap=!0};function D(){let B=d.position;o.p.set(B.x,0,B.z),o.y=B.y,l.set(1,0,.35).applyQuaternion(t.q),o.vx=l.x*jr.v,o.vz=l.z*jr.v,o.vy=jr.vy,o.yaw=Math.atan2(o.vx,o.vz),o.m="air",o.mt=0,o.hop=1,o.big=0,o.airDash=1,T(),o.soft=1,r.jump(.5),o.boost=.7}function T(){o.mode="walk",o.t=0,d.quaternion.setFromAxisAngle(Jr,o.yaw),o.look=[0,0],o.idle=0,o.pu=c.up,o.pd=c.dash,o.skid=0}function w(B){o.leap&&o.t>.7&&(B*=2.3),o.t+=B,o.out+=B;let j=o.t,ot=jr;if(o.jet[0]=o.jet[1]=0,j<ot.out){u(0,xn.y,xn.z,0),i.pose({mode:"sit",look:[.7*je(.4,.9,j),0]},B);return}if(j<ot.deck){let at=(j-ot.out)/(ot.deck-ot.out),k=yn(xn.y,Ci.y,at)+4*.8*at*(1-at);u(yn(0,Ci.x,je(.05,1,at)),k,yn(xn.z,Ci.z,at),uh*je(0,.8,at)),i.pose({mode:"vault",blend:.16},B),o.jet[0]=.5*(1-at),o.f=0;return}if(o.f||(o.f=1,r.clank(.7)),j<ot.off){let at=(j-ot.deck)/(ot.off-ot.deck);u(Ci.x,Ci.y,Ci.z,uh-.33*at),i.pose({mode:"crouch",k:je(0,.8,at),blend:.09},B),o.jet[0]=.35*at;return}D()}function E(B,j,ot){let at=e.height(B,j);o.wet=e.wet(B,j),o.wet&&(at+=ng),o.onShip=o.onRoof=!1;let k=e.roof(B,j);k>at&&ot>k-_s.step&&(at=k,o.onRoof=!0,o.wet=!1),v(B,ot,j,h);let Q=t.deck(h.x,h.z);return Q>-5&&Math.abs(h.y-Q)<6&&(b(h.x,Q,h.z,a),ot>a.y-.5&&a.y>at)?(o.onShip=!0,o.onRoof=o.wet=!1,a.y):at}let x=(B,j,ot)=>{if(v(B,ot,j,h),Math.abs(h.x)>=1.55||h.z<=-8.2||h.z>=7.4)return!1;let at=t.deck(h.x,h.z);return h.y<at-.45&&h.y+_s.tall>-.9},g=()=>!o.onShip&&!o.onRoof;function S(B){o.m="wind",o.mt=0,o.dir=B,o.next="dash",i.s.side=-i.s.side}function U(B){let j=o.soft;o.soft=0;let ot=j?.86:He((B-3)/14,0,1);if(o.airDash=1,o.vy=0,d.position.set(o.p.x,o.y,o.p.z),o.onShip||o.onRoof?r.clank(.4+ot):r.thud(j?.4:.25+.9*ot),s.blast(d.position,null,.35+.65*ot,1.8+4.2*ot),ot>.35&&!j&&g()&&!o.wet&&s.scar(o.p.x,o.p.z,.9+1*ot,0),o.shake=Math.max(o.shake,(j?.2:.55)*ot),o.kick=.1*ot,o.dip=.25+1.1*ot,o.land=ot,!j&&ot<.62&&o.sp>(o.move?2.5:4.5)){o.m="gait",o.mt=0;return}o.landT=ot<.12?.06:.14+.62*ot,o.fall=o.held=0,ot>.5&&!j&&(a.copy(d.position),a.y+=.12,s.ring(a,Jr,1.6+2.2*ot,.8),s.split(d.position,o.yaw,ot,8)),o.m="land",o.mt=0,i.s.side=-i.s.side}let A=2.5,C=(B,j)=>{let ot=i.s.feet[B],at=Math.sin(o.yaw),k=Math.cos(o.yaw);return j.set(o.p.x+k*ot.x+at*(ot.z+.03),o.y,o.p.z-at*ot.x+k*(ot.z+.03))};function z(B){let j=c;o.t+=B,o.mt+=B,o.idle+=B,o.cd-=B;let ot=Math.min(1,Math.hypot(j.x,j.y)),at=o.cyaw+o.look[0],k=ot>.06,Q=k?at-Math.atan2(j.x,j.y):o.yaw;o.move=k,o.dip*=Math.exp(-B*8);let V=j.up&&!o.pu,q=j.dash&&!o.pd;o.pu=j.up,o.pd=j.dash,q&&(o.bufD=.16),V&&(o.bufU=.14),o.bufD-=B,o.bufU-=B;let K=Math.hypot(o.vx,o.vz),st="stand",ht={},Mt=0,J=0,Z=K>.2?Math.atan2(o.vx,o.vz):o.yaw,R=o.m!=="air"&&!((o.m==="dash"||o.m==="wind")&&o.air);o.jet[0]=o.jet[1]=0,o.jup=0;let lt=(bt,xt,St)=>{Mt=bt-o.vx,J=xt-o.vz;let Ft=Math.hypot(Mt,J),wt=St*B;Ft>wt&&(Mt*=wt/Ft,J*=wt/Ft),o.vx+=Mt,o.vz+=J,Mt/=B,J/=B};if(o.bufD>0&&o.m!=="wind"&&(o.m!=="dash"||o.mt>li.chain)&&(R||o.airDash>0)&&o.cd<=0&&(o.bufD=0,o.air=!R,o.air&&(o.airDash=0),S(Q)),o.bufU>0&&R&&o.m!=="wind"&&(o.bufU=0,o.m="wind",o.next="jump",o.mt=0,o.air=!1),o.m==="wind"){o.yaw+=ke((o.next==="dash"?o.dir:k?Q:o.yaw)-o.yaw)*(1-Math.exp(-B*45));let bt=Math.min(1,o.mt/En.press);if(o.next==="dash"&&o.air&&(o.hang=1),K>A?(st="gait",o.dip=Math.max(o.dip,.7*bt),ht={v:K,dip:o.dip}):(st="crouch",ht={k:.4+.6*bt,blend:.09}),o.next==="dash")if(st="coil",ht={blend:.045},o.air)o.vy=Math.max(o.vy,0);else{K>12&&o.mt<=B*1.5&&(s.scar(o.p.x,o.p.z,1.9,Z),s.blast(d.position,Z,.7,7),r.skid(.7));let St=Math.exp(-B*26);o.vx*=St,o.vz*=St}let xt=He((o.mt-.045)/(En.press-.045),0,1);if(o.next==="dash"?o.mt>=li.wind:o.mt>=.045&&(!j.up||xt>=1)){o.mt=0;let St=Math.sin(o.dir),Ft=Math.cos(o.dir);o.next==="dash"?(o.m="dash",o.x=0,o.yaw=o.dir,o.vx=St*li.v,o.vz=Ft*li.v,o.cd=.02,r.dash(),o.shake=Math.max(o.shake,.38),o.kick=.07,o.boost=1,s.launch(d.position,o.dir,o.air),a.copy(d.position),a.y+=.95,l.set(St,0,Ft),s.ring(a,l,o.air?2.5:2,1),s.streak(a,1,!0),o.air||s.split(d.position,o.dir,.9,9),o.fall=0,o.held=0,!o.air&&g()&&!o.wet&&s.scar(o.p.x-St*.35,o.p.z-Ft*.35,1.5,o.dir)):(o.m="air",o.hop=1,o.vy=yn(En.low,En.high,xt),o.big=xt,o.held=xt>=1?1:0,o.hung=0,o.fall=0,i.s.side=K>A?i.s.ph<.5?-1:1:-i.s.side,r.jump(xt),s.blast(d.position,null,.15+.4*xt,1.4+1.8*xt),xt>.5&&(s.split(d.position,o.yaw,.7,7),o.shake=Math.max(o.shake,.2)))}}if(o.m!=="air"&&!(o.m==="wind"&&o.air)&&(o.hang=0),o.m==="dash"){o.x=o.mt/li.t,k&&(o.dir+=He(ke(Q-o.dir),-li.turn*B,li.turn*B));let bt=li.v*(1-(j.dash?.3:.42)*je(.45,1,o.x));o.vx=Math.sin(o.dir)*bt,o.vz=Math.cos(o.dir)*bt,o.yaw=o.dir,o.jet[0]=.85,o.jet[1]=.7,st="dash",ht={x:Math.min(1,o.x),blend:.045},o.air&&(o.vy=0),o.air||s.wake(d.position,o.dir,1-.5*o.x,o.wet),a.copy(d.position),a.y+=.95,s.streak(a,1-.6*o.x),o.x>=1&&(o.m=o.air?"air":"gait",o.mt=0,o.hop=0,o.vy=0,o.air=!1)}else if(o.m==="air"){o.held&&!j.up&&(o.mt<En.cut&&(o.vy*=.72),o.held=0,o.hung&&(o.fall=1));let bt=o.held&&o.hung<Kr.t&&Math.abs(o.vy)<Kr.v;if(o.hang=0,bt){o.hung+=B,o.hang=1,o.vy*=Math.exp(-B*11),o.jet[0]=.35,o.jet[1]=.25;let St=Math.exp(-B*2.2);o.vx*=St,o.vz*=St,o.hung>=Kr.t&&(o.held=0,o.fall=1)}o.vy=Math.max(-En.vmax,o.vy-En.g*(bt?0:o.fall?Kr.down:1)*B);{let St=Math.exp(-sg*B);o.vx*=St,o.vz*=St}if(k){let St=Math.max(on*.7*ot,Math.min(K,22));lt(Math.sin(Q)*St,Math.cos(Q)*St,13),o.yaw+=ke(Z-o.yaw)*(1-Math.exp(-B*6))}if(o.soft){let St=o.y-(o.g??o.y);if(o.out+=B,o.vy<0&&St<1.5&&(o.jet[0]=o.jet[1]=1,o.jup=0,o.vy+=(-(2.4+2.2*St)-o.vy)*(1-Math.exp(-B*15)),!k)){let Ft=Math.exp(-B*5);o.vx*=Ft,o.vz*=Ft}}o.vy<(o.fall?-17:-10)&&o.y-e.height(o.p.x,o.p.z)<.5*(o.vy*o.vy-81)/45&&(o.jet[0]=o.jet[1]=1,o.vy+=(45+En.g)*B);let xt=Math.max(0,o.y-(o.g??o.y));st="air",ht={vy:o.vy,v:K,big:o.hop?o.big:0,e:o.hop*je(.34,.1,o.mt),tg:(o.vy+Math.sqrt(o.vy*o.vy+2*En.g*xt))/En.g,blend:.1}}else if(o.m==="land"){let bt=1-o.mt/o.landT;k?(o.mt>.05*o.land&&lt(Math.sin(Q)*on*ot,Math.cos(Q)*on*ot,60),o.mt>.05+.05*o.land&&(o.m="gait",o.mt=0,o.dip=Math.max(o.dip,o.land))):lt(0,0,45),st="land",ht={k:o.land*je(0,.74,bt),blend:.055},o.mt>=o.landT&&(o.m="gait",o.mt=0)}if(o.m==="gait"&&st==="stand"){o.sprint=j.dash&&k&&ot>.5;let bt=k&&K>5&&Math.cos(ke(Q-Z))<-.25,xt=o.sprint?fc:k?j.slow?1.5*ot:ot<.6?yn(.9,2.4,(ot-.06)/.54):yn(3.4,on,(ot-.6)/.4):0;if(o.wet)o.skid=0,lt(k?Math.sin(Q)*on*1.4*ot:0,k?Math.cos(Q)*on*1.4*ot:0,k?30:16),o.yaw+=ke((k?Q:o.yaw)-o.yaw)*(1-Math.exp(-B*8)),o.jet[0]=.62,o.jet[1]=.8,st="glide",ht={v:Math.hypot(o.vx,o.vz)*.7,blend:.22},o.gT+=B,o.gT>.07&&(o.gT=0,s.spray(d.position,.5+K*.05));else if(!k&&K>4.5||bt||o.skid){if(o.skid||(o.skid=1,o.sk0=Math.max(K,6),i.s.side=-i.s.side,o.sd=Z,r.skid(He(K/18,.2,1))),lt(0,0,K>12?52:34),K=Math.hypot(o.vx,o.vz),o.yaw+=ke(o.sd-o.yaw)*(1-Math.exp(-B*20)),st="skid",o.jup=1,o.jet[0]=.6*je(10,20,K),ht={k:He(K/9,.25,1)*He((o.sk0-3)/14,.3,1),blend:.09},(K<(k?3:.6)||k&&!bt&&Math.cos(ke(Q-Z))>.3)&&(o.skid=0),o.gT+=K*B,o.gT>.3){o.gT=0;for(let St of["L","R"])C(St,a),g()&&s.scar(a.x,a.z,.5,o.sd,.6),s.blast(a,o.sd,.1+.02*K,1.2+K*.42)}}else{let St=K>3?Math.abs(ke(Q-Z)):0;lt(k?Math.sin(Q)*xt:0,k?Math.cos(Q)*xt:0,K>xt+.5&&k?22:K>on-.5?26+14*St:k?K<3?34:40+30*St:K<3?13:30);let Ft=Math.hypot(o.vx,o.vz);o.yaw+=ke((k?Ft>1.5?Math.atan2(o.vx,o.vz):Q:o.yaw)-o.yaw)*(1-Math.exp(-B*16)),Ft>.25?(st="gait",ht={v:Ft,dip:o.dip,blend:.13}):(o.vx=o.vz=0,ht={blend:.36})}}else o.m!=="gait"&&(o.skid=0);if(!N(B))return;K=Math.hypot(o.vx,o.vz),o.sp=K,o.dashK+=((o.m==="dash"?1:0)-o.dashK)*(1-Math.exp(-B*(o.m==="dash"?9:3.5)));let Y=o.p.x,W=o.p.z;d.position.set(Y,o.y,W),d.quaternion.setFromAxisAngle(Jr,o.yaw);let dt=Math.sin(o.yaw),At=Math.cos(o.yaw),ut=Mt*At-J*dt,M=Mt*dt+J*At,y=ke(at-o.yaw),O=Math.abs(y)<1.9?He(y,-.8,.8):0,it=o.onShip||o.onRoof||o.wet,rt=it?()=>0:(bt,xt)=>He(e.height(Y+At*bt+dt*xt,W-dt*bt+At*xt)-o.y,-.22,.22);if(i.pose({mode:st,v:K,look:[st==="dash"||st==="skid"?0:O*.7,0],lean:[He(ut*.0085,-.42,.42),He(M*.0075,-.22,.32)],ground:rt,...ht},B),i.s.step){let bt=i.s.step>0?"L":"R";if(C(bt,a),o.onShip)r.clank(.12);else{let xt=He(K/on,0,1.6);r.step(.45+.6*xt,o.onRoof),s.step(a,o.yaw,xt,bt,o.onRoof)}}o.idle>1.1&&K>1&&j.y>-.5&&(o.look[0]+=ke(o.yaw-at)*(1-Math.exp(-B*(K>4?1.5:.8))),o.look[1]*=Math.exp(-B*.6));let ct=Math.hypot(Y-t.p.x,W-t.p.z);if(o.far=ct,o.go=ct<17?"leap":ct>45&&Math.abs(ke(Math.atan2(t.p.x-Y,t.p.z-W)-at))>.6?"turn":null,o.turn>0){let bt=ke(Math.atan2(t.p.x-Y,t.p.z-W)-o.cyaw-o.look[0]),xt=1-Math.exp(-B*7);o.look[0]+=bt*xt,o.look[1]*=1-xt,o.idle=0,o.turn=Math.abs(bt)<.03?0:o.turn-B}}function N(B){let j=Math.hypot(o.vx,o.vz)*B,ot=Math.max(1,Math.ceil(j/.25)),at=B/ot;for(let V=0;V<ot;V++){let q=o.p.x,K=o.p.z,st=q+o.vx*at,ht=K+o.vz*at,Mt=!1;!x(q,K,o.y)&&x(st,ht,o.y)&&(x(st,K,o.y)?x(q,ht,o.y)?(st=q,ht=K,o.vx=o.vz=0):(st=q,o.vx=0):(ht=K,o.vz=0),Mt=!0);let J=e.push(st,ht,o.y,_s);if(J){st=J.x,ht=J.z;let lt=o.vx*J.nx+o.vz*J.nz;lt<0&&(o.vx-=J.nx*lt,o.vz-=J.nz*lt,lt<-8&&(Mt=!0)),J.stuck&&(st=q,ht=K)}Mt&&o.m==="dash"&&(o.m=o.air?"air":"gait",o.mt=0,o.air=!1,o.vy=0,o.shake=Math.max(o.shake,.3),r.thud(.5));let Z=E(st,ht,o.y),R=Math.hypot(st-q,ht-K);o.m!=="air"&&!o.onShip&&!o.onRoof&&Z>o.y-.1&&R>1e-5&&(e.height(q+(st-q)/R*.5,K+(ht-K)/R*.5)-e.height(q,K))/.5>ig&&(st=q,ht=K,Z=E(st,ht,o.y),o.vx*=.2,o.vz*=.2),o.p.set(st,0,ht),o.g=Z}let k=o.g;if(o.m==="air"||(o.m==="dash"||o.m==="wind")&&o.air){if(o.y+=o.vy*B,o.y<=k&&(o.y=k,o.m==="air"?U(-o.vy):o.air=!1),v(o.p.x,o.y,o.p.z,h),o.m==="air"&&o.vy<0&&Math.abs(h.x)<.95&&h.z>1.7&&h.z<3.7&&h.y<3.2&&h.y>1.2)return H(!0),!1}else k<o.y-.55?(o.m="air",o.mt=0,o.hop=0,o.vy=0):o.y+=(k-o.y)*(1-Math.exp(-B*(k>o.y?34:26)));return!0}function H(B=!1){return o.mode!=="walk"?!1:(o.mode="board",o.t=0,o.f=o.f2=0,o.soft=0,v(d.position.x,d.position.y,d.position.z,h),o.from=h.clone(),o.fy=ke(o.yaw-I()),o.dur=He(Math.hypot(h.x,h.z-xn.z)/12,.62,1.25),o.pre=B||o.m==="air"?0:.1,o.vx=o.vz=o.sp=0,o.m="gait",o.dashK=0,o.go=null,n.st.to=1,!0)}function F(B){o.t+=B;let j=o.t,ot=o.from,at=Math.atan2(-ot.x,xn.z-ot.z);if(o.jet[0]=o.jet[1]=0,o.jup=0,j<o.pre){u(ot.x,ot.y,ot.z,o.fy+ke(at-o.fy)*je(0,.8,j/o.pre),1),i.pose({mode:"crouch",k:1,blend:.07},B);return}j-=o.pre,o.f||(o.f=1,o.boost=1,o.shake=Math.max(o.shake,.3),r.jump(1),r.dash(),a.copy(d.position),s.streak(a,.9,!0),ot.y<-1.2&&(s.blast(d.position,null,.8,6),s.split(d.position,d.rotation.y,.9,9),a.y+=.15,s.ring(a,Jr,3.4,1)));let k=He(j/o.dur,0,1),Q=k+.62*Math.sin(2*Math.PI*k)/(2*Math.PI);if(k<1){let V=(ot.y<0?2.1:.9)+(ot.z<1.2?2.2:0),q=yn(ot.y,xn.y,Q)+4*V*Q*(1-Q)+1.05*je(.55,.8,Q)*(1-je(.86,1,Q));u(yn(ot.x,0,Q),q,yn(ot.z,xn.z,1-(1-Q)**2.2),at*(1-je(.45,.95,Q)),1-Q),i.pose(Q<.66?{mode:"air",vy:yn(9,-1,Q/.66),v:Q<.3?0:3,big:1,e:je(.3,.08,j),tg:9,blend:.1}:{mode:"vault",blend:.18},B),o.jet[0]=o.jet[1]=Q<.35?1:yn(.45,.1,Q),Q<.5&&(a.copy(d.position),a.y+=.9,s.streak(a,.9-Q));return}u(0,xn.y,xn.z,0),i.pose({mode:"sit",blend:.22},B),o.f2||(o.f2=1,r.clank(.6),r.hatch(),n.st.to=0),j-o.dur>.55&&(o.f2=0,o.mode="in")}function nt(B){B=Math.min(B,.05),B>0&&(o.time+=B,o.shake*=Math.exp(-B*7),o.kick*=Math.exp(-B*9),o.boost*=Math.exp(-B*11),o.mode==="leave"?w(B):o.mode==="walk"?z(B):o.mode==="board"&&F(B),i.tail.step(d,B,o.mode==="walk"?o.g??null:null),n.step())}return{S:o,land:e,step:nt,leave:P,leap:_,board:H,turn(){o.turn=1},look(B,j){o.look[0]+=B,o.look[1]=He(o.look[1]+j,-.55,1.1),o.idle=0,o.turn=0},L2W:b,W2L:v,shipYaw:I}}var{clamp:dh}=Vr,qn=(i,t,e)=>i+(t-i)*e,Pi=(i,t,e)=>(e=dh((e-i)/(t-i),0,1),e*e*(3-2*e)),rg=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xn={far:3.4,farTall:4.4,side:.62,up:1.38,pitch:.1,fov:50,fovTall:62},Qr={yaw:1.15,near:2.7,nearTall:3.7,pitch:-.1};function ph({walker:i,ship:t,land:e,calm:n=!1}){let s=i.S,r=()=>new G,c=r(),a=r(),l=r(),h=r(),f=r(),m=r(),p=r(),d=r(),o=r(),b=new G(0,1,0),v=new jt,u=new jt,I=new kt,P=!1,_=null,D="off",T=Xn.fov,w=Xn.far,E=0,x=(C,z,N)=>N.setFromRotationMatrix(I.lookAt(C,z,b)),g=(C,z,N,H)=>{let F=Math.max(e.height(z,N),S(z,C,N))+H;return C<F?F:C},S=(C,z,N)=>{let H=e.roof(C,N);return H<z+3?H:-1/0},U={pos:c,q:v,get fov(){return T},begin(C){_=C?{pos:C.pos.clone(),q:C.q.clone(),fov:C.fov,t:0,dur:.9}:null,P=!1,D="off"},update(C,z,N){let H=s.mode==="walk"&&s.soft?"leave":s.mode;H!==D&&(D!=="off"&&P&&(_={pos:c.clone(),q:v.clone(),fov:T,t:0,dur:H==="walk"?.85:.45}),D=H);let F=N?1.45:1,nt=N?Xn.fovTall:Xn.fov,B=nt;if(H!=="walk"){let at=H==="leave",k=at?Pi(.9,1.75,s.out):0;at?i.L2W(qn(2.7,10.8,k)*F,qn(3.15,.35,k),2.4+(qn(5.3,7.4,k)-2.4)*F,c):i.L2W(5.6*F,3.7*F,2.4+6.2*F,c),c.y=g(c.y,c.x,c.z,.55),m.copy(z.position),m.y+=1,i.L2W(.15,1.35,2.45,a),a.lerp(m,at?s.soft?.97:.25+.6*k:.5+.35*(1-Pi(.3,.9,s.t))),at&&(P||o.copy(a),a.copy(o.lerp(a,1-Math.exp(-C*9)))),x(c,a,v),P=!0,B=N?56:qn(50,44,k)}else{let at=s.sp,k=E+=((s.hang&&!n?1:0)-E)*(1-Math.exp(-C*(s.hang?10:s.m==="dash"?9:5))),Q=s.cyaw+s.look[0]+Qr.yaw*k,V=dh(Xn.pitch+Qr.pitch*k+s.look[1]*.85,-1.05,1.25);l.set(Math.sin(Q)*Math.cos(V),-Math.sin(V),Math.cos(Q)*Math.cos(V)),h.set(-Math.cos(Q),0,Math.sin(Q));let q=z.position;P||d.copy(q);let K=1-Math.exp(-C*(s.m==="dash"?7:13)),st=1-Math.exp(-C*9);d.x+=(q.x-d.x)*K,d.z+=(q.z-d.z)*K,d.y+=(q.y-d.y)*st;{let J=q.x-d.x,Z=q.z-d.z,R=Math.hypot(J,Z),lt=1.7;R>lt&&(d.x=q.x-J/R*lt,d.z=q.z-Z/R*lt);let Y=q.y-d.y;Math.abs(Y)>1.5&&(d.y=q.y-Math.sign(Y)*1.5)}let ht=(N?Xn.farTall:Xn.far)+.45*Pi(4,10,at)+.5*s.dashK;ht=qn(ht,N?Qr.nearTall:Qr.near,k),V<0&&(ht=qn(ht,2.6,Pi(0,-.9,V))),f.set(d.x,d.y+Xn.up-.35*k-s.kick*2.2-.18*s.dashK,d.z).addScaledVector(h,(N?.25:Xn.side)*(1-k)),ht=A(f,l,ht),w=ht<w?ht:w+(ht-w)*(1-Math.exp(-C*5)),c.copy(f).addScaledVector(l,-w),c.y+=.1;{let J=i.W2L(c.x,c.y,c.z,p),Z=Math.max(6.4-Math.abs(J.x),Math.abs(J.x)-7.5,0),R=Math.max(-8.3-J.z,J.z+3.6,0),lt=1-Pi(.2,2.2,Math.hypot(Z,R));lt>0&&J.y>-1.2&&J.y<3.4&&(c.y+=(-1.2-J.y)*lt)}let Mt=c.y;c.y=g(Mt,c.x,c.z,.28),a.copy(c).addScaledVector(l,10),a.y-=Math.min(14,(c.y-Mt)*9/Math.max(1,w)),x(c,a,v),P=!0,B=nt+4*Pi(4,10,at)+10*s.dashK}if(T=B,_){_.t+=C;let at=Pi(0,1,_.t/_.dur);if(at>=1)_=null;else{let k=t.p,Q=Math.hypot(_.pos.x-k.x,_.pos.z-k.z),V=Math.hypot(c.x-k.x,c.z-k.z),q=Math.atan2(_.pos.x-k.x,_.pos.z-k.z),K=Math.atan2(c.x-k.x,c.z-k.z),st=qn(Q,V,at),ht=q+rg(K-q)*at,Mt=qn(_.pos.y,c.y,at);u.copy(v),c.set(k.x+Math.sin(ht)*st,Mt,k.z+Math.cos(ht)*st),c.y=g(c.y,c.x,c.z,.4),v.copy(_.q).slerp(u,at),T=qn(_.fov,T,at)}}let j=s.shake,ot=at=>Math.sin(s.time*at)*.6+Math.sin(s.time*at*1.73+1)*.4;return c.x+=j*.03*ot(47),c.y+=j*.03*ot(53),v.multiply(u.setFromAxisAngle(a.set(0,0,1),j*.02*ot(31))),U}};function A(C,z,N){for(let H=.6;H<=N;H+=.3){let F=C.x-z.x*H,nt=C.y-z.y*H,B=C.z-z.z*H;if(e.push(F,B,nt,{r:.22,tall:.2,step:0}))return Math.max(.5,H-.35)}return N}return U}var ag=`uniform mat4 projectionMatrix, viewMatrix;
`,og=i=>`#define VERT
${i?"precision highp float;":Jt}
in vec3 aP; in vec4 aN, aJ, aW, aC, aK; uniform mat4 uB[24]; out vec3 vP; ${i?"":"out vec3 vN, vAir, vR; out vec4 vC, vK;"}
void main() { mat4 m = uB[int(aJ.x + .5)] * aW.x + uB[int(aJ.y + .5)] * aW.y + uB[int(aJ.z + .5)] * aW.z + uB[int(aJ.w + .5)] * aW.w; vec4 p = m * vec4(aP, 1.); vP = p.xyz / p.w; ${i?"":"vN = mat3(m) * aN.xyz; vC = aC; vK = aK; vR = aP; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,cg=`${Jt}${he}
in vec3 vP, vN, vAir, vR; in vec4 vC, vK;
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
float bump(vec3 p, float k) { return k < .5 ? sin(p.y * 2300. + sin(p.x * 900.)) * sin((p.x + p.z) * 2300.) * .00010 + (n3(p * 90.) - .5) * .0006 : (n3(p * 300.) - .5) * .00010; }
void main() { vec3 v = uEye - vP; float d = length(v); v /= d; vec3 n = normalize(vN); float kind = floor(vK.x * 255. / 20. + .5), grime = n3(vR * 55.) * .6 + n3(vR * 170.) * .4, metal = sat(vK.z), ao = sat(vC.a), rough = clamp(vK.y * (.88 + .24 * grime), .10, 1.);
  vec3 paint = pow(clamp(vC.rgb, 0., 1.), vec3(2.2)) * (.93 + .14 * grime); float k = exp(-length(fwidth(vR)) * 1100.);
  if (k > .02) { vec3 dx = dFdx(vP), dy = dFdy(vP); float h = bump(vR, kind), hx = bump(vR + dFdx(vR), kind) - h, hy = bump(vR + dFdy(vR), kind) - h; vec3 a = cross(dy, n), b = cross(n, dx); float q = dot(dx, a); n = normalize(abs(q) * n - sign(q) * (hx * a + hy * b) * k); }
  vec3 r = reflect(-v, n); float sh = shade(vP + n * .02, n * .3), nl = sat(dot(n, uSun)), nv = sat(dot(n, v)); vec3 sky = skyAt(vec3(r.x, abs(r.y), r.z), rough * 7.) * (r.y < 0. ? .3 : 1.) * sat(dot(vAir, vec3(1.4)));
  if (kind > 4.5 && kind < 5.5) { float f = .06 + .74 * pow(1. - nv, 3.); outC = vec4(min(haze(vec3(.004) * vAir + sky * f * 1.3 + uSunC * ggx(n, v, uSun, .10, .05) * nl * sh, vP), vec3(24.)), 1.); return; }
  vec3 f0 = mix(vec3(.04), paint, metal), dif = paint * (1. - metal) * mix(.75, 1., smoothstep(.15, .6, ao)); vec3 amb = vAir * mix(.62, 1.25, n.y * .5 + .5) * ao;
  vec3 col = dif * (amb + uSunC / PI * nl * sh * mix(ao, 1., .5)) + sky * (f0 + (1. - rough) * pow(1. - nv, 5.)) * ao + uSunC * ggx(n, v, uSun, max(rough, .16), .04) * mix(vec3(1.), paint * 14., metal) * nl * sh + amb * pow(1. - nv, 3.5) * .14 + uSunC * sh * pow(1. - nv, 4.) * pow(sat(dot(-v, uSun)), 3.) * .10;
  if (kind > 6.5) col += (kind < 7.5 ? vec3(.24, .62, 1.) * 2.0 : vec3(.45, .70, 1.) * 2.6) * mix(.6, 1.2, uFog.z);
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,mh=[1,-1].flatMap(i=>{let t=i>0?"L":"R";return[{bone:"chest",i:0,w:.05,l:1,p:[i*.072,1.132,-.128],d:[i*.074,-.99,-.1],up:[i*.093,.8,-.62]},{bone:"legF_"+t,i:1,w:.04,l:.6,p:[i*.115,.216,-.068],d:[0,-1,-.12],up:[0,.35,-.94]}]});async function gh({load:i,uniforms:t,rig:e}){let[n,s]=await Promise.all([i.json("hero.dat"),i.bytes("hero.bin")]),r=n[0],c=new se,a=(x,g,S,U,A)=>c.setAttribute(x,new $t(new g(s,S,r.v*U),U,A));a("aP",Float32Array,r.p,3),a("aN",Int8Array,r.n,4,!0),a("aJ",Uint8Array,r.j,4),a("aW",Uint8Array,r.w,4,!0),a("aC",Uint8Array,r.c,4,!0),a("aK",Uint8Array,r.k,4,!0),c.setIndex(new $t(new Uint32Array(s,r.f,r.i),1));let l=r.bones.map(()=>new kt),h=r.bones.map(x=>new kt().makeTranslation(...e.P0[x].map(g=>-g))),f={...t,uB:{value:l}},m=x=>new _e({glslVersion:ye,vertexShader:ag+og(x),fragmentShader:x?"precision mediump float; out vec4 o; void main() { o = vec4(1.); }":cg,uniforms:f,side:ae,defines:{TAPS:6}}),p=new Ht(c,m(!1));p.frustumCulled=!1,p.userData={mat:p.material,dep:m(!0)};let d=new se,o=[],b=[];for(let x=0;x<=8;x++)for(let g=0;g<12;g++){let S=g/12*6.2832,U=x/8,A=(1+.5*Math.sin(Math.min(1,U*4)*1.57))*(1-U)**.7;if(o.push(Math.cos(S)*A,Math.sin(S)*A,U),x<8){let C=x*12+g,z=x*12+(g+1)%12;b.push(C,z,C+12,z,z+12,C+12)}}d.setAttribute("position",new qt(o,3)),d.setIndex(b);let v=()=>new Be({transparent:!0,depthWrite:!1,blending:sn,side:ae,uniforms:{p:{value:0},t:{value:0}},vertexShader:"varying vec3 q; varying vec3 n; varying vec3 e; void main() { q = position; vec4 m = modelViewMatrix * vec4(position, 1.); e = m.xyz; n = normalMatrix * vec3(position.xy, .1); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform float p, t; varying vec3 q, n, e; void main() { float c = pow(abs(dot(normalize(n), normalize(e))), 2.), f = 1. - q.z; f *= f; float d = pow(.5 + .5 * cos(q.z * 26.), 6.) * exp(-q.z * 3.) * step(.05, q.z); gl_FragColor = vec4((mix(vec3(.10, .30, 1.), vec3(.75, .88, 1.), c * f) * (.15 + c) * f * 3. + vec3(1., .85, .6) * d * c * 2.) * p, 1.); }"}),u=new ve,I=mh.map(()=>{let x=new Ht(d,v());return x.visible=!1,x.frustumCulled=!1,x.matrixAutoUpdate=!1,u.add(x),x}),P=new kt,_=new G,D=new G,T=new jt,w=new G(0,0,1),E=new G;return{mesh:p,jets:u,tris:r.i/3,bytes:s.byteLength,update(x,g){e.root.updateMatrixWorld(!0),r.bones.forEach((S,U)=>l[U].multiplyMatrices(e.B[S].matrixWorld,h[U])),mh.forEach((S,U)=>{let A=I[U],C=x.jet[S.i];if(A.visible=C>.02,!A.visible)return;let z=e.B[S.bone],N=gn[S.bone][1];_.set(S.p[0]-N[0],S.p[1]-N[1],S.p[2]-N[2]).applyMatrix4(z.matrixWorld),D.fromArray(x.jup?S.up:S.d).normalize().transformDirection(z.matrixWorld);let H=S.w*(1+1.2*x.boost),F=S.l*(.35+1.15*C)*(.88+.24*Math.random())*(1+1.6*x.boost);A.matrix.compose(_,T.setFromUnitVectors(w,D),E.set(H,H,F)),A.material.uniforms.p.value=Math.min(1.6,C*(1+1.4*x.boost)),A.material.uniforms.t.value=g})}}}var ta={day:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-24,9.5,12,Math.PI+.5],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI]],dusk:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI],[-60,0,3,Math.PI+.05]]};async function vh({D:i,load:t,input:e,snd:n}){let s=$r(),r=await gh({load:t,uniforms:i.U,rig:s}),c=i.ground,a=null,h=sh(c,()=>a?a.S.y:0),f={q:new jt,p:new G(1e5,0,1e5),deck:()=>-99},m={st:{to:0},step(){}},p=lg(i.U),d=()=>{};a=fh({rig:s,ship:f,land:h,hatch:m,fx:{blast:(U,A,C,z)=>p.blast(U,A,C,z),split:(U,A,C,z)=>{p.blast(U,A+1.6,C*.5,z*.6),p.blast(U,A-1.6,C*.5,z*.6)},launch:(U,A)=>p.blast(U,A+Math.PI,.6,5),wake:(U,A,C)=>p.blast(U,A+Math.PI,.1*C,3),spray:U=>p.blast(U,null,.12,1.6),step:d,scar:d,ring:d,streak:d},snd:n,input:e});let b=a.S,v=ph({walker:a,ship:f,land:h,calm:!!(globalThis.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}),u=new Ce(50,1,.12,9e3),I=[0,0,0,0],P=new jt,_=new G(1,0,0),D=new G,T=0,w=0,E=0,x=88*Math.PI/180;function g(U,A){if(E>0&&A>0){let N=Math.min(E,A);E-=N,A-=N}let C=b.look[1];a.look(U,A);let z=C+A-b.look[1];z<0&&(E=Math.min(1.5,E-z))}function S(U,A,C,z){b.y=C,b.y=c.floor(U,A,C),b.p.set(U,0,A),b.g=b.y,b.vx=b.vz=b.vy=0,b.yaw=b.cyaw=z,b.mode="walk",b.m="gait",b.mt=0,b.look=[0,0],E=0,b.skid=0,b.soft=0,b.hop=0,s.root.position.set(U,b.y,A),s.root.quaternion.setFromAxisAngle(new G(0,1,0),z),s.tail.reset(),v.begin(null)}return i.scene.add(r.mesh,r.jets,p.points),i.extras.push(r.mesh),{walker:a,S:b,rig:s,hero:r,eye:u,put:S,look:g,get up(){return E},step(U,A,C){w+=U,a.step(U);let z=s.root.position;if(b.vy>0){let H=c.roof(b.p.x,b.p.z,b.y+oc);H<b.y+_s.tall&&(b.y=Math.max(b.g??-99,H-_s.tall),b.vy=0,z.y=b.y)}!ac(b.p.x,b.y)&&b.y>-4&&b.m==="gait"&&b.sp<9&&(I[0]=b.p.x,I[1]=b.p.z,I[2]=b.y,I[3]=b.yaw),T=ac(b.p.x,b.y)&&b.m!=="air"?T+U:0,T>1.1&&(T=0,S(I[0],I[1],I[2]+.3,I[3])),r.update(b,w),p.step(U);let N=v.update(U,s.root,A);if(u.position.copy(N.pos),u.quaternion.copy(N.q),E>0){let H=b.sp;b.idle>2.5&&H>1&&(E*=Math.exp(-U*.5)),D.set(0,0,-1).applyQuaternion(N.q);let F=Math.asin(Math.max(-1,Math.min(1,D.y))),nt=Math.max(0,x-F);E>nt&&(E=nt),u.quaternion.multiply(P.setFromAxisAngle(_,E))}return(u.fov!==N.fov||u.aspect!==C)&&(u.fov=N.fov,u.aspect=C,u.updateProjectionMatrix()),i.people.near=z,u}}}function lg(i,t=160){let e=new Float32Array(t*3),n=new Float32Array(t*2),s=new Float32Array(t*5),r=new se;r.setAttribute("position",new $t(e,3)),r.setAttribute("a",new $t(n,2));let c=0,a=0,l=new Be({transparent:!0,depthWrite:!1,uniforms:{uSunC:i.uSunC,uFogSky:i.uFogSky},vertexShader:"attribute vec2 a; varying float k; void main() { k = a.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a.y * 700. / max(.5, -p.z); }",fragmentShader:"uniform vec3 uSunC, uFogSky; varying float k; void main() { float r = length(gl_PointCoord - .5) * 2.; float a = k * pow(max(0., 1. - r), 1.6); if (a < .003) discard; gl_FragColor = vec4((uSunC * .10 + uFogSky * .7) * .55, a); }"}),h=new us(r,l);return h.frustumCulled=!1,h.visible=!1,{points:h,blast(f,m,p,d){let o=Math.min(26,Math.round(3+22*p));a=1.2;for(let b=0;b<o;b++){let v=c++%t,u=m===null?Math.random()*6.283:m+(Math.random()-.5)*1.2,I=d*(.3+.7*Math.random())*.5;e[v*3]=f.x+Math.sin(u)*.2,e[v*3+1]=f.y+.08,e[v*3+2]=f.z+Math.cos(u)*.2,s.set([Math.sin(u)*I,(.2+Math.random())*(.3+p),Math.cos(u)*I,1,.16+.14*p],v*5)}},step(f){if(a-=f,h.visible=a>0,a<=0)return;let m=Math.exp(-f*4);for(let p=0;p<t;p++){let d=p*5;if(s[d+3]<=0){n[p*2]=0;continue}s[d+3]-=f*1.1,s[d]*=m,s[d+1]*=m,s[d+2]*=m;for(let o=0;o<3;o++)e[p*3+o]+=s[d+o]*f;n[p*2]=.16*s[d+3]**2,n[p*2+1]=s[d+4]*(2.4-1.4*s[d+3])}r.attributes.position.needsUpdate=r.attributes.a.needsUpdate=!0}}}var hg={gain:.9};function xh(i,t=()=>!0){let e=null,n=null,s=null;function r(){let a=t()?i.rig():null;return a?(e||(e=a.noise(!1),n=a.noise(!0)),a):null}function c(a,l,h,f,m,p){let d=r();if(!d)return;let{ac:o,bus:b}=d,v=o.createBufferSource(),u=o.createGain(),I=o.createBiquadFilter(),P=o.currentTime;v.buffer=a==="w"?e:n,I.type=l,I.frequency.value=h,I.Q.value=f,m*=hg.gain,u.gain.setValueAtTime(1e-4,P),u.gain.linearRampToValueAtTime(m,P+.008),u.gain.exponentialRampToValueAtTime(1e-4,P+p),v.connect(I).connect(u).connect(b),v.start(P,Math.random(),p+.05),v.onended=()=>u.disconnect()}return{step(a,l){c("b","lowpass",l?170:130,1,.8*a,.13),c("w","bandpass",l?2300:1500,.8,.05*a,.09)},thud(a){c("b","lowpass",90,1.2,2.2*a,.55),c("w","bandpass",480,1,.16*a,.28)},dash(){c("w","bandpass",950,.5,.42,.46),c("b","lowpass",100,1.1,2.2,.36)},jump(){c("w","bandpass",1350,.6,.22,.36),c("b","lowpass",135,1,1,.2)},skid(a){c("w","bandpass",620,.5,.26*a,.5),c("b","lowpass",180,.8,1*a,.45)},clank(a){c("w","bandpass",1900,5,.26*a,.16),c("b","lowpass",260,1.4,1*a,.12)},hatch(){c("w","bandpass",2600,.6,.12,.9),c("b","lowpass",200,1,.7,.14)},jets(a){let l=a>.02||s?r():null;if(!l){if(s){try{s.s.stop()}catch{}s=null}return}let{ac:h,bus:f}=l;if(!s){let m=h.createBufferSource(),p=h.createBiquadFilter(),d=h.createGain();m.buffer=e,m.loop=!0,p.type="bandpass",p.frequency.value=800,p.Q.value=.45,d.gain.value=0,m.connect(p).connect(d).connect(f),m.start(),s={s:m,f:p,g:d}}s.g.gain.setTargetAtTime(.16*a,h.currentTime,.04),s.f.frequency.setTargetAtTime(600+900*a,h.currentTime,.05)},quiet(){if(s){try{s.s.stop(),s.g.disconnect()}catch{}s=null}}}}var ug=`#hq{position:fixed;inset:0;z-index:2147483000;background:#10161b;color:#f3efe8;font:15px/1.45 inherit;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}
#hq canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#hq button{font:inherit;color:inherit;background:rgba(12,17,21,.62);border:0;border-radius:12px;min-height:44px;padding:0 14px;white-space:nowrap}
#hq .bar{position:absolute;right:calc(12px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));display:flex;gap:6px}
#hq .beta{position:absolute;left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));font-size:12px;opacity:.75;pointer-events:none}
#hq .say{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);margin:0;padding:9px 14px;background:rgba(12,17,21,.62);border-radius:12px;text-align:center;transition:opacity .6s;max-width:min(78%,560px);pointer-events:none}
#hq .wait{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#10161b}#hq progress{width:min(320px,60vw);height:5px;accent-color:#ffb878}
#hq .act{position:absolute;right:calc(18px + env(safe-area-inset-right));width:78px;height:78px;border-radius:50%;padding:0;background:rgba(12,17,21,.45);border:1.5px solid rgba(255,255,255,.35);touch-action:none;font-weight:600}#hq .act.up{bottom:calc(26px + env(safe-area-inset-bottom))}#hq .act.dash{bottom:calc(96px + env(safe-area-inset-bottom));right:calc(104px + env(safe-area-inset-right))}#hq .act.on{background:rgba(255,184,120,.55)}
#hq .pad{position:absolute;width:116px;height:116px;margin:-58px;border-radius:50%;border:1.5px solid rgba(255,255,255,.35);pointer-events:none}#hq .pad i{position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;background:rgba(255,255,255,.3)}
#hq [hidden]{display:none!important}`;async function mv({parent:i,touch:t=!1,hour:e="day",sound:n=!0,base:s="hq/",version:r="",onHold:c=()=>{},onLeave:a=()=>{}}){let l=document.createElement("div"),h=new AbortController,f=s,m=r?`?v=${r}`:"";l.id="hq",l.setAttribute("role","dialog"),l.setAttribute("aria-label","\uCC3D\uACF5 \uBCF8\uC0AC \uC55E\uB9C8\uB2F9"),l.innerHTML=`<style>${ug}</style><canvas></canvas><div class="beta">\uBCA0\uD0C0</div><p class="say" hidden></p><div class="pad" hidden><i></i></div><button class="act up" type="button" hidden>\uC810\uD504</button><button class="act dash" type="button" hidden>\uB3CC\uC9C4</button><div class="wait"><span role="status">\uBCF8\uC0AC\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC911</span><progress max="1" value="0"></progress></div><div class="bar"><button class="spot" type="button" hidden>\uB2E4\uB978 \uC790\uB9AC</button><button class="out" type="button">\uAE30\uCCB4\uB85C \uB3CC\uC544\uAC00\uAE30</button></div>`;let p=M=>l.querySelector(M),d=p("canvas"),o=p("progress"),b=p(".say"),v=p(".pad"),u=(M,y,O,it={})=>M.addEventListener(y,O,{...it,signal:h.signal}),I=null,P=null,_=null,D=null,T=null,w=0,E=!1,x=1,g=0;function S(){if(E)return null;E=!0,h.abort(),cancelAnimationFrame(w);let M=null;if(I){M=I.getContext();try{I.setAnimationLoop(null),I.dispose()}catch{}try{I.forceContextLoss()}catch{}}return D&&D.close().catch(()=>{}),d.width=d.height=1,l.remove(),I=P=_=D=T=null,M}for(let M of["pointerdown","pointermove","pointerup","mousedown","mousemove","mouseup","touchstart","touchmove","touchend","wheel","click"])l.addEventListener(M,y=>y.stopPropagation());i.appendChild(l),c({close:S}),u(p(".out"),"click",()=>a());let U=22e6,A=0,C=M=>{A+=M,o.value=Math.min(.97,A/U)};async function z(M){let y=await fetch(f+M+m,{signal:h.signal});if(!y.ok)throw new Error(M+" "+y.status);if(!y.body){let xt=await y.arrayBuffer();return C(xt.byteLength),xt}let O=y.body.getReader(),it=[],rt=0;for(;;){let{done:xt,value:St}=await O.read();if(xt)break;it.push(St),rt+=St.length,C(St.length)}let ct=new Uint8Array(rt),bt=0;for(let xt of it)ct.set(xt,bt),bt+=xt.length;return ct.buffer}let N=async M=>new Response(new Blob([M]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer(),H=[Promise.resolve(),Promise.resolve()],F=0,nt={bytes:async M=>N(await z(M)),json:async M=>JSON.parse(new TextDecoder().decode(await N(await z(M.replace(".dat","-data.bin"))))),async pixels(M){let y=await z(M),O=F++%H.length,it=H[O].then(async()=>{let rt=await createImageBitmap(new Blob([y],{type:M.endsWith("png")?"image/png":"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),ct=document.createElement("canvas");ct.width=rt.width,ct.height=rt.height;let bt=ct.getContext("2d",{willReadFrequently:!0});bt.drawImage(rt,0,0),rt.close();let xt=bt.getImageData(0,0,ct.width,ct.height),St={width:xt.width,height:xt.height,data:new Uint8Array(xt.data.buffer)};return ct.width=ct.height=0,St});return H[O]=it.catch(()=>{}),it}},B={x:0,y:0,up:!1,dash:!1,slow:!1},j=new Set,ot={up:!1,dash:!1},at={id:null,x0:0,y0:0,x:0,y:0},k={id:null,x:0,y:0},Q=[0,0],V={up:!1,dash:!1};u(window,"keydown",M=>{if(M.code==="Escape"||M.code==="KeyU"){M.repeat||a();return}j.add(M.code),/Arrow|Space/.test(M.code)&&M.preventDefault()}),u(window,"keyup",M=>j.delete(M.code)),u(window,"blur",()=>j.clear()),u(d,"pointerdown",M=>{D&&D.state!=="running"&&D.resume().catch(()=>{}),d.setPointerCapture(M.pointerId),M.pointerType!=="mouse"&&M.clientX<innerWidth*.42&&at.id===null?(Object.assign(at,{id:M.pointerId,x0:M.clientX,y0:M.clientY,x:0,y:0}),v.hidden=!1,v.style.left=M.clientX+"px",v.style.top=M.clientY+"px",v.firstChild.style.transform=""):k.id===null&&Object.assign(k,{id:M.pointerId,x:M.clientX,y:M.clientY})}),u(d,"pointermove",M=>{if(M.pointerId===at.id){let y=(M.clientX-at.x0)/52,O=(M.clientY-at.y0)/52,it=Math.hypot(y,O);it>1&&(y/=it,O/=it),at.x=y,at.y=-O,v.firstChild.style.transform=`translate(${y*40}px,${O*40}px)`}else if(M.pointerId===k.id){let y=M.pointerType==="mouse"?.0042:.0062;Q[0]-=(M.clientX-k.x)*y,Q[1]+=(M.clientY-k.y)*y,k.x=M.clientX,k.y=M.clientY}});for(let M of["pointerup","pointercancel"])u(d,M,y=>{y.pointerId===at.id&&(at.id=null,at.x=at.y=0,v.hidden=!0),y.pointerId===k.id&&(k.id=null)});for(let M of["up","dash"]){let y=p(".act."+M);u(y,"pointerdown",O=>{O.preventDefault(),y.setPointerCapture(O.pointerId),V[M]=!0,y.classList.add("on")});for(let O of["pointerup","pointercancel","lostpointercapture"])u(y,O,()=>{V[M]=!1,y.classList.remove("on")})}u(l,"contextmenu",M=>M.preventDefault());function q(M){let y=(...xt)=>xt.some(St=>j.has(St)),O=[...navigator.getGamepads?.()||[]].find(Boolean),it=xt=>Math.abs(xt)<.14?0:xt,rt=(y("KeyD","ArrowRight")?1:0)-(y("KeyA","ArrowLeft")?1:0)+at.x,ct=(y("KeyW","ArrowUp")?1:0)-(y("KeyS","ArrowDown")?1:0)+at.y;ot.up=ot.dash=!1,O&&(rt+=it(O.axes[0]||0),ct-=it(O.axes[1]||0),Q[0]-=it(O.axes[2]||0)*M*2.6,Q[1]+=it(O.axes[3]||0)*M*1.8,ot.up=!!O.buttons[0]?.pressed,ot.dash=!!O.buttons[1]?.pressed||!!O.buttons[7]?.pressed);let bt=Math.hypot(rt,ct);bt>1&&(rt/=bt,ct/=bt),B.x=rt,B.y=ct,B.up=y("Space")||V.up||ot.up,B.dash=y("ShiftLeft","ShiftRight")||V.dash||ot.dash,B.slow=y("ControlLeft","KeyC")}if(n)try{D=new(window.AudioContext||window.webkitAudioContext);let M=D.createGain();M.gain.value=.35,M.connect(D.destination),T={ac:D,bus:M,noise(y){let O=D.createBuffer(1,D.sampleRate*2,D.sampleRate),it=O.getChannelData(0),rt=0;for(let ct=0;ct<it.length;ct++){let bt=Math.random()*2-1;rt=(rt+.02*bt)/1.02,it[ct]=y?rt*3.5:bt}return O}},D.resume().catch(()=>{})}catch{T=null}let K=()=>{if(!I||!P)return;let M=x*Math.min(devicePixelRatio||1,P.Q.dpr);I.setPixelRatio(1),I.setSize(Math.max(2,Math.round(innerWidth*M)),Math.max(2,Math.round(innerHeight*M)),!1),P.post.size(I.domElement.width,I.domElement.height)};if(I=new Ur({canvas:d,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),I.outputColorSpace=oi,I.toneMapping=bn,I.info.autoReset=!1,u(d,"webglcontextlost",M=>{M.preventDefault(),a("\uADF8\uB798\uD53D \uBA54\uBAA8\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}),P=await hh({renderer:I,load:nt,quality:t?"low":"mid",hour:e}),E)return null;let st=xh({rig:()=>T}),ht=await vh({D:P,load:nt,input:B,snd:st});if(E)return null;_=ht,_.put(...ta[e][0]),K(),u(window,"resize",K),p(".wait").remove(),p(".spot").hidden=!1,u(p(".spot"),"click",()=>{g=(g+1)%ta[e].length,_.put(...ta[e][g]),document.activeElement&&document.activeElement.blur()}),t&&(p(".act.up").hidden=p(".act.dash").hidden=!1),b.textContent=t?"\uC67C\uCABD\uC744 \uBC00\uBA74 \uB2EC\uB9AC\uACE0 \uC624\uB978\uCABD\uC744 \uBC00\uBA74 \uB458\uB7EC\uBCF4\uAE30":"WASD \uB2EC\uB9AC\uAE30 \xB7 \uB9C8\uC6B0\uC2A4 \uB04C\uAE30 \uB458\uB7EC\uBCF4\uAE30 \xB7 \uC2A4\uD398\uC774\uC2A4 \uC810\uD504 \xB7 \uC2DC\uD504\uD2B8 \uB3CC\uC9C4 \xB7 U \uAE30\uCCB4\uB85C",b.hidden=!1,setTimeout(()=>{b.style.opacity=0},8e3);let Mt=[],J=performance.now(),Z=0,R=0,lt=0,Y=1,W=M=>[...M].sort((y,O)=>y-O)[M.length>>1];function dt(M){if(R+=M,Mt.push(M*1e3),Mt.length>50&&Mt.shift(),R<.9||Mt.length<24)return;let y=W(Mt);y>23?(lt=0,x>.58?(x=Math.max(.56,x*Math.min(.92,Math.sqrt(19/y))),Y=Math.max(.56,x*1.02),K()):P.plants.reach>.4&&(P.plants.reach*=.85,P.plants.thin=Math.max(.4,P.plants.thin*.85),P.people.reach[3]*=.9,P.plants.reach<.55&&(P.grass.visible=!1)),R=0,Mt.length=0):y<17.6?(lt+=R,R=0,lt>6&&x<Y*.98&&(x=Math.min(Y,x*1.08),K(),lt=0),lt>40&&(Y=Math.min(1,Y*1.1),lt=7)):R=0}let At=0;function ut(M){if(E)return;w=requestAnimationFrame(ut);let y=(M-J)/1e3;if(J=M,y>.5||y<=0)return;let O=Math.min(.05,y);Z+=O;try{q(O),(Q[0]||Q[1])&&(_.look(Q[0],Q[1]),Q[0]=Q[1]=0);let it=_.step(O,innerHeight>innerWidth,innerWidth/innerHeight);st.jets(Math.min(1,_.S.jet[0]*.8+_.S.jet[1]*.3+_.S.boost*.5)),I.info.reset(),P.frame(it,Z,O),dt(y),At=0}catch(it){++At===1&&console.warn("hq",it),At>20&&a("\uD654\uBA74 \uC624\uB958\uB85C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}}return w=requestAnimationFrame(ut),{get stats(){return P&&{tris:P.tris,calls:P.calls,memory:P.memory(),scale:x}},get walk(){return _}}}export{mv as openPlace};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
