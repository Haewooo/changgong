var Xo="170";var Sh=0,wc=1,wh=2;var El=1,Eh=2,Un=3,ii=0,Ge=1,ae=2,ni=0,$i=1,sn=2,Ec=3,Tc=4,ps=5,Fn=100,Th=101,Ah=102,Rh=103,Ch=104,Yo=200,zr=201,Ph=202,Ih=203,Ua=204,ji=205,Lh=206,Uh=207,$o=208,Dh=209,Fh=210,Nh=211,zh=212,Oh=213,Bh=214,Da=0,Fa=1,Na=2,si=3,za=4,Oa=5,Ba=6,ka=7,Tl=0,kh=1,Hh=2,bn=0,Vh=1,Gh=2,Wh=3,qh=4,Xh=5,Yh=6,$h=7;var Al=300,Qi=301,ts=302,Ha=303,Va=304,Or=306,es=1e3,_i=1001,Ga=1002,ze=1003,Zh=1004;var Xs=1005;var xe=1006,na=1007;var nn=1008;var Bn=1009,Rl=1010,Cl=1011,Ls=1012,Zo=1013,kn=1014,dn=1015,mn=1016,Ko=1017,Jo=1018,ns=1020,Pl=35902,Il=1021,Br=1022,we=1023,Ll=1024,Ul=1025,Zi=1026,is=1027,Os=1028,jo=1029,Dl=1030,Qo=1031;var tc=1033,vr=33776,xr=33777,yr=33778,_r=33779,Wa=35840,qa=35841,Xa=35842,Ya=35843,$a=36196,Za=37492,Ka=37496,Ja=37808,ja=37809,Qa=37810,to=37811,eo=37812,no=37813,io=37814,so=37815,ro=37816,ao=37817,oo=37818,co=37819,lo=37820,ho=37821,Mr=36492,uo=36494,fo=36495,Fl=36283,po=36284,mo=36285,go=36286;var br=2300,vo=2301,ia=2302,Ac=2400,Rc=2401,Cc=2402;var Kh=3200,Jh=3201;var jh=0,Qh=1,ei="",en="srgb",oi="srgb-linear",kr="linear",le="srgb";var Li=7680;var Pc=519,tu=512,eu=513,nu=514,Hr=515,iu=516,su=517,ru=518,au=519,Ic=35044,Je=35048;var ye="300 es",zn=2e3,Sr=2001,ri=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,Cs=Math.PI/180,Us=180/Math.PI;function ms(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function ou(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cu(i,t,e){return i!==t?(e-i)/(t-i):0}function Ps(i,t,e){return(1-e)*i+e*t}function lu(i,t,e,n){return Ps(i,t,1-Math.exp(-e*n))}function hu(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function du(i,t){return i+Math.floor(Math.random()*(t-i+1))}function pu(i,t){return i+Math.random()*(t-i)}function mu(i){return i*(.5-Math.random())}function gu(i){i!==void 0&&(Lc=i);let t=Lc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vu(i){return i*Cs}function xu(i){return i*Us}function yu(i){return(i&i-1)===0&&i!==0}function _u(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Mu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bu(i,t,e,n,s){let r=Math.cos,c=Math.sin,a=r(e/2),l=c(e/2),h=r((t+n)/2),f=c((t+n)/2),m=r((t-n)/2),p=c((t-n)/2),d=r((n-t)/2),o=c((n-t)/2);switch(s){case"XYX":i.set(a*f,l*m,l*p,a*h);break;case"YZY":i.set(l*p,a*f,l*m,a*h);break;case"ZXZ":i.set(l*m,l*p,a*f,a*h);break;case"XZX":i.set(a*f,l*o,l*d,a*h);break;case"YXY":i.set(l*d,a*f,l*o,a*h);break;case"ZYZ":i.set(l*o,l*d,a*f,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Xi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vr={DEG2RAD:Cs,RAD2DEG:Us,generateUUID:ms,clamp:Re,euclideanModulo:ec,mapLinear:ou,inverseLerp:cu,lerp:Ps,damp:lu,pingpong:hu,smoothstep:uu,smootherstep:fu,randInt:du,randFloat:pu,randFloatSpread:mu,seededRandom:gu,degToRad:vu,radToDeg:xu,isPowerOfTwo:yu,ceilPowerOfTwo:_u,floorPowerOfTwo:Mu,setQuaternionFromProperEuler:bu,normalize:Fe,denormalize:Xi},Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class i{constructor(t,e,n,s,r,c,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h)}set(t,e,n,s,r,c,a,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=a,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=c,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[3],l=n[6],h=n[1],f=n[4],m=n[7],p=n[2],d=n[5],o=n[8],_=s[0],v=s[3],u=s[6],L=s[1],P=s[4],y=s[7],D=s[2],w=s[5],S=s[8];return r[0]=c*_+a*L+l*D,r[3]=c*v+a*P+l*w,r[6]=c*u+a*y+l*S,r[1]=h*_+f*L+m*D,r[4]=h*v+f*P+m*w,r[7]=h*u+f*y+m*S,r[2]=p*_+d*L+o*D,r[5]=p*v+d*P+o*w,r[8]=p*u+d*y+o*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8];return e*c*f-e*a*h-n*r*f+n*a*l+s*r*h-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8],m=f*c-a*h,p=a*l-f*r,d=h*r-c*l,o=e*m+n*p+s*d;if(o===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/o;return t[0]=m*_,t[1]=(s*h-f*n)*_,t[2]=(a*n-s*c)*_,t[3]=p*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*l-h*e)*_,t[8]=(c*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*c+h*a)+c+t,-s*h,s*l,-s*(-h*c+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa=new Yt;function Nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Su(){let i=wr("canvas");return i.style.display="block",i}var Uc={};function As(i){i in Uc||(Uc[i]=!0,console.warn(i))}function wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Eu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Tu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:oi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Ki(i.r),i.g=Ki(i.g),i.b=Ki(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ei?kr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Dc=[.64,.33,.3,.6,.15,.06],Fc=[.2126,.7152,.0722],Nc=[.3127,.329],zc=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[oi]:{primaries:Dc,whitePoint:Nc,transfer:kr,toXYZ:zc,fromXYZ:Oc,luminanceCoefficients:Fc,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:Dc,whitePoint:Nc,transfer:le,toXYZ:zc,fromXYZ:Oc,luminanceCoefficients:Fc,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var Ui,xo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=wr("canvas")),Ui.width=t.width,Ui.height=t.height;let n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=On(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Au=0,Er=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Au++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,a=s.length;c<a;c++)s[c].isDataTexture?r.push(ra(s[c].image)):r.push(ra(s[c]))}else r=ra(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ru=0,Ze=class i extends ri{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=_i,s=_i,r=xe,c=nn,a=we,l=Bn,h=i.DEFAULT_ANISOTROPY,f=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=ms(),this.name="",this.source=new Er(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Al)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case es:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case es:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=Al;Ze.DEFAULT_ANISOTROPY=1;var oe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],f=l[4],m=l[8],p=l[1],d=l[5],o=l[9],_=l[2],v=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(m-_)<.01&&Math.abs(o-v)<.01){if(Math.abs(f+p)<.1&&Math.abs(m+_)<.1&&Math.abs(o+v)<.1&&Math.abs(h+d+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,y=(d+1)/2,D=(u+1)/2,w=(f+p)/4,S=(m+_)/4,T=(o+v)/4;return P>y&&P>D?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=S/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=T/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=S/r,s=T/r),this.set(n,s,r,e),this}let L=Math.sqrt((v-o)*(v-o)+(m-_)*(m-_)+(p-f)*(p-f));return Math.abs(L)<.001&&(L=1),this.x=(v-o)/L,this.y=(m-_)/L,this.z=(p-f)/L,this.w=Math.acos((h+d+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ze(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let c=n.count;for(let a=0;a<c;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Er(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ss=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ds=class extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var jt=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,a){let l=n[s+0],h=n[s+1],f=n[s+2],m=n[s+3],p=r[c+0],d=r[c+1],o=r[c+2],_=r[c+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=f,t[e+3]=m;return}if(a===1){t[e+0]=p,t[e+1]=d,t[e+2]=o,t[e+3]=_;return}if(m!==_||l!==p||h!==d||f!==o){let v=1-a,u=l*p+h*d+f*o+m*_,L=u>=0?1:-1,P=1-u*u;if(P>Number.EPSILON){let D=Math.sqrt(P),w=Math.atan2(D,u*L);v=Math.sin(v*w)/D,a=Math.sin(a*w)/D}let y=a*L;if(l=l*v+p*y,h=h*v+d*y,f=f*v+o*y,m=m*v+_*y,v===1-a){let D=1/Math.sqrt(l*l+h*h+f*f+m*m);l*=D,h*=D,f*=D,m*=D}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,c){let a=n[s],l=n[s+1],h=n[s+2],f=n[s+3],m=r[c],p=r[c+1],d=r[c+2],o=r[c+3];return t[e]=a*o+f*m+l*d-h*p,t[e+1]=l*o+f*p+h*m-a*d,t[e+2]=h*o+f*d+a*p-l*m,t[e+3]=f*o-a*m-l*p-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,a=Math.cos,l=Math.sin,h=a(n/2),f=a(s/2),m=a(r/2),p=l(n/2),d=l(s/2),o=l(r/2);switch(c){case"XYZ":this._x=p*f*m+h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m-p*d*o;break;case"YXZ":this._x=p*f*m+h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m+p*d*o;break;case"ZXY":this._x=p*f*m-h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m-p*d*o;break;case"ZYX":this._x=p*f*m-h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m+p*d*o;break;case"YZX":this._x=p*f*m+h*d*o,this._y=h*d*m+p*f*o,this._z=h*f*o-p*d*m,this._w=h*f*m-p*d*o;break;case"XZY":this._x=p*f*m-h*d*o,this._y=h*d*m-p*f*o,this._z=h*f*o+p*d*m,this._w=h*f*m+p*d*o;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],a=e[5],l=e[9],h=e[2],f=e[6],m=e[10],p=n+a+m;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(c-s)*d}else if(n>a&&n>m){let d=2*Math.sqrt(1+n-a-m);this._w=(f-l)/d,this._x=.25*d,this._y=(s+c)/d,this._z=(r+h)/d}else if(a>m){let d=2*Math.sqrt(1+a-n-m);this._w=(r-h)/d,this._x=(s+c)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+m-n-a);this._w=(c-s)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,a=e._x,l=e._y,h=e._z,f=e._w;return this._x=n*f+c*a+s*h-r*l,this._y=s*f+c*l+r*a-n*h,this._z=r*f+c*h+n*l-s*a,this._w=c*f-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,a=c*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*c+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),f=Math.atan2(h,a),m=Math.sin((1-e)*f)/h,p=Math.sin(e*f)/h;return this._w=c*m+this._w*p,this._x=n*m+this._x*p,this._y=s*m+this._y*p,this._z=r*m+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,a=t.z,l=t.w,h=2*(c*s-a*n),f=2*(a*e-r*s),m=2*(r*n-c*e);return this.x=e+l*h+c*m-a*f,this.y=n+l*f+a*h-r*m,this.z=s+l*m+r*f-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*c-n*l,this.z=n*a-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new X,Bc=new jt,Mi=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,a=r.count;c<a;c++)t.isMesh===!0?t.getVertexPosition(c,hn):hn.fromBufferAttribute(r,c),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ss),$s.subVectors(this.max,Ss),Di.subVectors(t.a,Ss),Fi.subVectors(t.b,Ss),Ni.subVectors(t.c,Ss),Zn.subVectors(Fi,Di),Kn.subVectors(Ni,Fi),ui.subVectors(Di,Ni);let e=[0,-Zn.z,Zn.y,0,-Kn.z,Kn.y,0,-ui.z,ui.y,Zn.z,0,-Zn.x,Kn.z,0,-Kn.x,ui.z,0,-ui.x,-Zn.y,Zn.x,0,-Kn.y,Kn.x,0,-ui.y,ui.x,0];return!oa(e,Di,Fi,Ni,$s)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,Di,Fi,Ni,$s))?!1:(Zs.crossVectors(Zn,Kn),e=[Zs.x,Zs.y,Zs.z],oa(e,Di,Fi,Ni,$s))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Rn=[new X,new X,new X,new X,new X,new X,new X,new X],hn=new X,Ys=new Mi,Di=new X,Fi=new X,Ni=new X,Zn=new X,Kn=new X,ui=new X,Ss=new X,$s=new X,Zs=new X,fi=new X;function oa(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){fi.fromArray(i,r);let a=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),l=t.dot(fi),h=e.dot(fi),f=n.dot(fi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>a)return!1}return!0}var Cu=new Mi,ws=new X,ca=new X,rn=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ws.subVectors(t,this.center);let e=ws.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ws.copy(t.center).add(ca)),this.expandByPoint(ws.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new X,la=new X,Ks=new X,Jn=new X,ha=new X,Js=new X,ua=new X,Tr=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cn.copy(this.origin).addScaledVector(this.direction,e),Cn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){la.copy(t).add(e).multiplyScalar(.5),Ks.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(la);let r=t.distanceTo(e)*.5,c=-this.direction.dot(Ks),a=Jn.dot(this.direction),l=-Jn.dot(Ks),h=Jn.lengthSq(),f=Math.abs(1-c*c),m,p,d,o;if(f>0)if(m=c*l-a,p=c*a-l,o=r*f,m>=0)if(p>=-o)if(p<=o){let _=1/f;m*=_,p*=_,d=m*(m+c*p+2*a)+p*(c*m+p+2*l)+h}else p=r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;else p=-r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;else p<=-o?(m=Math.max(0,-(-c*r+a)),p=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+h):p<=o?(m=0,p=Math.min(Math.max(-r,-l),r),d=p*(p+2*l)+h):(m=Math.max(0,-(c*r+a)),p=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+p*(p+2*l)+h);else p=c>0?-r:r,m=Math.max(0,-(c*p+a)),d=-m*m+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(la).addScaledVector(Ks,p),d}intersectSphere(t,e){Cn.subVectors(t.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),a=n-c,l=n+c;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,a,l,h=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),f>=0?(r=(t.min.y-p.y)*f,c=(t.max.y-p.y)*f):(r=(t.max.y-p.y)*f,c=(t.min.y-p.y)*f),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),m>=0?(a=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(a=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cn)!==null}intersectTriangle(t,e,n,s,r){ha.subVectors(e,t),Js.subVectors(n,t),ua.crossVectors(ha,Js);let c=this.direction.dot(ua),a;if(c>0){if(s)return null;a=1}else if(c<0)a=-1,c=-c;else return null;Jn.subVectors(this.origin,t);let l=a*this.direction.dot(Js.crossVectors(Jn,Js));if(l<0)return null;let h=a*this.direction.dot(ha.cross(Jn));if(h<0||l+h>c)return null;let f=-a*Jn.dot(ua);return f<0?null:this.at(f/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class i{constructor(t,e,n,s,r,c,a,l,h,f,m,p,d,o,_,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,a,l,h,f,m,p,d,o,_,v)}set(t,e,n,s,r,c,a,l,h,f,m,p,d,o,_,v){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=c,u[9]=a,u[13]=l,u[2]=h,u[6]=f,u[10]=m,u[14]=p,u[3]=d,u[7]=o,u[11]=_,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/zi.setFromMatrixColumn(t,0).length(),r=1/zi.setFromMatrixColumn(t,1).length(),c=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=c*f,d=c*m,o=a*f,_=a*m;e[0]=l*f,e[4]=-l*m,e[8]=h,e[1]=d+o*h,e[5]=p-_*h,e[9]=-a*l,e[2]=_-p*h,e[6]=o+d*h,e[10]=c*l}else if(t.order==="YXZ"){let p=l*f,d=l*m,o=h*f,_=h*m;e[0]=p+_*a,e[4]=o*a-d,e[8]=c*h,e[1]=c*m,e[5]=c*f,e[9]=-a,e[2]=d*a-o,e[6]=_+p*a,e[10]=c*l}else if(t.order==="ZXY"){let p=l*f,d=l*m,o=h*f,_=h*m;e[0]=p-_*a,e[4]=-c*m,e[8]=o+d*a,e[1]=d+o*a,e[5]=c*f,e[9]=_-p*a,e[2]=-c*h,e[6]=a,e[10]=c*l}else if(t.order==="ZYX"){let p=c*f,d=c*m,o=a*f,_=a*m;e[0]=l*f,e[4]=o*h-d,e[8]=p*h+_,e[1]=l*m,e[5]=_*h+p,e[9]=d*h-o,e[2]=-h,e[6]=a*l,e[10]=c*l}else if(t.order==="YZX"){let p=c*l,d=c*h,o=a*l,_=a*h;e[0]=l*f,e[4]=_-p*m,e[8]=o*m+d,e[1]=m,e[5]=c*f,e[9]=-a*f,e[2]=-h*f,e[6]=d*m+o,e[10]=p-_*m}else if(t.order==="XZY"){let p=c*l,d=c*h,o=a*l,_=a*h;e[0]=l*f,e[4]=-m,e[8]=h*f,e[1]=p*m+_,e[5]=c*f,e[9]=d*m-o,e[2]=o*m-d,e[6]=a*f,e[10]=_*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Pu,t,Iu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),jn.crossVectors(n,Ye),jn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),jn.crossVectors(n,Ye)),jn.normalize(),js.crossVectors(Ye,jn),s[0]=jn.x,s[4]=js.x,s[8]=Ye.x,s[1]=jn.y,s[5]=js.y,s[9]=Ye.y,s[2]=jn.z,s[6]=js.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],a=n[4],l=n[8],h=n[12],f=n[1],m=n[5],p=n[9],d=n[13],o=n[2],_=n[6],v=n[10],u=n[14],L=n[3],P=n[7],y=n[11],D=n[15],w=s[0],S=s[4],T=s[8],x=s[12],g=s[1],M=s[5],I=s[9],A=s[13],C=s[2],z=s[6],F=s[10],k=s[14],N=s[3],Y=s[7],B=s[11],rt=s[15];return r[0]=c*w+a*g+l*C+h*N,r[4]=c*S+a*M+l*z+h*Y,r[8]=c*T+a*I+l*F+h*B,r[12]=c*x+a*A+l*k+h*rt,r[1]=f*w+m*g+p*C+d*N,r[5]=f*S+m*M+p*z+d*Y,r[9]=f*T+m*I+p*F+d*B,r[13]=f*x+m*A+p*k+d*rt,r[2]=o*w+_*g+v*C+u*N,r[6]=o*S+_*M+v*z+u*Y,r[10]=o*T+_*I+v*F+u*B,r[14]=o*x+_*A+v*k+u*rt,r[3]=L*w+P*g+y*C+D*N,r[7]=L*S+P*M+y*z+D*Y,r[11]=L*T+P*I+y*F+D*B,r[15]=L*x+P*A+y*k+D*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],a=t[5],l=t[9],h=t[13],f=t[2],m=t[6],p=t[10],d=t[14],o=t[3],_=t[7],v=t[11],u=t[15];return o*(+r*l*m-s*h*m-r*a*p+n*h*p+s*a*d-n*l*d)+_*(+e*l*d-e*h*p+r*c*p-s*c*d+s*h*f-r*l*f)+v*(+e*h*m-e*a*d-r*c*m+n*c*d+r*a*f-n*h*f)+u*(-s*a*f-e*l*m+e*a*p+s*c*m-n*c*p+n*l*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],a=t[5],l=t[6],h=t[7],f=t[8],m=t[9],p=t[10],d=t[11],o=t[12],_=t[13],v=t[14],u=t[15],L=m*v*h-_*p*h+_*l*d-a*v*d-m*l*u+a*p*u,P=o*p*h-f*v*h-o*l*d+c*v*d+f*l*u-c*p*u,y=f*_*h-o*m*h+o*a*d-c*_*d-f*a*u+c*m*u,D=o*m*l-f*_*l-o*a*p+c*_*p+f*a*v-c*m*v,w=e*L+n*P+s*y+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/w;return t[0]=L*S,t[1]=(_*p*r-m*v*r-_*s*d+n*v*d+m*s*u-n*p*u)*S,t[2]=(a*v*r-_*l*r+_*s*h-n*v*h-a*s*u+n*l*u)*S,t[3]=(m*l*r-a*p*r-m*s*h+n*p*h+a*s*d-n*l*d)*S,t[4]=P*S,t[5]=(f*v*r-o*p*r+o*s*d-e*v*d-f*s*u+e*p*u)*S,t[6]=(o*l*r-c*v*r-o*s*h+e*v*h+c*s*u-e*l*u)*S,t[7]=(c*p*r-f*l*r+f*s*h-e*p*h-c*s*d+e*l*d)*S,t[8]=y*S,t[9]=(o*m*r-f*_*r-o*n*d+e*_*d+f*n*u-e*m*u)*S,t[10]=(c*_*r-o*a*r+o*n*h-e*_*h-c*n*u+e*a*u)*S,t[11]=(f*a*r-c*m*r-f*n*h+e*m*h+c*n*d-e*a*d)*S,t[12]=D*S,t[13]=(f*_*s-o*m*s+o*n*p-e*_*p-f*n*v+e*m*v)*S,t[14]=(o*a*s-c*_*s-o*n*l+e*_*l+c*n*v-e*a*v)*S,t[15]=(c*m*s-f*a*s+f*n*l-e*m*l-c*n*p+e*a*p)*S,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,a=t.y,l=t.z,h=r*c,f=r*a;return this.set(h*c+n,h*a-s*l,h*l+s*a,0,h*a+s*l,f*a+n,f*l-s*c,0,h*l-s*a,f*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,a=e._z,l=e._w,h=r+r,f=c+c,m=a+a,p=r*h,d=r*f,o=r*m,_=c*f,v=c*m,u=a*m,L=l*h,P=l*f,y=l*m,D=n.x,w=n.y,S=n.z;return s[0]=(1-(_+u))*D,s[1]=(d+y)*D,s[2]=(o-P)*D,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(p+u))*w,s[6]=(v+L)*w,s[7]=0,s[8]=(o+P)*S,s[9]=(v-L)*S,s[10]=(1-(p+_))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=zi.set(s[0],s[1],s[2]).length(),c=zi.set(s[4],s[5],s[6]).length(),a=zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],un.copy(this);let h=1/r,f=1/c,m=1/a;return un.elements[0]*=h,un.elements[1]*=h,un.elements[2]*=h,un.elements[4]*=f,un.elements[5]*=f,un.elements[6]*=f,un.elements[8]*=m,un.elements[9]*=m,un.elements[10]*=m,e.setFromRotationMatrix(un),n.x=r,n.y=c,n.z=a,this}makePerspective(t,e,n,s,r,c,a=zn){let l=this.elements,h=2*r/(e-t),f=2*r/(n-s),m=(e+t)/(e-t),p=(n+s)/(n-s),d,o;if(a===zn)d=-(c+r)/(c-r),o=-2*c*r/(c-r);else if(a===Sr)d=-c/(c-r),o=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=m,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=o,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,a=zn){let l=this.elements,h=1/(e-t),f=1/(n-s),m=1/(c-r),p=(e+t)*h,d=(n+s)*f,o,_;if(a===zn)o=(c+r)*m,_=-2*m;else if(a===Sr)o=r*m,_=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-o,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zi=new X,un=new Ht,Pu=new X(0,0,0),Iu=new X(1,1,1),jn=new X,js=new X,Ye=new X,kc=new Ht,Hc=new jt,Ue=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],a=s[8],l=s[1],h=s[5],f=s[9],m=s[2],p=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Re(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return kc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hc.setFromEuler(this),this.setFromQuaternion(Hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ue.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Lu=0,Vc=new X,Oi=new jt,Pn=new Ht,Qs=new X,Es=new X,Uu=new X,Du=new jt,Gc=new X(1,0,0),Wc=new X(0,1,0),qc=new X(0,0,1),Xc={type:"added"},Fu={type:"removed"},Bi={type:"childadded",child:null},fa={type:"childremoved",child:null},Ke=class i extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new Ue,n=new jt,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Yt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(qc,t)}translateOnAxis(t,e){return Vc.copy(t).applyQuaternion(this.quaternion),this.position.add(Vc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(qc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qs.copy(t):Qs.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Es,Qs,this.up):Pn.lookAt(Qs,Es,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Fu),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=c(t.geometries),l=c(t.materials),h=c(t.textures),f=c(t.images),m=c(t.shapes),p=c(t.skeletons),d=c(t.animations),o=c(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),o.length>0&&(n.nodes=o)}return n.object=s,n;function c(a){let l=[];for(let h in a){let f=a[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ke.DEFAULT_UP=new X(0,1,0);Ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new X,In=new X,da=new X,Ln=new X,ki=new X,Hi=new X,Yc=new X,pa=new X,ma=new X,ga=new X,va=new oe,xa=new oe,ya=new oe,xi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),In.subVectors(n,e),da.subVectors(t,e);let c=fn.dot(fn),a=fn.dot(In),l=fn.dot(da),h=In.dot(In),f=In.dot(da),m=c*h-a*a;if(m===0)return r.set(0,0,0),null;let p=1/m,d=(h*l-a*f)*p,o=(c*f-a*l)*p;return r.set(1-d-o,o,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,s,r,c,a,l){return this.getBarycoord(t,e,n,s,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ln.x),l.addScaledVector(c,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(t,e,n,s,r,c){return va.setScalar(0),xa.setScalar(0),ya.setScalar(0),va.fromBufferAttribute(t,e),xa.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(va,r.x),c.addScaledVector(xa,r.y),c.addScaledVector(ya,r.z),c}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),In.subVectors(t,e),fn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),fn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,a;ki.subVectors(s,n),Hi.subVectors(r,n),pa.subVectors(t,n);let l=ki.dot(pa),h=Hi.dot(pa);if(l<=0&&h<=0)return e.copy(n);ma.subVectors(t,s);let f=ki.dot(ma),m=Hi.dot(ma);if(f>=0&&m<=f)return e.copy(s);let p=l*m-f*h;if(p<=0&&l>=0&&f<=0)return c=l/(l-f),e.copy(n).addScaledVector(ki,c);ga.subVectors(t,r);let d=ki.dot(ga),o=Hi.dot(ga);if(o>=0&&d<=o)return e.copy(r);let _=d*h-l*o;if(_<=0&&h>=0&&o<=0)return a=h/(h-o),e.copy(n).addScaledVector(Hi,a);let v=f*o-d*m;if(v<=0&&m-f>=0&&d-o>=0)return Yc.subVectors(r,s),a=(m-f)/(m-f+(d-o)),e.copy(s).addScaledVector(Yc,a);let u=1/(v+_+p);return c=_*u,a=p*u,e.copy(n).addScaledVector(ki,c).addScaledVector(Hi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},tr={h:0,s:0,l:0};function _a(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=ec(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=_a(c,r,t+1/3),this.g=_a(c,r,t),this.b=_a(c,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],a=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Qt.fromWorkingColorSpace(Le.copy(this),t),Math.round(Re(Le.r*255,0,255))*65536+Math.round(Re(Le.g*255,0,255))*256+Math.round(Re(Le.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,c=Math.max(n,s,r),a=Math.min(n,s,r),l,h,f=(a+c)/2;if(a===c)l=0,h=0;else{let m=c-a;switch(h=f<=.5?m/(c+a):m/(2-c-a),c){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=en){Qt.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(tr);let n=Ps(Qn.h,tr.h,e),s=Ps(Qn.s,tr.s,e),r=Ps(Qn.l,tr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new ee;ee.NAMES=zl;var Nu=0,bi=class extends ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ms(),this.name="",this.blending=$i,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ua,this.blendDst=ji,this.blendEquation=Fn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=si,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ua&&(n.blendSrc=this.blendSrc),this.blendDst!==ji&&(n.blendDst=this.blendDst),this.blendEquation!==Fn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==si&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let a in r){let l=r[a];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Rr=class extends bi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ue,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nn=zu();function zu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),c=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,f=0;for(;!(h&8388608);)h<<=1,f-=8388608;h&=-8388609,f+=947912704,r[l]=h|f}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)c[l]=l<<23;c[31]=1199570944,c[32]=2147483648;for(let l=33;l<63;++l)c[l]=2147483648+(l-32<<23);c[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:c,offsetTable:a}}function Ou(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Re(i,-65504,65504),Nn.floatView[0]=i;let t=Nn.uint32View[0],e=t>>23&511;return Nn.baseTable[e]+((t&8388607)>>Nn.shiftTable[e])}function Bu(i){let t=i>>10;return Nn.uint32View[0]=Nn.mantissaTable[Nn.offsetTable[t]+(i&1023)]+Nn.exponentTable[t],Nn.floatView[0]}var Ol={toHalfFloat:Ou,fromHalfFloat:Bu},Se=new X,er=new Kt,$t=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=dn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)er.fromBufferAttribute(this,e),er.applyMatrix3(t),this.setXY(e,er.x,er.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var Cr=class extends $t{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Pr=class extends $t{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var qt=class extends $t{constructor(t,e,n){super(new Float32Array(t),e,n)}},ku=0,tn=new Ht,Ma=new Ke,Vi=new X,$e=new Mi,Ts=new Mi,Ae=new X,se=class i extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?Pr:Cr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Yt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return Ma.lookAt(t),Ma.updateMatrix(),this.applyMatrix4(Ma.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let c=t[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let a=e[r];Ts.setFromBufferAttribute(a),this.morphTargetsRelative?(Ae.addVectors($e.min,Ts.min),$e.expandByPoint(Ae),Ae.addVectors($e.max,Ts.max),$e.expandByPoint(Ae)):($e.expandByPoint(Ts.min),$e.expandByPoint(Ts.max))}$e.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,c=e.length;r<c;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,f=a.count;h<f;h++)Ae.fromBufferAttribute(a,h),l&&(Vi.fromBufferAttribute(t,h),Ae.add(Vi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $t(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let h=new X,f=new X,m=new X,p=new Kt,d=new Kt,o=new Kt,_=new X,v=new X;function u(T,x,g){h.fromBufferAttribute(n,T),f.fromBufferAttribute(n,x),m.fromBufferAttribute(n,g),p.fromBufferAttribute(r,T),d.fromBufferAttribute(r,x),o.fromBufferAttribute(r,g),f.sub(h),m.sub(h),d.sub(p),o.sub(p);let M=1/(d.x*o.y-o.x*d.y);isFinite(M)&&(_.copy(f).multiplyScalar(o.y).addScaledVector(m,-d.y).multiplyScalar(M),v.copy(m).multiplyScalar(d.x).addScaledVector(f,-o.x).multiplyScalar(M),a[T].add(_),a[x].add(_),a[g].add(_),l[T].add(v),l[x].add(v),l[g].add(v))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let T=0,x=L.length;T<x;++T){let g=L[T],M=g.start,I=g.count;for(let A=M,C=M+I;A<C;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let P=new X,y=new X,D=new X,w=new X;function S(T){D.fromBufferAttribute(s,T),w.copy(D);let x=a[T];P.copy(x),P.sub(D.multiplyScalar(D.dot(x))).normalize(),y.crossVectors(w,x);let M=y.dot(l[T])<0?-1:1;c.setXYZW(T,P.x,P.y,P.z,M)}for(let T=0,x=L.length;T<x;++T){let g=L[T],M=g.start,I=g.count;for(let A=M,C=M+I;A<C;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $t(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let s=new X,r=new X,c=new X,a=new X,l=new X,h=new X,f=new X,m=new X;if(t)for(let p=0,d=t.count;p<d;p+=3){let o=t.getX(p+0),_=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,o),r.fromBufferAttribute(e,_),c.fromBufferAttribute(e,v),f.subVectors(c,r),m.subVectors(s,r),f.cross(m),a.fromBufferAttribute(n,o),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),a.add(f),l.add(f),h.add(f),n.setXYZ(o,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,d=e.count;p<d;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),f.subVectors(c,r),m.subVectors(s,r),f.cross(m),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(a,l){let h=a.array,f=a.itemSize,m=a.normalized,p=new h.constructor(l.length*f),d=0,o=0;for(let _=0,v=l.length;_<v;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*f;for(let u=0;u<f;u++)p[o++]=h[d++]}return new $t(p,f,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let f=0,m=h.length;f<m;f++){let p=h[f],d=t(p,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let a=0,l=c.length;a<l;a++){let h=c[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let m=0,p=h.length;m<p;m++){let d=h[m];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],m=r[h];for(let p=0,d=m.length;p<d;p++)f.push(m[p].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,f=c.length;h<f;h++){let m=c[h];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},$c=new Ht,di=new Tr,nr=new rn,Zc=new X,ir=new X,sr=new X,rr=new X,ba=new X,ar=new X,Kc=new X,or=new X,Vt=class extends Ke{constructor(t=new se,e=new Rr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ar.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let f=a[l],m=r[l];f!==0&&(ba.fromBufferAttribute(m,t),c?ar.addScaledVector(ba,f):ar.addScaledVector(ba.sub(e),f))}e.add(ar)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nr.copy(n.boundingSphere),nr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(nr.containsPoint(di.origin)===!1&&(di.intersectSphere(nr,Zc)===null||di.origin.distanceToSquared(Zc)>(t.far-t.near)**2))&&($c.copy(r).invert(),di.copy(t.ray).applyMatrix4($c),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,p=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(c))for(let o=0,_=p.length;o<_;o++){let v=p[o],u=c[v.materialIndex],L=Math.max(v.start,d.start),P=Math.min(a.count,Math.min(v.start+v.count,d.start+d.count));for(let y=L,D=P;y<D;y+=3){let w=a.getX(y),S=a.getX(y+1),T=a.getX(y+2);s=cr(this,u,t,n,h,f,m,w,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let o=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let v=o,u=_;v<u;v+=3){let L=a.getX(v),P=a.getX(v+1),y=a.getX(v+2);s=cr(this,c,t,n,h,f,m,L,P,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let o=0,_=p.length;o<_;o++){let v=p[o],u=c[v.materialIndex],L=Math.max(v.start,d.start),P=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let y=L,D=P;y<D;y+=3){let w=y,S=y+1,T=y+2;s=cr(this,u,t,n,h,f,m,w,S,T),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let o=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let v=o,u=_;v<u;v+=3){let L=v,P=v+1,y=v+2;s=cr(this,c,t,n,h,f,m,L,P,y),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Hu(i,t,e,n,s,r,c,a){let l;if(t.side===Ge?l=n.intersectTriangle(c,r,s,!0,a):l=n.intersectTriangle(s,r,c,t.side===ii,a),l===null)return null;or.copy(a),or.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(or);return h<e.near||h>e.far?null:{distance:h,point:or.clone(),object:i}}function cr(i,t,e,n,s,r,c,a,l,h){i.getVertexPosition(a,ir),i.getVertexPosition(l,sr),i.getVertexPosition(h,rr);let f=Hu(i,t,e,n,ir,sr,rr,Kc);if(f){let m=new X;xi.getBarycoord(Kc,ir,sr,rr,m),s&&(f.uv=xi.getInterpolatedAttribute(s,a,l,h,m,new Kt)),r&&(f.uv1=xi.getInterpolatedAttribute(r,a,l,h,m,new Kt)),c&&(f.normal=xi.getInterpolatedAttribute(c,a,l,h,m,new X),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let p={a,b:l,c:h,normal:new X,materialIndex:0};xi.getNormal(ir,sr,rr,p.normal),f.face=p,f.barycoord=m}return f}var Fs=class i extends se{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let a=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],h=[],f=[],m=[],p=0,d=0;o("z","y","x",-1,-1,n,e,t,c,r,0),o("z","y","x",1,-1,n,e,-t,c,r,1),o("x","z","y",1,1,t,n,e,s,c,2),o("x","z","y",1,-1,t,n,-e,s,c,3),o("x","y","z",1,-1,t,e,n,s,r,4),o("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(m,2));function o(_,v,u,L,P,y,D,w,S,T,x){let g=y/S,M=D/T,I=y/2,A=D/2,C=w/2,z=S+1,F=T+1,k=0,N=0,Y=new X;for(let B=0;B<F;B++){let rt=B*M-A;for(let ot=0;ot<z;ot++){let ut=ot*g-I;Y[_]=ut*L,Y[v]=rt*P,Y[u]=C,h.push(Y.x,Y.y,Y.z),Y[_]=0,Y[v]=0,Y[u]=w>0?1:-1,f.push(Y.x,Y.y,Y.z),m.push(ot/S),m.push(1-B/T),k+=1}}for(let B=0;B<T;B++)for(let rt=0;rt<S;rt++){let ot=p+rt+z*B,ut=p+rt+z*(B+1),G=p+(rt+1)+z*(B+1),j=p+(rt+1)+z*B;l.push(ot,ut,j),l.push(ut,G,j),N+=6}a.addGroup(d,N,x),d+=N,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Vu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Bl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Gu={clone:rs,merge:Ne},Wu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends bi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wu,this.fragmentShader=qu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Vu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},as=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new X,Jc=new Kt,jc=new Kt,Ce=class extends as{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(Cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,jc),e.subVectors(jc,Jc)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,h=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/h,s*=c.width/l,n*=c.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gi=-90,Wi=1,_o=class extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Gi,Wi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Gi,Wi,t,e);r.layers=this.layers,this.add(r);let c=new Ce(Gi,Wi,t,e);c.layers=this.layers,this.add(c);let a=new Ce(Gi,Wi,t,e);a.layers=this.layers,this.add(a);let l=new Ce(Gi,Wi,t,e);l.layers=this.layers,this.add(l);let h=new Ce(Gi,Wi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,a,l]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,a,l,h,f]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),o=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(m,p,d),t.xr.enabled=o,n.texture.needsPMREMUpdate=!0}},Ir=class extends Ze{constructor(t,e,n,s,r,c,a,l,h,f){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,s,r,c,a,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ir(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:ni});r.uniforms.tEquirect.value=e;let c=new Vt(s,r),a=e.minFilter;return e.minFilter===nn&&(e.minFilter=xe),new _o(1,10,this).update(t,c),e.minFilter=a,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},Sa=new X,Xu=new X,Yu=new Yt,Dn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Sa.subVectors(n,e).cross(Xu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Sa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yu.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},pi=new rn,lr=new X,ai=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,c=new Dn){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],c=s[1],a=s[2],l=s[3],h=s[4],f=s[5],m=s[6],p=s[7],d=s[8],o=s[9],_=s[10],v=s[11],u=s[12],L=s[13],P=s[14],y=s[15];if(n[0].setComponents(l-r,p-h,v-d,y-u).normalize(),n[1].setComponents(l+r,p+h,v+d,y+u).normalize(),n[2].setComponents(l+c,p+f,v+o,y+L).normalize(),n[3].setComponents(l-c,p-f,v-o,y-L).normalize(),n[4].setComponents(l-a,p-m,v-_,y-P).normalize(),e===zn)n[5].setComponents(l+a,p+m,v+_,y+P).normalize();else if(e===Sr)n[5].setComponents(a,m,_,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lr.x=s.normal.x>0?t.max.x:t.min.x,lr.y=s.normal.y>0?t.max.y:t.min.y,lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function kl(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $u(i){let t=new WeakMap;function e(a,l){let h=a.array,f=a.usage,m=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,f),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:m}}function n(a,l,h){let f=l.array,m=l.updateRanges;if(i.bindBuffer(h,a),m.length===0)i.bufferSubData(h,0,f);else{m.sort((d,o)=>d.start-o.start);let p=0;for(let d=1;d<m.length;d++){let o=m[p],_=m[d];_.start<=o.start+o.count+1?o.count=Math.max(o.count,_.start+_.count-o.start):(++p,m[p]=_)}m.length=p+1;for(let d=0,o=m.length;d<o;d++){let _=m[d];i.bufferSubData(h,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=t.get(a);(!f||f.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:c}}var os=class i extends se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,f=l+1,m=t/a,p=e/l,d=[],o=[],_=[],v=[];for(let u=0;u<f;u++){let L=u*p-c;for(let P=0;P<h;P++){let y=P*m-r;o.push(y,-L,0),_.push(0,0,1),v.push(P/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let L=0;L<a;L++){let P=L+h*u,y=L+h*(u+1),D=L+1+h*(u+1),w=L+1+h*u;d.push(P,y,w),d.push(y,D,w)}this.setIndex(d),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ku=`#ifdef USE_ALPHAHASH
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
#endif`,Ju=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ju=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ef=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mf=`vec3 transformedNormal = objectNormal;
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
#endif`,bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pf=`#ifdef USE_ENVMAP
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
#endif`,If=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zf=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yf=`PhysicalMaterial material;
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
#endif`,$f=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,Kf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,td=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ed=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,id=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rd=`#if defined( USE_POINTS_UV )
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
#endif`,ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,od=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ld=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ud=`#ifdef USE_MORPHTARGETS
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
#endif`,fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,md=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xd=`#ifdef USE_NORMALMAP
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
#endif`,yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Md=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Td=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Id=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ud=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Dd=`float getShadowMask() {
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
}`,Fd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nd=`#ifdef USE_SKINNING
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
#endif`,zd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Od=`#ifdef USE_SKINNING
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
#endif`,Bd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gd=`#ifdef USE_TRANSMISSION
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
#endif`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,qd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$d=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kd=`uniform sampler2D t2D;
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
}`,Jd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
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
}`,np=`#if DEPTH_PACKING == 3200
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
}`,ip=`#define DISTANCE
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
}`,sp=`#define DISTANCE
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
}`,rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`uniform float scale;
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
}`,cp=`uniform vec3 diffuse;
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
}`,lp=`#include <common>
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
}`,hp=`uniform vec3 diffuse;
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
}`,up=`#define LAMBERT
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
}`,fp=`#define LAMBERT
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
}`,dp=`#define MATCAP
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
}`,pp=`#define MATCAP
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
}`,mp=`#define NORMAL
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
}`,gp=`#define NORMAL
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
}`,vp=`#define PHONG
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
}`,xp=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,_p=`#define STANDARD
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
}`,Mp=`#define TOON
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
}`,bp=`#define TOON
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
}`,Sp=`uniform float size;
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,Ap=`uniform float rotation;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Zu,alphahash_pars_fragment:Ku,alphamap_fragment:Ju,alphamap_pars_fragment:ju,alphatest_fragment:Qu,alphatest_pars_fragment:tf,aomap_fragment:ef,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:cf,iridescence_fragment:lf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:ff,clipping_planes_pars_vertex:df,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:xf,common:yf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:Mf,displacementmap_pars_vertex:bf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:Ef,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Rf,envmap_common_pars_fragment:Cf,envmap_pars_fragment:Pf,envmap_pars_vertex:If,envmap_physical_pars_fragment:Vf,envmap_vertex:Lf,fog_vertex:Uf,fog_pars_vertex:Df,fog_fragment:Ff,fog_pars_fragment:Nf,gradientmap_pars_fragment:zf,lightmap_pars_fragment:Of,lights_lambert_fragment:Bf,lights_lambert_pars_fragment:kf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:Wf,lights_phong_fragment:qf,lights_phong_pars_fragment:Xf,lights_physical_fragment:Yf,lights_physical_pars_fragment:$f,lights_fragment_begin:Zf,lights_fragment_maps:Kf,lights_fragment_end:Jf,logdepthbuf_fragment:jf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:td,logdepthbuf_vertex:ed,map_fragment:nd,map_pars_fragment:id,map_particle_fragment:sd,map_particle_pars_fragment:rd,metalnessmap_fragment:ad,metalnessmap_pars_fragment:od,morphinstance_vertex:cd,morphcolor_vertex:ld,morphnormal_vertex:hd,morphtarget_pars_vertex:ud,morphtarget_vertex:fd,normal_fragment_begin:dd,normal_fragment_maps:pd,normal_pars_fragment:md,normal_pars_vertex:gd,normal_vertex:vd,normalmap_pars_fragment:xd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:Md,iridescence_pars_fragment:bd,opaque_fragment:Sd,packing:wd,premultiplied_alpha_fragment:Ed,project_vertex:Td,dithering_fragment:Ad,dithering_pars_fragment:Rd,roughnessmap_fragment:Cd,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Id,shadowmap_pars_vertex:Ld,shadowmap_vertex:Ud,shadowmask_pars_fragment:Dd,skinbase_vertex:Fd,skinning_pars_vertex:Nd,skinning_vertex:zd,skinnormal_vertex:Od,specularmap_fragment:Bd,specularmap_pars_fragment:kd,tonemapping_fragment:Hd,tonemapping_pars_fragment:Vd,transmission_fragment:Gd,transmission_pars_fragment:Wd,uv_pars_fragment:qd,uv_pars_vertex:Xd,uv_vertex:Yd,worldpos_vertex:$d,background_vert:Zd,background_frag:Kd,backgroundCube_vert:Jd,backgroundCube_frag:jd,cube_vert:Qd,cube_frag:tp,depth_vert:ep,depth_frag:np,distanceRGBA_vert:ip,distanceRGBA_frag:sp,equirect_vert:rp,equirect_frag:ap,linedashed_vert:op,linedashed_frag:cp,meshbasic_vert:lp,meshbasic_frag:hp,meshlambert_vert:up,meshlambert_frag:fp,meshmatcap_vert:dp,meshmatcap_frag:pp,meshnormal_vert:mp,meshnormal_frag:gp,meshphong_vert:vp,meshphong_frag:xp,meshphysical_vert:yp,meshphysical_frag:_p,meshtoon_vert:Mp,meshtoon_frag:bp,points_vert:Sp,points_frag:wp,shadow_vert:Ep,shadow_frag:Tp,sprite_vert:Ap,sprite_frag:Rp},Lt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Mn={basic:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Ne([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Ne([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Ne([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ee(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Ne([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Ne([Lt.points,Lt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Ne([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Ne([Lt.common,Lt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Ne([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Ne([Lt.sprite,Lt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Ne([Lt.common,Lt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Ne([Lt.lights,Lt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Mn.physical={uniforms:Ne([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var hr={r:0,b:0,g:0},mi=new Ue,Cp=new Ht;function Pp(i,t,e,n,s,r,c){let a=new ee(0),l=r===!0?0:1,h,f,m=null,p=0,d=null;function o(L){let P=L.isScene===!0?L.background:null;return P&&P.isTexture&&(P=(L.backgroundBlurriness>0?e:t).get(P)),P}function _(L){let P=!1,y=o(L);y===null?u(a,l):y&&y.isColor&&(u(y,1),P=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,c):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||P)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(L,P){let y=o(P);y&&(y.isCubeTexture||y.mapping===Or)?(f===void 0&&(f=new Vt(new Fs(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:rs(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(D,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),mi.copy(P.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),f.material.uniforms.envMap.value=y,f.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Cp.makeRotationFromEuler(mi)),f.material.toneMapped=Qt.getTransfer(y.colorSpace)!==le,(m!==y||p!==y.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,m=y,p=y.version,d=i.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new Vt(new os(2,2),new Be({name:"BackgroundMaterial",uniforms:rs(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(y.colorSpace)!==le,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(m!==y||p!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,m=y,p=y.version,d=i.toneMapping),h.layers.enableAll(),L.unshift(h,h.geometry,h.material,0,0,null))}function u(L,P){L.getRGB(hr,Bl(i)),n.buffers.color.setClear(hr.r,hr.g,hr.b,P,c)}return{getClearColor:function(){return a},setClearColor:function(L,P=1){a.set(L),l=P,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,u(a,l)},render:_,addToRenderList:v}}function Ip(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,c=!1;function a(g,M,I,A,C){let z=!1,F=m(A,I,M);r!==F&&(r=F,h(r.object)),z=d(g,A,I,C),z&&o(g,A,I,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(z||c)&&(c=!1,y(g,M,I,A),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return i.createVertexArray()}function h(g){return i.bindVertexArray(g)}function f(g){return i.deleteVertexArray(g)}function m(g,M,I){let A=I.wireframe===!0,C=n[g.id];C===void 0&&(C={},n[g.id]=C);let z=C[M.id];z===void 0&&(z={},C[M.id]=z);let F=z[A];return F===void 0&&(F=p(l()),z[A]=F),F}function p(g){let M=[],I=[],A=[];for(let C=0;C<e;C++)M[C]=0,I[C]=0,A[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:A,object:g,attributes:{},index:null}}function d(g,M,I,A){let C=r.attributes,z=M.attributes,F=0,k=I.getAttributes();for(let N in k)if(k[N].location>=0){let B=C[N],rt=z[N];if(rt===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(rt=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(rt=g.instanceColor)),B===void 0||B.attribute!==rt||rt&&B.data!==rt.data)return!0;F++}return r.attributesNum!==F||r.index!==A}function o(g,M,I,A){let C={},z=M.attributes,F=0,k=I.getAttributes();for(let N in k)if(k[N].location>=0){let B=z[N];B===void 0&&(N==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),N==="instanceColor"&&g.instanceColor&&(B=g.instanceColor));let rt={};rt.attribute=B,B&&B.data&&(rt.data=B.data),C[N]=rt,F++}r.attributes=C,r.attributesNum=F,r.index=A}function _(){let g=r.newAttributes;for(let M=0,I=g.length;M<I;M++)g[M]=0}function v(g){u(g,0)}function u(g,M){let I=r.newAttributes,A=r.enabledAttributes,C=r.attributeDivisors;I[g]=1,A[g]===0&&(i.enableVertexAttribArray(g),A[g]=1),C[g]!==M&&(i.vertexAttribDivisor(g,M),C[g]=M)}function L(){let g=r.newAttributes,M=r.enabledAttributes;for(let I=0,A=M.length;I<A;I++)M[I]!==g[I]&&(i.disableVertexAttribArray(I),M[I]=0)}function P(g,M,I,A,C,z,F){F===!0?i.vertexAttribIPointer(g,M,I,C,z):i.vertexAttribPointer(g,M,I,A,C,z)}function y(g,M,I,A){_();let C=A.attributes,z=I.getAttributes(),F=M.defaultAttributeValues;for(let k in z){let N=z[k];if(N.location>=0){let Y=C[k];if(Y===void 0&&(k==="instanceMatrix"&&g.instanceMatrix&&(Y=g.instanceMatrix),k==="instanceColor"&&g.instanceColor&&(Y=g.instanceColor)),Y!==void 0){let B=Y.normalized,rt=Y.itemSize,ot=t.get(Y);if(ot===void 0)continue;let ut=ot.buffer,G=ot.type,j=ot.bytesPerElement,H=G===i.INT||G===i.UNSIGNED_INT||Y.gpuType===Zo;if(Y.isInterleavedBufferAttribute){let V=Y.data,Q=V.stride,at=Y.offset;if(V.isInstancedInterleavedBuffer){for(let ht=0;ht<N.locationSize;ht++)u(N.location+ht,V.meshPerAttribute);g.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<N.locationSize;ht++)v(N.location+ht);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let ht=0;ht<N.locationSize;ht++)P(N.location+ht,rt/N.locationSize,G,B,Q*j,(at+rt/N.locationSize*ht)*j,H)}else{if(Y.isInstancedBufferAttribute){for(let V=0;V<N.locationSize;V++)u(N.location+V,Y.meshPerAttribute);g.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let V=0;V<N.locationSize;V++)v(N.location+V);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let V=0;V<N.locationSize;V++)P(N.location+V,rt/N.locationSize,G,B,rt*j,rt/N.locationSize*V*j,H)}}else if(F!==void 0){let B=F[k];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(N.location,B);break;case 3:i.vertexAttrib3fv(N.location,B);break;case 4:i.vertexAttrib4fv(N.location,B);break;default:i.vertexAttrib1fv(N.location,B)}}}}L()}function D(){T();for(let g in n){let M=n[g];for(let I in M){let A=M[I];for(let C in A)f(A[C].object),delete A[C];delete M[I]}delete n[g]}}function w(g){if(n[g.id]===void 0)return;let M=n[g.id];for(let I in M){let A=M[I];for(let C in A)f(A[C].object),delete A[C];delete M[I]}delete n[g.id]}function S(g){for(let M in n){let I=n[M];if(I[g.id]===void 0)continue;let A=I[g.id];for(let C in A)f(A[C].object),delete A[C];delete I[g.id]}}function T(){x(),c=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:x,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:S,initAttributes:_,enableAttribute:v,disableUnusedAttributes:L}}function Lp(i,t,e){let n;function s(h){n=h}function r(h,f){i.drawArrays(n,h,f),e.update(f,n,1)}function c(h,f,m){m!==0&&(i.drawArraysInstanced(n,h,f,m),e.update(f,n,m))}function a(h,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,f,0,m);let d=0;for(let o=0;o<m;o++)d+=f[o];e.update(d,n,1)}function l(h,f,m,p){if(m===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let o=0;o<h.length;o++)c(h[o],f[o],p[o]);else{d.multiDrawArraysInstancedWEBGL(n,h,0,f,0,p,0,m);let o=0;for(let _=0;_<m;_++)o+=f[_]*p[_];e.update(o,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Up(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(S){return!(S!==we&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let T=S===mn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Bn&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==dn&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let m=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),o=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),L=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=o>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:c,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:m,reverseDepthBuffer:p,maxTextures:d,maxVertexTextures:o,maxTextureSize:_,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:L,maxVaryings:P,maxFragmentUniforms:y,vertexTextures:D,maxSamples:w}}function Dp(i){let t=this,e=null,n=0,s=!1,r=!1,c=new Dn,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let d=m.length!==0||p||n!==0||s;return s=p,n=m.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=f(m,p,0)},this.setState=function(m,p,d){let o=m.clippingPlanes,_=m.clipIntersection,v=m.clipShadows,u=i.get(m);if(!s||o===null||o.length===0||r&&!v)r?f(null):h();else{let L=r?0:n,P=L*4,y=u.clippingState||null;l.value=y,y=f(o,p,P,d);for(let D=0;D!==P;++D)y[D]=e[D];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=L}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,p,d,o){let _=m!==null?m.length:0,v=null;if(_!==0){if(v=l.value,o!==!0||v===null){let u=d+_*4,L=p.matrixWorldInverse;a.getNormalMatrix(L),(v===null||v.length<u)&&(v=new Float32Array(u));for(let P=0,y=d;P!==_;++P,y+=4)c.copy(m[P]).applyMatrix4(L,a),c.normal.toArray(v,y),v[y+3]=c.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}function Fp(i){let t=new WeakMap;function e(c,a){return a===Ha?c.mapping=Qi:a===Va&&(c.mapping=ts),c}function n(c){if(c&&c.isTexture){let a=c.mapping;if(a===Ha||a===Va)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let h=new Mo(l.height);return h.fromEquirectangularTexture(i,c),t.set(c,h),c.addEventListener("dispose",s),e(h.texture,c.mapping)}else return null}}return c}function s(c){let a=c.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ns=class extends as{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,c=r+h*this.view.width,a-=f*this.view.offsetY,l=a-f*this.view.height}this.projectionMatrix.makeOrthographic(r,c,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yi=4,Qc=[.125,.215,.35,.446,.526,.582],yi=20,wa=new Ns,tl=new ee,Ea=null,Ta=0,Aa=0,Ra=!1,vi=(1+Math.sqrt(5))/2,qi=1/vi,el=[new X(-vi,qi,0),new X(vi,qi,0),new X(-qi,0,vi),new X(qi,0,vi),new X(0,vi,-qi),new X(0,vi,qi),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Lr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,Ta,Aa),this._renderer.xr.enabled=Ra,t.scissorTest=!1,ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),Ta=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),Ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xe,minFilter:xe,generateMipmaps:!1,type:mn,format:we,colorSpace:oi,depthBuffer:!1},s=nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Np(r)),this._blurMaterial=zp(r,t,e)}return s}_compileMaterial(t){let e=new Vt(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,n,s){let a=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,p=f.toneMapping;f.getClearColor(tl),f.toneMapping=bn,f.autoClear=!1;let d=new Rr({name:"PMREM.Background",side:Ge,depthWrite:!1,depthTest:!1}),o=new Vt(new Fs,d),_=!1,v=t.background;v?v.isColor&&(d.color.copy(v),t.background=null,_=!0):(d.color.copy(tl),_=!0);for(let u=0;u<6;u++){let L=u%3;L===0?(a.up.set(0,l[u],0),a.lookAt(h[u],0,0)):L===1?(a.up.set(0,0,l[u]),a.lookAt(0,h[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,h[u]));let P=this._cubeSize;ur(s,L*P,u>2?P:0,P,P),f.setRenderTarget(s),_&&f.render(o,a),f.render(t,a)}o.geometry.dispose(),o.material.dispose(),f.toneMapping=p,f.autoClear=m,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Qi||t.mapping===ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=il());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new Vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,wa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=el[(s-r-1)%el.length];this._blur(t,r-1,r,c,a)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,a){let l=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,m=new Vt(this._lodPlanes[s],h),p=h.uniforms,d=this._sizeLods[n]-1,o=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*yi-1),_=r/o,v=isFinite(r)?1+Math.floor(f*_):yi;v>yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${yi}`);let u=[],L=0;for(let S=0;S<yi;++S){let T=S/_,x=Math.exp(-T*T/2);u.push(x),S===0?L+=x:S<v&&(L+=2*x)}for(let S=0;S<u.length;S++)u[S]=u[S]/L;p.envMap.value=t.texture,p.samples.value=v,p.weights.value=u,p.latitudinal.value=c==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:P}=this;p.dTheta.value=o,p.mipInt.value=P-n;let y=this._sizeLods[s],D=3*y*(s>P-Yi?s-P+Yi:0),w=4*(this._cubeSize-y);ur(e,D,w,3*y,2*y),l.setRenderTarget(e),l.render(m,wa)}};function Np(i){let t=[],e=[],n=[],s=i,r=i-Yi+1+Qc.length;for(let c=0;c<r;c++){let a=Math.pow(2,s);e.push(a);let l=1/a;c>i-Yi?l=Qc[c-i+Yi-1]:c===0&&(l=0),n.push(l);let h=1/(a-2),f=-h,m=1+h,p=[f,f,m,f,m,m,f,f,m,m,f,m],d=6,o=6,_=3,v=2,u=1,L=new Float32Array(_*o*d),P=new Float32Array(v*o*d),y=new Float32Array(u*o*d);for(let w=0;w<d;w++){let S=w%3*2/3-1,T=w>2?0:-1,x=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];L.set(x,_*o*w),P.set(p,v*o*w);let g=[w,w,w,w,w,w];y.set(g,u*o*w)}let D=new se;D.setAttribute("position",new $t(L,_)),D.setAttribute("uv",new $t(P,v)),D.setAttribute("faceIndex",new $t(y,u)),t.push(D),s>Yi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nl(i,t,e){let n=new Oe(i,t,e);return n.texture.mapping=Or,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function zp(i,t,e){let n=new Float32Array(yi),s=new X(0,1,0);return new Be({name:"SphericalGaussianBlur",defines:{n:yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function il(){return new Be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:nc(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function sl(){return new Be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nc(),fragmentShader:`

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
	`}function Op(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===Ha||l===Va,f=l===Qi||l===ts;if(h||f){let m=t.get(a),p=m!==void 0?m.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new Lr(i)),m=h?e.fromEquirectangular(a,m):e.fromCubemap(a,m),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),m.texture;if(m!==void 0)return m.texture;{let d=a.image;return h&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new Lr(i)),m=h?e.fromEquirectangular(a):e.fromCubemap(a),m.texture.pmremVersion=a.pmremVersion,t.set(a,m),a.addEventListener("dispose",r),m.texture):null}}}return a}function s(a){let l=0,h=6;for(let f=0;f<h;f++)a[f]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function Bp(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kp(i,t,e,n){let s={},r=new WeakMap;function c(m){let p=m.target;p.index!==null&&t.remove(p.index);for(let o in p.attributes)t.remove(p.attributes[o]);for(let o in p.morphAttributes){let _=p.morphAttributes[o];for(let v=0,u=_.length;v<u;v++)t.remove(_[v])}p.removeEventListener("dispose",c),delete s[p.id];let d=r.get(p);d&&(t.remove(d),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(m,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function l(m){let p=m.attributes;for(let o in p)t.update(p[o],i.ARRAY_BUFFER);let d=m.morphAttributes;for(let o in d){let _=d[o];for(let v=0,u=_.length;v<u;v++)t.update(_[v],i.ARRAY_BUFFER)}}function h(m){let p=[],d=m.index,o=m.attributes.position,_=0;if(d!==null){let L=d.array;_=d.version;for(let P=0,y=L.length;P<y;P+=3){let D=L[P+0],w=L[P+1],S=L[P+2];p.push(D,w,w,S,S,D)}}else if(o!==void 0){let L=o.array;_=o.version;for(let P=0,y=L.length/3-1;P<y;P+=3){let D=P+0,w=P+1,S=P+2;p.push(D,w,w,S,S,D)}}else return;let v=new(Nl(p)?Pr:Cr)(p,1);v.version=_;let u=r.get(m);u&&t.remove(u),r.set(m,v)}function f(m){let p=r.get(m);if(p){let d=m.index;d!==null&&p.version<d.version&&h(m)}else h(m);return r.get(m)}return{get:a,update:l,getWireframeAttribute:f}}function Hp(i,t,e){let n;function s(p){n=p}let r,c;function a(p){r=p.type,c=p.bytesPerElement}function l(p,d){i.drawElements(n,d,r,p*c),e.update(d,n,1)}function h(p,d,o){o!==0&&(i.drawElementsInstanced(n,d,r,p*c,o),e.update(d,n,o))}function f(p,d,o){if(o===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,p,0,o);let v=0;for(let u=0;u<o;u++)v+=d[u];e.update(v,n,1)}function m(p,d,o,_){if(o===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<p.length;u++)h(p[u]/c,d[u],_[u]);else{v.multiDrawElementsInstancedWEBGL(n,d,0,r,p,0,_,0,o);let u=0;for(let L=0;L<o;L++)u+=d[L]*_[L];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=f,this.renderMultiDrawInstances=m}function Vp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,a){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gp(i,t,e){let n=new WeakMap,s=new oe;function r(c,a,l){let h=c.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=f!==void 0?f.length:0,p=n.get(a);if(p===void 0||p.count!==m){let x=function(){S.dispose(),n.delete(a),a.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,o=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],L=a.morphAttributes.color||[],P=0;d===!0&&(P=1),o===!0&&(P=2),_===!0&&(P=3);let y=a.attributes.position.count*P,D=1;y>t.maxTextureSize&&(D=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*D*4*m),S=new ss(w,y,D,m);S.type=dn,S.needsUpdate=!0;let T=P*4;for(let g=0;g<m;g++){let M=v[g],I=u[g],A=L[g],C=y*D*4*g;for(let z=0;z<M.count;z++){let F=z*T;d===!0&&(s.fromBufferAttribute(M,z),w[C+F+0]=s.x,w[C+F+1]=s.y,w[C+F+2]=s.z,w[C+F+3]=0),o===!0&&(s.fromBufferAttribute(I,z),w[C+F+4]=s.x,w[C+F+5]=s.y,w[C+F+6]=s.z,w[C+F+7]=0),_===!0&&(s.fromBufferAttribute(A,z),w[C+F+8]=s.x,w[C+F+9]=s.y,w[C+F+10]=s.z,w[C+F+11]=A.itemSize===4?s.w:1)}}p={count:m,texture:S,size:new Kt(y,D)},n.set(a,p),a.addEventListener("dispose",x)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let o=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",o),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Wp(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,f=l.geometry,m=t.get(l,f);if(s.get(m)!==h&&(t.update(m),s.set(m,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return m}function c(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:c}}var cs=class extends Ze{constructor(t,e,n,s,r,c,a,l,h,f=Zi){if(f!==Zi&&f!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Zi&&(n=kn),n===void 0&&f===is&&(n=ns),super(null,s,r,c,a,l,f,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ze,this.minFilter=l!==void 0?l:ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hl=new Ze,rl=new cs(1,1),Vl=new ss,Gl=new Ds,Wl=new Ir,al=[],ol=[],cl=new Float32Array(16),ll=new Float32Array(9),hl=new Float32Array(4);function gs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=al[s];if(r===void 0&&(r=new Float32Array(s),al[s]=r),t!==0){n.toArray(r,0);for(let c=1,a=0;c!==t;++c)a+=e,i[c].toArray(r,a)}return r}function Ee(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Gr(i,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function qp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function Yp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function $p(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function Zp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;hl.set(n),i.uniformMatrix2fv(this.addr,!1,hl),Te(e,n)}}function Kp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;ll.set(n),i.uniformMatrix3fv(this.addr,!1,ll),Te(e,n)}}function Jp(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ee(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(Ee(e,n))return;cl.set(n),i.uniformMatrix4fv(this.addr,!1,cl),Te(e,n)}}function jp(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qp(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function nm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rl.compareFunction=Hr,r=rl):r=Hl,e.setTexture2D(t||r,s)}function om(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gl,s)}function cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wl,s)}function lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vl,s)}function hm(i){switch(i){case 5126:return qp;case 35664:return Xp;case 35665:return Yp;case 35666:return $p;case 35674:return Zp;case 35675:return Kp;case 35676:return Jp;case 5124:case 35670:return jp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return sm;case 36296:return rm;case 35678:case 36198:case 36298:case 36306:case 35682:return am;case 35679:case 36299:case 36307:return om;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}function um(i,t){i.uniform1fv(this.addr,t)}function fm(i,t){let e=gs(t,this.size,2);i.uniform2fv(this.addr,e)}function dm(i,t){let e=gs(t,this.size,3);i.uniform3fv(this.addr,e)}function pm(i,t){let e=gs(t,this.size,4);i.uniform4fv(this.addr,e)}function mm(i,t){let e=gs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gm(i,t){let e=gs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function vm(i,t){let e=gs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xm(i,t){i.uniform1iv(this.addr,t)}function ym(i,t){i.uniform2iv(this.addr,t)}function _m(i,t){i.uniform3iv(this.addr,t)}function Mm(i,t){i.uniform4iv(this.addr,t)}function bm(i,t){i.uniform1uiv(this.addr,t)}function Sm(i,t){i.uniform2uiv(this.addr,t)}function wm(i,t){i.uniform3uiv(this.addr,t)}function Em(i,t){i.uniform4uiv(this.addr,t)}function Tm(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||Hl,r[c])}function Am(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Gl,r[c])}function Rm(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Wl,r[c])}function Cm(i,t,e){let n=this.cache,s=t.length,r=Gr(e,s);Ee(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||Vl,r[c])}function Pm(i){switch(i){case 5126:return um;case 35664:return fm;case 35665:return dm;case 35666:return pm;case 35674:return mm;case 35675:return gm;case 35676:return vm;case 5124:case 35670:return xm;case 35667:case 35671:return ym;case 35668:case 35672:return _m;case 35669:case 35673:return Mm;case 5125:return bm;case 36294:return Sm;case 36295:return wm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Am;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Cm}}var bo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=hm(e.type)}},So=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pm(e.type)}},wo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ca=/(\w+)(\])?(\[|\.)?/g;function ul(i,t){i.seq.push(t),i.map[t.id]=t}function Im(i,t,e){let n=i.name,s=n.length;for(Ca.lastIndex=0;;){let r=Ca.exec(n),c=Ca.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&c+2===s){ul(e,h===void 0?new bo(a,i,t):new So(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new wo(a),ul(e,m)),e=m}}}var Ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);Im(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function fl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Lm=37297,Um=0;function Dm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let a=c+1;n.push(`${a===t?">":" "} ${a}: ${e[c]}`)}return n.join(`
`)}var dl=new Yt;function Fm(i){Qt._getMatrix(dl,Qt.workingColorSpace,i);let t=`mat3( ${dl.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Dm(i.getShaderSource(t),c)}else return s}function Nm(i,t){let e=Fm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function zm(i,t){let e;switch(t){case Vh:e="Linear";break;case Gh:e="Reinhard";break;case Wh:e="Cineon";break;case qh:e="ACESFilmic";break;case Yh:e="AgX";break;case $h:e="Neutral";break;case Xh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fr=new X;function Om(){Qt.getLuminanceCoefficients(fr);let i=fr.x.toFixed(4),t=fr.y.toFixed(4),e=fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function km(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hm(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:a}}return e}function Rs(i){return i!==""}function ml(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(i){return i.replace(Vm,Wm)}var Gm=new Map;function Wm(i,t){let e=Zt[t];if(e===void 0){let n=Gm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eo(e)}var qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(i){return i.replace(qm,Xm)}function Xm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ym(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===El?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Un&&(t="SHADOWMAP_TYPE_VSM"),t}function $m(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qi:case ts:t="ENVMAP_TYPE_CUBE";break;case Or:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ts:t="ENVMAP_MODE_REFRACTION";break}return t}function Km(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tl:t="ENVMAP_BLENDING_MULTIPLY";break;case kh:t="ENVMAP_BLENDING_MIX";break;case Hh:t="ENVMAP_BLENDING_ADD";break}return t}function Jm(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function jm(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,a=e.fragmentShader,l=Ym(e),h=$m(e),f=Zm(e),m=Km(e),p=Jm(e),d=Bm(e),o=km(r),_=s.createProgram(),v,u,L=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o].filter(Rs).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o].filter(Rs).join(`
`),u.length>0&&(u+=`
`)):(v=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),u=[xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,o,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bn?"#define TONE_MAPPING":"",e.toneMapping!==bn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==bn?zm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Nm("linearToOutputTexel",e.outputColorSpace),Om(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),c=Eo(c),c=ml(c,e),c=gl(c,e),a=Eo(a),a=ml(a,e),a=gl(a,e),c=vl(c),a=vl(a),e.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===ye?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ye?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let P=L+v+c,y=L+u+a,D=fl(s,s.VERTEX_SHADER,P),w=fl(s,s.FRAGMENT_SHADER,y);s.attachShader(_,D),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function S(M){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_).trim(),A=s.getShaderInfoLog(D).trim(),C=s.getShaderInfoLog(w).trim(),z=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,w);else{let k=pl(s,D,"vertex"),N=pl(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+k+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(A===""||C==="")&&(F=!1);F&&(M.diagnostics={runnable:z,programLog:I,vertexShader:{log:A,prefix:v},fragmentShader:{log:C,prefix:u}})}s.deleteShader(D),s.deleteShader(w),T=new Ji(s,_),x=Hm(s,_)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let x;this.getAttributes=function(){return x===void 0&&S(this),x};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,Lm)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Um++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=w,this}var Qm=0,To=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ao(t),e.set(t,n)),n}},Ao=class{constructor(t){this.id=Qm++,this.code=t,this.usedTimes=0}};function t0(i,t,e,n,s,r,c){let a=new Ar,l=new To,h=new Set,f=[],m=s.logarithmicDepthBuffer,p=s.vertexTextures,d=s.precision,o={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return h.add(x),x===0?"uv":`uv${x}`}function v(x,g,M,I,A){let C=I.fog,z=A.geometry,F=x.isMeshStandardMaterial?I.environment:null,k=(x.isMeshStandardMaterial?e:t).get(x.envMap||F),N=k&&k.mapping===Or?k.image.height:null,Y=o[x.type];x.precision!==null&&(d=s.getMaxPrecision(x.precision),d!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));let B=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,rt=B!==void 0?B.length:0,ot=0;z.morphAttributes.position!==void 0&&(ot=1),z.morphAttributes.normal!==void 0&&(ot=2),z.morphAttributes.color!==void 0&&(ot=3);let ut,G,j,H;if(Y){let re=Mn[Y];ut=re.vertexShader,G=re.fragmentShader}else ut=x.vertexShader,G=x.fragmentShader,l.update(x),j=l.getVertexShaderID(x),H=l.getFragmentShaderID(x);let V=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),at=A.isInstancedMesh===!0,ht=A.isBatchedMesh===!0,St=!!x.map,tt=!!x.matcap,Z=!!k,R=!!x.aoMap,ct=!!x.lightMap,J=!!x.bumpMap,q=!!x.normalMap,lt=!!x.displacementMap,At=!!x.emissiveMap,ft=!!x.metalnessMap,E=!!x.roughnessMap,b=x.anisotropy>0,W=x.clearcoat>0,O=x.dispersion>0,K=x.iridescence>0,nt=x.sheen>0,bt=x.transmission>0,vt=b&&!!x.anisotropyMap,_t=W&&!!x.clearcoatMap,Dt=W&&!!x.clearcoatNormalMap,Mt=W&&!!x.clearcoatRoughnessMap,Et=K&&!!x.iridescenceMap,it=K&&!!x.iridescenceThicknessMap,xt=nt&&!!x.sheenColorMap,gt=nt&&!!x.sheenRoughnessMap,wt=!!x.specularMap,Ct=!!x.specularColorMap,Nt=!!x.specularIntensityMap,$=bt&&!!x.transmissionMap,Tt=bt&&!!x.thicknessMap,pt=!!x.gradientMap,yt=!!x.alphaMap,Pt=x.alphaTest>0,It=!!x.alphaHash,Gt=!!x.extensions,ue=bn;x.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ue=i.toneMapping);let ce={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:ut,fragmentShader:G,defines:x.defines,customVertexShaderID:j,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:ht,batchingColor:ht&&A._colorsTexture!==null,instancing:at,instancingColor:at&&A.instanceColor!==null,instancingMorph:at&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:oi,alphaToCoverage:!!x.alphaToCoverage,map:St,matcap:tt,envMap:Z,envMapMode:Z&&k.mapping,envMapCubeUVHeight:N,aoMap:R,lightMap:ct,bumpMap:J,normalMap:q,displacementMap:p&&lt,emissiveMap:At,normalMapObjectSpace:q&&x.normalMapType===Qh,normalMapTangentSpace:q&&x.normalMapType===jh,metalnessMap:ft,roughnessMap:E,anisotropy:b,anisotropyMap:vt,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:Dt,clearcoatRoughnessMap:Mt,dispersion:O,iridescence:K,iridescenceMap:Et,iridescenceThicknessMap:it,sheen:nt,sheenColorMap:xt,sheenRoughnessMap:gt,specularMap:wt,specularColorMap:Ct,specularIntensityMap:Nt,transmission:bt,transmissionMap:$,thicknessMap:Tt,gradientMap:pt,opaque:x.transparent===!1&&x.blending===$i&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:Pt,alphaHash:It,combine:x.combine,mapUv:St&&_(x.map.channel),aoMapUv:R&&_(x.aoMap.channel),lightMapUv:ct&&_(x.lightMap.channel),bumpMapUv:J&&_(x.bumpMap.channel),normalMapUv:q&&_(x.normalMap.channel),displacementMapUv:lt&&_(x.displacementMap.channel),emissiveMapUv:At&&_(x.emissiveMap.channel),metalnessMapUv:ft&&_(x.metalnessMap.channel),roughnessMapUv:E&&_(x.roughnessMap.channel),anisotropyMapUv:vt&&_(x.anisotropyMap.channel),clearcoatMapUv:_t&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:it&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(x.sheenRoughnessMap.channel),specularMapUv:wt&&_(x.specularMap.channel),specularColorMapUv:Ct&&_(x.specularColorMap.channel),specularIntensityMapUv:Nt&&_(x.specularIntensityMap.channel),transmissionMapUv:$&&_(x.transmissionMap.channel),thicknessMapUv:Tt&&_(x.thicknessMap.channel),alphaMapUv:yt&&_(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(q||b),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!z.attributes.uv&&(St||yt),fog:!!C,useFog:x.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Q,skinning:A.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:ot,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:St&&x.map.isVideoTexture===!0&&Qt.getTransfer(x.map.colorSpace)===le,decodeVideoTextureEmissive:At&&x.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(x.emissiveMap.colorSpace)===le,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ae,flipSided:x.side===Ge,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ce.vertexUv1s=h.has(1),ce.vertexUv2s=h.has(2),ce.vertexUv3s=h.has(3),h.clear(),ce}function u(x){let g=[];if(x.shaderID?g.push(x.shaderID):(g.push(x.customVertexShaderID),g.push(x.customFragmentShaderID)),x.defines!==void 0)for(let M in x.defines)g.push(M),g.push(x.defines[M]);return x.isRawShaderMaterial===!1&&(L(g,x),P(g,x),g.push(i.outputColorSpace)),g.push(x.customProgramCacheKey),g.join()}function L(x,g){x.push(g.precision),x.push(g.outputColorSpace),x.push(g.envMapMode),x.push(g.envMapCubeUVHeight),x.push(g.mapUv),x.push(g.alphaMapUv),x.push(g.lightMapUv),x.push(g.aoMapUv),x.push(g.bumpMapUv),x.push(g.normalMapUv),x.push(g.displacementMapUv),x.push(g.emissiveMapUv),x.push(g.metalnessMapUv),x.push(g.roughnessMapUv),x.push(g.anisotropyMapUv),x.push(g.clearcoatMapUv),x.push(g.clearcoatNormalMapUv),x.push(g.clearcoatRoughnessMapUv),x.push(g.iridescenceMapUv),x.push(g.iridescenceThicknessMapUv),x.push(g.sheenColorMapUv),x.push(g.sheenRoughnessMapUv),x.push(g.specularMapUv),x.push(g.specularColorMapUv),x.push(g.specularIntensityMapUv),x.push(g.transmissionMapUv),x.push(g.thicknessMapUv),x.push(g.combine),x.push(g.fogExp2),x.push(g.sizeAttenuation),x.push(g.morphTargetsCount),x.push(g.morphAttributeCount),x.push(g.numDirLights),x.push(g.numPointLights),x.push(g.numSpotLights),x.push(g.numSpotLightMaps),x.push(g.numHemiLights),x.push(g.numRectAreaLights),x.push(g.numDirLightShadows),x.push(g.numPointLightShadows),x.push(g.numSpotLightShadows),x.push(g.numSpotLightShadowsWithMaps),x.push(g.numLightProbes),x.push(g.shadowMapType),x.push(g.toneMapping),x.push(g.numClippingPlanes),x.push(g.numClipIntersection),x.push(g.depthPacking)}function P(x,g){a.disableAll(),g.supportsVertexTextures&&a.enable(0),g.instancing&&a.enable(1),g.instancingColor&&a.enable(2),g.instancingMorph&&a.enable(3),g.matcap&&a.enable(4),g.envMap&&a.enable(5),g.normalMapObjectSpace&&a.enable(6),g.normalMapTangentSpace&&a.enable(7),g.clearcoat&&a.enable(8),g.iridescence&&a.enable(9),g.alphaTest&&a.enable(10),g.vertexColors&&a.enable(11),g.vertexAlphas&&a.enable(12),g.vertexUv1s&&a.enable(13),g.vertexUv2s&&a.enable(14),g.vertexUv3s&&a.enable(15),g.vertexTangents&&a.enable(16),g.anisotropy&&a.enable(17),g.alphaHash&&a.enable(18),g.batching&&a.enable(19),g.dispersion&&a.enable(20),g.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reverseDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),x.push(a.mask)}function y(x){let g=o[x.type],M;if(g){let I=Mn[g];M=Gu.clone(I.uniforms)}else M=x.uniforms;return M}function D(x,g){let M;for(let I=0,A=f.length;I<A;I++){let C=f[I];if(C.cacheKey===g){M=C,++M.usedTimes;break}}return M===void 0&&(M=new jm(i,g,x,r),f.push(M)),M}function w(x){if(--x.usedTimes===0){let g=f.indexOf(x);f[g]=f[f.length-1],f.pop(),x.destroy()}}function S(x){l.remove(x)}function T(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:D,releaseProgram:w,releaseShaderCache:S,programs:f,dispose:T}}function e0(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let a=i.get(c);return a===void 0&&(a={},i.set(c,a)),a}function n(c){i.delete(c)}function s(c,a,l){i.get(c)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function n0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _l(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(m,p,d,o,_,v){let u=i[t];return u===void 0?(u={id:m.id,object:m,geometry:p,material:d,groupOrder:o,renderOrder:m.renderOrder,z:_,group:v},i[t]=u):(u.id=m.id,u.object=m,u.geometry=p,u.material=d,u.groupOrder=o,u.renderOrder=m.renderOrder,u.z=_,u.group=v),t++,u}function a(m,p,d,o,_,v){let u=c(m,p,d,o,_,v);d.transmission>0?n.push(u):d.transparent===!0?s.push(u):e.push(u)}function l(m,p,d,o,_,v){let u=c(m,p,d,o,_,v);d.transmission>0?n.unshift(u):d.transparent===!0?s.unshift(u):e.unshift(u)}function h(m,p){e.length>1&&e.sort(m||n0),n.length>1&&n.sort(p||yl),s.length>1&&s.sort(p||yl)}function f(){for(let m=t,p=i.length;m<p;m++){let d=i[m];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:f,sort:h}}function i0(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new _l,i.set(n,[c])):s>=r.length?(c=new _l,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function s0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new ee};break;case"SpotLight":e={position:new X,direction:new X,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function r0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a0=0;function o0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function c0(i){let t=new s0,e=r0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new X);let s=new X,r=new Ht,c=new Ht;function a(h){let f=0,m=0,p=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let d=0,o=0,_=0,v=0,u=0,L=0,P=0,y=0,D=0,w=0,S=0;h.sort(o0);for(let x=0,g=h.length;x<g;x++){let M=h[x],I=M.color,A=M.intensity,C=M.distance,z=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)f+=I.r*A,m+=I.g*A,p+=I.b*A;else if(M.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(M.sh.coefficients[F],A);S++}else if(M.isDirectionalLight){let F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let k=M.shadow,N=e.get(M);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=M.shadow.matrix,L++}n.directional[d]=F,d++}else if(M.isSpotLight){let F=t.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(I).multiplyScalar(A),F.distance=C,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,n.spot[_]=F;let k=M.shadow;if(M.map&&(n.spotLightMap[D]=M.map,D++,k.updateMatrices(M),M.castShadow&&w++),n.spotLightMatrix[_]=k.matrix,M.castShadow){let N=e.get(M);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=z,y++}_++}else if(M.isRectAreaLight){let F=t.get(M);F.color.copy(I).multiplyScalar(A),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),n.rectArea[v]=F,v++}else if(M.isPointLight){let F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let k=M.shadow,N=e.get(M);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,n.pointShadow[o]=N,n.pointShadowMap[o]=z,n.pointShadowMatrix[o]=M.shadow.matrix,P++}n.point[o]=F,o++}else if(M.isHemisphereLight){let F=t.get(M);F.skyColor.copy(M.color).multiplyScalar(A),F.groundColor.copy(M.groundColor).multiplyScalar(A),n.hemi[u]=F,u++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==d||T.pointLength!==o||T.spotLength!==_||T.rectAreaLength!==v||T.hemiLength!==u||T.numDirectionalShadows!==L||T.numPointShadows!==P||T.numSpotShadows!==y||T.numSpotMaps!==D||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=v,n.point.length=o,n.hemi.length=u,n.directionalShadow.length=L,n.directionalShadowMap.length=L,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=L,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=y+D-w,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=S,T.directionalLength=d,T.pointLength=o,T.spotLength=_,T.rectAreaLength=v,T.hemiLength=u,T.numDirectionalShadows=L,T.numPointShadows=P,T.numSpotShadows=y,T.numSpotMaps=D,T.numLightProbes=S,n.version=a0++)}function l(h,f){let m=0,p=0,d=0,o=0,_=0,v=f.matrixWorldInverse;for(let u=0,L=h.length;u<L;u++){let P=h[u];if(P.isDirectionalLight){let y=n.directional[m];y.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),m++}else if(P.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(P.isRectAreaLight){let y=n.rectArea[o];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(v),c.identity(),r.copy(P.matrixWorld),r.premultiply(v),c.extractRotation(r),y.halfWidth.set(P.width*.5,0,0),y.halfHeight.set(0,P.height*.5,0),y.halfWidth.applyMatrix4(c),y.halfHeight.applyMatrix4(c),o++}else if(P.isPointLight){let y=n.point[p];y.position.setFromMatrixPosition(P.matrixWorld),y.position.applyMatrix4(v),p++}else if(P.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(P.matrixWorld),y.direction.transformDirection(v),_++}}}return{setup:a,setupView:l,state:n}}function Ml(i){let t=new c0(i),e=[],n=[];function s(f){h.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function c(f){n.push(f)}function a(){t.setup(e)}function l(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:c}}function l0(i){let t=new WeakMap;function e(s,r=0){let c=t.get(s),a;return c===void 0?(a=new Ml(i),t.set(s,[a])):r>=c.length?(a=new Ml(i),c.push(a)):a=c[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ro=class extends bi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends bi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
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
}`;function f0(i,t,e){let n=new ai,s=new Kt,r=new Kt,c=new oe,a=new Ro({depthPacking:Jh}),l=new Co,h={},f=e.maxTextureSize,m={[ii]:Ge,[Ge]:ii,[ae]:ae},p=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:h0,fragmentShader:u0}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let o=new se;o.setAttribute("position",new $t(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Vt(o,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=El;let u=this.type;this.render=function(w,S,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;let x=i.getRenderTarget(),g=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),I=i.state;I.setBlending(ni),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let A=u!==Un&&this.type===Un,C=u===Un&&this.type!==Un;for(let z=0,F=w.length;z<F;z++){let k=w[z],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let Y=N.getFrameExtents();if(s.multiply(Y),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Y.x),s.x=r.x*Y.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Y.y),s.y=r.y*Y.y,N.mapSize.y=r.y)),N.map===null||A===!0||C===!0){let rt=this.type!==Un?{minFilter:ze,magFilter:ze}:{};N.map!==null&&N.map.dispose(),N.map=new Oe(s.x,s.y,rt),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let B=N.getViewportCount();for(let rt=0;rt<B;rt++){let ot=N.getViewport(rt);c.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),I.viewport(c),N.updateMatrices(k,rt),n=N.getFrustum(),y(S,T,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===Un&&L(N,T),N.needsUpdate=!1}u=this.type,v.needsUpdate=!1,i.setRenderTarget(x,g,M)};function L(w,S){let T=t.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Oe(s.x,s.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(S,null,T,p,_,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(S,null,T,d,_,null)}function P(w,S,T,x){let g=null,M=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(M!==void 0)g=M;else if(g=T.isPointLight===!0?l:a,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let I=g.uuid,A=S.uuid,C=h[I];C===void 0&&(C={},h[I]=C);let z=C[A];z===void 0&&(z=g.clone(),C[A]=z,S.addEventListener("dispose",D)),g=z}if(g.visible=S.visible,g.wireframe=S.wireframe,x===Un?g.side=S.shadowSide!==null?S.shadowSide:S.side:g.side=S.shadowSide!==null?S.shadowSide:m[S.side],g.alphaMap=S.alphaMap,g.alphaTest=S.alphaTest,g.map=S.map,g.clipShadows=S.clipShadows,g.clippingPlanes=S.clippingPlanes,g.clipIntersection=S.clipIntersection,g.displacementMap=S.displacementMap,g.displacementScale=S.displacementScale,g.displacementBias=S.displacementBias,g.wireframeLinewidth=S.wireframeLinewidth,g.linewidth=S.linewidth,T.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=i.properties.get(g);I.light=T}return g}function y(w,S,T,x,g){if(w.visible===!1)return;if(w.layers.test(S.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&g===Un)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let A=t.update(w),C=w.material;if(Array.isArray(C)){let z=A.groups;for(let F=0,k=z.length;F<k;F++){let N=z[F],Y=C[N.materialIndex];if(Y&&Y.visible){let B=P(w,Y,x,g);w.onBeforeShadow(i,w,S,T,A,B,N),i.renderBufferDirect(T,null,A,B,w,N),w.onAfterShadow(i,w,S,T,A,B,N)}}}else if(C.visible){let z=P(w,C,x,g);w.onBeforeShadow(i,w,S,T,A,z,null),i.renderBufferDirect(T,null,A,z,w,null),w.onAfterShadow(i,w,S,T,A,z,null)}}let I=w.children;for(let A=0,C=I.length;A<C;A++)y(I[A],S,T,x,g)}function D(w){w.target.removeEventListener("dispose",D);for(let T in h){let x=h[T],g=w.target.uuid;g in x&&(x[g].dispose(),delete x[g])}}}var d0={[Da]:Fa,[Na]:Ba,[za]:ka,[si]:Oa,[Fa]:Da,[Ba]:Na,[ka]:za,[Oa]:si};function p0(i,t){function e(){let $=!1,Tt=new oe,pt=null,yt=new oe(0,0,0,0);return{setMask:function(Pt){pt!==Pt&&!$&&(i.colorMask(Pt,Pt,Pt,Pt),pt=Pt)},setLocked:function(Pt){$=Pt},setClear:function(Pt,It,Gt,ue,ce){ce===!0&&(Pt*=ue,It*=ue,Gt*=ue),Tt.set(Pt,It,Gt,ue),yt.equals(Tt)===!1&&(i.clearColor(Pt,It,Gt,ue),yt.copy(Tt))},reset:function(){$=!1,pt=null,yt.set(-1,0,0,0)}}}function n(){let $=!1,Tt=!1,pt=null,yt=null,Pt=null;return{setReversed:function(It){if(Tt!==It){let Gt=t.get("EXT_clip_control");Tt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let ue=Pt;Pt=null,this.setClear(ue)}Tt=It},getReversed:function(){return Tt},setTest:function(It){It?V(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(It){pt!==It&&!$&&(i.depthMask(It),pt=It)},setFunc:function(It){if(Tt&&(It=d0[It]),yt!==It){switch(It){case Da:i.depthFunc(i.NEVER);break;case Fa:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case si:i.depthFunc(i.LEQUAL);break;case za:i.depthFunc(i.EQUAL);break;case Oa:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=It}},setLocked:function(It){$=It},setClear:function(It){Pt!==It&&(Tt&&(It=1-It),i.clearDepth(It),Pt=It)},reset:function(){$=!1,pt=null,yt=null,Pt=null,Tt=!1}}}function s(){let $=!1,Tt=null,pt=null,yt=null,Pt=null,It=null,Gt=null,ue=null,ce=null;return{setTest:function(re){$||(re?V(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(re){Tt!==re&&!$&&(i.stencilMask(re),Tt=re)},setFunc:function(re,cn,Tn){(pt!==re||yt!==cn||Pt!==Tn)&&(i.stencilFunc(re,cn,Tn),pt=re,yt=cn,Pt=Tn)},setOp:function(re,cn,Tn){(It!==re||Gt!==cn||ue!==Tn)&&(i.stencilOp(re,cn,Tn),It=re,Gt=cn,ue=Tn)},setLocked:function(re){$=re},setClear:function(re){ce!==re&&(i.clearStencil(re),ce=re)},reset:function(){$=!1,Tt=null,pt=null,yt=null,Pt=null,It=null,Gt=null,ue=null,ce=null}}}let r=new e,c=new n,a=new s,l=new WeakMap,h=new WeakMap,f={},m={},p=new WeakMap,d=[],o=null,_=!1,v=null,u=null,L=null,P=null,y=null,D=null,w=null,S=new ee(0,0,0),T=0,x=!1,g=null,M=null,I=null,A=null,C=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=k>=2);let Y=null,B={},rt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),ut=new oe().fromArray(rt),G=new oe().fromArray(ot);function j($,Tt,pt,yt){let Pt=new Uint8Array(4),It=i.createTexture();i.bindTexture($,It),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<pt;Gt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(Tt+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return It}let H={};H[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),H[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),H[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),a.setClear(0),V(i.DEPTH_TEST),c.setFunc(si),J(!1),q(wc),V(i.CULL_FACE),R(ni);function V($){f[$]!==!0&&(i.enable($),f[$]=!0)}function Q($){f[$]!==!1&&(i.disable($),f[$]=!1)}function at($,Tt){return m[$]!==Tt?(i.bindFramebuffer($,Tt),m[$]=Tt,$===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=Tt),$===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function ht($,Tt){let pt=d,yt=!1;if($){pt=p.get(Tt),pt===void 0&&(pt=[],p.set(Tt,pt));let Pt=$.textures;if(pt.length!==Pt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Gt=Pt.length;It<Gt;It++)pt[It]=i.COLOR_ATTACHMENT0+It;pt.length=Pt.length,yt=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,yt=!0);yt&&i.drawBuffers(pt)}function St($){return o!==$?(i.useProgram($),o=$,!0):!1}let tt={[Fn]:i.FUNC_ADD,[Th]:i.FUNC_SUBTRACT,[Ah]:i.FUNC_REVERSE_SUBTRACT};tt[Rh]=i.MIN,tt[Ch]=i.MAX;let Z={[Yo]:i.ZERO,[zr]:i.ONE,[Ph]:i.SRC_COLOR,[Ua]:i.SRC_ALPHA,[Fh]:i.SRC_ALPHA_SATURATE,[$o]:i.DST_COLOR,[Lh]:i.DST_ALPHA,[Ih]:i.ONE_MINUS_SRC_COLOR,[ji]:i.ONE_MINUS_SRC_ALPHA,[Dh]:i.ONE_MINUS_DST_COLOR,[Uh]:i.ONE_MINUS_DST_ALPHA,[Nh]:i.CONSTANT_COLOR,[zh]:i.ONE_MINUS_CONSTANT_COLOR,[Oh]:i.CONSTANT_ALPHA,[Bh]:i.ONE_MINUS_CONSTANT_ALPHA};function R($,Tt,pt,yt,Pt,It,Gt,ue,ce,re){if($===ni){_===!0&&(Q(i.BLEND),_=!1);return}if(_===!1&&(V(i.BLEND),_=!0),$!==ps){if($!==v||re!==x){if((u!==Fn||y!==Fn)&&(i.blendEquation(i.FUNC_ADD),u=Fn,y=Fn),re)switch($){case $i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case $i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}L=null,P=null,D=null,w=null,S.set(0,0,0),T=0,v=$,x=re}return}Pt=Pt||Tt,It=It||pt,Gt=Gt||yt,(Tt!==u||Pt!==y)&&(i.blendEquationSeparate(tt[Tt],tt[Pt]),u=Tt,y=Pt),(pt!==L||yt!==P||It!==D||Gt!==w)&&(i.blendFuncSeparate(Z[pt],Z[yt],Z[It],Z[Gt]),L=pt,P=yt,D=It,w=Gt),(ue.equals(S)===!1||ce!==T)&&(i.blendColor(ue.r,ue.g,ue.b,ce),S.copy(ue),T=ce),v=$,x=!1}function ct($,Tt){$.side===ae?Q(i.CULL_FACE):V(i.CULL_FACE);let pt=$.side===Ge;Tt&&(pt=!pt),J(pt),$.blending===$i&&$.transparent===!1?R(ni):R($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),r.setMask($.colorWrite);let yt=$.stencilWrite;a.setTest(yt),yt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),At($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function J($){g!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),g=$)}function q($){$!==Sh?(V(i.CULL_FACE),$!==M&&($===wc?i.cullFace(i.BACK):$===wh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),M=$}function lt($){$!==I&&(F&&i.lineWidth($),I=$)}function At($,Tt,pt){$?(V(i.POLYGON_OFFSET_FILL),(A!==Tt||C!==pt)&&(i.polygonOffset(Tt,pt),A=Tt,C=pt)):Q(i.POLYGON_OFFSET_FILL)}function ft($){$?V(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function E($){$===void 0&&($=i.TEXTURE0+z-1),Y!==$&&(i.activeTexture($),Y=$)}function b($,Tt,pt){pt===void 0&&(Y===null?pt=i.TEXTURE0+z-1:pt=Y);let yt=B[pt];yt===void 0&&(yt={type:void 0,texture:void 0},B[pt]=yt),(yt.type!==$||yt.texture!==Tt)&&(Y!==pt&&(i.activeTexture(pt),Y=pt),i.bindTexture($,Tt||H[$]),yt.type=$,yt.texture=Tt)}function W(){let $=B[Y];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function O(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function nt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Dt(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function it(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function xt($){ut.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),ut.copy($))}function gt($){G.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),G.copy($))}function wt($,Tt){let pt=h.get(Tt);pt===void 0&&(pt=new WeakMap,h.set(Tt,pt));let yt=pt.get($);yt===void 0&&(yt=i.getUniformBlockIndex(Tt,$.name),pt.set($,yt))}function Ct($,Tt){let yt=h.get(Tt).get($);l.get(Tt)!==yt&&(i.uniformBlockBinding(Tt,yt,$.__bindingPointIndex),l.set(Tt,yt))}function Nt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},Y=null,B={},m={},p=new WeakMap,d=[],o=null,_=!1,v=null,u=null,L=null,P=null,y=null,D=null,w=null,S=new ee(0,0,0),T=0,x=!1,g=null,M=null,I=null,A=null,C=null,ut.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),a.reset()}return{buffers:{color:r,depth:c,stencil:a},enable:V,disable:Q,bindFramebuffer:at,drawBuffers:ht,useProgram:St,setBlending:R,setMaterial:ct,setFlipSided:J,setCullFace:q,setLineWidth:lt,setPolygonOffset:At,setScissorTest:ft,activeTexture:E,bindTexture:b,unbindTexture:W,compressedTexImage2D:O,compressedTexImage3D:K,texImage2D:Et,texImage3D:it,updateUBOMapping:wt,uniformBlockBinding:Ct,texStorage2D:Dt,texStorage3D:Mt,texSubImage2D:nt,texSubImage3D:bt,compressedTexSubImage2D:vt,compressedTexSubImage3D:_t,scissor:xt,viewport:gt,reset:Nt}}function bl(i,t,e,n){let s=m0(n);switch(e){case Il:return i*t;case Ll:return i*t;case Ul:return i*t*2;case Os:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case Br:return i*t*3/s.components*s.byteLength;case we:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case vr:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qa:case Ya:return Math.max(i,16)*Math.max(t,8)/4;case Wa:case Xa:return Math.max(i,8)*Math.max(t,8)/2;case $a:case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case to:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case so:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mr:case uo:case fo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fl:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function m0(i){switch(i){case Bn:case Rl:return{byteLength:1,components:1};case Ls:case Cl:case mn:return{byteLength:2,components:1};case Ko:case Jo:return{byteLength:2,components:4};case kn:case Zo:case dn:return{byteLength:4,components:1};case Pl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function g0(i,t,e,n,s,r,c){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,f=new WeakMap,m,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function o(E,b){return d?new OffscreenCanvas(E,b):wr("canvas")}function _(E,b,W){let O=1,K=ft(E);if((K.width>W||K.height>W)&&(O=W/Math.max(K.width,K.height)),O<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let nt=Math.floor(O*K.width),bt=Math.floor(O*K.height);m===void 0&&(m=o(nt,bt));let vt=b?o(nt,bt):m;return vt.width=nt,vt.height=bt,vt.getContext("2d").drawImage(E,0,0,nt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+nt+"x"+bt+")."),vt}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function v(E){return E.generateMipmaps}function u(E){i.generateMipmap(E)}function L(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(E,b,W,O,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let nt=b;if(b===i.RED&&(W===i.FLOAT&&(nt=i.R32F),W===i.HALF_FLOAT&&(nt=i.R16F),W===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.R8UI),W===i.UNSIGNED_SHORT&&(nt=i.R16UI),W===i.UNSIGNED_INT&&(nt=i.R32UI),W===i.BYTE&&(nt=i.R8I),W===i.SHORT&&(nt=i.R16I),W===i.INT&&(nt=i.R32I)),b===i.RG&&(W===i.FLOAT&&(nt=i.RG32F),W===i.HALF_FLOAT&&(nt=i.RG16F),W===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RG8UI),W===i.UNSIGNED_SHORT&&(nt=i.RG16UI),W===i.UNSIGNED_INT&&(nt=i.RG32UI),W===i.BYTE&&(nt=i.RG8I),W===i.SHORT&&(nt=i.RG16I),W===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),W===i.UNSIGNED_INT&&(nt=i.RGB32UI),W===i.BYTE&&(nt=i.RGB8I),W===i.SHORT&&(nt=i.RGB16I),W===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),W===i.UNSIGNED_INT&&(nt=i.RGBA32UI),W===i.BYTE&&(nt=i.RGBA8I),W===i.SHORT&&(nt=i.RGBA16I),W===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),b===i.RGBA){let bt=K?kr:Qt.getTransfer(O);W===i.FLOAT&&(nt=i.RGBA32F),W===i.HALF_FLOAT&&(nt=i.RGBA16F),W===i.UNSIGNED_BYTE&&(nt=bt===le?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function y(E,b){let W;return E?b===null||b===kn||b===ns?W=i.DEPTH24_STENCIL8:b===dn?W=i.DEPTH32F_STENCIL8:b===Ls&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===kn||b===ns?W=i.DEPTH_COMPONENT24:b===dn?W=i.DEPTH_COMPONENT32F:b===Ls&&(W=i.DEPTH_COMPONENT16),W}function D(E,b){return v(E)===!0||E.isFramebufferTexture&&E.minFilter!==ze&&E.minFilter!==xe?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function w(E){let b=E.target;b.removeEventListener("dispose",w),T(b),b.isVideoTexture&&f.delete(b)}function S(E){let b=E.target;b.removeEventListener("dispose",S),g(b)}function T(E){let b=n.get(E);if(b.__webglInit===void 0)return;let W=E.source,O=p.get(W);if(O){let K=O[b.__cacheKey];K.usedTimes--,K.usedTimes===0&&x(E),Object.keys(O).length===0&&p.delete(W)}n.remove(E)}function x(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let W=E.source,O=p.get(W);delete O[b.__cacheKey],c.memory.textures--}function g(E){let b=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(b.__webglFramebuffer[O]))for(let K=0;K<b.__webglFramebuffer[O].length;K++)i.deleteFramebuffer(b.__webglFramebuffer[O][K]);else i.deleteFramebuffer(b.__webglFramebuffer[O]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[O])}else{if(Array.isArray(b.__webglFramebuffer))for(let O=0;O<b.__webglFramebuffer.length;O++)i.deleteFramebuffer(b.__webglFramebuffer[O]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let O=0;O<b.__webglColorRenderbuffer.length;O++)b.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[O]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let W=E.textures;for(let O=0,K=W.length;O<K;O++){let nt=n.get(W[O]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),c.memory.textures--),n.remove(W[O])}n.remove(E)}let M=0;function I(){M=0}function A(){let E=M;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),M+=1,E}function C(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function z(E,b){let W=n.get(E);if(E.isVideoTexture&&lt(E),E.isRenderTargetTexture===!1&&E.version>0&&W.__version!==E.version){let O=E.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(W,E,b);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function F(E,b){let W=n.get(E);if(E.version>0&&W.__version!==E.version){G(W,E,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function k(E,b){let W=n.get(E);if(E.version>0&&W.__version!==E.version){G(W,E,b);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function N(E,b){let W=n.get(E);if(E.version>0&&W.__version!==E.version){j(W,E,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let Y={[es]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Ga]:i.MIRRORED_REPEAT},B={[ze]:i.NEAREST,[Zh]:i.NEAREST_MIPMAP_NEAREST,[Xs]:i.NEAREST_MIPMAP_LINEAR,[xe]:i.LINEAR,[na]:i.LINEAR_MIPMAP_NEAREST,[nn]:i.LINEAR_MIPMAP_LINEAR},rt={[tu]:i.NEVER,[au]:i.ALWAYS,[eu]:i.LESS,[Hr]:i.LEQUAL,[nu]:i.EQUAL,[ru]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function ot(E,b){if(b.type===dn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===xe||b.magFilter===na||b.magFilter===Xs||b.magFilter===nn||b.minFilter===xe||b.minFilter===na||b.minFilter===Xs||b.minFilter===nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Y[b.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,B[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==Xs&&b.minFilter!==nn||b.type===dn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ut(E,b){let W=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",w));let O=b.source,K=p.get(O);K===void 0&&(K={},p.set(O,K));let nt=C(b);if(nt!==E.__cacheKey){K[nt]===void 0&&(K[nt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,W=!0),K[nt].usedTimes++;let bt=K[E.__cacheKey];bt!==void 0&&(K[E.__cacheKey].usedTimes--,bt.usedTimes===0&&x(b)),E.__cacheKey=nt,E.__webglTexture=K[nt].texture}return W}function G(E,b,W){let O=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(O=i.TEXTURE_3D);let K=ut(E,b),nt=b.source;e.bindTexture(O,E.__webglTexture,i.TEXTURE0+W);let bt=n.get(nt);if(nt.version!==bt.__version||K===!0){e.activeTexture(i.TEXTURE0+W);let vt=Qt.getPrimaries(Qt.workingColorSpace),_t=b.colorSpace===ei?null:Qt.getPrimaries(b.colorSpace),Dt=b.colorSpace===ei||vt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let Mt=_(b.image,!1,s.maxTextureSize);Mt=At(b,Mt);let Et=r.convert(b.format,b.colorSpace),it=r.convert(b.type),xt=P(b.internalFormat,Et,it,b.colorSpace,b.isVideoTexture);ot(O,b);let gt,wt=b.mipmaps,Ct=b.isVideoTexture!==!0,Nt=bt.__version===void 0||K===!0,$=nt.dataReady,Tt=D(b,Mt);if(b.isDepthTexture)xt=y(b.format===is,b.type),Nt&&(Ct?e.texStorage2D(i.TEXTURE_2D,1,xt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,xt,Mt.width,Mt.height,0,Et,it,null));else if(b.isDataTexture)if(wt.length>0){Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,Tt,xt,wt[0].width,wt[0].height);for(let pt=0,yt=wt.length;pt<yt;pt++)gt=wt[pt],Ct?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,gt.width,gt.height,Et,it,gt.data):e.texImage2D(i.TEXTURE_2D,pt,xt,gt.width,gt.height,0,Et,it,gt.data);b.generateMipmaps=!1}else Ct?(Nt&&e.texStorage2D(i.TEXTURE_2D,Tt,xt,Mt.width,Mt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Et,it,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,Mt.width,Mt.height,0,Et,it,Mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ct&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,xt,wt[0].width,wt[0].height,Mt.depth);for(let pt=0,yt=wt.length;pt<yt;pt++)if(gt=wt[pt],b.format!==we)if(Et!==null)if(Ct){if($)if(b.layerUpdates.size>0){let Pt=bl(gt.width,gt.height,b.format,b.type);for(let It of b.layerUpdates){let Gt=gt.data.subarray(It*Pt/gt.data.BYTES_PER_ELEMENT,(It+1)*Pt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,It,gt.width,gt.height,1,Et,Gt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,gt.width,gt.height,Mt.depth,Et,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,xt,gt.width,gt.height,Mt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ct?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,gt.width,gt.height,Mt.depth,Et,it,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,xt,gt.width,gt.height,Mt.depth,0,Et,it,gt.data)}else{Ct&&Nt&&e.texStorage2D(i.TEXTURE_2D,Tt,xt,wt[0].width,wt[0].height);for(let pt=0,yt=wt.length;pt<yt;pt++)gt=wt[pt],b.format!==we?Et!==null?Ct?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,gt.width,gt.height,Et,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,xt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ct?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,gt.width,gt.height,Et,it,gt.data):e.texImage2D(i.TEXTURE_2D,pt,xt,gt.width,gt.height,0,Et,it,gt.data)}else if(b.isDataArrayTexture)if(Ct){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Tt,xt,Mt.width,Mt.height,Mt.depth),$)if(b.layerUpdates.size>0){let pt=bl(Mt.width,Mt.height,b.format,b.type);for(let yt of b.layerUpdates){let Pt=Mt.data.subarray(yt*pt/Mt.data.BYTES_PER_ELEMENT,(yt+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,Mt.width,Mt.height,1,Et,it,Pt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,it,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,Mt.width,Mt.height,Mt.depth,0,Et,it,Mt.data);else if(b.isData3DTexture)Ct?(Nt&&e.texStorage3D(i.TEXTURE_3D,Tt,xt,Mt.width,Mt.height,Mt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Et,it,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,Mt.width,Mt.height,Mt.depth,0,Et,it,Mt.data);else if(b.isFramebufferTexture){if(Nt)if(Ct)e.texStorage2D(i.TEXTURE_2D,Tt,xt,Mt.width,Mt.height);else{let pt=Mt.width,yt=Mt.height;for(let Pt=0;Pt<Tt;Pt++)e.texImage2D(i.TEXTURE_2D,Pt,xt,pt,yt,0,Et,it,null),pt>>=1,yt>>=1}}else if(wt.length>0){if(Ct&&Nt){let pt=ft(wt[0]);e.texStorage2D(i.TEXTURE_2D,Tt,xt,pt.width,pt.height)}for(let pt=0,yt=wt.length;pt<yt;pt++)gt=wt[pt],Ct?$&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et,it,gt):e.texImage2D(i.TEXTURE_2D,pt,xt,Et,it,gt);b.generateMipmaps=!1}else if(Ct){if(Nt){let pt=ft(Mt);e.texStorage2D(i.TEXTURE_2D,Tt,xt,pt.width,pt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,it,Mt)}else e.texImage2D(i.TEXTURE_2D,0,xt,Et,it,Mt);v(b)&&u(O),bt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function j(E,b,W){if(b.image.length!==6)return;let O=ut(E,b),K=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+W);let nt=n.get(K);if(K.version!==nt.__version||O===!0){e.activeTexture(i.TEXTURE0+W);let bt=Qt.getPrimaries(Qt.workingColorSpace),vt=b.colorSpace===ei?null:Qt.getPrimaries(b.colorSpace),_t=b.colorSpace===ei||bt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Dt=b.isCompressedTexture||b.image[0].isCompressedTexture,Mt=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let yt=0;yt<6;yt++)!Dt&&!Mt?Et[yt]=_(b.image[yt],!0,s.maxCubemapSize):Et[yt]=Mt?b.image[yt].image:b.image[yt],Et[yt]=At(b,Et[yt]);let it=Et[0],xt=r.convert(b.format,b.colorSpace),gt=r.convert(b.type),wt=P(b.internalFormat,xt,gt,b.colorSpace),Ct=b.isVideoTexture!==!0,Nt=nt.__version===void 0||O===!0,$=K.dataReady,Tt=D(b,it);ot(i.TEXTURE_CUBE_MAP,b);let pt;if(Dt){Ct&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,wt,it.width,it.height);for(let yt=0;yt<6;yt++){pt=Et[yt].mipmaps;for(let Pt=0;Pt<pt.length;Pt++){let It=pt[Pt];b.format!==we?xt!==null?Ct?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,It.width,It.height,xt,It.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,wt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,0,0,It.width,It.height,xt,gt,It.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt,wt,It.width,It.height,0,xt,gt,It.data)}}}else{if(pt=b.mipmaps,Ct&&Nt){pt.length>0&&Tt++;let yt=ft(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,wt,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(Mt){Ct?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Et[yt].width,Et[yt].height,xt,gt,Et[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,wt,Et[yt].width,Et[yt].height,0,xt,gt,Et[yt].data);for(let Pt=0;Pt<pt.length;Pt++){let Gt=pt[Pt].image[yt].image;Ct?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,Gt.width,Gt.height,xt,gt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,wt,Gt.width,Gt.height,0,xt,gt,Gt.data)}}else{Ct?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,xt,gt,Et[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,wt,xt,gt,Et[yt]);for(let Pt=0;Pt<pt.length;Pt++){let It=pt[Pt];Ct?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,0,0,xt,gt,It.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Pt+1,wt,xt,gt,It.image[yt])}}}v(b)&&u(i.TEXTURE_CUBE_MAP),nt.__version=K.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function H(E,b,W,O,K,nt){let bt=r.convert(W.format,W.colorSpace),vt=r.convert(W.type),_t=P(W.internalFormat,bt,vt,W.colorSpace),Dt=n.get(b),Mt=n.get(W);if(Mt.__renderTarget=b,!Dt.__hasExternalTextures){let Et=Math.max(1,b.width>>nt),it=Math.max(1,b.height>>nt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,nt,_t,Et,it,b.depth,0,bt,vt,null):e.texImage2D(K,nt,_t,Et,it,0,bt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,K,Mt.__webglTexture,0,J(b)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,K,Mt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function V(E,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let O=b.depthTexture,K=O&&O.isDepthTexture?O.type:null,nt=y(b.stencilBuffer,K),bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=J(b);q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,nt,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,E)}else{let O=b.textures;for(let K=0;K<O.length;K++){let nt=O[K],bt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),_t=P(nt.internalFormat,bt,vt,nt.colorSpace),Dt=J(b);W&&q(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,_t,b.width,b.height):q(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(E,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(b.depthTexture);O.__renderTarget=b,(!O.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),z(b.depthTexture,0);let K=O.__webglTexture,nt=J(b);if(b.depthTexture.format===Zi)q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(b.depthTexture.format===is)q(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function at(E){let b=n.get(E),W=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let O=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),O){let K=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,O.removeEventListener("dispose",K)};O.addEventListener("dispose",K),b.__depthDisposeCallback=K}b.__boundDepthTexture=O}if(E.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Q(b.__webglFramebuffer,E)}else if(W){b.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[O]),b.__webglDepthbuffer[O]===void 0)b.__webglDepthbuffer[O]=i.createRenderbuffer(),V(b.__webglDepthbuffer[O],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),V(b.__webglDepthbuffer,E,!1);else{let O=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(E,b,W){let O=n.get(E);b!==void 0&&H(O.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&at(E)}function St(E){let b=E.texture,W=n.get(E),O=n.get(b);E.addEventListener("dispose",S);let K=E.textures,nt=E.isWebGLCubeRenderTarget===!0,bt=K.length>1;if(bt||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=b.version,c.memory.textures++),nt){W.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[vt]=[];for(let _t=0;_t<b.mipmaps.length;_t++)W.__webglFramebuffer[vt][_t]=i.createFramebuffer()}else W.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)W.__webglFramebuffer[vt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(bt)for(let vt=0,_t=K.length;vt<_t;vt++){let Dt=n.get(K[vt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),c.memory.textures++)}if(E.samples>0&&q(E)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let vt=0;vt<K.length;vt++){let _t=K[vt];W.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[vt]);let Dt=r.convert(_t.format,_t.colorSpace),Mt=r.convert(_t.type),Et=P(_t.internalFormat,Dt,Mt,_t.colorSpace,E.isXRRenderTarget===!0),it=J(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,W.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),V(W.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),ot(i.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)H(W.__webglFramebuffer[vt][_t],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,_t);else H(W.__webglFramebuffer[vt],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);v(b)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let vt=0,_t=K.length;vt<_t;vt++){let Dt=K[vt],Mt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),ot(i.TEXTURE_2D,Dt),H(W.__webglFramebuffer,E,Dt,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),v(Dt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(vt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,O.__webglTexture),ot(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)H(W.__webglFramebuffer[_t],E,b,i.COLOR_ATTACHMENT0,vt,_t);else H(W.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,vt,0);v(b)&&u(vt),e.unbindTexture()}E.depthBuffer&&at(E)}function tt(E){let b=E.textures;for(let W=0,O=b.length;W<O;W++){let K=b[W];if(v(K)){let nt=L(E),bt=n.get(K).__webglTexture;e.bindTexture(nt,bt),u(nt),e.unbindTexture()}}}let Z=[],R=[];function ct(E){if(E.samples>0){if(q(E)===!1){let b=E.textures,W=E.width,O=E.height,K=i.COLOR_BUFFER_BIT,nt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(E),vt=b.length>1;if(vt)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Dt=n.get(b[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,W,O,0,0,W,O,K,i.NEAREST),l===!0&&(Z.length=0,R.length=0,Z.push(i.COLOR_ATTACHMENT0+_t),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Z.push(nt),R.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Z))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);let Dt=n.get(b[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function J(E){return Math.min(s.maxSamples,E.samples)}function q(E){let b=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function lt(E){let b=c.render.frame;f.get(E)!==b&&(f.set(E,b),E.update())}function At(E,b){let W=E.colorSpace,O=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||W!==oi&&W!==ei&&(Qt.getTransfer(W)===le?(O!==we||K!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function ft(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(h.width=E.naturalWidth||E.width,h.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(h.width=E.displayWidth,h.height=E.displayHeight):(h.width=E.width,h.height=E.height),h}this.allocateTextureUnit=A,this.resetTextureUnits=I,this.setTexture2D=z,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=ht,this.setupRenderTarget=St,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=at,this.setupFrameBufferTexture=H,this.useMultisampledRTT=q}function v0(i,t){function e(n,s=ei){let r,c=Qt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Ko)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Rl)return i.BYTE;if(n===Cl)return i.SHORT;if(n===Ls)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===kn)return i.UNSIGNED_INT;if(n===dn)return i.FLOAT;if(n===mn)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Br)return i.RGB;if(n===we)return i.RGBA;if(n===Ll)return i.LUMINANCE;if(n===Ul)return i.LUMINANCE_ALPHA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===Os)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Dl)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===vr||n===xr||n===yr||n===_r)if(c===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wa||n===qa||n===Xa||n===Ya)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Za)return c===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ja||n===ja||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo||n===ho)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ja)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qa)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===to)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===no)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===io)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===so)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ro)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ao)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===co)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lo)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ho)return c===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mr||n===uo||n===fo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mr)return c===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Po=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ve=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),u=this._getHandJoint(h,_);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}let f=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],p=f.position.distanceTo(m.position),d=.02,o=.005;h.inputState.pinching&&p>d+o?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=d-o&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`,Io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ze,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:y0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Vt(new os(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Lo=class extends ri{constructor(t,e){super();let n=this,s=null,r=1,c=null,a="local-floor",l=1,h=null,f=null,m=null,p=null,d=null,o=null,_=new Io,v=e.getContextAttributes(),u=null,L=null,P=[],y=[],D=new Kt,w=null,S=new Ce;S.viewport=new oe;let T=new Ce;T.viewport=new oe;let x=[S,T],g=new Po,M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let j=P[G];return j===void 0&&(j=new Is,P[G]=j),j.getTargetRaySpace()},this.getControllerGrip=function(G){let j=P[G];return j===void 0&&(j=new Is,P[G]=j),j.getGripSpace()},this.getHand=function(G){let j=P[G];return j===void 0&&(j=new Is,P[G]=j),j.getHandSpace()};function A(G){let j=y.indexOf(G.inputSource);if(j===-1)return;let H=P[j];H!==void 0&&(H.update(G.inputSource,G.frame,h||c),H.dispatchEvent({type:G.type,data:G.inputSource}))}function C(){s.removeEventListener("select",A),s.removeEventListener("selectstart",A),s.removeEventListener("selectend",A),s.removeEventListener("squeeze",A),s.removeEventListener("squeezestart",A),s.removeEventListener("squeezeend",A),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",z);for(let G=0;G<P.length;G++){let j=y[G];j!==null&&(y[G]=null,P[G].disconnect(j))}M=null,I=null,_.reset(),t.setRenderTarget(u),d=null,p=null,m=null,s=null,L=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(G){h=G},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return m},this.getFrame=function(){return o},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",A),s.addEventListener("selectstart",A),s.addEventListener("selectend",A),s.addEventListener("squeeze",A),s.addEventListener("squeezestart",A),s.addEventListener("squeezeend",A),s.addEventListener("end",C),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let j={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),L=new Oe(d.framebufferWidth,d.framebufferHeight,{format:we,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let j=null,H=null,V=null;v.depth&&(V=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=v.stencil?is:Zi,H=v.stencil?ns:kn);let Q={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};m=new XRWebGLBinding(s,e),p=m.createProjectionLayer(Q),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),L=new Oe(p.textureWidth,p.textureHeight,{format:we,type:Bn,depthTexture:new cs(p.textureWidth,p.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(l),h=null,c=await s.requestReferenceSpace(a),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(G){for(let j=0;j<G.removed.length;j++){let H=G.removed[j],V=y.indexOf(H);V>=0&&(y[V]=null,P[V].disconnect(H))}for(let j=0;j<G.added.length;j++){let H=G.added[j],V=y.indexOf(H);if(V===-1){for(let at=0;at<P.length;at++)if(at>=y.length){y.push(H),V=at;break}else if(y[at]===null){y[at]=H,V=at;break}if(V===-1)break}let Q=P[V];Q&&Q.connect(H)}}let F=new X,k=new X;function N(G,j,H){F.setFromMatrixPosition(j.matrixWorld),k.setFromMatrixPosition(H.matrixWorld);let V=F.distanceTo(k),Q=j.projectionMatrix.elements,at=H.projectionMatrix.elements,ht=Q[14]/(Q[10]-1),St=Q[14]/(Q[10]+1),tt=(Q[9]+1)/Q[5],Z=(Q[9]-1)/Q[5],R=(Q[8]-1)/Q[0],ct=(at[8]+1)/at[0],J=ht*R,q=ht*ct,lt=V/(-R+ct),At=lt*-R;if(j.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(At),G.translateZ(lt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Q[10]===-1)G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ft=ht+lt,E=St+lt,b=J-At,W=q+(V-At),O=tt*St/E*ft,K=Z*St/E*ft;G.projectionMatrix.makePerspective(b,W,O,K,ft,E),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Y(G,j){j===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(j.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let j=G.near,H=G.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(H=_.depthFar)),g.near=T.near=S.near=j,g.far=T.far=S.far=H,(M!==g.near||I!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),M=g.near,I=g.far),S.layers.mask=G.layers.mask|2,T.layers.mask=G.layers.mask|4,g.layers.mask=S.layers.mask|T.layers.mask;let V=G.parent,Q=g.cameras;Y(g,V);for(let at=0;at<Q.length;at++)Y(Q[at],V);Q.length===2?N(g,S,T):g.projectionMatrix.copy(S.projectionMatrix),B(G,g,V)};function B(G,j,H){H===null?G.matrix.copy(j.matrixWorld):(G.matrix.copy(H.matrixWorld),G.matrix.invert(),G.matrix.multiply(j.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(j.projectionMatrix),G.projectionMatrixInverse.copy(j.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Us*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(G){l=G,p!==null&&(p.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let rt=null;function ot(G,j){if(f=j.getViewerPose(h||c),o=j,f!==null){let H=f.views;d!==null&&(t.setRenderTargetFramebuffer(L,d.framebuffer),t.setRenderTarget(L));let V=!1;H.length!==g.cameras.length&&(g.cameras.length=0,V=!0);for(let at=0;at<H.length;at++){let ht=H[at],St=null;if(d!==null)St=d.getViewport(ht);else{let Z=m.getViewSubImage(p,ht);St=Z.viewport,at===0&&(t.setRenderTargetTextures(L,Z.colorTexture,p.ignoreDepthValues?void 0:Z.depthStencilTexture),t.setRenderTarget(L))}let tt=x[at];tt===void 0&&(tt=new Ce,tt.layers.enable(at),tt.viewport=new oe,x[at]=tt),tt.matrix.fromArray(ht.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(ht.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(St.x,St.y,St.width,St.height),at===0&&(g.matrix.copy(tt.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),V===!0&&g.cameras.push(tt)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let at=m.getDepthInformation(H[0]);at&&at.isValid&&at.texture&&_.init(t,at,s.renderState)}}for(let H=0;H<P.length;H++){let V=y[H],Q=P[H];V!==null&&Q!==void 0&&Q.update(V,j,h||c)}rt&&rt(G,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),o=null}let ut=new kl;ut.setAnimationLoop(ot),this.setAnimationLoop=function(G){rt=G},this.dispose=function(){}}},gi=new Ue,M0=new Ht;function b0(i,t){function e(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function n(v,u){u.color.getRGB(v.fogColor.value,Bl(i)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function s(v,u,L,P,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(v,u):u.isMeshToonMaterial?(r(v,u),m(v,u)):u.isMeshPhongMaterial?(r(v,u),f(v,u)):u.isMeshStandardMaterial?(r(v,u),p(v,u),u.isMeshPhysicalMaterial&&d(v,u,y)):u.isMeshMatcapMaterial?(r(v,u),o(v,u)):u.isMeshDepthMaterial?r(v,u):u.isMeshDistanceMaterial?(r(v,u),_(v,u)):u.isMeshNormalMaterial?r(v,u):u.isLineBasicMaterial?(c(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,L,P):u.isSpriteMaterial?h(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,e(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,e(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Ge&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,e(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Ge&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,e(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,e(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);let L=t.get(u),P=L.envMap,y=L.envMapRotation;P&&(v.envMap.value=P,gi.copy(y),gi.x*=-1,gi.y*=-1,gi.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),v.envMapRotation.value.setFromMatrix4(M0.makeRotationFromEuler(gi)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,v.aoMapTransform))}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,e(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,L,P){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*L,v.scale.value=P*.5,u.map&&(v.map.value=u.map,e(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,e(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,e(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function f(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function m(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function p(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function d(v,u,L){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ge&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=L.texture,v.transmissionSamplerSize.value.set(L.width,L.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,v.specularIntensityMapTransform))}function o(v,u){u.matcap&&(v.matcap.value=u.matcap)}function _(v,u){let L=t.get(u).light;v.referencePosition.value.setFromMatrixPosition(L.matrixWorld),v.nearDistance.value=L.shadow.camera.near,v.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S0(i,t,e,n){let s={},r={},c=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(L,P){let y=P.program;n.uniformBlockBinding(L,y)}function h(L,P){let y=s[L.id];y===void 0&&(o(L),y=f(L),s[L.id]=y,L.addEventListener("dispose",v));let D=P.program;n.updateUBOMapping(L,D);let w=t.render.frame;r[L.id]!==w&&(p(L),r[L.id]=w)}function f(L){let P=m();L.__bindingPointIndex=P;let y=i.createBuffer(),D=L.__size,w=L.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,y),y}function m(){for(let L=0;L<a;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(L){let P=s[L.id],y=L.uniforms,D=L.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,S=y.length;w<S;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let x=0,g=T.length;x<g;x++){let M=T[x];if(d(M,w,x,D)===!0){let I=M.__offset,A=Array.isArray(M.value)?M.value:[M.value],C=0;for(let z=0;z<A.length;z++){let F=A[z],k=_(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+C,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,C),C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(L,P,y,D){let w=L.value,S=P+"_"+y;if(D[S]===void 0)return typeof w=="number"||typeof w=="boolean"?D[S]=w:D[S]=w.clone(),!0;{let T=D[S];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return D[S]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function o(L){let P=L.uniforms,y=0,D=16;for(let S=0,T=P.length;S<T;S++){let x=Array.isArray(P[S])?P[S]:[P[S]];for(let g=0,M=x.length;g<M;g++){let I=x[g],A=Array.isArray(I.value)?I.value:[I.value];for(let C=0,z=A.length;C<z;C++){let F=A[C],k=_(F),N=y%D,Y=N%k.boundary,B=N+Y;y+=Y,B!==0&&D-B<k.storage&&(y+=D-B),I.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=k.storage}}}let w=y%D;return w>0&&(y+=D-w),L.__size=y,L.__cache={},this}function _(L){let P={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(P.boundary=4,P.storage=4):L.isVector2?(P.boundary=8,P.storage=8):L.isVector3||L.isColor?(P.boundary=16,P.storage=12):L.isVector4?(P.boundary=16,P.storage=16):L.isMatrix3?(P.boundary=48,P.storage=48):L.isMatrix4?(P.boundary=64,P.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),P}function v(L){let P=L.target;P.removeEventListener("dispose",v);let y=c.indexOf(P.__bindingPointIndex);c.splice(y,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function u(){for(let L in s)i.deleteBuffer(s[L]);c=[],s={},r={}}return{bind:l,update:h,dispose:u}}var Ur=class{constructor(t={}){let{canvas:e=Su(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=c;let o=new Uint32Array(4),_=new Int32Array(4),v=null,u=null,L=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=bn,this.toneMappingExposure=1;let y=this,D=!1,w=0,S=0,T=null,x=-1,g=null,M=new oe,I=new oe,A=null,C=new ee(0),z=0,F=e.width,k=e.height,N=1,Y=null,B=null,rt=new oe(0,0,F,k),ot=new oe(0,0,F,k),ut=!1,G=new ai,j=!1,H=!1,V=new Ht,Q=new Ht,at=new X,ht=new oe,St={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function Z(){return T===null?N:1}let R=n;function ct(U,et){return e.getContext(U,et)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xo}`),e.addEventListener("webglcontextlost",yt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",It,!1),R===null){let et="webgl2";if(R=ct(et,U),R===null)throw ct(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let J,q,lt,At,ft,E,b,W,O,K,nt,bt,vt,_t,Dt,Mt,Et,it,xt,gt,wt,Ct,Nt,$;function Tt(){J=new Bp(R),J.init(),Ct=new v0(R,J),q=new Up(R,J,t,Ct),lt=new p0(R,J),q.reverseDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),At=new Vp(R),ft=new e0,E=new g0(R,J,lt,ft,q,Ct,At),b=new Fp(y),W=new Op(y),O=new $u(R),Nt=new Ip(R,O),K=new kp(R,O,At,Nt),nt=new Wp(R,K,O,At),xt=new Gp(R,q,E),Mt=new Dp(ft),bt=new t0(y,b,W,J,q,Nt,Mt),vt=new b0(y,ft),_t=new i0,Dt=new l0(J),it=new Pp(y,b,W,lt,nt,d,l),Et=new f0(y,nt,q),$=new S0(R,At,q,lt),gt=new Lp(R,J,At),wt=new Hp(R,J,At),At.programs=bt.programs,y.capabilities=q,y.extensions=J,y.properties=ft,y.renderLists=_t,y.shadowMap=Et,y.state=lt,y.info=At}Tt();let pt=new Lo(y,R);this.xr=pt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let U=J.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=J.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(F,k,!1))},this.getSize=function(U){return U.set(F,k)},this.setSize=function(U,et,dt=!0){if(pt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=U,k=et,e.width=Math.floor(U*N),e.height=Math.floor(et*N),dt===!0&&(e.style.width=U+"px",e.style.height=et+"px"),this.setViewport(0,0,U,et)},this.getDrawingBufferSize=function(U){return U.set(F*N,k*N).floor()},this.setDrawingBufferSize=function(U,et,dt){F=U,k=et,N=dt,e.width=Math.floor(U*dt),e.height=Math.floor(et*dt),this.setViewport(0,0,U,et)},this.getCurrentViewport=function(U){return U.copy(M)},this.getViewport=function(U){return U.copy(rt)},this.setViewport=function(U,et,dt,mt){U.isVector4?rt.set(U.x,U.y,U.z,U.w):rt.set(U,et,dt,mt),lt.viewport(M.copy(rt).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(ot)},this.setScissor=function(U,et,dt,mt){U.isVector4?ot.set(U.x,U.y,U.z,U.w):ot.set(U,et,dt,mt),lt.scissor(I.copy(ot).multiplyScalar(N).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(U){lt.setScissorTest(ut=U)},this.setOpaqueSort=function(U){Y=U},this.setTransparentSort=function(U){B=U},this.getClearColor=function(U){return U.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(U=!0,et=!0,dt=!0){let mt=0;if(U){let st=!1;if(T!==null){let Rt=T.texture.format;st=Rt===tc||Rt===Qo||Rt===jo}if(st){let Rt=T.texture.type,Ut=Rt===Bn||Rt===kn||Rt===Ls||Rt===ns||Rt===Ko||Rt===Jo,zt=it.getClearColor(),Ot=it.getClearAlpha(),Wt=zt.r,Xt=zt.g,Bt=zt.b;Ut?(o[0]=Wt,o[1]=Xt,o[2]=Bt,o[3]=Ot,R.clearBufferuiv(R.COLOR,0,o)):(_[0]=Wt,_[1]=Xt,_[2]=Bt,_[3]=Ot,R.clearBufferiv(R.COLOR,0,_))}else mt|=R.COLOR_BUFFER_BIT}et&&(mt|=R.DEPTH_BUFFER_BIT),dt&&(mt|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",yt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",It,!1),_t.dispose(),Dt.dispose(),ft.dispose(),b.dispose(),W.dispose(),nt.dispose(),Nt.dispose(),$.dispose(),bt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",gc),pt.removeEventListener("sessionend",vc),hi.stop()};function yt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let U=At.autoReset,et=Et.enabled,dt=Et.autoUpdate,mt=Et.needsUpdate,st=Et.type;Tt(),At.autoReset=U,Et.enabled=et,Et.autoUpdate=dt,Et.needsUpdate=mt,Et.type=st}function It(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Gt(U){let et=U.target;et.removeEventListener("dispose",Gt),ue(et)}function ue(U){ce(U),ft.remove(U)}function ce(U){let et=ft.get(U).programs;et!==void 0&&(et.forEach(function(dt){bt.releaseProgram(dt)}),U.isShaderMaterial&&bt.releaseShaderCache(U))}this.renderBufferDirect=function(U,et,dt,mt,st,Rt){et===null&&(et=St);let Ut=st.isMesh&&st.matrixWorld.determinant()<0,zt=_h(U,et,dt,mt,st);lt.setMaterial(mt,Ut);let Ot=dt.index,Wt=1;if(mt.wireframe===!0){if(Ot=K.getWireframeAttribute(dt),Ot===void 0)return;Wt=2}let Xt=dt.drawRange,Bt=dt.attributes.position,te=Xt.start*Wt,de=(Xt.start+Xt.count)*Wt;Rt!==null&&(te=Math.max(te,Rt.start*Wt),de=Math.min(de,(Rt.start+Rt.count)*Wt)),Ot!==null?(te=Math.max(te,0),de=Math.min(de,Ot.count)):Bt!=null&&(te=Math.max(te,0),de=Math.min(de,Bt.count));let pe=de-te;if(pe<0||pe===1/0)return;Nt.setup(st,mt,zt,dt,Ot);let Ve,ne=gt;if(Ot!==null&&(Ve=O.get(Ot),ne=wt,ne.setIndex(Ve)),st.isMesh)mt.wireframe===!0?(lt.setLineWidth(mt.wireframeLinewidth*Z()),ne.setMode(R.LINES)):ne.setMode(R.TRIANGLES);else if(st.isLine){let kt=mt.linewidth;kt===void 0&&(kt=1),lt.setLineWidth(kt*Z()),st.isLineSegments?ne.setMode(R.LINES):st.isLineLoop?ne.setMode(R.LINE_LOOP):ne.setMode(R.LINE_STRIP)}else st.isPoints?ne.setMode(R.POINTS):st.isSprite&&ne.setMode(R.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)ne.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))ne.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let kt=st._multiDrawStarts,An=st._multiDrawCounts,ie=st._multiDrawCount,ln=Ot?O.get(Ot).bytesPerElement:1,Ii=ft.get(mt).currentProgram.getUniforms();for(let Xe=0;Xe<ie;Xe++)Ii.setValue(R,"_gl_DrawID",Xe),ne.render(kt[Xe]/ln,An[Xe])}else if(st.isInstancedMesh)ne.renderInstances(te,pe,st.count);else if(dt.isInstancedBufferGeometry){let kt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,An=Math.min(dt.instanceCount,kt);ne.renderInstances(te,pe,An)}else ne.render(te,pe)};function re(U,et,dt){U.transparent===!0&&U.side===ae&&U.forceSinglePass===!1?(U.side=Ge,U.needsUpdate=!0,qs(U,et,dt),U.side=ii,U.needsUpdate=!0,qs(U,et,dt),U.side=ae):qs(U,et,dt)}this.compile=function(U,et,dt=null){dt===null&&(dt=U),u=Dt.get(dt),u.init(et),P.push(u),dt.traverseVisible(function(st){st.isLight&&st.layers.test(et.layers)&&(u.pushLight(st),st.castShadow&&u.pushShadow(st))}),U!==dt&&U.traverseVisible(function(st){st.isLight&&st.layers.test(et.layers)&&(u.pushLight(st),st.castShadow&&u.pushShadow(st))}),u.setupLights();let mt=new Set;return U.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Rt=st.material;if(Rt)if(Array.isArray(Rt))for(let Ut=0;Ut<Rt.length;Ut++){let zt=Rt[Ut];re(zt,dt,st),mt.add(zt)}else re(Rt,dt,st),mt.add(Rt)}),P.pop(),u=null,mt},this.compileAsync=function(U,et,dt=null){let mt=this.compile(U,et,dt);return new Promise(st=>{function Rt(){if(mt.forEach(function(Ut){ft.get(Ut).currentProgram.isReady()&&mt.delete(Ut)}),mt.size===0){st(U);return}setTimeout(Rt,10)}J.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let cn=null;function Tn(U){cn&&cn(U)}function gc(){hi.stop()}function vc(){hi.start()}let hi=new kl;hi.setAnimationLoop(Tn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(U){cn=U,pt.setAnimationLoop(U),U===null?hi.stop():hi.start()},pt.addEventListener("sessionstart",gc),pt.addEventListener("sessionend",vc),this.render=function(U,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(et),et=pt.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,et,T),u=Dt.get(U,P.length),u.init(et),P.push(u),Q.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),G.setFromProjectionMatrix(Q),H=this.localClippingEnabled,j=Mt.init(this.clippingPlanes,H),v=_t.get(U,L.length),v.init(),L.push(v),pt.enabled===!0&&pt.isPresenting===!0){let Rt=y.xr.getDepthSensingMesh();Rt!==null&&ea(Rt,et,-1/0,y.sortObjects)}ea(U,et,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(Y,B),tt=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,tt&&it.addToRenderList(v,U),this.info.render.frame++,j===!0&&Mt.beginShadows();let dt=u.state.shadowsArray;Et.render(dt,U,et),j===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();let mt=v.opaque,st=v.transmissive;if(u.setupLights(),et.isArrayCamera){let Rt=et.cameras;if(st.length>0)for(let Ut=0,zt=Rt.length;Ut<zt;Ut++){let Ot=Rt[Ut];yc(mt,st,U,Ot)}tt&&it.render(U);for(let Ut=0,zt=Rt.length;Ut<zt;Ut++){let Ot=Rt[Ut];xc(v,U,Ot,Ot.viewport)}}else st.length>0&&yc(mt,st,U,et),tt&&it.render(U),xc(v,U,et);T!==null&&(E.updateMultisampleRenderTarget(T),E.updateRenderTargetMipmap(T)),U.isScene===!0&&U.onAfterRender(y,U,et),Nt.resetDefaultState(),x=-1,g=null,P.pop(),P.length>0?(u=P[P.length-1],j===!0&&Mt.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,L.pop(),L.length>0?v=L[L.length-1]:v=null};function ea(U,et,dt,mt){if(U.visible===!1)return;if(U.layers.test(et.layers)){if(U.isGroup)dt=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(et);else if(U.isLight)u.pushLight(U),U.castShadow&&u.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||G.intersectsSprite(U)){mt&&ht.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Q);let Ut=nt.update(U),zt=U.material;zt.visible&&v.push(U,Ut,zt,dt,ht.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||G.intersectsObject(U))){let Ut=nt.update(U),zt=U.material;if(mt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ht.copy(U.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ht.copy(Ut.boundingSphere.center)),ht.applyMatrix4(U.matrixWorld).applyMatrix4(Q)),Array.isArray(zt)){let Ot=Ut.groups;for(let Wt=0,Xt=Ot.length;Wt<Xt;Wt++){let Bt=Ot[Wt],te=zt[Bt.materialIndex];te&&te.visible&&v.push(U,Ut,te,dt,ht.z,Bt)}}else zt.visible&&v.push(U,Ut,zt,dt,ht.z,null)}}let Rt=U.children;for(let Ut=0,zt=Rt.length;Ut<zt;Ut++)ea(Rt[Ut],et,dt,mt)}function xc(U,et,dt,mt){let st=U.opaque,Rt=U.transmissive,Ut=U.transparent;u.setupLightsView(dt),j===!0&&Mt.setGlobalState(y.clippingPlanes,dt),mt&&lt.viewport(M.copy(mt)),st.length>0&&Ws(st,et,dt),Rt.length>0&&Ws(Rt,et,dt),Ut.length>0&&Ws(Ut,et,dt),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function yc(U,et,dt,mt){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[mt.id]===void 0&&(u.state.transmissionRenderTarget[mt.id]=new Oe(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?mn:Bn,minFilter:nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let Rt=u.state.transmissionRenderTarget[mt.id],Ut=mt.viewport||M;Rt.setSize(Ut.z,Ut.w);let zt=y.getRenderTarget();y.setRenderTarget(Rt),y.getClearColor(C),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),tt&&it.render(dt);let Ot=y.toneMapping;y.toneMapping=bn;let Wt=mt.viewport;if(mt.viewport!==void 0&&(mt.viewport=void 0),u.setupLightsView(mt),j===!0&&Mt.setGlobalState(y.clippingPlanes,mt),Ws(U,dt,mt),E.updateMultisampleRenderTarget(Rt),E.updateRenderTargetMipmap(Rt),J.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Bt=0,te=et.length;Bt<te;Bt++){let de=et[Bt],pe=de.object,Ve=de.geometry,ne=de.material,kt=de.group;if(ne.side===ae&&pe.layers.test(mt.layers)){let An=ne.side;ne.side=Ge,ne.needsUpdate=!0,_c(pe,dt,mt,Ve,ne,kt),ne.side=An,ne.needsUpdate=!0,Xt=!0}}Xt===!0&&(E.updateMultisampleRenderTarget(Rt),E.updateRenderTargetMipmap(Rt))}y.setRenderTarget(zt),y.setClearColor(C,z),Wt!==void 0&&(mt.viewport=Wt),y.toneMapping=Ot}function Ws(U,et,dt){let mt=et.isScene===!0?et.overrideMaterial:null;for(let st=0,Rt=U.length;st<Rt;st++){let Ut=U[st],zt=Ut.object,Ot=Ut.geometry,Wt=mt===null?Ut.material:mt,Xt=Ut.group;zt.layers.test(dt.layers)&&_c(zt,et,dt,Ot,Wt,Xt)}}function _c(U,et,dt,mt,st,Rt){U.onBeforeRender(y,et,dt,mt,st,Rt),U.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),st.onBeforeRender(y,et,dt,mt,U,Rt),st.transparent===!0&&st.side===ae&&st.forceSinglePass===!1?(st.side=Ge,st.needsUpdate=!0,y.renderBufferDirect(dt,et,mt,st,U,Rt),st.side=ii,st.needsUpdate=!0,y.renderBufferDirect(dt,et,mt,st,U,Rt),st.side=ae):y.renderBufferDirect(dt,et,mt,st,U,Rt),U.onAfterRender(y,et,dt,mt,st,Rt)}function qs(U,et,dt){et.isScene!==!0&&(et=St);let mt=ft.get(U),st=u.state.lights,Rt=u.state.shadowsArray,Ut=st.state.version,zt=bt.getParameters(U,st.state,Rt,et,dt),Ot=bt.getProgramCacheKey(zt),Wt=mt.programs;mt.environment=U.isMeshStandardMaterial?et.environment:null,mt.fog=et.fog,mt.envMap=(U.isMeshStandardMaterial?W:b).get(U.envMap||mt.environment),mt.envMapRotation=mt.environment!==null&&U.envMap===null?et.environmentRotation:U.envMapRotation,Wt===void 0&&(U.addEventListener("dispose",Gt),Wt=new Map,mt.programs=Wt);let Xt=Wt.get(Ot);if(Xt!==void 0){if(mt.currentProgram===Xt&&mt.lightsStateVersion===Ut)return bc(U,zt),Xt}else zt.uniforms=bt.getUniforms(U),U.onBeforeCompile(zt,y),Xt=bt.acquireProgram(zt,Ot),Wt.set(Ot,Xt),mt.uniforms=zt.uniforms;let Bt=mt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Bt.clippingPlanes=Mt.uniform),bc(U,zt),mt.needsLights=bh(U),mt.lightsStateVersion=Ut,mt.needsLights&&(Bt.ambientLightColor.value=st.state.ambient,Bt.lightProbe.value=st.state.probe,Bt.directionalLights.value=st.state.directional,Bt.directionalLightShadows.value=st.state.directionalShadow,Bt.spotLights.value=st.state.spot,Bt.spotLightShadows.value=st.state.spotShadow,Bt.rectAreaLights.value=st.state.rectArea,Bt.ltc_1.value=st.state.rectAreaLTC1,Bt.ltc_2.value=st.state.rectAreaLTC2,Bt.pointLights.value=st.state.point,Bt.pointLightShadows.value=st.state.pointShadow,Bt.hemisphereLights.value=st.state.hemi,Bt.directionalShadowMap.value=st.state.directionalShadowMap,Bt.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Bt.spotShadowMap.value=st.state.spotShadowMap,Bt.spotLightMatrix.value=st.state.spotLightMatrix,Bt.spotLightMap.value=st.state.spotLightMap,Bt.pointShadowMap.value=st.state.pointShadowMap,Bt.pointShadowMatrix.value=st.state.pointShadowMatrix),mt.currentProgram=Xt,mt.uniformsList=null,Xt}function Mc(U){if(U.uniformsList===null){let et=U.currentProgram.getUniforms();U.uniformsList=Ji.seqWithValue(et.seq,U.uniforms)}return U.uniformsList}function bc(U,et){let dt=ft.get(U);dt.outputColorSpace=et.outputColorSpace,dt.batching=et.batching,dt.batchingColor=et.batchingColor,dt.instancing=et.instancing,dt.instancingColor=et.instancingColor,dt.instancingMorph=et.instancingMorph,dt.skinning=et.skinning,dt.morphTargets=et.morphTargets,dt.morphNormals=et.morphNormals,dt.morphColors=et.morphColors,dt.morphTargetsCount=et.morphTargetsCount,dt.numClippingPlanes=et.numClippingPlanes,dt.numIntersection=et.numClipIntersection,dt.vertexAlphas=et.vertexAlphas,dt.vertexTangents=et.vertexTangents,dt.toneMapping=et.toneMapping}function _h(U,et,dt,mt,st){et.isScene!==!0&&(et=St),E.resetTextureUnits();let Rt=et.fog,Ut=mt.isMeshStandardMaterial?et.environment:null,zt=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:oi,Ot=(mt.isMeshStandardMaterial?W:b).get(mt.envMap||Ut),Wt=mt.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,Xt=!!dt.attributes.tangent&&(!!mt.normalMap||mt.anisotropy>0),Bt=!!dt.morphAttributes.position,te=!!dt.morphAttributes.normal,de=!!dt.morphAttributes.color,pe=bn;mt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(pe=y.toneMapping);let Ve=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ne=Ve!==void 0?Ve.length:0,kt=ft.get(mt),An=u.state.lights;if(j===!0&&(H===!0||U!==g)){let Qe=U===g&&mt.id===x;Mt.setState(mt,U,Qe)}let ie=!1;mt.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==An.state.version||kt.outputColorSpace!==zt||st.isBatchedMesh&&kt.batching===!1||!st.isBatchedMesh&&kt.batching===!0||st.isBatchedMesh&&kt.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&kt.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&kt.instancing===!1||!st.isInstancedMesh&&kt.instancing===!0||st.isSkinnedMesh&&kt.skinning===!1||!st.isSkinnedMesh&&kt.skinning===!0||st.isInstancedMesh&&kt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&kt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&kt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&kt.instancingMorph===!1&&st.morphTexture!==null||kt.envMap!==Ot||mt.fog===!0&&kt.fog!==Rt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==Mt.numPlanes||kt.numIntersection!==Mt.numIntersection)||kt.vertexAlphas!==Wt||kt.vertexTangents!==Xt||kt.morphTargets!==Bt||kt.morphNormals!==te||kt.morphColors!==de||kt.toneMapping!==pe||kt.morphTargetsCount!==ne)&&(ie=!0):(ie=!0,kt.__version=mt.version);let ln=kt.currentProgram;ie===!0&&(ln=qs(mt,et,st));let Ii=!1,Xe=!1,Ms=!1,me=ln.getUniforms(),_n=kt.uniforms;if(lt.useProgram(ln.program)&&(Ii=!0,Xe=!0,Ms=!0),mt.id!==x&&(x=mt.id,Xe=!0),Ii||g!==U){lt.buffers.depth.getReversed()?(V.copy(U.projectionMatrix),Eu(V),Tu(V),me.setValue(R,"projectionMatrix",V)):me.setValue(R,"projectionMatrix",U.projectionMatrix),me.setValue(R,"viewMatrix",U.matrixWorldInverse);let Yn=me.map.cameraPosition;Yn!==void 0&&Yn.setValue(R,at.setFromMatrixPosition(U.matrixWorld)),q.logarithmicDepthBuffer&&me.setValue(R,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(mt.isMeshPhongMaterial||mt.isMeshToonMaterial||mt.isMeshLambertMaterial||mt.isMeshBasicMaterial||mt.isMeshStandardMaterial||mt.isShaderMaterial)&&me.setValue(R,"isOrthographic",U.isOrthographicCamera===!0),g!==U&&(g=U,Xe=!0,Ms=!0)}if(st.isSkinnedMesh){me.setOptional(R,st,"bindMatrix"),me.setOptional(R,st,"bindMatrixInverse");let Qe=st.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),me.setValue(R,"boneTexture",Qe.boneTexture,E))}st.isBatchedMesh&&(me.setOptional(R,st,"batchingTexture"),me.setValue(R,"batchingTexture",st._matricesTexture,E),me.setOptional(R,st,"batchingIdTexture"),me.setValue(R,"batchingIdTexture",st._indirectTexture,E),me.setOptional(R,st,"batchingColorTexture"),st._colorsTexture!==null&&me.setValue(R,"batchingColorTexture",st._colorsTexture,E));let bs=dt.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&xt.update(st,dt,ln),(Xe||kt.receiveShadow!==st.receiveShadow)&&(kt.receiveShadow=st.receiveShadow,me.setValue(R,"receiveShadow",st.receiveShadow)),mt.isMeshGouraudMaterial&&mt.envMap!==null&&(_n.envMap.value=Ot,_n.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),mt.isMeshStandardMaterial&&mt.envMap===null&&et.environment!==null&&(_n.envMapIntensity.value=et.environmentIntensity),Xe&&(me.setValue(R,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&Mh(_n,Ms),Rt&&mt.fog===!0&&vt.refreshFogUniforms(_n,Rt),vt.refreshMaterialUniforms(_n,mt,N,k,u.state.transmissionRenderTarget[U.id]),Ji.upload(R,Mc(kt),_n,E)),mt.isShaderMaterial&&mt.uniformsNeedUpdate===!0&&(Ji.upload(R,Mc(kt),_n,E),mt.uniformsNeedUpdate=!1),mt.isSpriteMaterial&&me.setValue(R,"center",st.center),me.setValue(R,"modelViewMatrix",st.modelViewMatrix),me.setValue(R,"normalMatrix",st.normalMatrix),me.setValue(R,"modelMatrix",st.matrixWorld),mt.isShaderMaterial||mt.isRawShaderMaterial){let Qe=mt.uniformsGroups;for(let Yn=0,$n=Qe.length;Yn<$n;Yn++){let Sc=Qe[Yn];$.update(Sc,ln),$.bind(Sc,ln)}}return ln}function Mh(U,et){U.ambientLightColor.needsUpdate=et,U.lightProbe.needsUpdate=et,U.directionalLights.needsUpdate=et,U.directionalLightShadows.needsUpdate=et,U.pointLights.needsUpdate=et,U.pointLightShadows.needsUpdate=et,U.spotLights.needsUpdate=et,U.spotLightShadows.needsUpdate=et,U.rectAreaLights.needsUpdate=et,U.hemisphereLights.needsUpdate=et}function bh(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(U,et,dt){ft.get(U.texture).__webglTexture=et,ft.get(U.depthTexture).__webglTexture=dt;let mt=ft.get(U);mt.__hasExternalTextures=!0,mt.__autoAllocateDepthBuffer=dt===void 0,mt.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,et){let dt=ft.get(U);dt.__webglFramebuffer=et,dt.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(U,et=0,dt=0){T=U,w=et,S=dt;let mt=!0,st=null,Rt=!1,Ut=!1;if(U){let Ot=ft.get(U);if(Ot.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(R.FRAMEBUFFER,null),mt=!1;else if(Ot.__webglFramebuffer===void 0)E.setupRenderTarget(U);else if(Ot.__hasExternalTextures)E.rebindTextures(U,ft.get(U.texture).__webglTexture,ft.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let Bt=U.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&ft.has(Bt)&&(U.width!==Bt.image.width||U.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(U)}}let Wt=U.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Ut=!0);let Xt=ft.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Xt[et])?st=Xt[et][dt]:st=Xt[et],Rt=!0):U.samples>0&&E.useMultisampledRTT(U)===!1?st=ft.get(U).__webglMultisampledFramebuffer:Array.isArray(Xt)?st=Xt[dt]:st=Xt,M.copy(U.viewport),I.copy(U.scissor),A=U.scissorTest}else M.copy(rt).multiplyScalar(N).floor(),I.copy(ot).multiplyScalar(N).floor(),A=ut;if(lt.bindFramebuffer(R.FRAMEBUFFER,st)&&mt&&lt.drawBuffers(U,st),lt.viewport(M),lt.scissor(I),lt.setScissorTest(A),Rt){let Ot=ft.get(U.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+et,Ot.__webglTexture,dt)}else if(Ut){let Ot=ft.get(U.texture),Wt=et||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ot.__webglTexture,dt||0,Wt)}x=-1},this.readRenderTargetPixels=function(U,et,dt,mt,st,Rt,Ut){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt){lt.bindFramebuffer(R.FRAMEBUFFER,zt);try{let Ot=U.texture,Wt=Ot.format,Xt=Ot.type;if(!q.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!q.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=U.width-mt&&dt>=0&&dt<=U.height-st&&R.readPixels(et,dt,mt,st,Ct.convert(Wt),Ct.convert(Xt),Rt)}finally{let Ot=T!==null?ft.get(T).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(U,et,dt,mt,st,Rt,Ut){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=ft.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ut!==void 0&&(zt=zt[Ut]),zt){let Ot=U.texture,Wt=Ot.format,Xt=Ot.type;if(!q.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!q.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=U.width-mt&&dt>=0&&dt<=U.height-st){lt.bindFramebuffer(R.FRAMEBUFFER,zt);let Bt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.bufferData(R.PIXEL_PACK_BUFFER,Rt.byteLength,R.STREAM_READ),R.readPixels(et,dt,mt,st,Ct.convert(Wt),Ct.convert(Xt),0);let te=T!==null?ft.get(T).__webglFramebuffer:null;lt.bindFramebuffer(R.FRAMEBUFFER,te);let de=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await wu(R,de,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Bt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Rt),R.deleteBuffer(Bt),R.deleteSync(de),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,et=null,dt=0){U.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,U=arguments[1]);let mt=Math.pow(2,-dt),st=Math.floor(U.image.width*mt),Rt=Math.floor(U.image.height*mt),Ut=et!==null?et.x:0,zt=et!==null?et.y:0;E.setTexture2D(U,0),R.copyTexSubImage2D(R.TEXTURE_2D,dt,0,0,Ut,zt,st,Rt),lt.unbindTexture()},this.copyTextureToTexture=function(U,et,dt=null,mt=null,st=0){U.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),mt=arguments[0]||null,U=arguments[1],et=arguments[2],st=arguments[3]||0,dt=null);let Rt,Ut,zt,Ot,Wt,Xt,Bt,te,de,pe=U.isCompressedTexture?U.mipmaps[st]:U.image;dt!==null?(Rt=dt.max.x-dt.min.x,Ut=dt.max.y-dt.min.y,zt=dt.isBox3?dt.max.z-dt.min.z:1,Ot=dt.min.x,Wt=dt.min.y,Xt=dt.isBox3?dt.min.z:0):(Rt=pe.width,Ut=pe.height,zt=pe.depth||1,Ot=0,Wt=0,Xt=0),mt!==null?(Bt=mt.x,te=mt.y,de=mt.z):(Bt=0,te=0,de=0);let Ve=Ct.convert(et.format),ne=Ct.convert(et.type),kt;et.isData3DTexture?(E.setTexture3D(et,0),kt=R.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(E.setTexture2DArray(et,0),kt=R.TEXTURE_2D_ARRAY):(E.setTexture2D(et,0),kt=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,et.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,et.unpackAlignment);let An=R.getParameter(R.UNPACK_ROW_LENGTH),ie=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ln=R.getParameter(R.UNPACK_SKIP_PIXELS),Ii=R.getParameter(R.UNPACK_SKIP_ROWS),Xe=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,pe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Ot),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xt);let Ms=U.isDataArrayTexture||U.isData3DTexture,me=et.isDataArrayTexture||et.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let _n=ft.get(U),bs=ft.get(et),Qe=ft.get(_n.__renderTarget),Yn=ft.get(bs.__renderTarget);lt.bindFramebuffer(R.READ_FRAMEBUFFER,Qe.__webglFramebuffer),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let $n=0;$n<zt;$n++)Ms&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(U).__webglTexture,st,Xt+$n),U.isDepthTexture?(me&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ft.get(et).__webglTexture,st,de+$n),R.blitFramebuffer(Ot,Wt,Rt,Ut,Bt,te,Rt,Ut,R.DEPTH_BUFFER_BIT,R.NEAREST)):me?R.copyTexSubImage3D(kt,st,Bt,te,de+$n,Ot,Wt,Rt,Ut):R.copyTexSubImage2D(kt,st,Bt,te,de+$n,Ot,Wt,Rt,Ut);lt.bindFramebuffer(R.READ_FRAMEBUFFER,null),lt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else me?U.isDataTexture||U.isData3DTexture?R.texSubImage3D(kt,st,Bt,te,de,Rt,Ut,zt,Ve,ne,pe.data):et.isCompressedArrayTexture?R.compressedTexSubImage3D(kt,st,Bt,te,de,Rt,Ut,zt,Ve,pe.data):R.texSubImage3D(kt,st,Bt,te,de,Rt,Ut,zt,Ve,ne,pe):U.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,st,Bt,te,Rt,Ut,Ve,ne,pe.data):U.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,st,Bt,te,pe.width,pe.height,Ve,pe.data):R.texSubImage2D(R.TEXTURE_2D,st,Bt,te,Rt,Ut,Ve,ne,pe);R.pixelStorei(R.UNPACK_ROW_LENGTH,An),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ie),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ln),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ii),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe),st===0&&et.generateMipmaps&&R.generateMipmap(kt),lt.unbindTexture()},this.copyTextureToTexture3D=function(U,et,dt=null,mt=null,st=0){return U.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),dt=arguments[0]||null,mt=arguments[1]||null,U=arguments[2],et=arguments[3],st=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,et,dt,mt,st)},this.initRenderTarget=function(U){ft.get(U).__webglFramebuffer===void 0&&E.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?E.setTextureCube(U,0):U.isData3DTexture?E.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?E.setTexture2DArray(U,0):E.setTexture2D(U,0),lt.unbindTexture()},this.resetState=function(){w=0,S=0,T=null,lt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var ls=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ue,this.environmentIntensity=1,this.environmentRotation=new Ue,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var hs=class extends Ke{constructor(){super(),this.isBone=!0,this.type="Bone"}},Si=class extends Ze{constructor(t=null,e=1,n=1,s,r,c,a,l,h=ze,f=ze,m,p){super(null,c,a,l,h,f,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Me=class extends $t{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Uo=class extends bi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sl=new Ht,Do=new Tr,dr=new rn,pr=new X,us=class extends Ke{constructor(t=new se,e=new Uo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(s),dr.radius+=r,t.ray.intersectsSphere(dr)===!1)return;Sl.copy(s).invert(),Do.copy(t.ray).applyMatrix4(Sl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,m=n.attributes.position;if(h!==null){let p=Math.max(0,c.start),d=Math.min(h.count,c.start+c.count);for(let o=p,_=d;o<_;o++){let v=h.getX(o);pr.fromBufferAttribute(m,v),wl(pr,v,l,s,t,e,this)}}else{let p=Math.max(0,c.start),d=Math.min(m.count,c.start+c.count);for(let o=p,_=d;o<_;o++)pr.fromBufferAttribute(m,o),wl(pr,o,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wl(i,t,e,n,s,r,c){let a=Do.distanceSqToPoint(i);if(a<e){let l=new X;Do.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}var Fo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let c=1;c<=t;c++)n=this.getPoint(c/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,c;e?c=e:c=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-c,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===c)return s/(r-1);let f=n[s],p=n[s+1]-f,d=(c-f)/p;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let c=this.getPoint(s),a=this.getPoint(r),l=e||(c.isVector2?new Kt:new X);return l.copy(a).sub(c).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],c=[],a=new X,l=new Ht;for(let d=0;d<=t;d++){let o=d/t;s[d]=this.getTangentAt(o,new X)}r[0]=new X,c[0]=new X;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=h&&(h=f,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),c[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),c[d]=c[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let o=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,o))}c[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let o=1;o<=t;o++)r[o].applyMatrix4(l.makeRotationAxis(s[o],d*o)),c[o].crossVectors(s[o],r[o])}return{tangents:s,normals:r,binormals:c}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function ic(){let i=0,t=0,e=0,n=0;function s(r,c,a,l){i=r,t=a,e=-3*r+3*c-2*a-l,n=2*r-2*c+a+l}return{initCatmullRom:function(r,c,a,l,h){s(c,a,h*(a-r),h*(l-c))},initNonuniformCatmullRom:function(r,c,a,l,h,f,m){let p=(c-r)/h-(a-r)/(h+f)+(a-c)/f,d=(a-c)/f-(l-c)/(f+m)+(l-a)/m;p*=f,d*=f,s(c,a,p,d)},calc:function(r){let c=r*r,a=c*r;return i+t*r+e*c+n*a}}}var mr=new X,Pa=new ic,Ia=new ic,La=new ic,fs=class extends Fo{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,c=(r-(this.closed?0:1))*t,a=Math.floor(c),l=c-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,f;this.closed||a>0?h=s[(a-1)%r]:(mr.subVectors(s[0],s[1]).add(s[0]),h=mr);let m=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?f=s[(a+2)%r]:(mr.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=mr),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,o=Math.pow(h.distanceToSquared(m),d),_=Math.pow(m.distanceToSquared(p),d),v=Math.pow(p.distanceToSquared(f),d);_<1e-4&&(_=1),o<1e-4&&(o=_),v<1e-4&&(v=_),Pa.initNonuniformCatmullRom(h.x,m.x,p.x,f.x,o,_,v),Ia.initNonuniformCatmullRom(h.y,m.y,p.y,f.y,o,_,v),La.initNonuniformCatmullRom(h.z,m.z,p.z,f.z,o,_,v)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(h.x,m.x,p.x,f.x,this.tension),Ia.initCatmullRom(h.y,m.y,p.y,f.y,this.tension),La.initCatmullRom(h.z,m.z,p.z,f.z,this.tension));return n.set(Pa.calc(l),Ia.calc(l),La.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Dr=class i extends se{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],c=[],a=[],l=[],h=new X,f=new Kt;c.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let d=n+m/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),c.push(h.x,h.y,h.z),a.push(0,0,1),f.x=(c[p]/t+1)/2,f.y=(c[p+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},zs=class i extends se{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],p=[],d=[],o=0,_=[],v=n/2,u=0;L(),c===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(p,3)),this.setAttribute("uv",new qt(d,2));function L(){let y=new X,D=new X,w=0,S=(e-t)/n;for(let T=0;T<=r;T++){let x=[],g=T/r,M=g*(e-t)+t;for(let I=0;I<=s;I++){let A=I/s,C=A*l+a,z=Math.sin(C),F=Math.cos(C);D.x=M*z,D.y=-g*n+v,D.z=M*F,m.push(D.x,D.y,D.z),y.set(z,S,F).normalize(),p.push(y.x,y.y,y.z),d.push(A,1-g),x.push(o++)}_.push(x)}for(let T=0;T<s;T++)for(let x=0;x<r;x++){let g=_[x][T],M=_[x+1][T],I=_[x+1][T+1],A=_[x][T+1];(t>0||x!==0)&&(f.push(g,M,A),w+=3),(e>0||x!==r-1)&&(f.push(M,I,A),w+=3)}h.addGroup(u,w,0),u+=w}function P(y){let D=o,w=new Kt,S=new X,T=0,x=y===!0?t:e,g=y===!0?1:-1;for(let I=1;I<=s;I++)m.push(0,v*g,0),p.push(0,g,0),d.push(.5,.5),o++;let M=o;for(let I=0;I<=s;I++){let C=I/s*l+a,z=Math.cos(C),F=Math.sin(C);S.x=x*F,S.y=v*g,S.z=x*z,m.push(S.x,S.y,S.z),p.push(0,g,0),w.x=z*.5+.5,w.y=F*.5*g+.5,d.push(w.x,w.y),o++}for(let I=0;I<s;I++){let A=D+I,C=M+I;y===!0?f.push(C,C+1,A):f.push(C+1,C,A),T+=3}h.addGroup(u,T,y===!0?1:2),u+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Fr=class i extends se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+a,Math.PI),h=0,f=[],m=new X,p=new X,d=[],o=[],_=[],v=[];for(let u=0;u<=n;u++){let L=[],P=u/n,y=0;u===0&&c===0?y=.5/e:u===n&&l===Math.PI&&(y=-.5/e);for(let D=0;D<=e;D++){let w=D/e;m.x=-t*Math.cos(s+w*r)*Math.sin(c+P*a),m.y=t*Math.cos(c+P*a),m.z=t*Math.sin(s+w*r)*Math.sin(c+P*a),o.push(m.x,m.y,m.z),p.copy(m).normalize(),_.push(p.x,p.y,p.z),v.push(w+y,1-P),L.push(h++)}f.push(L)}for(let u=0;u<n;u++)for(let L=0;L<e;L++){let P=f[u][L+1],y=f[u][L],D=f[u+1][L],w=f[u+1][L+1];(u!==0||c>0)&&d.push(P,y,w),(u!==n-1||l<Math.PI)&&d.push(y,D,w)}this.setIndex(d),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(_,3)),this.setAttribute("uv",new qt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _e=class extends Be{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function gr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let a=n+c>>>1;t<e[a]?c=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},No=class extends ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,a=s[r],l=s[c];if(a===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,a=2*e-n;break;case Cc:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:c=t,l=2*n-e;break;case Cc:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let h=(n-e)*.5,f=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*f,this._offsetNext=c*f}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,d=this._weightNext,o=(n-e)/(s-e),_=o*o,v=_*o,u=-p*v+2*p*_-p*o,L=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*o+1,P=(-1-d)*v+(1.5+d)*_+.5*o,y=d*v-d*_;for(let D=0;D!==a;++D)r[D]=u*c[f+D]+L*c[h+D]+P*c[l+D]+y*c[m+D];return r}},zo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,f=(n-e)/(s-e),m=1-f;for(let p=0;p!==a;++p)r[p]=c[h+p]*m+c[l+p]*f;return r}},Oo=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new No(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case vo:e=this.InterpolantFactoryMethodLinear;break;case ia:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return vo;case this.InterpolantFactoryMethodSmooth:return ia}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let a=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*a,c*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,c),t=!1;break}c=l}if(s!==void 0&&w0(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ia,r=t.length-1,c=1;for(let a=1;a<r;++a){let l=!1,h=t[a],f=t[a+1];if(h!==f&&(a!==1||h!==t[0]))if(s)l=!0;else{let m=a*n,p=m-n,d=m+n;for(let o=0;o!==n;++o){let _=e[m+o];if(_!==e[p+o]||_!==e[d+o]){l=!0;break}}}if(l){if(a!==c){t[c]=t[a];let m=a*n,p=c*n;for(let d=0;d!==n;++d)e[p+d]=e[m+d]}++c}}if(r>0){t[c]=t[r];for(let a=r*n,l=c*n,h=0;h!==n;++h)e[l+h]=e[a+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=vo;var wi=class extends pn{constructor(t,e,n){super(t,e,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=br;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends pn{};Bo.prototype.ValueTypeName="color";var ko=class extends pn{};ko.prototype.ValueTypeName="number";var Ho=class extends ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let f=h+a;h!==f;h+=4)jt.slerpFlat(r,0,c,h-a,c,h,l);return r}},Nr=class extends pn{InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ei=class extends pn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="string";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=br;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends pn{};Vo.prototype.ValueTypeName="vector";var Go=class{constructor(t,e,n){let s=this,r=!1,c=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){a++,r===!1&&s.onStart!==void 0&&s.onStart(f,c,a),r=!0},this.itemEnd=function(f){c++,s.onProgress!==void 0&&s.onProgress(f,c,a),c===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return h.push(f,m),this},this.removeHandler=function(f){let m=h.indexOf(f);return m!==-1&&h.splice(m,2),this},this.getHandler=function(f){for(let m=0,p=h.length;m<p;m+=2){let d=h[m],o=h[m+1];if(d.global&&(d.lastIndex=0),d.test(f))return o}return null}}},E0=new Go,Wo=class{constructor(t){this.manager=t!==void 0?t:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Wo.DEFAULT_MATERIAL_NAME="__DEFAULT";var be=class extends se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var sc="\\[\\]\\.:\\/",T0=new RegExp("["+sc+"]","g"),rc="[^"+sc+"]",A0="[^"+sc.replace("\\.","")+"]",R0=/((?:WC+[\/:])*)/.source.replace("WC",rc),C0=/(WCOD+)?/.source.replace("WCOD",A0),P0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rc),I0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rc),L0=new RegExp("^"+R0+C0+P0+I0+"$"),U0=["material","materials","bones","map"],qo=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(t){let e=L0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);U0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let a=r[c];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[s];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=qo;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xo);var Bs=Math.PI/180,ql=(i,t)=>[Math.sin(i*Bs)*Math.cos(t*Bs),Math.sin(t*Bs),-Math.cos(i*Bs)*Math.cos(t*Bs)],Xl={day:{sun:ql(-100,30),sunE:5.6,sunC:[1,.87,.68],amb:.86,exposure:1.28,eye:.42,fog:{a:.0011,h:70,sky:[.46,.53,.62],sun:[1.5,1.24,.88]},night:.34,lampE:2.6,bloom:.1,rays:.3,tint:[1.02,1,.965],sat:1,flare:[1,.92,.78],hall:{amb:2.5,leaf:2.6,day:[5.2,5.9,6.8],air:[.16,.2,.235,.0017],beam:[1,.94,.84,.032]}},dusk:{sun:ql(8.5,9),sunE:4.6,sunC:[1,.7,.42],amb:1.45,exposure:1.28,eye:.34,fog:{a:.001,h:60,sky:[.16,.19,.25],sun:[1.4,.98,.64]},night:1,lampE:5,bloom:.17,rays:.75,tint:[1.01,1,.985],sat:1,flare:[1,.66,.36],hall:{amb:4.6,leaf:2.2,day:[.95,.66,.85],air:[.055,.055,.066,.0026],beam:[.75,.72,.9,.006]}}};var Jt=`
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
`;var Yl=`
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
${Yl}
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
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,$l="precision highp float; in vec4 aP; uniform vec3 uLo, uSz; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uLo + aP.xyz / 65535. * uSz, 1.); }",Zl="precision mediump float; out vec4 o; void main() { o = vec4(1.); }";var D0=i=>`#define VERT
${i?"precision highp float; uniform float uTime;":Jt}
in vec3 aP; in vec3 aN; in vec2 aU; in vec4 aC; in vec4 iP; in vec2 iR; uniform float uVine; uniform float uWind;
out vec2 vU; out float vWood; ${i?"":"out vec3 vP, vN, vAir; out vec3 vC;"}
void main() { float c = cos(iR.x), s = sin(iR.x), k = iP.w; vec3 p = aP * (uVine > .5 ? vec3(mix(.6, 1.15, fract(iR.y * 7.)), k * 1.35, .6 + .5 * fract(iR.y * 3.)) : vec3(k)); if (uVine < .5) p.xz *= .9 + .25 * fract(iR.y * 13.); vec3 n = aN; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
  vec3 w = iP.xyz + p; float t = uTime * 1.1 + dot(iP.xz, vec2(.13, .17)), f = aC.a * uWind; w.xz += vec2(sin(t + p.y * .9 + p.x), cos(t * .83 + p.z * 1.3)) * f * (.018 + .010 * min(length(aP), 5.)) + vec2(sin(uTime * 5.3 + p.x * 9. + p.y * 7.), cos(uTime * 4.7 + p.z * 8.)) * f * .008; 
  vU = aU; vWood = aC.b; ${i?"":"vP = w; vN = n; vC = vec3(aC.r, aC.g, iR.y); vAir = airAt(w + n * .3);"} gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,F0=`${Jt}${he}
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
  outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`,N0="precision mediump float; in vec2 vU; in float vWood; uniform sampler2D uLeaf; out vec4 o; void main() { if (vWood < .5 && texture(uLeaf, vU).a < .40) discard; o = vec4(1.); }",z0={treeXL:[26,95,900],treeL:[22,80,900],treeM:[18,64,800],treeS:[16,52,500],treeF:[150,900],bush:[14,45,260],shrub:[11,34,130],flower:[11,32,110],fern:[11,34,120],leafy:[12,36,130],grass:[10,30,100],vine:[14,60,330],clump:[110,700]};function Kl({data:i,buf:t,uniforms:e,leaf:n,leafN:s,atlas:r,reach:c=1}){let a=new ve,l=[],h=i.plantbin,f={...e,uLeaf:{value:n},uLeafN:{value:s},uA:r.uA,uB:r.uB,uWind:{value:1},uCut:{value:.42}},m=(S,T)=>new _e({glslVersion:ye,vertexShader:fe+D0(T),fragmentShader:T?N0:F0,uniforms:{...f,uVine:{value:S?1:0}},side:ae,defines:{TAPS:5},alphaToCoverage:!T}),p=[m(!1,!1),m(!0,!1)],d=[m(!1,!0),m(!0,!0)],o=S=>{let T=new be,x=(g,M,I,A,C)=>new $t(new g(t,h+M,I),A,C);return T.setAttribute("aP",x(Float32Array,S.p,S.v*3,3)),T.setAttribute("aN",x(Int8Array,S.n,S.v*4,4,!0)),T.setAttribute("aU",x(Float32Array,S.u,S.v*2,2)),T.setAttribute("aC",x(Uint8Array,S.c,S.v*4,4,!0)),T.setIndex(x(S.v>65535?Uint32Array:Uint16Array,S.f,S.i,1)),T};for(let[S,T]of Object.entries(i.plants)){let x=new Float32Array(t,T.o,T.n*6),g=i.meshes[S],M=S==="vine"?1:0,I=z0[S],A={name:S,n:T.n,src:x,R:I,r:g[0].r,sets:[],cells:[],tris:g.map(C=>C.i/3)};for(let C=0;C<T.n;){let z=Math.floor(x[C*6]/14),F=Math.floor(x[C*6+2]/14),k=C,N=1e9,Y=-1e9;for(;k<T.n&&Math.floor(x[k*6]/14)===z&&Math.floor(x[k*6+2]/14)===F;)N=Math.min(N,x[k*6+1]),Y=Math.max(Y,x[k*6+1]),k++;A.cells.push({a:C,b:k,x:z*14+7,z:F*14+7,y:(N+Y)/2,r:10+(Y-N)/2+A.r*1.6}),C=k}g.forEach((C,z)=>{let F=o(C),k=new Me(new Float32Array(T.n*4),4),N=new Me(new Float32Array(T.n*2),2);k.setUsage(Je),N.setUsage(Je),F.setAttribute("iP",k),F.setAttribute("iR",N),F.instanceCount=0;let Y=new Vt(F,p[M]);Y.frustumCulled=!1,Y.userData={mat:p[M],dep:d[M],kind:S},a.add(Y),A.sets.push({o:Y,g:F,a:k,b:N,n:0})}),l.push(A)}let _=new ai,v=new Ht,u=new rn,L={p:new X(1e9,0,0),d:new X,t:-9},P=new X,y=(S,T,x)=>{let g=S.n++,M=S.a.array,I=S.b.array,A=x*6;M[g*4]=T[A],M[g*4+1]=T[A+1],M[g*4+2]=T[A+2],M[g*4+3]=T[A+3],I[g*2]=T[A+4],I[g*2+1]=T[A+5]},D=S=>{S.g.instanceCount=S.n,S.o.visible=S.n>0,S.n&&(S.a.clearUpdateRanges(),S.b.clearUpdateRanges(),S.a.addUpdateRange(0,S.n*4),S.b.addUpdateRange(0,S.n*2),S.a.needsUpdate=S.b.needsUpdate=!0)},w={group:a,kinds:l,uniforms:f,reach:c,thin:1,update(S,T,x){if(S.getWorldDirection(P),!x&&S.position.distanceTo(L.p)<1.5&&P.dot(L.d)>.985)return!1;L.p.copy(S.position),L.d.copy(P);let g=S.projectionMatrix.clone();g.elements[0]*=.8,g.elements[5]*=.8,_.setFromProjectionMatrix(v.multiplyMatrices(g,S.matrixWorldInverse));let M=S.position,I=w.reach*Math.min(2.2,Math.max(1,S.projectionMatrix.elements[5]/1.9));for(let A of l){for(let F of A.sets)F.n=0;let C=A.R[A.R.length-1]*(A.R[A.R.length-1]>400?1:I),z=A.sets.length;for(let F of A.cells)if(u.center.set(F.x,F.y,F.z),u.radius=F.r,!(Math.hypot(F.x-M.x,F.y-M.y,F.z-M.z)-F.r>C||!_.intersectsSphere(u)))for(let N=F.a;N<F.b;N++){let Y=N*6,B=Math.hypot(A.src[Y]-M.x,A.src[Y+1]-M.y,A.src[Y+2]-M.z);if(B>C)continue;let rt=0;for(;rt<z-1&&B>A.R[rt]*I;)rt++;w.thin<1&&rt>0&&N*.618%1>w.thin||y(A.sets[rt],A.src,N)}A.sets.forEach(D)}return!0},forShade(S,T){for(let x of l){for(let I of x.sets)I.n=0;let g=Math.min(T,x.sets.length-1),M=x.sets[g];for(let I=0;I<x.n;I++){let A=x.src[I*6],C=x.src[I*6+2];A>S.x0&&A<S.x1&&C>S.z0&&C<S.z1&&y(M,x.src,I)}x.sets.forEach(D)}L.p.x=1e9},tris(){let S=0;for(let T of l)T.sets.forEach((x,g)=>{S+=x.n*T.tris[g]});return S}};return w}var fe=`uniform mat4 projectionMatrix, viewMatrix;
`;function Jl({data:i,buf:t,uniforms:e,leaf:n,leafN:s,lawn:r,high:c,count:a=120,span:l=30}){let h=i.meshes.tuft[0],f=i.plantbin,m=new be;m.setAttribute("aP",new $t(new Float32Array(t,f+h.p,h.v*3),3)),m.setAttribute("aU",new $t(new Float32Array(t,f+h.u,h.v*2),2)),m.setAttribute("aC",new $t(new Uint8Array(t,f+h.c,h.v*4),4,!0)),m.setIndex(new $t(new Uint16Array(t,f+h.f,h.i),1)),m.instanceCount=a*a;let p=new _e({glslVersion:ye,side:ae,alphaToCoverage:!0,defines:{TAPS:4},uniforms:{...e,uLeaf:{value:n},uLeafN:{value:s},uLawn:{value:r},uHigh:{value:c},uCount:{value:a},uSpan:{value:l}},vertexShader:fe+`#define VERT
${Jt}
in vec3 aP; in vec2 aU; in vec4 aC; uniform sampler2D uLawn, uHigh; uniform float uCount, uSpan; out vec2 vU; out vec3 vP, vAir; out vec2 vC;
void main() { float i = float(gl_InstanceID), st = uSpan * 2. / uCount; vec2 g = vec2(mod(i, uCount), floor(i / uCount)), o = floor(uEye.xz / st); vec2 c = o - uCount * .5 + mod(g - o + uCount * .5, uCount); vec2 j = h22(mod(c, 997.)); vec2 w = (c + j) * st; vec2 uv = (w + vec2(160., 210.)) / vec2(160., 341.); float on = uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1. ? step(.5, textureLod(uLawn, uv, 0.).r) : 0.; float d = distance(w, uEye.xz), k = on * smoothstep(uSpan, uSpan * .65, d) * (.55 + .8 * j.x) * mix(.6, 1.25, vn(w * .35));
  float y = textureLod(uHigh, (w + vec2(160.5, 210.5)) / vec2(161., 341.), 0.).r, a = j.y * 6.28; vec3 p = aP * vec3(.80, .58, .80) * k; p = vec3(p.x * cos(a) + p.z * sin(a), p.y, -p.x * sin(a) + p.z * cos(a)); float t = uTime * 1.4 + dot(w, vec2(.4, .3)); p.xz += vec2(sin(t), cos(t * .9)) * .035 * aC.a * aC.a; vP = vec3(w.x, y - .03, w.y) + p; vU = aU; vC = vec2(aC.r, vn(w * .8)); vAir = airAt(vP + vec3(0, .4, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(k > .02 ? vP : vec3(0., -99., 0.), 1.); }`,fragmentShader:`${Jt}${he}
in vec2 vU; in vec3 vP, vAir; in vec2 vC; uniform sampler2D uLeaf, uLeafN;
void main() { vec4 a = texture(uLeaf, vU); float al = (a.a * 1.25 - .4) / max(fwidth(a.a), .02) + .5; if (al < .06) discard; vec3 v = normalize(uEye - vP), c = a.rgb * a.rgb * mix(vec3(.46, .56, .42), vec3(.74, .70, .42), vC.y); float mu = sat(dot(-v, uSun)), sh = shade(vP, vec3(0, .6, 0)); vec3 col = c * vAir * vC.x * 1.1 + uSunC / PI * sh * (c * (.35 + .5 * uSun.y) + c * vec3(1.35, 1.35, .42) * (.20 + .8 * mu * mu * mu)) * mix(.5, 1., vC.x); outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`}),d=new Vt(m,p);return d.frustumCulled=!1,d.userData.kind="tuft",d}var Ti=i=>new _e({glslVersion:ye,defines:{TAPS:4},...i});function jl(i){let t=new se;t.setAttribute("position",new $t(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3));let e={value:new Ht},n=Ti({depthWrite:!1,depthFunc:si,uniforms:{...i,uInv:e},vertexShader:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1., 1.); vD = a.xyz / a.w; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`${Jt}${he} in vec3 vD; void main() { vec3 d = normalize(vD - uEye); vec3 c = skyAt(d, 0.); float mu = dot(d, uSun); float disc = smoothstep(.99985, .99995, mu); c += uSunC * (disc * 14. + .55 * pow(sat(mu), 900.) + .10 * pow(sat(mu), 60.)); float t = exp(-max(d.y, 0.) * 9.); vec3 f = mix(uFogSky, uFogSun, .62 * pow(sat(mu * .5 + .5), 7.) + .55 * pow(sat(mu), 48.)); c = mix(c, f, t * .85); outC = vec4(min(c, vec3(24.)), 1.); }`}),s=new Vt(t,n);return s.frustumCulled=!1,s.renderOrder=50,s.onBeforeRender=(r,c,a)=>{e.value.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse).invert()},s}function Ql(i){let t=new os(1,1,60,60),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=c=>Math.sign(c)*Math.pow(Math.abs(c)*2,3)*7e3;e.setXYZ(s,r(e.getX(s))-200,0,r(e.getY(s))-300)}t.computeBoundingSphere();let n=Ti({uniforms:{...i,uY:{value:-4.6},uAmp:{value:1}},side:ae,vertexShader:fe+"in vec3 position; uniform float uY; out vec3 vP; void main() { vP = vec3(position.x, position.y + uY, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; uniform float uAmp;
vec2 slope(vec2 p, float l) { vec2 s = vec2(0.); float a = .10, f = .13; for (int i = 0; i < 6; i++) { float w = float(i) * 1.9 + .4; vec2 d = vec2(cos(w), sin(w)); float ph = dot(p, d) * f + uTime * sqrt(f) * 1.7 + 2.5 * vn(p * f * .4 + float(i) * 7.); s += d * cos(ph) * a * exp(-l * f * .0045); f *= 1.93; a *= .86; } return s; }
float turn(float z) { float t = clamp((-z - 180.) / 820., 0., 1.); return 480. * t * t * (3. - 2. * t); }
void main() { if (inHall(vP)) discard; vec3 v = uEye - vP; float l = length(v); v /= l; float bank = vP.x + 148. - turn(vP.z);
  if (uAmp > .5 && bank > 6.) { if (vP.z > -462. && vP.z < 332. && vP.x < 900.) discard; } if (uAmp > .5 && (bank > 6. || bank < -930.)) { float g = vn(vP.xz * .02), sh = shade(vP, vec3(0, 1, 0)); vec3 c = mix(vec3(.16, .155, .145), vec3(.05, .075, .025), smoothstep(.45, .6, g + .2 * vn(vP.xz * .11))); outC = vec4(min(haze(c * (uFogSky * .7 + uSunC / PI * uSun.y * sh), vP), vec3(24.)), 1.); return; }
  vec2 s = slope(vP.xz, l) * .20 * uAmp * mix(.35, 1., vn(vP.xz * .012 + uTime * .01)); vec3 n = normalize(vec3(-s.x, 1., -s.y)); vec3 r = reflect(-v, n); r.y = abs(r.y); float f = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); vec3 deep = uAmp > .5 ? vec3(.012, .026, .028) : vec3(.020, .034, .022); float sh = shade(vP, vec3(0, 1, 0)); vec3 c = deep * (airAt(vP + vec3(0, 4, 0)) + .3 * uSunC * uSun.y * sh) * 2. + skyAt(r, 1.5 + min(l * .004, 3.)) * f * mix(.25, 1., uAmp > .5 ? 1. : sat(dot(airAt(vP + vec3(0, 3, 0)), vec3(1.2)))); float rg = .10 + min(l * .0004, .22); c += uSunC * ggx(n, v, uSun, rg, .02) * sat(dot(n, uSun)) * sh; outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`});return{group:new Vt(t,n),river:n}}function th(i,t){let e=new Dr(1,48),n=i.clone();n.uniforms={...i.uniforms,uY:{value:-.16},uAmp:{value:.22}};let s=e.attributes.position,r=Math.cos(t[4]),c=Math.sin(t[4]);for(let a=0;a<s.count;a++){let l=s.getX(a)*t[2]*1.05,h=s.getY(a)*t[3]*1.06;s.setXYZ(a,t[0]+l*r-h*c,0,t[1]+l*c+h*r)}return e.computeBoundingSphere(),new Vt(e,n)}function O0(i=16){let t=[],e=[],n=[],s=a=>{let l=(a+.5)/i*6.28319,h=Math.cos(l),f=Math.sin(l),m=.5*(Math.abs(h)**5+Math.abs(f)**5)**-.2;return[h*m,f*m,h,f]};for(let a=0;a<=i;a++){let[l,h,f,m]=s(a),p=Math.hypot(Math.sign(f)*Math.abs(f)**3,Math.sign(m)*Math.abs(m)**3);for(let d of[0,1])t.push(l,d,h),e.push(Math.sign(f)*Math.abs(f)**3/p,0,Math.sign(m)*Math.abs(m)**3/p);if(a<i){let d=a*2;n.push(d,d+1,d+2,d+2,d+1,d+3)}}let r=t.length/3;for(let a=0;a<i;a++){let[l,h]=s(a);t.push(l,1,h),e.push(0,1,0),a>1&&n.push(r,r+a,r+a-1)}let c=new se;return c.setAttribute("position",new qt(t,3)),c.setAttribute("normal",new qt(e,3)),c.setIndex(n),c}function eh(i,t,e){let n=[],s=(p,d,o,_,v,u=-1)=>n.push([p,u,d,o,v,_,e()]),r=p=>-148+t(p),c=(p,d,o)=>!(p>-170&&p<330&&d>-470&&d<330)&&p>r(d)+40+o;for(let p=0;p<2600&&n.length<620;p++){let d=e()*6.283,o=330+2600*e()**1.5,_=Math.cos(d)*o+60,v=Math.sin(d)*o-40,u=22+26*e(),L=22+26*e(),P=Math.exp(-o/1500),y=30+150*P*e()**1.2+(e()<.1?120*P:0)+20*e();c(_,v,u)&&(Math.abs(_-(24+t(v)))<70&&v<0||(s(_,v,u,L,y),e()<.7&&s(_,v,u*1.6,L*1.6,9+12*e())))}let a=n.length;for(let p=0;p<760;p++){let d=e(),o=1700-d*4200,_=950+60*Math.sin(o/400),v=r(o)-_-1500*e()**1.7,u=24+30*e(),L=Math.exp(-Math.pow((o+900)/800,2));s(v,o,u,24+24*e(),28+60*e()+(60+190*e()**2)*L)}for(let p=0;p<260;p++){let d=-900+3e3*e(),o=-1750-1500*e()**1.4;d>r(o)-900&&d<r(o)+60||s(d,o,26+30*e(),26+30*e(),36+150*e()**1.6)}let l=new be,h=O0();l.setAttribute("position",h.attributes.position),l.setAttribute("normal",h.attributes.normal),l.setIndex(h.index),l.setAttribute("iA",new Me(new Float32Array(n.flatMap(p=>p.slice(0,4))),4)),l.setAttribute("iB",new Me(new Float32Array(n.flatMap(p=>p.slice(4))),3)),l.instanceCount=n.length;let f=Ti({uniforms:{...i},vertexShader:fe+"in vec3 position, normal; in vec4 iA; in vec3 iB; out vec3 vP, vN; out vec2 vU; flat out vec2 vS; out float vH; void main() { float a = floor(iB.z * 7.) * .22, c = cos(a), s = sin(a); vec3 q = position * vec3(iA.w, iB.x, iB.y); vU = vec2(position.y > .999 && normal.y > .5 ? 0. : (abs(normal.x) > abs(normal.z) ? q.z : q.x), q.y); q.xz *= 1. - .10 * position.y * position.y; q = vec3(q.x * c + q.z * s, q.y, -q.x * s + q.z * c); vN = vec3(normal.x * c + normal.z * s, normal.y, -normal.x * s + normal.z * c); vP = q + iA.xyz; vS = vec2(iB.z, iB.x); vH = q.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec2 vU; flat in vec2 vS; in float vH;
void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float s = vS.x, fh = 4.2, bay = 3.2 + 3. * fract(s * 17.); vec2 id = floor(vec2(vU.x / bay, vH / fh)), f = fract(vec2(vU.x / bay, vH / fh)); vec2 px = fwidth(vec2(vU.x / bay, vH / fh)); float aa = sat(1.4 - px.y * 1.6); vec3 con = mix(vec3(.30, .29, .27), vec3(.50, .48, .44), fract(s * 7.3)) * mix(.85, 1.1, vn(vP.xz * .05 + vH * .03));
  float strip = step(.40, fract(s * 3.7)), win = smoothstep(.30, .30 + px.y, f.y) * smoothstep(.92, .92 - px.y, f.y) * (strip > .5 ? 1. : smoothstep(.12, .12 + px.x, f.x) * smoothstep(.88, .88 - px.x, f.x)); float blank = step(h21(vec2(floor(id.x / 3.), s * 77.)), .22); win *= 1. - blank; float terr = step(h21(vec2(id.y, s * 31.)), .10); if (n.y > .5) win = 0.; win = mix(.45 * (1. - blank), win, aa);
  float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 amb = mix(uFogSky, skyAt(vec3(n.x, .4, n.z), 7.), .5) * mix(.45, .95, sat(vH / 60.)) * (.7 + .3 * n.y); vec3 c = con * (amb + uSunC / PI * nl * sh); vec3 r = reflect(-v, n); vec3 gl = vec3(.02) + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * (.10 + .8 * pow(1. - sat(dot(v, n)), 4.)); c = mix(c, gl, win * .85);
  vec3 grn = vec3(.045, .075, .022) * (amb * 1.1 + uSunC / PI * (.3 + .7 * nl) * sh); float veg = n.y > .5 ? step(.45, vn(vP.xz * .15 + s * 9.)) : max(terr * step(f.y, .45 + .3 * vn(vU * 1.3)), step(vS.y - 2.5, vH + 2. * vn(vU * .8)) * step(.5, fract(s * 5.))); c = mix(c, grn, veg * .9);
  float on = step(h21(id + s * 131.), .30 * uFog.z + .05) * win * (1. - veg); vec3 lc = mix(vec3(1., .62, .32), vec3(1., .84, .66), h21(id.yx + s)); c += lc * on * uFog.z * mix(1.1, 1.9, h21(id * 1.7)); outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`}),m=new Vt(l,f);return m.frustumCulled=!1,m.userData.near=a,m}function nh(i,t,e,n=1){let s=[],r=t.map(S=>{let T=[0];for(let x=1;x<S.p.length;x++)T.push(T[x-1]+Math.hypot(S.p[x][0]-S.p[x-1][0],S.p[x][1]-S.p[x-1][1],S.p[x][2]-S.p[x-1][2]));return{...S,d:T,L:T[T.length-1]}});for(let S of r)for(let T=e()*S.gap;T<S.L;T+=S.gap*(.6+1.1*e()**2)/n)s.push({p:S,s:T,v:S.v,k:e(),air:!!S.air,i:0});let c=[[-2.35,.3,.55],[-2.25,.3,.95],[-1.3,.25,1.22],[-.3,.22,1.36],[.7,.22,1.22],[1.6,.25,.92],[2.2,.32,.74],[2.35,.36,.58]],a=[],l=[],h=[],f=[],m=7;c.forEach(([S,T,x],g)=>{for(let M=0;M<=m;M++){let I=M/m*Math.PI,A=.94*(1-.1*Math.abs(S)/2.35),C=Math.cos(I),z=Math.sign(C)*Math.abs(C)**.35*A,F=T+(x-T)*Math.sin(I)**.55;a.push(z*(F>.85?.8:1),F,S);let k=Math.cos(I),N=Math.sin(I)+.2;l.push(k,N,g>4?.5:g<2?-.6:0),f.push(F>.82&&F<x-.04?1:0)}});let p=m+1;for(let S=0;S<c.length-1;S++)for(let T=0;T<m;T++){let x=S*p+T;h.push(x,x+1,x+p+1,x,x+p+1,x+p)}for(let S of[0,c.length-1])for(let T=1;T<m;T++)h.push(S*p,S*p+T,S*p+T+1);let d=new be;d.setAttribute("position",new qt(a,3)),d.setAttribute("normal",new qt(l,3)),d.setAttribute("aG",new qt(f,1)),d.setIndex(h);let o=new Me(new Float32Array(s.length*4),4),_=new Me(new Float32Array(s.length*4),4);o.setUsage(Je),_.setUsage(Je),d.setAttribute("iA",o),d.setAttribute("iB",_),d.instanceCount=s.length;let v="vec3 f = normalize(iB.xyz), r = normalize(cross(vec3(0, 1, 0), f)), u = cross(f, r);",u=Ti({side:ae,uniforms:{...i},vertexShader:fe+`#define VERT
${Jt} in vec3 position, normal; in float aG; in vec4 iA, iB; out vec3 vP, vN, vAir; out float vG, vK; out vec3 vL; void main() { ${v} float k = iB.w > 1.5 ? 1.35 : 1.; vL = position; vP = iA.xyz + (r * position.x + u * position.y + f * position.z) * k; vN = r * normal.x + u * normal.y + f * normal.z; vG = aG; vK = iA.w; vAir = airAt(vP + vec3(0, 1.5, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`${Jt}${he} in vec3 vP, vN, vAir, vL; in float vG, vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (dot(n, v) < 0.) n = -n; vec3 c = vK < .34 ? vec3(.62, .61, .58) : vK < .60 ? vec3(.055, .06, .065) : vK < .8 ? vec3(.25, .26, .27) : vK < .9 ? vec3(.34, .10, .05) : vec3(.10, .16, .21); float g = smoothstep(.45, .55, vG); c = mix(c, vec3(.012), g); float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 r = reflect(-v, n); float f = .05 + .95 * pow(1. - sat(dot(n, v)), 5.); vec3 col = c * (vAir + uSunC / PI * nl * sh) + skyAt(vec3(r.x, abs(r.y), r.z), 2.5) * (f + .05) * sat(dot(vAir, vec3(1.5))) + uSunC * ggx(n, v, uSun, .22, .05) * nl * sh; float hd = smoothstep(2.12, 2.2, vL.z) * smoothstep(.40, .50, vL.y) * smoothstep(.72, .66, vL.y), tl = smoothstep(-2.2, -2.28, vL.z) * smoothstep(.66, .72, vL.y); col += vec3(1., .92, .78) * hd * mix(1., 9., uFog.z) + vec3(1., .06, .02) * tl * mix(.7, 5., uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}),L=new Vt(d,u);L.frustumCulled=!1;let P=new be;P.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),P.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),P.setAttribute("iA",o),P.setAttribute("iB",_),P.instanceCount=s.length;let y=Ti({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...i},vertexShader:fe+`#define VERT
${Jt} in vec3 position; in vec4 iA, iB; out vec2 vQ; out vec3 vC; void main() { ${v} vec3 v = normalize(uEye - iA.xyz); float a = dot(v, f), k = position.z < .5 ? sat(a * 1.2) : sat(-a * 1.2); vec3 c = iA.xyz + u * .62 + f * (position.z < .5 ? 2.4 : -2.4); float d = distance(c, uEye), s = (position.z < .5 ? .9 : .55) + d * .0052; vec3 rt = normalize(cross(vec3(0, 1, 0), v)), up = cross(v, rt); vec3 p = c + (rt * position.x * 1.5 + up * position.y) * s; vQ = position.xy; vC = (position.z < .5 ? vec3(1., .85, .62) * 1.5 : vec3(1., .10, .04) * 1.1) * k * uFog.z * exp(-uFog.x * d * .6) * (iB.w > 1.5 ? .7 : 1.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${Jt}${he} in vec2 vQ; in vec3 vC; void main() { float r = length(vQ); float k = max(0., 1. - r); outC = vec4(vC * (k * k * k * .9 + .8 * smoothstep(.22, .05, r)), 0.); }`}),D=new Vt(P,y);D.frustumCulled=!1,D.renderOrder=60;let w=new ve;return w.add(L,D),{group:w,mesh:L,n:s.length,step(S){let T=o.array,x=_.array;s.forEach((g,M)=>{let I=g.p,A=I.d;for(g.s+=g.v*S,g.s>=I.L&&(g.s-=I.L,g.i=0);g.i<A.length-2&&A[g.i+1]<g.s;)g.i++;let C=g.i,z=(g.s-A[C])/Math.max(.001,A[C+1]-A[C]),F=I.p[C],k=I.p[C+1],N=M*4;T[N]=F[0]+(k[0]-F[0])*z,T[N+1]=F[1]+(k[1]-F[1])*z+(g.air?Math.sin(g.k*40+g.s*.01)*1.2:0),T[N+2]=F[2]+(k[2]-F[2])*z,T[N+3]=g.k,x[N]=k[0]-F[0],x[N+1]=k[1]-F[1],x[N+2]=k[2]-F[2],x[N+3]=g.air?2:1}),o.needsUpdate=_.needsUpdate=!0}}}function Wr(i,t,e,n=1,s=null){let r=new ve,c=5200,a=[96,1500,-440],l=[],h=(w,S)=>{let T=new fs(w.map(I=>new X(...I)),!1,"centripetal"),x=T.getLength(),g=160,M=T.getSpacedPoints(g);return{a:S?M:M.reverse(),L:x,n:g}};t.forEach(({p:w,n:S},T)=>{let x=[w[0]+S[0]*60,w[1]+6,w[2]+S[2]*60],g=T!==2&&T!==4,M=T-2;l.push(h([[w[0]-S[0]*16,w[1]-2,w[2]-S[2]*16],[w[0]+S[0]*24,w[1],w[2]+S[2]*24],x,[64+M*9,Math.max(w[1]+40,190)+M*12,-196+M*8],[a[0]+M*13,Math.max(w[1]+130,330)+M*10,-320],[a[0]+M*13,760,a[2]],[a[0]+M*11,a[1],a[2]],[a[0]+M*9,c,a[2]]],g))});let f=[];if(l.forEach((w,S)=>{let T=Math.round((S===2||S===4?52:64)*n);for(let x=0;x<T;x++)f.push({w,s:(x+.2+.6*e())/T,k:.75+.7*e()*e(),roll:e()*6.28,tone:e()})}),s)for(let[w,S,T]of s)for(let x=0;x<S;x++)f.push({w,s:(x+.3*e())/S,k:T,roll:e()*6.28,tone:e()});let m=[],p=[],d=[],o=[],_=(w,S,T,x=0,g=0,M=0)=>{let I=m.length/3;for(let[A,C,z,F]of w)for(let k=0;k<S;k++){let N=(k+.5)/S*6.28319,Y=Math.cos(N),B=Math.sin(N),rt=(Math.abs(Y)**F+Math.abs(B)**F)**(-1/F);m.push(x+Y*rt*C,g+B*rt*z,M+A);let ot=Math.hypot(Y/C,B/z);p.push(Y/C/ot,B/z/ot,0),d.push(T)}for(let A=0;A<w.length-1;A++)for(let C=0;C<S;C++){let z=I+A*S+C,F=I+A*S+(C+1)%S;o.push(z,F,z+S,F,F+S,z+S)}};_([[-15,.5,.35,2],[-13.6,1.9,1,2.2],[-9,3.4,1.9,2.5],[0,4,2.3,2.6],[8,3.5,2,2.5],[13,2,1.1,2.2],[15.4,.4,.3,2]],14,0,0,1.4),_([[-9.5,.8,.5,2.4],[-8.4,2.4,1.6,3],[8.4,2.4,1.6,3],[9.5,.8,.5,2.4]],12,1,0,-1.2);for(let w of[-5.2,5.2])_([[-9.5,.3,.2,2],[-8,1.1,.75,2],[7,1.1,.75,2],[9.5,.3,.2,2]],8,2,w,.6,0);let v=new be;v.setAttribute("aP",new qt(m,3)),v.setAttribute("aN",new qt(p,3)),v.setAttribute("aK",new qt(d,1)),v.setIndex(o);let u=new Me(new Float32Array(f.length*4),4),L=new Me(new Float32Array(f.length*4),4);u.setUsage(Je),L.setUsage(Je),v.setAttribute("iA",u),v.setAttribute("iD",L);let P=new Vt(v,Ti({side:ae,uniforms:i,vertexShader:fe+"in vec3 aP, aN; in float aK; in vec4 iA, iD; out vec3 vP, vN, vR; flat out vec2 vK; void main() { vec3 f = normalize(vec3(iD.x, 0., iD.z) + vec3(1e-4, 0., 0.)), r = vec3(f.z, 0., -f.x); vec3 p = (r * aP.x + vec3(0, 1, 0) * aP.y + f * aP.z) * iA.w; vP = iA.xyz + p; vN = r * aN.x + vec3(0, 1, 0) * aN.y + f * aN.z; vR = aP; vK = vec2(aK, iD.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN, vR; flat in vec2 vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (!gl_FrontFacing) n = -n; vec3 c = vK.x < .5 ? vec3(.62, .61, .59) : vK.x < 1.5 ? mix(vec3(.30, .32, .34), vec3(.44, .30, .18), step(.7, vK.y)) : vec3(.10); if (vK.x < .5 && vR.z > 8.6 && vR.y > 1.7) c = vec3(.02); c *= 1. - .35 * step(abs(fract(vR.z * .30) - .5), .03); vec3 col = c * (mix(uFogSky * .5, uFogSky * 1.35, n.y * .5 + .5) + uSunC / PI * sat(dot(n, uSun)) * shade(vP, n)); col += skyAt(reflect(-v, n), 5.) * .05; if (vK.x > 1.5 && n.y < -.2) col += vec3(.55, .75, 1.) * 1.6; if (vK.x < .5 && abs(vR.y - 1.5) < .16 && abs(vR.z) < 8.) col += vec3(1., .74, .46) * (.5 + 1.6 * uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));P.frustumCulled=!1;let y=new be;y.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),y.setIndex([0,1,2,0,2,3]),y.setAttribute("iA",u),y.setAttribute("iD",L);let D=new Vt(y,Ti({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...i,uAsp:{value:new Kt(1,1)}},vertexShader:fe+"in vec3 position; in vec4 iA, iD; uniform vec2 uAsp; uniform vec4 uFog; uniform vec3 uEye; uniform float uTime; out vec2 vU; out vec3 vC; void main() { vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz + vec3(0., -1.5, 0.), 1.); float l = distance(iA.xyz, uEye), r = max(.0026 * c.w, 3.6 * iA.w * (l < 1500. ? .5 : .8)); vU = position.xy; float b = step(.86, fract(uTime * .8 + iD.w * 9.)); vC = (iD.y < 0. ? vec3(.75, .87, 1.) : vec3(1., .62, .30)) * mix(.5, 1.7, uFog.z) * (.55 + 2.2 * b) * smoothstep(9000., 1200., l) * smoothstep(60., 320., l); gl_Position = c + vec4(position.xy * r * uAsp, -.002 * c.w, 0.); }",fragmentShader:"precision highp float; in vec2 vU; in vec3 vC; layout(location = 0) out vec4 o; void main() { float d = dot(vU, vU); o = vec4(vC * (exp(-d * 9.) * 1.6 + exp(-d * 60.) * 5.) * smoothstep(1., .6, d), 1.); }"}));return D.frustumCulled=!1,D.renderOrder=60,r.add(P,D),v.instanceCount=y.instanceCount=f.length,{group:r,lamps:D,list:f,tris:o.length/3,step(w,S){f.forEach((g,M)=>{let I=(g.s+w*17/g.w.L)%1*g.w.n,A=Math.min(g.w.n-1,Math.floor(I)),C=I-A,z=g.w.a[A],F=g.w.a[A+1];u.array.set([z.x+(F.x-z.x)*C,z.y+(F.y-z.y)*C,z.z+(F.z-z.z)*C,g.k],M*4);let k=F.x-z.x,N=F.y-z.y,Y=F.z-z.z;L.array.set([k,N,Y,g.tone],M*4)}),u.needsUpdate=L.needsUpdate=!0;let x=S.projectionMatrix.elements;D.material.uniforms.uAsp.value.set(x[0],x[5])}}}var B0="in vec3 position; out vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",k0="precision highp float; in vec2 vU; layout(location = 0) out vec4 o; ";function ih(i,{samples:t=4,light:e=!1}={}){let n=i.getContext(),s=e&&!!n.getExtension("EXT_color_buffer_float"),r=new se;r.setAttribute("position",new $t(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let c=new as,a=new ls,l=new Vt(r,null);l.frustumCulled=!1,a.add(l);let h=(x,g,M=0)=>{let I=new Oe(Math.max(1,x|0),Math.max(1,g|0),{type:mn,format:s?Br:we,samples:M,depthBuffer:M>0||M===-1,minFilter:xe,magFilter:xe,generateMipmaps:!1});return s&&(I.texture.internalFormat="R11F_G11F_B10F"),I},f=(x,g)=>new _e({glslVersion:ye,vertexShader:B0,fragmentShader:k0+x,uniforms:g,depthTest:!1,depthWrite:!1}),m=()=>({value:null}),p=()=>({value:new Kt}),d=f("uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 d) { vec3 c = texture(t, vU + d * px).rgb; return first > .5 ? c / (1. + .12 * max(c.r, max(c.g, c.b))) : c; } void main() { vec3 c = g(vec2(0.)) * .25 + (g(vec2(1, 1)) + g(vec2(-1, 1)) + g(vec2(1, -1)) + g(vec2(-1, -1))) * .125 + (g(vec2(2, 0)) + g(vec2(-2, 0)) + g(vec2(0, 2)) + g(vec2(0, -2))) * .0625; if (first > .5) { c = max(c - .75, 0.) * .85 + c * .06; } o = vec4(c, 1.); }",{t:m(),px:p(),first:{value:0}}),o=f("uniform sampler2D t, b; uniform vec2 px; uniform float k; void main() { vec3 c = texture(t, vU).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.); c += texture(t, vU + d * px).rgb * 2. + texture(t, vU + vec2(d.x, 0.) * px * (float(i >> 1))).rgb + texture(t, vU + vec2(0., d.y) * px * float(i & 1)).rgb; } o = vec4(texture(b, vU).rgb + c / 16. * k, 1.); }",{t:m(),b:m(),px:p(),k:{value:1}}),_=f("uniform sampler2D t; uniform vec3 s; uniform float asp; void main() { vec2 d = s.xy - vU; float l = length(d * vec2(asp, 1.)); vec2 st = d / 26. * min(1., .95 / max(l, 1e-3)) ; float j = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < 26; i++) { vec3 a = texture(t, vU + st * (float(i) + j)).rgb; vec2 q = (vU + st * (float(i) + j) - s.xy) * vec2(asp, 1.); c += max(a - 1.1, 0.) * w * smoothstep(.75, .0, length(q)); w *= .955; } o = vec4(c / 26. * s.z * smoothstep(1.3, .1, l), 1.); }",{t:m(),s:{value:new X},asp:{value:1}}),v=f(`uniform sampler2D t, b, r; uniform vec2 px; uniform float ex, kb, kr, sat, time, asp, soft; uniform vec3 tint, lift, gain;
vec3 film(vec3 x) { x = max(x, 0.) * mat3(.842, .0784, .0792, .0423, .878, .0792, .0424, .0784, .879) ; x = clamp((log2(max(x, 1e-6)) + 10.) / 14.4, 0., 1.); vec3 x2 = x * x, x4 = x2 * x2; x = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + .4298 * x2 + .1191 * x - .00232; return x; }
void main() { vec3 c = texture(t, vU).rgb; vec3 m = (texture(t, vU + vec2(px.x, 0)).rgb + texture(t, vU - vec2(px.x, 0)).rgb + texture(t, vU + vec2(0, px.y)).rgb + texture(t, vU - vec2(0, px.y)).rgb) * .25; c = max(c + clamp(c - m, -.12, .12) * soft, 0.); vec3 g = texture(b, vU).rgb; c = mix(c, g, 0.) + g * kb + texture(r, vU).rgb * kr; c *= ex * tint; vec2 q = (vU - .5) * vec2(min(asp, 1.6), 1.); c *= 1. - .34 * smoothstep(.25, 1.15, dot(q, q) * 1.6);
  c = film(c); c = c * mat3(1.1969, -.0980, -.0990, -.0529, 1.1519, -.0990, -.0530, -.0980, 1.1511); c = clamp(c, 0., 1.); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat); c = mix(c, c * c * (3. - 2. * c), .75); c = c * gain + lift * (1. - c); float n = fract(sin(dot(gl_FragCoord.xy + time * 61., vec2(12.9898, 78.233))) * 43758.5453); c += (n - .5) * .018; o = vec4(c, 1.); }`,{t:m(),b:m(),r:m(),px:p(),ex:{value:1},kb:{value:.1},kr:{value:.5},sat:{value:1},time:{value:0},asp:{value:1},soft:{value:.35},tint:{value:new X(1,1,1)},lift:{value:new X},gain:{value:new X(1,1,1)}}),u=null,L=[],P=[],y=null,D=0,w=0,S=new oe,T=(x,g)=>{l.material=x,i.setRenderTarget(g),i.render(a,c)};return{get target(){return u},samples:t,size(x,g){if(x===D&&g===w)return;D=x,w=g,[u,y,...L,...P].forEach(A=>A&&A.dispose()),u=h(x,g,t||-1),L=[],P=[];let M=x/2,I=g/2;for(let A=0;A<6&&Math.min(M,I)>6;A++)L.push(h(M,I)),A&&P.push(null),M/=2,I/=2;P=L.slice(0,-1).map(A=>h(A.width,A.height)),y=h(x/4,g/4)},memory(){let x=s?4:8;return D*w*(x+(t?t*(x+4):4))+D*w*x*.72},draw(x,g,M,I,A=null,C=1){let z=u.texture;L.forEach((Y,B)=>{d.uniforms.t.value=z,d.uniforms.px.value.set(1/z.image.width,1/z.image.height),d.uniforms.first.value=B?0:1,T(d,Y),z=Y.texture});let F=L[L.length-1].texture;for(let Y=P.length-1;Y>=0;Y--)o.uniforms.t.value=F,o.uniforms.b.value=L[Y].texture,o.uniforms.px.value.set(1/F.image.width,1/F.image.height),o.uniforms.k.value=.95,T(o,P[Y]),F=P[Y].texture;S.set(g.x,g.y,g.z,0).applyMatrix4(M.matrixWorldInverse);let k=-S.z;S.applyMatrix4(M.projectionMatrix),_.uniforms.s.value.set(S.x/S.w*.5+.5,S.y/S.w*.5+.5,Math.max(0,Math.min(1,k*3))),k<=.02&&_.uniforms.s.value.set(.5,.5,0),_.uniforms.t.value=L[0].texture,_.uniforms.asp.value=D/w,T(_,y);let N=v.uniforms;N.t.value=u.texture,N.b.value=P.length?P[0].texture:L[0].texture,N.r.value=y.texture,N.px.value.set(1/D,1/w),N.ex.value=x.exposure*C,N.kb.value=x.bloom,N.kr.value=x.rays,N.sat.value=x.sat,N.time.value=I%10,N.asp.value=D/w,N.tint.value.set(...x.tint),N.lift.value.set(...x.lift||[0,0,0]),N.gain.value.set(...x.gain||[1,1,1]),T(v,A),i.setRenderTarget(null)}}}function sh({solids:i,H:t,w:e,h:n,x0:s,z0:r,road:c=-6,river:a=-4.6}){let h=new Map,f=i.map(y=>{let D=y.r.length/2,w=1e9,S=-1e9,T=1e9,x=-1e9;for(let g=0;g<D;g++)w=Math.min(w,y.r[g*2]),S=Math.max(S,y.r[g*2]),T=Math.min(T,y.r[g*2+1]),x=Math.max(x,y.r[g*2+1]);return{r:y.r,h:y.h,y0:y.y0,y1:y.y1,pl:y.pl,x0:w,x1:S,z0:T,z1:x}});for(let y of f)for(let D=Math.floor((y.x0-1)/8);D<=Math.floor((y.x1+1)/8);D++)for(let w=Math.floor((y.z0-1)/8);w<=Math.floor((y.z1+1)/8);w++){let S=D*65536+w,T=h.get(S);T||h.set(S,T=[]),T.push(y)}let m=[],p=(y,D)=>h.get(Math.floor(y/8)*65536+Math.floor(D/8))||m,d=(y,D,w)=>{let S=!1;for(let T=0,x=y.length/2,g=x-1;T<x;g=T++){let M=y[T*2],I=y[T*2+1],A=y[g*2],C=y[g*2+1];I>w!=C>w&&D<(A-M)*(w-I)/(C-I)+M&&(S=!S)}return S},o=(y,D,w)=>D>=y.x0&&D<=y.x1&&w>=y.z0&&w<=y.z1&&d(y.r,D,w)&&!(y.h&&d(y.h,D,w)),_=(y,D,w)=>y.pl?Math.min(y.y1,y.pl[0]*D+y.pl[1]*w+y.pl[2]):y.y1,v=[0,0,0],u=(y,D,w,S)=>{let T=S;for(let x=0,g=y.length/2;x<g;x++){let M=(x+1)%g,I=y[x*2],A=y[x*2+1],C=y[M*2]-I,z=y[M*2+1]-A,F=Math.min(1,Math.max(0,((D-I)*C+(w-A)*z)/(C*C+z*z||1))),k=I+C*F,N=A+z*F,Y=Math.hypot(D-k,w-N);Y<T&&(T=Y,v[1]=k,v[2]=N)}return v[0]=T,T},L=(y,D)=>{let w=y-s,S=D-r;if(w<0||S<0||w>=e-1||S>=n-1)return y>0&&y<48?c:y<-140?a:0;let T=Math.floor(w),x=Math.floor(S),g=w-T,M=S-x,I=x*e+T;return(t[I]*(1-g)+t[I+1]*g)*(1-M)+(t[I+e]*(1-g)+t[I+e+1]*g)*M},P=(y,D)=>y>-1&&y<49?c:L(y,D);return{base:P,wet:(y,D)=>P(y,D)<=a+.6&&y<-100,inside:o,near:p,solids:f,floor(y,D,w){let S=P(y,D);S>w&&(S=Math.min(S,w));for(let T of p(y,D)){if(T.y0>w)continue;let x=_(T,y,D);x>S&&x<=w&&o(T,y,D)&&(S=x)}return S},roof(y,D,w){let S=1/0;for(let T of p(y,D))T.y0>w&&T.y0<S&&o(T,y,D)&&(S=T.y0);return S},push(y,D,w,S){let T=0,x=0,g=!1;for(let I=0;I<5;I++){let A=!1;for(let C of p(y,D)){if(y<C.x0-S.r||y>C.x1+S.r||D<C.z0-S.r||D>C.z1+S.r||w+S.tall<C.y0||w>_(C,y,D)-S.step)continue;let z=o(C,y,D),F=u(C.r,y,D,1e9);if(C.h&&(F=u(C.h,y,D,F)),!z&&F>=S.r)continue;let k=v[1],N=v[2],Y=z?k-y:y-k,B=z?N-D:D-N,rt=Math.hypot(Y,B);rt<1e-6?(Y=1,B=0):(Y/=rt,B/=rt),y=k+Y*(S.r+.001),D=N+B*(S.r+.001),T+=Y,x+=B,g=A=!0}if(!A)break;if(I===4){let C=Math.hypot(T,x)||1;return{x:y,z:D,nx:T/C,nz:x/C,stuck:!0}}}if(!g)return null;let M=Math.hypot(T,x)||1;return{x:y,z:D,nx:T/M,nz:x/M,stuck:!1}}}}var ac=(i,t)=>t<-5||i>48&&t<1.2,qr={x0:-172,x1:126,z0:-410,z1:121},oc=.9;function rh(i,t,e=.55){return{height:(n,s)=>i.floor(n,s,t()+e),wet:(n,s)=>i.wet(n,s)&&t()<-3,roof:()=>-1/0,push(n,s,r,c){let a=Math.min(qr.x1,Math.max(qr.x0,n)),l=Math.min(qr.z1,Math.max(qr.z0,s)),h=i.push(a,l,r,c.tall>1?{...c,tall:oc}:c);return h||(a!==n||l!==s?{x:a,z:l,nx:Math.sign(a-n),nz:Math.sign(l-s),stuck:!1}:null)}}}var ks=.138,qe=4,ys={};for(let[i,t]of[["L",1],["R",-1]])for(let e=0;e<qe;e++)ys[`tail${i}${e}`]=[t*(.034+.0025*e),1-ks*e,-.137];var lc=Object.keys(ys),cc={drag:7,g:9.81,side:.35};function ah(i,t,e){let n=()=>new X,s=new X(0,.98,0),r=new X(0,-1,0),c=n(),a=n(),l=n(),h=n(),f=new jt,m=new jt,p=new jt,d=new Ht,o=["L","R"].map(u=>({n:u,root:new X(...ys[`tail${u}0`]).sub(s),p:Array.from({length:qe+1},n),o:Array.from({length:qe+1},n)})),_=!1,v=0;for(let u of lc)i[u]=new hs,i[u].name=u,i.hips.add(i[u]),i[u].position.set(...ys[u]).sub(s);return{step(u,L,P=null){if(!(L>0))return;v+=L,d.compose(u.position,u.quaternion,c.set(1,1,1)),m.copy(u.quaternion).multiply(t.hips);let y=[];for(let D of["L","R"])for(let[w,S,T]of[["legU_"+D,"legF_"+D,.082],["legF_"+D,"foot_"+D,.068]])y.push([e[w].clone().applyMatrix4(d),e[S].clone().applyMatrix4(d),T]);for(let D of o){if(h.copy(D.root).applyQuaternion(t.hips).add(e.hips).applyMatrix4(d),!_||h.distanceTo(D.p[0])>3)for(let g=0;g<=qe;g++)D.p[g].copy(h).addScaledVector(r,ks*g),D.o[g].copy(D.p[g]);let w=3,S=L/w,T=a.copy(D.p[0]).clone();for(let g=1;g<=w;g++){D.p[0].lerpVectors(T,h,g/w);let M=Math.exp(-cc.drag*S);for(let I=1;I<=qe;I++){let A=D.p[I],C=D.o[I];c.copy(A).sub(C).multiplyScalar(M);let z=c.length()/S;C.copy(A),A.add(c),A.y-=cc.g*S*S;let F=Math.min(z,22)*cc.side*I*S*S;A.x+=Math.sin(v*31+I*1.1+D.root.x*30)*F*6,A.y+=Math.sin(v*23+I*1.7+D.root.x*50)*F*9}for(let I=0;I<5;I++){for(let A=1;A<=qe;A++){c.copy(D.p[A]).sub(D.p[A-1]);let C=c.length()||1e-6,z=(C-ks)/C;A===1?D.p[A].addScaledVector(c,-z):(D.p[A].addScaledVector(c,-z*.5),D.p[A-1].addScaledVector(c,z*.5))}for(let A=2;A<=qe;A++)c.copy(D.p[A-1]).multiplyScalar(2).sub(D.p[A-2]).sub(D.p[A]),D.p[A].addScaledVector(c,.055),D.p[A-1].addScaledVector(c,-.0275);for(let A=1;A<=qe;A++){let C=D.p[A];l.set(0,0,-1).applyQuaternion(m),c.copy(C).sub(h);let z=c.dot(l);z<-.01&&C.addScaledVector(l,-.01-z);for(let[F,k,N]of y){c.copy(k).sub(F);let Y=Math.min(1,Math.max(0,a.copy(C).sub(F).dot(c)/c.lengthSq()));c.multiplyScalar(Y).add(F),a.copy(C).sub(c);let B=a.length();B<N&&B>1e-5&&C.addScaledVector(a,(N-B)/B)}P!==null&&C.y<P+.02&&(C.y=P+.02)}}D.p[0].lerpVectors(T,h,g/w)}p.copy(m).invert();let x=m;for(let g=0;g<qe;g++){c.copy(D.p[g+1]).sub(D.p[g]).normalize(),a.copy(r).applyQuaternion(x),f.setFromUnitVectors(a,c).multiply(x);let M=i[`tail${D.n}${g}`];M.quaternion.copy(p).multiply(f),M.position.copy(D.p[g]).sub(l.copy(e.hips).applyMatrix4(d)).applyQuaternion(p),x=D.q||=new jt,x.copy(f)}}_=!0},get stream(){let u=o[0];return Math.hypot(u.p[qe].x-u.p[0].x,u.p[qe].z-u.p[0].z)/(ks*qe)},get rise(){let u=o[0];return(u.p[qe].y-u.p[0].y)/(ks*qe)},reset(){_=!1}}}var Pe=(i=0,t=0,e=0)=>new X(i,t,e),Ri=(i,t,e)=>Math.min(e,Math.max(t,i)),Ft=(i,t,e)=>i+(t-i)*e,De=(i,t,e)=>(e=Ri((e-i)/(t-i),0,1),e*e*(3-2*e)),gn={hips:[null,[0,.98,0]],spine:["hips",[0,1.09,-.005]],chest:["spine",[0,1.235,-.015]],head:["chest",[0,1.525,-.006]],armU_L:["chest",[.143,1.426,-.018]],armF_L:["armU_L",[.297,1.19,-.033]],hand_L:["armF_L",[.424,.976,-.002]],armU_R:["chest",[-.143,1.426,-.018]],armF_R:["armU_R",[-.297,1.19,-.033]],hand_R:["armF_R",[-.424,.976,-.002]],legU_L:["hips",[.092,.925,0]],legF_L:["legU_L",[.108,.5,.012]],foot_L:["legF_L",[.112,.088,-.02]],legU_R:["hips",[-.092,.925,0]],legF_R:["legU_R",[-.108,.5,.012]],foot_R:["legF_R",[-.112,.088,-.02]]},vn=Object.keys(gn),an=.088,hc=.15,uc=["hx","hy","hz","hp","hw","hr","sp","sw","sr","cp","cw","cr","np","nw"];for(let i of["L","R"])for(let t of["fx","fy","fz","fp","fw","ko","ax","ay","az","ex","ey","ez","wp"])uc.push(t+i);var Sn=Object.fromEntries(uc.map((i,t)=>[i,t])),Hs=uc.length,on=8,fc=20;function Yr(i){let t=De(1.8,4.2,i),e=De(4,on,i),n=De(on,fc,i),s=Ft(Ft(Ft(1.05,.66,t),.5,e),.36,n),r=Math.min(Ft(Ft(.6,.36,t),.26,e),1.2/(Math.max(i,.1)*s)),c=Math.min(1,Math.max(.55,i/1.1));return{run:t,hi:e,far:n,T:s,st:r,rate:c,a:i*s*r*.5/c}}var Ai=[[0,-1,0,0,.95],[.18,-1,-.12,.34,1.55],[.36,-.42,-.1,.52,1.35],[.55,.15,.04,.46,.55],[.74,.62,.14,.34,.12],[.9,1,.06,.13,-.1],[1,1,0,0,0]],H0=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function Xr(i,t){let e=0;for(;e<Ai.length-2&&i>Ai[e+1][0];)e++;let n=s=>Ai[Ri(s,0,Ai.length-1)][t];return H0(n(e-1),n(e),n(e+1),n(e+2),(i-Ai[e][0])/(Ai[e+1][0]-Ai[e][0]))}function $r(){let i=new ve,t={},e={};for(let Z of vn)t[Z]=new hs,t[Z].name=Z,e[Z]=Pe(...gn[Z][1]);for(let Z of vn){let R=gn[Z][0];R?(t[R].add(t[Z]),t[Z].position.copy(e[Z]).sub(e[R])):(i.add(t[Z]),t[Z].position.copy(e[Z]))}let n={},s={};for(let Z of vn)n[Z]=new jt,s[Z]=e[Z].clone();let r=new jt,c=new jt,a=Pe(),l=Pe(),h=Pe(),f=new Ht,m=new Ue,p=(Z,R)=>e[R].clone().sub(e[Z]),d=(Z,R,ct)=>{let J=a.copy(Z).normalize(),q=l.crossVectors(J,R).normalize(),lt=h.crossVectors(q,J);return f.makeBasis(q,J,lt),ct.setFromRotationMatrix(f)},o={},_=Pe(0,0,1),v=Pe(0,0,-1);for(let[Z,R,ct]of[["legU_L","legF_L",_],["legF_L","foot_L",_],["legU_R","legF_R",_],["legF_R","foot_R",_],["armU_L","armF_L",v],["armF_L","hand_L",v],["armU_R","armF_R",v],["armF_R","hand_R",v]])o[Z]=d(p(Z,R),ct,new jt).clone().invert();let u=Z=>{let R=gn[Z][0];return s[Z].copy(e[Z]).sub(e[R]).applyQuaternion(n[R]).add(s[R])},L=(Z,R,ct)=>{d(R,ct,n[Z]).multiply(o[Z])},P=Pe(),y=Pe(),D=Pe(),w=Pe(),S=Pe(),T=Pe();function x(Z,R,ct,J,q){P.copy(u(Z));let lt=e[R].distanceTo(e[Z]),At=e[ct].distanceTo(e[R]);y.copy(J).sub(P);let ft=y.length(),E=(lt+At)*.9975;ft>E&&(y.multiplyScalar(E/ft),ft=E),ft=Math.max(ft,.16),D.copy(y).normalize(),w.copy(q).addScaledVector(D,-q.dot(D)),w.lengthSq()<1e-6&&w.set(0,0,1),w.normalize();let b=Ri((lt*lt+ft*ft-At*At)/(2*lt*ft),-1,1),W=Math.sqrt(1-b*b);S.copy(D).multiplyScalar(lt*b).addScaledVector(w,lt*W),L(Z,S,w),u(R),T.copy(D).multiplyScalar(ft).sub(S),L(R,T,w),u(ct)}let g={ph:0,step:0,hipY:0,t:0,v:0,mode:"stand",off:new Float32Array(Hs),offT:1,offD:.14,lean:[0,0],plant:{L:null,R:null},was:{L:!1,R:!1},jet:[0,0],feet:{L:Pe(),R:Pe()},side:1,look:[0,0],cl:0,tread:!1,first:"L"},M=new Float32Array(Hs),I=new Float32Array(Hs),A=null,C=Z=>{for(let R in Z)M[Sn[R]]=Z[R]},z=Z=>{Z("L",1),Z("R",-1)};function F(Z){let R=Math.sin(g.t*1.7),ct=Math.sin(g.t*.55);C({hx:-.02+.006*ct,hy:.969+.002*R,hz:.004,hp:-.02,hw:.07,hr:-.045+.008*ct,sp:.01,sw:-.02,sr:.035,cp:.02+.012*R,cw:-.05,cr:.03-.006*ct,np:.01,nw:0}),z((J,q)=>{let lt=q>0;C({["fx"+J]:lt?.125:-.098,["fy"+J]:an,["fz"+J]:lt?.05:-.025,["fp"+J]:0,["fw"+J]:lt?.34:-.16,["ko"+J]:lt?.22:.1,["ax"+J]:q*(lt?.095:.08),["ay"+J]:-.512+.003*R,["az"+J]:lt?.035:.02,["ex"+J]:q*.35,["ey"+J]:0,["ez"+J]:-1,["wp"+J]:.1})})}function k(Z,R){let ct=Z.v,{run:J,hi:q,far:lt,T:At,st:ft,a:E,rate:b}=Yr(ct);g.ph=(g.ph+R/At*b)%1;let W=g.ph,O=Math.PI*2,K=Math.sin(W*O+.35),nt=W*2%1,bt=Ft(.905,.795,J)-.035*q-.015*lt-.13*(Z.dip||0),vt=Math.cos((nt-ft)*O)*Ft(.016,.03,J),[_t,Dt]=g.lean,Mt=Ft(.05,.24,J)+.24*q+.26*lt+Dt+.16*(Z.dip||0);C({hx:Math.cos(W*O-ft*Math.PI)*Ft(.028,.012,J),hy:bt-vt,hz:-.02-.06*J,hp:Mt*.62+.06*J,hw:-K*Ft(.1,.2,J),hr:Math.cos(W*O-ft*Math.PI)*-.05-_t*.75,sp:Mt*.3,sw:K*Ft(.08,.15,J),sr:Math.cos(W*O-ft*Math.PI)*.03-_t*.12,cp:Mt*.32+.04*J,cw:K*Ft(.1,.27,J),cr:-_t*.12,np:.04*J,nw:0}),z((Et,it)=>{let xt=(W+(it>0?0:.5))%1,gt,wt,Ct,Nt=it*Ft(.105,.06,J);if(xt<ft){let ce=xt/ft;wt=Ft(E,-E,ce),Ct=ce<.22?-.14*(1-J)*(1-ce/.22):De(.5,1,ce)*Ft(.55,.95,J),gt=0,g.was[Et]||(g.step=it,g.was[Et]=!0)}else{let ce=(xt-ft)/(1-ft);g.was[Et]=!1,wt=Xr(ce,1)*E+Xr(ce,2)*Ft(.35,1,J),gt=Math.max(0,Xr(ce,3))*Ft(.3,1,J)*Ft(1,1.08,q),Ct=Xr(ce,4)*Ft(.55,1,J),ce>.985&&(Ct=Ft(Ct,-.14*(1-J),(ce-.985)/.015))}let $=Math.cos(Math.max(0,Ct)),Tt=Math.sin(Math.max(0,Ct)),pt=an*$+hc*Tt,yt=hc-hc*$+an*Tt,Pt=Z.ground?Z.ground(Nt,wt):0;C({["fx"+Et]:Nt+.02*it*(1-J),["fy"+Et]:gt+pt+Pt*(gt>.1?.5:1),["fz"+Et]:wt+yt-.02-.15*q-.03*J,["fp"+Et]:Ct,["fw"+Et]:it*Ft(.1,.03,J),["ko"+Et]:Ft(.1,.05,J)});let It=-Math.sin(xt*O+.55)*(1+.18*lt),Gt=Math.max(0,It),ue=Math.max(0,-It);C({["ax"+Et]:it*Ft(.1,.075-.13*Gt+.05*ue,J),["ay"+Et]:Ft(-.485+.05*Gt,-.3+.2*Gt+.03*ue,J),["az"+Et]:Ft(.07+.2*It,.1+.25*Gt-.36*ue,J),["ex"+Et]:it*Ft(.4,.2,J),["ey"+Et]:Ft(0,-.3,J)+.22*ue*J,["ez"+Et]:-1,["wp"+Et]:.1})})}function N(Z){let R=g.side;C({hx:0,hy:.515,hz:-.1,hp:.86,hw:.1*R,hr:-g.lean[0]*1.1,sp:.2,sw:0,sr:0,cp:.1,cw:-.12*R,cr:0,np:-.02,nw:0}),z((ct,J)=>{let q=J===R;C({["fx"+ct]:J*.115,["fy"+ct]:q?an:an+.115,["fz"+ct]:q?.16:-.46,["fp"+ct]:q?.05:.95,["fw"+ct]:J*.08,["ko"+ct]:.16,["ax"+ct]:J*.1,["ay"+ct]:q?-.3:-.36,["az"+ct]:q?-.26:.3,["ex"+ct]:J*.5,["ey"+ct]:q?.6:-.2,["ez"+ct]:-.8,["wp"+ct]:.1})})}function Y(Z){let R=Z.x,ct=De(0,.12,R),J=De(.7,1,R),q=De(.04,.3,R)*(1-J),lt=g.side,At=Ft(Ft(.95,1.17,ct),.62,J),ft=Ft(Ft(.66,.77,ct),.8,J),E=-.12,b=.85,W=Math.sin(At-.02)*b,O=Math.cos(At-.02)*b;C({hx:0,hy:ft,hz:E,hp:At,hw:.1*lt*(1-q),hr:-g.lean[0]*.9,sp:0,sw:-.05*lt,sr:0,cp:-.16*(1-J)+.1*J,cw:-.05*lt,cr:0,np:-.06,nw:0}),z((K,nt)=>{let bt=nt===lt,vt=Math.sin(g.t*47+nt)*.005;C({["fx"+K]:nt*Ft(.085,.06,q),["fy"+K]:bt?Ft(Ft(.36,.44,q),.16,J):ft-.05-O+.1*J,["fz"+K]:bt?Ft(Ft(.24,-.34,q),.42,J):E-W,["fp"+K]:bt?Ft(Ft(.55,1.35,q),-.1,J):At+.55,["fw"+K]:0,["ko"+K]:bt?.1:.03,["ax"+K]:nt*Ft(.115,.2,J)+vt,["ay"+K]:Ft(-.485,-.36,J),["az"+K]:Ft(-.175,bt?-.2:.2,J)+vt,["ex"+K]:nt*.35,["ey"+K]:.1,["ez"+K]:-1,["wp"+K]:-.12})})}function B(Z){let R=Z.k,ct=g.side,J=De(.55,.95,R);C({hx:-.05*ct,hy:Ft(.875,.545,R),hz:-.17*R,hp:Ft(.15,.1,R),hw:-.75*ct*R,hr:.1*ct*R,sp:.22*R,sw:.25*ct*R,sr:0,cp:.3*R,cw:.28*ct*R,cr:-.06*ct*R,np:.02,nw:0}),z((q,lt)=>{C(lt===ct?{["fx"+q]:lt*Ft(.095,.16,R),["fz"+q]:.46*R+.13,["fp"+q]:-.2*R,["fw"+q]:-.95*ct*R+.25*ct,["ko"+q]:Ft(.08,.3,R),["fy"+q]:an+.012,["ax"+q]:lt*Ft(.13,.24,R),["ay"+q]:Ft(-.36,-.16,J),["az"+q]:Ft(.1,.33,J),["ex"+q]:lt*Ft(.4,1,R),["ey"+q]:-.5,["ez"+q]:-.3,["wp"+q]:.2}:{["fx"+q]:lt*Ft(.095,.17,R),["fz"+q]:-.4*R-.07,["fp"+q]:.42*R,["fy"+q]:an+.045*R,["fw"+q]:-.7*ct*R,["ko"+q]:Ft(.1,.5,R),["ax"+q]:lt*Ft(.13,.3,R),["ay"+q]:-.36,["az"+q]:-.12,["ex"+q]:lt*.7,["ey"+q]:.4,["ez"+q]:-.8,["wp"+q]:-.2})})}function rt(Z){let R=Z.k,ct=g.side;C({hx:0,hy:Ft(.88,.6,R),hz:-.13*R,hp:.14+.66*R,hw:0,hr:0,sp:.04+.14*R,sw:0,sr:0,cp:.06+.12*R,cw:0,cr:0,np:0,nw:0}),z((J,q)=>C({["fx"+J]:q*.135,["fy"+J]:an+.02*R,["fz"+J]:q===ct?.09:-.07,["fp"+J]:.13*R,["fw"+J]:q*.12,["ko"+J]:.22,["ax"+J]:q*.15,["ay"+J]:-.46+.1*R,["az"+J]:.02-.38*R,["ex"+J]:q*.45,["ey"+J]:.35*R,["ez"+J]:-1,["wp"+J]:0}))}function ot(Z){let R=Z.e||0,ct=De(.4,.09,Z.tg),J=g.side,q=Ri((Z.vy||0)/9,-1,1),lt=Math.sin(g.t*3.1)*(1-ct)*(1-R),At=(1-De(1,5.5,Math.abs(Z.vy||0)))*De(.25,.7,Z.big||0),ft=Math.max(De(1.5,5,Z.v),.9*At),E=W=>Ft(Ft(Ft(W[1],W[3]??W[1],At),W[0],R),W[2],ct),b=(W,O)=>Ft(E(W),E(O),ft);C({hx:0,hy:b([.99,.95,.955],[.985,.95,.93]),hz:0,hp:b([.02,.17,.2,.3],[.13,.2,.15,.36]),hw:-.17*J*ft*(1-.4*ct),hr:-g.lean[0]*.5,sp:b([0,.09,.12],[.04,.1,.07]),sw:.08*J*ft,sr:0,cp:b([-.08,.07,.12,.13],[.02,.09,.1,.16]),cw:.26*J*ft*(1-.35*ct),cr:0,np:b([-.05,.02,.14],[0,.02,.08]),nw:0}),z((W,O)=>{let K=O===J;C({["fx"+W]:O*b([.105,.115,.135],[.075,.08,.075]),["fw"+W]:O*.06,["ko"+W]:b([.1,.2,.24],[.06,.08,.08]),["fy"+W]:an+(K?b([0,.24,.05,.4],[.5,.36-.05*q,.04,.42]):b([0,.17,.035,.32],[.09,.35-.05*q,.3,.4])),["fz"+W]:K?b([-.04,.1,.13,.17],[.25,.34+.05*lt,.35,.16]):b([-.08,-.08,-.05,-.04],[-.5,-.42-.05*q-.04*lt,-.33,-.24]),["fp"+W]:K?b([1,.55,.02],[.35,.15,-.1,.4]):b([1,.7,.12],[1.25,1.4,1.25,1.2]),["ax"+W]:O*(K?b([.13,.21,.24],[.14,.2,.18,.26]):b([.13,.21,.24],[.02,.09,.1,.2])),["ay"+W]:(K?b([-.02,-.31,-.38],[-.3,-.27,-.32,-.36]):b([-.04,-.29,-.36],[-.13,-.19,-.28,-.33]))+.015*lt,["az"+W]:(K?b([.38,.17,.06],[-.27,-.2,-.12,-.24]):b([.38,.21,.13],[.29,.29,.24,.02]))+.04*lt*(K?1:-1),["ex"+W]:O*b([.6,.7,.8],[.3,.4,.45]),["ey"+W]:K?b([-1,-.3,0],[.15,.05,0]):b([-1,-.3,0],[-.5,-.4,-.2]),["ez"+W]:-.9,["wp"+W]:0})})}function ut(Z){let R=Ri(Z.v/on,0,1),ct=g.side,J=Math.sin(g.t*2.6);C({hx:0,hy:.95+.012*J,hz:0,hp:.1+.26*R,hw:.06*ct,hr:-g.lean[0]*.7,sp:.04,sw:0,sr:0,cp:.03,cw:-.06*ct,cr:0,np:0,nw:0}),z((q,lt)=>{let At=lt===ct;C({["fx"+q]:lt*.1,["fy"+q]:an+(At?.14:.2)+.012*J*lt,["fz"+q]:(At?.06:-.2)-.16*R,["fp"+q]:At?.45:.85,["fw"+q]:lt*.08,["ko"+q]:.14,["ax"+q]:lt*.25,["ay"+q]:-.4,["az"+q]:-.03-.1*R+.015*J,["ex"+q]:lt*.6,["ey"+q]:0,["ez"+q]:-1,["wp"+q]:-.1})})}function G(Z){let R=Z.k,ct=g.side,J=De(.45,.8,R);C({hx:0,hy:Ft(.86,.43,R),hz:-.13*R,hp:.25+.42*R,hw:.12*ct*J,hr:.05*ct*J,sp:.12+.22*R,sw:0,sr:0,cp:.1+.28*R,cw:.22*ct*J,cr:-.06*ct*J,np:.1*R,nw:0}),z((q,lt)=>{let At=lt===ct;C({["fx"+q]:lt*Ft(.14,.19,R),["fy"+q]:an+(At?0:.085*J),["fz"+q]:At?.18:-.2-.14*J,["fp"+q]:At?0:.75*J,["fw"+q]:lt*.22,["ko"+q]:.35});let ft=J*(At?0:1);C({["ax"+q]:lt*Ft(Ft(.2,.3,J),.03,ft),["ay"+q]:Ft(-.36,-.5,ft),["az"+q]:Ft(At?.14-.28*J:.18,.1,ft),["ex"+q]:lt,["ey"+q]:.2,["ez"+q]:-.6,["wp"+q]:ft*.9})})}function j(){C({hx:0,hy:.98,hz:0,hp:-.22,hw:0,hr:0,sp:.06,sw:0,sr:0,cp:.1,cw:0,cr:0,np:0,nw:0}),z((Z,R)=>C({["fx"+Z]:R*.13,["fy"+Z]:.53,["fz"+Z]:.6,["fp"+Z]:0,["fw"+Z]:R*.1,["ko"+Z]:.12,["ax"+Z]:R*.165,["ay"+Z]:-.3,["az"+Z]:.33,["ex"+Z]:R*.6,["ey"+Z]:-.9,["ez"+Z]:-.3,["wp"+Z]:.1}))}function H(Z){let R=g.side;C({hx:0,hy:.92,hz:0,hp:.35,hw:0,hr:.22*R,sp:.15,sw:0,sr:.05*R,cp:.12,cw:0,cr:0,np:.2,nw:0}),z((ct,J)=>{let q=J===R;C({["fx"+ct]:J*.1,["fy"+ct]:an+(q?.46:.34),["fz"+ct]:q?.16:-.1,["fp"+ct]:q?.3:.7,["fw"+ct]:0,["ko"+ct]:.2,["ax"+ct]:J*.22,["ay"+ct]:q?-.2:-.46,["az"+ct]:q?.18:.02,["ex"+ct]:J,["ey"+ct]:0,["ez"+ct]:-.7,["wp"+ct]:0})})}let V={stand:F,gait:k,coil:N,dash:Y,skid:B,crouch:rt,air:ot,glide:ut,land:G,sit:j,vault:H},Q=Pe(),at=Pe(),ht=Pe(),St=new Ue;function tt(Z,R){g.t+=R,g.step=0,g.v=Z.v||0;let ct=E=>1-Math.exp(-R*E),J=Z.lean||[0,0];g.lean[0]+=(J[0]-g.lean[0])*ct(11),g.lean[1]+=(J[1]-g.lean[1])*ct(11);let q=Z.look||[0,0];g.look[0]+=(q[0]-g.look[0])*ct(9),g.look[1]+=(q[1]-g.look[1])*ct(9),Z.mode!=="gait"&&(g.was.L=g.was.R=!0);let lt=Z.mode!==g.mode;if(lt&&(Z.mode==="gait"&&g.mode!=="gait"&&(g.ph=g.mode==="air"?g.side>0?0:.5:g.side>0?.92:.42),g.tread=Z.mode==="stand"&&g.mode!=="air"&&g.mode!=="vault",g.mode=Z.mode),V[Z.mode](Z,R),lt&&A){for(let b=0;b<Hs;b++)g.off[b]=I[b]-M[b];g.offT=0,g.offD=Z.blend||.13;let E=b=>Math.hypot(g.off[Sn["fx"+b]],g.off[Sn["fz"+b]]);g.first=E("L")>E("R")?"L":"R"}A=I,g.offT+=R;let At=1-De(0,1,g.offT/g.offD);for(let E=0;E<Hs;E++)I[E]=M[E]+g.off[E]*At;let ft=E=>I[Sn[E]];if(g.tread&&g.offT<g.offD)for(let E of["L","R"]){let b=g.offT/g.offD,W=E===g.first?1-De(0,.58,b):1-De(.42,1,b);for(let O of["fx","fy","fz","fp","fw"])I[Sn[O+E]]=M[Sn[O+E]]+g.off[Sn[O+E]]*W;I[Sn["fy"+E]]+=Math.min(.08,.35*Math.hypot(g.off[Sn["fx"+E]],g.off[Sn["fz"+E]]))*4*W*(1-W)}g.hipY=ft("hy")-.98,s.hips.set(ft("hx"),ft("hy"),ft("hz")),n.hips.setFromEuler(m.set(ft("hp"),ft("hw"),ft("hr"),"YXZ")),u("spine"),n.spine.copy(n.hips).multiply(c.setFromEuler(m.set(ft("sp"),ft("sw"),ft("sr"),"YXZ"))),u("chest"),n.chest.copy(n.spine).multiply(c.setFromEuler(m.set(ft("cp"),ft("cw"),ft("cr"),"YXZ"))),u("head"),St.setFromQuaternion(n.chest,"YXZ"),n.head.setFromEuler(m.set(Ri(ft("np")-g.look[1]*.6,St.x-1.15,St.x+.6),Ri(ft("nw")+g.look[0],St.y-1.1,St.y+1.1),St.z*.25,"YXZ"));for(let[E,b]of[["L",1],["R",-1]]){let W=ht.set(ft("fx"+E),ft("fy"+E),ft("fz"+E));at.set(b*ft("ko"+E),.1,1).applyAxisAngle(a.set(0,1,0),ft("hw")*.6+ft("fw"+E)*.45),ft("hp")>.5&&(at.y+=(ft("hp")-.5)*.4),x("legU_"+E,"legF_"+E,"foot_"+E,W,at),n["foot_"+E].setFromEuler(m.set(ft("fp"+E),ft("fw"+E),0,"YXZ")),g.feet[E].copy(s["foot_"+E]),u("armU_"+E),Q.set(ft("ax"+E),ft("ay"+E),ft("az"+E)).applyQuaternion(n.chest).add(s["armU_"+E]),at.set(ft("ex"+E),ft("ey"+E),ft("ez"+E)).applyQuaternion(n.chest),x("armU_"+E,"armF_"+E,"hand_"+E,Q,at),n["hand_"+E].copy(n["armF_"+E]).multiply(c.setFromEuler(m.set(ft("wp"+E),0,0)))}for(let E of vn){let b=gn[E][0];b?t[E].quaternion.copy(r.copy(n[b]).invert().multiply(n[E])):(t[E].quaternion.copy(n[E]),t[E].position.copy(s[E]))}}return{root:i,B:t,P0:{...Object.fromEntries(vn.map(Z=>[Z,gn[Z][1]])),...ys},pose:tt,s:g,L:s,W:n,tail:ah(t,n,s),TAILS:lc}}var oh=`uniform mat4 projectionMatrix, viewMatrix;
`,dc=vn.length,ci=Math.PI*2,Gn=32,Vn=(i,t,e)=>new X(i,t,e),Hn=Object.fromEntries(vn.map(i=>[i,Vn(...gn[i][1])])),V0=i=>vn.filter(t=>{let e=t;for(;e;){if(e===i)return!0;e=gn[e][0]}return!1});function G0(){let i=$r(),{W:t,L:e}=i,n=new jt,s=Vn(),r=Vn(),c=Vn(),a=Vn(),l=new Ue,h=(M,I,A=0,C=0)=>{n.setFromEuler(l.set(I,A,C,"YXZ"));let z=e[M].clone();for(let F of V0(M))t[F].premultiply(n),e[F].sub(z).applyQuaternion(n).add(z)},f=(M,I,A)=>{for(let C of vn)e[C].add(s.set(M,I,A))},m=(M,I,A,C)=>{let z="armU_"+M,F="armF_"+M,k="hand_"+M,N=e[z],Y=Hn[F].distanceTo(Hn[z]),B=Hn[k].distanceTo(Hn[F]),rt=Vn(...I);C?rt.sub(N):rt.applyQuaternion(t.chest);let ot=rt.length(),ut=(Y+B)*.995;ot>ut&&(rt.multiplyScalar(ut/ot),ot=ut);let G=rt.clone().normalize(),j=Vn(...A).applyQuaternion(t.chest);j.addScaledVector(G,-j.dot(G)).normalize();let H=Math.max(-1,Math.min(1,(Y*Y+ot*ot-B*B)/(2*Y*ot)));r.copy(G).multiplyScalar(Y*H).addScaledVector(j,Y*Math.sqrt(1-H*H));let V=r.clone(),Q=(at,ht,St)=>{let tt=ht.clone().applyQuaternion(t.chest).normalize();t[at].setFromUnitVectors(tt,c.copy(St).normalize()).multiply(t.chest)};Q(z,Hn[F].clone().sub(Hn[z]),V),e[F].copy(N).add(V),Q(F,Hn[k].clone().sub(Hn[F]),a.copy(rt).sub(V)),e[k].copy(N).add(rt),t[k].copy(t[F])},p=M=>i.pose(M,0),d=()=>{i.s.mode="stand",i.s.offT=9},o=(M,I=()=>{})=>({v:M,run(A){i.s.mode="gait",i.s.offT=9,i.s.ph=A,p({mode:"gait",v:M}),I(A)}}),_=(M=()=>{})=>({run(I){d(),i.s.t=I*ci/.55,p({mode:"stand"}),M(I)}}),v=(M=()=>{})=>({run(I){i.s.mode="sit",i.s.offT=9,p({mode:"sit"}),f(0,-.43,.02),h("spine",.2+.01*Math.sin(I*ci)),M(I)}}),u=(M,I=1,A=0)=>Math.sin(M*ci*I+A),L=M=>m(M,[M==="L"?.075:-.075,-.475,.055],[M==="L"?.9:-.9,0,-.6]),P=(M,I)=>m(M,[M==="L"?.1:-.1,-.5,.06+.035*u(I,1,M==="L"?Math.PI:0)],[M==="L"?.4:-.4,0,-1]),y={walkA:o(1.32),walkB:o(1.18,M=>{P("L",M)}),walkC:o(1.45,()=>{h("spine",.03)}),walkD:o(1.05,M=>{L("L"),L("R"),h("head",.1,.05*u(M,1))}),walkE:o(1.12,()=>{m("R",[.03,-.2,.31],[-.7,-.6,-.2]),h("head",.38)}),walkF:o(1.22,()=>{m("L",[-.02,-.27,.27],[.8,-.5,-.3]),h("head",0,.3)}),idle:_(M=>{h("head",.03,.35*u(M))}),fold:_(M=>{m("R",[.17,-.235,.215+.004*u(M,3)],[-.8,-.8,.1]),m("L",[-.13,-.205,.245],[.8,-.8,.1]),h("head",.05,.2*u(M,1,1))}),talk:_(M=>{m("R",[.02+.05*u(M,3),-.24+.05*u(M,4,1),.3],[-.8,-.6,-.2]),m("L",[.02-.04*u(M,3,1),-.3+.04*u(M,2),.25],[.8,-.6,-.2]),h("head",.04+.05*u(M,5),.1*u(M,2))}),hear:_(M=>{L("R"),h("head",.04+.05*Math.max(0,u(M,4)),-.12+.05*u(M))}),phone:_(()=>{m("R",[.04,-.19,.29],[-.7,-.7,-.2]),L("L"),h("head",.42)}),lean:_(M=>{f(0,-.03,-.2),h("spine",.52),h("head",-.36,.25*u(M)),m("L",[.1,1.13,.4],[1,.1,-.5],!0),m("R",[-.1,1.13,.4],[-1,.1,-.5],!0)}),sitA:v(M=>{h("head",.02,.25*u(M))}),sitB:v(M=>{h("spine",.1),m("R",[.03+.03*u(M,3),-.26+.04*u(M,2),.32],[-.8,-.7,-.1]),h("head",.04+.05*u(M,4))}),sitC:v(()=>{h("spine",.05),m("L",[-.06,-.24,.3],[.8,-.7,-.1]),m("R",[.06,-.24,.3],[-.8,-.7,-.1]),h("head",.4)})},D=Object.keys(y),w=new Float32Array(dc*3*4*Gn*D.length),S=new Ht,T=Vn(),x={};D.forEach((M,I)=>{x[M]={base:I*Gn,cyc:y[M].v?y[M].v*Yr(y[M].v).T/Yr(y[M].v).rate:0,v:y[M].v||0};for(let A=0;A<Gn;A++)y[M].run(A/Gn),vn.forEach((C,z)=>{S.makeRotationFromQuaternion(t[C]),T.copy(Hn[C]).applyQuaternion(t[C]);let F=S.elements,k=((I*Gn+A)*dc*3+z*3)*4;for(let N=0;N<3;N++)w[k+N*4]=F[N],w[k+N*4+1]=F[4+N],w[k+N*4+2]=F[8+N];w[k+3]=e[C].x-T.x,w[k+7]=e[C].y-T.y,w[k+11]=e[C].z-T.z})});let g=new Si(w,dc*3,Gn*D.length,we,dn);return g.minFilter=g.magFilter=ze,g.needsUpdate=!0,{tex:g,at:x,names:D}}var W0=i=>`#define VERT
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
  ${i?"":"vN = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c); vK = int(aN.w * 127. + .5); vR = aP; vA = iA; vB = iB; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,q0=`${Jt}${he}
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
  col += uSunC * ggx(n, v, uSun, max(rough, .3), .04) * sat(nl) * sh * (vK == 1 || vK == 2 ? .3 : 1.) + rim * amb * .12; outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,X0="precision mediump float; in vec3 vP; out vec4 o; void main() { o = vec4(1.); }",Y0=oh+"precision highp float; in vec3 aP; in vec4 iP, iF; out vec2 vU; void main() { vU = aP.xz; float c = cos(iP.w), s = sin(iP.w); vec3 p = aP * vec3(.40, 1., .46) * iF.w; gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + vec3(p.x * c + p.z * s, .035, -p.x * s + p.z * c), 1.); }",$0="precision mediump float; in vec2 vU; layout(location = 0) out vec4 o; void main() { float k = max(0., 1. - length(vU)); o = vec4(vec3(1. - .55 * k * k), 1.); }",Z0=[[.52,.49,.43],[.6,.58,.54],[.36,.33,.27],[.16,.19,.15],[.085,.095,.11],[.045,.045,.05],[.24,.27,.31],[.4,.26,.15],[.3,.095,.05],[.46,.4,.3],[.13,.165,.21],[.55,.47,.36]],K0=[[.045,.05,.065],[.1,.1,.1],[.28,.25,.2],[.16,.15,.13],[.07,.085,.12],[.42,.39,.33]];function ch({data:i,buf:t,uniforms:e,ground:n,rnd:s,crowd:r=1}){let c=G0(),a=i.people,l=i.peoplebin,h=new ve,f={...e,uPose:{value:c.tex}},m=a.meshes.length,p=640,d=(H,V)=>new _e({glslVersion:ye,vertexShader:oh+W0(V),fragmentShader:V?X0:q0,uniforms:f,side:ae,defines:{TAPS:5,...H?{NEAR:1}:{}}}),o=[d(!0),d(!1)],_=[d(!0,!0),d(!1,!0)],v=[],u=H=>{let V={};for(let Q of["iP","iF","iA","iB"])V[Q]=new Me(new Float32Array(p*4),4),V[Q].setUsage(Je),H.setAttribute(Q,V[Q]);return H.instanceCount=0,V};a.meshes.forEach((H,V)=>H.forEach((Q,at)=>{let ht=new be,St=(R,ct,J,q,lt)=>new $t(new R(t,l+ct,J),q,lt);ht.setAttribute("aP",St(Float32Array,Q.p,Q.v*3,3)),ht.setAttribute("aN",St(Int8Array,Q.n,Q.v*4,4,!0)),ht.setAttribute("aJ",St(Uint8Array,Q.j,Q.v*4,4)),ht.setAttribute("aW",St(Uint8Array,Q.w,Q.v*4,4,!0)),ht.setIndex(St(Uint16Array,Q.f,Q.i,1));let tt=at?1:0,Z=new Vt(ht,o[tt]);Z.frustumCulled=!1,Z.userData={mat:o[tt],dep:_[tt]},h.add(Z),(v[V]||=[])[at]={o:Z,g:ht,a:u(ht),n:0,tris:Q.i/3}}));let L=new be,P=[0,0,0],y=[];for(let H=0;H<14;H++)P.push(Math.cos(H/14*ci),0,Math.sin(H/14*ci)),y.push(0,1+(H+1)%14,1+H);L.setAttribute("aP",new qt(P,3)),L.setIndex(y);let D=u(L),w=new Vt(L,new _e({glslVersion:ye,vertexShader:Y0,fragmentShader:$0,transparent:!0,depthWrite:!1,blending:ps,blendEquation:Fn,blendSrc:$o,blendDst:Yo,side:ae}));w.frustumCulled=!1,w.renderOrder=2,w.userData={blob:!0},h.add(w);let S=[],T=H=>H[Math.floor(s()*H.length)],x=H=>{let V=H.kind??Math.floor(s()*m),Q=V===0||V===1||V===4,at=T(Z0),ht=T(K0),St=.85+s()*.3,tt={kind:V,k:(Q?.885:.95)+s()*.075,wide:.95+s()*.12,a:[at[0]*St,at[1]*St,at[2]*St,s()<.72?s()*.45:s()],b:[ht[0],ht[1],ht[2]],ph:s(),pace:.9+s()*.2,x:0,y:0,z:0,yaw:0,...H};return S.push(tt),tt},g=(H,V,Q)=>{let at=[],ht=q=>{for(let lt=0;lt<q.length;lt++){let At=q[Math.max(0,lt-1)],ft=q[Math.min(q.length-1,lt+1)],E=Math.hypot(ft[0]-At[0],ft[2]-At[2])||1,b=-(ft[2]-At[2])/E,W=(ft[0]-At[0])/E;at.push([q[lt][0]+b*V,q[lt][1],q[lt][2]+W*V])}},St=(q,lt)=>{let At=Math.hypot(q[0]-lt[0],q[2]-lt[2])||1,ft=(q[0]-lt[0])/At,E=(q[2]-lt[2])/At;for(let b=0;b<7;b++){let W=b/6*Math.PI,O=Math.cos(W),K=Math.sin(W);at.push([q[0]-E*V*O+ft*V*K,q[1],q[2]+ft*V*O+E*V*K])}};if(Q)ht(H.concat([H[0]]));else{ht(H),St(H[H.length-1],H[H.length-2]);let q=H.slice().reverse();ht(q),St(q[q.length-1],q[q.length-2]),at.push(at[0])}let tt=[0];for(let q=1;q<at.length;q++)tt.push(tt[q-1]+Math.hypot(at[q][0]-at[q-1][0],at[q][2]-at[q-1][2]));let Z=tt[tt.length-1],R=Math.max(8,Math.round(Z/.5)),ct=new Float32Array(R*3),J=0;for(let q=0;q<R;q++){let lt=q/R*Z;for(;J<tt.length-2&&tt[J+1]<lt;)J++;let At=(lt-tt[J])/(tt[J+1]-tt[J]||1);for(let ft=0;ft<3;ft++)ct[q*3+ft]=at[J][ft]+(at[J+1][ft]-at[J][ft])*At}return{o:ct,n:R,L:Z}},M=(H,V,Q)=>{let at=(V%H.L+H.L)%H.L/H.L*H.n,ht=Math.floor(at)%H.n,St=(ht+1)%H.n,tt=at-Math.floor(at);return H.o[ht*3+Q]+(H.o[St*3+Q]-H.o[ht*3+Q])*tt},I=["walkA","walkB","walkC","walkD","walkE","walkF","walkA","walkB"],A=(H,V,Q,at,ht)=>{let St=g(H,V,ht),tt=Math.floor(St.L/at*r);for(let Z=0;Z<tt;Z++){let R=T(I),ct=(Z+.15+s()*.7)/tt*St.L;s()<.05&&(R="walkE"),x({way:St,s:ct,v:Q,move:R})}};i.walks.forEach((H,V)=>{let Q=V<2||H.air&&i.walks.findIndex(at=>at.air)===V;A(H.p,H.w*.16,1.12,Q?13:21),A(H.p,H.w*.29,1.34,Q?17:26)});let C={r:.32,tall:1.7,step:.3},z=(H,V,Q)=>!n.push(H,V,Q+.02,C)&&Math.abs(n.floor(H,V,Q+.4)-Q)<.12,F=[],k=(H,V,Q)=>F.every(at=>Math.hypot(at[0]-H,at[1]-V)>1.3||Math.abs(at[2]-Q)>2)&&z(H,V,Q),N=(H,V,Q,at,ht,St={})=>{F.push([H,V,Q]),x({x:H,y:Q,z:V,yaw:at,move:ht,...St})};i.seats.forEach(([H,V,Q,at],ht)=>{F.push([H,Q,V-.46]),s()<.62&&x({x:H,y:V-.46,z:Q,yaw:at,move:["sitA","sitB","sitC"][ht%3],kind:T([0,1,2,4,5])})});for(let[H,V]of i.roofs){let Q=0,at=0,ht=0;H.forEach((ct,J)=>{let q=H[(J+1)%H.length],lt=ct[0]*q[1]-q[0]*ct[1];ht+=lt,Q+=ct[0]+q[0],at+=ct[1]+q[1]}),Q/=H.length*2,at/=H.length*2;let St=Math.abs(ht)/2;if(St<60||V>40||Math.abs(at)>170||Q>95)continue;let tt=Q>60,Z=V>17&&V<19&&at>0&&!tt?16:0,R=Math.round((St/(tt?150:46)+Z)*r);for(let ct=0;ct<R;ct++)for(let J=0;J<7;J++){let q=Math.floor(s()*H.length),lt=H[q],At=H[(q+H.length-1)%H.length],ft=H[(q+1)%H.length],E=Math.hypot(ft[0]-At[0],ft[1]-At[1])||1,b=(ft[1]-At[1])/E,W=-(ft[0]-At[0])/E;if(ht<0&&(b=-b,W=-W),ct<Z&&(lt[0]<-14||lt[1]<12||lt[1]>62))continue;let O=.45+s()*s()*(ct<Z?1.6:5),K=lt[0]-b*O,nt=lt[1]-W*O;if(!k(K,nt,V))continue;let bt=Math.atan2(b,W);if(s()<.42){let vt=s()*ci,_t=K+Math.sin(vt)*.95,Dt=nt+Math.cos(vt)*.95;if(!k(_t,Dt,V))continue;if(N(K,nt,V,vt,"talk"),N(_t,Dt,V,vt+Math.PI+.2,T(["hear","fold"])),s()<.35){let Mt=K+Math.sin(vt+1.05)*1,Et=nt+Math.cos(vt+1.05)*1;k(Mt,Et,V)&&N(Mt,Et,V,vt+1.05+Math.PI,"hear")}}else N(K,nt,V,bt+(s()-.5)*.9,O<1.2?T(["idle","fold","phone"]):T(["idle","phone","fold"]));break}}if(i.fore){let H=i.fore,V=(Q,at)=>{let ht=!1;for(let St=0,tt=H.length-1;St<H.length;tt=St++)H[St][1]>at!=H[tt][1]>at&&Q<(H[tt][0]-H[St][0])*(at-H[St][1])/(H[tt][1]-H[St][1])+H[St][0]&&(ht=!ht);return ht};for(let[Q,at]of[[[[-57,.1,-112],[-62,.1,-140],[-70,.1,-175],[-73,.1,-205],[-73,.1,-248]],5],[[[-97,.1,-108],[-92,.1,-132],[-84,.1,-165],[-79,.1,-200],[-78,.1,-246]],5],[[[-20,.1,-160],[-44,.1,-178],[-62,.1,-198],[-68,.1,-240]],6],[[[-124,.1,-176],[-104,.1,-184],[-88,.1,-204],[-83,.1,-240]],6],[[[-122,.1,-198],[-90,.1,-172],[-56,.1,-168],[-20,.1,-190]],9]]){let ht=new fs(Q.map(tt=>Vn(...tt))),St=ht.getSpacedPoints(Math.round(ht.getLength()/3)).map(tt=>[tt.x,tt.y,tt.z]);A(St,.8,1.14,at),A(St,2.2,1.3,at*1.2),A(St,3.7,1.02,at*1.5)}for(let Q=0;Q<230*r;Q++){let at=-128+s()*114,ht=-204+s()*70,St=.06;if(!V(at,ht)||!k(at,ht,St))continue;let tt=s()*ci,Z=s()<.3?1:2+Math.floor(s()*3);for(let R=0;R<Z;R++){let ct=tt+R*ci/Math.max(2,Z)*(Z>2,1),J=at+Math.sin(ct)*.62,q=ht+Math.cos(ct)*.62;Z===1?N(at,ht,St,Math.PI+(s()-.5)*1.2,T(["idle","phone","fold"])):z(J,q,St)&&(F.push([J,q,St]),x({x:J,y:St,z:q,yaw:ct+Math.PI+(s()-.5)*.3,move:R===0?"talk":T(["hear","fold","idle","hear"])}))}}}{let H=i.walks.find(V=>V.air);if(H)for(let V=4;V<H.p.length-4;V+=3+Math.floor(s()*4)){let Q=H.p[V],at=H.p[V+1],ht=Math.hypot(at[0]-Q[0],at[2]-Q[2]),St=s()<.65?-1:1,tt=-(at[2]-Q[2])/ht*St,Z=(at[0]-Q[0])/ht*St,R=H.w/2-.5;N(Q[0]+tt*R,Q[2]+Z*R,Q[1],Math.atan2(tt,Z),"lean")}}let Y=new ai,B=new Ht,rt=new rn(new X,1.4),ot=(H,V,Q)=>{if(H.n>=p)return;let at=H.n++*4,ht=H.a;ht.iP.array.set([V.x,V.y,V.z,V.yaw],at),ht.iF.array.set(Q,at),ht.iA.array.set(V.a,at),ht.iB.array.set(V.b,at),ht.iB.array[at+3]=V.kind===0||V.kind===2||V.kind===3?V.wide:-V.wide},ut={a:D,n:0},G=v.flat().map(H=>H.o),j={group:h,all:S,meshes:G,moves:c,near:null,shadow:34,reach:[15,46,110,420],tris:0,drawn:0,update(H,V,Q=H.position){Y.setFromProjectionMatrix(B.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse));for(let tt of v)for(let Z of tt)Z.n=0;ut.n=0,j.tris=0;let at=j.reach,ht=Math.min(2.2,Math.max(1,H.projectionMatrix.elements[5]/1.9));for(let tt of S){let Z=c.at[tt.move],R;if(tt.way){let b=tt.s+tt.v*V;tt.x=M(tt.way,b,0),tt.y=M(tt.way,b,1),tt.z=M(tt.way,b,2);let W=M(tt.way,b+.45,0)-M(tt.way,b-.25,0),O=M(tt.way,b+.45,2)-M(tt.way,b-.25,2);tt.yaw=Math.atan2(W,O),R=(b/(Z.cyc*tt.k)+tt.ph)%1}else R=(V/11.4*tt.pace+tt.ph)%1;if(j.near){let b=tt.x-j.near.x,W=tt.z-j.near.z,O=Math.hypot(b,W),K=Math.abs(tt.y-j.near.y)>1.6||O>1.15,nt=K?0:1.15-O,bt=.16;tt.ox=(tt.ox||0)+(b/(O||1)*nt-(tt.ox||0))*bt,tt.oz=(tt.oz||0)+(W/(O||1)*nt-(tt.oz||0))*bt,!tt.way&&tt.hx===void 0&&(tt.hx=tt.x,tt.hz=tt.z),tt.way?(tt.x+=tt.ox,tt.z+=tt.oz):(tt.x=tt.hx+tt.ox,tt.z=tt.hz+tt.oz)}let ct=Math.hypot(tt.x-Q.x,tt.y-Q.y,tt.z-Q.z);if(ct>at[3]*ht)continue;rt.center.set(tt.x,tt.y+.9,tt.z);let J=Y.intersectsSphere(rt);if(!J&&ct>j.shadow)continue;let q=J?ct<at[0]*ht?0:ct<at[1]*ht?1:ct<at[2]*ht?2:3:2,lt=v[tt.kind][q],At=R*Gn,ft=Math.floor(At)%Gn,E=[Z.base+ft,Z.base+(ft+1)%Gn,At-Math.floor(At),tt.k];ot(lt,tt,E),j.tris+=lt.tris,ct<90&&ot(ut,tt,E)}let St=(tt,Z,R)=>{if(Z.instanceCount=tt.n,R.visible=tt.n>0,tt.n)for(let ct in tt.a){let J=tt.a[ct];J.clearUpdateRanges(),J.addUpdateRange(0,tt.n*4),J.needsUpdate=!0}};for(let tt of v)for(let Z of tt)St(Z,Z.g,Z.o);St(ut,L,w),j.drawn=v.flat().reduce((tt,Z)=>tt+Z.n,0)}};return j}var J0=.07,Wn=i=>new _e({glslVersion:ye,side:ae,defines:{TAPS:2},...i}),Vs={transparent:!0,depthWrite:!1,blending:ps,blendSrc:zr,blendDst:ji},j0=[[-168,66,-156,71,-128,70,-110,73,-84,74,-80,66,-94,60,-92,57,-82,55,-79,51,-77,60,-70,62,-64,59,-56,52,-66,45,-70,42,-76,36,-81,31,-80,25,-83,29,-90,29,-97,27,-97,20,-90,21,-87,16,-83,10,-78,8,-86,12,-95,16,-105,20,-112,28,-118,34,-124,41,-124,48,-132,55,-143,60,-158,57,-165,61],[-80,8,-72,12,-61,10,-50,1,-35,-6,-39,-15,-41,-22,-49,-27,-57,-36,-65,-42,-68,-51,-74,-51,-73,-38,-70,-20,-80,-5],[-54,82,-30,83,-20,74,-32,67,-44,60,-54,68,-60,76],[-17,15,-16,24,-6,35,10,37,20,32,33,31,38,18,43,12,51,11,41,-3,40,-15,35,-24,28,-33,18,-34,12,-18,13,-5,8,4,-8,4],[44,-25,47,-25,50,-16,48,-13,44,-17],[-9,37,-9,43,-1,44,-4,48,4,52,9,54,20,54,24,59,30,60,22,65,18,62,17,57,11,59,5,61,14,68,28,71,44,67,60,69,72,73,100,77,114,74,140,73,170,70,180,67,178,63,163,60,156,51,156,60,140,59,137,53,141,48,130,42,129,35,126,37,121,40,122,31,116,23,108,21,109,12,103,10,103,2,98,9,94,17,87,21,80,14,77,8,72,20,66,25,57,26,50,30,56,25,59,22,52,16,43,13,39,21,34,29,36,36,27,37,28,41,23,37,19,42,13,45,18,40,15,38,9,44,3,42,0,38],[-5,50,1,51,-2,56,-4,58,-5,54],[130,32,136,34,141,36,142,40,140,41,136,36,131,34],[141,42,145,43,142,45],[95,5,104,-3,106,-6,101,-2],[106,-7,114,-8,108,-6],[109,1,113,-3,116,-4,119,5,116,6],[120,-5,122,-4,121,1,125,1,119,0],[131,-1,141,-3,147,-6,150,-10,143,-8,138,-8],[114,-22,122,-18,130,-12,136,-12,140,-17,142,-11,146,-19,153,-27,150,-37,141,-38,136,-34,129,-32,116,-35],[173,-35,178,-38,174,-41],[172,-41,173,-43,167,-46],[120,18,122,18,126,7,122,7],[-24,65,-14,66,-15,64,-22,64],[-84,22,-75,20,-78,22]],Q0=(i,t)=>{if(t<-72+4*Math.sin(i*.05))return!0;for(let e of j0){let n=!1;for(let s=0,r=e.length-2;s<e.length;r=s,s+=2)e[s+1]>t!=e[r+1]>t&&i<(e[r]-e[s])*(t-e[s+1])/(e[r+1]-e[s+1])+e[s]&&(n=!n);if(n)return!0}return!1};function lh({data:i,buf:t,uniforms:e,atlas:n,Q:s,chunk:r,rnd:c}){let a=i.hall,l=new ve,h=new ve,f=a.cx,p={...e,...n,uLM:{value:null},uLMR:{value:1},uDetail:{value:1},uMir:{value:null},uRes:{value:new Kt(1,1)},uMirOn:{value:0},uDay:{value:new X(1,1,1)}},d=0;for(let g of a.chunks){let{g:M,box:I}=r(g),A=new Vt(M,Wn({defines:{TAPS:2,HALL:1},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...p,...I}}));l.add(A),d+=g.i/3}let o=a.window,_=[o.reduce((g,M)=>g+M[0],0)/o.length,o.reduce((g,M)=>g+M[1],0)/o.length],v=new se;{let g=[_[0],_[1],a.wz],M=[];o.forEach((I,A)=>{g.push(I[0],I[1],a.wz),M.push(0,1+A,1+(A+1)%o.length)}),v.setAttribute("position",new qt(g,3)),v.setIndex(M)}let u=new Vt(v,Wn({...Vs,uniforms:{...e,uDay:p.uDay},vertexShader:fe+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} uniform vec3 uDay; in vec3 vP;
void main() { vec3 v = normalize(uEye - vP), n = vec3(.012 * sin(vP.x * .13 + 1.), .010 * sin(vP.y * .17), 1.); n = normalize(n); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); // the hall as it would lie on it: its floor dark, its slit bright
  float t = 88. / max(r.y, .02); vec3 q = vP + r * t; float s = q.x - ${f.toFixed(1)}; float slit = smoothstep(-34., -24., s) * smoothstep(6., -4., s) * step(q.z, ${a.z0.toFixed(1)} + 0.) * step(.02, r.y); vec3 c = mix(uHallF.rgb * .5, uDay * .55, slit); outC = vec4(c * F, F * .8 + .06); }`}));u.renderOrder=70,h.add(u);{let g=a.mouth.filter(F=>F[1]>7.4),M=[],I=[],A=a.z0+.6;g.forEach((F,k)=>{if(M.push(F[0],7.2,A,F[0],F[1]-.3,A),k){let N=k*2;I.push(N-2,N-1,N,N,N-1,N+1)}});let C=new se;C.setAttribute("position",new qt(M,3)),C.setIndex(I);let z=new Vt(C,Wn({...Vs,uniforms:{...e,uDay:p.uDay},vertexShader:fe+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; void main() { vec3 v = normalize(uEye - vP), n = normalize(vec3(.010 * sin(vP.x * .11), .012 * sin(vP.y * .14 + 1.), 1.)); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); vec3 c = uEye.z > vP.z ? mix(vec3(.30, .30, .29) * uFogSky, skyAt(vec3(r.x, abs(r.y), r.z), 1.5), smoothstep(-.05, .08, r.y)) * .8 : uHallF.rgb; float e = smoothstep(.14, .10, abs(vP.y - 7.3)); vec3 lamp = vec3(1., .72, .42) * mix(.9, 1.7, uFog.z); outC = vec4(c * F + lamp * e, max(F * .8 + .04, e)); }`}));z.renderOrder=78,h.add(z)}{let g=new be,M=[[f-9.5,2.2,a.ring[1]+19,.42,4.6,2.5,0],[f+9.5,2.2,a.ring[1]+19,-.42,4.6,2.5,1],[f+20.3,1.62,a.ring[1]+14.6,-1.2,1.3,.78,0],[f+19.4,1.62,a.ring[1]+12,-1.45,1.3,.78,1],[f+20.3,1.62,a.ring[1]+9.4,-1.75,1.3,.78,0]];g.setAttribute("position",new qt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("iA",new Me(new Float32Array(M.flatMap(A=>A.slice(0,4))),4)),g.setAttribute("iB",new Me(new Float32Array(M.flatMap(A=>A.slice(4))),3)),g.instanceCount=M.length;let I=new Vt(g,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position; in vec4 iA; in vec3 iB; out vec2 vU; flat out vec3 vB; void main() { float c = cos(iA.w), s = sin(iA.w); vec3 p = position * vec3(iB.xy, 1.); vU = p.xy; vB = iB; p = vec3(p.x * c, p.y, -p.x * s); gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + p, 1.); }",fragmentShader:`${Jt}${he} in vec2 vU; flat in vec3 vB; float ln(float d, float w) { float px = fwidth(d) + 1e-5; return smoothstep(w + px, w, abs(d)) * sat(w * 2. / px + .25); }
void main() { vec2 h = vB.xy * .5, q = vU / vB.y; vec2 b = abs(vU) - h + .06 * vB.y; float r = length(max(b, 0.)) - .06 * vB.y; if (r > 0.) discard; vec3 ink = vec3(.72, .86, 1.), amber = vec3(1., .66, .30); float w = .0035, edge = ln(r + .012 * vB.y, w * vB.y); vec3 c = ink * edge * .6; float T = uTime;
  if (vB.z < .5) { vec2 o = vec2(-.10, -1.55); float d = length(q - o); c += ink * ln(d - 1.28, w * 1.4) + ink * .35 * ln(d - 1.33, w * .7) + ink * .10 * smoothstep(1.28, 1.10, d); for (int i = 0; i < 3; i++) c += ink * .16 * ln(d - 1.45 - .13 * float(i), w * .5); float rr = d - 1.94; c += ink * .8 * ln(rr, w); // the ground, the air over it, the great ship's height
    float x = q.x + .52, k = sat(x / .95); vec2 p = o + vec2(sin((-.42 + .72 * k) * .75), cos((-.42 + .72 * k) * .75)) * (1.28 + .66 * (1. - pow(1. - k, 2.2))); float path = ln(q.y - p.y, w * 1.6) * step(0., x) * step(x, .95); c += amber * path * (.35 + 1.4 * smoothstep(.10, 0., abs(fract(T * .09) - k))); c += amber * smoothstep(.030, .018, length(q - (o + vec2(sin(.225), cos(.225)) * 1.94))) * (.8 + .3 * sin(T * 2.)); }
  else { for (int i = 0; i < 3; i++) { float x0 = -.45 + .45 * float(i); c += ink * .28 * (ln(q.x - x0 - .13, w * .7) + ln(q.x - x0 + .13, w * .7)) * step(abs(q.y), .36); float y = mod(q.y + (i == 1 ? T : -T) * .035 + h11(float(i) * 3.) , .36) - .18; vec2 e = vec2(q.x - x0, y); float s = length(max(abs(e) - vec2(.055, .010), 0.)) - .016; c += (i == 1 ? amber : ink) * (ln(s, w) + .25 * step(s, 0.)) * step(abs(q.y), .36); c += ink * .3 * ln(q.y - .36, w * .6) * step(abs(q.x - x0), .13); } c += ink * .18 * ln(fract(q.y * 12.) / 12. - .04, w * .5) * step(abs(abs(q.x) - .72), .02); }
  float k = mix(1.15, .75, uFog.z); outC = vec4(c * k + vec3(.02, .03, .04) * uHallF.g * 4., .16 + .5 * max(c.r, c.b)); }`}));I.frustumCulled=!1,I.renderOrder=73,h.add(I)}{let g=[],M=[],I=[];for(let C of a.glass){let z=g.length/3,F=0;C.p.forEach((k,N)=>{if(N&&(F+=Math.hypot(k[0]-C.p[N-1][0],k[2]-C.p[N-1][2])),g.push(k[0],k[1]+.04,k[2],k[0],k[1]+C.h,k[2]),M.push(F,0,F,1),N){let Y=z+N*2;I.push(Y-2,Y-1,Y,Y,Y-1,Y+1)}})}let A=new se;A.setAttribute("position",new qt(g,3)),A.setAttribute("k",new qt(M,2)),A.setIndex(I),h.add(new Vt(A,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position; in vec2 k; out vec3 vP; out vec2 vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP; in vec2 vK; void main() { vec3 a = airAt(vP); float e = smoothstep(.985, 1., vK.y); outC = vec4(a * (.10 + .5 * e), .10 + .3 * e); }`})))}{let g=new zs(2.95,2.95,1,40,1,!0),M=new be;M.setAttribute("position",g.attributes.position),M.setAttribute("normal",g.attributes.normal),M.setIndex(g.index),M.setAttribute("iL",new Me(new Float32Array(a.lifts.flatMap((F,k)=>[...F,k])),4)),M.instanceCount=a.lifts.length;let I=new Vt(M,Wn({...Vs,uniforms:e,vertexShader:fe+"in vec3 position, normal; in vec4 iL; out vec3 vP, vN; void main() { vP = vec3(iL.x + position.x, (position.y + .5) * (iL.z - 4.1) + 4.1, iL.y + position.z); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; void main() { vec3 v = normalize(uEye - vP), n = normalize(vN); float nv = abs(dot(v, n)), F = .04 + .9 * pow(1. - nv, 3.); vec3 a = airAt(vP + n * 1.5); float ring = smoothstep(.10, .05, abs(mod(vP.y, 9.) - 4.5)); outC = vec4(a * (F * 1.1 + ring * .35) , F * .55 + .04 + ring * .6); }`}));I.frustumCulled=!1,I.renderOrder=66,h.add(I);let A=new zs(2.45,2.45,3.1,28,1,!1),C=new be;C.setAttribute("position",A.attributes.position),C.setAttribute("normal",A.attributes.normal),C.setIndex(A.index),C.setAttribute("iL",M.attributes.iL),C.instanceCount=a.lifts.length;let z=new Vt(C,Wn({uniforms:e,vertexShader:fe+"in vec3 position, normal; in vec4 iL; uniform float uTime; out vec3 vP, vN; out vec2 vK; void main() { float T = 46. + iL.w * 7., s = fract(uTime / T + iL.w * .29), k = s < .5 ? smoothstep(.06, .44, s) : 1. - smoothstep(.56, .94, s), y = mix(1.75, iL.z - 14., k); vP = vec3(iL.x, y, iL.y) + position; vN = normal; vK = vec2(position.y / 3.1 + .5, iL.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec2 vK; void main() { vec3 n = normalize(vN); vec3 a = airAt(vP + n); float y = vK.x; vec3 c; if (abs(n.y) > .5) c = a * .25; else { float band = smoothstep(.10, .13, y) * smoothstep(.93, .90, y), g = .35 + .65 * exp(-(1. - y) * 2.6), p = smoothstep(.16, .12, abs(fract(atan(n.x, n.z) * 1.27 + vK.y * .3) - .5)) * step(y, .62); c = mix(a * .3, vec3(1.25, .78, .42) * g * mix(1.3, 1., uFog.z) * (1. - .85 * p), band); } outC = vec4(haze(c, vP), 1.); }`}));z.frustumCulled=!1,l.add(z)}{let M=new Float32Array(36e3),I=0,A=(k,N,Y)=>Q0(Math.atan2(-Y,k)*57.29578,Math.asin(N)*57.29578);for(let k=0;k<9e3*3&&I<8100;k++){let N=1-2*(k+.5)/27e3,Y=k*2.399963,B=Math.sqrt(1-N*N),rt=Math.cos(Y)*B,ot=Math.sin(Y)*B;A(rt,N,ot)&&M.set([rt,N,ot,1],I++*4)}for(let k=0;k<620;k++){let N=k/620*6.28319;M.set([Math.cos(N)*1.22,Math.sin(N)*.3,Math.sin(N)*1.18,.5],I++*4)}for(let k=0;k<160;k++){let N=k/160;M.set([-.62*(1+N*.32)+N*N*.1,.55+.02*N,.56*(1+N*.5),2+N],I++*4)}let C=new se;C.setAttribute("aP",new $t(M,4)),C.setDrawRange(0,I);let z=new us(C,Wn({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...e,uRes:p.uRes,uC:{value:new X(a.ring[0],8.4,a.ring[1])}},vertexShader:fe+"in vec4 aP; uniform vec3 uC, uEye; uniform vec2 uRes; uniform vec4 uFog; uniform float uTime; out vec3 vC; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = aP.xyz; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vec3 q = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vec3 w = uC + q * 5.6; vec4 e = viewMatrix * vec4(w, 1.); gl_Position = projectionMatrix * e; float l = -e.z, front = dot(normalize(q), normalize(uEye - uC)); gl_PointSize = clamp(uRes.y * .066 / l * (aP.w > 1.5 ? 1.5 : 1.), 1.1, 5.); float run = aP.w > 1.5 ? .4 + 1.6 * smoothstep(.12, 0., abs(fract(uTime * .22) - (aP.w - 2.))) : 1.; vC = mix(vec3(.72, .86, 1.), vec3(1., .62, .28), step(1.5, aP.w)) * min(aP.w, 1.) * run * mix(.06, 1., smoothstep(-.05, .30, front)) * mix(2.6, 1.5, uFog.z) * min(1., l * .05 + .4); }",fragmentShader:"precision highp float; in vec3 vC; layout(location = 0) out vec4 o; void main() { float r = length(gl_PointCoord - .5); o = vec4(vC * smoothstep(.5, .25, r) * 1.25, 1.); }"}));z.frustumCulled=!1,z.renderOrder=72,h.add(z);let F=new Vt(new Fr(1,s.name==="low"?40:64,s.name==="low"?24:40),new _e({glslVersion:ye,defines:{TAPS:1},transparent:!0,depthWrite:!1,blending:ps,blendSrc:zr,blendDst:ji,uniforms:{...e,uC:z.material.uniforms.uC},vertexShader:fe+"in vec3 position; uniform vec3 uC; uniform float uTime; out vec3 vL, vP, vN; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = position; vL = p; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vN = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vP = uC + vN * 5.52; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vL, vP, vN; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float nv = sat(dot(n, v)), rim = pow(1. - nv, 3.); vec2 g = vec2(atan(vL.z, vL.x), asin(clamp(vL.y, -1., 1.))) * 57.29578 / 15., d = abs(fract(g + .5) - .5), w = max(fwidth(g), vec2(1e-4)); w.x = min(w.x, .4); float net = max(smoothstep(w.x * 1.3, 0., d.x) * smoothstep(.98, .90, abs(vL.y)), smoothstep(w.y * 1.3, 0., d.y)); outC = vec4(vec3(.012, .035, .060) * .7 + vec3(.30, .62, .95) * (rim * mix(1.6, 1.0, uFog.z) + net * .16 * (.3 + nv)), mix(.72, .9, rim)); }`}));F.frustumCulled=!1,F.renderOrder=71,h.add(F)}let L={value:new oe(1,1,1,0)};{let g=s.light?16:26,M=[],I=[],A=[],[C,z]=a.edges;for(let N=0;N<g;N++){let Y=(N+.5)/g,B=Y*(C.length-1),rt=Math.floor(B),ot=B-rt,ut=Q=>Q[rt].map((at,ht)=>at+(Q[Math.min(Q.length-1,rt+1)][ht]-at)*ot),G=ut(C),j=ut(z),H=M.length/3,V=G[2];M.push(G[0]-3,89,V,G[0]+6,89,V,G[0]+60,10,V-8,G[0]+69,10,V-8),I.push(0,1,Y,1,1,Y,0,0,Y,1,0,Y),A.push(H,H+2,H+1,H+1,H+2,H+3)}let F=new se;F.setAttribute("position",new qt(M,3)),F.setAttribute("k",new qt(I,3)),F.setIndex(A);let k=new Vt(F,Wn({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...e,uB:L},vertexShader:fe+"in vec3 position, k; out vec3 vP, vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${Jt}${he} uniform vec4 uB; in vec3 vP, vK; void main() { float e = smoothstep(0., .22, vK.x) * smoothstep(1., .78, vK.x), h = smoothstep(.0, .25, vK.y) * mix(.45, 1., vK.y), n = .55 + .9 * vn(vP.xy * vec2(.10, .05) + vec2(uTime * .03 + vK.z * 40., vK.z * 9.)); float l = distance(uEye, vP); outC = vec4(uB.rgb * uB.w * e * h * n * smoothstep(1., 14., l), 1.); }`}));k.frustumCulled=!1,k.renderOrder=74,h.add(k)}let P=a.well,y=(g,M,I)=>{let A=P[0]+Math.sin(g)*M,C=P[1]-Math.cos(g)*M,z=60,F=[];for(let k=0;k<=z;k++)F.push(new X(A+.6*Math.sin(k*.4),-64+394*(I?k:z-k)/z,C));return{a:F,L:394*2.7,n:z}},D=Wr(e,[],c,1,[[y(2.45,30,1),5,1.15],[y(3.8,28,1),5,1.35],[y(3.1,4,0),4,.95]]);l.add(D.group);let w=new Ce,S=new Ht().set(1,0,0,0,0,-1,0,2*J0,0,0,1,0,0,0,0,1);w.matrixAutoUpdate=w.matrixWorldAutoUpdate=!1;let T=null,x={low:.34,mid:.42,high:.55}[s.name]||.4;return{group:l,glass:h,own:p,tris:d,ships:D,beam:L,near:g=>g.z<a.z0+46&&Math.abs(g.x-f)<60&&g.y<70&&g.y>0,reflect(g,M,I,A,C,z){if(p.uRes.value.set(A,C),!this.near(I.position))return p.uMirOn.value=0,0;let F=Math.max(2,Math.round(A*x)),k=Math.max(2,Math.round(C*x));(!T||T.width!==F||T.height!==k)&&(T?.dispose(),T=new Oe(F,k,{type:mn,minFilter:nn,magFilter:xe,generateMipmaps:!0})),w.projectionMatrix.copy(I.projectionMatrix),w.projectionMatrixInverse.copy(I.projectionMatrixInverse),w.matrixWorld.copy(I.matrixWorld).premultiply(S),w.matrixWorldInverse.copy(w.matrixWorld).invert();let N=z.map(Y=>Y.visible);return z.forEach(Y=>{Y.visible=!1}),p.uMirOn.value=-1,p.uMir.value=null,e.uEye.value.setFromMatrixPosition(w.matrixWorld),g.setRenderTarget(T),g.autoClear=!1,g.clear(),g.render(M,w),z.forEach((Y,B)=>{Y.visible=N[B]}),p.uMir.value=T.texture,p.uMirOn.value=1,e.uEye.value.copy(I.position),1},memory:()=>T?T.width*T.height*(8*1.333+4):0}}var pc=i=>new _e({glslVersion:ye,side:ae,defines:{TAPS:2},...i}),wn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));async function hh({data:i,uniforms:t,atlas:e,chunk:n,load:s}){let r=i.wing,c=new ve,a={...t,...e,uLM:{value:null},uLMR:{value:1},uDetail:{value:.6}},l=0;for(let B of r.chunks){let{g:rt,box:ot}=n(B);c.add(new Vt(rt,pc({defines:{TAPS:2,WING:1},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...a,...ot}}))),l+=B.i/3}let[h,f]=await Promise.all([s.json("craft.dat"),s.bytes("craft.bin")]),m=r.pads,p=B=>new X(...B),d=new X(r.out[0],0,r.out[1]),o=p(r.tip),_=new X(0,1,0),v={jet:2.3,sakpung:2.7},u=(B,rt)=>p(m[B].slice(0,3)).add(new X(0,v[rt],0)),L=B=>d.clone().multiplyScalar(1).addScaledVector(o.clone().sub(p(m[B].slice(0,3))).setY(0).normalize(),.5).normalize(),P=[{k:"jet",does:"go",at:1,t0:.3,T:34},{k:"sakpung",does:"come",at:3,t0:.42,T:41},{k:"jet",does:"stay",at:0,yaw:.5},{k:"sakpung",does:"stay",at:2,yaw:-.35},{k:"jet",does:"in",at:1,yaw:0},{k:"jet",does:"in",at:2,yaw:.1}],y={};for(let B of["jet","sakpung"]){let rt=h[B],ot=P.filter(H=>H.k===B),ut=new be;ut.setAttribute("aP",new $t(new Float32Array(f,rt.p,rt.v*3),3)),ut.setAttribute("aN",new $t(new Int8Array(f,rt.n,rt.v*4),4,!0)),ut.setAttribute("aC",new $t(new Uint8Array(f,rt.c,rt.v*4),4,!0)),ut.setIndex(new $t(new Uint32Array(f,rt.f,rt.i),1));let G=[0,1,2,3].map(()=>new Me(new Float32Array(ot.length*4),4));G.forEach((H,V)=>{H.setUsage(Je),ut.setAttribute("m"+V,H)}),ut.instanceCount=ot.length,l+=rt.i/3*ot.length;let j=new Vt(ut,pc({uniforms:t,vertexShader:fe+"in vec3 aP; in vec4 aN, aC, m0, m1, m2, m3; out vec3 vP, vN; out vec4 vC; out float vJ; void main() { mat4 M = mat4(m0.xyz, 0., m1.xyz, 0., m2.xyz, 0., m3.xyz, 1.); vP = (M * vec4(aP, 1.)).xyz; vN = mat3(M) * aN.xyz; vC = aC; vC.rgb *= mix(.22, 1., smoothstep(-1.75, -1.3, aP.y));  vJ = m0.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${Jt}${he} in vec3 vP, vN; in vec4 vC; in float vJ; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); vec3 c = vC.rgb * vC.rgb; float under = smoothstep(135., 90., vP.y) * vJ; vec3 amb = mix(uFogSky * .45 + vec3(.16, .10, .05) * uFog.z, uFogSky * 1.5, n.y * .5 + .5) * mix(1., .75, under); vec3 l = amb + uSunC / PI * sat(dot(n, uSun)) * (1. - .8 * under); vec3 r = reflect(-v, n); float F = .05 + .6 * pow(1. - sat(dot(v, n)), 5.); vec3 col = c * l + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * F * .55; col = mix(col, c * 7., vC.a); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));j.frustumCulled=!1,c.add(j),y[B]={m:j,M:G,list:ot}}let D=P.length,w=new Float32Array(D*4),S=new be;S.setAttribute("position",new qt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),S.setIndex([0,1,2,0,2,3]);let T=new Me(w,4);T.setUsage(Je),S.setAttribute("iA",T),S.instanceCount=D;let x=new Vt(S,pc({transparent:!0,depthWrite:!1,blending:sn,uniforms:{...t,uAsp:{value:new Kt(1,1)}},vertexShader:fe+"in vec3 position; in vec4 iA; uniform vec2 uAsp; out vec2 vU; out float vK; void main() { vU = position.xy; vK = iA.w; vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz, 1.); gl_Position = c + vec4(position.xy * 7. * uAsp, -.4, 0.); }",fragmentShader:`${Jt}${he} in vec2 vU; in float vK; void main() { if (vK < .01) discard; float d = dot(vU, vU), f = .9 + .1 * sin(uTime * 61.); outC = vec4((vec3(1., .48, .16) * exp(-d * 6.) * 1.3 + vec3(1., .80, .55) * exp(-d * 34.) * 5.) * vK * f * smoothstep(1., .6, d), 1.); }`}));x.frustumCulled=!1,x.renderOrder=61,c.add(x);let g=new X,M=new X,I=new jt,A=new jt,C=new Ht,z=new X(1,1,1),F=new X,k=new X;function N(B,rt,ot){let ut=L(B.at),G=u(B.at,B.k),j=15*wn(.5,6,rt),H=Math.max(0,rt-5),V=2.2*H*H*(H<9?1:0)+(H>=9?2.2*81+39.6*(H-9):0),Q=.16*Math.max(0,H-3)**2.2;return ot.copy(G).addScaledVector(ut,V),ot.y+=j+Q,ut}let Y={jet:0,sakpung:0};return{group:c,own:a,tris:l,craft:P,step(B,rt){Y.jet=Y.sakpung=0,P.forEach((ut,G)=>{let j=0,H=1,V=0,Q=L(ut.at);if(ut.does==="stay"||ut.does==="in"){if(ut.does==="in"){let Z=r.mouths[ut.at];g.set(Z[0],Z[1]+v[ut.k],Z[2]).addScaledVector(d,-20)}else g.copy(u(ut.at,ut.k));M.copy(d).applyAxisAngle(_,ut.yaw)}else{let Z=(B/ut.T+ut.t0)%1*ut.T,R=ut.does==="go"?Z:ut.T-Z;N(ut,R,F),N(ut,R+.2,k),M.copy(k).sub(F);let ct=M.length()/.2;if(g.copy(F),M.y*=.6,(ct<4||M.lengthSq()<1e-6)&&M.lerp(Q,1-Math.min(1,ct/4)),ut.does==="come"){M.y*=-.4,M.x*=-1,M.z*=-1;let J=wn(26,9,R);M.normalize().applyAxisAngle(_,Math.PI*J*0),V=.35*wn(20,14,R)*wn(8,12,R)}M.normalize(),M.y+=ut.does==="go"?-.05*wn(5,8,R)*wn(14,9,R):.1*wn(16,8,R),M.normalize(),j=wn(0,1.2,R)*(1.2-.5*wn(8,16,R)),H=1-wn(90,160,F.distanceTo(u(ut.at,ut.k)))}C.lookAt(M,F.set(0,0,0),_),I.setFromRotationMatrix(C),I.multiply(A.setFromAxisAngle(F.set(0,0,1),V)),C.compose(g,I,z);let at=C.elements,ht=y[ut.k],St=ut.does==="in"&&g.distanceTo(rt.position)>260,tt=St?-1:Y[ut.k]++;if(tt>=0)for(let Z=0;Z<4;Z++)ht.M[Z].array.set([at[Z*4],at[Z*4+1],at[Z*4+2],Z===0?H:1],tt*4);F.copy(g).addScaledVector(M,-3),w.set([F.x,F.y-1.4,F.z,j],G*4)});for(let ut in y)y[ut].m.geometry.instanceCount=Y[ut];for(let ut in y)y[ut].M.forEach(G=>{G.needsUpdate=!0});T.needsUpdate=!0;let ot=rt.projectionMatrix.elements;x.material.uniforms.uAsp.value.set(ot[0],ot[5])}}}var tg={high:{samples:4,shadow:[4096,2048],tex:1024,taps:8,grass:230,reach:1.25,thin:1,light:!1,dpr:1.5,crowd:1,near:2048},mid:{samples:4,shadow:[3072,2048],tex:512,taps:5,grass:150,reach:.9,thin:.8,light:!0,dpr:1.25,crowd:.75,near:1536},low:{samples:2,shadow:[2048,1024],tex:512,taps:3,grass:90,reach:.62,thin:.55,light:!0,dpr:1,crowd:.5,near:1024}},eg=i=>{let t=(-i-180)/820;return t=Math.min(1,Math.max(0,t)),480*t*t*(3-2*t)},Zr=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};async function uh({renderer:i,load:t,quality:e="high",hour:n="day",onStep:s=()=>{}}){let r={...tg[e],name:e},c=new ls,a=(it=[0,0,0])=>new X(...it);s("shapes");let[l,h]=await Promise.all([t.json("district.dat"),t.bytes("district.bin")]);s("surfaces");let f=Math.min(8,i.capabilities.getMaxAnisotropy()),m=(it,xt)=>{let{width:gt,height:wt,data:Ct}=it;for(;gt>xt;){let Nt=gt>>1,$=wt>>1,Tt=new Uint8Array(Nt*$*4);for(let pt=0;pt<$;pt++)for(let yt=0;yt<Nt;yt++)for(let Pt=0;Pt<4;Pt++){let It=(pt*2*gt+yt*2)*4+Pt;Tt[(pt*Nt+yt)*4+Pt]=Ct[It]+Ct[It+4]+Ct[It+gt*4]+Ct[It+gt*4+4]>>2}gt=Nt,wt=$,Ct=Tt}return{width:gt,height:wt,data:Ct}},p=it=>(it.needsUpdate=!0,i.initTexture(it),it.image.data=null,it),d=async it=>{let xt=r.tex,gt=new Uint8Array(xt*xt*4*10);await Promise.all([...Array(10).keys()].map(async Ct=>{gt.set(m(await t.pixels(`${it}_${Ct}.webp`),xt).data,Ct*xt*xt*4)}));let wt=new ss(gt,xt,xt,10);return wt.format=we,wt.wrapS=wt.wrapT=es,wt.minFilter=nn,wt.magFilter=xe,wt.generateMipmaps=!0,wt.anisotropy=f,p(wt)},o=(it,xt={})=>{let gt=new Si(it.data,it.width,it.height,we);return gt.minFilter=xt.mip?nn:xe,gt.magFilter=xe,gt.generateMipmaps=!!xt.mip,xt.wrap&&(gt.wrapS=es),gt.anisotropy=xt.aniso||1,p(gt)},[_,v,u,L,P,y]=await Promise.all([d("a"),d("n"),t.pixels("leaves.webp"),t.pixels("leaves_n.webp"),t.pixels("leaves_a.webp"),t.pixels("lawn.png")]);{let it=u.data,xt=L.data,gt=P.data;for(let wt=0;wt<it.length;wt+=4)it[wt+3]=gt[wt],xt[wt+3]=gt[wt+1]}let D=e==="low"?1024:2048,w=o(m(u,D),{mip:!0,aniso:4}),S=o(m(L,D),{mip:!0}),T=o(y),x=l.ground,g=new Float32Array(h,x.o,x.w*x.h),M=new Uint16Array(g.length);for(let it=0;it<g.length;it++)M[it]=Ol.toHalfFloat(g[it]);let I=new Si(M,x.w,x.h,Os,mn);I.minFilter=I.magFilter=xe,I.needsUpdate=!0;let A={},C=it=>z(l.probes[it],l.grid),z=(it,xt)=>{let gt=new Ds(new Uint8Array(h,it.o,xt.nx*xt.ny*xt.nz*4),xt.nx,xt.ny,xt.nz);return gt.format=we,gt.minFilter=gt.magFilter=xe,gt.needsUpdate=!0,gt},F=async it=>A[it]||=await(async()=>{let[xt,gt]=await Promise.all([t.pixels(`lm_${it}.webp`),t.pixels(`sky_${it}.webp`)]);return{lm:o(xt,{aniso:2}),wing:l.wing?o(m(await t.pixels(`wing_${it}.webp`),e==="high"?2048:1024),{aniso:4}):null,hall:l.hall?o(m(await t.pixels(`hall_${it}.webp`),e==="low"?1024:2048),{aniso:2}):null,airH:l.hall?z(l.hall.probes[it],l.hall.grid):null,sky:o(gt,{mip:!0,wrap:!0}),air:C(it)}})(),k=it=>{let xt=new cs(it,it,kn);return xt.compareFunction=Hr,xt.minFilter=xt.magFilter=xe,new Oe(it,it,{depthTexture:xt,depthBuffer:!0,format:Os})},N=[k(r.shadow[0]),k(r.shadow[1]),k(r.near)];for(let it of N)i.setRenderTarget(it),i.clear();i.setRenderTarget(null);let Y={uSun:{value:a()},uSunC:{value:a()},uEye:{value:a()},uFogSky:{value:a()},uFogSun:{value:a()},uFog:{value:new oe},uTime:{value:0},uSoft:{value:1},uSh0:{value:N[0].depthTexture},uSh1:{value:N[1].depthTexture},uSh2:{value:N[2].depthTexture},uShM0:{value:new Ht},uShM1:{value:new Ht},uShM2:{value:new Ht},uShOn:{value:a([1,1,0])},uSky:{value:null},uAir:{value:null},uAirR:{value:new oe(1,l.grid.x0,l.grid.y0,l.grid.z0)},uHallF:{value:new oe},uAirH:{value:null},uAirHR:{value:0}},B={uA:{value:_},uB:{value:v}},rt={...Y,...B,uLM:{value:null},uLMR:{value:1},uDetail:{value:1}};s("building");let ot=new ve,ut=0,G=it=>{let xt=new se,gt=(wt,Ct,Nt,$,Tt)=>xt.setAttribute(wt,new $t(new Ct(h,Nt,it.n*$),$,Tt));return gt("aP",Uint16Array,it.p,4),gt("aN",Int8Array,it.N,4,!0),gt("aU",Float32Array,it.u,2),gt("aL",Uint16Array,it.l,2,!0),gt("aT",Float32Array,it.t,3),xt.setIndex(new $t(new Uint16Array(h,it.f,it.i),1)),xt.boundingSphere=new rn(a([it.lo[0]+it.s[0]/2,it.lo[1]+it.s[1]/2,it.lo[2]+it.s[2]/2]),Math.hypot(...it.s)/2),{g:xt,box:{uLo:{value:a(it.lo)},uSz:{value:a(it.s)}}}};for(let it of l.chunks){let{g:xt,box:gt}=G(it),wt=new _e({glslVersion:ye,defines:{TAPS:r.taps},vertexShader:fe+vs,fragmentShader:xs,uniforms:{...rt,...gt},side:ae}),Ct=new _e({glslVersion:ye,vertexShader:fe+$l,fragmentShader:Zl,uniforms:gt,side:ae}),Nt=new Vt(xt,wt);Nt.userData={mat:wt,dep:Ct},ot.add(Nt),ut+=it.i/3}c.add(ot);let j=l.hall?lh({data:l,buf:h,uniforms:Y,atlas:B,Q:r,chunk:G,rnd:Zr(77)}):null;j&&c.add(j.group,j.glass);let H=l.wing?await hh({data:l,uniforms:Y,atlas:B,chunk:G,load:t}):null;H&&c.add(H.group);let V=Kl({data:l,buf:h,uniforms:Y,leaf:w,leafN:S,atlas:B,reach:r.reach});V.thin=r.thin,c.add(V.group);let Q=Jl({data:l,buf:h,uniforms:Y,leaf:w,leafN:S,lawn:T,high:I,count:r.grass,span:r.grass*.12});c.add(Q);let at=Zr(5),ht=l.lanes.concat(ng()),St=eh(Y,eg,at),tt=nh(Y,ht,at,e==="low"?.5:1),Z=Ql(Y),R=jl(Y),ct=Wr(Y,l.ports,Zr(9),e==="low"?.5:1);c.add(ct.group,St,tt.group,Z.group,th(Z.river,l.pond),R);let J=sh({solids:l.solids,H:g,w:x.w,h:x.h,x0:x.x0,z0:x.z0}),q=ch({data:l,buf:h,uniforms:Y,ground:J,rnd:Zr(41),crowd:r.crowd});c.add(q.group);let lt=ih(i,{samples:r.samples,light:r.light}),At=new Ns,ft=new Ht().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E=[];function b(it,xt,gt,wt,Ct,Nt){return it.left=it.bottom=-gt,it.right=it.top=gt,it.near=0,it.far=Ct*2,it.position.copy(xt).addScaledVector(wt,Ct),it.up.set(0,1,0),it.lookAt(xt),it.updateMatrixWorld(),it.updateProjectionMatrix(),new Ht().multiplyMatrices(ft,it.projectionMatrix).multiply(it.matrixWorldInverse).premultiply(new Ht().makeTranslation(0,0,-Nt))}let W=(it,xt,gt=!0)=>{let wt=c.children.map(Ct=>Ct.visible);c.children.forEach(Ct=>{Ct.visible=it.includes(Ct)}),i.setRenderTarget(xt),i.autoClear=!1,gt&&i.clear(),i.render(c,At),i.setRenderTarget(null),c.children.forEach((Ct,Nt)=>{Ct.visible=wt[Nt]})};function O(){let it=Y.uSun.value,xt=it.y<.3;ot.children.forEach(wt=>{wt.material=wt.userData.dep,wt.frustumCulled=!1}),V.group.children.forEach(wt=>{wt.material=wt.userData.dep});let gt=xt?[a([-48,6,-12]),128]:[a([-52,8,-8]),124];Y.uShM0.value.copy(b(At,gt[0],gt[1],it,520,16e-5)),V.forShade({x0:-230,x1:130,z0:-260,z1:190},0),W([ot,V.group],N[0]),Y.uShM1.value.copy(b(At,a([40,40,-120]),430,it,900,5e-4)),V.forShade({x0:-400,x1:500,z0:-600,z1:500},1),W([ot,V.group],N[1]),ot.children.forEach(wt=>{wt.material=wt.userData.mat,wt.frustumCulled=!0}),V.group.children.forEach(wt=>{wt.material=wt.userData.mat})}let K=null,nt=n,bt=a(),vt=(it,xt)=>{let gt=j&&it.z<-240&&Math.abs(it.x+72)<50,wt=gt?l.hall.grid:l.grid,Ct=(gt?l.hall:l).probes[xt],Nt=Math.min(wt.nx-1,Math.max(0,Math.round((it.x-wt.x0)/3))),$=Math.min(wt.ny-1,Math.max(1,Math.round((it.y-wt.y0)/3))),Tt=Math.min(wt.nz-1,Math.max(0,Math.round((it.z-wt.z0)/3))),pt=Ct.o+(Tt*wt.ny*wt.nx+$*wt.nx+Nt)*4,yt=Pt=>(Pt/255)**2;return(yt(_t[pt])*.3+yt(_t[pt+1])*.6+yt(_t[pt+2])*.1)*Ct.r},_t=new Uint8Array(h),Dt={},Mt=0,Et={scene:c,data:l,U:Y,plants:V,hall:j,wing:H,traffic:tt,post:lt,Q:r,city:St,grass:Q,still:ot,solidTris:ut,extras:E,ground:J,people:q,cargo:ct,sunMaps:O,atlas:B,get hour(){return nt},get L(){return K},heights:g,async setHour(it){Mt=0;let xt=Xl[it],gt=await F(it);if(nt=it,K=xt,Y.uSun.value.set(...xt.sun).normalize(),Y.uSunC.value.set(...xt.sunC).multiplyScalar(xt.sunE),Y.uFogSky.value.set(...xt.fog.sky),Y.uFogSun.value.set(...xt.fog.sun),Y.uFog.value.set(xt.fog.a,1/xt.fog.h,xt.night,xt.lampE),Y.uSky.value=gt.sky,Y.uAir.value=gt.air,Y.uAirR.value.x=l.probes[it].r*xt.amb,H&&(H.own.uLM.value=gt.wing,H.own.uLMR.value=l.wing.lm[it]*xt.amb*(it==="day"?1.3:1)),j){let wt=xt.hall;Y.uAirH.value=gt.airH,Y.uAirHR.value=l.hall.probes[it].r*wt.amb*wt.leaf,Y.uHallF.value.set(...wt.air),j.own.uLM.value=gt.hall,j.own.uLMR.value=l.hall.lm[it]*wt.amb,j.own.uDay.value.set(...wt.day),j.beam.value.set(...wt.beam)}rt.uLM.value=gt.lm,rt.uLMR.value=l.lm[it]*xt.amb,O()},nearShade(it,xt=E,gt=40){if(xt=xt.concat(q.meshes).filter(Nt=>Nt.visible),!xt.length){Y.uShOn.value.z=0;return}let wt=xt.map(Nt=>Nt.material);xt.forEach(Nt=>{Nt.material=Nt.userData.dep}),Y.uShM2.value.copy(b(At,it,gt,Y.uSun.value,90,3e-4));let Ct=c.children.filter(Nt=>xt.some($=>{let Tt=$;for(;Tt.parent&&Tt.parent!==c;)Tt=Tt.parent;return Tt===Nt}));W(Ct,N[2]),xt.forEach((Nt,$)=>{Nt.material=wt[$]}),Y.uShOn.value.z=1},frame(it,xt,gt,wt=null){Y.uTime.value=xt,Y.uEye.value.copy(it.position),it.updateMatrixWorld(),V.update(it,xt),ct.step(xt,it),H&&H.step(xt,it),q.update(it,xt);{let $=Dt[nt]||=(()=>{let pt=[];for(let yt=0;yt<400;yt++)pt.push(vt({x:-130+yt%20*7,y:4+yt%3*7,z:-100+Math.floor(yt/20)*10},nt));return pt.sort((yt,Pt)=>yt-Pt),pt[260]})(),Tt=Math.min(1.9,Math.max(.85,($/Math.max(.001,vt(it.position,nt)))**K.eye));Mt=Mt?Mt+(Tt-Mt)*(1-Math.exp(-(gt||9)*1.6)):Tt}Et.nearShade(it.getWorldDirection(bt).setY(0).normalize().multiplyScalar(26).add(it.position)),gt&&tt.step(gt);let Ct=0,Nt=0;j&&(j.ships.step(xt,it),j.reflect(i,c,it,lt.target.width,lt.target.height,[ot,V.group,Q,St,tt.group,Z.group,R,ct.group,j.glass,...H?[H.group]:[]])&&(Ct=i.info.render.calls,Nt=i.info.render.triangles,i.info.autoReset===!1&&(Ct=Nt=0))),i.setRenderTarget(lt.target),i.autoClear=!1,i.clear(),i.render(c,it),Et.calls=i.info.render.calls+Ct,Et.tris=i.info.render.triangles+Nt,lt.draw(K,Y.uSun.value,it,xt,wt,Mt)},memory(){let it=1.3333333333333333;return{surfaces:r.tex**2*4*10*2*it,leaves:D*D*8*it,hall:j?j.memory():0,light:Object.keys(A).length*((2048*2048+(j?(e==="low"?1024:2048)**2:0)+(H?(e==="high"?2048:1024)**2:0))*4+2048*1024*4*it),sun:(r.shadow[0]**2+r.shadow[1]**2+r.near**2)*5,shapes:l.bytes+V.kinds.reduce((xt,gt)=>xt+gt.sets.length*gt.n*24,0),screen:lt.memory()}}};return s("light"),await Et.setHour(n),Et}function ng(){let i=[],t=(e,n,s)=>{let r=[];for(let c=0;c<e.length-1;c++)for(let a=0;a<12;a++){let l=a/12;r.push(e[c].map((h,f)=>h+(e[c+1][f]-h)*l))}i.push({p:r,v:n,gap:s,air:1})};for(let[e,n,s]of[[0,0,1],[9,6,1],[-14,14,-1]]){let r=[[430+e,96+n,520],[62+e,88+n,120],[58+e,84+n,-160],[140+e,92+n,-480],[620+e,120+n,-1500]];t(s>0?r:r.reverse(),34,34)}for(let[e,n]of[[0,1],[9,-1]]){let s=[[-1500,150+e,-700],[-500,130+e,-420],[-60,124+e,-330],[500,150+e,-260],[1500,200+e,100]];t(n>0?s:s.reverse(),42,42)}return i}var xn={y:.19,z:2.66},Ci={x:1.62,y:1.05,z:2.46};var li={v:29,t:.34,wind:.078,chain:.17,turn:1.5},En={g:9.81,low:4.6,high:9.4,press:.09,cut:.16,vmax:40},Kr={v:1.7,t:.42,down:2.6},_s={r:.32,tall:1.8,step:.55},ig=.34,sg=1.3,rg=.16,{clamp:He}=Vr,yn=(i,t,e)=>i+(t-i)*e,je=(i,t,e)=>(e=He((e-i)/(t-i),0,1),e*e*(3-2*e)),ke=i=>Math.atan2(Math.sin(i),Math.cos(i)),Gs=(i=0,t=0,e=0)=>new X(i,t,e),Jr=Gs(0,1,0),fh=Math.PI/2,jr={out:1,deck:1.52,off:1.76,v:5.2,vy:3.7};function dh({rig:i,ship:t,land:e,hatch:n,fx:s,snd:r,input:c}){let a=Gs(),l=Gs(),h=Gs(),f=new jt,m=new jt,p=new Ue,d=i.root,o={mode:"off",t:0,time:0,m:"gait",mt:0,p:Gs(),y:0,vx:0,vz:0,vy:0,yaw:0,cyaw:0,look:[0,0],idle:0,cd:0,next:null,dir:0,land:0,landT:.1,airDash:1,sprint:!1,air:!1,pu:!1,pd:!1,bufU:0,bufD:0,jet:[0,0],jup:0,boost:0,skid:0,sk0:0,sd:0,dashK:0,gT:0,sp:0,shake:0,kick:0,onShip:!1,onRoof:!1,wet:!1,soft:0,out:0,held:0,hung:0,hang:0,fall:0,far:0,go:null,f:0,f2:0,x:0,hop:0,big:0,dip:0,move:!1},_=(B,rt,ot,ut)=>ut.set(B,rt,ot).applyQuaternion(t.q).add(t.p),v=(B,rt,ot,ut)=>ut.set(B,rt,ot).sub(t.p).applyQuaternion(m.copy(t.q).invert()),u=(B,rt,ot,ut,G=0)=>{_(B,rt,ot,d.position),f.setFromEuler(p.set(0,ut,0)),d.quaternion.copy(t.q).multiply(f),G&&(l.set(0,0,1).applyQuaternion(d.quaternion),f.setFromEuler(p.set(0,Math.atan2(l.x,l.z),0)),d.quaternion.slerp(f,G))},L=()=>(l.set(0,0,1).applyQuaternion(t.q),Math.atan2(l.x,l.z));function P(){o.mode="leave",o.t=o.out=0,o.f=0,o.f2=0,o.soft=0,n.st.to=1,r.hatch(),o.look=[0,0],o.leap=!1,i.s.side=1,o.vx=o.vz=o.vy=0,o.jet[0]=o.jet[1]=0,o.cyaw=L()+Math.PI-.42}let y=()=>{o.leap=!0};function D(){let B=d.position;o.p.set(B.x,0,B.z),o.y=B.y,l.set(1,0,.35).applyQuaternion(t.q),o.vx=l.x*jr.v,o.vz=l.z*jr.v,o.vy=jr.vy,o.yaw=Math.atan2(o.vx,o.vz),o.m="air",o.mt=0,o.hop=1,o.big=0,o.airDash=1,w(),o.soft=1,r.jump(.5),o.boost=.7}function w(){o.mode="walk",o.t=0,d.quaternion.setFromAxisAngle(Jr,o.yaw),o.look=[0,0],o.idle=0,o.pu=c.up,o.pd=c.dash,o.skid=0}function S(B){o.leap&&o.t>.7&&(B*=2.3),o.t+=B,o.out+=B;let rt=o.t,ot=jr;if(o.jet[0]=o.jet[1]=0,rt<ot.out){u(0,xn.y,xn.z,0),i.pose({mode:"sit",look:[.7*je(.4,.9,rt),0]},B);return}if(rt<ot.deck){let ut=(rt-ot.out)/(ot.deck-ot.out),G=yn(xn.y,Ci.y,ut)+4*.8*ut*(1-ut);u(yn(0,Ci.x,je(.05,1,ut)),G,yn(xn.z,Ci.z,ut),fh*je(0,.8,ut)),i.pose({mode:"vault",blend:.16},B),o.jet[0]=.5*(1-ut),o.f=0;return}if(o.f||(o.f=1,r.clank(.7)),rt<ot.off){let ut=(rt-ot.deck)/(ot.off-ot.deck);u(Ci.x,Ci.y,Ci.z,fh-.33*ut),i.pose({mode:"crouch",k:je(0,.8,ut),blend:.09},B),o.jet[0]=.35*ut;return}D()}function T(B,rt,ot){let ut=e.height(B,rt);o.wet=e.wet(B,rt),o.wet&&(ut+=ig),o.onShip=o.onRoof=!1;let G=e.roof(B,rt);G>ut&&ot>G-_s.step&&(ut=G,o.onRoof=!0,o.wet=!1),v(B,ot,rt,h);let j=t.deck(h.x,h.z);return j>-5&&Math.abs(h.y-j)<6&&(_(h.x,j,h.z,a),ot>a.y-.5&&a.y>ut)?(o.onShip=!0,o.onRoof=o.wet=!1,a.y):ut}let x=(B,rt,ot)=>{if(v(B,ot,rt,h),Math.abs(h.x)>=1.55||h.z<=-8.2||h.z>=7.4)return!1;let ut=t.deck(h.x,h.z);return h.y<ut-.45&&h.y+_s.tall>-.9},g=()=>!o.onShip&&!o.onRoof;function M(B){o.m="wind",o.mt=0,o.dir=B,o.next="dash",i.s.side=-i.s.side}function I(B){let rt=o.soft;o.soft=0;let ot=rt?.86:He((B-3)/14,0,1);if(o.airDash=1,o.vy=0,d.position.set(o.p.x,o.y,o.p.z),o.onShip||o.onRoof?r.clank(.4+ot):r.thud(rt?.4:.25+.9*ot),s.blast(d.position,null,.35+.65*ot,1.8+4.2*ot),ot>.35&&!rt&&g()&&!o.wet&&s.scar(o.p.x,o.p.z,.9+1*ot,0),o.shake=Math.max(o.shake,(rt?.2:.55)*ot),o.kick=.1*ot,o.dip=.25+1.1*ot,o.land=ot,!rt&&ot<.62&&o.sp>(o.move?2.5:4.5)){o.m="gait",o.mt=0;return}o.landT=ot<.12?.06:.14+.62*ot,o.fall=o.held=0,ot>.5&&!rt&&(a.copy(d.position),a.y+=.12,s.ring(a,Jr,1.6+2.2*ot,.8),s.split(d.position,o.yaw,ot,8)),o.m="land",o.mt=0,i.s.side=-i.s.side}let A=2.5,C=(B,rt)=>{let ot=i.s.feet[B],ut=Math.sin(o.yaw),G=Math.cos(o.yaw);return rt.set(o.p.x+G*ot.x+ut*(ot.z+.03),o.y,o.p.z-ut*ot.x+G*(ot.z+.03))};function z(B){let rt=c;o.t+=B,o.mt+=B,o.idle+=B,o.cd-=B;let ot=Math.min(1,Math.hypot(rt.x,rt.y)),ut=o.cyaw+o.look[0],G=ot>.06,j=G?ut-Math.atan2(rt.x,rt.y):o.yaw;o.move=G,o.dip*=Math.exp(-B*8);let H=rt.up&&!o.pu,V=rt.dash&&!o.pd;o.pu=rt.up,o.pd=rt.dash,V&&(o.bufD=.16),H&&(o.bufU=.14),o.bufD-=B,o.bufU-=B;let Q=Math.hypot(o.vx,o.vz),at="stand",ht={},St=0,tt=0,Z=Q>.2?Math.atan2(o.vx,o.vz):o.yaw,R=o.m!=="air"&&!((o.m==="dash"||o.m==="wind")&&o.air);o.jet[0]=o.jet[1]=0,o.jup=0;let ct=(bt,vt,_t)=>{St=bt-o.vx,tt=vt-o.vz;let Dt=Math.hypot(St,tt),Mt=_t*B;Dt>Mt&&(St*=Mt/Dt,tt*=Mt/Dt),o.vx+=St,o.vz+=tt,St/=B,tt/=B};if(o.bufD>0&&o.m!=="wind"&&(o.m!=="dash"||o.mt>li.chain)&&(R||o.airDash>0)&&o.cd<=0&&(o.bufD=0,o.air=!R,o.air&&(o.airDash=0),M(j)),o.bufU>0&&R&&o.m!=="wind"&&(o.bufU=0,o.m="wind",o.next="jump",o.mt=0,o.air=!1),o.m==="wind"){o.yaw+=ke((o.next==="dash"?o.dir:G?j:o.yaw)-o.yaw)*(1-Math.exp(-B*45));let bt=Math.min(1,o.mt/En.press);if(o.next==="dash"&&o.air&&(o.hang=1),Q>A?(at="gait",o.dip=Math.max(o.dip,.7*bt),ht={v:Q,dip:o.dip}):(at="crouch",ht={k:.4+.6*bt,blend:.09}),o.next==="dash")if(at="coil",ht={blend:.045},o.air)o.vy=Math.max(o.vy,0);else{Q>12&&o.mt<=B*1.5&&(s.scar(o.p.x,o.p.z,1.9,Z),s.blast(d.position,Z,.7,7),r.skid(.7));let _t=Math.exp(-B*26);o.vx*=_t,o.vz*=_t}let vt=He((o.mt-.045)/(En.press-.045),0,1);if(o.next==="dash"?o.mt>=li.wind:o.mt>=.045&&(!rt.up||vt>=1)){o.mt=0;let _t=Math.sin(o.dir),Dt=Math.cos(o.dir);o.next==="dash"?(o.m="dash",o.x=0,o.yaw=o.dir,o.vx=_t*li.v,o.vz=Dt*li.v,o.cd=.02,r.dash(),o.shake=Math.max(o.shake,.38),o.kick=.07,o.boost=1,s.launch(d.position,o.dir,o.air),a.copy(d.position),a.y+=.95,l.set(_t,0,Dt),s.ring(a,l,o.air?2.5:2,1),s.streak(a,1,!0),o.air||s.split(d.position,o.dir,.9,9),o.fall=0,o.held=0,!o.air&&g()&&!o.wet&&s.scar(o.p.x-_t*.35,o.p.z-Dt*.35,1.5,o.dir)):(o.m="air",o.hop=1,o.vy=yn(En.low,En.high,vt),o.big=vt,o.held=vt>=1?1:0,o.hung=0,o.fall=0,i.s.side=Q>A?i.s.ph<.5?-1:1:-i.s.side,r.jump(vt),s.blast(d.position,null,.15+.4*vt,1.4+1.8*vt),vt>.5&&(s.split(d.position,o.yaw,.7,7),o.shake=Math.max(o.shake,.2)))}}if(o.m!=="air"&&!(o.m==="wind"&&o.air)&&(o.hang=0),o.m==="dash"){o.x=o.mt/li.t,G&&(o.dir+=He(ke(j-o.dir),-li.turn*B,li.turn*B));let bt=li.v*(1-(rt.dash?.3:.42)*je(.45,1,o.x));o.vx=Math.sin(o.dir)*bt,o.vz=Math.cos(o.dir)*bt,o.yaw=o.dir,o.jet[0]=.85,o.jet[1]=.7,at="dash",ht={x:Math.min(1,o.x),blend:.045},o.air&&(o.vy=0),o.air||s.wake(d.position,o.dir,1-.5*o.x,o.wet),a.copy(d.position),a.y+=.95,s.streak(a,1-.6*o.x),o.x>=1&&(o.m=o.air?"air":"gait",o.mt=0,o.hop=0,o.vy=0,o.air=!1)}else if(o.m==="air"){o.held&&!rt.up&&(o.mt<En.cut&&(o.vy*=.72),o.held=0,o.hung&&(o.fall=1));let bt=o.held&&o.hung<Kr.t&&Math.abs(o.vy)<Kr.v;if(o.hang=0,bt){o.hung+=B,o.hang=1,o.vy*=Math.exp(-B*11),o.jet[0]=.35,o.jet[1]=.25;let _t=Math.exp(-B*2.2);o.vx*=_t,o.vz*=_t,o.hung>=Kr.t&&(o.held=0,o.fall=1)}o.vy=Math.max(-En.vmax,o.vy-En.g*(bt?0:o.fall?Kr.down:1)*B);{let _t=Math.exp(-rg*B);o.vx*=_t,o.vz*=_t}if(G){let _t=Math.max(on*.7*ot,Math.min(Q,22));ct(Math.sin(j)*_t,Math.cos(j)*_t,13),o.yaw+=ke(Z-o.yaw)*(1-Math.exp(-B*6))}if(o.soft){let _t=o.y-(o.g??o.y);if(o.out+=B,o.vy<0&&_t<1.5&&(o.jet[0]=o.jet[1]=1,o.jup=0,o.vy+=(-(2.4+2.2*_t)-o.vy)*(1-Math.exp(-B*15)),!G)){let Dt=Math.exp(-B*5);o.vx*=Dt,o.vz*=Dt}}o.vy<(o.fall?-17:-10)&&o.y-e.height(o.p.x,o.p.z)<.5*(o.vy*o.vy-81)/45&&(o.jet[0]=o.jet[1]=1,o.vy+=(45+En.g)*B);let vt=Math.max(0,o.y-(o.g??o.y));at="air",ht={vy:o.vy,v:Q,big:o.hop?o.big:0,e:o.hop*je(.34,.1,o.mt),tg:(o.vy+Math.sqrt(o.vy*o.vy+2*En.g*vt))/En.g,blend:.1}}else if(o.m==="land"){let bt=1-o.mt/o.landT;G?(o.mt>.05*o.land&&ct(Math.sin(j)*on*ot,Math.cos(j)*on*ot,60),o.mt>.05+.05*o.land&&(o.m="gait",o.mt=0,o.dip=Math.max(o.dip,o.land))):ct(0,0,45),at="land",ht={k:o.land*je(0,.74,bt),blend:.055},o.mt>=o.landT&&(o.m="gait",o.mt=0)}if(o.m==="gait"&&at==="stand"){o.sprint=rt.dash&&G&&ot>.5;let bt=G&&Q>5&&Math.cos(ke(j-Z))<-.25,vt=o.sprint?fc:G?rt.slow?1.5*ot:ot<.6?yn(.9,2.4,(ot-.06)/.54):yn(3.4,on,(ot-.6)/.4):0;if(o.wet)o.skid=0,ct(G?Math.sin(j)*on*1.4*ot:0,G?Math.cos(j)*on*1.4*ot:0,G?30:16),o.yaw+=ke((G?j:o.yaw)-o.yaw)*(1-Math.exp(-B*8)),o.jet[0]=.62,o.jet[1]=.8,at="glide",ht={v:Math.hypot(o.vx,o.vz)*.7,blend:.22},o.gT+=B,o.gT>.07&&(o.gT=0,s.spray(d.position,.5+Q*.05));else if(!G&&Q>4.5||bt||o.skid){if(o.skid||(o.skid=1,o.sk0=Math.max(Q,6),i.s.side=-i.s.side,o.sd=Z,r.skid(He(Q/18,.2,1))),ct(0,0,Q>12?52:34),Q=Math.hypot(o.vx,o.vz),o.yaw+=ke(o.sd-o.yaw)*(1-Math.exp(-B*20)),at="skid",o.jup=1,o.jet[0]=.6*je(10,20,Q),ht={k:He(Q/9,.25,1)*He((o.sk0-3)/14,.3,1),blend:.09},(Q<(G?3:.6)||G&&!bt&&Math.cos(ke(j-Z))>.3)&&(o.skid=0),o.gT+=Q*B,o.gT>.3){o.gT=0;for(let _t of["L","R"])C(_t,a),g()&&s.scar(a.x,a.z,.5,o.sd,.6),s.blast(a,o.sd,.1+.02*Q,1.2+Q*.42)}}else{let _t=Q>3?Math.abs(ke(j-Z)):0;ct(G?Math.sin(j)*vt:0,G?Math.cos(j)*vt:0,Q>vt+.5&&G?22:Q>on-.5?26+14*_t:G?Q<3?34:40+30*_t:Q<3?13:30);let Dt=Math.hypot(o.vx,o.vz);o.yaw+=ke((G?Dt>1.5?Math.atan2(o.vx,o.vz):j:o.yaw)-o.yaw)*(1-Math.exp(-B*16)),Dt>.25?(at="gait",ht={v:Dt,dip:o.dip,blend:.13}):(o.vx=o.vz=0,ht={blend:.36})}}else o.m!=="gait"&&(o.skid=0);if(!F(B))return;Q=Math.hypot(o.vx,o.vz),o.sp=Q,o.dashK+=((o.m==="dash"?1:0)-o.dashK)*(1-Math.exp(-B*(o.m==="dash"?9:3.5)));let J=o.p.x,q=o.p.z;d.position.set(J,o.y,q),d.quaternion.setFromAxisAngle(Jr,o.yaw);let lt=Math.sin(o.yaw),At=Math.cos(o.yaw),ft=St*At-tt*lt,E=St*lt+tt*At,b=ke(ut-o.yaw),W=Math.abs(b)<1.9?He(b,-.8,.8):0,O=o.onShip||o.onRoof||o.wet,K=O?()=>0:(bt,vt)=>He(e.height(J+At*bt+lt*vt,q-lt*bt+At*vt)-o.y,-.22,.22);if(i.pose({mode:at,v:Q,look:[at==="dash"||at==="skid"?0:W*.7,0],lean:[He(ft*.0085,-.42,.42),He(E*.0075,-.22,.32)],ground:K,...ht},B),i.s.step){let bt=i.s.step>0?"L":"R";if(C(bt,a),o.onShip)r.clank(.12);else{let vt=He(Q/on,0,1.6);r.step(.45+.6*vt,o.onRoof),s.step(a,o.yaw,vt,bt,o.onRoof)}}o.idle>1.1&&Q>1&&rt.y>-.5&&(o.look[0]+=ke(o.yaw-ut)*(1-Math.exp(-B*(Q>4?1.5:.8))),o.look[1]*=Math.exp(-B*.6));let nt=Math.hypot(J-t.p.x,q-t.p.z);if(o.far=nt,o.go=nt<17?"leap":nt>45&&Math.abs(ke(Math.atan2(t.p.x-J,t.p.z-q)-ut))>.6?"turn":null,o.turn>0){let bt=ke(Math.atan2(t.p.x-J,t.p.z-q)-o.cyaw-o.look[0]),vt=1-Math.exp(-B*7);o.look[0]+=bt*vt,o.look[1]*=1-vt,o.idle=0,o.turn=Math.abs(bt)<.03?0:o.turn-B}}function F(B){let rt=Math.hypot(o.vx,o.vz)*B,ot=Math.max(1,Math.ceil(rt/.25)),ut=B/ot;for(let H=0;H<ot;H++){let V=o.p.x,Q=o.p.z,at=V+o.vx*ut,ht=Q+o.vz*ut,St=!1;!x(V,Q,o.y)&&x(at,ht,o.y)&&(x(at,Q,o.y)?x(V,ht,o.y)?(at=V,ht=Q,o.vx=o.vz=0):(at=V,o.vx=0):(ht=Q,o.vz=0),St=!0);let tt=e.push(at,ht,o.y,_s);if(tt){at=tt.x,ht=tt.z;let ct=o.vx*tt.nx+o.vz*tt.nz;ct<0&&(o.vx-=tt.nx*ct,o.vz-=tt.nz*ct,ct<-8&&(St=!0)),tt.stuck&&(at=V,ht=Q)}St&&o.m==="dash"&&(o.m=o.air?"air":"gait",o.mt=0,o.air=!1,o.vy=0,o.shake=Math.max(o.shake,.3),r.thud(.5));let Z=T(at,ht,o.y),R=Math.hypot(at-V,ht-Q);o.m!=="air"&&!o.onShip&&!o.onRoof&&Z>o.y-.1&&R>1e-5&&(e.height(V+(at-V)/R*.5,Q+(ht-Q)/R*.5)-e.height(V,Q))/.5>sg&&(at=V,ht=Q,Z=T(at,ht,o.y),o.vx*=.2,o.vz*=.2),o.p.set(at,0,ht),o.g=Z}let G=o.g;if(o.m==="air"||(o.m==="dash"||o.m==="wind")&&o.air){if(o.y+=o.vy*B,o.y<=G&&(o.y=G,o.m==="air"?I(-o.vy):o.air=!1),v(o.p.x,o.y,o.p.z,h),o.m==="air"&&o.vy<0&&Math.abs(h.x)<.95&&h.z>1.7&&h.z<3.7&&h.y<3.2&&h.y>1.2)return k(!0),!1}else G<o.y-.55?(o.m="air",o.mt=0,o.hop=0,o.vy=0):o.y+=(G-o.y)*(1-Math.exp(-B*(G>o.y?34:26)));return!0}function k(B=!1){return o.mode!=="walk"?!1:(o.mode="board",o.t=0,o.f=o.f2=0,o.soft=0,v(d.position.x,d.position.y,d.position.z,h),o.from=h.clone(),o.fy=ke(o.yaw-L()),o.dur=He(Math.hypot(h.x,h.z-xn.z)/12,.62,1.25),o.pre=B||o.m==="air"?0:.1,o.vx=o.vz=o.sp=0,o.m="gait",o.dashK=0,o.go=null,n.st.to=1,!0)}function N(B){o.t+=B;let rt=o.t,ot=o.from,ut=Math.atan2(-ot.x,xn.z-ot.z);if(o.jet[0]=o.jet[1]=0,o.jup=0,rt<o.pre){u(ot.x,ot.y,ot.z,o.fy+ke(ut-o.fy)*je(0,.8,rt/o.pre),1),i.pose({mode:"crouch",k:1,blend:.07},B);return}rt-=o.pre,o.f||(o.f=1,o.boost=1,o.shake=Math.max(o.shake,.3),r.jump(1),r.dash(),a.copy(d.position),s.streak(a,.9,!0),ot.y<-1.2&&(s.blast(d.position,null,.8,6),s.split(d.position,d.rotation.y,.9,9),a.y+=.15,s.ring(a,Jr,3.4,1)));let G=He(rt/o.dur,0,1),j=G+.62*Math.sin(2*Math.PI*G)/(2*Math.PI);if(G<1){let H=(ot.y<0?2.1:.9)+(ot.z<1.2?2.2:0),V=yn(ot.y,xn.y,j)+4*H*j*(1-j)+1.05*je(.55,.8,j)*(1-je(.86,1,j));u(yn(ot.x,0,j),V,yn(ot.z,xn.z,1-(1-j)**2.2),ut*(1-je(.45,.95,j)),1-j),i.pose(j<.66?{mode:"air",vy:yn(9,-1,j/.66),v:j<.3?0:3,big:1,e:je(.3,.08,rt),tg:9,blend:.1}:{mode:"vault",blend:.18},B),o.jet[0]=o.jet[1]=j<.35?1:yn(.45,.1,j),j<.5&&(a.copy(d.position),a.y+=.9,s.streak(a,.9-j));return}u(0,xn.y,xn.z,0),i.pose({mode:"sit",blend:.22},B),o.f2||(o.f2=1,r.clank(.6),r.hatch(),n.st.to=0),rt-o.dur>.55&&(o.f2=0,o.mode="in")}function Y(B){B=Math.min(B,.05),B>0&&(o.time+=B,o.shake*=Math.exp(-B*7),o.kick*=Math.exp(-B*9),o.boost*=Math.exp(-B*11),o.mode==="leave"?S(B):o.mode==="walk"?z(B):o.mode==="board"&&N(B),i.tail.step(d,B,o.mode==="walk"?o.g??null:null),n.step())}return{S:o,land:e,step:Y,leave:P,leap:y,board:k,turn(){o.turn=1},look(B,rt){o.look[0]+=B,o.look[1]=He(o.look[1]+rt,-.55,1.1),o.idle=0,o.turn=0},L2W:_,W2L:v,shipYaw:L}}var{clamp:ph}=Vr,qn=(i,t,e)=>i+(t-i)*e,Pi=(i,t,e)=>(e=ph((e-i)/(t-i),0,1),e*e*(3-2*e)),ag=i=>Math.atan2(Math.sin(i),Math.cos(i)),Xn={far:3.4,farTall:4.4,side:.62,up:1.38,pitch:.1,fov:50,fovTall:62},Qr={yaw:1.15,near:2.7,nearTall:3.7,pitch:-.1};function mh({walker:i,ship:t,land:e,calm:n=!1}){let s=i.S,r=()=>new X,c=r(),a=r(),l=r(),h=r(),f=r(),m=r(),p=r(),d=r(),o=r(),_=new X(0,1,0),v=new jt,u=new jt,L=new Ht,P=!1,y=null,D="off",w=Xn.fov,S=Xn.far,T=0,x=(C,z,F)=>F.setFromRotationMatrix(L.lookAt(C,z,_)),g=(C,z,F,k)=>{let N=Math.max(e.height(z,F),M(z,C,F))+k;return C<N?N:C},M=(C,z,F)=>{let k=e.roof(C,F);return k<z+3?k:-1/0},I={pos:c,q:v,get fov(){return w},begin(C){y=C?{pos:C.pos.clone(),q:C.q.clone(),fov:C.fov,t:0,dur:.9}:null,P=!1,D="off"},update(C,z,F){let k=s.mode==="walk"&&s.soft?"leave":s.mode;k!==D&&(D!=="off"&&P&&(y={pos:c.clone(),q:v.clone(),fov:w,t:0,dur:k==="walk"?.85:.45}),D=k);let N=F?1.45:1,Y=F?Xn.fovTall:Xn.fov,B=Y;if(k!=="walk"){let ut=k==="leave",G=ut?Pi(.9,1.75,s.out):0;ut?i.L2W(qn(2.7,10.8,G)*N,qn(3.15,.35,G),2.4+(qn(5.3,7.4,G)-2.4)*N,c):i.L2W(5.6*N,3.7*N,2.4+6.2*N,c),c.y=g(c.y,c.x,c.z,.55),m.copy(z.position),m.y+=1,i.L2W(.15,1.35,2.45,a),a.lerp(m,ut?s.soft?.97:.25+.6*G:.5+.35*(1-Pi(.3,.9,s.t))),ut&&(P||o.copy(a),a.copy(o.lerp(a,1-Math.exp(-C*9)))),x(c,a,v),P=!0,B=F?56:qn(50,44,G)}else{let ut=s.sp,G=T+=((s.hang&&!n?1:0)-T)*(1-Math.exp(-C*(s.hang?10:s.m==="dash"?9:5))),j=s.cyaw+s.look[0]+Qr.yaw*G,H=ph(Xn.pitch+Qr.pitch*G+s.look[1]*.85,-1.05,1.25);l.set(Math.sin(j)*Math.cos(H),-Math.sin(H),Math.cos(j)*Math.cos(H)),h.set(-Math.cos(j),0,Math.sin(j));let V=z.position;P||d.copy(V);let Q=1-Math.exp(-C*(s.m==="dash"?7:13)),at=1-Math.exp(-C*9);d.x+=(V.x-d.x)*Q,d.z+=(V.z-d.z)*Q,d.y+=(V.y-d.y)*at;{let tt=V.x-d.x,Z=V.z-d.z,R=Math.hypot(tt,Z),ct=1.7;R>ct&&(d.x=V.x-tt/R*ct,d.z=V.z-Z/R*ct);let J=V.y-d.y;Math.abs(J)>1.5&&(d.y=V.y-Math.sign(J)*1.5)}let ht=(F?Xn.farTall:Xn.far)+.45*Pi(4,10,ut)+.5*s.dashK;ht=qn(ht,F?Qr.nearTall:Qr.near,G),H<0&&(ht=qn(ht,2.6,Pi(0,-.9,H))),f.set(d.x,d.y+Xn.up-.35*G-s.kick*2.2-.18*s.dashK,d.z).addScaledVector(h,(F?.25:Xn.side)*(1-G)),ht=A(f,l,ht),S=ht<S?ht:S+(ht-S)*(1-Math.exp(-C*5)),c.copy(f).addScaledVector(l,-S),c.y+=.1;{let tt=i.W2L(c.x,c.y,c.z,p),Z=Math.max(6.4-Math.abs(tt.x),Math.abs(tt.x)-7.5,0),R=Math.max(-8.3-tt.z,tt.z+3.6,0),ct=1-Pi(.2,2.2,Math.hypot(Z,R));ct>0&&tt.y>-1.2&&tt.y<3.4&&(c.y+=(-1.2-tt.y)*ct)}let St=c.y;c.y=g(St,c.x,c.z,.28),a.copy(c).addScaledVector(l,10),a.y-=Math.min(14,(c.y-St)*9/Math.max(1,S)),x(c,a,v),P=!0,B=Y+4*Pi(4,10,ut)+10*s.dashK}if(w=B,y){y.t+=C;let ut=Pi(0,1,y.t/y.dur);if(ut>=1)y=null;else{let G=t.p,j=Math.hypot(y.pos.x-G.x,y.pos.z-G.z),H=Math.hypot(c.x-G.x,c.z-G.z),V=Math.atan2(y.pos.x-G.x,y.pos.z-G.z),Q=Math.atan2(c.x-G.x,c.z-G.z),at=qn(j,H,ut),ht=V+ag(Q-V)*ut,St=qn(y.pos.y,c.y,ut);u.copy(v),c.set(G.x+Math.sin(ht)*at,St,G.z+Math.cos(ht)*at),c.y=g(c.y,c.x,c.z,.4),v.copy(y.q).slerp(u,ut),w=qn(y.fov,w,ut)}}let rt=s.shake,ot=ut=>Math.sin(s.time*ut)*.6+Math.sin(s.time*ut*1.73+1)*.4;return c.x+=rt*.03*ot(47),c.y+=rt*.03*ot(53),v.multiply(u.setFromAxisAngle(a.set(0,0,1),rt*.02*ot(31))),I}};function A(C,z,F){for(let k=.6;k<=F;k+=.3){let N=C.x-z.x*k,Y=C.y-z.y*k,B=C.z-z.z*k;if(e.push(N,B,Y,{r:.22,tall:.2,step:0}))return Math.max(.5,k-.35)}return F}return I}var og=`uniform mat4 projectionMatrix, viewMatrix;
`,cg=i=>`#define VERT
${i?"precision highp float;":Jt}
in vec3 aP; in vec4 aN, aJ, aW, aC, aK; uniform mat4 uB[24]; out vec3 vP; ${i?"":"out vec3 vN, vAir, vR; out vec4 vC, vK;"}
void main() { mat4 m = uB[int(aJ.x + .5)] * aW.x + uB[int(aJ.y + .5)] * aW.y + uB[int(aJ.z + .5)] * aW.z + uB[int(aJ.w + .5)] * aW.w; vec4 p = m * vec4(aP, 1.); vP = p.xyz / p.w; ${i?"":"vN = mat3(m) * aN.xyz; vC = aC; vK = aK; vR = aP; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,lg=`${Jt}${he}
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
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,gh=[1,-1].flatMap(i=>{let t=i>0?"L":"R";return[{bone:"chest",i:0,w:.05,l:1,p:[i*.072,1.132,-.128],d:[i*.074,-.99,-.1],up:[i*.093,.8,-.62]},{bone:"legF_"+t,i:1,w:.04,l:.6,p:[i*.115,.216,-.068],d:[0,-1,-.12],up:[0,.35,-.94]}]});async function vh({load:i,uniforms:t,rig:e}){let[n,s]=await Promise.all([i.json("hero.dat"),i.bytes("hero.bin")]),r=n[0],c=new se,a=(x,g,M,I,A)=>c.setAttribute(x,new $t(new g(s,M,r.v*I),I,A));a("aP",Float32Array,r.p,3),a("aN",Int8Array,r.n,4,!0),a("aJ",Uint8Array,r.j,4),a("aW",Uint8Array,r.w,4,!0),a("aC",Uint8Array,r.c,4,!0),a("aK",Uint8Array,r.k,4,!0),c.setIndex(new $t(new Uint32Array(s,r.f,r.i),1));let l=r.bones.map(()=>new Ht),h=r.bones.map(x=>new Ht().makeTranslation(...e.P0[x].map(g=>-g))),f={...t,uB:{value:l}},m=x=>new _e({glslVersion:ye,vertexShader:og+cg(x),fragmentShader:x?"precision mediump float; out vec4 o; void main() { o = vec4(1.); }":lg,uniforms:f,side:ae,defines:{TAPS:6}}),p=new Vt(c,m(!1));p.frustumCulled=!1,p.userData={mat:p.material,dep:m(!0)};let d=new se,o=[],_=[];for(let x=0;x<=8;x++)for(let g=0;g<12;g++){let M=g/12*6.2832,I=x/8,A=(1+.5*Math.sin(Math.min(1,I*4)*1.57))*(1-I)**.7;if(o.push(Math.cos(M)*A,Math.sin(M)*A,I),x<8){let C=x*12+g,z=x*12+(g+1)%12;_.push(C,z,C+12,z,z+12,C+12)}}d.setAttribute("position",new qt(o,3)),d.setIndex(_);let v=()=>new Be({transparent:!0,depthWrite:!1,blending:sn,side:ae,uniforms:{p:{value:0},t:{value:0}},vertexShader:"varying vec3 q; varying vec3 n; varying vec3 e; void main() { q = position; vec4 m = modelViewMatrix * vec4(position, 1.); e = m.xyz; n = normalMatrix * vec3(position.xy, .1); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform float p, t; varying vec3 q, n, e; void main() { float c = pow(abs(dot(normalize(n), normalize(e))), 2.), f = 1. - q.z; f *= f; float d = pow(.5 + .5 * cos(q.z * 26.), 6.) * exp(-q.z * 3.) * step(.05, q.z); gl_FragColor = vec4((mix(vec3(.10, .30, 1.), vec3(.75, .88, 1.), c * f) * (.15 + c) * f * 3. + vec3(1., .85, .6) * d * c * 2.) * p, 1.); }"}),u=new ve,L=gh.map(()=>{let x=new Vt(d,v());return x.visible=!1,x.frustumCulled=!1,x.matrixAutoUpdate=!1,u.add(x),x}),P=new Ht,y=new X,D=new X,w=new jt,S=new X(0,0,1),T=new X;return{mesh:p,jets:u,tris:r.i/3,bytes:s.byteLength,update(x,g){e.root.updateMatrixWorld(!0),r.bones.forEach((M,I)=>l[I].multiplyMatrices(e.B[M].matrixWorld,h[I])),gh.forEach((M,I)=>{let A=L[I],C=x.jet[M.i];if(A.visible=C>.02,!A.visible)return;let z=e.B[M.bone],F=gn[M.bone][1];y.set(M.p[0]-F[0],M.p[1]-F[1],M.p[2]-F[2]).applyMatrix4(z.matrixWorld),D.fromArray(x.jup?M.up:M.d).normalize().transformDirection(z.matrixWorld);let k=M.w*(1+1.2*x.boost),N=M.l*(.35+1.15*C)*(.88+.24*Math.random())*(1+1.6*x.boost);A.matrix.compose(y,w.setFromUnitVectors(S,D),T.set(k,k,N)),A.material.uniforms.p.value=Math.min(1.6,C*(1+1.4*x.boost)),A.material.uniforms.t.value=g})}}}var ta={day:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-24,9.5,12,Math.PI+.5],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI]],dusk:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI],[-60,0,3,Math.PI+.05]]};async function xh({D:i,load:t,input:e,snd:n}){let s=$r(),r=await vh({load:t,uniforms:i.U,rig:s}),c=i.ground,a=null,h=rh(c,()=>a?a.S.y:0),f={q:new jt,p:new X(1e5,0,1e5),deck:()=>-99},m={st:{to:0},step(){}},p=hg(i.U),d=()=>{};a=dh({rig:s,ship:f,land:h,hatch:m,fx:{blast:(I,A,C,z)=>p.blast(I,A,C,z),split:(I,A,C,z)=>{p.blast(I,A+1.6,C*.5,z*.6),p.blast(I,A-1.6,C*.5,z*.6)},launch:(I,A)=>p.blast(I,A+Math.PI,.6,5),wake:(I,A,C)=>p.blast(I,A+Math.PI,.1*C,3),spray:I=>p.blast(I,null,.12,1.6),step:d,scar:d,ring:d,streak:d},snd:n,input:e});let _=a.S,v=mh({walker:a,ship:f,land:h,calm:!!(globalThis.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}),u=new Ce(50,1,.12,9e3),L=[0,0,0,0],P=new jt,y=new X(1,0,0),D=new X,w=0,S=0,T=0,x=88*Math.PI/180;function g(I,A){if(T>0&&A>0){let F=Math.min(T,A);T-=F,A-=F}let C=_.look[1];a.look(I,A);let z=C+A-_.look[1];z<0&&(T=Math.min(1.5,T-z))}function M(I,A,C,z){_.y=C,_.y=c.floor(I,A,C),_.p.set(I,0,A),_.g=_.y,_.vx=_.vz=_.vy=0,_.yaw=_.cyaw=z,_.mode="walk",_.m="gait",_.mt=0,_.look=[0,0],T=0,_.skid=0,_.soft=0,_.hop=0,s.root.position.set(I,_.y,A),s.root.quaternion.setFromAxisAngle(new X(0,1,0),z),s.tail.reset(),v.begin(null)}return i.scene.add(r.mesh,r.jets,p.points),i.extras.push(r.mesh),{walker:a,S:_,rig:s,hero:r,eye:u,put:M,look:g,get up(){return T},step(I,A,C){S+=I,a.step(I);let z=s.root.position;if(_.vy>0){let k=c.roof(_.p.x,_.p.z,_.y+oc);k<_.y+_s.tall&&(_.y=Math.max(_.g??-99,k-_s.tall),_.vy=0,z.y=_.y)}!ac(_.p.x,_.y)&&_.y>-4&&_.m==="gait"&&_.sp<9&&(L[0]=_.p.x,L[1]=_.p.z,L[2]=_.y,L[3]=_.yaw),w=ac(_.p.x,_.y)&&_.m!=="air"?w+I:0,w>1.1&&(w=0,M(L[0],L[1],L[2]+.3,L[3])),r.update(_,S),p.step(I);let F=v.update(I,s.root,A);if(u.position.copy(F.pos),u.quaternion.copy(F.q),T>0){let k=_.sp;_.idle>2.5&&k>1&&(T*=Math.exp(-I*.5)),D.set(0,0,-1).applyQuaternion(F.q);let N=Math.asin(Math.max(-1,Math.min(1,D.y))),Y=Math.max(0,x-N);T>Y&&(T=Y),u.quaternion.multiply(P.setFromAxisAngle(y,T))}return(u.fov!==F.fov||u.aspect!==C)&&(u.fov=F.fov,u.aspect=C,u.updateProjectionMatrix()),i.people.near=z,u}}}function hg(i,t=160){let e=new Float32Array(t*3),n=new Float32Array(t*2),s=new Float32Array(t*5),r=new se;r.setAttribute("position",new $t(e,3)),r.setAttribute("a",new $t(n,2));let c=0,a=0,l=new Be({transparent:!0,depthWrite:!1,uniforms:{uSunC:i.uSunC,uFogSky:i.uFogSky},vertexShader:"attribute vec2 a; varying float k; void main() { k = a.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a.y * 700. / max(.5, -p.z); }",fragmentShader:"uniform vec3 uSunC, uFogSky; varying float k; void main() { float r = length(gl_PointCoord - .5) * 2.; float a = k * pow(max(0., 1. - r), 1.6); if (a < .003) discard; gl_FragColor = vec4((uSunC * .10 + uFogSky * .7) * .55, a); }"}),h=new us(r,l);return h.frustumCulled=!1,h.visible=!1,{points:h,blast(f,m,p,d){let o=Math.min(26,Math.round(3+22*p));a=1.2;for(let _=0;_<o;_++){let v=c++%t,u=m===null?Math.random()*6.283:m+(Math.random()-.5)*1.2,L=d*(.3+.7*Math.random())*.5;e[v*3]=f.x+Math.sin(u)*.2,e[v*3+1]=f.y+.08,e[v*3+2]=f.z+Math.cos(u)*.2,s.set([Math.sin(u)*L,(.2+Math.random())*(.3+p),Math.cos(u)*L,1,.16+.14*p],v*5)}},step(f){if(a-=f,h.visible=a>0,a<=0)return;let m=Math.exp(-f*4);for(let p=0;p<t;p++){let d=p*5;if(s[d+3]<=0){n[p*2]=0;continue}s[d+3]-=f*1.1,s[d]*=m,s[d+1]*=m,s[d+2]*=m;for(let o=0;o<3;o++)e[p*3+o]+=s[d+o]*f;n[p*2]=.16*s[d+3]**2,n[p*2+1]=s[d+4]*(2.4-1.4*s[d+3])}r.attributes.position.needsUpdate=r.attributes.a.needsUpdate=!0}}}var ug={gain:.9};function yh(i,t=()=>!0){let e=null,n=null,s=null;function r(){let a=t()?i.rig():null;return a?(e||(e=a.noise(!1),n=a.noise(!0)),a):null}function c(a,l,h,f,m,p){let d=r();if(!d)return;let{ac:o,bus:_}=d,v=o.createBufferSource(),u=o.createGain(),L=o.createBiquadFilter(),P=o.currentTime;v.buffer=a==="w"?e:n,L.type=l,L.frequency.value=h,L.Q.value=f,m*=ug.gain,u.gain.setValueAtTime(1e-4,P),u.gain.linearRampToValueAtTime(m,P+.008),u.gain.exponentialRampToValueAtTime(1e-4,P+p),v.connect(L).connect(u).connect(_),v.start(P,Math.random(),p+.05),v.onended=()=>u.disconnect()}return{step(a,l){let h=t()&&i.real&&i.real();h&&h.foot(a,l)&&(a*=.4),c("b","lowpass",l?170:130,1,.8*a,.13),c("w","bandpass",l?2300:1500,.8,.05*a,.09)},thud(a){c("b","lowpass",90,1.2,2.2*a,.55),c("w","bandpass",480,1,.16*a,.28)},dash(){c("w","bandpass",950,.5,.42,.46),c("b","lowpass",100,1.1,2.2,.36)},jump(){c("w","bandpass",1350,.6,.22,.36),c("b","lowpass",135,1,1,.2)},skid(a){c("w","bandpass",620,.5,.26*a,.5),c("b","lowpass",180,.8,1*a,.45)},clank(a){c("w","bandpass",1900,5,.26*a,.16),c("b","lowpass",260,1.4,1*a,.12)},hatch(){c("w","bandpass",2600,.6,.12,.9),c("b","lowpass",200,1,.7,.14)},jets(a){let l=a>.02||s?r():null;if(!l){if(s){try{s.s.stop()}catch{}s=null}return}let{ac:h,bus:f}=l;if(!s){let m=h.createBufferSource(),p=h.createBiquadFilter(),d=h.createGain();m.buffer=e,m.loop=!0,p.type="bandpass",p.frequency.value=800,p.Q.value=.45,d.gain.value=0,m.connect(p).connect(d).connect(f),m.start(),s={s:m,f:p,g:d}}s.g.gain.setTargetAtTime(.16*a,h.currentTime,.04),s.f.frequency.setTargetAtTime(600+900*a,h.currentTime,.05)},quiet(){if(s){try{s.s.stop(),s.g.disconnect()}catch{}s=null}}}}var fg=(i,t=0,e=1)=>i<t?t:i>e?e:i,mc=(i,t,e)=>{let n=fg((e-i)/(t-i));return n*n*(3-2*n)};var dg=`#hq{position:fixed;inset:0;z-index:2147483000;background:#050302;color:#eda548;font:15px/1.45 'CG Term',ui-monospace,Menlo,monospace;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}
#hq canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#hq button{font:inherit;color:inherit;background:rgba(11,7,4,.72);border:0;box-shadow:inset 0 0 0 1px #94621f;min-height:44px;padding:0 14px;white-space:nowrap}
#hq .bar{position:absolute;right:calc(12px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));display:flex;gap:6px}
#hq .beta{position:absolute;left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));font-size:12px;opacity:.75;pointer-events:none}
#hq .say{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);margin:0;padding:9px 14px;background:rgba(11,7,4,.72);box-shadow:inset 0 0 0 1px #4d3211;text-align:center;text-wrap:balance;transition:opacity .6s;width:max-content;max-width:min(78%,820px);box-sizing:border-box;pointer-events:none}#hq .say span{white-space:nowrap}
#hq .wait{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#050302}#hq progress{width:min(320px,60vw);height:5px;accent-color:#eda548}
#hq .act{position:absolute;right:calc(18px + env(safe-area-inset-right));width:78px;height:78px;padding:0;background:rgba(11,7,4,.45);box-shadow:inset 0 0 0 1px #94621f;touch-action:none;font-weight:600}#hq .act.up{bottom:calc(26px + env(safe-area-inset-bottom))}#hq .act.dash{bottom:calc(96px + env(safe-area-inset-bottom));right:calc(104px + env(safe-area-inset-right))}#hq .act.on{background:rgba(255,184,120,.55)}
#hq .pad{position:absolute;width:116px;height:116px;margin:-58px;border-radius:50%;background:rgba(11,7,4,.35);pointer-events:none}#hq .pad i{position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;background:rgba(237,165,72,.3);box-shadow:inset 0 0 0 1px #ffd596}
#hq [hidden]{display:none!important}`;function pg(i,t,e){let n=e?mc(e.z0+16,e.z0-34,t)*mc(48,34,Math.abs(i-e.cx)):0;return{open:1-n,lobby:n}}var mg=i=>(i?["\uC67C\uCABD\uC744 \uBC00\uBA74 \uB2EC\uB9AC\uACE0","\uC624\uB978\uCABD\uC744 \uBC00\uBA74 \uB458\uB7EC\uBCF4\uAE30"]:["WASD \uB2EC\uB9AC\uAE30","\uB9C8\uC6B0\uC2A4 \uB04C\uAE30 \uB458\uB7EC\uBCF4\uAE30","\uC2A4\uD398\uC774\uC2A4 \uC810\uD504","\uC2DC\uD504\uD2B8 \uB3CC\uC9C4","U \uAE30\uCCB4\uB85C"]).map(t=>`<span>${t}</span>`).join(i?" ":" \xB7 ");async function Mv({parent:i,touch:t=!1,hour:e="day",sound:n=!0,audio:s=null,base:r="hq/",version:c="",onHold:a=()=>{},onLeave:l=()=>{}}){let h=document.createElement("div"),f=new AbortController,m=r,p=c?`?v=${c}`:"";h.id="hq",h.setAttribute("role","dialog"),h.setAttribute("aria-label","\uCC3D\uACF5 \uBCF8\uC0AC \uC55E\uB9C8\uB2F9"),h.innerHTML=`<style>${dg}</style><canvas></canvas><div class="beta">\uBCA0\uD0C0</div><p class="say" hidden></p><div class="pad" hidden><i></i></div><button class="act up" type="button" hidden>\uC810\uD504</button><button class="act dash" type="button" hidden>\uB3CC\uC9C4</button><div class="wait"><span role="status">\uBCF8\uC0AC\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC911</span><progress max="1" value="0"></progress></div><div class="bar"><button class="spot" type="button" hidden>\uB2E4\uB978 \uC790\uB9AC</button><button class="out" type="button">\uAE30\uCCB4\uB85C \uB3CC\uC544\uAC00\uAE30</button></div>`;let d=O=>h.querySelector(O),o=d("canvas"),_=d("progress"),v=d(".say"),u=d(".pad"),L=(O,K,nt,bt={})=>O.addEventListener(K,nt,{...bt,signal:f.signal}),P=null,y=null,D=null,w=null,S=null,T=0,x=!1,g=1,M=0,I=0;function A(){if(x)return null;x=!0,f.abort(),cancelAnimationFrame(T),clearTimeout(I);let O=null;if(P){O=P.getContext();try{P.setAnimationLoop(null),P.dispose()}catch{}try{P.forceContextLoss()}catch{}}return w&&w.close().catch(()=>{}),o.width=o.height=1,h.remove(),P=y=D=w=S=null,O}for(let O of["pointerdown","pointermove","pointerup","mousedown","mousemove","mouseup","touchstart","touchmove","touchend","wheel","click"])h.addEventListener(O,K=>K.stopPropagation());i.appendChild(h),a({close:A}),L(d(".out"),"click",()=>l());let C=22e6,z=0,F=O=>{z+=O,_.value=Math.min(.97,z/C)};async function k(O){let K=await fetch(m+O+p,{signal:f.signal});if(!K.ok)throw new Error(O+" "+K.status);if(!K.body){let Mt=await K.arrayBuffer();return F(Mt.byteLength),Mt}let nt=K.body.getReader(),bt=[],vt=0;for(;;){let{done:Mt,value:Et}=await nt.read();if(Mt)break;bt.push(Et),vt+=Et.length,F(Et.length)}let _t=new Uint8Array(vt),Dt=0;for(let Mt of bt)_t.set(Mt,Dt),Dt+=Mt.length;return _t.buffer}let N=async O=>new Response(new Blob([O]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer(),Y=[Promise.resolve(),Promise.resolve()],B=0,rt={bytes:async O=>N(await k(O)),json:async O=>JSON.parse(new TextDecoder().decode(await N(await k(O.replace(".dat","-data.bin"))))),async pixels(O){let K=await k(O),nt=B++%Y.length,bt=Y[nt].then(async()=>{let vt=await createImageBitmap(new Blob([K],{type:O.endsWith("png")?"image/png":"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),_t=document.createElement("canvas");_t.width=vt.width,_t.height=vt.height;let Dt=_t.getContext("2d",{willReadFrequently:!0});Dt.drawImage(vt,0,0),vt.close();let Mt=Dt.getImageData(0,0,_t.width,_t.height),Et={width:Mt.width,height:Mt.height,data:new Uint8Array(Mt.data.buffer)};return _t.width=_t.height=0,Et});return Y[nt]=bt.catch(()=>{}),bt}},ot={x:0,y:0,up:!1,dash:!1,slow:!1},ut=new Set,G={up:!1,dash:!1},j={id:null,x0:0,y0:0,x:0,y:0},H={id:null,x:0,y:0},V=[0,0],Q={up:!1,dash:!1};L(window,"keydown",O=>{if(O.code==="Escape"||O.code==="KeyU"){O.repeat||l();return}ut.add(O.code),/Arrow|Space/.test(O.code)&&O.preventDefault()}),L(window,"keyup",O=>ut.delete(O.code)),L(window,"blur",()=>ut.clear()),L(o,"pointerdown",O=>{w&&w.state!=="running"&&w.resume().catch(()=>{}),o.setPointerCapture(O.pointerId),O.pointerType!=="mouse"&&O.clientX<innerWidth*.42&&j.id===null?(Object.assign(j,{id:O.pointerId,x0:O.clientX,y0:O.clientY,x:0,y:0}),u.hidden=!1,u.style.left=O.clientX+"px",u.style.top=O.clientY+"px",u.firstChild.style.transform=""):H.id===null&&Object.assign(H,{id:O.pointerId,x:O.clientX,y:O.clientY})}),L(o,"pointermove",O=>{if(O.pointerId===j.id){let K=(O.clientX-j.x0)/52,nt=(O.clientY-j.y0)/52,bt=Math.hypot(K,nt);bt>1&&(K/=bt,nt/=bt),j.x=K,j.y=-nt,u.firstChild.style.transform=`translate(${K*40}px,${nt*40}px)`}else if(O.pointerId===H.id){let K=O.pointerType==="mouse"?.0042:.0062;V[0]-=(O.clientX-H.x)*K,V[1]+=(O.clientY-H.y)*K,H.x=O.clientX,H.y=O.clientY}});for(let O of["pointerup","pointercancel"])L(o,O,K=>{K.pointerId===j.id&&(j.id=null,j.x=j.y=0,u.hidden=!0),K.pointerId===H.id&&(H.id=null)});for(let O of["up","dash"]){let K=d(".act."+O);L(K,"pointerdown",nt=>{nt.preventDefault(),K.setPointerCapture(nt.pointerId),Q[O]=!0,K.classList.add("on")});for(let nt of["pointerup","pointercancel","lostpointercapture"])L(K,nt,()=>{Q[O]=!1,K.classList.remove("on")})}L(h,"contextmenu",O=>O.preventDefault());function at(O){let K=(...Mt)=>Mt.some(Et=>ut.has(Et)),nt=[...navigator.getGamepads?.()||[]].find(Boolean),bt=Mt=>Math.abs(Mt)<.14?0:Mt,vt=(K("KeyD","ArrowRight")?1:0)-(K("KeyA","ArrowLeft")?1:0)+j.x,_t=(K("KeyW","ArrowUp")?1:0)-(K("KeyS","ArrowDown")?1:0)+j.y;G.up=G.dash=!1,nt&&(vt+=bt(nt.axes[0]||0),_t-=bt(nt.axes[1]||0),V[0]-=bt(nt.axes[2]||0)*O*2.6,V[1]+=bt(nt.axes[3]||0)*O*1.8,G.up=!!nt.buttons[0]?.pressed,G.dash=!!nt.buttons[1]?.pressed||!!nt.buttons[7]?.pressed);let Dt=Math.hypot(vt,_t);Dt>1&&(vt/=Dt,_t/=Dt),ot.x=vt,ot.y=_t,ot.up=K("Space")||Q.up||G.up,ot.dash=K("ShiftLeft","ShiftRight")||Q.dash||G.dash,ot.slow=K("ControlLeft","KeyC")}let ht=n&&s&&s.afoot?s:null;if(n&&!ht)try{w=new(window.AudioContext||window.webkitAudioContext);let O=w.createGain();O.gain.value=.35,O.connect(w.destination),S={ac:w,bus:O,noise(K){let nt=w.createBuffer(1,w.sampleRate*2,w.sampleRate),bt=nt.getChannelData(0),vt=0;for(let _t=0;_t<bt.length;_t++){let Dt=Math.random()*2-1;vt=(vt+.02*Dt)/1.02,bt[_t]=K?vt*3.5:Dt}return nt}},w.resume().catch(()=>{})}catch{S=null}let St=()=>{if(!P||!y)return;let O=g*Math.min(devicePixelRatio||1,y.Q.dpr);P.setPixelRatio(1),P.setSize(Math.max(2,Math.round(innerWidth*O)),Math.max(2,Math.round(innerHeight*O)),!1),y.post.size(P.domElement.width,P.domElement.height)};if(P=new Ur({canvas:o,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),P.outputColorSpace=oi,P.toneMapping=bn,P.info.autoReset=!1,L(o,"webglcontextlost",O=>{O.preventDefault(),l("\uADF8\uB798\uD53D \uBA54\uBAA8\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}),y=await uh({renderer:P,load:rt,quality:t?"low":"mid",hour:e}),x)return null;let tt=yh(ht?{rig:ht.afoot,real:ht.real}:{rig:()=>S}),Z=await xh({D:y,load:rt,input:ot,snd:tt});if(x)return null;D=Z,D.put(...ta[e][0]),St(),L(window,"resize",St),d(".wait").remove(),d(".spot").hidden=!1,L(d(".spot"),"click",()=>{M=(M+1)%ta[e].length,D.put(...ta[e][M]),document.activeElement&&document.activeElement.blur()}),t&&(d(".act.up").hidden=d(".act.dash").hidden=!1),v.innerHTML=mg(t),v.hidden=!1,I=setTimeout(()=>{v.style.opacity=0},8e3);let R=[],ct=performance.now(),J=0,q=0,lt=0,At=1,ft=O=>[...O].sort((K,nt)=>K-nt)[O.length>>1];function E(O){if(q+=O,R.push(O*1e3),R.length>50&&R.shift(),q<.9||R.length<24)return;let K=ft(R);K>23?(lt=0,g>.58?(g=Math.max(.56,g*Math.min(.92,Math.sqrt(19/K))),At=Math.max(.56,g*1.02),St()):y.plants.reach>.4&&(y.plants.reach*=.85,y.plants.thin=Math.max(.4,y.plants.thin*.85),y.people.reach[3]*=.9,y.plants.reach<.55&&(y.grass.visible=!1)),q=0,R.length=0):K<17.6?(lt+=q,q=0,lt>6&&g<At*.98&&(g=Math.min(At,g*1.08),St(),lt=0),lt>40&&(At=Math.min(1,At*1.1),lt=7)):q=0}let b=0;function W(O){if(x)return;T=requestAnimationFrame(W);let K=(O-ct)/1e3;if(ct=O,K>.5||K<=0)return;let nt=Math.min(.05,K);J+=nt;try{at(nt),(V[0]||V[1])&&(D.look(V[0],V[1]),V[0]=V[1]=0);let bt=D.step(nt,innerHeight>innerWidth,innerWidth/innerHeight);ht&&ht.here(pg(D.S.p.x,D.S.p.z,y.data.hall)),tt.jets(Math.min(1,D.S.jet[0]*.8+D.S.jet[1]*.3+D.S.boost*.5)),P.info.reset(),y.frame(bt,J,nt),E(K),b=0}catch(bt){++b===1&&console.warn("hq",bt),b>20&&l("\uD654\uBA74 \uC624\uB958\uB85C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}}return T=requestAnimationFrame(W),{get stats(){return y&&{tris:y.tris,calls:y.calls,memory:y.memory(),scale:g}},get walk(){return D}}}export{mg as hints,Mv as openPlace,pg as soundAt};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
