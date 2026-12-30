var ic="170";var Lh=0,Pc=1,Uh=2;var Il=1,Dh=2,Yn=3,vi=0,nn=1,me=2,gi=0,fs=1,xn=2,Ic=3,Lc=4,Cs=5,$n=100,Fh=101,Nh=102,zh=103,Oh=104,sc=200,$r=201,Bh=202,kh=203,Wa=204,gs=205,Hh=206,Vh=207,rc=208,Gh=209,Wh=210,qh=211,Xh=212,Yh=213,$h=214,qa=0,Xa=1,Ya=2,xi=3,$a=4,Za=5,Ka=6,Ja=7,Ll=0,Zh=1,Kh=2,zn=0,Jh=1,jh=2,Qh=3,tu=4,eu=5,nu=6,iu=7;var Ul=300,vs=301,xs=302,ja=303,Qa=304,Zr=306,jn=1e3,Di=1001,to=1002,Ke=1003,su=1004;var ir=1005;var Ee=1006,da=1007;var Ze=1008;var Qn=1009,Dl=1010,Fl=1011,qs=1012,ac=1013,Rn=1014,An=1015,fn=1016,oc=1017,cc=1018,ys=1020,Nl=35902,zl=1021,Kr=1022,Fe=1023,Ol=1024,Bl=1025,ds=1026,_s=1027,Js=1028,lc=1029,kl=1030,hc=1031;var uc=1033,Rr=33776,Cr=33777,Pr=33778,Ir=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,co=37808,lo=37809,ho=37810,uo=37811,fo=37812,po=37813,mo=37814,go=37815,vo=37816,xo=37817,yo=37818,_o=37819,Mo=37820,bo=37821,Lr=36492,wo=36494,So=36495,Hl=36283,Eo=36284,To=36285,Ao=36286;var Ur=2300,Ro=2301,pa=2302,Uc=2400,Dc=2401,Fc=2402;var ru=3200,au=3201;var ou=0,cu=1,mi="",vn="srgb",bi="srgb-linear",Jr="linear",xe="srgb";var Ki=7680;var Nc=519,lu=512,hu=513,uu=514,jr=515,fu=516,du=517,pu=518,mu=519,zc=35044,dn=35048;var Re="300 es",Kn=2e3,Dr=2001,yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,Vs=Math.PI/180,Xs=180/Math.PI;function Ps(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function fc(i,t){return(i%t+t)%t}function gu(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function vu(i,t,e){return i!==t?(e-i)/(t-i):0}function Gs(i,t,e){return(1-e)*i+e*t}function xu(i,t,e,n){return Gs(i,t,1-Math.exp(-e*n))}function yu(i,t=1){return t-Math.abs(fc(i,t*2)-t)}function _u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Mu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wu(i,t){return i+Math.random()*(t-i)}function Su(i){return i*(.5-Math.random())}function Eu(i){i!==void 0&&(Oc=i);let t=Oc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tu(i){return i*Vs}function Au(i){return i*Xs}function Ru(i){return(i&i-1)===0&&i!==0}function Cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Pu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Iu(i,t,e,n,s){let r=Math.cos,c=Math.sin,o=r(e/2),l=c(e/2),h=r((t+n)/2),u=c((t+n)/2),d=r((t-n)/2),p=c((t-n)/2),m=r((n-t)/2),a=c((n-t)/2);switch(s){case"XYX":i.set(o*u,l*d,l*p,o*h);break;case"YZY":i.set(l*p,o*u,l*d,o*h);break;case"ZXZ":i.set(l*d,l*p,o*u,o*h);break;case"XZX":i.set(o*u,l*a,l*m,o*h);break;case"YXY":i.set(l*m,o*u,l*a,o*h);break;case"ZYZ":i.set(l*a,l*m,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function hs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qr={DEG2RAD:Vs,RAD2DEG:Xs,generateUUID:Ps,clamp:ke,euclideanModulo:fc,mapLinear:gu,inverseLerp:vu,lerp:Gs,damp:xu,pingpong:yu,smoothstep:_u,smootherstep:Mu,randInt:bu,randFloat:wu,randFloatSpread:Su,seededRandom:Eu,degToRad:Tu,radToDeg:Au,isPowerOfTwo:Ru,ceilPowerOfTwo:Cu,floorPowerOfTwo:Pu,setQuaternionFromProperEuler:Iu,normalize:Ye,denormalize:hs},ee=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,c=this.y-t.y;return this.x=r*n-c*s+t.x,this.y=r*s+c*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qt=class i{constructor(t,e,n,s,r,c,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,o,l,h)}set(t,e,n,s,r,c,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=c,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],o=n[3],l=n[6],h=n[1],u=n[4],d=n[7],p=n[2],m=n[5],a=n[8],_=s[0],v=s[3],f=s[6],U=s[1],C=s[4],x=s[7],D=s[2],E=s[5],w=s[8];return r[0]=c*_+o*U+l*D,r[3]=c*v+o*C+l*E,r[6]=c*f+o*x+l*w,r[1]=h*_+u*U+d*D,r[4]=h*v+u*C+d*E,r[7]=h*f+u*x+d*w,r[2]=p*_+m*U+a*D,r[5]=p*v+m*C+a*E,r[8]=p*f+m*x+a*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*c*u-e*o*h-n*r*u+n*o*l+s*r*h-s*c*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=u*c-o*h,p=o*l-u*r,m=h*r-c*l,a=e*d+n*p+s*m;if(a===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/a;return t[0]=d*_,t[1]=(s*h-u*n)*_,t[2]=(o*n-s*c)*_,t[3]=p*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=m*_,t[7]=(n*l-h*e)*_,t[8]=(c*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,c,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*c+h*o)+c+t,-s*h,s*l,-s*(-h*c+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ma.makeScale(t,e)),this}rotate(t){return this.premultiply(ma.makeRotation(-t)),this}translate(t,e){return this.premultiply(ma.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ma=new Qt;function Vl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=Fr("canvas");return i.style.display="block",i}var Bc={};function ks(i){i in Bc||(Bc[i]=!0,console.warn(i))}function Uu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Du(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Fu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(i.r=Jn(i.r),i.g=Jn(i.g),i.b=Jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(i.r=ps(i.r),i.g=ps(i.g),i.b=ps(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?Jr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ps(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var kc=[.64,.33,.3,.6,.15,.06],Hc=[.2126,.7152,.0722],Vc=[.3127,.329],Gc=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[bi]:{primaries:kc,whitePoint:Vc,transfer:Jr,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Hc,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:kc,whitePoint:Vc,transfer:xe,toXYZ:Gc,fromXYZ:Wc,luminanceCoefficients:Hc,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}});var Ji,Co=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=Fr("canvas")),Ji.width=t.width,Ji.height=t.height;let n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=Jn(r[c]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Jn(e[n]/255)*255):e[n]=Jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Nu=0,Nr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Ps(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,o=s.length;c<o;c++)s[c].isDataTexture?r.push(ga(s[c].image)):r.push(ga(s[c]))}else r=ga(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ga(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zu=0,hn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Di,s=Di,r=Ee,c=Ze,o=Fe,l=Qn,h=i.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zu++}),this.uuid=Ps(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ul)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case jn:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case jn:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Ul;hn.DEFAULT_ANISOTROPY=1;var ie=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,c=t.elements;return this.x=c[0]*e+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*e+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*e+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*e+c[7]*n+c[11]*s+c[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],u=l[4],d=l[8],p=l[1],m=l[5],a=l[9],_=l[2],v=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(d-_)<.01&&Math.abs(a-v)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+_)<.1&&Math.abs(a+v)<.1&&Math.abs(h+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(h+1)/2,x=(m+1)/2,D=(f+1)/2,E=(u+p)/4,w=(d+_)/4,A=(a+v)/4;return C>x&&C>D?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=E/n,r=w/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=w/r,s=A/r),this.set(n,s,r,e),this}let U=Math.sqrt((v-a)*(v-a)+(d-_)*(d-_)+(p-u)*(p-u));return Math.abs(U)<.001&&(U=1),this.x=(v-a)/U,this.y=(d-_)/U,this.z=(p-u)/U,this.w=Math.acos((h+m+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Po=class extends yi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ee,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let c=n.count;for(let o=0;o<c;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Nr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},He=class extends Po{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fi=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ys=class extends hn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var se=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,c,o){let l=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],p=r[c+0],m=r[c+1],a=r[c+2],_=r[c+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=a,t[e+3]=_;return}if(d!==_||l!==p||h!==m||u!==a){let v=1-o,f=l*p+h*m+u*a+d*_,U=f>=0?1:-1,C=1-f*f;if(C>Number.EPSILON){let D=Math.sqrt(C),E=Math.atan2(D,f*U);v=Math.sin(v*E)/D,o=Math.sin(o*E)/D}let x=o*U;if(l=l*v+p*x,h=h*v+m*x,u=u*v+a*x,d=d*v+_*x,v===1-o){let D=1/Math.sqrt(l*l+h*h+u*u+d*d);l*=D,h*=D,u*=D,d*=D}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,c){let o=n[s],l=n[s+1],h=n[s+2],u=n[s+3],d=r[c],p=r[c+1],m=r[c+2],a=r[c+3];return t[e]=o*a+u*d+l*m-h*p,t[e+1]=l*a+u*p+h*d-o*m,t[e+2]=h*a+u*m+o*p-l*d,t[e+3]=u*a-o*d-l*p-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,c=t._order,o=Math.cos,l=Math.sin,h=o(n/2),u=o(s/2),d=o(r/2),p=l(n/2),m=l(s/2),a=l(r/2);switch(c){case"XYZ":this._x=p*u*d+h*m*a,this._y=h*m*d-p*u*a,this._z=h*u*a+p*m*d,this._w=h*u*d-p*m*a;break;case"YXZ":this._x=p*u*d+h*m*a,this._y=h*m*d-p*u*a,this._z=h*u*a-p*m*d,this._w=h*u*d+p*m*a;break;case"ZXY":this._x=p*u*d-h*m*a,this._y=h*m*d+p*u*a,this._z=h*u*a+p*m*d,this._w=h*u*d-p*m*a;break;case"ZYX":this._x=p*u*d-h*m*a,this._y=h*m*d+p*u*a,this._z=h*u*a-p*m*d,this._w=h*u*d+p*m*a;break;case"YZX":this._x=p*u*d+h*m*a,this._y=h*m*d+p*u*a,this._z=h*u*a-p*m*d,this._w=h*u*d-p*m*a;break;case"XZY":this._x=p*u*d-h*m*a,this._y=h*m*d-p*u*a,this._z=h*u*a+p*m*d,this._w=h*u*d+p*m*a;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],c=e[1],o=e[5],l=e[9],h=e[2],u=e[6],d=e[10],p=n+o+d;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-h)*m,this._z=(c-s)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(u-l)/m,this._x=.25*m,this._y=(s+c)/m,this._z=(r+h)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(r-h)/m,this._x=(s+c)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(c-s)/m,this._x=(r+h)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,c=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=n*u+c*o+s*h-r*l,this._y=s*u+c*l+r*o-n*h,this._z=r*u+c*h+n*l-s*o,this._w=c*u-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,c=this._w,o=c*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-e;return this._w=m*c+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,p=Math.sin(e*u)/h;return this._w=c*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,c=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,c=t.y,o=t.z,l=t.w,h=2*(c*s-o*n),u=2*(o*e-r*s),d=2*(r*n-c*e);return this.x=e+l*h+c*d-o*u,this.y=n+l*u+o*h-r*d,this.z=s+l*d+r*u-c*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,c=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*c-n*l,this.z=n*o-s*c,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return va.copy(this).projectOnVector(t),this.sub(va)}reflect(t){return this.sub(va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},va=new q,qc=new se,Ni=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let c=0,o=r.count;c<o;c++)t.isMesh===!0?t.getVertexPosition(c,wn):wn.fromBufferAttribute(r,c),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}let s=t.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),rr.subVectors(this.max,Ns),ji.subVectors(t.a,Ns),Qi.subVectors(t.b,Ns),ts.subVectors(t.c,Ns),li.subVectors(Qi,ji),hi.subVectors(ts,Qi),Ei.subVectors(ji,ts);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-Ei.z,Ei.y,li.z,0,-li.x,hi.z,0,-hi.x,Ei.z,0,-Ei.x,-li.y,li.x,0,-hi.y,hi.x,0,-Ei.y,Ei.x,0];return!xa(e,ji,Qi,ts,rr)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,ji,Qi,ts,rr))?!1:(ar.crossVectors(li,hi),e=[ar.x,ar.y,ar.z],xa(e,ji,Qi,ts,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Vn=[new q,new q,new q,new q,new q,new q,new q,new q],wn=new q,sr=new Ni,ji=new q,Qi=new q,ts=new q,li=new q,hi=new q,Ei=new q,Ns=new q,rr=new q,ar=new q,Ti=new q;function xa(i,t,e,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),h=e.dot(Ti),u=n.dot(Ti);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var Ou=new Ni,zs=new q,ya=new q,yn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ou.setFromPoints(t).getCenter(n);let s=0;for(let r=0,c=t.length;r<c;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(ya)),this.expandByPoint(zs.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new q,_a=new q,or=new q,ui=new q,Ma=new q,cr=new q,ba=new q,zr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),or.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(_a);let r=t.distanceTo(e)*.5,c=-this.direction.dot(or),o=ui.dot(this.direction),l=-ui.dot(or),h=ui.lengthSq(),u=Math.abs(1-c*c),d,p,m,a;if(u>0)if(d=c*l-o,p=c*o-l,a=r*u,d>=0)if(p>=-a)if(p<=a){let _=1/u;d*=_,p*=_,m=d*(d+c*p+2*o)+p*(c*d+p+2*l)+h}else p=r,d=Math.max(0,-(c*p+o)),m=-d*d+p*(p+2*l)+h;else p=-r,d=Math.max(0,-(c*p+o)),m=-d*d+p*(p+2*l)+h;else p<=-a?(d=Math.max(0,-(-c*r+o)),p=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+h):p<=a?(d=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+h):(d=Math.max(0,-(c*r+o)),p=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+p*(p+2*l)+h);else p=c>0?-r:r,d=Math.max(0,-(c*p+o)),m=-d*d+p*(p+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_a).addScaledVector(or,p),m}intersectSphere(t,e){Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),s=Gn.dot(Gn)-n*n,r=t.radius*t.radius;if(s>r)return null;let c=Math.sqrt(r-s),o=n-c,l=n+c;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,c,o,l,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(t.min.x-p.x)*h,s=(t.max.x-p.x)*h):(n=(t.max.x-p.x)*h,s=(t.min.x-p.x)*h),u>=0?(r=(t.min.y-p.y)*u,c=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,c=(t.min.y-p.y)*u),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),d>=0?(o=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(o=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,s,r){Ma.subVectors(e,t),cr.subVectors(n,t),ba.crossVectors(Ma,cr);let c=this.direction.dot(ba),o;if(c>0){if(s)return null;o=1}else if(c<0)o=-1,c=-c;else return null;ui.subVectors(this.origin,t);let l=o*this.direction.dot(cr.crossVectors(ui,cr));if(l<0)return null;let h=o*this.direction.dot(Ma.cross(ui));if(h<0||l+h>c)return null;let u=-o*ui.dot(ba);return u<0?null:this.at(u/c,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class i{constructor(t,e,n,s,r,c,o,l,h,u,d,p,m,a,_,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,c,o,l,h,u,d,p,m,a,_,v)}set(t,e,n,s,r,c,o,l,h,u,d,p,m,a,_,v){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=c,f[9]=o,f[13]=l,f[2]=h,f[6]=u,f[10]=d,f[14]=p,f[3]=m,f[7]=a,f[11]=_,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),c=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*c,e[9]=n[9]*c,e[10]=n[10]*c,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,c=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=c*u,m=c*d,a=o*u,_=o*d;e[0]=l*u,e[4]=-l*d,e[8]=h,e[1]=m+a*h,e[5]=p-_*h,e[9]=-o*l,e[2]=_-p*h,e[6]=a+m*h,e[10]=c*l}else if(t.order==="YXZ"){let p=l*u,m=l*d,a=h*u,_=h*d;e[0]=p+_*o,e[4]=a*o-m,e[8]=c*h,e[1]=c*d,e[5]=c*u,e[9]=-o,e[2]=m*o-a,e[6]=_+p*o,e[10]=c*l}else if(t.order==="ZXY"){let p=l*u,m=l*d,a=h*u,_=h*d;e[0]=p-_*o,e[4]=-c*d,e[8]=a+m*o,e[1]=m+a*o,e[5]=c*u,e[9]=_-p*o,e[2]=-c*h,e[6]=o,e[10]=c*l}else if(t.order==="ZYX"){let p=c*u,m=c*d,a=o*u,_=o*d;e[0]=l*u,e[4]=a*h-m,e[8]=p*h+_,e[1]=l*d,e[5]=_*h+p,e[9]=m*h-a,e[2]=-h,e[6]=o*l,e[10]=c*l}else if(t.order==="YZX"){let p=c*l,m=c*h,a=o*l,_=o*h;e[0]=l*u,e[4]=_-p*d,e[8]=a*d+m,e[1]=d,e[5]=c*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*d+a,e[10]=p-_*d}else if(t.order==="XZY"){let p=c*l,m=c*h,a=o*l,_=o*h;e[0]=l*u,e[4]=-d,e[8]=h*u,e[1]=p*d+_,e[5]=c*u,e[9]=m*d-a,e[2]=a*d-m,e[6]=o*u,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bu,t,ku)}lookAt(t,e,n){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),fi.crossVectors(n,cn),fi.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),fi.crossVectors(n,cn)),fi.normalize(),lr.crossVectors(cn,fi),s[0]=fi.x,s[4]=lr.x,s[8]=cn.x,s[1]=fi.y,s[5]=lr.y,s[9]=cn.y,s[2]=fi.z,s[6]=lr.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,c=n[0],o=n[4],l=n[8],h=n[12],u=n[1],d=n[5],p=n[9],m=n[13],a=n[2],_=n[6],v=n[10],f=n[14],U=n[3],C=n[7],x=n[11],D=n[15],E=s[0],w=s[4],A=s[8],y=s[12],g=s[1],M=s[5],I=s[9],P=s[13],R=s[2],O=s[6],F=s[10],V=s[14],z=s[3],Q=s[7],B=s[11],st=s[15];return r[0]=c*E+o*g+l*R+h*z,r[4]=c*w+o*M+l*O+h*Q,r[8]=c*A+o*I+l*F+h*B,r[12]=c*y+o*P+l*V+h*st,r[1]=u*E+d*g+p*R+m*z,r[5]=u*w+d*M+p*O+m*Q,r[9]=u*A+d*I+p*F+m*B,r[13]=u*y+d*P+p*V+m*st,r[2]=a*E+_*g+v*R+f*z,r[6]=a*w+_*M+v*O+f*Q,r[10]=a*A+_*I+v*F+f*B,r[14]=a*y+_*P+v*V+f*st,r[3]=U*E+C*g+x*R+D*z,r[7]=U*w+C*M+x*O+D*Q,r[11]=U*A+C*I+x*F+D*B,r[15]=U*y+C*P+x*V+D*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],c=t[1],o=t[5],l=t[9],h=t[13],u=t[2],d=t[6],p=t[10],m=t[14],a=t[3],_=t[7],v=t[11],f=t[15];return a*(+r*l*d-s*h*d-r*o*p+n*h*p+s*o*m-n*l*m)+_*(+e*l*m-e*h*p+r*c*p-s*c*m+s*h*u-r*l*u)+v*(+e*h*d-e*o*m-r*c*d+n*c*m+r*o*u-n*h*u)+f*(-s*o*u-e*l*d+e*o*p+s*c*d-n*c*p+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],c=t[4],o=t[5],l=t[6],h=t[7],u=t[8],d=t[9],p=t[10],m=t[11],a=t[12],_=t[13],v=t[14],f=t[15],U=d*v*h-_*p*h+_*l*m-o*v*m-d*l*f+o*p*f,C=a*p*h-u*v*h-a*l*m+c*v*m+u*l*f-c*p*f,x=u*_*h-a*d*h+a*o*m-c*_*m-u*o*f+c*d*f,D=a*d*l-u*_*l-a*o*p+c*_*p+u*o*v-c*d*v,E=e*U+n*C+s*x+r*D;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=U*w,t[1]=(_*p*r-d*v*r-_*s*m+n*v*m+d*s*f-n*p*f)*w,t[2]=(o*v*r-_*l*r+_*s*h-n*v*h-o*s*f+n*l*f)*w,t[3]=(d*l*r-o*p*r-d*s*h+n*p*h+o*s*m-n*l*m)*w,t[4]=C*w,t[5]=(u*v*r-a*p*r+a*s*m-e*v*m-u*s*f+e*p*f)*w,t[6]=(a*l*r-c*v*r-a*s*h+e*v*h+c*s*f-e*l*f)*w,t[7]=(c*p*r-u*l*r+u*s*h-e*p*h-c*s*m+e*l*m)*w,t[8]=x*w,t[9]=(a*d*r-u*_*r-a*n*m+e*_*m+u*n*f-e*d*f)*w,t[10]=(c*_*r-a*o*r+a*n*h-e*_*h-c*n*f+e*o*f)*w,t[11]=(u*o*r-c*d*r-u*n*h+e*d*h+c*n*m-e*o*m)*w,t[12]=D*w,t[13]=(u*_*s-a*d*s+a*n*p-e*_*p-u*n*v+e*d*v)*w,t[14]=(a*o*s-c*_*s-a*n*l+e*_*l+c*n*v-e*o*v)*w,t[15]=(c*d*s-u*o*s+u*n*l-e*d*l-c*n*p+e*o*p)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,c=t.x,o=t.y,l=t.z,h=r*c,u=r*o;return this.set(h*c+n,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+n,u*l-s*c,0,h*l-s*o,u*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,c){return this.set(1,n,r,0,t,1,c,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,c=e._y,o=e._z,l=e._w,h=r+r,u=c+c,d=o+o,p=r*h,m=r*u,a=r*d,_=c*u,v=c*d,f=o*d,U=l*h,C=l*u,x=l*d,D=n.x,E=n.y,w=n.z;return s[0]=(1-(_+f))*D,s[1]=(m+x)*D,s[2]=(a-C)*D,s[3]=0,s[4]=(m-x)*E,s[5]=(1-(p+f))*E,s[6]=(v+U)*E,s[7]=0,s[8]=(a+C)*w,s[9]=(v-U)*w,s[10]=(1-(p+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=es.set(s[0],s[1],s[2]).length(),c=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);let h=1/r,u=1/c,d=1/o;return Sn.elements[0]*=h,Sn.elements[1]*=h,Sn.elements[2]*=h,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=d,Sn.elements[9]*=d,Sn.elements[10]*=d,e.setFromRotationMatrix(Sn),n.x=r,n.y=c,n.z=o,this}makePerspective(t,e,n,s,r,c,o=Kn){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),m,a;if(o===Kn)m=-(c+r)/(c-r),a=-2*c*r/(c-r);else if(o===Dr)m=-c/(c-r),a=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=a,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,c,o=Kn){let l=this.elements,h=1/(e-t),u=1/(n-s),d=1/(c-r),p=(e+t)*h,m=(n+s)*u,a,_;if(o===Kn)a=(c+r)*d,_=-2*d;else if(o===Dr)a=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-a,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},es=new q,Sn=new qt,Bu=new q(0,0,0),ku=new q(1,1,1),fi=new q,lr=new q,cn=new q,Xc=new qt,Yc=new se,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],c=s[4],o=s[8],l=s[1],h=s[5],u=s[9],d=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yc.setFromEuler(this),this.setFromQuaternion(Yc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hu=0,$c=new q,ns=new se,Wn=new qt,hr=new q,Os=new q,Vu=new q,Gu=new se,Zc=new q(1,0,0),Kc=new q(0,1,0),Jc=new q(0,0,1),jc={type:"added"},Wu={type:"removed"},is={type:"childadded",child:null},wa={type:"childremoved",child:null},un=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hu++}),this.uuid=Ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new qe,n=new se,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function c(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Qt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Kc,t)}rotateZ(t){return this.rotateOnAxis(Jc,t)}translateOnAxis(t,e){return $c.copy(t).applyQuaternion(this.quaternion),this.position.add($c.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Kc,t)}translateZ(t){return this.translateOnAxis(Jc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Os,hr,this.up):Wn.lookAt(hr,Os,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Wn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wu),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(t,e);if(c!==void 0)return c}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,Vu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,Gu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=c(t.geometries),l=c(t.materials),h=c(t.textures),u=c(t.images),d=c(t.shapes),p=c(t.skeletons),m=c(t.animations),a=c(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),a.length>0&&(n.nodes=a)}return n.object=s,n;function c(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};un.DEFAULT_UP=new q(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var En=new q,qn=new q,Sa=new q,Xn=new q,ss=new q,rs=new q,Qc=new q,Ea=new q,Ta=new q,Aa=new q,Ra=new ie,Ca=new ie,Pa=new ie,Li=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),qn.subVectors(n,e),Sa.subVectors(t,e);let c=En.dot(En),o=En.dot(qn),l=En.dot(Sa),h=qn.dot(qn),u=qn.dot(Sa),d=c*h-o*o;if(d===0)return r.set(0,0,0),null;let p=1/d,m=(h*l-o*u)*p,a=(c*u-o*l)*p;return r.set(1-m-a,a,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,s,r,c,o,l){return this.getBarycoord(t,e,n,s,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(c,Xn.y),l.addScaledVector(o,Xn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,c){return Ra.setScalar(0),Ca.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(t,e),Ca.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,s),c.setScalar(0),c.addScaledVector(Ra,r.x),c.addScaledVector(Ca,r.y),c.addScaledVector(Pa,r.z),c}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),qn.subVectors(t,e),En.cross(qn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,c,o;ss.subVectors(s,n),rs.subVectors(r,n),Ea.subVectors(t,n);let l=ss.dot(Ea),h=rs.dot(Ea);if(l<=0&&h<=0)return e.copy(n);Ta.subVectors(t,s);let u=ss.dot(Ta),d=rs.dot(Ta);if(u>=0&&d<=u)return e.copy(s);let p=l*d-u*h;if(p<=0&&l>=0&&u<=0)return c=l/(l-u),e.copy(n).addScaledVector(ss,c);Aa.subVectors(t,r);let m=ss.dot(Aa),a=rs.dot(Aa);if(a>=0&&m<=a)return e.copy(r);let _=m*h-l*a;if(_<=0&&h>=0&&a<=0)return o=h/(h-a),e.copy(n).addScaledVector(rs,o);let v=u*a-m*d;if(v<=0&&d-u>=0&&m-a>=0)return Qc.subVectors(r,s),o=(d-u)/(d-u+(m-a)),e.copy(s).addScaledVector(Qc,o);let f=1/(v+_+p);return c=_*f,o=p*f,e.copy(n).addScaledVector(ss,c).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Gl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Ia(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var he=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=vn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=fc(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,c=2*n-r;this.r=Ia(c,r,t+1/3),this.g=Ia(c,r,t),this.b=Ia(c,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=vn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,c=s[1],o=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(c===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=vn){let n=Gl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Jn(t.r),this.g=Jn(t.g),this.b=Jn(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vn){return le.fromWorkingColorSpace(We.copy(this),t),Math.round(ke(We.r*255,0,255))*65536+Math.round(ke(We.g*255,0,255))*256+Math.round(ke(We.b*255,0,255))}getHexString(t=vn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,c=Math.max(n,s,r),o=Math.min(n,s,r),l,h,u=(o+c)/2;if(o===c)l=0,h=0;else{let d=c-o;switch(h=u<=.5?d/(c+o):d/(2-c-o),c){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=vn){le.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==vn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(ur);let n=Gs(di.h,ur.h,e),s=Gs(di.s,ur.s,e),r=Gs(di.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new he;he.NAMES=Gl;var qu=0,zi=class extends yi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Ps(),this.name="",this.blending=fs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=gs,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new he(0,0,0),this.blendAlpha=0,this.depthFunc=xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wa&&(n.blendSrc=this.blendSrc),this.blendDst!==gs&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}if(e){let r=s(t.textures),c=s(t.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Br=class extends zi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new he(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Ll,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zn=Xu();function Xu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let h=l-127;h<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):h<-14?(n[l]=1024>>-h-14,n[l|256]=1024>>-h-14|32768,s[l]=-h-1,s[l|256]=-h-1):h<=15?(n[l]=h+15<<10,n[l|256]=h+15<<10|32768,s[l]=13,s[l|256]=13):h<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),c=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let h=l<<13,u=0;for(;!(h&8388608);)h<<=1,u-=8388608;h&=-8388609,u+=947912704,r[l]=h|u}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)c[l]=l<<23;c[31]=1199570944,c[32]=2147483648;for(let l=33;l<63;++l)c[l]=2147483648+(l-32<<23);c[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:c,offsetTable:o}}function Yu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ke(i,-65504,65504),Zn.floatView[0]=i;let t=Zn.uint32View[0],e=t>>23&511;return Zn.baseTable[e]+((t&8388607)>>Zn.shiftTable[e])}function $u(i){let t=i>>10;return Zn.uint32View[0]=Zn.mantissaTable[Zn.offsetTable[t]+(i&1023)]+Zn.exponentTable[t],Zn.floatView[0]}var Wl={toHalfFloat:Yu,fromHalfFloat:$u},De=new q,fr=new ee,Jt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fr.fromBufferAttribute(this,e),fr.applyMatrix3(t),this.setXY(e,fr.x,fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zc&&(t.usage=this.usage),t}};var kr=class extends Jt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Hr=class extends Jt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends Jt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Zu=0,gn=new qt,La=new un,as=new q,ln=new Ni,Bs=new Ni,Be=new q,ge=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zu++}),this.uuid=Ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vl(t)?Hr:kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let c=t[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Kt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,c=e.length;r<c;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(ln.min,Bs.min),ln.expandByPoint(Be),Be.addVectors(ln.max,Bs.max),ln.expandByPoint(Be)):(ln.expandByPoint(Bs.min),ln.expandByPoint(Bs.max))}ln.getCenter(n);let s=0;for(let r=0,c=t.count;r<c;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,c=e.length;r<c;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Be.fromBufferAttribute(o,h),l&&(as.fromBufferAttribute(t,h),Be.add(as)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new q,l[A]=new q;let h=new q,u=new q,d=new q,p=new ee,m=new ee,a=new ee,_=new q,v=new q;function f(A,y,g){h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,y),d.fromBufferAttribute(n,g),p.fromBufferAttribute(r,A),m.fromBufferAttribute(r,y),a.fromBufferAttribute(r,g),u.sub(h),d.sub(h),m.sub(p),a.sub(p);let M=1/(m.x*a.y-a.x*m.y);isFinite(M)&&(_.copy(u).multiplyScalar(a.y).addScaledVector(d,-m.y).multiplyScalar(M),v.copy(d).multiplyScalar(m.x).addScaledVector(u,-a.x).multiplyScalar(M),o[A].add(_),o[y].add(_),o[g].add(_),l[A].add(v),l[y].add(v),l[g].add(v))}let U=this.groups;U.length===0&&(U=[{start:0,count:t.count}]);for(let A=0,y=U.length;A<y;++A){let g=U[A],M=g.start,I=g.count;for(let P=M,R=M+I;P<R;P+=3)f(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let C=new q,x=new q,D=new q,E=new q;function w(A){D.fromBufferAttribute(s,A),E.copy(D);let y=o[A];C.copy(y),C.sub(D.multiplyScalar(D.dot(y))).normalize(),x.crossVectors(E,y);let M=x.dot(l[A])<0?-1:1;c.setXYZW(A,C.x,C.y,C.z,M)}for(let A=0,y=U.length;A<y;++A){let g=U[A],M=g.start,I=g.count;for(let P=M,R=M+I;P<R;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let s=new q,r=new q,c=new q,o=new q,l=new q,h=new q,u=new q,d=new q;if(t)for(let p=0,m=t.count;p<m;p+=3){let a=t.getX(p+0),_=t.getX(p+1),v=t.getX(p+2);s.fromBufferAttribute(e,a),r.fromBufferAttribute(e,_),c.fromBufferAttribute(e,v),u.subVectors(c,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,a),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,v),o.add(u),l.add(u),h.add(u),n.setXYZ(a,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),c.fromBufferAttribute(e,p+2),u.subVectors(c,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,d=o.normalized,p=new h.constructor(l.length*u),m=0,a=0;for(let _=0,v=l.length;_<v;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let f=0;f<u;f++)p[a++]=h[m++]}return new Jt(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let p=h[u],m=t(p,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,l=c.length;o<l;o++){let h=c[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let d=0,p=h.length;d<p;d++){let m=h[d];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let p=0,m=d.length;p<m;p++)u.push(d[p].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let c=t.groups;for(let h=0,u=c.length;h<u;h++){let d=c[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tl=new qt,Ai=new zr,dr=new yn,el=new q,pr=new q,mr=new q,gr=new q,Ua=new q,vr=new q,nl=new q,xr=new q,Yt=class extends un{constructor(t=new ge,e=new Br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],d=r[l];u!==0&&(Ua.fromBufferAttribute(d,t),c?vr.addScaledVector(Ua,u):vr.addScaledVector(Ua.sub(e),u))}e.add(vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(dr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(dr,el)===null||Ai.origin.distanceToSquared(el)>(t.far-t.near)**2))&&(tl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(tl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,c=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(c))for(let a=0,_=p.length;a<_;a++){let v=p[a],f=c[v.materialIndex],U=Math.max(v.start,m.start),C=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let x=U,D=C;x<D;x+=3){let E=o.getX(x),w=o.getX(x+1),A=o.getX(x+2);s=yr(this,f,t,n,h,u,d,E,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let a=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let v=a,f=_;v<f;v+=3){let U=o.getX(v),C=o.getX(v+1),x=o.getX(v+2);s=yr(this,c,t,n,h,u,d,U,C,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let a=0,_=p.length;a<_;a++){let v=p[a],f=c[v.materialIndex],U=Math.max(v.start,m.start),C=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let x=U,D=C;x<D;x+=3){let E=x,w=x+1,A=x+2;s=yr(this,f,t,n,h,u,d,E,w,A),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let a=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let v=a,f=_;v<f;v+=3){let U=v,C=v+1,x=v+2;s=yr(this,c,t,n,h,u,d,U,C,x),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Ku(i,t,e,n,s,r,c,o){let l;if(t.side===nn?l=n.intersectTriangle(c,r,s,!0,o):l=n.intersectTriangle(s,r,c,t.side===vi,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(xr);return h<e.near||h>e.far?null:{distance:h,point:xr.clone(),object:i}}function yr(i,t,e,n,s,r,c,o,l,h){i.getVertexPosition(o,pr),i.getVertexPosition(l,mr),i.getVertexPosition(h,gr);let u=Ku(i,t,e,n,pr,mr,gr,nl);if(u){let d=new q;Li.getBarycoord(nl,pr,mr,gr,d),s&&(u.uv=Li.getInterpolatedAttribute(s,o,l,h,d,new ee)),r&&(u.uv1=Li.getInterpolatedAttribute(r,o,l,h,d,new ee)),c&&(u.normal=Li.getInterpolatedAttribute(c,o,l,h,d,new q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c:h,normal:new q,materialIndex:0};Li.getNormal(pr,mr,gr,p.normal),u.face=p,u.barycoord=d}return u}var $s=class i extends ge{constructor(t=1,e=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let o=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],h=[],u=[],d=[],p=0,m=0;a("z","y","x",-1,-1,n,e,t,c,r,0),a("z","y","x",1,-1,n,e,-t,c,r,1),a("x","z","y",1,1,t,n,e,s,c,2),a("x","z","y",1,-1,t,n,-e,s,c,3),a("x","y","z",1,-1,t,e,n,s,r,4),a("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(u,3)),this.setAttribute("uv",new Kt(d,2));function a(_,v,f,U,C,x,D,E,w,A,y){let g=x/w,M=D/A,I=x/2,P=D/2,R=E/2,O=w+1,F=A+1,V=0,z=0,Q=new q;for(let B=0;B<F;B++){let st=B*M-P;for(let ct=0;ct<O;ct++){let ht=ct*g-I;Q[_]=ht*U,Q[v]=st*C,Q[f]=R,h.push(Q.x,Q.y,Q.z),Q[_]=0,Q[v]=0,Q[f]=E>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(ct/w),d.push(1-B/A),V+=1}}for(let B=0;B<A;B++)for(let st=0;st<w;st++){let ct=p+st+O*B,ht=p+st+O*(B+1),W=p+(st+1)+O*(B+1),rt=p+(st+1)+O*B;l.push(ct,ht,rt),l.push(ht,W,rt),z+=6}o.addGroup(m,z,y),m+=z,p+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ms(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=Ms(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ql(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var ju={clone:Ms,merge:$e},Qu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Je=class extends zi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qu,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ms(t.uniforms),this.uniformsGroups=Ju(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?e.uniforms[s]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?e.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?e.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?e.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?e.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?e.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?e.uniforms[s]={type:"m4",value:c.toArray()}:e.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},bs=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},pi=new q,il=new ee,sl=new ee,Ne=class extends bs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,il,sl),e.subVectors(sl,il)}setViewOffset(t,e,n,s,r,c){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,h=c.fullHeight;r+=c.offsetX*s/l,e-=c.offsetY*n/h,s*=c.width/l,n*=c.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},os=-90,cs=1,Io=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ne(os,cs,t,e);s.layers=this.layers,this.add(s);let r=new Ne(os,cs,t,e);r.layers=this.layers,this.add(r);let c=new Ne(os,cs,t,e);c.layers=this.layers,this.add(c);let o=new Ne(os,cs,t,e);o.layers=this.layers,this.add(o);let l=new Ne(os,cs,t,e);l.layers=this.layers,this.add(l);let h=new Ne(os,cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,c,o,l]=e;for(let h of e)this.remove(h);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,c,o,l,h,u]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),a=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,c),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(d,p,m),t.xr.enabled=a,n.texture.needsPMREMUpdate=!0}},Vr=class extends hn{constructor(t,e,n,s,r,c,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:vs,super(t,e,n,s,r,c,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lo=class extends He{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ee}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $s(5,5,5),r=new Je({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:gi});r.uniforms.tEquirect.value=e;let c=new Yt(s,r),o=e.minFilter;return e.minFilter===Ze&&(e.minFilter=Ee),new Io(1,10,this).update(t,c),e.minFilter=o,c.geometry.dispose(),c.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(e,n,s);t.setRenderTarget(r)}},Da=new q,ef=new q,nf=new Qt,Tn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Da.subVectors(n,e).cross(ef.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Da),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||nf.getNormalMatrix(t),s=this.coplanarPoint(Da).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new yn,_r=new q,_i=class{constructor(t=new Tn,e=new Tn,n=new Tn,s=new Tn,r=new Tn,c=new Tn){this.planes=[t,e,n,s,r,c]}set(t,e,n,s,r,c){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(c),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn){let n=this.planes,s=t.elements,r=s[0],c=s[1],o=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],m=s[8],a=s[9],_=s[10],v=s[11],f=s[12],U=s[13],C=s[14],x=s[15];if(n[0].setComponents(l-r,p-h,v-m,x-f).normalize(),n[1].setComponents(l+r,p+h,v+m,x+f).normalize(),n[2].setComponents(l+c,p+u,v+a,x+U).normalize(),n[3].setComponents(l-c,p-u,v-a,x-U).normalize(),n[4].setComponents(l-o,p-d,v-_,x-C).normalize(),e===Kn)n[5].setComponents(l+o,p+d,v+_,x+C).normalize();else if(e===Dr)n[5].setComponents(o,d,_,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xl(){let i=null,t=!1,e=null,n=null;function s(r,c){e(r,c),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sf(i){let t=new WeakMap;function e(o,l){let h=o.array,u=o.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,u),o.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,h){let u=l.array,d=l.updateRanges;if(i.bindBuffer(h,o),d.length===0)i.bufferSubData(h,0,u);else{d.sort((m,a)=>m.start-a.start);let p=0;for(let m=1;m<d.length;m++){let a=d[p],_=d[m];_.start<=a.start+a.count+1?a.count=Math.max(a.count,_.start+_.count-a.start):(++p,d[p]=_)}d.length=p+1;for(let m=0,a=d.length;m<a;m++){let _=d[m];i.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:c}}var ws=class i extends ge{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,c=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,u=l+1,d=t/o,p=e/l,m=[],a=[],_=[],v=[];for(let f=0;f<u;f++){let U=f*p-c;for(let C=0;C<h;C++){let x=C*d-r;a.push(x,-U,0),_.push(0,0,1),v.push(C/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let U=0;U<o;U++){let C=U+h*f,x=U+h*(f+1),D=U+1+h*(f+1),E=U+1+h*f;m.push(C,x,E),m.push(x,D,E)}this.setIndex(m),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},rf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uf=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,df=`#ifdef USE_BATCHING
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
#endif`,pf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xf=`#ifdef USE_IRIDESCENCE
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
#endif`,yf=`#ifdef USE_BUMPMAP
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xf=`#ifdef USE_GRADIENTMAP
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
}`,Yf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#endif`,Jf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,td=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ed=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nd=`PhysicalMaterial material;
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
#endif`,id=`struct PhysicalMaterial {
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
}`,sd=`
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
#endif`,rd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,od=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ld=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pd=`#if defined( USE_POINTS_UV )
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
#endif`,md=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,yd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_d=`#ifdef USE_MORPHTARGETS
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
#endif`,Md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ed=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Td=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ad=`#ifdef USE_NORMALMAP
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
#endif`,Rd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Id=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ld=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qd=`#ifdef USE_SKINNING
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
#endif`,Xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,$d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,Qd=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rp=`uniform sampler2D t2D;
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,dp=`#define DISTANCE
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`uniform float scale;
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
}`,vp=`uniform vec3 diffuse;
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
}`,xp=`#include <common>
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
}`,yp=`uniform vec3 diffuse;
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
}`,_p=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,Sp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,Tp=`#define PHONG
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
}`,Ap=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Pp=`#define TOON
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
}`,Ip=`#define TOON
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
}`,Lp=`uniform float size;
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
}`,Up=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,Fp=`uniform vec3 color;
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
}`,Np=`uniform float rotation;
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
}`,zp=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:rf,alphahash_pars_fragment:af,alphamap_fragment:of,alphamap_pars_fragment:cf,alphatest_fragment:lf,alphatest_pars_fragment:hf,aomap_fragment:uf,aomap_pars_fragment:ff,batching_pars_vertex:df,batching_vertex:pf,begin_vertex:mf,beginnormal_vertex:gf,bsdfs:vf,iridescence_fragment:xf,bumpmap_pars_fragment:yf,clipping_planes_fragment:_f,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:bf,clipping_planes_vertex:wf,color_fragment:Sf,color_pars_fragment:Ef,color_pars_vertex:Tf,color_vertex:Af,common:Rf,cube_uv_reflection_fragment:Cf,defaultnormal_vertex:Pf,displacementmap_pars_vertex:If,displacementmap_vertex:Lf,emissivemap_fragment:Uf,emissivemap_pars_fragment:Df,colorspace_fragment:Ff,colorspace_pars_fragment:Nf,envmap_fragment:zf,envmap_common_pars_fragment:Of,envmap_pars_fragment:Bf,envmap_pars_vertex:kf,envmap_physical_pars_fragment:Jf,envmap_vertex:Hf,fog_vertex:Vf,fog_pars_vertex:Gf,fog_fragment:Wf,fog_pars_fragment:qf,gradientmap_pars_fragment:Xf,lightmap_pars_fragment:Yf,lights_lambert_fragment:$f,lights_lambert_pars_fragment:Zf,lights_pars_begin:Kf,lights_toon_fragment:jf,lights_toon_pars_fragment:Qf,lights_phong_fragment:td,lights_phong_pars_fragment:ed,lights_physical_fragment:nd,lights_physical_pars_fragment:id,lights_fragment_begin:sd,lights_fragment_maps:rd,lights_fragment_end:ad,logdepthbuf_fragment:od,logdepthbuf_pars_fragment:cd,logdepthbuf_pars_vertex:ld,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:fd,map_particle_fragment:dd,map_particle_pars_fragment:pd,metalnessmap_fragment:md,metalnessmap_pars_fragment:gd,morphinstance_vertex:vd,morphcolor_vertex:xd,morphnormal_vertex:yd,morphtarget_pars_vertex:_d,morphtarget_vertex:Md,normal_fragment_begin:bd,normal_fragment_maps:wd,normal_pars_fragment:Sd,normal_pars_vertex:Ed,normal_vertex:Td,normalmap_pars_fragment:Ad,clearcoat_normal_fragment_begin:Rd,clearcoat_normal_fragment_maps:Cd,clearcoat_pars_fragment:Pd,iridescence_pars_fragment:Id,opaque_fragment:Ld,packing:Ud,premultiplied_alpha_fragment:Dd,project_vertex:Fd,dithering_fragment:Nd,dithering_pars_fragment:zd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:Bd,shadowmap_pars_fragment:kd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Vd,shadowmask_pars_fragment:Gd,skinbase_vertex:Wd,skinning_pars_vertex:qd,skinning_vertex:Xd,skinnormal_vertex:Yd,specularmap_fragment:$d,specularmap_pars_fragment:Zd,tonemapping_fragment:Kd,tonemapping_pars_fragment:Jd,transmission_fragment:jd,transmission_pars_fragment:Qd,uv_pars_fragment:tp,uv_pars_vertex:ep,uv_vertex:np,worldpos_vertex:ip,background_vert:sp,background_frag:rp,backgroundCube_vert:ap,backgroundCube_frag:op,cube_vert:cp,cube_frag:lp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:dp,equirect_vert:pp,equirect_frag:mp,linedashed_vert:gp,linedashed_frag:vp,meshbasic_vert:xp,meshbasic_frag:yp,meshlambert_vert:_p,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:wp,meshnormal_vert:Sp,meshnormal_frag:Ep,meshphong_vert:Tp,meshphong_frag:Ap,meshphysical_vert:Rp,meshphysical_frag:Cp,meshtoon_vert:Pp,meshtoon_frag:Ip,points_vert:Lp,points_frag:Up,shadow_vert:Dp,shadow_frag:Fp,sprite_vert:Np,sprite_frag:zp},It={common:{diffuse:{value:new he(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new he(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new he(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new he(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},Nn={basic:{uniforms:$e([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:$e([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new he(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:$e([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new he(0)},specular:{value:new he(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:$e([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new he(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:$e([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new he(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:$e([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:$e([It.points,It.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:$e([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:$e([It.common,It.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:$e([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:$e([It.sprite,It.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:$e([It.common,It.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:$e([It.lights,It.fog,{color:{value:new he(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Nn.physical={uniforms:$e([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new he(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new he(0)},specularColor:{value:new he(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Mr={r:0,b:0,g:0},Ci=new qe,Op=new qt;function Bp(i,t,e,n,s,r,c){let o=new he(0),l=r===!0?0:1,h,u,d=null,p=0,m=null;function a(U){let C=U.isScene===!0?U.background:null;return C&&C.isTexture&&(C=(U.backgroundBlurriness>0?e:t).get(C)),C}function _(U){let C=!1,x=a(U);x===null?f(o,l):x&&x.isColor&&(f(x,1),C=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,c):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(U,C){let x=a(C);x&&(x.isCubeTexture||x.mapping===Zr)?(u===void 0&&(u=new Yt(new $s(1,1,1),new Je({name:"BackgroundCubeMaterial",uniforms:Ms(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ci.copy(C.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Op.makeRotationFromEuler(Ci)),u.material.toneMapped=le.getTransfer(x.colorSpace)!==xe,(d!==x||p!==x.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=x,p=x.version,m=i.toneMapping),u.layers.enableAll(),U.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Yt(new ws(2,2),new Je({name:"BackgroundMaterial",uniforms:Ms(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.toneMapped=le.getTransfer(x.colorSpace)!==xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||p!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,p=x.version,m=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null))}function f(U,C){U.getRGB(Mr,ql(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,C,c)}return{getClearColor:function(){return o},setClearColor:function(U,C=1){o.set(U),l=C,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(U){l=U,f(o,l)},render:_,addToRenderList:v}}function kp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,c=!1;function o(g,M,I,P,R){let O=!1,F=d(P,I,M);r!==F&&(r=F,h(r.object)),O=m(g,P,I,R),O&&a(g,P,I,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(O||c)&&(c=!1,x(g,M,I,P),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function l(){return i.createVertexArray()}function h(g){return i.bindVertexArray(g)}function u(g){return i.deleteVertexArray(g)}function d(g,M,I){let P=I.wireframe===!0,R=n[g.id];R===void 0&&(R={},n[g.id]=R);let O=R[M.id];O===void 0&&(O={},R[M.id]=O);let F=O[P];return F===void 0&&(F=p(l()),O[P]=F),F}function p(g){let M=[],I=[],P=[];for(let R=0;R<e;R++)M[R]=0,I[R]=0,P[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:I,attributeDivisors:P,object:g,attributes:{},index:null}}function m(g,M,I,P){let R=r.attributes,O=M.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let B=R[z],st=O[z];if(st===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(st=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(st=g.instanceColor)),B===void 0||B.attribute!==st||st&&B.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function a(g,M,I,P){let R={},O=M.attributes,F=0,V=I.getAttributes();for(let z in V)if(V[z].location>=0){let B=O[z];B===void 0&&(z==="instanceMatrix"&&g.instanceMatrix&&(B=g.instanceMatrix),z==="instanceColor"&&g.instanceColor&&(B=g.instanceColor));let st={};st.attribute=B,B&&B.data&&(st.data=B.data),R[z]=st,F++}r.attributes=R,r.attributesNum=F,r.index=P}function _(){let g=r.newAttributes;for(let M=0,I=g.length;M<I;M++)g[M]=0}function v(g){f(g,0)}function f(g,M){let I=r.newAttributes,P=r.enabledAttributes,R=r.attributeDivisors;I[g]=1,P[g]===0&&(i.enableVertexAttribArray(g),P[g]=1),R[g]!==M&&(i.vertexAttribDivisor(g,M),R[g]=M)}function U(){let g=r.newAttributes,M=r.enabledAttributes;for(let I=0,P=M.length;I<P;I++)M[I]!==g[I]&&(i.disableVertexAttribArray(I),M[I]=0)}function C(g,M,I,P,R,O,F){F===!0?i.vertexAttribIPointer(g,M,I,R,O):i.vertexAttribPointer(g,M,I,P,R,O)}function x(g,M,I,P){_();let R=P.attributes,O=I.getAttributes(),F=M.defaultAttributeValues;for(let V in O){let z=O[V];if(z.location>=0){let Q=R[V];if(Q===void 0&&(V==="instanceMatrix"&&g.instanceMatrix&&(Q=g.instanceMatrix),V==="instanceColor"&&g.instanceColor&&(Q=g.instanceColor)),Q!==void 0){let B=Q.normalized,st=Q.itemSize,ct=t.get(Q);if(ct===void 0)continue;let ht=ct.buffer,W=ct.type,rt=ct.bytesPerElement,Mt=W===i.INT||W===i.UNSIGNED_INT||Q.gpuType===ac;if(Q.isInterleavedBufferAttribute){let K=Q.data,k=K.stride,Y=Q.offset;if(K.isInstancedInterleavedBuffer){for(let j=0;j<z.locationSize;j++)f(z.location+j,K.meshPerAttribute);g.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let j=0;j<z.locationSize;j++)v(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let j=0;j<z.locationSize;j++)C(z.location+j,st/z.locationSize,W,B,k*rt,(Y+st/z.locationSize*j)*rt,Mt)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<z.locationSize;K++)f(z.location+K,Q.meshPerAttribute);g.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<z.locationSize;K++)v(z.location+K);i.bindBuffer(i.ARRAY_BUFFER,ht);for(let K=0;K<z.locationSize;K++)C(z.location+K,st/z.locationSize,W,B,st*rt,st/z.locationSize*K*rt,Mt)}}else if(F!==void 0){let B=F[V];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(z.location,B);break;case 3:i.vertexAttrib3fv(z.location,B);break;case 4:i.vertexAttrib4fv(z.location,B);break;default:i.vertexAttrib1fv(z.location,B)}}}}U()}function D(){A();for(let g in n){let M=n[g];for(let I in M){let P=M[I];for(let R in P)u(P[R].object),delete P[R];delete M[I]}delete n[g]}}function E(g){if(n[g.id]===void 0)return;let M=n[g.id];for(let I in M){let P=M[I];for(let R in P)u(P[R].object),delete P[R];delete M[I]}delete n[g.id]}function w(g){for(let M in n){let I=n[M];if(I[g.id]===void 0)continue;let P=I[g.id];for(let R in P)u(P[R].object),delete P[R];delete I[g.id]}}function A(){y(),c=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:v,disableUnusedAttributes:U}}function Hp(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function c(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),e.update(u,n,d))}function o(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let m=0;for(let a=0;a<d;a++)m+=u[a];e.update(m,n,1)}function l(h,u,d,p){if(d===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let a=0;a<h.length;a++)c(h[a],u[a],p[a]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,u,0,p,0,d);let a=0;for(let _=0;_<d;_++)a+=u[_]*p[_];e.update(a,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Vp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(w){return!(w!==Fe&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Qn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==An&&!A)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),a=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),U=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=a>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:c,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:a,maxTextureSize:_,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:U,maxVaryings:C,maxFragmentUniforms:x,vertexTextures:D,maxSamples:E}}function Gp(i){let t=this,e=null,n=0,s=!1,r=!1,c=new Tn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let m=d.length!==0||p||n!==0||s;return s=p,n=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=u(d,p,0)},this.setState=function(d,p,m){let a=d.clippingPlanes,_=d.clipIntersection,v=d.clipShadows,f=i.get(d);if(!s||a===null||a.length===0||r&&!v)r?u(null):h();else{let U=r?0:n,C=U*4,x=f.clippingState||null;l.value=x,x=u(a,p,C,m);for(let D=0;D!==C;++D)x[D]=e[D];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=U}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,p,m,a){let _=d!==null?d.length:0,v=null;if(_!==0){if(v=l.value,a!==!0||v===null){let f=m+_*4,U=p.matrixWorldInverse;o.getNormalMatrix(U),(v===null||v.length<f)&&(v=new Float32Array(f));for(let C=0,x=m;C!==_;++C,x+=4)c.copy(d[C]).applyMatrix4(U,o),c.normal.toArray(v,x),v[x+3]=c.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,v}}function Wp(i){let t=new WeakMap;function e(c,o){return o===ja?c.mapping=vs:o===Qa&&(c.mapping=xs),c}function n(c){if(c&&c.isTexture){let o=c.mapping;if(o===ja||o===Qa)if(t.has(c)){let l=t.get(c).texture;return e(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let h=new Lo(l.height);return h.fromEquirectangularTexture(i,c),t.set(c,h),c.addEventListener("dispose",s),e(h.texture,c.mapping)}else return null}}return c}function s(c){let o=c.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zs=class extends bs{constructor(t=-1,e=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,c=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,c=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,c,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},us=4,rl=[.125,.215,.35,.446,.526,.582],Ui=20,Fa=new Zs,al=new he,Na=null,za=0,Oa=0,Ba=!1,Ii=(1+Math.sqrt(5))/2,ls=1/Ii,ol=[new q(-Ii,ls,0),new q(Ii,ls,0),new q(-ls,0,Ii),new q(ls,0,Ii),new q(0,Ii,-ls),new q(0,Ii,ls),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Gr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ll(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,za,Oa),this._renderer.xr.enabled=Ba,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===vs||t.mapping===xs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Oa=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ee,minFilter:Ee,generateMipmaps:!1,type:fn,format:Fe,colorSpace:bi,depthBuffer:!1},s=cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qp(r)),this._blurMaterial=Xp(r,t,e)}return s}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){let o=new Ne(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(al),u.toneMapping=zn,u.autoClear=!1;let m=new Br({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),a=new Yt(new $s,m),_=!1,v=t.background;v?v.isColor&&(m.color.copy(v),t.background=null,_=!0):(m.color.copy(al),_=!0);for(let f=0;f<6;f++){let U=f%3;U===0?(o.up.set(0,l[f],0),o.lookAt(h[f],0,0)):U===1?(o.up.set(0,0,l[f]),o.lookAt(0,h[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,h[f]));let C=this._cubeSize;br(s,U*C,f>2?C:0,C,C),u.setRenderTarget(s),_&&u.render(a,o),u.render(t,o)}a.geometry.dispose(),a.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=v}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===vs||t.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ll());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;br(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(c,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ol[(s-r-1)%ol.length];this._blur(t,r-1,r,c,o)}e.autoClear=n}_blur(t,e,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(t,c,e,n,s,"latitudinal",r),this._halfBlur(c,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,c,o){let l=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Yt(this._lodPlanes[s],h),p=h.uniforms,m=this._sizeLods[n]-1,a=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ui-1),_=r/a,v=isFinite(r)?1+Math.floor(u*_):Ui;v>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ui}`);let f=[],U=0;for(let w=0;w<Ui;++w){let A=w/_,y=Math.exp(-A*A/2);f.push(y),w===0?U+=y:w<v&&(U+=2*y)}for(let w=0;w<f.length;w++)f[w]=f[w]/U;p.envMap.value=t.texture,p.samples.value=v,p.weights.value=f,p.latitudinal.value=c==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:C}=this;p.dTheta.value=a,p.mipInt.value=C-n;let x=this._sizeLods[s],D=3*x*(s>C-us?s-C+us:0),E=4*(this._cubeSize-x);br(e,D,E,3*x,2*x),l.setRenderTarget(e),l.render(d,Fa)}};function qp(i){let t=[],e=[],n=[],s=i,r=i-us+1+rl.length;for(let c=0;c<r;c++){let o=Math.pow(2,s);e.push(o);let l=1/o;c>i-us?l=rl[c-i+us-1]:c===0&&(l=0),n.push(l);let h=1/(o-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,a=6,_=3,v=2,f=1,U=new Float32Array(_*a*m),C=new Float32Array(v*a*m),x=new Float32Array(f*a*m);for(let E=0;E<m;E++){let w=E%3*2/3-1,A=E>2?0:-1,y=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];U.set(y,_*a*E),C.set(p,v*a*E);let g=[E,E,E,E,E,E];x.set(g,f*a*E)}let D=new ge;D.setAttribute("position",new Jt(U,_)),D.setAttribute("uv",new Jt(C,v)),D.setAttribute("faceIndex",new Jt(x,f)),t.push(D),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cl(i,t,e){let n=new He(i,t,e);return n.texture.mapping=Zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Xp(i,t,e){let n=new Float32Array(Ui),s=new q(0,1,0);return new Je({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:dc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function ll(){return new Je({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function hl(){return new Je({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function dc(){return`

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
	`}function Yp(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===ja||l===Qa,u=l===vs||l===xs;if(h||u){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new Gr(i)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let m=o.image;return h&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Gr(i)),d=h?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function c(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:c}}function $p(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Zp(i,t,e,n){let s={},r=new WeakMap;function c(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let a in p.attributes)t.remove(p.attributes[a]);for(let a in p.morphAttributes){let _=p.morphAttributes[a];for(let v=0,f=_.length;v<f;v++)t.remove(_[v])}p.removeEventListener("dispose",c),delete s[p.id];let m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(d,p){return s[p.id]===!0||(p.addEventListener("dispose",c),s[p.id]=!0,e.memory.geometries++),p}function l(d){let p=d.attributes;for(let a in p)t.update(p[a],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let a in m){let _=m[a];for(let v=0,f=_.length;v<f;v++)t.update(_[v],i.ARRAY_BUFFER)}}function h(d){let p=[],m=d.index,a=d.attributes.position,_=0;if(m!==null){let U=m.array;_=m.version;for(let C=0,x=U.length;C<x;C+=3){let D=U[C+0],E=U[C+1],w=U[C+2];p.push(D,E,E,w,w,D)}}else if(a!==void 0){let U=a.array;_=a.version;for(let C=0,x=U.length/3-1;C<x;C+=3){let D=C+0,E=C+1,w=C+2;p.push(D,E,E,w,w,D)}}else return;let v=new(Vl(p)?Hr:kr)(p,1);v.version=_;let f=r.get(d);f&&t.remove(f),r.set(d,v)}function u(d){let p=r.get(d);if(p){let m=d.index;m!==null&&p.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Kp(i,t,e){let n;function s(p){n=p}let r,c;function o(p){r=p.type,c=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*c),e.update(m,n,1)}function h(p,m,a){a!==0&&(i.drawElementsInstanced(n,m,r,p*c,a),e.update(m,n,a))}function u(p,m,a){if(a===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,a);let v=0;for(let f=0;f<a;f++)v+=m[f];e.update(v,n,1)}function d(p,m,a,_){if(a===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let f=0;f<p.length;f++)h(p[f]/c,m[f],_[f]);else{v.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,_,0,a);let f=0;for(let U=0;U<a;U++)f+=m[U]*_[U];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Jp(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,o){switch(e.calls++,c){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function jp(i,t,e){let n=new WeakMap,s=new ie;function r(c,o,l){let h=c.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==d){let y=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",y)};p!==void 0&&p.texture.dispose();let m=o.morphAttributes.position!==void 0,a=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],U=o.morphAttributes.color||[],C=0;m===!0&&(C=1),a===!0&&(C=2),_===!0&&(C=3);let x=o.attributes.position.count*C,D=1;x>t.maxTextureSize&&(D=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*D*4*d),w=new Fi(E,x,D,d);w.type=An,w.needsUpdate=!0;let A=C*4;for(let g=0;g<d;g++){let M=v[g],I=f[g],P=U[g],R=x*D*4*g;for(let O=0;O<M.count;O++){let F=O*A;m===!0&&(s.fromBufferAttribute(M,O),E[R+F+0]=s.x,E[R+F+1]=s.y,E[R+F+2]=s.z,E[R+F+3]=0),a===!0&&(s.fromBufferAttribute(I,O),E[R+F+4]=s.x,E[R+F+5]=s.y,E[R+F+6]=s.z,E[R+F+7]=0),_===!0&&(s.fromBufferAttribute(P,O),E[R+F+8]=s.x,E[R+F+9]=s.y,E[R+F+10]=s.z,E[R+F+11]=P.itemSize===4?s.w:1)}}p={count:d,texture:w,size:new ee(x,D)},n.set(o,p),o.addEventListener("dispose",y)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",c.morphTexture,e);else{let m=0;for(let _=0;_<h.length;_++)m+=h[_];let a=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",a),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Qp(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function c(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:c}}var Mi=class extends hn{constructor(t,e,n,s,r,c,o,l,h,u=ds){if(u!==ds&&u!==_s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ds&&(n=Rn),n===void 0&&u===_s&&(n=ys),super(null,s,r,c,o,l,u,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Yl=new hn,ul=new Mi(1,1),$l=new Fi,Zl=new Ys,Kl=new Vr,fl=[],dl=[],pl=new Float32Array(16),ml=new Float32Array(9),gl=new Float32Array(4);function Is(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=fl[s];if(r===void 0&&(r=new Float32Array(s),fl[s]=r),t!==0){n.toArray(r,0);for(let c=1,o=0;c!==t;++c)o+=e,i[c].toArray(r,o)}return r}function ze(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ta(i,t){let e=dl[t];e===void 0&&(e=new Int32Array(t),dl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ze(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function im(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;gl.set(n),i.uniformMatrix2fv(this.addr,!1,gl),Oe(e,n)}}function rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;ml.set(n),i.uniformMatrix3fv(this.addr,!1,ml),Oe(e,n)}}function am(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ze(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(ze(e,n))return;pl.set(n),i.uniformMatrix4fv(this.addr,!1,pl),Oe(e,n)}}function om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function um(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ze(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ze(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ze(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ul.compareFunction=jr,r=ul):r=Yl,e.setTexture2D(t||r,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Zl,s)}function vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Kl,s)}function xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$l,s)}function ym(i){switch(i){case 5126:return tm;case 35664:return em;case 35665:return nm;case 35666:return im;case 35674:return sm;case 35675:return rm;case 35676:return am;case 5124:case 35670:return om;case 35667:case 35671:return cm;case 35668:case 35672:return lm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return dm;case 36296:return pm;case 35678:case 36198:case 36298:case 36306:case 35682:return mm;case 35679:case 36299:case 36307:return gm;case 35680:case 36300:case 36308:case 36293:return vm;case 36289:case 36303:case 36311:case 36292:return xm}}function _m(i,t){i.uniform1fv(this.addr,t)}function Mm(i,t){let e=Is(t,this.size,2);i.uniform2fv(this.addr,e)}function bm(i,t){let e=Is(t,this.size,3);i.uniform3fv(this.addr,e)}function wm(i,t){let e=Is(t,this.size,4);i.uniform4fv(this.addr,e)}function Sm(i,t){let e=Is(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Em(i,t){let e=Is(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Tm(i,t){let e=Is(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Am(i,t){i.uniform1iv(this.addr,t)}function Rm(i,t){i.uniform2iv(this.addr,t)}function Cm(i,t){i.uniform3iv(this.addr,t)}function Pm(i,t){i.uniform4iv(this.addr,t)}function Im(i,t){i.uniform1uiv(this.addr,t)}function Lm(i,t){i.uniform2uiv(this.addr,t)}function Um(i,t){i.uniform3uiv(this.addr,t)}function Dm(i,t){i.uniform4uiv(this.addr,t)}function Fm(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let c=0;c!==s;++c)e.setTexture2D(t[c]||Yl,r[c])}function Nm(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let c=0;c!==s;++c)e.setTexture3D(t[c]||Zl,r[c])}function zm(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let c=0;c!==s;++c)e.setTextureCube(t[c]||Kl,r[c])}function Om(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);ze(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let c=0;c!==s;++c)e.setTexture2DArray(t[c]||$l,r[c])}function Bm(i){switch(i){case 5126:return _m;case 35664:return Mm;case 35665:return bm;case 35666:return wm;case 35674:return Sm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Um;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return zm;case 36289:case 36303:case 36311:case 36292:return Om}}var Uo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ym(e.type)}},Do=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bm(e.type)}},Fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ka=/(\w+)(\])?(\[|\.)?/g;function vl(i,t){i.seq.push(t),i.map[t.id]=t}function km(i,t,e){let n=i.name,s=n.length;for(ka.lastIndex=0;;){let r=ka.exec(n),c=ka.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&c+2===s){vl(e,h===void 0?new Uo(o,i,t):new Do(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Fo(o),vl(e,d)),e=d}}}var ms=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),c=t.getUniformLocation(e,r.name);km(r,c,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,c=e.length;r!==c;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let c=t[s];c.id in e&&n.push(c)}return n}};function xl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Hm=37297,Vm=0;function Gm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let c=s;c<r;c++){let o=c+1;n.push(`${o===t?">":" "} ${o}: ${e[c]}`)}return n.join(`
`)}var yl=new Qt;function Wm(i){le._getMatrix(yl,le.workingColorSpace,i);let t=`mat3( ${yl.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function _l(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gm(i.getShaderSource(t),c)}else return s}function qm(i,t){let e=Wm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xm(i,t){let e;switch(t){case Jh:e="Linear";break;case jh:e="Reinhard";break;case Qh:e="Cineon";break;case tu:e="ACESFilmic";break;case nu:e="AgX";break;case iu:e="Neutral";break;case eu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wr=new q;function Ym(){le.getLuminanceCoefficients(wr);let i=wr.x.toFixed(4),t=wr.y.toFixed(4),e=wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $m(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function Zm(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Km(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),c=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[c]={type:r.type,location:i.getAttribLocation(t,c),locationSize:o}}return e}function Hs(i){return i!==""}function Ml(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function No(i){return i.replace(Jm,Qm)}var jm=new Map;function Qm(i,t){let e=te[t];if(e===void 0){let n=jm.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return No(e)}var t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(t0,e0)}function e0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Il?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Dh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function i0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case vs:case xs:t="ENVMAP_TYPE_CUBE";break;case Zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xs:t="ENVMAP_MODE_REFRACTION";break}return t}function r0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ll:t="ENVMAP_BLENDING_MULTIPLY";break;case Zh:t="ENVMAP_BLENDING_MIX";break;case Kh:t="ENVMAP_BLENDING_ADD";break}return t}function a0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function o0(i,t,e,n){let s=i.getContext(),r=e.defines,c=e.vertexShader,o=e.fragmentShader,l=n0(e),h=i0(e),u=s0(e),d=r0(e),p=a0(e),m=$m(e),a=Zm(r),_=s.createProgram(),v,f,U=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a].filter(Hs).join(`
`),v.length>0&&(v+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a].filter(Hs).join(`
`),f.length>0&&(f+=`
`)):(v=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),f=[Sl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,a,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?te.tonemapping_pars_fragment:"",e.toneMapping!==zn?Xm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,qm("linearToOutputTexel",e.outputColorSpace),Ym(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),c=No(c),c=Ml(c,e),c=bl(c,e),o=No(o),o=Ml(o,e),o=bl(o,e),c=wl(c),o=wl(o),e.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,v=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,f=["#define varying in",e.glslVersion===Re?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Re?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=U+v+c,x=U+f+o,D=xl(s,s.VERTEX_SHADER,C),E=xl(s,s.FRAGMENT_SHADER,x);s.attachShader(_,D),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(M){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(_).trim(),P=s.getShaderInfoLog(D).trim(),R=s.getShaderInfoLog(E).trim(),O=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,E);else{let V=_l(s,D,"vertex"),z=_l(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+I+`
`+V+`
`+z)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||R==="")&&(F=!1);F&&(M.diagnostics={runnable:O,programLog:I,vertexShader:{log:P,prefix:v},fragmentShader:{log:R,prefix:f}})}s.deleteShader(D),s.deleteShader(E),A=new ms(s,_),y=Km(s,_)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(_,Hm)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=E,this}var c0=0,zo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(t);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oo(t),e.set(t,n)),n}},Oo=class{constructor(t){this.id=c0++,this.code=t,this.usedTimes=0}};function l0(i,t,e,n,s,r,c){let o=new Or,l=new zo,h=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,m=s.precision,a={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function v(y,g,M,I,P){let R=I.fog,O=P.geometry,F=y.isMeshStandardMaterial?I.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),z=V&&V.mapping===Zr?V.image.height:null,Q=a[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let B=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,st=B!==void 0?B.length:0,ct=0;O.morphAttributes.position!==void 0&&(ct=1),O.morphAttributes.normal!==void 0&&(ct=2),O.morphAttributes.color!==void 0&&(ct=3);let ht,W,rt,Mt;if(Q){let oe=Nn[Q];ht=oe.vertexShader,W=oe.fragmentShader}else ht=y.vertexShader,W=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),Mt=l.getFragmentShaderID(y);let K=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),Y=P.isInstancedMesh===!0,j=P.isBatchedMesh===!0,pt=!!y.map,ut=!!y.matcap,N=!!V,T=!!y.aoMap,lt=!!y.lightMap,Z=!!y.bumpMap,nt=!!y.normalMap,at=!!y.displacementMap,gt=!!y.emissiveMap,ot=!!y.metalnessMap,S=!!y.roughnessMap,b=y.anisotropy>0,G=y.clearcoat>0,H=y.dispersion>0,X=y.iridescence>0,tt=y.sheen>0,vt=y.transmission>0,mt=b&&!!y.anisotropyMap,_t=G&&!!y.clearcoatMap,Ct=G&&!!y.clearcoatNormalMap,yt=G&&!!y.clearcoatRoughnessMap,Et=X&&!!y.iridescenceMap,Ot=X&&!!y.iridescenceThicknessMap,Vt=tt&&!!y.sheenColorMap,Ut=tt&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,Wt=!!y.specularColorMap,ae=!!y.specularIntensityMap,$=vt&&!!y.transmissionMap,At=vt&&!!y.thicknessMap,xt=!!y.gradientMap,wt=!!y.alphaMap,Lt=y.alphaTest>0,Pt=!!y.alphaHash,Xt=!!y.extensions,ne=zn;y.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(ne=i.toneMapping);let ue={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:ht,fragmentShader:W,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:Mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:j,batchingColor:j&&P._colorsTexture!==null,instancing:Y,instancingColor:Y&&P.instanceColor!==null,instancingMorph:Y&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:pt,matcap:ut,envMap:N,envMapMode:N&&V.mapping,envMapCubeUVHeight:z,aoMap:T,lightMap:lt,bumpMap:Z,normalMap:nt,displacementMap:p&&at,emissiveMap:gt,normalMapObjectSpace:nt&&y.normalMapType===cu,normalMapTangentSpace:nt&&y.normalMapType===ou,metalnessMap:ot,roughnessMap:S,anisotropy:b,anisotropyMap:mt,clearcoat:G,clearcoatMap:_t,clearcoatNormalMap:Ct,clearcoatRoughnessMap:yt,dispersion:H,iridescence:X,iridescenceMap:Et,iridescenceThicknessMap:Ot,sheen:tt,sheenColorMap:Vt,sheenRoughnessMap:Ut,specularMap:Zt,specularColorMap:Wt,specularIntensityMap:ae,transmission:vt,transmissionMap:$,thicknessMap:At,gradientMap:xt,opaque:y.transparent===!1&&y.blending===fs&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:Lt,alphaHash:Pt,combine:y.combine,mapUv:pt&&_(y.map.channel),aoMapUv:T&&_(y.aoMap.channel),lightMapUv:lt&&_(y.lightMap.channel),bumpMapUv:Z&&_(y.bumpMap.channel),normalMapUv:nt&&_(y.normalMap.channel),displacementMapUv:at&&_(y.displacementMap.channel),emissiveMapUv:gt&&_(y.emissiveMap.channel),metalnessMapUv:ot&&_(y.metalnessMap.channel),roughnessMapUv:S&&_(y.roughnessMap.channel),anisotropyMapUv:mt&&_(y.anisotropyMap.channel),clearcoatMapUv:_t&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Ut&&_(y.sheenRoughnessMap.channel),specularMapUv:Zt&&_(y.specularMap.channel),specularColorMapUv:Wt&&_(y.specularColorMap.channel),specularIntensityMapUv:ae&&_(y.specularIntensityMap.channel),transmissionMapUv:$&&_(y.transmissionMap.channel),thicknessMapUv:At&&_(y.thicknessMap.channel),alphaMapUv:wt&&_(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(nt||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!O.attributes.uv&&(pt||wt),fog:!!R,useFog:y.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:k,skinning:P.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ct,numDirLights:g.directional.length,numPointLights:g.point.length,numSpotLights:g.spot.length,numSpotLightMaps:g.spotLightMap.length,numRectAreaLights:g.rectArea.length,numHemiLights:g.hemi.length,numDirLightShadows:g.directionalShadowMap.length,numPointLightShadows:g.pointShadowMap.length,numSpotLightShadows:g.spotShadowMap.length,numSpotLightShadowsWithMaps:g.numSpotLightShadowsWithMaps,numLightProbes:g.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:pt&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===xe,decodeVideoTextureEmissive:gt&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===xe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===me,flipSided:y.side===nn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Xt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&y.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ue.vertexUv1s=h.has(1),ue.vertexUv2s=h.has(2),ue.vertexUv3s=h.has(3),h.clear(),ue}function f(y){let g=[];if(y.shaderID?g.push(y.shaderID):(g.push(y.customVertexShaderID),g.push(y.customFragmentShaderID)),y.defines!==void 0)for(let M in y.defines)g.push(M),g.push(y.defines[M]);return y.isRawShaderMaterial===!1&&(U(g,y),C(g,y),g.push(i.outputColorSpace)),g.push(y.customProgramCacheKey),g.join()}function U(y,g){y.push(g.precision),y.push(g.outputColorSpace),y.push(g.envMapMode),y.push(g.envMapCubeUVHeight),y.push(g.mapUv),y.push(g.alphaMapUv),y.push(g.lightMapUv),y.push(g.aoMapUv),y.push(g.bumpMapUv),y.push(g.normalMapUv),y.push(g.displacementMapUv),y.push(g.emissiveMapUv),y.push(g.metalnessMapUv),y.push(g.roughnessMapUv),y.push(g.anisotropyMapUv),y.push(g.clearcoatMapUv),y.push(g.clearcoatNormalMapUv),y.push(g.clearcoatRoughnessMapUv),y.push(g.iridescenceMapUv),y.push(g.iridescenceThicknessMapUv),y.push(g.sheenColorMapUv),y.push(g.sheenRoughnessMapUv),y.push(g.specularMapUv),y.push(g.specularColorMapUv),y.push(g.specularIntensityMapUv),y.push(g.transmissionMapUv),y.push(g.thicknessMapUv),y.push(g.combine),y.push(g.fogExp2),y.push(g.sizeAttenuation),y.push(g.morphTargetsCount),y.push(g.morphAttributeCount),y.push(g.numDirLights),y.push(g.numPointLights),y.push(g.numSpotLights),y.push(g.numSpotLightMaps),y.push(g.numHemiLights),y.push(g.numRectAreaLights),y.push(g.numDirLightShadows),y.push(g.numPointLightShadows),y.push(g.numSpotLightShadows),y.push(g.numSpotLightShadowsWithMaps),y.push(g.numLightProbes),y.push(g.shadowMapType),y.push(g.toneMapping),y.push(g.numClippingPlanes),y.push(g.numClipIntersection),y.push(g.depthPacking)}function C(y,g){o.disableAll(),g.supportsVertexTextures&&o.enable(0),g.instancing&&o.enable(1),g.instancingColor&&o.enable(2),g.instancingMorph&&o.enable(3),g.matcap&&o.enable(4),g.envMap&&o.enable(5),g.normalMapObjectSpace&&o.enable(6),g.normalMapTangentSpace&&o.enable(7),g.clearcoat&&o.enable(8),g.iridescence&&o.enable(9),g.alphaTest&&o.enable(10),g.vertexColors&&o.enable(11),g.vertexAlphas&&o.enable(12),g.vertexUv1s&&o.enable(13),g.vertexUv2s&&o.enable(14),g.vertexUv3s&&o.enable(15),g.vertexTangents&&o.enable(16),g.anisotropy&&o.enable(17),g.alphaHash&&o.enable(18),g.batching&&o.enable(19),g.dispersion&&o.enable(20),g.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reverseDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),y.push(o.mask)}function x(y){let g=a[y.type],M;if(g){let I=Nn[g];M=ju.clone(I.uniforms)}else M=y.uniforms;return M}function D(y,g){let M;for(let I=0,P=u.length;I<P;I++){let R=u[I];if(R.cacheKey===g){M=R,++M.usedTimes;break}}return M===void 0&&(M=new o0(i,g,y,r),u.push(M)),M}function E(y){if(--y.usedTimes===0){let g=u.indexOf(y);u[g]=u[u.length-1],u.pop(),y.destroy()}}function w(y){l.remove(y)}function A(){l.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:x,acquireProgram:D,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:A}}function h0(){let i=new WeakMap;function t(c){return i.has(c)}function e(c){let o=i.get(c);return o===void 0&&(o={},i.set(c,o)),o}function n(c){i.delete(c)}function s(c,o,l){i.get(c)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function El(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function c(d,p,m,a,_,v){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:p,material:m,groupOrder:a,renderOrder:d.renderOrder,z:_,group:v},i[t]=f):(f.id=d.id,f.object=d,f.geometry=p,f.material=m,f.groupOrder=a,f.renderOrder=d.renderOrder,f.z=_,f.group=v),t++,f}function o(d,p,m,a,_,v){let f=c(d,p,m,a,_,v);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(d,p,m,a,_,v){let f=c(d,p,m,a,_,v);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function h(d,p){e.length>1&&e.sort(d||u0),n.length>1&&n.sort(p||El),s.length>1&&s.sort(p||El)}function u(){for(let d=t,p=i.length;d<p;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function f0(){let i=new WeakMap;function t(n,s){let r=i.get(n),c;return r===void 0?(c=new Tl,i.set(n,[c])):s>=r.length?(c=new Tl,r.push(c)):c=r[s],c}function e(){i=new WeakMap}return{get:t,dispose:e}}function d0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new he};break;case"SpotLight":e={position:new q,direction:new q,color:new he,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new he,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new he,groundColor:new he};break;case"RectAreaLight":e={color:new he,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function p0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var m0=0;function g0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v0(i){let t=new d0,e=p0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);let s=new q,r=new qt,c=new qt;function o(h){let u=0,d=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,a=0,_=0,v=0,f=0,U=0,C=0,x=0,D=0,E=0,w=0;h.sort(g0);for(let y=0,g=h.length;y<g;y++){let M=h[y],I=M.color,P=M.intensity,R=M.distance,O=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)u+=I.r*P,d+=I.g*P,p+=I.b*P;else if(M.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(M.sh.coefficients[F],P);w++}else if(M.isDirectionalLight){let F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){let V=M.shadow,z=e.get(M);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.directionalShadow[m]=z,n.directionalShadowMap[m]=O,n.directionalShadowMatrix[m]=M.shadow.matrix,U++}n.directional[m]=F,m++}else if(M.isSpotLight){let F=t.get(M);F.position.setFromMatrixPosition(M.matrixWorld),F.color.copy(I).multiplyScalar(P),F.distance=R,F.coneCos=Math.cos(M.angle),F.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),F.decay=M.decay,n.spot[_]=F;let V=M.shadow;if(M.map&&(n.spotLightMap[D]=M.map,D++,V.updateMatrices(M),M.castShadow&&E++),n.spotLightMatrix[_]=V.matrix,M.castShadow){let z=e.get(M);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,n.spotShadow[_]=z,n.spotShadowMap[_]=O,x++}_++}else if(M.isRectAreaLight){let F=t.get(M);F.color.copy(I).multiplyScalar(P),F.halfWidth.set(M.width*.5,0,0),F.halfHeight.set(0,M.height*.5,0),n.rectArea[v]=F,v++}else if(M.isPointLight){let F=t.get(M);if(F.color.copy(M.color).multiplyScalar(M.intensity),F.distance=M.distance,F.decay=M.decay,M.castShadow){let V=M.shadow,z=e.get(M);z.shadowIntensity=V.intensity,z.shadowBias=V.bias,z.shadowNormalBias=V.normalBias,z.shadowRadius=V.radius,z.shadowMapSize=V.mapSize,z.shadowCameraNear=V.camera.near,z.shadowCameraFar=V.camera.far,n.pointShadow[a]=z,n.pointShadowMap[a]=O,n.pointShadowMatrix[a]=M.shadow.matrix,C++}n.point[a]=F,a++}else if(M.isHemisphereLight){let F=t.get(M);F.skyColor.copy(M.color).multiplyScalar(P),F.groundColor.copy(M.groundColor).multiplyScalar(P),n.hemi[f]=F,f++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let A=n.hash;(A.directionalLength!==m||A.pointLength!==a||A.spotLength!==_||A.rectAreaLength!==v||A.hemiLength!==f||A.numDirectionalShadows!==U||A.numPointShadows!==C||A.numSpotShadows!==x||A.numSpotMaps!==D||A.numLightProbes!==w)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=a,n.hemi.length=f,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=U,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=x+D-E,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,A.directionalLength=m,A.pointLength=a,A.spotLength=_,A.rectAreaLength=v,A.hemiLength=f,A.numDirectionalShadows=U,A.numPointShadows=C,A.numSpotShadows=x,A.numSpotMaps=D,A.numLightProbes=w,n.version=m0++)}function l(h,u){let d=0,p=0,m=0,a=0,_=0,v=u.matrixWorldInverse;for(let f=0,U=h.length;f<U;f++){let C=h[f];if(C.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),d++}else if(C.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(v),x.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(v),m++}else if(C.isRectAreaLight){let x=n.rectArea[a];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(v),c.identity(),r.copy(C.matrixWorld),r.premultiply(v),c.extractRotation(r),x.halfWidth.set(C.width*.5,0,0),x.halfHeight.set(0,C.height*.5,0),x.halfWidth.applyMatrix4(c),x.halfHeight.applyMatrix4(c),a++}else if(C.isPointLight){let x=n.point[p];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(v),p++}else if(C.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(C.matrixWorld),x.direction.transformDirection(v),_++}}}return{setup:o,setupView:l,state:n}}function Al(i){let t=new v0(i),e=[],n=[];function s(u){h.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function c(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:c}}function x0(i){let t=new WeakMap;function e(s,r=0){let c=t.get(s),o;return c===void 0?(o=new Al(i),t.set(s,[o])):r>=c.length?(o=new Al(i),c.push(o)):o=c[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Bo=class extends zi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ru,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ko=class extends zi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`;function M0(i,t,e){let n=new _i,s=new ee,r=new ee,c=new ie,o=new Bo({depthPacking:au}),l=new ko,h={},u=e.maxTextureSize,d={[vi]:nn,[nn]:vi,[me]:me},p=new Je({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:y0,fragmentShader:_0}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let a=new ge;a.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yt(a,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let f=this.type;this.render=function(E,w,A){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;let y=i.getRenderTarget(),g=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),I=i.state;I.setBlending(gi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=f!==Yn&&this.type===Yn,R=f===Yn&&this.type!==Yn;for(let O=0,F=E.length;O<F;O++){let V=E[O],z=V.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||P===!0||R===!0){let st=this.type!==Yn?{minFilter:Ke,magFilter:Ke}:{};z.map!==null&&z.map.dispose(),z.map=new He(s.x,s.y,st),z.map.texture.name=V.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let B=z.getViewportCount();for(let st=0;st<B;st++){let ct=z.getViewport(st);c.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),I.viewport(c),z.updateMatrices(V,st),n=z.getFrustum(),x(w,A,z.camera,V,this.type)}z.isPointLightShadow!==!0&&this.type===Yn&&U(z,A),z.needsUpdate=!1}f=this.type,v.needsUpdate=!1,i.setRenderTarget(y,g,M)};function U(E,w){let A=t.update(_);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new He(s.x,s.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,A,p,_,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,A,m,_,null)}function C(E,w,A,y){let g=null,M=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(M!==void 0)g=M;else if(g=A.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let I=g.uuid,P=w.uuid,R=h[I];R===void 0&&(R={},h[I]=R);let O=R[P];O===void 0&&(O=g.clone(),R[P]=O,w.addEventListener("dispose",D)),g=O}if(g.visible=w.visible,g.wireframe=w.wireframe,y===Yn?g.side=w.shadowSide!==null?w.shadowSide:w.side:g.side=w.shadowSide!==null?w.shadowSide:d[w.side],g.alphaMap=w.alphaMap,g.alphaTest=w.alphaTest,g.map=w.map,g.clipShadows=w.clipShadows,g.clippingPlanes=w.clippingPlanes,g.clipIntersection=w.clipIntersection,g.displacementMap=w.displacementMap,g.displacementScale=w.displacementScale,g.displacementBias=w.displacementBias,g.wireframeLinewidth=w.wireframeLinewidth,g.linewidth=w.linewidth,A.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let I=i.properties.get(g);I.light=A}return g}function x(E,w,A,y,g){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&g===Yn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let P=t.update(E),R=E.material;if(Array.isArray(R)){let O=P.groups;for(let F=0,V=O.length;F<V;F++){let z=O[F],Q=R[z.materialIndex];if(Q&&Q.visible){let B=C(E,Q,y,g);E.onBeforeShadow(i,E,w,A,P,B,z),i.renderBufferDirect(A,null,P,B,E,z),E.onAfterShadow(i,E,w,A,P,B,z)}}}else if(R.visible){let O=C(E,R,y,g);E.onBeforeShadow(i,E,w,A,P,O,null),i.renderBufferDirect(A,null,P,O,E,null),E.onAfterShadow(i,E,w,A,P,O,null)}}let I=E.children;for(let P=0,R=I.length;P<R;P++)x(I[P],w,A,y,g)}function D(E){E.target.removeEventListener("dispose",D);for(let A in h){let y=h[A],g=E.target.uuid;g in y&&(y[g].dispose(),delete y[g])}}}var b0={[qa]:Xa,[Ya]:Ka,[$a]:Ja,[xi]:Za,[Xa]:qa,[Ka]:Ya,[Ja]:$a,[Za]:xi};function w0(i,t){function e(){let $=!1,At=new ie,xt=null,wt=new ie(0,0,0,0);return{setMask:function(Lt){xt!==Lt&&!$&&(i.colorMask(Lt,Lt,Lt,Lt),xt=Lt)},setLocked:function(Lt){$=Lt},setClear:function(Lt,Pt,Xt,ne,ue){ue===!0&&(Lt*=ne,Pt*=ne,Xt*=ne),At.set(Lt,Pt,Xt,ne),wt.equals(At)===!1&&(i.clearColor(Lt,Pt,Xt,ne),wt.copy(At))},reset:function(){$=!1,xt=null,wt.set(-1,0,0,0)}}}function n(){let $=!1,At=!1,xt=null,wt=null,Lt=null;return{setReversed:function(Pt){if(At!==Pt){let Xt=t.get("EXT_clip_control");At?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let ne=Lt;Lt=null,this.setClear(ne)}At=Pt},getReversed:function(){return At},setTest:function(Pt){Pt?K(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(Pt){xt!==Pt&&!$&&(i.depthMask(Pt),xt=Pt)},setFunc:function(Pt){if(At&&(Pt=b0[Pt]),wt!==Pt){switch(Pt){case qa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case Ya:i.depthFunc(i.LESS);break;case xi:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Pt}},setLocked:function(Pt){$=Pt},setClear:function(Pt){Lt!==Pt&&(At&&(Pt=1-Pt),i.clearDepth(Pt),Lt=Pt)},reset:function(){$=!1,xt=null,wt=null,Lt=null,At=!1}}}function s(){let $=!1,At=null,xt=null,wt=null,Lt=null,Pt=null,Xt=null,ne=null,ue=null;return{setTest:function(oe){$||(oe?K(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(oe){At!==oe&&!$&&(i.stencilMask(oe),At=oe)},setFunc:function(oe,rn,Te){(xt!==oe||wt!==rn||Lt!==Te)&&(i.stencilFunc(oe,rn,Te),xt=oe,wt=rn,Lt=Te)},setOp:function(oe,rn,Te){(Pt!==oe||Xt!==rn||ne!==Te)&&(i.stencilOp(oe,rn,Te),Pt=oe,Xt=rn,ne=Te)},setLocked:function(oe){$=oe},setClear:function(oe){ue!==oe&&(i.clearStencil(oe),ue=oe)},reset:function(){$=!1,At=null,xt=null,wt=null,Lt=null,Pt=null,Xt=null,ne=null,ue=null}}}let r=new e,c=new n,o=new s,l=new WeakMap,h=new WeakMap,u={},d={},p=new WeakMap,m=[],a=null,_=!1,v=null,f=null,U=null,C=null,x=null,D=null,E=null,w=new he(0,0,0),A=0,y=!1,g=null,M=null,I=null,P=null,R=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=V>=1):z.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=V>=2);let Q=null,B={},st=i.getParameter(i.SCISSOR_BOX),ct=i.getParameter(i.VIEWPORT),ht=new ie().fromArray(st),W=new ie().fromArray(ct);function rt($,At,xt,wt){let Lt=new Uint8Array(4),Pt=i.createTexture();i.bindTexture($,Pt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<xt;Xt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(At+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Pt}let Mt={};Mt[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),K(i.DEPTH_TEST),c.setFunc(xi),Z(!1),nt(Pc),K(i.CULL_FACE),T(gi);function K($){u[$]!==!0&&(i.enable($),u[$]=!0)}function k($){u[$]!==!1&&(i.disable($),u[$]=!1)}function Y($,At){return d[$]!==At?(i.bindFramebuffer($,At),d[$]=At,$===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),$===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function j($,At){let xt=m,wt=!1;if($){xt=p.get(At),xt===void 0&&(xt=[],p.set(At,xt));let Lt=$.textures;if(xt.length!==Lt.length||xt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Xt=Lt.length;Pt<Xt;Pt++)xt[Pt]=i.COLOR_ATTACHMENT0+Pt;xt.length=Lt.length,wt=!0}}else xt[0]!==i.BACK&&(xt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(xt)}function pt($){return a!==$?(i.useProgram($),a=$,!0):!1}let ut={[$n]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Nh]:i.FUNC_REVERSE_SUBTRACT};ut[zh]=i.MIN,ut[Oh]=i.MAX;let N={[sc]:i.ZERO,[$r]:i.ONE,[Bh]:i.SRC_COLOR,[Wa]:i.SRC_ALPHA,[Wh]:i.SRC_ALPHA_SATURATE,[rc]:i.DST_COLOR,[Hh]:i.DST_ALPHA,[kh]:i.ONE_MINUS_SRC_COLOR,[gs]:i.ONE_MINUS_SRC_ALPHA,[Gh]:i.ONE_MINUS_DST_COLOR,[Vh]:i.ONE_MINUS_DST_ALPHA,[qh]:i.CONSTANT_COLOR,[Xh]:i.ONE_MINUS_CONSTANT_COLOR,[Yh]:i.CONSTANT_ALPHA,[$h]:i.ONE_MINUS_CONSTANT_ALPHA};function T($,At,xt,wt,Lt,Pt,Xt,ne,ue,oe){if($===gi){_===!0&&(k(i.BLEND),_=!1);return}if(_===!1&&(K(i.BLEND),_=!0),$!==Cs){if($!==v||oe!==y){if((f!==$n||x!==$n)&&(i.blendEquation(i.FUNC_ADD),f=$n,x=$n),oe)switch($){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.ONE,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ic:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}U=null,C=null,D=null,E=null,w.set(0,0,0),A=0,v=$,y=oe}return}Lt=Lt||At,Pt=Pt||xt,Xt=Xt||wt,(At!==f||Lt!==x)&&(i.blendEquationSeparate(ut[At],ut[Lt]),f=At,x=Lt),(xt!==U||wt!==C||Pt!==D||Xt!==E)&&(i.blendFuncSeparate(N[xt],N[wt],N[Pt],N[Xt]),U=xt,C=wt,D=Pt,E=Xt),(ne.equals(w)===!1||ue!==A)&&(i.blendColor(ne.r,ne.g,ne.b,ue),w.copy(ne),A=ue),v=$,y=!1}function lt($,At){$.side===me?k(i.CULL_FACE):K(i.CULL_FACE);let xt=$.side===nn;At&&(xt=!xt),Z(xt),$.blending===fs&&$.transparent===!1?T(gi):T($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),c.setFunc($.depthFunc),c.setTest($.depthTest),c.setMask($.depthWrite),r.setMask($.colorWrite);let wt=$.stencilWrite;o.setTest(wt),wt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),gt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z($){g!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),g=$)}function nt($){$!==Lh?(K(i.CULL_FACE),$!==M&&($===Pc?i.cullFace(i.BACK):$===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),M=$}function at($){$!==I&&(F&&i.lineWidth($),I=$)}function gt($,At,xt){$?(K(i.POLYGON_OFFSET_FILL),(P!==At||R!==xt)&&(i.polygonOffset(At,xt),P=At,R=xt)):k(i.POLYGON_OFFSET_FILL)}function ot($){$?K(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function S($){$===void 0&&($=i.TEXTURE0+O-1),Q!==$&&(i.activeTexture($),Q=$)}function b($,At,xt){xt===void 0&&(Q===null?xt=i.TEXTURE0+O-1:xt=Q);let wt=B[xt];wt===void 0&&(wt={type:void 0,texture:void 0},B[xt]=wt),(wt.type!==$||wt.texture!==At)&&(Q!==xt&&(i.activeTexture(xt),Q=xt),i.bindTexture($,At||Mt[$]),wt.type=$,wt.texture=At)}function G(){let $=B[Q];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function H(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function X(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function tt(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function vt(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ct(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Vt($){ht.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),ht.copy($))}function Ut($){W.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),W.copy($))}function Zt($,At){let xt=h.get(At);xt===void 0&&(xt=new WeakMap,h.set(At,xt));let wt=xt.get($);wt===void 0&&(wt=i.getUniformBlockIndex(At,$.name),xt.set($,wt))}function Wt($,At){let wt=h.get(At).get($);l.get(At)!==wt&&(i.uniformBlockBinding(At,wt,$.__bindingPointIndex),l.set(At,wt))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Q=null,B={},d={},p=new WeakMap,m=[],a=null,_=!1,v=null,f=null,U=null,C=null,x=null,D=null,E=null,w=new he(0,0,0),A=0,y=!1,g=null,M=null,I=null,P=null,R=null,ht.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:K,disable:k,bindFramebuffer:Y,drawBuffers:j,useProgram:pt,setBlending:T,setMaterial:lt,setFlipSided:Z,setCullFace:nt,setLineWidth:at,setPolygonOffset:gt,setScissorTest:ot,activeTexture:S,bindTexture:b,unbindTexture:G,compressedTexImage2D:H,compressedTexImage3D:X,texImage2D:Et,texImage3D:Ot,updateUBOMapping:Zt,uniformBlockBinding:Wt,texStorage2D:Ct,texStorage3D:yt,texSubImage2D:tt,texSubImage3D:vt,compressedTexSubImage2D:mt,compressedTexSubImage3D:_t,scissor:Vt,viewport:Ut,reset:ae}}function Rl(i,t,e,n){let s=S0(n);switch(e){case zl:return i*t;case Ol:return i*t;case Bl:return i*t*2;case Js:return i*t/s.components*s.byteLength;case lc:return i*t/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case hc:return i*t*2/s.components*s.byteLength;case Kr:return i*t*3/s.components*s.byteLength;case Fe:return i*t*4/s.components*s.byteLength;case uc:return i*t*4/s.components*s.byteLength;case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Pr:case Ir:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(i,16)*Math.max(t,8)/4;case eo:case io:return Math.max(i,8)*Math.max(t,8)/2;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lr:case wo:case So:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Hl:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case To:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S0(i){switch(i){case Qn:case Dl:return{byteLength:1,components:1};case qs:case Fl:case fn:return{byteLength:2,components:1};case oc:case cc:return{byteLength:2,components:4};case Rn:case ac:case An:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function E0(i,t,e,n,s,r,c){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ee,u=new WeakMap,d,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function a(S,b){return m?new OffscreenCanvas(S,b):Fr("canvas")}function _(S,b,G){let H=1,X=ot(S);if((X.width>G||X.height>G)&&(H=G/Math.max(X.width,X.height)),H<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let tt=Math.floor(H*X.width),vt=Math.floor(H*X.height);d===void 0&&(d=a(tt,vt));let mt=b?a(tt,vt):d;return mt.width=tt,mt.height=vt,mt.getContext("2d").drawImage(S,0,0,tt,vt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+tt+"x"+vt+")."),mt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),S;return S}function v(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function U(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(S,b,G,H,X=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let tt=b;if(b===i.RED&&(G===i.FLOAT&&(tt=i.R32F),G===i.HALF_FLOAT&&(tt=i.R16F),G===i.UNSIGNED_BYTE&&(tt=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.R8UI),G===i.UNSIGNED_SHORT&&(tt=i.R16UI),G===i.UNSIGNED_INT&&(tt=i.R32UI),G===i.BYTE&&(tt=i.R8I),G===i.SHORT&&(tt=i.R16I),G===i.INT&&(tt=i.R32I)),b===i.RG&&(G===i.FLOAT&&(tt=i.RG32F),G===i.HALF_FLOAT&&(tt=i.RG16F),G===i.UNSIGNED_BYTE&&(tt=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RG8UI),G===i.UNSIGNED_SHORT&&(tt=i.RG16UI),G===i.UNSIGNED_INT&&(tt=i.RG32UI),G===i.BYTE&&(tt=i.RG8I),G===i.SHORT&&(tt=i.RG16I),G===i.INT&&(tt=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),G===i.UNSIGNED_INT&&(tt=i.RGB32UI),G===i.BYTE&&(tt=i.RGB8I),G===i.SHORT&&(tt=i.RGB16I),G===i.INT&&(tt=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),G===i.UNSIGNED_INT&&(tt=i.RGBA32UI),G===i.BYTE&&(tt=i.RGBA8I),G===i.SHORT&&(tt=i.RGBA16I),G===i.INT&&(tt=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),b===i.RGBA){let vt=X?Jr:le.getTransfer(H);G===i.FLOAT&&(tt=i.RGBA32F),G===i.HALF_FLOAT&&(tt=i.RGBA16F),G===i.UNSIGNED_BYTE&&(tt=vt===xe?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(S,b){let G;return S?b===null||b===Rn||b===ys?G=i.DEPTH24_STENCIL8:b===An?G=i.DEPTH32F_STENCIL8:b===qs&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Rn||b===ys?G=i.DEPTH_COMPONENT24:b===An?G=i.DEPTH_COMPONENT32F:b===qs&&(G=i.DEPTH_COMPONENT16),G}function D(S,b){return v(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ke&&S.minFilter!==Ee?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function E(S){let b=S.target;b.removeEventListener("dispose",E),A(b),b.isVideoTexture&&u.delete(b)}function w(S){let b=S.target;b.removeEventListener("dispose",w),g(b)}function A(S){let b=n.get(S);if(b.__webglInit===void 0)return;let G=S.source,H=p.get(G);if(H){let X=H[b.__cacheKey];X.usedTimes--,X.usedTimes===0&&y(S),Object.keys(H).length===0&&p.delete(G)}n.remove(S)}function y(S){let b=n.get(S);i.deleteTexture(b.__webglTexture);let G=S.source,H=p.get(G);delete H[b.__cacheKey],c.memory.textures--}function g(S){let b=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let X=0;X<b.__webglFramebuffer[H].length;X++)i.deleteFramebuffer(b.__webglFramebuffer[H][X]);else i.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)i.deleteFramebuffer(b.__webglFramebuffer[H]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=S.textures;for(let H=0,X=G.length;H<X;H++){let tt=n.get(G[H]);tt.__webglTexture&&(i.deleteTexture(tt.__webglTexture),c.memory.textures--),n.remove(G[H])}n.remove(S)}let M=0;function I(){M=0}function P(){let S=M;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),M+=1,S}function R(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function O(S,b){let G=n.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.version>0&&G.__version!==S.version){let H=S.image;if(H===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(G,S,b);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function F(S,b){let G=n.get(S);if(S.version>0&&G.__version!==S.version){W(G,S,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function V(S,b){let G=n.get(S);if(S.version>0&&G.__version!==S.version){W(G,S,b);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function z(S,b){let G=n.get(S);if(S.version>0&&G.__version!==S.version){rt(G,S,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let Q={[jn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[to]:i.MIRRORED_REPEAT},B={[Ke]:i.NEAREST,[su]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[Ee]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[Ze]:i.LINEAR_MIPMAP_LINEAR},st={[lu]:i.NEVER,[mu]:i.ALWAYS,[hu]:i.LESS,[jr]:i.LEQUAL,[uu]:i.EQUAL,[pu]:i.GEQUAL,[fu]:i.GREATER,[du]:i.NOTEQUAL};function ct(S,b){if(b.type===An&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ee||b.magFilter===da||b.magFilter===ir||b.magFilter===Ze||b.minFilter===Ee||b.minFilter===da||b.minFilter===ir||b.minFilter===Ze)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,Q[b.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,Q[b.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,Q[b.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,B[b.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,B[b.minFilter]),b.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,st[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ke||b.minFilter!==ir&&b.minFilter!==Ze||b.type===An&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ht(S,b){let G=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",E));let H=b.source,X=p.get(H);X===void 0&&(X={},p.set(H,X));let tt=R(b);if(tt!==S.__cacheKey){X[tt]===void 0&&(X[tt]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,G=!0),X[tt].usedTimes++;let vt=X[S.__cacheKey];vt!==void 0&&(X[S.__cacheKey].usedTimes--,vt.usedTimes===0&&y(b)),S.__cacheKey=tt,S.__webglTexture=X[tt].texture}return G}function W(S,b,G){let H=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=i.TEXTURE_3D);let X=ht(S,b),tt=b.source;e.bindTexture(H,S.__webglTexture,i.TEXTURE0+G);let vt=n.get(tt);if(tt.version!==vt.__version||X===!0){e.activeTexture(i.TEXTURE0+G);let mt=le.getPrimaries(le.workingColorSpace),_t=b.colorSpace===mi?null:le.getPrimaries(b.colorSpace),Ct=b.colorSpace===mi||mt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let yt=_(b.image,!1,s.maxTextureSize);yt=gt(b,yt);let Et=r.convert(b.format,b.colorSpace),Ot=r.convert(b.type),Vt=C(b.internalFormat,Et,Ot,b.colorSpace,b.isVideoTexture);ct(H,b);let Ut,Zt=b.mipmaps,Wt=b.isVideoTexture!==!0,ae=vt.__version===void 0||X===!0,$=tt.dataReady,At=D(b,yt);if(b.isDepthTexture)Vt=x(b.format===_s,b.type),ae&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,Vt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Vt,yt.width,yt.height,0,Et,Ot,null));else if(b.isDataTexture)if(Zt.length>0){Wt&&ae&&e.texStorage2D(i.TEXTURE_2D,At,Vt,Zt[0].width,Zt[0].height);for(let xt=0,wt=Zt.length;xt<wt;xt++)Ut=Zt[xt],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Et,Ot,Ut.data):e.texImage2D(i.TEXTURE_2D,xt,Vt,Ut.width,Ut.height,0,Et,Ot,Ut.data);b.generateMipmaps=!1}else Wt?(ae&&e.texStorage2D(i.TEXTURE_2D,At,Vt,yt.width,yt.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Et,Ot,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Vt,yt.width,yt.height,0,Et,Ot,yt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Vt,Zt[0].width,Zt[0].height,yt.depth);for(let xt=0,wt=Zt.length;xt<wt;xt++)if(Ut=Zt[xt],b.format!==Fe)if(Et!==null)if(Wt){if($)if(b.layerUpdates.size>0){let Lt=Rl(Ut.width,Ut.height,b.format,b.type);for(let Pt of b.layerUpdates){let Xt=Ut.data.subarray(Pt*Lt/Ut.data.BYTES_PER_ELEMENT,(Pt+1)*Lt/Ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Pt,Ut.width,Ut.height,1,Et,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,yt.depth,Et,Ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,Vt,Ut.width,Ut.height,yt.depth,0,Ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,Ut.width,Ut.height,yt.depth,Et,Ot,Ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,Vt,Ut.width,Ut.height,yt.depth,0,Et,Ot,Ut.data)}else{Wt&&ae&&e.texStorage2D(i.TEXTURE_2D,At,Vt,Zt[0].width,Zt[0].height);for(let xt=0,wt=Zt.length;xt<wt;xt++)Ut=Zt[xt],b.format!==Fe?Et!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Et,Ut.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,Vt,Ut.width,Ut.height,0,Ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?$&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Ut.width,Ut.height,Et,Ot,Ut.data):e.texImage2D(i.TEXTURE_2D,xt,Vt,Ut.width,Ut.height,0,Et,Ot,Ut.data)}else if(b.isDataArrayTexture)if(Wt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,Vt,yt.width,yt.height,yt.depth),$)if(b.layerUpdates.size>0){let xt=Rl(yt.width,yt.height,b.format,b.type);for(let wt of b.layerUpdates){let Lt=yt.data.subarray(wt*xt/yt.data.BYTES_PER_ELEMENT,(wt+1)*xt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,yt.width,yt.height,1,Et,Ot,Lt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Et,Ot,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Vt,yt.width,yt.height,yt.depth,0,Et,Ot,yt.data);else if(b.isData3DTexture)Wt?(ae&&e.texStorage3D(i.TEXTURE_3D,At,Vt,yt.width,yt.height,yt.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Et,Ot,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Vt,yt.width,yt.height,yt.depth,0,Et,Ot,yt.data);else if(b.isFramebufferTexture){if(ae)if(Wt)e.texStorage2D(i.TEXTURE_2D,At,Vt,yt.width,yt.height);else{let xt=yt.width,wt=yt.height;for(let Lt=0;Lt<At;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Vt,xt,wt,0,Et,Ot,null),xt>>=1,wt>>=1}}else if(Zt.length>0){if(Wt&&ae){let xt=ot(Zt[0]);e.texStorage2D(i.TEXTURE_2D,At,Vt,xt.width,xt.height)}for(let xt=0,wt=Zt.length;xt<wt;xt++)Ut=Zt[xt],Wt?$&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Et,Ot,Ut):e.texImage2D(i.TEXTURE_2D,xt,Vt,Et,Ot,Ut);b.generateMipmaps=!1}else if(Wt){if(ae){let xt=ot(yt);e.texStorage2D(i.TEXTURE_2D,At,Vt,xt.width,xt.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,Ot,yt)}else e.texImage2D(i.TEXTURE_2D,0,Vt,Et,Ot,yt);v(b)&&f(H),vt.__version=tt.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function rt(S,b,G){if(b.image.length!==6)return;let H=ht(S,b),X=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+G);let tt=n.get(X);if(X.version!==tt.__version||H===!0){e.activeTexture(i.TEXTURE0+G);let vt=le.getPrimaries(le.workingColorSpace),mt=b.colorSpace===mi?null:le.getPrimaries(b.colorSpace),_t=b.colorSpace===mi||vt===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Ct=b.isCompressedTexture||b.image[0].isCompressedTexture,yt=b.image[0]&&b.image[0].isDataTexture,Et=[];for(let wt=0;wt<6;wt++)!Ct&&!yt?Et[wt]=_(b.image[wt],!0,s.maxCubemapSize):Et[wt]=yt?b.image[wt].image:b.image[wt],Et[wt]=gt(b,Et[wt]);let Ot=Et[0],Vt=r.convert(b.format,b.colorSpace),Ut=r.convert(b.type),Zt=C(b.internalFormat,Vt,Ut,b.colorSpace),Wt=b.isVideoTexture!==!0,ae=tt.__version===void 0||H===!0,$=X.dataReady,At=D(b,Ot);ct(i.TEXTURE_CUBE_MAP,b);let xt;if(Ct){Wt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,Ot.width,Ot.height);for(let wt=0;wt<6;wt++){xt=Et[wt].mipmaps;for(let Lt=0;Lt<xt.length;Lt++){let Pt=xt[Lt];b.format!==Fe?Vt!==null?Wt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,0,0,Pt.width,Pt.height,Vt,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,Zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,0,0,Pt.width,Pt.height,Vt,Ut,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt,Zt,Pt.width,Pt.height,0,Vt,Ut,Pt.data)}}}else{if(xt=b.mipmaps,Wt&&ae){xt.length>0&&At++;let wt=ot(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Zt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(yt){Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Et[wt].width,Et[wt].height,Vt,Ut,Et[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Zt,Et[wt].width,Et[wt].height,0,Vt,Ut,Et[wt].data);for(let Lt=0;Lt<xt.length;Lt++){let Xt=xt[Lt].image[wt].image;Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,0,0,Xt.width,Xt.height,Vt,Ut,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,Zt,Xt.width,Xt.height,0,Vt,Ut,Xt.data)}}else{Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Vt,Ut,Et[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Zt,Vt,Ut,Et[wt]);for(let Lt=0;Lt<xt.length;Lt++){let Pt=xt[Lt];Wt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,0,0,Vt,Ut,Pt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Lt+1,Zt,Vt,Ut,Pt.image[wt])}}}v(b)&&f(i.TEXTURE_CUBE_MAP),tt.__version=X.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function Mt(S,b,G,H,X,tt){let vt=r.convert(G.format,G.colorSpace),mt=r.convert(G.type),_t=C(G.internalFormat,vt,mt,G.colorSpace),Ct=n.get(b),yt=n.get(G);if(yt.__renderTarget=b,!Ct.__hasExternalTextures){let Et=Math.max(1,b.width>>tt),Ot=Math.max(1,b.height>>tt);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?e.texImage3D(X,tt,_t,Et,Ot,b.depth,0,vt,mt,null):e.texImage2D(X,tt,_t,Et,Ot,0,vt,mt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),nt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,H,X,yt.__webglTexture,0,Z(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,H,X,yt.__webglTexture,tt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(S,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,S),b.depthBuffer){let H=b.depthTexture,X=H&&H.isDepthTexture?H.type:null,tt=x(b.stencilBuffer,X),vt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=Z(b);nt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt,tt,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt,tt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,tt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,S)}else{let H=b.textures;for(let X=0;X<H.length;X++){let tt=H[X],vt=r.convert(tt.format,tt.colorSpace),mt=r.convert(tt.type),_t=C(tt.internalFormat,vt,mt,tt.colorSpace),Ct=Z(b);G&&nt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,_t,b.width,b.height):nt(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function k(S,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let H=n.get(b.depthTexture);H.__renderTarget=b,(!H.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),O(b.depthTexture,0);let X=H.__webglTexture,tt=Z(b);if(b.depthTexture.format===ds)nt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,X,0);else if(b.depthTexture.format===_s)nt(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,X,0);else throw new Error("Unknown depthTexture format")}function Y(S){let b=n.get(S),G=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let H=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",X)};H.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=H}if(S.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");k(b.__webglFramebuffer,S)}else if(G){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=i.createRenderbuffer(),K(b.__webglDepthbuffer[H],S,!1);else{let X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=b.__webglDepthbuffer[H];i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,tt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),K(b.__webglDepthbuffer,S,!1);else{let H=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,X)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(S,b,G){let H=n.get(S);b!==void 0&&Mt(H.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&Y(S)}function pt(S){let b=S.texture,G=n.get(S),H=n.get(b);S.addEventListener("dispose",w);let X=S.textures,tt=S.isWebGLCubeRenderTarget===!0,vt=X.length>1;if(vt||(H.__webglTexture===void 0&&(H.__webglTexture=i.createTexture()),H.__version=b.version,c.memory.textures++),tt){G.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[mt]=[];for(let _t=0;_t<b.mipmaps.length;_t++)G.__webglFramebuffer[mt][_t]=i.createFramebuffer()}else G.__webglFramebuffer[mt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let mt=0;mt<b.mipmaps.length;mt++)G.__webglFramebuffer[mt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(vt)for(let mt=0,_t=X.length;mt<_t;mt++){let Ct=n.get(X[mt]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),c.memory.textures++)}if(S.samples>0&&nt(S)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let mt=0;mt<X.length;mt++){let _t=X[mt];G.__webglColorRenderbuffer[mt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[mt]);let Ct=r.convert(_t.format,_t.colorSpace),yt=r.convert(_t.type),Et=C(_t.internalFormat,Ct,yt,_t.colorSpace,S.isXRRenderTarget===!0),Ot=Z(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Et,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,G.__webglColorRenderbuffer[mt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),K(G.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(tt){e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture),ct(i.TEXTURE_CUBE_MAP,b);for(let mt=0;mt<6;mt++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Mt(G.__webglFramebuffer[mt][_t],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,_t);else Mt(G.__webglFramebuffer[mt],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);v(b)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(vt){for(let mt=0,_t=X.length;mt<_t;mt++){let Ct=X[mt],yt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),ct(i.TEXTURE_2D,Ct),Mt(G.__webglFramebuffer,S,Ct,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,0),v(Ct)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let mt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(mt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(mt,H.__webglTexture),ct(mt,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)Mt(G.__webglFramebuffer[_t],S,b,i.COLOR_ATTACHMENT0,mt,_t);else Mt(G.__webglFramebuffer,S,b,i.COLOR_ATTACHMENT0,mt,0);v(b)&&f(mt),e.unbindTexture()}S.depthBuffer&&Y(S)}function ut(S){let b=S.textures;for(let G=0,H=b.length;G<H;G++){let X=b[G];if(v(X)){let tt=U(S),vt=n.get(X).__webglTexture;e.bindTexture(tt,vt),f(tt),e.unbindTexture()}}}let N=[],T=[];function lt(S){if(S.samples>0){if(nt(S)===!1){let b=S.textures,G=S.width,H=S.height,X=i.COLOR_BUFFER_BIT,tt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(S),mt=b.length>1;if(mt)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),mt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Ct=n.get(b[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,G,H,0,0,G,H,X,i.NEAREST),l===!0&&(N.length=0,T.length=0,N.push(i.COLOR_ATTACHMENT0+_t),S.depthBuffer&&S.resolveDepthBuffer===!1&&(N.push(tt),T.push(tt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),mt)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,vt.__webglColorRenderbuffer[_t]);let Ct=n.get(b[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Z(S){return Math.min(s.maxSamples,S.samples)}function nt(S){let b=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function at(S){let b=c.render.frame;u.get(S)!==b&&(u.set(S,b),S.update())}function gt(S,b){let G=S.colorSpace,H=S.format,X=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||G!==bi&&G!==mi&&(le.getTransfer(G)===xe?(H!==Fe||X!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function ot(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(h.width=S.naturalWidth||S.width,h.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(h.width=S.displayWidth,h.height=S.displayHeight):(h.width=S.width,h.height=S.height),h}this.allocateTextureUnit=P,this.resetTextureUnits=I,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=z,this.rebindTextures=j,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=nt}function T0(i,t){function e(n,s=mi){let r,c=le.getTransfer(s);if(n===Qn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Dl)return i.BYTE;if(n===Fl)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===fn)return i.HALF_FLOAT;if(n===zl)return i.ALPHA;if(n===Kr)return i.RGB;if(n===Fe)return i.RGBA;if(n===Ol)return i.LUMINANCE;if(n===Bl)return i.LUMINANCE_ALPHA;if(n===ds)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===Js)return i.RED;if(n===lc)return i.RED_INTEGER;if(n===kl)return i.RG;if(n===hc)return i.RG_INTEGER;if(n===uc)return i.RGBA_INTEGER;if(n===Rr||n===Cr||n===Pr||n===Ir)if(c===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Rr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Rr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eo||n===no||n===io||n===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ro||n===ao||n===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ro||n===ao)return c===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===oo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===co||n===lo||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===vo||n===xo||n===yo||n===_o||n===Mo||n===bo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ho)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_o)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bo)return c===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lr||n===wo||n===So)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lr)return c===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===So)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hl||n===Eo||n===To||n===Ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ys?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ho=class extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Me=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,c=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){c=!0;for(let _ of t.hand.values()){let v=e.getJointPose(_,n),f=this._getHandJoint(h,_);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),m=.02,a=.005;h.inputState.pinching&&p>m+a?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&p<=m-a&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},R0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,C0=`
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

}`,Vo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new hn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Je({vertexShader:R0,fragmentShader:C0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Go=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,c=null,o="local-floor",l=1,h=null,u=null,d=null,p=null,m=null,a=null,_=new Vo,v=e.getContextAttributes(),f=null,U=null,C=[],x=[],D=new ee,E=null,w=new Ne;w.viewport=new ie;let A=new Ne;A.viewport=new ie;let y=[w,A],g=new Ho,M=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let rt=C[W];return rt===void 0&&(rt=new Ws,C[W]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(W){let rt=C[W];return rt===void 0&&(rt=new Ws,C[W]=rt),rt.getGripSpace()},this.getHand=function(W){let rt=C[W];return rt===void 0&&(rt=new Ws,C[W]=rt),rt.getHandSpace()};function P(W){let rt=x.indexOf(W.inputSource);if(rt===-1)return;let Mt=C[rt];Mt!==void 0&&(Mt.update(W.inputSource,W.frame,h||c),Mt.dispatchEvent({type:W.type,data:W.inputSource}))}function R(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",O);for(let W=0;W<C.length;W++){let rt=x[W];rt!==null&&(x[W]=null,C[W].disconnect(rt))}M=null,I=null,_.reset(),t.setRenderTarget(f),m=null,p=null,d=null,s=null,U=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return d},this.getFrame=function(){return a},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",R),s.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let rt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),U=new He(m.framebufferWidth,m.framebufferHeight,{format:Fe,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let rt=null,Mt=null,K=null;v.depth&&(K=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=v.stencil?_s:ds,Mt=v.stencil?ys:Rn);let k={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(k),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),U=new He(p.textureWidth,p.textureHeight,{format:Fe,type:Qn,depthTexture:new Mi(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(l),h=null,c=await s.requestReferenceSpace(o),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(W){for(let rt=0;rt<W.removed.length;rt++){let Mt=W.removed[rt],K=x.indexOf(Mt);K>=0&&(x[K]=null,C[K].disconnect(Mt))}for(let rt=0;rt<W.added.length;rt++){let Mt=W.added[rt],K=x.indexOf(Mt);if(K===-1){for(let Y=0;Y<C.length;Y++)if(Y>=x.length){x.push(Mt),K=Y;break}else if(x[Y]===null){x[Y]=Mt,K=Y;break}if(K===-1)break}let k=C[K];k&&k.connect(Mt)}}let F=new q,V=new q;function z(W,rt,Mt){F.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(Mt.matrixWorld);let K=F.distanceTo(V),k=rt.projectionMatrix.elements,Y=Mt.projectionMatrix.elements,j=k[14]/(k[10]-1),pt=k[14]/(k[10]+1),ut=(k[9]+1)/k[5],N=(k[9]-1)/k[5],T=(k[8]-1)/k[0],lt=(Y[8]+1)/Y[0],Z=j*T,nt=j*lt,at=K/(-T+lt),gt=at*-T;if(rt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(gt),W.translateZ(at),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),k[10]===-1)W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let ot=j+at,S=pt+at,b=Z-gt,G=nt+(K-gt),H=ut*pt/S*ot,X=N*pt/S*ot;W.projectionMatrix.makePerspective(b,G,H,X,ot,S),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Q(W,rt){rt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(rt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let rt=W.near,Mt=W.far;_.texture!==null&&(_.depthNear>0&&(rt=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),g.near=A.near=w.near=rt,g.far=A.far=w.far=Mt,(M!==g.near||I!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),M=g.near,I=g.far),w.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,g.layers.mask=w.layers.mask|A.layers.mask;let K=W.parent,k=g.cameras;Q(g,K);for(let Y=0;Y<k.length;Y++)Q(k[Y],K);k.length===2?z(g,w,A):g.projectionMatrix.copy(w.projectionMatrix),B(W,g,K)};function B(W,rt,Mt){Mt===null?W.matrix.copy(rt.matrixWorld):(W.matrix.copy(Mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(rt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(rt.projectionMatrix),W.projectionMatrixInverse.copy(rt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(g)};let st=null;function ct(W,rt){if(u=rt.getViewerPose(h||c),a=rt,u!==null){let Mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(U,m.framebuffer),t.setRenderTarget(U));let K=!1;Mt.length!==g.cameras.length&&(g.cameras.length=0,K=!0);for(let Y=0;Y<Mt.length;Y++){let j=Mt[Y],pt=null;if(m!==null)pt=m.getViewport(j);else{let N=d.getViewSubImage(p,j);pt=N.viewport,Y===0&&(t.setRenderTargetTextures(U,N.colorTexture,p.ignoreDepthValues?void 0:N.depthStencilTexture),t.setRenderTarget(U))}let ut=y[Y];ut===void 0&&(ut=new Ne,ut.layers.enable(Y),ut.viewport=new ie,y[Y]=ut),ut.matrix.fromArray(j.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(j.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(pt.x,pt.y,pt.width,pt.height),Y===0&&(g.matrix.copy(ut.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),K===!0&&g.cameras.push(ut)}let k=s.enabledFeatures;if(k&&k.includes("depth-sensing")){let Y=d.getDepthInformation(Mt[0]);Y&&Y.isValid&&Y.texture&&_.init(t,Y,s.renderState)}}for(let Mt=0;Mt<C.length;Mt++){let K=x[Mt],k=C[Mt];K!==null&&k!==void 0&&k.update(K,rt,h||c)}st&&st(W,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),a=null}let ht=new Xl;ht.setAnimationLoop(ct),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}},Pi=new qe,P0=new qt;function I0(i,t){function e(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function n(v,f){f.color.getRGB(v.fogColor.value,ql(i)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function s(v,f,U,C,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(v,f):f.isMeshToonMaterial?(r(v,f),d(v,f)):f.isMeshPhongMaterial?(r(v,f),u(v,f)):f.isMeshStandardMaterial?(r(v,f),p(v,f),f.isMeshPhysicalMaterial&&m(v,f,x)):f.isMeshMatcapMaterial?(r(v,f),a(v,f)):f.isMeshDepthMaterial?r(v,f):f.isMeshDistanceMaterial?(r(v,f),_(v,f)):f.isMeshNormalMaterial?r(v,f):f.isLineBasicMaterial?(c(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,U,C):f.isSpriteMaterial?h(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,e(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===nn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,e(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===nn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,e(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,e(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);let U=t.get(f),C=U.envMap,x=U.envMapRotation;C&&(v.envMap.value=C,Pi.copy(x),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),v.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(Pi)),v.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,v.aoMapTransform))}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,U,C){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*U,v.scale.value=C*.5,f.map&&(v.map.value=f.map,e(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,e(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,e(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function u(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function d(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function p(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,U){v.ior.value=f.ior,f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===nn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=U.texture,v.transmissionSamplerSize.value.set(U.width,U.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,v.specularIntensityMapTransform))}function a(v,f){f.matcap&&(v.matcap.value=f.matcap)}function _(v,f){let U=t.get(f).light;v.referencePosition.value.setFromMatrixPosition(U.matrixWorld),v.nearDistance.value=U.shadow.camera.near,v.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function L0(i,t,e,n){let s={},r={},c=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(U,C){let x=C.program;n.uniformBlockBinding(U,x)}function h(U,C){let x=s[U.id];x===void 0&&(a(U),x=u(U),s[U.id]=x,U.addEventListener("dispose",v));let D=C.program;n.updateUBOMapping(U,D);let E=t.render.frame;r[U.id]!==E&&(p(U),r[U.id]=E)}function u(U){let C=d();U.__bindingPointIndex=C;let x=i.createBuffer(),D=U.__size,E=U.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,x),x}function d(){for(let U=0;U<o;U++)if(c.indexOf(U)===-1)return c.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(U){let C=s[U.id],x=U.uniforms,D=U.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let E=0,w=x.length;E<w;E++){let A=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,g=A.length;y<g;y++){let M=A[y];if(m(M,E,y,D)===!0){let I=M.__offset,P=Array.isArray(M.value)?M.value:[M.value],R=0;for(let O=0;O<P.length;O++){let F=P[O],V=_(F);typeof F=="number"||typeof F=="boolean"?(M.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,I+R,M.__data)):F.isMatrix3?(M.__data[0]=F.elements[0],M.__data[1]=F.elements[1],M.__data[2]=F.elements[2],M.__data[3]=0,M.__data[4]=F.elements[3],M.__data[5]=F.elements[4],M.__data[6]=F.elements[5],M.__data[7]=0,M.__data[8]=F.elements[6],M.__data[9]=F.elements[7],M.__data[10]=F.elements[8],M.__data[11]=0):(F.toArray(M.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(U,C,x,D){let E=U.value,w=C+"_"+x;if(D[w]===void 0)return typeof E=="number"||typeof E=="boolean"?D[w]=E:D[w]=E.clone(),!0;{let A=D[w];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return D[w]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function a(U){let C=U.uniforms,x=0,D=16;for(let w=0,A=C.length;w<A;w++){let y=Array.isArray(C[w])?C[w]:[C[w]];for(let g=0,M=y.length;g<M;g++){let I=y[g],P=Array.isArray(I.value)?I.value:[I.value];for(let R=0,O=P.length;R<O;R++){let F=P[R],V=_(F),z=x%D,Q=z%V.boundary,B=z+Q;x+=Q,B!==0&&D-B<V.storage&&(x+=D-B),I.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=V.storage}}}let E=x%D;return E>0&&(x+=D-E),U.__size=x,U.__cache={},this}function _(U){let C={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(C.boundary=4,C.storage=4):U.isVector2?(C.boundary=8,C.storage=8):U.isVector3||U.isColor?(C.boundary=16,C.storage=12):U.isVector4?(C.boundary=16,C.storage=16):U.isMatrix3?(C.boundary=48,C.storage=48):U.isMatrix4?(C.boundary=64,C.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),C}function v(U){let C=U.target;C.removeEventListener("dispose",v);let x=c.indexOf(C.__bindingPointIndex);c.splice(x,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function f(){for(let U in s)i.deleteBuffer(s[U]);c=[],s={},r={}}return{bind:l,update:h,dispose:f}}var Wr=class{constructor(t={}){let{canvas:e=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=c;let a=new Uint32Array(4),_=new Int32Array(4),v=null,f=null,U=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vn,this.toneMapping=zn,this.toneMappingExposure=1;let x=this,D=!1,E=0,w=0,A=null,y=-1,g=null,M=new ie,I=new ie,P=null,R=new he(0),O=0,F=e.width,V=e.height,z=1,Q=null,B=null,st=new ie(0,0,F,V),ct=new ie(0,0,F,V),ht=!1,W=new _i,rt=!1,Mt=!1,K=new qt,k=new qt,Y=new q,j=new ie,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function N(){return A===null?z:1}let T=n;function lt(L,et){return e.getContext(L,et)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ic}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),T===null){let et="webgl2";if(T=lt(et,L),T===null)throw lt(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Z,nt,at,gt,ot,S,b,G,H,X,tt,vt,mt,_t,Ct,yt,Et,Ot,Vt,Ut,Zt,Wt,ae,$;function At(){Z=new $p(T),Z.init(),Wt=new T0(T,Z),nt=new Vp(T,Z,t,Wt),at=new w0(T,Z),nt.reverseDepthBuffer&&p&&at.buffers.depth.setReversed(!0),gt=new Jp(T),ot=new h0,S=new E0(T,Z,at,ot,nt,Wt,gt),b=new Wp(x),G=new Yp(x),H=new sf(T),ae=new kp(T,H),X=new Zp(T,H,gt,ae),tt=new Qp(T,X,H,gt),Vt=new jp(T,nt,S),yt=new Gp(ot),vt=new l0(x,b,G,Z,nt,ae,yt),mt=new I0(x,ot),_t=new f0,Ct=new x0(Z),Ot=new Bp(x,b,G,at,tt,m,l),Et=new M0(x,tt,nt),$=new L0(T,gt,nt,at),Ut=new Hp(T,Z,gt),Zt=new Kp(T,Z,gt),gt.programs=vt.programs,x.capabilities=nt,x.extensions=Z,x.properties=ot,x.renderLists=_t,x.shadowMap=Et,x.state=at,x.info=gt}At();let xt=new Go(x,T);this.xr=xt,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let L=Z.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Z.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(L){L!==void 0&&(z=L,this.setSize(F,V,!1))},this.getSize=function(L){return L.set(F,V)},this.setSize=function(L,et,ft=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=L,V=et,e.width=Math.floor(L*z),e.height=Math.floor(et*z),ft===!0&&(e.style.width=L+"px",e.style.height=et+"px"),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(F*z,V*z).floor()},this.setDrawingBufferSize=function(L,et,ft){F=L,V=et,z=ft,e.width=Math.floor(L*ft),e.height=Math.floor(et*ft),this.setViewport(0,0,L,et)},this.getCurrentViewport=function(L){return L.copy(M)},this.getViewport=function(L){return L.copy(st)},this.setViewport=function(L,et,ft,dt){L.isVector4?st.set(L.x,L.y,L.z,L.w):st.set(L,et,ft,dt),at.viewport(M.copy(st).multiplyScalar(z).round())},this.getScissor=function(L){return L.copy(ct)},this.setScissor=function(L,et,ft,dt){L.isVector4?ct.set(L.x,L.y,L.z,L.w):ct.set(L,et,ft,dt),at.scissor(I.copy(ct).multiplyScalar(z).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(L){at.setScissorTest(ht=L)},this.setOpaqueSort=function(L){Q=L},this.setTransparentSort=function(L){B=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(L=!0,et=!0,ft=!0){let dt=0;if(L){let it=!1;if(A!==null){let Rt=A.texture.format;it=Rt===uc||Rt===hc||Rt===lc}if(it){let Rt=A.texture.type,Dt=Rt===Qn||Rt===Rn||Rt===qs||Rt===ys||Rt===oc||Rt===cc,Bt=Ot.getClearColor(),kt=Ot.getClearAlpha(),$t=Bt.r,jt=Bt.g,Ht=Bt.b;Dt?(a[0]=$t,a[1]=jt,a[2]=Ht,a[3]=kt,T.clearBufferuiv(T.COLOR,0,a)):(_[0]=$t,_[1]=jt,_[2]=Ht,_[3]=kt,T.clearBufferiv(T.COLOR,0,_))}else dt|=T.COLOR_BUFFER_BIT}et&&(dt|=T.DEPTH_BUFFER_BIT),ft&&(dt|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(dt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),_t.dispose(),Ct.dispose(),ot.dispose(),b.dispose(),G.dispose(),tt.dispose(),ae.dispose(),$.dispose(),vt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",J),xt.removeEventListener("sessionend",bt),St.stop()};function wt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let L=gt.autoReset,et=Et.enabled,ft=Et.autoUpdate,dt=Et.needsUpdate,it=Et.type;At(),gt.autoReset=L,Et.enabled=et,Et.autoUpdate=ft,Et.needsUpdate=dt,Et.type=it}function Pt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Xt(L){let et=L.target;et.removeEventListener("dispose",Xt),ne(et)}function ne(L){ue(L),ot.remove(L)}function ue(L){let et=ot.get(L).programs;et!==void 0&&(et.forEach(function(ft){vt.releaseProgram(ft)}),L.isShaderMaterial&&vt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,ft,dt,it,Rt){et===null&&(et=pt);let Dt=it.isMesh&&it.matrixWorld.determinant()<0,Bt=ai(L,et,ft,dt,it);at.setMaterial(dt,Dt);let kt=ft.index,$t=1;if(dt.wireframe===!0){if(kt=X.getWireframeAttribute(ft),kt===void 0)return;$t=2}let jt=ft.drawRange,Ht=ft.attributes.position,fe=jt.start*$t,be=(jt.start+jt.count)*$t;Rt!==null&&(fe=Math.max(fe,Rt.start*$t),be=Math.min(be,(Rt.start+Rt.count)*$t)),kt!==null?(fe=Math.max(fe,0),be=Math.min(be,kt.count)):Ht!=null&&(fe=Math.max(fe,0),be=Math.min(be,Ht.count));let we=be-fe;if(we<0||we===1/0)return;ae.setup(it,dt,Bt,ft,kt);let en,de=Ut;if(kt!==null&&(en=H.get(kt),de=Zt,de.setIndex(en)),it.isMesh)dt.wireframe===!0?(at.setLineWidth(dt.wireframeLinewidth*N()),de.setMode(T.LINES)):de.setMode(T.TRIANGLES);else if(it.isLine){let Gt=dt.linewidth;Gt===void 0&&(Gt=1),at.setLineWidth(Gt*N()),it.isLineSegments?de.setMode(T.LINES):it.isLineLoop?de.setMode(T.LINE_LOOP):de.setMode(T.LINE_STRIP)}else it.isPoints?de.setMode(T.POINTS):it.isSprite&&de.setMode(T.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)de.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))de.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Gt=it._multiDrawStarts,Hn=it._multiDrawCounts,pe=it._multiDrawCount,bn=kt?H.get(kt).bytesPerElement:1,Zi=ot.get(dt).currentProgram.getUniforms();for(let on=0;on<pe;on++)Zi.setValue(T,"_gl_DrawID",on),de.render(Gt[on]/bn,Hn[on])}else if(it.isInstancedMesh)de.renderInstances(fe,we,it.count);else if(ft.isInstancedBufferGeometry){let Gt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,Hn=Math.min(ft.instanceCount,Gt);de.renderInstances(fe,we,Hn)}else de.render(fe,we)};function oe(L,et,ft){L.transparent===!0&&L.side===me&&L.forceSinglePass===!1?(L.side=nn,L.needsUpdate=!0,Ue(L,et,ft),L.side=vi,L.needsUpdate=!0,Ue(L,et,ft),L.side=me):Ue(L,et,ft)}this.compile=function(L,et,ft=null){ft===null&&(ft=L),f=Ct.get(ft),f.init(et),C.push(f),ft.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(f.pushLight(it),it.castShadow&&f.pushShadow(it))}),L!==ft&&L.traverseVisible(function(it){it.isLight&&it.layers.test(et.layers)&&(f.pushLight(it),it.castShadow&&f.pushShadow(it))}),f.setupLights();let dt=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let Rt=it.material;if(Rt)if(Array.isArray(Rt))for(let Dt=0;Dt<Rt.length;Dt++){let Bt=Rt[Dt];oe(Bt,ft,it),dt.add(Bt)}else oe(Rt,ft,it),dt.add(Rt)}),C.pop(),f=null,dt},this.compileAsync=function(L,et,ft=null){let dt=this.compile(L,et,ft);return new Promise(it=>{function Rt(){if(dt.forEach(function(Dt){ot.get(Dt).currentProgram.isReady()&&dt.delete(Dt)}),dt.size===0){it(L);return}setTimeout(Rt,10)}Z.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let rn=null;function Te(L){rn&&rn(L)}function J(){St.stop()}function bt(){St.start()}let St=new Xl;St.setAnimationLoop(Te),typeof self<"u"&&St.setContext(self),this.setAnimationLoop=function(L){rn=L,xt.setAnimationLoop(L),L===null?St.stop():St.start()},xt.addEventListener("sessionstart",J),xt.addEventListener("sessionend",bt),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(et),et=xt.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,et,A),f=Ct.get(L,C.length),f.init(et),C.push(f),k.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W.setFromProjectionMatrix(k),Mt=this.localClippingEnabled,rt=yt.init(this.clippingPlanes,Mt),v=_t.get(L,U.length),v.init(),U.push(v),xt.enabled===!0&&xt.isPresenting===!0){let Rt=x.xr.getDepthSensingMesh();Rt!==null&&Tt(Rt,et,-1/0,x.sortObjects)}Tt(L,et,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(Q,B),ut=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ut&&Ot.addToRenderList(v,L),this.info.render.frame++,rt===!0&&yt.beginShadows();let ft=f.state.shadowsArray;Et.render(ft,L,et),rt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let dt=v.opaque,it=v.transmissive;if(f.setupLights(),et.isArrayCamera){let Rt=et.cameras;if(it.length>0)for(let Dt=0,Bt=Rt.length;Dt<Bt;Dt++){let kt=Rt[Dt];Ft(dt,it,L,kt)}ut&&Ot.render(L);for(let Dt=0,Bt=Rt.length;Dt<Bt;Dt++){let kt=Rt[Dt];Nt(v,L,kt,kt.viewport)}}else it.length>0&&Ft(dt,it,L,et),ut&&Ot.render(L),Nt(v,L,et);A!==null&&(S.updateMultisampleRenderTarget(A),S.updateRenderTargetMipmap(A)),L.isScene===!0&&L.onAfterRender(x,L,et),ae.resetDefaultState(),y=-1,g=null,C.pop(),C.length>0?(f=C[C.length-1],rt===!0&&yt.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,U.pop(),U.length>0?v=U[U.length-1]:v=null};function Tt(L,et,ft,dt){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)ft=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||W.intersectsSprite(L)){dt&&j.setFromMatrixPosition(L.matrixWorld).applyMatrix4(k);let Dt=tt.update(L),Bt=L.material;Bt.visible&&v.push(L,Dt,Bt,ft,j.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||W.intersectsObject(L))){let Dt=tt.update(L),Bt=L.material;if(dt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),j.copy(L.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),j.copy(Dt.boundingSphere.center)),j.applyMatrix4(L.matrixWorld).applyMatrix4(k)),Array.isArray(Bt)){let kt=Dt.groups;for(let $t=0,jt=kt.length;$t<jt;$t++){let Ht=kt[$t],fe=Bt[Ht.materialIndex];fe&&fe.visible&&v.push(L,Dt,fe,ft,j.z,Ht)}}else Bt.visible&&v.push(L,Dt,Bt,ft,j.z,null)}}let Rt=L.children;for(let Dt=0,Bt=Rt.length;Dt<Bt;Dt++)Tt(Rt[Dt],et,ft,dt)}function Nt(L,et,ft,dt){let it=L.opaque,Rt=L.transmissive,Dt=L.transparent;f.setupLightsView(ft),rt===!0&&yt.setGlobalState(x.clippingPlanes,ft),dt&&at.viewport(M.copy(dt)),it.length>0&&ce(it,et,ft),Rt.length>0&&ce(Rt,et,ft),Dt.length>0&&ce(Dt,et,ft),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ft(L,et,ft,dt){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[dt.id]===void 0&&(f.state.transmissionRenderTarget[dt.id]=new He(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?fn:Qn,minFilter:Ze,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let Rt=f.state.transmissionRenderTarget[dt.id],Dt=dt.viewport||M;Rt.setSize(Dt.z,Dt.w);let Bt=x.getRenderTarget();x.setRenderTarget(Rt),x.getClearColor(R),O=x.getClearAlpha(),O<1&&x.setClearColor(16777215,.5),x.clear(),ut&&Ot.render(ft);let kt=x.toneMapping;x.toneMapping=zn;let $t=dt.viewport;if(dt.viewport!==void 0&&(dt.viewport=void 0),f.setupLightsView(dt),rt===!0&&yt.setGlobalState(x.clippingPlanes,dt),ce(L,ft,dt),S.updateMultisampleRenderTarget(Rt),S.updateRenderTargetMipmap(Rt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ht=0,fe=et.length;Ht<fe;Ht++){let be=et[Ht],we=be.object,en=be.geometry,de=be.material,Gt=be.group;if(de.side===me&&we.layers.test(dt.layers)){let Hn=de.side;de.side=nn,de.needsUpdate=!0,ve(we,ft,dt,en,de,Gt),de.side=Hn,de.needsUpdate=!0,jt=!0}}jt===!0&&(S.updateMultisampleRenderTarget(Rt),S.updateRenderTargetMipmap(Rt))}x.setRenderTarget(Bt),x.setClearColor(R,O),$t!==void 0&&(dt.viewport=$t),x.toneMapping=kt}function ce(L,et,ft){let dt=et.isScene===!0?et.overrideMaterial:null;for(let it=0,Rt=L.length;it<Rt;it++){let Dt=L[it],Bt=Dt.object,kt=Dt.geometry,$t=dt===null?Dt.material:dt,jt=Dt.group;Bt.layers.test(ft.layers)&&ve(Bt,et,ft,kt,$t,jt)}}function ve(L,et,ft,dt,it,Rt){L.onBeforeRender(x,et,ft,dt,it,Rt),L.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(x,et,ft,dt,L,Rt),it.transparent===!0&&it.side===me&&it.forceSinglePass===!1?(it.side=nn,it.needsUpdate=!0,x.renderBufferDirect(ft,et,dt,it,L,Rt),it.side=vi,it.needsUpdate=!0,x.renderBufferDirect(ft,et,dt,it,L,Rt),it.side=me):x.renderBufferDirect(ft,et,dt,it,L,Rt),L.onAfterRender(x,et,ft,dt,it,Rt)}function Ue(L,et,ft){et.isScene!==!0&&(et=pt);let dt=ot.get(L),it=f.state.lights,Rt=f.state.shadowsArray,Dt=it.state.version,Bt=vt.getParameters(L,it.state,Rt,et,ft),kt=vt.getProgramCacheKey(Bt),$t=dt.programs;dt.environment=L.isMeshStandardMaterial?et.environment:null,dt.fog=et.fog,dt.envMap=(L.isMeshStandardMaterial?G:b).get(L.envMap||dt.environment),dt.envMapRotation=dt.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",Xt),$t=new Map,dt.programs=$t);let jt=$t.get(kt);if(jt!==void 0){if(dt.currentProgram===jt&&dt.lightsStateVersion===Dt)return an(L,Bt),jt}else Bt.uniforms=vt.getUniforms(L),L.onBeforeCompile(Bt,x),jt=vt.acquireProgram(Bt,kt),$t.set(kt,jt),dt.uniforms=Bt.uniforms;let Ht=dt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ht.clippingPlanes=yt.uniform),an(L,Bt),dt.needsLights=Ih(L),dt.lightsStateVersion=Dt,dt.needsLights&&(Ht.ambientLightColor.value=it.state.ambient,Ht.lightProbe.value=it.state.probe,Ht.directionalLights.value=it.state.directional,Ht.directionalLightShadows.value=it.state.directionalShadow,Ht.spotLights.value=it.state.spot,Ht.spotLightShadows.value=it.state.spotShadow,Ht.rectAreaLights.value=it.state.rectArea,Ht.ltc_1.value=it.state.rectAreaLTC1,Ht.ltc_2.value=it.state.rectAreaLTC2,Ht.pointLights.value=it.state.point,Ht.pointLightShadows.value=it.state.pointShadow,Ht.hemisphereLights.value=it.state.hemi,Ht.directionalShadowMap.value=it.state.directionalShadowMap,Ht.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ht.spotShadowMap.value=it.state.spotShadowMap,Ht.spotLightMatrix.value=it.state.spotLightMatrix,Ht.spotLightMap.value=it.state.spotLightMap,Ht.pointShadowMap.value=it.state.pointShadowMap,Ht.pointShadowMatrix.value=it.state.pointShadowMatrix),dt.currentProgram=jt,dt.uniformsList=null,jt}function Pe(L){if(L.uniformsList===null){let et=L.currentProgram.getUniforms();L.uniformsList=ms.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function an(L,et){let ft=ot.get(L);ft.outputColorSpace=et.outputColorSpace,ft.batching=et.batching,ft.batchingColor=et.batchingColor,ft.instancing=et.instancing,ft.instancingColor=et.instancingColor,ft.instancingMorph=et.instancingMorph,ft.skinning=et.skinning,ft.morphTargets=et.morphTargets,ft.morphNormals=et.morphNormals,ft.morphColors=et.morphColors,ft.morphTargetsCount=et.morphTargetsCount,ft.numClippingPlanes=et.numClippingPlanes,ft.numIntersection=et.numClipIntersection,ft.vertexAlphas=et.vertexAlphas,ft.vertexTangents=et.vertexTangents,ft.toneMapping=et.toneMapping}function ai(L,et,ft,dt,it){et.isScene!==!0&&(et=pt),S.resetTextureUnits();let Rt=et.fog,Dt=dt.isMeshStandardMaterial?et.environment:null,Bt=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:bi,kt=(dt.isMeshStandardMaterial?G:b).get(dt.envMap||Dt),$t=dt.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,jt=!!ft.attributes.tangent&&(!!dt.normalMap||dt.anisotropy>0),Ht=!!ft.morphAttributes.position,fe=!!ft.morphAttributes.normal,be=!!ft.morphAttributes.color,we=zn;dt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(we=x.toneMapping);let en=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,de=en!==void 0?en.length:0,Gt=ot.get(dt),Hn=f.state.lights;if(rt===!0&&(Mt===!0||L!==g)){let mn=L===g&&dt.id===y;yt.setState(dt,L,mn)}let pe=!1;dt.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Hn.state.version||Gt.outputColorSpace!==Bt||it.isBatchedMesh&&Gt.batching===!1||!it.isBatchedMesh&&Gt.batching===!0||it.isBatchedMesh&&Gt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Gt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Gt.instancing===!1||!it.isInstancedMesh&&Gt.instancing===!0||it.isSkinnedMesh&&Gt.skinning===!1||!it.isSkinnedMesh&&Gt.skinning===!0||it.isInstancedMesh&&Gt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Gt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Gt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Gt.instancingMorph===!1&&it.morphTexture!==null||Gt.envMap!==kt||dt.fog===!0&&Gt.fog!==Rt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==yt.numPlanes||Gt.numIntersection!==yt.numIntersection)||Gt.vertexAlphas!==$t||Gt.vertexTangents!==jt||Gt.morphTargets!==Ht||Gt.morphNormals!==fe||Gt.morphColors!==be||Gt.toneMapping!==we||Gt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Gt.__version=dt.version);let bn=Gt.currentProgram;pe===!0&&(bn=Ue(dt,et,it));let Zi=!1,on=!1,Ds=!1,Se=bn.getUniforms(),Fn=Gt.uniforms;if(at.useProgram(bn.program)&&(Zi=!0,on=!0,Ds=!0),dt.id!==y&&(y=dt.id,on=!0),Zi||g!==L){at.buffers.depth.getReversed()?(K.copy(L.projectionMatrix),Du(K),Fu(K),Se.setValue(T,"projectionMatrix",K)):Se.setValue(T,"projectionMatrix",L.projectionMatrix),Se.setValue(T,"viewMatrix",L.matrixWorldInverse);let oi=Se.map.cameraPosition;oi!==void 0&&oi.setValue(T,Y.setFromMatrixPosition(L.matrixWorld)),nt.logarithmicDepthBuffer&&Se.setValue(T,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(dt.isMeshPhongMaterial||dt.isMeshToonMaterial||dt.isMeshLambertMaterial||dt.isMeshBasicMaterial||dt.isMeshStandardMaterial||dt.isShaderMaterial)&&Se.setValue(T,"isOrthographic",L.isOrthographicCamera===!0),g!==L&&(g=L,on=!0,Ds=!0)}if(it.isSkinnedMesh){Se.setOptional(T,it,"bindMatrix"),Se.setOptional(T,it,"bindMatrixInverse");let mn=it.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Se.setValue(T,"boneTexture",mn.boneTexture,S))}it.isBatchedMesh&&(Se.setOptional(T,it,"batchingTexture"),Se.setValue(T,"batchingTexture",it._matricesTexture,S),Se.setOptional(T,it,"batchingIdTexture"),Se.setValue(T,"batchingIdTexture",it._indirectTexture,S),Se.setOptional(T,it,"batchingColorTexture"),it._colorsTexture!==null&&Se.setValue(T,"batchingColorTexture",it._colorsTexture,S));let Fs=ft.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&Vt.update(it,ft,bn),(on||Gt.receiveShadow!==it.receiveShadow)&&(Gt.receiveShadow=it.receiveShadow,Se.setValue(T,"receiveShadow",it.receiveShadow)),dt.isMeshGouraudMaterial&&dt.envMap!==null&&(Fn.envMap.value=kt,Fn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),dt.isMeshStandardMaterial&&dt.envMap===null&&et.environment!==null&&(Fn.envMapIntensity.value=et.environmentIntensity),on&&(Se.setValue(T,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&Ph(Fn,Ds),Rt&&dt.fog===!0&&mt.refreshFogUniforms(Fn,Rt),mt.refreshMaterialUniforms(Fn,dt,z,V,f.state.transmissionRenderTarget[L.id]),ms.upload(T,Pe(Gt),Fn,S)),dt.isShaderMaterial&&dt.uniformsNeedUpdate===!0&&(ms.upload(T,Pe(Gt),Fn,S),dt.uniformsNeedUpdate=!1),dt.isSpriteMaterial&&Se.setValue(T,"center",it.center),Se.setValue(T,"modelViewMatrix",it.modelViewMatrix),Se.setValue(T,"normalMatrix",it.normalMatrix),Se.setValue(T,"modelMatrix",it.matrixWorld),dt.isShaderMaterial||dt.isRawShaderMaterial){let mn=dt.uniformsGroups;for(let oi=0,ci=mn.length;oi<ci;oi++){let Cc=mn[oi];$.update(Cc,bn),$.bind(Cc,bn)}}return bn}function Ph(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Ih(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(L,et,ft){ot.get(L.texture).__webglTexture=et,ot.get(L.depthTexture).__webglTexture=ft;let dt=ot.get(L);dt.__hasExternalTextures=!0,dt.__autoAllocateDepthBuffer=ft===void 0,dt.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),dt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,et){let ft=ot.get(L);ft.__webglFramebuffer=et,ft.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,ft=0){A=L,E=et,w=ft;let dt=!0,it=null,Rt=!1,Dt=!1;if(L){let kt=ot.get(L);if(kt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(T.FRAMEBUFFER,null),dt=!1;else if(kt.__webglFramebuffer===void 0)S.setupRenderTarget(L);else if(kt.__hasExternalTextures)S.rebindTextures(L,ot.get(L.texture).__webglTexture,ot.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ht=L.depthTexture;if(kt.__boundDepthTexture!==Ht){if(Ht!==null&&ot.has(Ht)&&(L.width!==Ht.image.width||L.height!==Ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(L)}}let $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Dt=!0);let jt=ot.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(jt[et])?it=jt[et][ft]:it=jt[et],Rt=!0):L.samples>0&&S.useMultisampledRTT(L)===!1?it=ot.get(L).__webglMultisampledFramebuffer:Array.isArray(jt)?it=jt[ft]:it=jt,M.copy(L.viewport),I.copy(L.scissor),P=L.scissorTest}else M.copy(st).multiplyScalar(z).floor(),I.copy(ct).multiplyScalar(z).floor(),P=ht;if(at.bindFramebuffer(T.FRAMEBUFFER,it)&&dt&&at.drawBuffers(L,it),at.viewport(M),at.scissor(I),at.setScissorTest(P),Rt){let kt=ot.get(L.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+et,kt.__webglTexture,ft)}else if(Dt){let kt=ot.get(L.texture),$t=et||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,kt.__webglTexture,ft||0,$t)}y=-1},this.readRenderTargetPixels=function(L,et,ft,dt,it,Rt,Dt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){at.bindFramebuffer(T.FRAMEBUFFER,Bt);try{let kt=L.texture,$t=kt.format,jt=kt.type;if(!nt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-dt&&ft>=0&&ft<=L.height-it&&T.readPixels(et,ft,dt,it,Wt.convert($t),Wt.convert(jt),Rt)}finally{let kt=A!==null?ot.get(A).__webglFramebuffer:null;at.bindFramebuffer(T.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(L,et,ft,dt,it,Rt,Dt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=ot.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Dt!==void 0&&(Bt=Bt[Dt]),Bt){let kt=L.texture,$t=kt.format,jt=kt.type;if(!nt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=L.width-dt&&ft>=0&&ft<=L.height-it){at.bindFramebuffer(T.FRAMEBUFFER,Bt);let Ht=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Ht),T.bufferData(T.PIXEL_PACK_BUFFER,Rt.byteLength,T.STREAM_READ),T.readPixels(et,ft,dt,it,Wt.convert($t),Wt.convert(jt),0);let fe=A!==null?ot.get(A).__webglFramebuffer:null;at.bindFramebuffer(T.FRAMEBUFFER,fe);let be=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Uu(T,be,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Ht),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Rt),T.deleteBuffer(Ht),T.deleteSync(be),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,et=null,ft=0){L.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,L=arguments[1]);let dt=Math.pow(2,-ft),it=Math.floor(L.image.width*dt),Rt=Math.floor(L.image.height*dt),Dt=et!==null?et.x:0,Bt=et!==null?et.y:0;S.setTexture2D(L,0),T.copyTexSubImage2D(T.TEXTURE_2D,ft,0,0,Dt,Bt,it,Rt),at.unbindTexture()},this.copyTextureToTexture=function(L,et,ft=null,dt=null,it=0){L.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),dt=arguments[0]||null,L=arguments[1],et=arguments[2],it=arguments[3]||0,ft=null);let Rt,Dt,Bt,kt,$t,jt,Ht,fe,be,we=L.isCompressedTexture?L.mipmaps[it]:L.image;ft!==null?(Rt=ft.max.x-ft.min.x,Dt=ft.max.y-ft.min.y,Bt=ft.isBox3?ft.max.z-ft.min.z:1,kt=ft.min.x,$t=ft.min.y,jt=ft.isBox3?ft.min.z:0):(Rt=we.width,Dt=we.height,Bt=we.depth||1,kt=0,$t=0,jt=0),dt!==null?(Ht=dt.x,fe=dt.y,be=dt.z):(Ht=0,fe=0,be=0);let en=Wt.convert(et.format),de=Wt.convert(et.type),Gt;et.isData3DTexture?(S.setTexture3D(et,0),Gt=T.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(S.setTexture2DArray(et,0),Gt=T.TEXTURE_2D_ARRAY):(S.setTexture2D(et,0),Gt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,et.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,et.unpackAlignment);let Hn=T.getParameter(T.UNPACK_ROW_LENGTH),pe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),bn=T.getParameter(T.UNPACK_SKIP_PIXELS),Zi=T.getParameter(T.UNPACK_SKIP_ROWS),on=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,we.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,we.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),T.pixelStorei(T.UNPACK_SKIP_ROWS,$t),T.pixelStorei(T.UNPACK_SKIP_IMAGES,jt);let Ds=L.isDataArrayTexture||L.isData3DTexture,Se=et.isDataArrayTexture||et.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Fn=ot.get(L),Fs=ot.get(et),mn=ot.get(Fn.__renderTarget),oi=ot.get(Fs.__renderTarget);at.bindFramebuffer(T.READ_FRAMEBUFFER,mn.__webglFramebuffer),at.bindFramebuffer(T.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ci=0;ci<Bt;ci++)Ds&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(L).__webglTexture,it,jt+ci),L.isDepthTexture?(Se&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,ot.get(et).__webglTexture,it,be+ci),T.blitFramebuffer(kt,$t,Rt,Dt,Ht,fe,Rt,Dt,T.DEPTH_BUFFER_BIT,T.NEAREST)):Se?T.copyTexSubImage3D(Gt,it,Ht,fe,be+ci,kt,$t,Rt,Dt):T.copyTexSubImage2D(Gt,it,Ht,fe,be+ci,kt,$t,Rt,Dt);at.bindFramebuffer(T.READ_FRAMEBUFFER,null),at.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Se?L.isDataTexture||L.isData3DTexture?T.texSubImage3D(Gt,it,Ht,fe,be,Rt,Dt,Bt,en,de,we.data):et.isCompressedArrayTexture?T.compressedTexSubImage3D(Gt,it,Ht,fe,be,Rt,Dt,Bt,en,we.data):T.texSubImage3D(Gt,it,Ht,fe,be,Rt,Dt,Bt,en,de,we):L.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,it,Ht,fe,Rt,Dt,en,de,we.data):L.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,it,Ht,fe,we.width,we.height,en,we.data):T.texSubImage2D(T.TEXTURE_2D,it,Ht,fe,Rt,Dt,en,de,we);T.pixelStorei(T.UNPACK_ROW_LENGTH,Hn),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,pe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,bn),T.pixelStorei(T.UNPACK_SKIP_ROWS,Zi),T.pixelStorei(T.UNPACK_SKIP_IMAGES,on),it===0&&et.generateMipmaps&&T.generateMipmap(Gt),at.unbindTexture()},this.copyTextureToTexture3D=function(L,et,ft=null,dt=null,it=0){return L.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,dt=arguments[1]||null,L=arguments[2],et=arguments[3],it=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,et,ft,dt,it)},this.initRenderTarget=function(L){ot.get(L).__webglFramebuffer===void 0&&S.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?S.setTextureCube(L,0):L.isData3DTexture?S.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?S.setTexture2DArray(L,0):S.setTexture2D(L,0),at.unbindTexture()},this.resetState=function(){E=0,w=0,A=null,at.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var Ss=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Es=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Oi=class extends hn{constructor(t=null,e=1,n=1,s,r,c,o,l,h=Ke,u=Ke,d,p){super(null,c,o,l,h,u,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ie=class extends Jt{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Wo=class extends zi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new he(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cl=new qt,qo=new zr,Sr=new yn,Er=new q,Ts=class extends un{constructor(t=new ge,e=new Wo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(s),Sr.radius+=r,t.ray.intersectsSphere(Sr)===!1)return;Cl.copy(s).invert(),qo.copy(t.ray).applyMatrix4(Cl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,c.start),m=Math.min(h.count,c.start+c.count);for(let a=p,_=m;a<_;a++){let v=h.getX(a);Er.fromBufferAttribute(d,v),Pl(Er,v,l,s,t,e,this)}}else{let p=Math.max(0,c.start),m=Math.min(d.count,c.start+c.count);for(let a=p,_=m;a<_;a++)Er.fromBufferAttribute(d,a),Pl(Er,a,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pl(i,t,e,n,s,r,c){let o=qo.distanceSqToPoint(i);if(o<e){let l=new q;qo.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:c})}}var Xo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let c=1;c<=t;c++)n=this.getPoint(c/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,c;e?c=e:c=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-c,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===c)return s/(r-1);let u=n[s],p=n[s+1]-u,m=(c-u)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let c=this.getPoint(s),o=this.getPoint(r),l=e||(c.isVector2?new ee:new q);return l.copy(o).sub(c).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new q,s=[],r=[],c=[],o=new q,l=new qt;for(let m=0;m<=t;m++){let a=m/t;s[m]=this.getTangentAt(a,new q)}r[0]=new q,c[0]=new q;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),c[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),c[m]=c[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let a=Math.acos(ke(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,a))}c[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ke(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let a=1;a<=t;a++)r[a].applyMatrix4(l.makeRotationAxis(s[a],m*a)),c[a].crossVectors(s[a],r[a])}return{tangents:s,normals:r,binormals:c}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function pc(){let i=0,t=0,e=0,n=0;function s(r,c,o,l){i=r,t=o,e=-3*r+3*c-2*o-l,n=2*r-2*c+o+l}return{initCatmullRom:function(r,c,o,l,h){s(c,o,h*(o-r),h*(l-c))},initNonuniformCatmullRom:function(r,c,o,l,h,u,d){let p=(c-r)/h-(o-r)/(h+u)+(o-c)/u,m=(o-c)/u-(l-c)/(u+d)+(l-o)/d;p*=u,m*=u,s(c,o,p,m)},calc:function(r){let c=r*r,o=c*r;return i+t*r+e*c+n*o}}}var Tr=new q,Ha=new pc,Va=new pc,Ga=new pc,As=class extends Xo{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,c=(r-(this.closed?0:1))*t,o=Math.floor(c),l=c-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,u;this.closed||o>0?h=s[(o-1)%r]:(Tr.subVectors(s[0],s[1]).add(s[0]),h=Tr);let d=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Tr.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Tr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,a=Math.pow(h.distanceToSquared(d),m),_=Math.pow(d.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(u),m);_<1e-4&&(_=1),a<1e-4&&(a=_),v<1e-4&&(v=_),Ha.initNonuniformCatmullRom(h.x,d.x,p.x,u.x,a,_,v),Va.initNonuniformCatmullRom(h.y,d.y,p.y,u.y,a,_,v),Ga.initNonuniformCatmullRom(h.z,d.z,p.z,u.z,a,_,v)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(h.x,d.x,p.x,u.x,this.tension),Va.initCatmullRom(h.y,d.y,p.y,u.y,this.tension),Ga.initCatmullRom(h.z,d.z,p.z,u.z,this.tension));return n.set(Ha.calc(l),Va.calc(l),Ga.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var qr=class i extends ge{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],c=[],o=[],l=[],h=new q,u=new ee;c.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let m=n+d/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),c.push(h.x,h.y,h.z),o.push(0,0,1),u.x=(c[p]/t+1)/2,u.y=(c[p+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ks=class i extends ge{constructor(t=1,e=1,n=1,s=32,r=1,c=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],m=[],a=0,_=[],v=n/2,f=0;U(),c===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(m,2));function U(){let x=new q,D=new q,E=0,w=(e-t)/n;for(let A=0;A<=r;A++){let y=[],g=A/r,M=g*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,R=P*l+o,O=Math.sin(R),F=Math.cos(R);D.x=M*O,D.y=-g*n+v,D.z=M*F,d.push(D.x,D.y,D.z),x.set(O,w,F).normalize(),p.push(x.x,x.y,x.z),m.push(P,1-g),y.push(a++)}_.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let g=_[y][A],M=_[y+1][A],I=_[y+1][A+1],P=_[y][A+1];(t>0||y!==0)&&(u.push(g,M,P),E+=3),(e>0||y!==r-1)&&(u.push(M,I,P),E+=3)}h.addGroup(f,E,0),f+=E}function C(x){let D=a,E=new ee,w=new q,A=0,y=x===!0?t:e,g=x===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,v*g,0),p.push(0,g,0),m.push(.5,.5),a++;let M=a;for(let I=0;I<=s;I++){let R=I/s*l+o,O=Math.cos(R),F=Math.sin(R);w.x=y*F,w.y=v*g,w.z=y*O,d.push(w.x,w.y,w.z),p.push(0,g,0),E.x=O*.5+.5,E.y=F*.5*g+.5,m.push(E.x,E.y),a++}for(let I=0;I<s;I++){let P=D+I,R=M+I;x===!0?u.push(R,R+1,P):u.push(R+1,R,P),A+=3}h.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xr=class i extends ge{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,c=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(c+o,Math.PI),h=0,u=[],d=new q,p=new q,m=[],a=[],_=[],v=[];for(let f=0;f<=n;f++){let U=[],C=f/n,x=0;f===0&&c===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let D=0;D<=e;D++){let E=D/e;d.x=-t*Math.cos(s+E*r)*Math.sin(c+C*o),d.y=t*Math.cos(c+C*o),d.z=t*Math.sin(s+E*r)*Math.sin(c+C*o),a.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),v.push(E+x,1-C),U.push(h++)}u.push(U)}for(let f=0;f<n;f++)for(let U=0;U<e;U++){let C=u[f][U+1],x=u[f][U],D=u[f+1][U],E=u[f+1][U+1];(f!==0||c>0)&&m.push(C,x,E),(f!==n-1||l<Math.PI)&&m.push(x,D,E)}this.setIndex(m),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(_,3)),this.setAttribute("uv",new Kt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ce=class extends Je{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}};function Ar(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function U0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Rs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let c;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}c=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}c=n,n=0;break e}break n}for(;n<c;){let o=n+c>>>1;t<e[o]?c=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let c=0;c!==s;++c)e[c]=n[r+c];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends Rs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,c=t+1,o=s[r],l=s[c];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Fc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:c=t,l=2*n-e;break;case Fc:c=1,l=n+s[1]-s[0];break;default:c=t-1,l=e}let h=(n-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*u,this._offsetNext=c*u}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,m=this._weightNext,a=(n-e)/(s-e),_=a*a,v=_*a,f=-p*v+2*p*_-p*a,U=(1+p)*v+(-1.5-2*p)*_+(-.5+p)*a+1,C=(-1-m)*v+(1.5+m)*_+.5*a,x=m*v-m*_;for(let D=0;D!==o;++D)r[D]=f*c[u+D]+U*c[h+D]+C*c[l+D]+x*c[d+D];return r}},$o=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(n-e)/(s-e),d=1-u;for(let p=0;p!==o;++p)r[p]=c[h+p]*d+c[l+p]*u;return r}},Zo=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ar(e,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ar(t.times,Array),values:Ar(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ur:e=this.InterpolantFactoryMethodDiscrete;break;case Ro:e=this.InterpolantFactoryMethodLinear;break;case pa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return pa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<t;)++r;for(;c!==-1&&n[c]>e;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let o=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*o,c*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let c=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,c),t=!1;break}c=l}if(s!==void 0&&U0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pa,r=t.length-1,c=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*n,p=d-n,m=d+n;for(let a=0;a!==n;++a){let _=e[d+a];if(_!==e[p+a]||_!==e[m+a]){l=!0;break}}}if(l){if(o!==c){t[c]=t[o];let d=o*n,p=c*n;for(let m=0;m!==n;++m)e[p+m]=e[d+m]}++c}}if(r>0){t[c]=t[r];for(let o=r*n,l=c*n,h=0;h!==n;++h)e[l+h]=e[o+h];++c}return c!==t.length?(this.times=t.slice(0,c),this.values=e.slice(0,c*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Ro;var Bi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ur;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ko=class extends Cn{};Ko.prototype.ValueTypeName="color";var Jo=class extends Cn{};Jo.prototype.ValueTypeName="number";var jo=class extends Rs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)se.slerpFlat(r,0,c,h-o,c,h,l);return r}},Yr=class extends Cn{InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}};Yr.prototype.ValueTypeName="quaternion";Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends Cn{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ur;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Cn{};Qo.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let s=this,r=!1,c=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,c,o),r=!0},this.itemEnd=function(u){c++,s.onProgress!==void 0&&s.onProgress(u,c,o),c===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let m=h[d],a=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return a}return null}}},D0=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Le=class extends ge{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mc="\\[\\]\\.:\\/",F0=new RegExp("["+mc+"]","g"),gc="[^"+mc+"]",N0="[^"+mc.replace("\\.","")+"]",z0=/((?:WC+[\/:])*)/.source.replace("WC",gc),O0=/(WCOD+)?/.source.replace("WCOD",N0),B0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gc),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gc),H0=new RegExp("^"+z0+O0+B0+k0+"$"),V0=["material","materials","bones","map"],nc=class{constructor(t,e,n){let s=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(F0,"")}static parseTrackName(t){let e=H0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);V0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let c=0;c<r.length;c++){let o=r[c];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let c=t[s];if(c===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=nc;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ic}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ic);var js=Math.PI/180,Jl=(i,t)=>[Math.sin(i*js)*Math.cos(t*js),Math.sin(t*js),-Math.cos(i*js)*Math.cos(t*js)],jl={day:{sun:Jl(-100,30),sunE:5.6,sunC:[1,.87,.68],amb:.86,exposure:1.28,eye:.42,fog:{a:.0011,h:70,sky:[.46,.53,.62],sun:[1.5,1.24,.88]},night:.34,lampE:2.6,bloom:.1,rays:.3,tint:[1.02,1,.965],sat:1,flare:[1,.92,.78],hall:{amb:2.5,leaf:2.6,day:[5.2,5.9,6.8],air:[.16,.2,.235,.0017],beam:[1,.94,.84,.032]}},dusk:{sun:Jl(8.5,9),sunE:4.6,sunC:[1,.7,.42],amb:1.45,exposure:1.28,eye:.34,fog:{a:.001,h:60,sky:[.16,.19,.25],sun:[1.4,.98,.64]},night:1,lampE:5,bloom:.17,rays:.75,tint:[1.01,1,.985],sat:1,flare:[1,.66,.36],hall:{amb:4.6,leaf:2.2,day:[.95,.66,.85],air:[.055,.055,.066,.0026],beam:[.75,.72,.9,.006]}}};var re=`
precision highp float; precision highp int; precision highp sampler2DShadow; precision highp sampler2DArray; precision highp sampler3D;
uniform vec3 uSun, uSunC, uEye, uFogSky, uFogSun; uniform vec4 uFog; // a, 1/h, night, lamps
uniform float uTime, uSoft; uniform vec4 uK; // the game's light to this place's own; w: 1 where it stands on the globe, whose air lies over all of it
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
  if (inHall(p)) { vec3 d = p - uEye; float l = length(d), li = uEye.z < -262. ? l : l * (-262. - p.z) / max(1e-3, uEye.z - p.z); float deep = smoothstep(-416., -440., p.z); c = mix(c, uHallF.rgb * (1. + 1.1 * deep), 1. - exp(-li * uHallF.w * (1. + .7 * deep))); if (uEye.z < -262.) return c * uK.rgb; p = uEye + d * (1. - li / l); }
  if (uK.w > .5) return c * uK.rgb;
  vec3 d = p - uEye; float l = length(d); vec3 v = d / max(l, 1e-3); float y0 = max(uEye.y, -5.), y1 = max(p.y, -5.), k = uFog.y, dy = (y1 - y0) * k, m = abs(dy) < .01 ? exp(-y0 * k) : (exp(-y0 * k) - exp(-y1 * k)) / dy;
  float up = max(0., p.y - max(uEye.y, 170.)), t = 1. - exp(-uFog.x * m * l), hi = 1. - exp(-pow(up * .00125, 1.7) - (up > 0. ? .00028 * l : 0.) * smoothstep(0., 400., up)), mu = dot(v, uSun); vec3 f = mix(uFogSky, uFogSun, .62 * pow(sat(mu * .5 + .5), 7.) + .55 * pow(sat(mu), 48.)); c = mix(c, f, t); if (hi > .002) c = mix(c, mix(skyAt(normalize(v), 3.), uFogSky * 1.15, .35), min(hi, 1.)); return c; }
`,ye=`layout(location = 0) out vec4 outC;
`;var Ql=`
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
`;var ea=[0,1,2,3,9],Pn=i=>i.toFixed(4),Hi={x:-71.7,z:-204.8,lean:.0516},vc=[[-109.2,-157.4,5.4],[-102,-136.6,4.2],[-27.7,-171.9,6.1]],G0=Math.hypot(1,Hi.lean),xc={x:-152,z:-30},th=`
uniform sampler2DArray uFA, uFB; uniform sampler2D uWear, uMir; uniform vec2 uRes; uniform float uMirOn;
struct Floor { vec3 c; vec3 n; float ao, rough, damp, pool; };
const vec3 BED[${vc.length}] = vec3[](${vc.map(i=>`vec3(${i.map(Pn).join(", ")})`).join(", ")});
void lay(inout Floor s, vec2 uv, float size, float layer, float deep) { vec3 a = texture(uFA, vec3(uv / size, layer)).rgb, b = texture(uFB, vec3(uv / size, layer)).rgb; s.c = a * a; vec2 q = (b.xy * 2. - 1.) * deep; s.n = vec3(q, sqrt(max(1. - dot(q, q), .05))); s.ao = b.z; }
float band(float x, float half_, float px) { return smoothstep(half_ + px, half_ - px, abs(x)); }
// p: metres of the house, x and z. lane: 1 on the strip of the axis; path: 1 on the ways through the park.
Floor floorAt(vec2 p, float lane, float path) {
  Floor s; s.rough = .82; s.damp = 0.; s.pool = 0.;
  vec2 q = vec2((p.x - ${Pn(Hi.x)}) - (p.y - ${Pn(Hi.z)}) * ${Pn(Hi.lean)}, (p.y - ${Pn(Hi.z)}) + (p.x - ${Pn(Hi.x)}) * ${Pn(Hi.lean)}) / ${Pn(G0)}; // across the axis, along it
  if (p.x < ${Pn(xc.x)}) q = vec2(p.y - ${Pn(xc.z)}, p.x - ${Pn(xc.x)}); // the street that leads up to the forecourt from the city is laid in the same way, about its own middle
  float px = length(fwidth(q)) * .6, near = 1. - smoothstep(.012, .09, px), side = abs(q.x);
  vec4 w1 = texture(uWear, q / 11.), w2 = texture(uWear, q.yx / 29. + .37), w3 = texture(uWear, q / 83. + .11); float big = (w2.b - .5) * 1.3 + (w3.b - .5) * 1.5 + (w1.b - .5) * .7;
  float bed = 1e3; for (int i = 0; i < ${vc.length}; i++) bed = min(bed, distance(p, BED[i].xy) - BED[i].z);
  float bay = 21., k = floor(q.y / bay), across = q.y - (k + .5) * bay, seam = bay * .5 - abs(across); // the field in bays, a row of clay between them with a drain along it
  bool court = path < .5; float clay = 0., drain = 1e3; vec2 along = vec2(0.);
  if (lane > .5) { // asphalt: long in the sun, mended, tracked by what is wheeled over it
    lay(s, q, 3., 0., .9); s.c *= vec3(1.16, 1.15, 1.13) * (1. + .30 * big); float g = dot(s.c, vec3(.33));
    float cut = band(fract(q.y / 37. + .21) * 37. - 9., 3.1, px) * band(q.x - .55, .82, px), edge = cut * (1. - band(fract(q.y / 37. + .21) * 37. - 9., 3.04, px) * band(q.x - .55, .76, px)); s.c = mix(s.c, vec3(.034, .034, .035) * (.8 + 2.2 * g), cut * .85); s.c = mix(s.c, vec3(.018), edge * .8);
    float tr = exp(-pow((abs(q.x) - .74) / .20, 2.)); s.c *= 1. - .20 * tr; s.rough -= .16 * tr; s.c = mix(s.c, vec3(.022), w1.r * .85 * min(1., .02 / px)); s.damp = .10;
  } else if (court && (side < 1.86 || abs(side - 5.72) < .17)) { // a kerb of pale granite, long stones end to end, on both sides of the clay
    float w = .34, u = side < 1.86 ? side - 1.52 : side - 5.55, id = floor(q.y / 1.1), x = fract(q.y / 1.1) * 1.1; float j = max(smoothstep(.006 + px, .003, min(x, 1.1 - x)), smoothstep(.010 + px, .004, min(u, w - u))) * min(1., .012 / px); s.c = vec3(.50, .49, .465) * (.86 + .22 * h11(id + step(0., q.x) * 31.)) * (1. + .16 * big) * (.93 + .14 * vn(q * 90.) * near); s.c *= 1. - .65 * j; s.n = vec3(0., 0., 1.); s.ao = 1. - .5 * j; s.rough = .66; clay = 1.;
  } else if (court && side < 5.6) { // clay on both sides of it
    clay = 1.;
    vec2 u = q.yx + vec2(0., .13); lay(s, u, 2.4, 2., 1.); s.n.xy = s.n.yx; s.c *= vec3(1.36, .85, .65) * (1. + .10 * big); s.rough = .78;
  } else if (court && bed < 2.7) { lay(s, q, 1.7, 4., 1.); s.c *= .92 * (1. + .3 * big); s.c = mix(s.c, vec3(.055, .050, .045), band(bed - 2.62, .07, px) + band(bed - .05, .10, px)); s.damp = .22 * smoothstep(2.6, .2, bed);
  } else if (court && seam < .62) { vec2 u = q; lay(s, u, 2.4, 2., 1.); s.c *= vec3(.60, .56, .54) * (1. + .3 * big); s.rough = .74; drain = seam - .14; along = vec2(q.x, seam - .14);
  } else if (court) { // slabs, each bay out of its own part of the quarry
    float r = h11(k + step(0., q.x) * 17. + 3.); lay(s, (mod(k, 2.) < .5 ? q : q.yx) + vec2(r * 9., k * 1.7), 5.4, 3., 1.); if (mod(k, 2.) >= .5) s.n.xy = s.n.yx; s.c = mix(s.c, vec3(dot(s.c, vec3(.33))), .25) * mix(vec3(.72, .70, .66), vec3(.46, .485, .49), r) * (1. + .42 * big); s.c *= mix(.60, 1., smoothstep(.45, .85, s.ao)); s.rough = .70;
  } else { lay(s, p, 2.4, 1., 1.); s.c *= vec3(1.12, 1.06, .97) * (1. + .3 * big); }
  // a way for feet that feel their way: yellow, bars along it, studs where it turns off
  if (court && q.x > 0.) { float x = side - 6.75; if (abs(x) < .30 + px) { float turn = step(abs(across), .45), e = band(x, .30, px); vec2 t = vec2(x, q.y), c1 = abs(fract(t / .30) - .5); float bars = smoothstep(.030, .012, abs(fract(t.x / .075 + .5) - .5) * .075) * smoothstep(.135, .125, abs(fract(t.y / .30) - .5) * .30), studs = smoothstep(.019, .010, length(fract(t / .06) - .5) * .06), up = mix(bars, studs, turn) * near, joint = smoothstep(.490, .498, max(c1.x, c1.y)) * near, one = h21(floor(t / .30) + 5.), bare = smoothstep(.50, .74, w1.a * .55 + w2.a * .35 + one * .30);
      vec3 y = vec3(.52, .325, .040) * (.66 + .42 * one) * (1. + .3 * big); y = mix(y, vec3(.20, .175, .14), bare * mix(.45, .80, up)); y *= 1. - .55 * joint; y *= mix(1., .82 + .28 * up, near); s.c = mix(s.c, y, e); s.ao = mix(s.ao, 1., e); s.n = mix(s.n, vec3(0., 0., 1.), e); s.rough = mix(s.rough, .62 - .15 * up, e); } }
  // the slot of a drain, its steel, and the rust and silt about it
  if (drain < 2.5) { float d = abs(drain), st = band(drain, .085, px), slot = band(drain, .035, px) * smoothstep(.18, .22 + px, abs(fract(along.x / .33) - .5) * 1.); s.c = mix(s.c, s.c * vec3(.50, .44, .38), smoothstep(.75, .05, d) * (.35 + .5 * w1.a)); s.c = mix(s.c, vec3(.17, .165, .16) * (.7 + .5 * w1.a), st); s.c = mix(s.c, vec3(.004), slot); s.n = mix(s.n, vec3(0., 0., 1.), st); s.rough = mix(s.rough, .38, st * (1. - slot)); }
  // lids of iron, one here and there
  if (court && lane < .5) { vec2 g = q / vec2(19., 27.) + .5, id = floor(g), c = (fract(g) - .5) * vec2(19., 27.) - (h22(id + 7.) - .5) * vec2(9., 16.); float d = length(c); if (h21(id + 2.) > .45 && d < .60 && side > 7.5 && bed > 3.5) { float in_ = band(d, .36, px), rim = band(d - .40, .035, px); vec2 z = abs(fract(c / .07) - .5); float bump = step(.30, max(z.x, z.y)) * near; s.c = mix(s.c, vec3(.075, .066, .058) * (.7 + .6 * w1.a + .35 * bump), in_); s.c = mix(s.c, vec3(.05), rim); s.c *= 1. - .35 * smoothstep(.60, .40, d) * (1. - in_); s.rough = mix(s.rough, .45, in_); s.n = mix(s.n, vec3(0., 0., 1.), in_); } }
  // dirt lies where nobody walks, and is trodden thin where all do; rain draws it out in long stains
  float feet = court ? exp(-pow((side - 9.) / 6., 2.)) : .3, dirt = smoothstep(.36, .74, w2.g * .55 + w3.a * .60 + .15 * w1.g) * (1. - .55 * feet) * (1. - .75 * clay); s.c = mix(s.c, s.c * vec3(.54, .51, .47), dirt * .85); s.c = mix(s.c, s.c * .60, w1.g * .55 * (1. - .6 * clay)); { float g = vn(q * 1.7 + 4.) * .5 + vn(q * 5.3) * .3 + w1.a * .35, run = vn(vec2(q.x * .8, q.y * .11) + 2.); s.c *= 1. - (.30 * smoothstep(.56, .80, g) * (1. - .5 * lane) + .12 * smoothstep(.62, .85, run)) * (1. - .65 * clay); s.c = mix(s.c, vec3(dot(s.c, vec3(.36))) * vec3(.92, .98, .86), .28 * smoothstep(.52, .75, w3.a) * (1. - clay)); } // greased, streaked, and here and there gone green s.c = mix(s.c, s.c * .50, w1.r * .5 * near * (1. - lane));
  if (px < .02 && lane < .5) { vec2 g = q / .55, id = floor(g), c = (fract(g) - .5) * .55 - (h22(id) - .5) * .40; float r = .010 + .014 * h21(id + 4.), spot = step(.62, h21(id + 9.)) * smoothstep(r, r * .7, length(c * vec2(1., .8 + .4 * h21(id)))); s.c = mix(s.c, s.c * .42, spot * .8 * near); } // what was chewed and trodden flat
  s.rough = clamp(s.rough - .14 * feet * w3.b, .3, .95);
  // the wet: a low ground of its own, drawn to the drains and to the watered beds
  float low = vn(q * .072 + 3.1) * .52 + vn(q * .19 + 9.7) * .30 + vn(q * .61) * .13 + vn(q * vec2(2.6, .9)) * .05; low += .075 * exp(-abs(drain) * .55) + (court ? .10 * exp(-max(bed - 1.5, 0.) * .5) : 0.) + .05 * lane * smoothstep(.6, 1.3, side) + .02 * big - .035 * feet - .052 - .05 * clay;
  float h = (s.ao - .6) * .085 + (w1.b - .5) * .06 + (w1.a - .5) * .05 + (vn(q * vec2(9., 5.)) - .5) * .022 * near; s.damp = max(s.damp * smoothstep(.45, .60, low), smoothstep(.52, .625, low - h * .7)); // first the stone darkens, then a film lies over the lower ones, then it stands
  s.pool = (.55 * smoothstep(.585, .625, low - h * 1.6) + .45 * smoothstep(.625, .70, low - h * .5)) * (court ? 1. : 0.);
  return s; }
`;function eh({quality:i}){let t=new Ne,e=.06,n=new qt().set(1,0,0,0,0,-1,0,2*e,0,0,1,0,0,0,0,1),s=new Tn,r=new ie,c=new ie,o=new he,l={low:.3,mid:.4,high:.5}[i]||.4;t.matrixAutoUpdate=t.matrixWorldAutoUpdate=!1;let h=null,u={uMir:{value:null},uRes:{value:new ee(1,1)},uMirOn:{value:0}};return{uniforms:u,near:d=>d.y>.2&&d.y<26&&(d.x>-160&&d.x<20&&d.z>-262&&d.z<60||d.x>-380&&d.x<=-160&&d.z>-72&&d.z<12),draw(d,p,m,a,_,v,f,U){if(u.uRes.value.set(a,_),u.uMirOn.value=0,!this.near(m.position))return 0;let C=Math.max(2,Math.round(a*l)),x=Math.max(2,Math.round(_*l));(!h||h.width!==C||h.height!==x)&&(h?.dispose(),h=new He(C,x,{type:fn,minFilter:Ze,magFilter:Ee,generateMipmaps:!0})),t.matrixWorld.copy(m.matrixWorld).premultiply(n),t.matrixWorldInverse.copy(t.matrixWorld).invert(),t.projectionMatrix.copy(m.projectionMatrix),s.setFromNormalAndCoplanarPoint(new q(0,1,0),new q(0,e+.05,0)).applyMatrix4(t.matrixWorldInverse),r.set(s.normal.x,s.normal.y,s.normal.z,s.constant);let D=t.projectionMatrix.elements;c.set((Math.sign(r.x)+D[8])/D[0],(Math.sign(r.y)+D[9])/D[5],-1,(1+D[10])/D[14]),r.multiplyScalar(2/r.dot(c)),D[2]=r.x,D[6]=r.y,D[10]=r.z+1,D[14]=r.w,t.projectionMatrixInverse.copy(t.projectionMatrix).invert();let E=m.position,w=[...f,...U.filter(g=>{let{lo:M,s:I}=g.userData.c;return M[1]>320||Math.hypot(Math.max(M[0]-E.x,0,E.x-M[0]-I[0]),Math.max(M[2]-E.z,0,E.z-M[2]-I[2]))>300})],A=w.map(g=>g.visible),y=d.getClearAlpha();return d.getClearColor(o),w.forEach(g=>{g.visible=!1}),u.uMir.value=null,v.uEye.value.setFromMatrixPosition(t.matrixWorld),d.setRenderTarget(h),d.setClearColor(0,0),d.autoClear=!1,d.clear(),d.render(p,t),d.setClearColor(o,y),w.forEach((g,M)=>{g.visible=A[M]}),v.uEye.value.copy(E),u.uMir.value=h.texture,u.uMirOn.value=1,1},memory:()=>h?h.width*h.height*(8*1.333+4):0,dispose(){h?.dispose(),h=null}}}var Vi=`#define VERT
${re}
in vec4 aP; in vec3 aN; in vec2 aU, aL; in vec3 aT; uniform vec3 uLo, uSz;
#ifdef LEAF
uniform vec4 uShift; // a leaf of the hatch carries its piece of the paving with it
#endif
out vec3 vP, vN, vT; out vec2 vU, vL; flat out int vM;
void main() { vec3 p = uLo + aP.xyz / 65535. * uSz; vP = p; vN = aN; vU = aU; vL = aL; vT = aT; vM = int(aP.w + .5);
#ifdef LEAF
  p += uShift.xyz;
#endif
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,Gi=`${re}${ye}

#ifdef HALL
vec3 GLASS_SKY(vec3 d, float blur) { return uHallF.rgb * (.4 + .5 * d.y); }
#else
vec3 GLASS_SKY(vec3 d, float blur) { return skyAt(d, blur * 9.); }
#endif
${Ql}
in vec3 vP, vN, vT; in vec2 vU, vL; flat in int vM;
#ifdef WING
const bool SUNLIT = false; // its light has the sun in it already
#else
const bool SUNLIT = true;
#endif
#ifdef HALL
uniform sampler2D uMir; uniform vec2 uRes; uniform float uMirOn; uniform vec3 uDay;
#endif
#if !defined(HALL) && !defined(WING)
uniform vec4 uCut; // the hatch in the forecourt: its middle, half its width, whether it is there
#endif
#ifdef LAID
${th}
#endif
#ifdef LEAF
uniform vec4 uShift; uniform float uSide;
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
#if !defined(HALL) && !defined(WING)
  if (uCut.w > .5) { vec2 q = abs(vP.xz - uCut.xy); bool in_ = max(q.x, q.y) < uCut.z && q.x + q.y < uCut.z * 2. - 5. && vP.y < .3 && vP.y > -3.;
#ifdef LEAF
    if (!in_ || (vP.x - uCut.x) * uSide < 0.) discard; }
#else
    if (in_ || (max(q.x, q.y) < uCut.z + 4. && vP.y > .3 && vP.y < 14.)) discard; }
#endif
#endif
  vec3 n = normalize(vN), v = uEye - vP; float dist = length(v); v /= dist; vec3 lm = texture(uLM, vL).rgb; lm = lm * lm * uLMR; int m = vM; vec3 tint = vT;
  if (m == 9 && tint.x < 0.) { vec2 q = vU; float t = uTime * .12 + tint.y * 9., a = 0.; for (int i = 0; i < 4; i++) { float k = float(i); a += sin(q.x * (.21 + .13 * k) + q.y * (.10 + .07 * k) * (i == 1 ? -1. : 1.) + t * (1. + k * .4) + 2. * sin(q.y * .12 + t * .7 + k)); } vec3 c = .5 + .5 * cos(vec3(.0, .6, 1.4) + a * .8 + tint.z * 6.3); c = mix(c, vec3(1., .82, .6), .35); c *= .35 + .65 * smoothstep(-.6, .9, sin(a * 1.7 + q.x * .3)); vec2 px = fract(q / vec2(.35)); float near = sat(1.5 - fwidth(q.x) * 6.); c *= mix(1., smoothstep(.0, .15, px.x) * smoothstep(.0, .15, px.y) * 1.25, near); outC = vec4(haze(c * c * mix(.9, 1.5, uFog.z) , vP), 1.); return; }
#ifdef HALL
  if (uMirOn < 0. && vP.y < .10) discard;
  if (m == 14) { outC = vec4(haze(uDay, vP), 1.); return; }
  if (m == 13) { // black stone, polished flat
    vec2 p = vP.xz, sz = vec2(3.6, 7.2), id = floor(p / sz + vec2(.5 * mod(floor(p.y / sz.y), 2.), 0.)), f = abs(fract(p / sz + vec2(.5 * mod(floor(p.y / sz.y), 2.), 0.)) - .5) * sz; float px = fwidth(p.x) + fwidth(p.y), joint = smoothstep(.012 + px, .012, min(sz.x * .5 - f.x, sz.y * .5 - f.y)) * sat(.05 / px), r = h21(id);
    vec2 q = p * .35 + r * 31.; q += vec2(vn(q * 1.3), vn(q * 1.3 + 9.)) * 1.6; float ve = abs(vn(q * 1.1) - .5), vein = smoothstep(.012, .0, ve) * smoothstep(.45, .8, vn(q * 2.7 + 3.)) * .7 * sat(.06 / px), cl = .45 + .25 * vn(p * 3.1 + r * 9.); vec3 c13 = mix(vec3(.018, .020, .023), vec3(.050, .052, .055), cl * cl) * (.8 + .4 * r) + vec3(.045, .045, .042) * vein; float pale = step(h21(id + 5.), smoothstep(-302., -264., (id.y + .5) * sz.y)); c13 = mix(c13, vec3(.33, .32, .30) * (.82 + .3 * r) * (.9 + .2 * vn(p * 2.3)), pale); c13 *= 1. - .6 * joint; // the pale paving comes in from the forecourt slab by slab, ever fewer
    float nv = sat(v.y), F = (.055 + .90 * pow(1. - nv, 5.)) * mix(1., .45, pale); vec2 nn = (vec2(r, h11(r * 91.)) - .5) * .0016; // each slab lies a hair off its neighbour, and nothing else troubles it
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
#ifdef LAID
  Floor fl; fl.damp = fl.pool = 0.; bool laid = m == 2 && n.y > .9 && vP.y < .3; vec3 flat_ = n;
  if (laid) { fl = floorAt(vP.xz, step(tint.x, .6), step(tint.z, .935) * step(.6, tint.x)); c = fl.c * mix(1., .52, fl.damp) * mix(1., .72, fl.pool); N = normalize(vec3(fl.n.x, 0., fl.n.y) * mix(1., .35, fl.damp) + n * fl.n.z); rough = mix(fl.rough, .34, fl.damp); wet = fl.damp; }
#endif
  float nl = sat(dot(N, uSun)), g0 = dot(n, uSun), sh = SUNLIT && g0 > -.05 ? shade(vP, n) * smoothstep(-.05, .1, g0) : 0.; if (m == 6) nl = mix(nl, .55, .45);
  float f0 = m == 7 ? .35 : .04; vec3 amb = lm * (1. + .35 * (dot(N, normalize(n + vec3(0, .4, 0))) - 1.)); vec3 r = reflect(-v, N); float occ = sat(dot(lm, vec3(.45)) * 1.3), fr = f0 + (max(1. - rough, f0) - f0) * pow(1. - sat(dot(v, N)), 5.); 
#ifdef HALL
  vec3 env = lm * (.45 + .4 * r.y);
#else
  vec3 env = skyAt(vec3(r.x, abs(r.y), r.z), 2. + rough * 6.) * occ;
#endif
#ifdef LAID
  if (laid) fr *= mix(.30, .8, fl.damp); // dry stone keeps the sky to itself
#endif
  vec3 col = c * (amb + uSunC / PI * nl * sh) * (1. - .5 * float(m == 7)) + env * fr * (m == 6 ? .2 : 1.) + uSunC * ggx(N, v, uSun, max(rough, .16), f0) * nl * sh;
  if (m == 6) { float th = pow(sat(dot(-v, uSun)), 4.); col += c * vec3(1.5, 1.4, .4) * uSunC / PI * th * sh * .9; }
#ifdef LAID
  if (laid) { col *= mix(1., fl.ao, .6); if (fl.damp + fl.pool > .003) { // what the wet gives back: all of it where water stands, a blur of it where the stone is only damp
    float close = 1. - smoothstep(28., 42., dist), F = .02 + .98 * pow(1. - sat(dot(v, flat_)), 5.); vec3 r0 = reflect(-v, flat_), sky = skyAt(vec3(r0.x, abs(r0.y), r0.z), 1.) * occ, soft = skyAt(vec3(r0.x, abs(r0.y), r0.z), 4.) * occ;
    if (uMirOn > .5 && close > 0.) { vec2 uv = gl_FragCoord.xy / uRes, rip = (vec2(vn(vP.xz * 2.3 + uTime * .21), vn(vP.xz * 2.3 + 7. - uTime * .17)) - .5) * .010 * min(1., 6. / dist); vec4 a_ = textureLod(uMir, uv + rip + N.xz * .012 * (1. - fl.pool), mix(3., .3, smoothstep(.45, .95, fl.pool))), s_ = textureLod(uMir, uv + N.xz * .03, 3.) * .5 + textureLod(uMir, uv + N.xz * .03 + vec2(0., .03), 3.5) * .5; sky = mix(sky, sky * (1. - a_.a) + a_.rgb, close); soft = mix(soft, soft * (1. - s_.a) + s_.rgb, close); }
    vec3 under = c * .75 * (lm + uSunC / PI * sat(uSun.y) * sh); vec3 wet_ = col + soft * F * .55 * fl.damp; col = mix(wet_, under + sky * F, fl.pool); col += uSunC * ggx(flat_, v, uSun, .10, .02) * sat(uSun.y) * sh * fl.pool * .5; } }
#endif
#ifdef LEAF
  col *= uShift.w;
#endif
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,nh="precision highp float; in vec4 aP; uniform vec3 uLo, uSz; void main() { gl_Position = projectionMatrix * viewMatrix * vec4(uLo + aP.xyz / 65535. * uSz, 1.); }",ih="precision mediump float; out vec4 o; void main() { o = vec4(1.); }";var W0=i=>`#define VERT
${i?"precision highp float; uniform float uTime;":re}
in vec3 aP; in vec3 aN; in vec2 aU; in vec4 aC; in vec4 iP; in vec2 iR; uniform float uVine; uniform float uWind;
out vec2 vU; out float vWood; ${i?"":"out vec3 vP, vN, vAir; out vec3 vC;"}
void main() { float c = cos(iR.x), s = sin(iR.x), k = iP.w; vec3 p = aP * (uVine > .5 ? vec3(mix(.6, 1.15, fract(iR.y * 7.)), k * 1.35, .6 + .5 * fract(iR.y * 3.)) : vec3(k)); if (uVine < .5) p.xz *= .9 + .25 * fract(iR.y * 13.); vec3 n = aN; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); n = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c);
  vec3 w = iP.xyz + p; float t = uTime * 1.1 + dot(iP.xz, vec2(.13, .17)), f = aC.a * uWind; w.xz += vec2(sin(t + p.y * .9 + p.x), cos(t * .83 + p.z * 1.3)) * f * (.018 + .010 * min(length(aP), 5.)) + vec2(sin(uTime * 5.3 + p.x * 9. + p.y * 7.), cos(uTime * 4.7 + p.z * 8.)) * f * .008; 
  vU = aU; vWood = aC.b; ${i?"":"vP = w; vN = n; vC = vec3(aC.r, aC.g, iR.y); vAir = airAt(w + n * .3);"} gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); }`,q0=`${re}${ye}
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
  outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`,X0="precision mediump float; in vec2 vU; in float vWood; uniform sampler2D uLeaf; out vec4 o; void main() { if (vWood < .5 && texture(uLeaf, vU).a < .40) discard; o = vec4(1.); }",Y0={treeXL:[26,95,900],treeL:[22,80,900],treeM:[18,64,800],treeS:[16,52,500],treeF:[150,900],bush:[14,45,260],shrub:[11,34,130],flower:[11,32,110],fern:[11,34,120],leafy:[12,36,130],grass:[10,30,100],vine:[14,60,330],clump:[110,700]};function sh({data:i,buf:t,uniforms:e,leaf:n,leafN:s,atlas:r,reach:c=1}){let o=new Me,l=[],h=i.plantbin,u={...e,uLeaf:{value:n},uLeafN:{value:s},uA:r.uA,uB:r.uB,uWind:{value:1},uCut:{value:.42}},d=(w,A)=>new Ce({glslVersion:Re,vertexShader:_e+W0(A),fragmentShader:A?X0:q0,uniforms:{...u,uVine:{value:w?1:0}},side:me,defines:{TAPS:5},alphaToCoverage:!A}),p=[d(!1,!1),d(!0,!1)],m=[d(!1,!0),d(!0,!0)],a=w=>{let A=new Le,y=(g,M,I,P,R)=>new Jt(new g(t,h+M,I),P,R);return A.setAttribute("aP",y(Float32Array,w.p,w.v*3,3)),A.setAttribute("aN",y(Int8Array,w.n,w.v*4,4,!0)),A.setAttribute("aU",y(Float32Array,w.u,w.v*2,2)),A.setAttribute("aC",y(Uint8Array,w.c,w.v*4,4,!0)),A.setIndex(y(w.v>65535?Uint32Array:Uint16Array,w.f,w.i,1)),A};for(let[w,A]of Object.entries(i.plants)){let y=new Float32Array(t,A.o,A.n*6),g=i.meshes[w],M=w==="vine"?1:0,I=Y0[w],P={name:w,n:A.n,src:y,R:I,r:g[0].r,sets:[],cells:[],tris:g.map(R=>R.i/3)};for(let R=0;R<A.n;){let O=Math.floor(y[R*6]/14),F=Math.floor(y[R*6+2]/14),V=R,z=1e9,Q=-1e9;for(;V<A.n&&Math.floor(y[V*6]/14)===O&&Math.floor(y[V*6+2]/14)===F;)z=Math.min(z,y[V*6+1]),Q=Math.max(Q,y[V*6+1]),V++;P.cells.push({a:R,b:V,x:O*14+7,z:F*14+7,y:(z+Q)/2,r:10+(Q-z)/2+P.r*1.6}),R=V}g.forEach((R,O)=>{let F=a(R),V=new Ie(new Float32Array(A.n*4),4),z=new Ie(new Float32Array(A.n*2),2);V.setUsage(dn),z.setUsage(dn),F.setAttribute("iP",V),F.setAttribute("iR",z),F.instanceCount=0;let Q=new Yt(F,p[M]);Q.frustumCulled=!1,Q.userData={mat:p[M],dep:m[M],kind:w},o.add(Q),P.sets.push({o:Q,g:F,a:V,b:z,n:0})}),l.push(P)}let _=new _i,v=new qt,f=new yn,U={p:new q(1e9,0,0),d:new q,t:-9},C=new q,x=(w,A,y)=>{let g=w.n++,M=w.a.array,I=w.b.array,P=y*6;M[g*4]=A[P],M[g*4+1]=A[P+1],M[g*4+2]=A[P+2],M[g*4+3]=A[P+3],I[g*2]=A[P+4],I[g*2+1]=A[P+5]},D=w=>{w.g.instanceCount=w.n,w.o.visible=w.n>0,w.n&&(w.a.clearUpdateRanges(),w.b.clearUpdateRanges(),w.a.addUpdateRange(0,w.n*4),w.b.addUpdateRange(0,w.n*2),w.a.needsUpdate=w.b.needsUpdate=!0)},E={group:o,kinds:l,uniforms:u,reach:c,thin:1,update(w,A,y){if(w.getWorldDirection(C),!y&&w.position.distanceTo(U.p)<1.5&&C.dot(U.d)>.985)return!1;U.p.copy(w.position),U.d.copy(C);let g=w.projectionMatrix.clone();g.elements[0]*=.8,g.elements[5]*=.8,_.setFromProjectionMatrix(v.multiplyMatrices(g,w.matrixWorldInverse));let M=w.position,I=E.reach*Math.min(2.2,Math.max(1,w.projectionMatrix.elements[5]/1.9));for(let P of l){for(let F of P.sets)F.n=0;let R=P.R[P.R.length-1]*(P.R[P.R.length-1]>400?1:I),O=P.sets.length;for(let F of P.cells)if(f.center.set(F.x,F.y,F.z),f.radius=F.r,!(Math.hypot(F.x-M.x,F.y-M.y,F.z-M.z)-F.r>R||!_.intersectsSphere(f)))for(let z=F.a;z<F.b;z++){let Q=z*6,B=Math.hypot(P.src[Q]-M.x,P.src[Q+1]-M.y,P.src[Q+2]-M.z);if(B>R)continue;let st=0;for(;st<O-1&&B>P.R[st]*I;)st++;E.thin<1&&st>0&&z*.618%1>E.thin||x(P.sets[st],P.src,z)}P.sets.forEach(D)}return!0},forShade(w,A){for(let y of l){for(let I of y.sets)I.n=0;let g=Math.min(A,y.sets.length-1),M=y.sets[g];for(let I=0;I<y.n;I++){let P=y.src[I*6],R=y.src[I*6+2];P>w.x0&&P<w.x1&&R>w.z0&&R<w.z1&&x(M,y.src,I)}y.sets.forEach(D)}U.p.x=1e9},tris(){let w=0;for(let A of l)A.sets.forEach((y,g)=>{w+=y.n*A.tris[g]});return w}};return E}var _e=`uniform mat4 projectionMatrix, viewMatrix;
`;function rh({data:i,buf:t,uniforms:e,leaf:n,leafN:s,lawn:r,high:c,count:o=120,span:l=30}){let h=i.meshes.tuft[0],u=i.plantbin,d=new Le;d.setAttribute("aP",new Jt(new Float32Array(t,u+h.p,h.v*3),3)),d.setAttribute("aU",new Jt(new Float32Array(t,u+h.u,h.v*2),2)),d.setAttribute("aC",new Jt(new Uint8Array(t,u+h.c,h.v*4),4,!0)),d.setIndex(new Jt(new Uint16Array(t,u+h.f,h.i),1)),d.instanceCount=o*o;let p=new Ce({glslVersion:Re,side:me,alphaToCoverage:!0,defines:{TAPS:4},uniforms:{...e,uLeaf:{value:n},uLeafN:{value:s},uLawn:{value:r},uHigh:{value:c},uCount:{value:o},uSpan:{value:l}},vertexShader:_e+`#define VERT
${re}
in vec3 aP; in vec2 aU; in vec4 aC; uniform sampler2D uLawn, uHigh; uniform float uCount, uSpan; out vec2 vU; out vec3 vP, vAir; out vec2 vC;
void main() { float i = float(gl_InstanceID), st = uSpan * 2. / uCount; vec2 g = vec2(mod(i, uCount), floor(i / uCount)), o = floor(uEye.xz / st); vec2 c = o - uCount * .5 + mod(g - o + uCount * .5, uCount); vec2 j = h22(mod(c, 997.)); vec2 w = (c + j) * st; vec2 uv = (w + vec2(160., 210.)) / vec2(160., 341.); float on = uv.x > 0. && uv.x < 1. && uv.y > 0. && uv.y < 1. ? step(.5, textureLod(uLawn, uv, 0.).r) : 0.; float d = distance(w, uEye.xz), k = on * smoothstep(uSpan, uSpan * .65, d) * (.55 + .8 * j.x) * mix(.6, 1.25, vn(w * .35));
  float y = textureLod(uHigh, (w + vec2(160.5, 210.5)) / vec2(161., 341.), 0.).r, a = j.y * 6.28; vec3 p = aP * vec3(.80, .58, .80) * k; p = vec3(p.x * cos(a) + p.z * sin(a), p.y, -p.x * sin(a) + p.z * cos(a)); float t = uTime * 1.4 + dot(w, vec2(.4, .3)); p.xz += vec2(sin(t), cos(t * .9)) * .035 * aC.a * aC.a; vP = vec3(w.x, y - .03, w.y) + p; vU = aU; vC = vec2(aC.r, vn(w * .8)); vAir = airAt(vP + vec3(0, .4, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(k > .02 ? vP : vec3(0., -99., 0.), 1.); }`,fragmentShader:`${re}${ye}
in vec2 vU; in vec3 vP, vAir; in vec2 vC; uniform sampler2D uLeaf, uLeafN;
void main() { vec4 a = texture(uLeaf, vU); float al = (a.a * 1.25 - .4) / max(fwidth(a.a), .02) + .5; if (al < .06) discard; vec3 v = normalize(uEye - vP), c = a.rgb * a.rgb * mix(vec3(.46, .56, .42), vec3(.74, .70, .42), vC.y); float mu = sat(dot(-v, uSun)), sh = shade(vP, vec3(0, .6, 0)); vec3 col = c * vAir * vC.x * 1.1 + uSunC / PI * sh * (c * (.35 + .5 * uSun.y) + c * vec3(1.35, 1.35, .42) * (.20 + .8 * mu * mu * mu)) * mix(.5, 1., vC.x); outC = vec4(min(haze(col, vP), vec3(24.)), sat(al)); }`}),m=new Yt(d,p);return m.frustumCulled=!1,m.userData.kind="tuft",m}var Wi=i=>new Ce({glslVersion:Re,defines:{TAPS:4},...i});function ah(i){let t=new ge;t.setAttribute("position",new Jt(new Float32Array([-1,-1,1,3,-1,1,-1,3,1]),3));let e={value:new qt},n=Wi({depthWrite:!1,depthFunc:xi,uniforms:{...i,uInv:e},vertexShader:"in vec3 position; uniform mat4 uInv; out vec3 vD; void main() { vec4 a = uInv * vec4(position.xy, 1., 1.); vD = a.xyz / a.w; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`${re}${ye} in vec3 vD; void main() { vec3 d = normalize(vD - uEye); vec3 c = skyAt(d, 0.); float mu = dot(d, uSun); float disc = smoothstep(.99985, .99995, mu); c += uSunC * (disc * 14. + .55 * pow(sat(mu), 900.) + .10 * pow(sat(mu), 60.)); float t = exp(-max(d.y, 0.) * 9.); vec3 f = mix(uFogSky, uFogSun, .62 * pow(sat(mu * .5 + .5), 7.) + .55 * pow(sat(mu), 48.)); c = mix(c, f, t * .85); outC = vec4(min(c, vec3(24.)), 1.); }`}),s=new Yt(t,n);return s.frustumCulled=!1,s.renderOrder=50,s.onBeforeRender=(r,c,o)=>{e.value.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse).invert()},s}function oh(i){let t=new ws(1,1,60,60),e=t.attributes.position;for(let s=0;s<e.count;s++){let r=c=>Math.sign(c)*Math.pow(Math.abs(c)*2,3)*7e3;e.setXYZ(s,r(e.getX(s))-200,0,r(e.getY(s))-300)}t.computeBoundingSphere();let n=Wi({uniforms:{...i,uY:{value:-4.6},uAmp:{value:1}},side:me,vertexShader:_e+"in vec3 position; uniform float uY; out vec3 vP; void main() { vP = vec3(position.x, position.y + uY, position.z); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP; uniform float uAmp;
vec2 slope(vec2 p, float l) { vec2 s = vec2(0.); float a = .10, f = .13; for (int i = 0; i < 6; i++) { float w = float(i) * 1.9 + .4; vec2 d = vec2(cos(w), sin(w)); float ph = dot(p, d) * f + uTime * sqrt(f) * 1.7 + 2.5 * vn(p * f * .4 + float(i) * 7.); s += d * cos(ph) * a * exp(-l * f * .0045); f *= 1.93; a *= .86; } return s; }
float turn(float z) { float t = clamp((-z - 180.) / 820., 0., 1.); return 480. * t * t * (3. - 2. * t); }
void main() { if (inHall(vP)) discard; vec3 v = uEye - vP; float l = length(v); v /= l; float bank = vP.x + 148. - turn(vP.z);
  if (uAmp > .5 && bank > 6.) { if (vP.z > -462. && vP.z < 332. && vP.x < 900.) discard; } if (uAmp > .5 && (bank > 6. || bank < -930.)) { float g = vn(vP.xz * .02), sh = shade(vP, vec3(0, 1, 0)); vec3 c = mix(vec3(.16, .155, .145), vec3(.05, .075, .025), smoothstep(.45, .6, g + .2 * vn(vP.xz * .11))); outC = vec4(min(haze(c * (uFogSky * .7 + uSunC / PI * uSun.y * sh), vP), vec3(24.)), 1.); return; }
  vec2 s = slope(vP.xz, l) * .20 * uAmp * mix(.35, 1., vn(vP.xz * .012 + uTime * .01)); vec3 n = normalize(vec3(-s.x, 1., -s.y)); vec3 r = reflect(-v, n); r.y = abs(r.y); float f = .02 + .98 * pow(1. - sat(dot(n, v)), 5.); vec3 deep = uAmp > .5 ? vec3(.012, .026, .028) : vec3(.020, .034, .022); float sh = shade(vP, vec3(0, 1, 0)); vec3 c = deep * (airAt(vP + vec3(0, 4, 0)) + .3 * uSunC * uSun.y * sh) * 2. + skyAt(r, 1.5 + min(l * .004, 3.)) * f * mix(.25, 1., uAmp > .5 ? 1. : sat(dot(airAt(vP + vec3(0, 3, 0)), vec3(1.2)))); float rg = .10 + min(l * .0004, .22); c += uSunC * ggx(n, v, uSun, rg, .02) * sat(dot(n, uSun)) * sh; outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`});return{group:new Yt(t,n),river:n}}function ch(i,t){let e=new qr(1,48),n=i.clone();n.uniforms={...i.uniforms,uY:{value:-.16},uAmp:{value:.22}};let s=e.attributes.position,r=Math.cos(t[4]),c=Math.sin(t[4]);for(let o=0;o<s.count;o++){let l=s.getX(o)*t[2]*1.05,h=s.getY(o)*t[3]*1.06;s.setXYZ(o,t[0]+l*r-h*c,0,t[1]+l*c+h*r)}return e.computeBoundingSphere(),new Yt(e,n)}function $0(i=16){let t=[],e=[],n=[],s=o=>{let l=(o+.5)/i*6.28319,h=Math.cos(l),u=Math.sin(l),d=.5*(Math.abs(h)**5+Math.abs(u)**5)**-.2;return[h*d,u*d,h,u]};for(let o=0;o<=i;o++){let[l,h,u,d]=s(o),p=Math.hypot(Math.sign(u)*Math.abs(u)**3,Math.sign(d)*Math.abs(d)**3);for(let m of[0,1])t.push(l,m,h),e.push(Math.sign(u)*Math.abs(u)**3/p,0,Math.sign(d)*Math.abs(d)**3/p);if(o<i){let m=o*2;n.push(m,m+1,m+2,m+2,m+1,m+3)}}let r=t.length/3;for(let o=0;o<i;o++){let[l,h]=s(o);t.push(l,1,h),e.push(0,1,0),o>1&&n.push(r,r+o,r+o-1)}let c=new ge;return c.setAttribute("position",new Kt(t,3)),c.setAttribute("normal",new Kt(e,3)),c.setIndex(n),c}function lh(i,t,e){let n=[],s=(p,m,a,_,v,f=-1)=>n.push([p,f,m,a,v,_,e()]),r=p=>-148+t(p),c=(p,m,a)=>!(p>-170&&p<330&&m>-470&&m<330)&&p>r(m)+40+a;for(let p=0;p<2600&&n.length<620;p++){let m=e()*6.283,a=330+2600*e()**1.5,_=Math.cos(m)*a+60,v=Math.sin(m)*a-40,f=22+26*e(),U=22+26*e(),C=Math.exp(-a/1500),x=30+150*C*e()**1.2+(e()<.1?120*C:0)+20*e();c(_,v,f)&&(Math.abs(_-(24+t(v)))<70&&v<0||(s(_,v,f,U,x),e()<.7&&s(_,v,f*1.6,U*1.6,9+12*e())))}let o=n.length;for(let p=0;p<760;p++){let m=e(),a=1700-m*4200,_=950+60*Math.sin(a/400),v=r(a)-_-1500*e()**1.7,f=24+30*e(),U=Math.exp(-Math.pow((a+900)/800,2));s(v,a,f,24+24*e(),28+60*e()+(60+190*e()**2)*U)}for(let p=0;p<260;p++){let m=-900+3e3*e(),a=-1750-1500*e()**1.4;m>r(a)-900&&m<r(a)+60||s(m,a,26+30*e(),26+30*e(),36+150*e()**1.6)}let l=new Le,h=$0();l.setAttribute("position",h.attributes.position),l.setAttribute("normal",h.attributes.normal),l.setIndex(h.index),l.setAttribute("iA",new Ie(new Float32Array(n.flatMap(p=>p.slice(0,4))),4)),l.setAttribute("iB",new Ie(new Float32Array(n.flatMap(p=>p.slice(4))),3)),l.instanceCount=n.length;let u=Wi({uniforms:{...i},vertexShader:_e+"in vec3 position, normal; in vec4 iA; in vec3 iB; out vec3 vP, vN; out vec2 vU; flat out vec2 vS; out float vH; void main() { float a = floor(iB.z * 7.) * .22, c = cos(a), s = sin(a); vec3 q = position * vec3(iA.w, iB.x, iB.y); vU = vec2(position.y > .999 && normal.y > .5 ? 0. : (abs(normal.x) > abs(normal.z) ? q.z : q.x), q.y); q.xz *= 1. - .10 * position.y * position.y; q = vec3(q.x * c + q.z * s, q.y, -q.x * s + q.z * c); vN = vec3(normal.x * c + normal.z * s, normal.y, -normal.x * s + normal.z * c); vP = q + iA.xyz; vS = vec2(iB.z, iB.x); vH = q.y; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP, vN; in vec2 vU; flat in vec2 vS; in float vH;
void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float s = vS.x, fh = 4.2, bay = 3.2 + 3. * fract(s * 17.); vec2 id = floor(vec2(vU.x / bay, vH / fh)), f = fract(vec2(vU.x / bay, vH / fh)); vec2 px = fwidth(vec2(vU.x / bay, vH / fh)); float aa = sat(1.4 - px.y * 1.6); vec3 con = mix(vec3(.30, .29, .27), vec3(.50, .48, .44), fract(s * 7.3)) * mix(.85, 1.1, vn(vP.xz * .05 + vH * .03));
  float strip = step(.40, fract(s * 3.7)), win = smoothstep(.30, .30 + px.y, f.y) * smoothstep(.92, .92 - px.y, f.y) * (strip > .5 ? 1. : smoothstep(.12, .12 + px.x, f.x) * smoothstep(.88, .88 - px.x, f.x)); float blank = step(h21(vec2(floor(id.x / 3.), s * 77.)), .22); win *= 1. - blank; float terr = step(h21(vec2(id.y, s * 31.)), .10); if (n.y > .5) win = 0.; win = mix(.45 * (1. - blank), win, aa);
  float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 amb = mix(uFogSky, skyAt(vec3(n.x, .4, n.z), 7.), .5) * mix(.45, .95, sat(vH / 60.)) * (.7 + .3 * n.y); vec3 c = con * (amb + uSunC / PI * nl * sh); vec3 r = reflect(-v, n); vec3 gl = vec3(.02) + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * (.10 + .8 * pow(1. - sat(dot(v, n)), 4.)); c = mix(c, gl, win * .85);
  vec3 grn = vec3(.045, .075, .022) * (amb * 1.1 + uSunC / PI * (.3 + .7 * nl) * sh); float veg = n.y > .5 ? step(.45, vn(vP.xz * .15 + s * 9.)) : max(terr * step(f.y, .45 + .3 * vn(vU * 1.3)), step(vS.y - 2.5, vH + 2. * vn(vU * .8)) * step(.5, fract(s * 5.))); c = mix(c, grn, veg * .9);
  float on = step(h21(id + s * 131.), .30 * uFog.z + .05) * win * (1. - veg); vec3 lc = mix(vec3(1., .62, .32), vec3(1., .84, .66), h21(id.yx + s)); c += lc * on * uFog.z * mix(1.1, 1.9, h21(id * 1.7)); outC = vec4(min(haze(c, vP), vec3(24.)), 1.); }`}),d=new Yt(l,u);return d.frustumCulled=!1,d.userData.near=o,d}function hh(i,t,e,n=1){let s=[],r=t.map(w=>{let A=[0];for(let y=1;y<w.p.length;y++)A.push(A[y-1]+Math.hypot(w.p[y][0]-w.p[y-1][0],w.p[y][1]-w.p[y-1][1],w.p[y][2]-w.p[y-1][2]));return{...w,d:A,L:A[A.length-1]}});for(let w of r)for(let A=e()*w.gap;A<w.L;A+=w.gap*(.6+1.1*e()**2)/n)s.push({p:w,s:A,v:w.v,k:e(),air:!!w.air,i:0});let c=[[-2.35,.3,.55],[-2.25,.3,.95],[-1.3,.25,1.22],[-.3,.22,1.36],[.7,.22,1.22],[1.6,.25,.92],[2.2,.32,.74],[2.35,.36,.58]],o=[],l=[],h=[],u=[],d=7;c.forEach(([w,A,y],g)=>{for(let M=0;M<=d;M++){let I=M/d*Math.PI,P=.94*(1-.1*Math.abs(w)/2.35),R=Math.cos(I),O=Math.sign(R)*Math.abs(R)**.35*P,F=A+(y-A)*Math.sin(I)**.55;o.push(O*(F>.85?.8:1),F,w);let V=Math.cos(I),z=Math.sin(I)+.2;l.push(V,z,g>4?.5:g<2?-.6:0),u.push(F>.82&&F<y-.04?1:0)}});let p=d+1;for(let w=0;w<c.length-1;w++)for(let A=0;A<d;A++){let y=w*p+A;h.push(y,y+1,y+p+1,y,y+p+1,y+p)}for(let w of[0,c.length-1])for(let A=1;A<d;A++)h.push(w*p,w*p+A,w*p+A+1);let m=new Le;m.setAttribute("position",new Kt(o,3)),m.setAttribute("normal",new Kt(l,3)),m.setAttribute("aG",new Kt(u,1)),m.setIndex(h);let a=new Ie(new Float32Array(s.length*4),4),_=new Ie(new Float32Array(s.length*4),4);a.setUsage(dn),_.setUsage(dn),m.setAttribute("iA",a),m.setAttribute("iB",_),m.instanceCount=s.length;let v="vec3 f = normalize(iB.xyz), r = normalize(cross(vec3(0, 1, 0), f)), u = cross(f, r);",f=Wi({side:me,uniforms:{...i},vertexShader:_e+`#define VERT
${re} in vec3 position, normal; in float aG; in vec4 iA, iB; out vec3 vP, vN, vAir; out float vG, vK; out vec3 vL; void main() { ${v} float k = iB.w > 1.5 ? 1.35 : 1.; vL = position; vP = iA.xyz + (r * position.x + u * position.y + f * position.z) * k; vN = r * normal.x + u * normal.y + f * normal.z; vG = aG; vK = iA.w; vAir = airAt(vP + vec3(0, 1.5, 0)); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,fragmentShader:`${re}${ye} in vec3 vP, vN, vAir, vL; in float vG, vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (dot(n, v) < 0.) n = -n; vec3 c = vK < .34 ? vec3(.62, .61, .58) : vK < .60 ? vec3(.055, .06, .065) : vK < .8 ? vec3(.25, .26, .27) : vK < .9 ? vec3(.34, .10, .05) : vec3(.10, .16, .21); float g = smoothstep(.45, .55, vG); c = mix(c, vec3(.012), g); float sh = shade(vP, n), nl = sat(dot(n, uSun)); vec3 r = reflect(-v, n); float f = .05 + .95 * pow(1. - sat(dot(n, v)), 5.); vec3 col = c * (vAir + uSunC / PI * nl * sh) + skyAt(vec3(r.x, abs(r.y), r.z), 2.5) * (f + .05) * sat(dot(vAir, vec3(1.5))) + uSunC * ggx(n, v, uSun, .22, .05) * nl * sh; float hd = smoothstep(2.12, 2.2, vL.z) * smoothstep(.40, .50, vL.y) * smoothstep(.72, .66, vL.y), tl = smoothstep(-2.2, -2.28, vL.z) * smoothstep(.66, .72, vL.y); col += vec3(1., .92, .78) * hd * mix(1., 9., uFog.z) + vec3(1., .06, .02) * tl * mix(.7, 5., uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}),U=new Yt(m,f);U.frustumCulled=!1;let C=new Le;C.setAttribute("position",new Kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3)),C.setIndex([0,1,2,0,2,3,4,5,6,4,6,7]),C.setAttribute("iA",a),C.setAttribute("iB",_),C.instanceCount=s.length;let x=Wi({transparent:!0,depthWrite:!1,blending:xn,uniforms:{...i},vertexShader:_e+`#define VERT
${re} in vec3 position; in vec4 iA, iB; out vec2 vQ; out vec3 vC; void main() { ${v} vec3 v = normalize(uEye - iA.xyz); float a = dot(v, f), k = position.z < .5 ? sat(a * 1.2) : sat(-a * 1.2); vec3 c = iA.xyz + u * .62 + f * (position.z < .5 ? 2.4 : -2.4); float d = distance(c, uEye), s = (position.z < .5 ? .9 : .55) + d * .0052; vec3 rt = normalize(cross(vec3(0, 1, 0), v)), up = cross(v, rt); vec3 p = c + (rt * position.x * 1.5 + up * position.y) * s; vQ = position.xy; vC = (position.z < .5 ? vec3(1., .85, .62) * 1.5 : vec3(1., .10, .04) * 1.1) * k * uFog.z * exp(-uFog.x * d * .6) * (iB.w > 1.5 ? .7 : 1.); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,fragmentShader:`${re}${ye} in vec2 vQ; in vec3 vC; void main() { float r = length(vQ); float k = max(0., 1. - r); outC = vec4(vC * (k * k * k * .9 + .8 * smoothstep(.22, .05, r)), 0.); outC.rgb *= uK.rgb; }`}),D=new Yt(C,x);D.frustumCulled=!1,D.renderOrder=60;let E=new Me;return E.add(U,D),{group:E,mesh:U,n:s.length,step(w){let A=a.array,y=_.array;s.forEach((g,M)=>{let I=g.p,P=I.d;for(g.s+=g.v*w,g.s>=I.L&&(g.s-=I.L,g.i=0);g.i<P.length-2&&P[g.i+1]<g.s;)g.i++;let R=g.i,O=(g.s-P[R])/Math.max(.001,P[R+1]-P[R]),F=I.p[R],V=I.p[R+1],z=M*4;A[z]=F[0]+(V[0]-F[0])*O,A[z+1]=F[1]+(V[1]-F[1])*O+(g.air?Math.sin(g.k*40+g.s*.01)*1.2:0),A[z+2]=F[2]+(V[2]-F[2])*O,A[z+3]=g.k,y[z]=V[0]-F[0],y[z+1]=V[1]-F[1],y[z+2]=V[2]-F[2],y[z+3]=g.air?2:1}),a.needsUpdate=_.needsUpdate=!0}}}function na(i,t,e,n=1,s=null){let r=new Me,c=5200,o=[96,1500,-440],l=[],h=(E,w)=>{let A=new As(E.map(I=>new q(...I)),!1,"centripetal"),y=A.getLength(),g=160,M=A.getSpacedPoints(g);return{a:w?M:M.reverse(),L:y,n:g}};t.forEach(({p:E,n:w},A)=>{let y=[E[0]+w[0]*60,E[1]+6,E[2]+w[2]*60],g=A!==2&&A!==4,M=A-2;l.push(h([[E[0]-w[0]*16,E[1]-2,E[2]-w[2]*16],[E[0]+w[0]*24,E[1],E[2]+w[2]*24],y,[64+M*9,Math.max(E[1]+40,190)+M*12,-196+M*8],[o[0]+M*13,Math.max(E[1]+130,330)+M*10,-320],[o[0]+M*13,760,o[2]],[o[0]+M*11,o[1],o[2]],[o[0]+M*9,c,o[2]]],g))});let u=[];if(l.forEach((E,w)=>{let A=Math.round((w===2||w===4?52:64)*n);for(let y=0;y<A;y++)u.push({w:E,s:(y+.2+.6*e())/A,k:.75+.7*e()*e(),roll:e()*6.28,tone:e()})}),s)for(let[E,w,A]of s)for(let y=0;y<w;y++)u.push({w:E,s:(y+.3*e())/w,k:A,roll:e()*6.28,tone:e()});let d=[],p=[],m=[],a=[],_=(E,w,A,y=0,g=0,M=0)=>{let I=d.length/3;for(let[P,R,O,F]of E)for(let V=0;V<w;V++){let z=(V+.5)/w*6.28319,Q=Math.cos(z),B=Math.sin(z),st=(Math.abs(Q)**F+Math.abs(B)**F)**(-1/F);d.push(y+Q*st*R,g+B*st*O,M+P);let ct=Math.hypot(Q/R,B/O);p.push(Q/R/ct,B/O/ct,0),m.push(A)}for(let P=0;P<E.length-1;P++)for(let R=0;R<w;R++){let O=I+P*w+R,F=I+P*w+(R+1)%w;a.push(O,F,O+w,F,F+w,O+w)}};_([[-15,.5,.35,2],[-13.6,1.9,1,2.2],[-9,3.4,1.9,2.5],[0,4,2.3,2.6],[8,3.5,2,2.5],[13,2,1.1,2.2],[15.4,.4,.3,2]],14,0,0,1.4),_([[-9.5,.8,.5,2.4],[-8.4,2.4,1.6,3],[8.4,2.4,1.6,3],[9.5,.8,.5,2.4]],12,1,0,-1.2);for(let E of[-5.2,5.2])_([[-9.5,.3,.2,2],[-8,1.1,.75,2],[7,1.1,.75,2],[9.5,.3,.2,2]],8,2,E,.6,0);let v=new Le;v.setAttribute("aP",new Kt(d,3)),v.setAttribute("aN",new Kt(p,3)),v.setAttribute("aK",new Kt(m,1)),v.setIndex(a);let f=new Ie(new Float32Array(u.length*4),4),U=new Ie(new Float32Array(u.length*4),4);f.setUsage(dn),U.setUsage(dn),v.setAttribute("iA",f),v.setAttribute("iD",U);let C=new Yt(v,Wi({side:me,uniforms:i,vertexShader:_e+"in vec3 aP, aN; in float aK; in vec4 iA, iD; out vec3 vP, vN, vR; flat out vec2 vK; void main() { vec3 f = normalize(vec3(iD.x, 0., iD.z) + vec3(1e-4, 0., 0.)), r = vec3(f.z, 0., -f.x); vec3 p = (r * aP.x + vec3(0, 1, 0) * aP.y + f * aP.z) * iA.w; vP = iA.xyz + p; vN = r * aN.x + vec3(0, 1, 0) * aN.y + f * aN.z; vR = aP; vK = vec2(aK, iD.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP, vN, vR; flat in vec2 vK; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); if (!gl_FrontFacing) n = -n; vec3 c = vK.x < .5 ? vec3(.62, .61, .59) : vK.x < 1.5 ? mix(vec3(.30, .32, .34), vec3(.44, .30, .18), step(.7, vK.y)) : vec3(.10); if (vK.x < .5 && vR.z > 8.6 && vR.y > 1.7) c = vec3(.02); c *= 1. - .35 * step(abs(fract(vR.z * .30) - .5), .03); vec3 col = c * (mix(uFogSky * .5, uFogSky * 1.35, n.y * .5 + .5) + uSunC / PI * sat(dot(n, uSun)) * shade(vP, n)); col += skyAt(reflect(-v, n), 5.) * .05; if (vK.x > 1.5 && n.y < -.2) col += vec3(.55, .75, 1.) * 1.6; if (vK.x < .5 && abs(vR.y - 1.5) < .16 && abs(vR.z) < 8.) col += vec3(1., .74, .46) * (.5 + 1.6 * uFog.z); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));C.frustumCulled=!1;let x=new Le;x.setAttribute("position",new Kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),x.setIndex([0,1,2,0,2,3]),x.setAttribute("iA",f),x.setAttribute("iD",U);let D=new Yt(x,Wi({transparent:!0,depthWrite:!1,blending:xn,uniforms:{...i,uAsp:{value:new ee(1,1)}},vertexShader:_e+"in vec3 position; in vec4 iA, iD; uniform vec2 uAsp; uniform vec4 uFog; uniform vec3 uEye; uniform float uTime; out vec2 vU; out vec3 vC; void main() { vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz + vec3(0., -1.5, 0.), 1.); float l = distance(iA.xyz, uEye), r = max(.0026 * c.w, 3.6 * iA.w * (l < 1500. ? .5 : .8)); vU = position.xy; float b = step(.86, fract(uTime * .8 + iD.w * 9.)); vC = (iD.y < 0. ? vec3(.75, .87, 1.) : vec3(1., .62, .30)) * mix(.5, 1.7, uFog.z) * (.55 + 2.2 * b) * smoothstep(9000., 1200., l) * smoothstep(60., 320., l); gl_Position = c + vec4(position.xy * r * uAsp, -.002 * c.w, 0.); }",fragmentShader:"precision highp float; in vec2 vU; in vec3 vC; layout(location = 0) out vec4 o; void main() { float d = dot(vU, vU); o = vec4(vC * (exp(-d * 9.) * 1.6 + exp(-d * 60.) * 5.) * smoothstep(1., .6, d), 1.); }"}));return D.frustumCulled=!1,D.renderOrder=60,r.add(C,D),v.instanceCount=x.instanceCount=u.length,{group:r,lamps:D,list:u,tris:a.length/3,step(E,w){u.forEach((g,M)=>{let I=(g.s+E*17/g.w.L)%1*g.w.n,P=Math.min(g.w.n-1,Math.floor(I)),R=I-P,O=g.w.a[P],F=g.w.a[P+1];f.array.set([O.x+(F.x-O.x)*R,O.y+(F.y-O.y)*R,O.z+(F.z-O.z)*R,g.k],M*4);let V=F.x-O.x,z=F.y-O.y,Q=F.z-O.z;U.array.set([V,z,Q,g.tone],M*4)}),f.needsUpdate=U.needsUpdate=!0;let y=w.projectionMatrix.elements;D.material.uniforms.uAsp.value.set(y[0],y[5])}}}var Z0="in vec3 position; out vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",K0="precision highp float; in vec2 vU; layout(location = 0) out vec4 o; ";function uh(i,{samples:t=4,light:e=!1,deep:n=!1}={}){let s=i.getContext(),r=e&&!!s.getExtension("EXT_color_buffer_float"),c=new ge;c.setAttribute("position",new Jt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let o=new bs,l=new Ss,h=new Yt(c,null);h.frustumCulled=!1,l.add(h);let u=(g,M,I=0)=>{let P=new He(Math.max(1,g|0),Math.max(1,M|0),{type:fn,format:r?Kr:Fe,samples:I,depthBuffer:I>0||I===-1,minFilter:Ee,magFilter:Ee,generateMipmaps:!1});return r&&(P.texture.internalFormat="R11F_G11F_B10F"),P},d=(g,M)=>new Ce({glslVersion:Re,vertexShader:Z0,fragmentShader:K0+g,uniforms:M,depthTest:!1,depthWrite:!1}),p=()=>({value:null}),m=()=>({value:new ee}),a=d("uniform sampler2D t; uniform vec2 px; uniform float first; vec3 g(vec2 d) { vec3 c = texture(t, vU + d * px).rgb; return first > .5 ? c / (1. + .12 * max(c.r, max(c.g, c.b))) : c; } void main() { vec3 c = g(vec2(0.)) * .25 + (g(vec2(1, 1)) + g(vec2(-1, 1)) + g(vec2(1, -1)) + g(vec2(-1, -1))) * .125 + (g(vec2(2, 0)) + g(vec2(-2, 0)) + g(vec2(0, 2)) + g(vec2(0, -2))) * .0625; if (first > .5) { c = max(c - .75, 0.) * .85 + c * .06; } o = vec4(c, 1.); }",{t:p(),px:m(),first:{value:0}}),_=d("uniform sampler2D t, b; uniform vec2 px; uniform float k; void main() { vec3 c = texture(t, vU).rgb * 4.; for (int i = 0; i < 4; i++) { vec2 d = vec2(float(i & 1) * 2. - 1., float(i >> 1) * 2. - 1.); c += texture(t, vU + d * px).rgb * 2. + texture(t, vU + vec2(d.x, 0.) * px * (float(i >> 1))).rgb + texture(t, vU + vec2(0., d.y) * px * float(i & 1)).rgb; } o = vec4(texture(b, vU).rgb + c / 16. * k, 1.); }",{t:p(),b:p(),px:m(),k:{value:1}}),v=d("uniform sampler2D t; uniform vec3 s; uniform float asp; void main() { vec2 d = s.xy - vU; float l = length(d * vec2(asp, 1.)); vec2 st = d / 26. * min(1., .95 / max(l, 1e-3)) ; float j = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); vec3 c = vec3(0.); float w = 1.; for (int i = 0; i < 26; i++) { vec3 a = texture(t, vU + st * (float(i) + j)).rgb; vec2 q = (vU + st * (float(i) + j) - s.xy) * vec2(asp, 1.); c += max(a - 1.1, 0.) * w * smoothstep(.75, .0, length(q)); w *= .955; } o = vec4(c / 26. * s.z * smoothstep(1.3, .1, l), 1.); }",{t:p(),s:{value:new q},asp:{value:1}}),f=d(`uniform sampler2D t, b, r; uniform vec2 px; uniform float ex, kb, kr, sat, time, asp, soft; uniform vec3 tint, lift, gain;
vec3 film(vec3 x) { x = max(x, 0.) * mat3(.842, .0784, .0792, .0423, .878, .0792, .0424, .0784, .879) ; x = clamp((log2(max(x, 1e-6)) + 10.) / 14.4, 0., 1.); vec3 x2 = x * x, x4 = x2 * x2; x = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + .4298 * x2 + .1191 * x - .00232; return x; }
void main() { vec3 c = texture(t, vU).rgb; vec3 m = (texture(t, vU + vec2(px.x, 0)).rgb + texture(t, vU - vec2(px.x, 0)).rgb + texture(t, vU + vec2(0, px.y)).rgb + texture(t, vU - vec2(0, px.y)).rgb) * .25; c = max(c + clamp(c - m, -.12, .12) * soft, 0.); vec3 g = texture(b, vU).rgb; c = mix(c, g, 0.) + g * kb + texture(r, vU).rgb * kr; c *= ex * tint; vec2 q = (vU - .5) * vec2(min(asp, 1.6), 1.); c *= 1. - .34 * smoothstep(.25, 1.15, dot(q, q) * 1.6);
  c = film(c); c = c * mat3(1.1969, -.0980, -.0990, -.0529, 1.1519, -.0990, -.0530, -.0980, 1.1511); c = clamp(c, 0., 1.); float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, sat); c = mix(c, c * c * (3. - 2. * c), .75); c = c * gain + lift * (1. - c); float n = fract(sin(dot(gl_FragCoord.xy + time * 61., vec2(12.9898, 78.233))) * 43758.5453); c += (n - .5) * .018; o = vec4(c, 1.); }`,{t:p(),b:p(),r:p(),px:m(),ex:{value:1},kb:{value:.1},kr:{value:.5},sat:{value:1},time:{value:0},asp:{value:1},soft:{value:.35},tint:{value:new q(1,1,1)},lift:{value:new q},gain:{value:new q(1,1,1)}}),U=null,C=[],x=[],D=null,E=0,w=0,A=new ie,y=(g,M)=>{h.material=g,i.setRenderTarget(M),i.render(l,o)};return{get target(){return U},samples:t,size(g,M){if(g===E&&M===w)return;E=g,w=M,[U,D,...C,...x].forEach(R=>R&&R.dispose()),U=u(g,M,t||-1),n&&(U.depthTexture?.dispose(),U.depthTexture=new Mi(Math.max(1,g|0),Math.max(1,M|0),Rn)),C=[],x=[];let I=g/2,P=M/2;for(let R=0;R<6&&Math.min(I,P)>6;R++)C.push(u(I,P)),R&&x.push(null),I/=2,P/=2;x=C.slice(0,-1).map(R=>u(R.width,R.height)),D=u(g/4,M/4)},memory(){let g=r?4:8;return E*w*(g+(t?t*(g+4):4))+E*w*g*.72},draw(g,M,I,P,R=null,O=1){let F=U.texture;C.forEach((B,st)=>{a.uniforms.t.value=F,a.uniforms.px.value.set(1/F.image.width,1/F.image.height),a.uniforms.first.value=st?0:1,y(a,B),F=B.texture});let V=C[C.length-1].texture;for(let B=x.length-1;B>=0;B--)_.uniforms.t.value=V,_.uniforms.b.value=C[B].texture,_.uniforms.px.value.set(1/V.image.width,1/V.image.height),_.uniforms.k.value=.95,y(_,x[B]),V=x[B].texture;A.set(M.x,M.y,M.z,0).applyMatrix4(I.matrixWorldInverse);let z=-A.z;A.applyMatrix4(I.projectionMatrix),v.uniforms.s.value.set(A.x/A.w*.5+.5,A.y/A.w*.5+.5,Math.max(0,Math.min(1,z*3))),z<=.02&&v.uniforms.s.value.set(.5,.5,0),v.uniforms.t.value=C[0].texture,v.uniforms.asp.value=E/w,y(v,D);let Q=f.uniforms;Q.t.value=U.texture,Q.b.value=x.length?x[0].texture:C[0].texture,Q.r.value=D.texture,Q.px.value.set(1/E,1/w),Q.ex.value=g.exposure*O,Q.kb.value=g.bloom,Q.kr.value=g.rays,Q.sat.value=g.sat,Q.time.value=P%10,Q.asp.value=E/w,Q.tint.value.set(...g.tint),Q.lift.value.set(...g.lift||[0,0,0]),Q.gain.value.set(...g.gain||[1,1,1]),y(f,R),i.setRenderTarget(null)}}}function fh({solids:i,H:t,w:e,h:n,x0:s,z0:r,road:c=-6,river:o=-4.6}){let h=new Map,u=i.map(x=>{let D=x.r.length/2,E=1e9,w=-1e9,A=1e9,y=-1e9;for(let g=0;g<D;g++)E=Math.min(E,x.r[g*2]),w=Math.max(w,x.r[g*2]),A=Math.min(A,x.r[g*2+1]),y=Math.max(y,x.r[g*2+1]);return{r:x.r,h:x.h,y0:x.y0,y1:x.y1,pl:x.pl,x0:E,x1:w,z0:A,z1:y}});for(let x of u)for(let D=Math.floor((x.x0-1)/8);D<=Math.floor((x.x1+1)/8);D++)for(let E=Math.floor((x.z0-1)/8);E<=Math.floor((x.z1+1)/8);E++){let w=D*65536+E,A=h.get(w);A||h.set(w,A=[]),A.push(x)}let d=[],p=(x,D)=>h.get(Math.floor(x/8)*65536+Math.floor(D/8))||d,m=(x,D,E)=>{let w=!1;for(let A=0,y=x.length/2,g=y-1;A<y;g=A++){let M=x[A*2],I=x[A*2+1],P=x[g*2],R=x[g*2+1];I>E!=R>E&&D<(P-M)*(E-I)/(R-I)+M&&(w=!w)}return w},a=(x,D,E)=>D>=x.x0&&D<=x.x1&&E>=x.z0&&E<=x.z1&&m(x.r,D,E)&&!(x.h&&m(x.h,D,E)),_=(x,D,E)=>x.pl?Math.min(x.y1,x.pl[0]*D+x.pl[1]*E+x.pl[2]):x.y1,v=[0,0,0],f=(x,D,E,w)=>{let A=w;for(let y=0,g=x.length/2;y<g;y++){let M=(y+1)%g,I=x[y*2],P=x[y*2+1],R=x[M*2]-I,O=x[M*2+1]-P,F=Math.min(1,Math.max(0,((D-I)*R+(E-P)*O)/(R*R+O*O||1))),V=I+R*F,z=P+O*F,Q=Math.hypot(D-V,E-z);Q<A&&(A=Q,v[1]=V,v[2]=z)}return v[0]=A,A},U=(x,D)=>{let E=x-s,w=D-r;if(E<0||w<0||E>=e-1||w>=n-1)return x>0&&x<48?c:x<-140?o:0;let A=Math.floor(E),y=Math.floor(w),g=E-A,M=w-y,I=y*e+A;return(t[I]*(1-g)+t[I+1]*g)*(1-M)+(t[I+e]*(1-g)+t[I+e+1]*g)*M},C=(x,D)=>x>-1&&x<49?c:U(x,D);return{base:C,wet:(x,D)=>C(x,D)<=o+.6&&x<-100,inside:a,near:p,solids:u,floor(x,D,E){let w=C(x,D);w>E&&(w=Math.min(w,E));for(let A of p(x,D)){if(A.y0>E)continue;let y=_(A,x,D);y>w&&y<=E&&a(A,x,D)&&(w=y)}return w},roof(x,D,E){let w=1/0;for(let A of p(x,D))A.y0>E&&A.y0<w&&a(A,x,D)&&(w=A.y0);return w},push(x,D,E,w){let A=0,y=0,g=!1;for(let I=0;I<5;I++){let P=!1;for(let R of p(x,D)){if(x<R.x0-w.r||x>R.x1+w.r||D<R.z0-w.r||D>R.z1+w.r||E+w.tall<R.y0||E>_(R,x,D)-w.step)continue;let O=a(R,x,D),F=f(R.r,x,D,1e9);if(R.h&&(F=f(R.h,x,D,F)),!O&&F>=w.r)continue;let V=v[1],z=v[2],Q=O?V-x:x-V,B=O?z-D:D-z,st=Math.hypot(Q,B);st<1e-6?(Q=1,B=0):(Q/=st,B/=st),x=V+Q*(w.r+.001),D=z+B*(w.r+.001),A+=Q,y+=B,g=P=!0}if(!P)break;if(I===4){let R=Math.hypot(A,y)||1;return{x,z:D,nx:A/R,nz:y/R,stuck:!0}}}if(!g)return null;let M=Math.hypot(A,y)||1;return{x,z:D,nx:A/M,nz:y/M,stuck:!1}}}}var yc=(i,t)=>t<-5||i>48&&t<1.2,ia={x0:-172,x1:126,z0:-410,z1:121},_c=.9;function dh(i,t,e=.55){return{height:(n,s)=>i.floor(n,s,t()+e),wet:(n,s)=>i.wet(n,s)&&t()<-3,roof:()=>-1/0,push(n,s,r,c){let o=Math.min(ia.x1,Math.max(ia.x0,n)),l=Math.min(ia.z1,Math.max(ia.z0,s)),h=i.push(o,l,r,c.tall>1?{...c,tall:_c}:c);return h||(o!==n||l!==s?{x:o,z:l,nx:Math.sign(o-n),nz:Math.sign(l-s),stuck:!1}:null)}}}var Qs=.138,sn=4,Ls={};for(let[i,t]of[["L",1],["R",-1]])for(let e=0;e<sn;e++)Ls[`tail${i}${e}`]=[t*(.034+.0025*e),1-Qs*e,-.137];var bc=Object.keys(Ls),Mc={drag:7,g:9.81,side:.35};function ph(i,t,e){let n=()=>new q,s=new q(0,.98,0),r=new q(0,-1,0),c=n(),o=n(),l=n(),h=n(),u=new se,d=new se,p=new se,m=new qt,a=["L","R"].map(f=>({n:f,root:new q(...Ls[`tail${f}0`]).sub(s),p:Array.from({length:sn+1},n),o:Array.from({length:sn+1},n)})),_=!1,v=0;for(let f of bc)i[f]=new Es,i[f].name=f,i.hips.add(i[f]),i[f].position.set(...Ls[f]).sub(s);return{step(f,U,C=null){if(!(U>0))return;v+=U,m.compose(f.position,f.quaternion,c.set(1,1,1)),d.copy(f.quaternion).multiply(t.hips);let x=[];for(let D of["L","R"])for(let[E,w,A]of[["legU_"+D,"legF_"+D,.082],["legF_"+D,"foot_"+D,.068]])x.push([e[E].clone().applyMatrix4(m),e[w].clone().applyMatrix4(m),A]);for(let D of a){if(h.copy(D.root).applyQuaternion(t.hips).add(e.hips).applyMatrix4(m),!_||h.distanceTo(D.p[0])>3)for(let g=0;g<=sn;g++)D.p[g].copy(h).addScaledVector(r,Qs*g),D.o[g].copy(D.p[g]);let E=3,w=U/E,A=o.copy(D.p[0]).clone();for(let g=1;g<=E;g++){D.p[0].lerpVectors(A,h,g/E);let M=Math.exp(-Mc.drag*w);for(let I=1;I<=sn;I++){let P=D.p[I],R=D.o[I];c.copy(P).sub(R).multiplyScalar(M);let O=c.length()/w;R.copy(P),P.add(c),P.y-=Mc.g*w*w;let F=Math.min(O,22)*Mc.side*I*w*w;P.x+=Math.sin(v*31+I*1.1+D.root.x*30)*F*6,P.y+=Math.sin(v*23+I*1.7+D.root.x*50)*F*9}for(let I=0;I<5;I++){for(let P=1;P<=sn;P++){c.copy(D.p[P]).sub(D.p[P-1]);let R=c.length()||1e-6,O=(R-Qs)/R;P===1?D.p[P].addScaledVector(c,-O):(D.p[P].addScaledVector(c,-O*.5),D.p[P-1].addScaledVector(c,O*.5))}for(let P=2;P<=sn;P++)c.copy(D.p[P-1]).multiplyScalar(2).sub(D.p[P-2]).sub(D.p[P]),D.p[P].addScaledVector(c,.055),D.p[P-1].addScaledVector(c,-.0275);for(let P=1;P<=sn;P++){let R=D.p[P];l.set(0,0,-1).applyQuaternion(d),c.copy(R).sub(h);let O=c.dot(l);O<-.01&&R.addScaledVector(l,-.01-O);for(let[F,V,z]of x){c.copy(V).sub(F);let Q=Math.min(1,Math.max(0,o.copy(R).sub(F).dot(c)/c.lengthSq()));c.multiplyScalar(Q).add(F),o.copy(R).sub(c);let B=o.length();B<z&&B>1e-5&&R.addScaledVector(o,(z-B)/B)}C!==null&&R.y<C+.02&&(R.y=C+.02)}}D.p[0].lerpVectors(A,h,g/E)}p.copy(d).invert();let y=d;for(let g=0;g<sn;g++){c.copy(D.p[g+1]).sub(D.p[g]).normalize(),o.copy(r).applyQuaternion(y),u.setFromUnitVectors(o,c).multiply(y);let M=i[`tail${D.n}${g}`];M.quaternion.copy(p).multiply(u),M.position.copy(D.p[g]).sub(l.copy(e.hips).applyMatrix4(m)).applyQuaternion(p),y=D.q||=new se,y.copy(u)}}_=!0},get stream(){let f=a[0];return Math.hypot(f.p[sn].x-f.p[0].x,f.p[sn].z-f.p[0].z)/(Qs*sn)},get rise(){let f=a[0];return(f.p[sn].y-f.p[0].y)/(Qs*sn)},reset(){_=!1}}}var Ve=(i=0,t=0,e=0)=>new q(i,t,e),Xi=(i,t,e)=>Math.min(e,Math.max(t,i)),zt=(i,t,e)=>i+(t-i)*e,Xe=(i,t,e)=>(e=Xi((e-i)/(t-i),0,1),e*e*(3-2*e)),In={hips:[null,[0,.98,0]],spine:["hips",[0,1.09,-.005]],chest:["spine",[0,1.235,-.015]],head:["chest",[0,1.525,-.006]],armU_L:["chest",[.143,1.426,-.018]],armF_L:["armU_L",[.297,1.19,-.033]],hand_L:["armF_L",[.424,.976,-.002]],armU_R:["chest",[-.143,1.426,-.018]],armF_R:["armU_R",[-.297,1.19,-.033]],hand_R:["armF_R",[-.424,.976,-.002]],legU_L:["hips",[.092,.925,0]],legF_L:["legU_L",[.108,.5,.012]],foot_L:["legF_L",[.112,.088,-.02]],legU_R:["hips",[-.092,.925,0]],legF_R:["legU_R",[-.108,.5,.012]],foot_R:["legF_R",[-.112,.088,-.02]]},Ln=Object.keys(In),_n=.088,wc=.15,Sc=["hx","hy","hz","hp","hw","hr","sp","sw","sr","cp","cw","cr","np","nw"];for(let i of["L","R"])for(let t of["fx","fy","fz","fp","fw","ko","ax","ay","az","ex","ey","ez","wp"])Sc.push(t+i);var On=Object.fromEntries(Sc.map((i,t)=>[i,t])),tr=Sc.length,Mn=8,Ec=20;function ra(i){let t=Xe(1.8,4.2,i),e=Xe(4,Mn,i),n=Xe(Mn,Ec,i),s=zt(zt(zt(1.05,.66,t),.5,e),.36,n),r=Math.min(zt(zt(.6,.36,t),.26,e),1.2/(Math.max(i,.1)*s)),c=Math.min(1,Math.max(.55,i/1.1));return{run:t,hi:e,far:n,T:s,st:r,rate:c,a:i*s*r*.5/c}}var qi=[[0,-1,0,0,.95],[.18,-1,-.12,.34,1.55],[.36,-.42,-.1,.52,1.35],[.55,.15,.04,.46,.55],[.74,.62,.14,.34,.12],[.9,1,.06,.13,-.1],[1,1,0,0,0]],J0=(i,t,e,n,s)=>.5*(2*t+(e-i)*s+(2*i-5*t+4*e-n)*s*s+(3*t-i-3*e+n)*s*s*s);function sa(i,t){let e=0;for(;e<qi.length-2&&i>qi[e+1][0];)e++;let n=s=>qi[Xi(s,0,qi.length-1)][t];return J0(n(e-1),n(e),n(e+1),n(e+2),(i-qi[e][0])/(qi[e+1][0]-qi[e][0]))}function aa(){let i=new Me,t={},e={};for(let N of Ln)t[N]=new Es,t[N].name=N,e[N]=Ve(...In[N][1]);for(let N of Ln){let T=In[N][0];T?(t[T].add(t[N]),t[N].position.copy(e[N]).sub(e[T])):(i.add(t[N]),t[N].position.copy(e[N]))}let n={},s={};for(let N of Ln)n[N]=new se,s[N]=e[N].clone();let r=new se,c=new se,o=Ve(),l=Ve(),h=Ve(),u=new qt,d=new qe,p=(N,T)=>e[T].clone().sub(e[N]),m=(N,T,lt)=>{let Z=o.copy(N).normalize(),nt=l.crossVectors(Z,T).normalize(),at=h.crossVectors(nt,Z);return u.makeBasis(nt,Z,at),lt.setFromRotationMatrix(u)},a={},_=Ve(0,0,1),v=Ve(0,0,-1);for(let[N,T,lt]of[["legU_L","legF_L",_],["legF_L","foot_L",_],["legU_R","legF_R",_],["legF_R","foot_R",_],["armU_L","armF_L",v],["armF_L","hand_L",v],["armU_R","armF_R",v],["armF_R","hand_R",v]])a[N]=m(p(N,T),lt,new se).clone().invert();let f=N=>{let T=In[N][0];return s[N].copy(e[N]).sub(e[T]).applyQuaternion(n[T]).add(s[T])},U=(N,T,lt)=>{m(T,lt,n[N]).multiply(a[N])},C=Ve(),x=Ve(),D=Ve(),E=Ve(),w=Ve(),A=Ve();function y(N,T,lt,Z,nt){C.copy(f(N));let at=e[T].distanceTo(e[N]),gt=e[lt].distanceTo(e[T]);x.copy(Z).sub(C);let ot=x.length(),S=(at+gt)*.9975;ot>S&&(x.multiplyScalar(S/ot),ot=S),ot=Math.max(ot,.16),D.copy(x).normalize(),E.copy(nt).addScaledVector(D,-nt.dot(D)),E.lengthSq()<1e-6&&E.set(0,0,1),E.normalize();let b=Xi((at*at+ot*ot-gt*gt)/(2*at*ot),-1,1),G=Math.sqrt(1-b*b);w.copy(D).multiplyScalar(at*b).addScaledVector(E,at*G),U(N,w,E),f(T),A.copy(D).multiplyScalar(ot).sub(w),U(T,A,E),f(lt)}let g={ph:0,step:0,hipY:0,t:0,v:0,mode:"stand",off:new Float32Array(tr),offT:1,offD:.14,lean:[0,0],plant:{L:null,R:null},was:{L:!1,R:!1},jet:[0,0],feet:{L:Ve(),R:Ve()},side:1,look:[0,0],cl:0,tread:!1,first:"L"},M=new Float32Array(tr),I=new Float32Array(tr),P=null,R=N=>{for(let T in N)M[On[T]]=N[T]},O=N=>{N("L",1),N("R",-1)};function F(N){let T=Math.sin(g.t*1.7),lt=Math.sin(g.t*.55);R({hx:-.02+.006*lt,hy:.969+.002*T,hz:.004,hp:-.02,hw:.07,hr:-.045+.008*lt,sp:.01,sw:-.02,sr:.035,cp:.02+.012*T,cw:-.05,cr:.03-.006*lt,np:.01,nw:0}),O((Z,nt)=>{let at=nt>0;R({["fx"+Z]:at?.125:-.098,["fy"+Z]:_n,["fz"+Z]:at?.05:-.025,["fp"+Z]:0,["fw"+Z]:at?.34:-.16,["ko"+Z]:at?.22:.1,["ax"+Z]:nt*(at?.095:.08),["ay"+Z]:-.512+.003*T,["az"+Z]:at?.035:.02,["ex"+Z]:nt*.35,["ey"+Z]:0,["ez"+Z]:-1,["wp"+Z]:.1})})}function V(N,T){let lt=N.v,{run:Z,hi:nt,far:at,T:gt,st:ot,a:S,rate:b}=ra(lt);g.ph=(g.ph+T/gt*b)%1;let G=g.ph,H=Math.PI*2,X=Math.sin(G*H+.35),tt=G*2%1,vt=zt(.905,.795,Z)-.035*nt-.015*at-.13*(N.dip||0),mt=Math.cos((tt-ot)*H)*zt(.016,.03,Z),[_t,Ct]=g.lean,yt=zt(.05,.24,Z)+.24*nt+.26*at+Ct+.16*(N.dip||0);R({hx:Math.cos(G*H-ot*Math.PI)*zt(.028,.012,Z),hy:vt-mt,hz:-.02-.06*Z,hp:yt*.62+.06*Z,hw:-X*zt(.1,.2,Z),hr:Math.cos(G*H-ot*Math.PI)*-.05-_t*.75,sp:yt*.3,sw:X*zt(.08,.15,Z),sr:Math.cos(G*H-ot*Math.PI)*.03-_t*.12,cp:yt*.32+.04*Z,cw:X*zt(.1,.27,Z),cr:-_t*.12,np:.04*Z,nw:0}),O((Et,Ot)=>{let Vt=(G+(Ot>0?0:.5))%1,Ut,Zt,Wt,ae=Ot*zt(.105,.06,Z);if(Vt<ot){let ue=Vt/ot;Zt=zt(S,-S,ue),Wt=ue<.22?-.14*(1-Z)*(1-ue/.22):Xe(.5,1,ue)*zt(.55,.95,Z),Ut=0,g.was[Et]||(g.step=Ot,g.was[Et]=!0)}else{let ue=(Vt-ot)/(1-ot);g.was[Et]=!1,Zt=sa(ue,1)*S+sa(ue,2)*zt(.35,1,Z),Ut=Math.max(0,sa(ue,3))*zt(.3,1,Z)*zt(1,1.08,nt),Wt=sa(ue,4)*zt(.55,1,Z),ue>.985&&(Wt=zt(Wt,-.14*(1-Z),(ue-.985)/.015))}let $=Math.cos(Math.max(0,Wt)),At=Math.sin(Math.max(0,Wt)),xt=_n*$+wc*At,wt=wc-wc*$+_n*At,Lt=N.ground?N.ground(ae,Zt):0;R({["fx"+Et]:ae+.02*Ot*(1-Z),["fy"+Et]:Ut+xt+Lt*(Ut>.1?.5:1),["fz"+Et]:Zt+wt-.02-.15*nt-.03*Z,["fp"+Et]:Wt,["fw"+Et]:Ot*zt(.1,.03,Z),["ko"+Et]:zt(.1,.05,Z)});let Pt=-Math.sin(Vt*H+.55)*(1+.18*at),Xt=Math.max(0,Pt),ne=Math.max(0,-Pt);R({["ax"+Et]:Ot*zt(.1,.075-.13*Xt+.05*ne,Z),["ay"+Et]:zt(-.485+.05*Xt,-.3+.2*Xt+.03*ne,Z),["az"+Et]:zt(.07+.2*Pt,.1+.25*Xt-.36*ne,Z),["ex"+Et]:Ot*zt(.4,.2,Z),["ey"+Et]:zt(0,-.3,Z)+.22*ne*Z,["ez"+Et]:-1,["wp"+Et]:.1})})}function z(N){let T=g.side;R({hx:0,hy:.515,hz:-.1,hp:.86,hw:.1*T,hr:-g.lean[0]*1.1,sp:.2,sw:0,sr:0,cp:.1,cw:-.12*T,cr:0,np:-.02,nw:0}),O((lt,Z)=>{let nt=Z===T;R({["fx"+lt]:Z*.115,["fy"+lt]:nt?_n:_n+.115,["fz"+lt]:nt?.16:-.46,["fp"+lt]:nt?.05:.95,["fw"+lt]:Z*.08,["ko"+lt]:.16,["ax"+lt]:Z*.1,["ay"+lt]:nt?-.3:-.36,["az"+lt]:nt?-.26:.3,["ex"+lt]:Z*.5,["ey"+lt]:nt?.6:-.2,["ez"+lt]:-.8,["wp"+lt]:.1})})}function Q(N){let T=N.x,lt=Xe(0,.12,T),Z=Xe(.7,1,T),nt=Xe(.04,.3,T)*(1-Z),at=g.side,gt=zt(zt(.95,1.17,lt),.62,Z),ot=zt(zt(.66,.77,lt),.8,Z),S=-.12,b=.85,G=Math.sin(gt-.02)*b,H=Math.cos(gt-.02)*b;R({hx:0,hy:ot,hz:S,hp:gt,hw:.1*at*(1-nt),hr:-g.lean[0]*.9,sp:0,sw:-.05*at,sr:0,cp:-.16*(1-Z)+.1*Z,cw:-.05*at,cr:0,np:-.06,nw:0}),O((X,tt)=>{let vt=tt===at,mt=Math.sin(g.t*47+tt)*.005;R({["fx"+X]:tt*zt(.085,.06,nt),["fy"+X]:vt?zt(zt(.36,.44,nt),.16,Z):ot-.05-H+.1*Z,["fz"+X]:vt?zt(zt(.24,-.34,nt),.42,Z):S-G,["fp"+X]:vt?zt(zt(.55,1.35,nt),-.1,Z):gt+.55,["fw"+X]:0,["ko"+X]:vt?.1:.03,["ax"+X]:tt*zt(.115,.2,Z)+mt,["ay"+X]:zt(-.485,-.36,Z),["az"+X]:zt(-.175,vt?-.2:.2,Z)+mt,["ex"+X]:tt*.35,["ey"+X]:.1,["ez"+X]:-1,["wp"+X]:-.12})})}function B(N){let T=N.k,lt=g.side,Z=Xe(.55,.95,T);R({hx:-.05*lt,hy:zt(.875,.545,T),hz:-.17*T,hp:zt(.15,.1,T),hw:-.75*lt*T,hr:.1*lt*T,sp:.22*T,sw:.25*lt*T,sr:0,cp:.3*T,cw:.28*lt*T,cr:-.06*lt*T,np:.02,nw:0}),O((nt,at)=>{R(at===lt?{["fx"+nt]:at*zt(.095,.16,T),["fz"+nt]:.46*T+.13,["fp"+nt]:-.2*T,["fw"+nt]:-.95*lt*T+.25*lt,["ko"+nt]:zt(.08,.3,T),["fy"+nt]:_n+.012,["ax"+nt]:at*zt(.13,.24,T),["ay"+nt]:zt(-.36,-.16,Z),["az"+nt]:zt(.1,.33,Z),["ex"+nt]:at*zt(.4,1,T),["ey"+nt]:-.5,["ez"+nt]:-.3,["wp"+nt]:.2}:{["fx"+nt]:at*zt(.095,.17,T),["fz"+nt]:-.4*T-.07,["fp"+nt]:.42*T,["fy"+nt]:_n+.045*T,["fw"+nt]:-.7*lt*T,["ko"+nt]:zt(.1,.5,T),["ax"+nt]:at*zt(.13,.3,T),["ay"+nt]:-.36,["az"+nt]:-.12,["ex"+nt]:at*.7,["ey"+nt]:.4,["ez"+nt]:-.8,["wp"+nt]:-.2})})}function st(N){let T=N.k,lt=g.side;R({hx:0,hy:zt(.88,.6,T),hz:-.13*T,hp:.14+.66*T,hw:0,hr:0,sp:.04+.14*T,sw:0,sr:0,cp:.06+.12*T,cw:0,cr:0,np:0,nw:0}),O((Z,nt)=>R({["fx"+Z]:nt*.135,["fy"+Z]:_n+.02*T,["fz"+Z]:nt===lt?.09:-.07,["fp"+Z]:.13*T,["fw"+Z]:nt*.12,["ko"+Z]:.22,["ax"+Z]:nt*.15,["ay"+Z]:-.46+.1*T,["az"+Z]:.02-.38*T,["ex"+Z]:nt*.45,["ey"+Z]:.35*T,["ez"+Z]:-1,["wp"+Z]:0}))}function ct(N){let T=N.e||0,lt=Xe(.4,.09,N.tg),Z=g.side,nt=Xi((N.vy||0)/9,-1,1),at=Math.sin(g.t*3.1)*(1-lt)*(1-T),gt=(1-Xe(1,5.5,Math.abs(N.vy||0)))*Xe(.25,.7,N.big||0),ot=Math.max(Xe(1.5,5,N.v),.9*gt),S=G=>zt(zt(zt(G[1],G[3]??G[1],gt),G[0],T),G[2],lt),b=(G,H)=>zt(S(G),S(H),ot);R({hx:0,hy:b([.99,.95,.955],[.985,.95,.93]),hz:0,hp:b([.02,.17,.2,.3],[.13,.2,.15,.36]),hw:-.17*Z*ot*(1-.4*lt),hr:-g.lean[0]*.5,sp:b([0,.09,.12],[.04,.1,.07]),sw:.08*Z*ot,sr:0,cp:b([-.08,.07,.12,.13],[.02,.09,.1,.16]),cw:.26*Z*ot*(1-.35*lt),cr:0,np:b([-.05,.02,.14],[0,.02,.08]),nw:0}),O((G,H)=>{let X=H===Z;R({["fx"+G]:H*b([.105,.115,.135],[.075,.08,.075]),["fw"+G]:H*.06,["ko"+G]:b([.1,.2,.24],[.06,.08,.08]),["fy"+G]:_n+(X?b([0,.24,.05,.4],[.5,.36-.05*nt,.04,.42]):b([0,.17,.035,.32],[.09,.35-.05*nt,.3,.4])),["fz"+G]:X?b([-.04,.1,.13,.17],[.25,.34+.05*at,.35,.16]):b([-.08,-.08,-.05,-.04],[-.5,-.42-.05*nt-.04*at,-.33,-.24]),["fp"+G]:X?b([1,.55,.02],[.35,.15,-.1,.4]):b([1,.7,.12],[1.25,1.4,1.25,1.2]),["ax"+G]:H*(X?b([.13,.21,.24],[.14,.2,.18,.26]):b([.13,.21,.24],[.02,.09,.1,.2])),["ay"+G]:(X?b([-.02,-.31,-.38],[-.3,-.27,-.32,-.36]):b([-.04,-.29,-.36],[-.13,-.19,-.28,-.33]))+.015*at,["az"+G]:(X?b([.38,.17,.06],[-.27,-.2,-.12,-.24]):b([.38,.21,.13],[.29,.29,.24,.02]))+.04*at*(X?1:-1),["ex"+G]:H*b([.6,.7,.8],[.3,.4,.45]),["ey"+G]:X?b([-1,-.3,0],[.15,.05,0]):b([-1,-.3,0],[-.5,-.4,-.2]),["ez"+G]:-.9,["wp"+G]:0})})}function ht(N){let T=Xi(N.v/Mn,0,1),lt=g.side,Z=Math.sin(g.t*2.6);R({hx:0,hy:.95+.012*Z,hz:0,hp:.1+.26*T,hw:.06*lt,hr:-g.lean[0]*.7,sp:.04,sw:0,sr:0,cp:.03,cw:-.06*lt,cr:0,np:0,nw:0}),O((nt,at)=>{let gt=at===lt;R({["fx"+nt]:at*.1,["fy"+nt]:_n+(gt?.14:.2)+.012*Z*at,["fz"+nt]:(gt?.06:-.2)-.16*T,["fp"+nt]:gt?.45:.85,["fw"+nt]:at*.08,["ko"+nt]:.14,["ax"+nt]:at*.25,["ay"+nt]:-.4,["az"+nt]:-.03-.1*T+.015*Z,["ex"+nt]:at*.6,["ey"+nt]:0,["ez"+nt]:-1,["wp"+nt]:-.1})})}function W(N){let T=N.k,lt=g.side,Z=Xe(.45,.8,T);R({hx:0,hy:zt(.86,.43,T),hz:-.13*T,hp:.25+.42*T,hw:.12*lt*Z,hr:.05*lt*Z,sp:.12+.22*T,sw:0,sr:0,cp:.1+.28*T,cw:.22*lt*Z,cr:-.06*lt*Z,np:.1*T,nw:0}),O((nt,at)=>{let gt=at===lt;R({["fx"+nt]:at*zt(.14,.19,T),["fy"+nt]:_n+(gt?0:.085*Z),["fz"+nt]:gt?.18:-.2-.14*Z,["fp"+nt]:gt?0:.75*Z,["fw"+nt]:at*.22,["ko"+nt]:.35});let ot=Z*(gt?0:1);R({["ax"+nt]:at*zt(zt(.2,.3,Z),.03,ot),["ay"+nt]:zt(-.36,-.5,ot),["az"+nt]:zt(gt?.14-.28*Z:.18,.1,ot),["ex"+nt]:at,["ey"+nt]:.2,["ez"+nt]:-.6,["wp"+nt]:ot*.9})})}function rt(){R({hx:0,hy:.98,hz:0,hp:-.22,hw:0,hr:0,sp:.06,sw:0,sr:0,cp:.1,cw:0,cr:0,np:0,nw:0}),O((N,T)=>R({["fx"+N]:T*.13,["fy"+N]:.53,["fz"+N]:.6,["fp"+N]:0,["fw"+N]:T*.1,["ko"+N]:.12,["ax"+N]:T*.165,["ay"+N]:-.3,["az"+N]:.33,["ex"+N]:T*.6,["ey"+N]:-.9,["ez"+N]:-.3,["wp"+N]:.1}))}function Mt(N){let T=g.side;R({hx:0,hy:.92,hz:0,hp:.35,hw:0,hr:.22*T,sp:.15,sw:0,sr:.05*T,cp:.12,cw:0,cr:0,np:.2,nw:0}),O((lt,Z)=>{let nt=Z===T;R({["fx"+lt]:Z*.1,["fy"+lt]:_n+(nt?.46:.34),["fz"+lt]:nt?.16:-.1,["fp"+lt]:nt?.3:.7,["fw"+lt]:0,["ko"+lt]:.2,["ax"+lt]:Z*.22,["ay"+lt]:nt?-.2:-.46,["az"+lt]:nt?.18:.02,["ex"+lt]:Z,["ey"+lt]:0,["ez"+lt]:-.7,["wp"+lt]:0})})}let K={stand:F,gait:V,coil:z,dash:Q,skid:B,crouch:st,air:ct,glide:ht,land:W,sit:rt,vault:Mt},k=Ve(),Y=Ve(),j=Ve(),pt=new qe;function ut(N,T){g.t+=T,g.step=0,g.v=N.v||0;let lt=S=>1-Math.exp(-T*S),Z=N.lean||[0,0];g.lean[0]+=(Z[0]-g.lean[0])*lt(11),g.lean[1]+=(Z[1]-g.lean[1])*lt(11);let nt=N.look||[0,0];g.look[0]+=(nt[0]-g.look[0])*lt(9),g.look[1]+=(nt[1]-g.look[1])*lt(9),N.mode!=="gait"&&(g.was.L=g.was.R=!0);let at=N.mode!==g.mode;if(at&&(N.mode==="gait"&&g.mode!=="gait"&&(g.ph=g.mode==="air"?g.side>0?0:.5:g.side>0?.92:.42),g.tread=N.mode==="stand"&&g.mode!=="air"&&g.mode!=="vault",g.mode=N.mode),K[N.mode](N,T),at&&P){for(let b=0;b<tr;b++)g.off[b]=I[b]-M[b];g.offT=0,g.offD=N.blend||.13;let S=b=>Math.hypot(g.off[On["fx"+b]],g.off[On["fz"+b]]);g.first=S("L")>S("R")?"L":"R"}P=I,g.offT+=T;let gt=1-Xe(0,1,g.offT/g.offD);for(let S=0;S<tr;S++)I[S]=M[S]+g.off[S]*gt;let ot=S=>I[On[S]];if(g.tread&&g.offT<g.offD)for(let S of["L","R"]){let b=g.offT/g.offD,G=S===g.first?1-Xe(0,.58,b):1-Xe(.42,1,b);for(let H of["fx","fy","fz","fp","fw"])I[On[H+S]]=M[On[H+S]]+g.off[On[H+S]]*G;I[On["fy"+S]]+=Math.min(.08,.35*Math.hypot(g.off[On["fx"+S]],g.off[On["fz"+S]]))*4*G*(1-G)}g.hipY=ot("hy")-.98,s.hips.set(ot("hx"),ot("hy"),ot("hz")),n.hips.setFromEuler(d.set(ot("hp"),ot("hw"),ot("hr"),"YXZ")),f("spine"),n.spine.copy(n.hips).multiply(c.setFromEuler(d.set(ot("sp"),ot("sw"),ot("sr"),"YXZ"))),f("chest"),n.chest.copy(n.spine).multiply(c.setFromEuler(d.set(ot("cp"),ot("cw"),ot("cr"),"YXZ"))),f("head"),pt.setFromQuaternion(n.chest,"YXZ"),n.head.setFromEuler(d.set(Xi(ot("np")-g.look[1]*.6,pt.x-1.15,pt.x+.6),Xi(ot("nw")+g.look[0],pt.y-1.1,pt.y+1.1),pt.z*.25,"YXZ"));for(let[S,b]of[["L",1],["R",-1]]){let G=j.set(ot("fx"+S),ot("fy"+S),ot("fz"+S));Y.set(b*ot("ko"+S),.1,1).applyAxisAngle(o.set(0,1,0),ot("hw")*.6+ot("fw"+S)*.45),ot("hp")>.5&&(Y.y+=(ot("hp")-.5)*.4),y("legU_"+S,"legF_"+S,"foot_"+S,G,Y),n["foot_"+S].setFromEuler(d.set(ot("fp"+S),ot("fw"+S),0,"YXZ")),g.feet[S].copy(s["foot_"+S]),f("armU_"+S),k.set(ot("ax"+S),ot("ay"+S),ot("az"+S)).applyQuaternion(n.chest).add(s["armU_"+S]),Y.set(ot("ex"+S),ot("ey"+S),ot("ez"+S)).applyQuaternion(n.chest),y("armU_"+S,"armF_"+S,"hand_"+S,k,Y),n["hand_"+S].copy(n["armF_"+S]).multiply(c.setFromEuler(d.set(ot("wp"+S),0,0)))}for(let S of Ln){let b=In[S][0];b?t[S].quaternion.copy(r.copy(n[b]).invert().multiply(n[S])):(t[S].quaternion.copy(n[S]),t[S].position.copy(s[S]))}}return{root:i,B:t,P0:{...Object.fromEntries(Ln.map(N=>[N,In[N][1]])),...Ls},pose:ut,s:g,L:s,W:n,tail:ph(t,n,s),TAILS:bc}}var mh=`uniform mat4 projectionMatrix, viewMatrix;
`,Tc=Ln.length,wi=Math.PI*2,ni=32,ei=(i,t,e)=>new q(i,t,e),ti=Object.fromEntries(Ln.map(i=>[i,ei(...In[i][1])])),j0=i=>Ln.filter(t=>{let e=t;for(;e;){if(e===i)return!0;e=In[e][0]}return!1});function Q0(){let i=aa(),{W:t,L:e}=i,n=new se,s=ei(),r=ei(),c=ei(),o=ei(),l=new qe,h=(M,I,P=0,R=0)=>{n.setFromEuler(l.set(I,P,R,"YXZ"));let O=e[M].clone();for(let F of j0(M))t[F].premultiply(n),e[F].sub(O).applyQuaternion(n).add(O)},u=(M,I,P)=>{for(let R of Ln)e[R].add(s.set(M,I,P))},d=(M,I,P,R)=>{let O="armU_"+M,F="armF_"+M,V="hand_"+M,z=e[O],Q=ti[F].distanceTo(ti[O]),B=ti[V].distanceTo(ti[F]),st=ei(...I);R?st.sub(z):st.applyQuaternion(t.chest);let ct=st.length(),ht=(Q+B)*.995;ct>ht&&(st.multiplyScalar(ht/ct),ct=ht);let W=st.clone().normalize(),rt=ei(...P).applyQuaternion(t.chest);rt.addScaledVector(W,-rt.dot(W)).normalize();let Mt=Math.max(-1,Math.min(1,(Q*Q+ct*ct-B*B)/(2*Q*ct)));r.copy(W).multiplyScalar(Q*Mt).addScaledVector(rt,Q*Math.sqrt(1-Mt*Mt));let K=r.clone(),k=(Y,j,pt)=>{let ut=j.clone().applyQuaternion(t.chest).normalize();t[Y].setFromUnitVectors(ut,c.copy(pt).normalize()).multiply(t.chest)};k(O,ti[F].clone().sub(ti[O]),K),e[F].copy(z).add(K),k(F,ti[V].clone().sub(ti[F]),o.copy(st).sub(K)),e[V].copy(z).add(st),t[V].copy(t[F])},p=M=>i.pose(M,0),m=()=>{i.s.mode="stand",i.s.offT=9},a=(M,I=()=>{})=>({v:M,run(P){i.s.mode="gait",i.s.offT=9,i.s.ph=P,p({mode:"gait",v:M}),I(P)}}),_=(M=()=>{})=>({run(I){m(),i.s.t=I*wi/.55,p({mode:"stand"}),M(I)}}),v=(M=()=>{})=>({run(I){i.s.mode="sit",i.s.offT=9,p({mode:"sit"}),u(0,-.43,.02),h("spine",.2+.01*Math.sin(I*wi)),M(I)}}),f=(M,I=1,P=0)=>Math.sin(M*wi*I+P),U=M=>d(M,[M==="L"?.075:-.075,-.475,.055],[M==="L"?.9:-.9,0,-.6]),C=(M,I)=>d(M,[M==="L"?.1:-.1,-.5,.06+.035*f(I,1,M==="L"?Math.PI:0)],[M==="L"?.4:-.4,0,-1]),x={walkA:a(1.32),walkB:a(1.18,M=>{C("L",M)}),walkC:a(1.45,()=>{h("spine",.03)}),walkD:a(1.05,M=>{U("L"),U("R"),h("head",.1,.05*f(M,1))}),walkE:a(1.12,()=>{d("R",[.03,-.2,.31],[-.7,-.6,-.2]),h("head",.38)}),walkF:a(1.22,()=>{d("L",[-.02,-.27,.27],[.8,-.5,-.3]),h("head",0,.3)}),idle:_(M=>{h("head",.03,.35*f(M))}),fold:_(M=>{d("R",[.17,-.235,.215+.004*f(M,3)],[-.8,-.8,.1]),d("L",[-.13,-.205,.245],[.8,-.8,.1]),h("head",.05,.2*f(M,1,1))}),talk:_(M=>{d("R",[.02+.05*f(M,3),-.24+.05*f(M,4,1),.3],[-.8,-.6,-.2]),d("L",[.02-.04*f(M,3,1),-.3+.04*f(M,2),.25],[.8,-.6,-.2]),h("head",.04+.05*f(M,5),.1*f(M,2))}),hear:_(M=>{U("R"),h("head",.04+.05*Math.max(0,f(M,4)),-.12+.05*f(M))}),phone:_(()=>{d("R",[.04,-.19,.29],[-.7,-.7,-.2]),U("L"),h("head",.42)}),lean:_(M=>{u(0,-.03,-.2),h("spine",.52),h("head",-.36,.25*f(M)),d("L",[.1,1.13,.4],[1,.1,-.5],!0),d("R",[-.1,1.13,.4],[-1,.1,-.5],!0)}),sitA:v(M=>{h("head",.02,.25*f(M))}),sitB:v(M=>{h("spine",.1),d("R",[.03+.03*f(M,3),-.26+.04*f(M,2),.32],[-.8,-.7,-.1]),h("head",.04+.05*f(M,4))}),sitC:v(()=>{h("spine",.05),d("L",[-.06,-.24,.3],[.8,-.7,-.1]),d("R",[.06,-.24,.3],[-.8,-.7,-.1]),h("head",.4)})},D=Object.keys(x),E=new Float32Array(Tc*3*4*ni*D.length),w=new qt,A=ei(),y={};D.forEach((M,I)=>{y[M]={base:I*ni,cyc:x[M].v?x[M].v*ra(x[M].v).T/ra(x[M].v).rate:0,v:x[M].v||0};for(let P=0;P<ni;P++)x[M].run(P/ni),Ln.forEach((R,O)=>{w.makeRotationFromQuaternion(t[R]),A.copy(ti[R]).applyQuaternion(t[R]);let F=w.elements,V=((I*ni+P)*Tc*3+O*3)*4;for(let z=0;z<3;z++)E[V+z*4]=F[z],E[V+z*4+1]=F[4+z],E[V+z*4+2]=F[8+z];E[V+3]=e[R].x-A.x,E[V+7]=e[R].y-A.y,E[V+11]=e[R].z-A.z})});let g=new Oi(E,Tc*3,ni*D.length,Fe,An);return g.minFilter=g.magFilter=Ke,g.needsUpdate=!0,{tex:g,at:y,names:D}}var tg=(i,t)=>`#define VERT
${i?"precision highp float; precision highp int;":t}
precision highp sampler2D; in vec3 aP; in vec4 aN; in vec4 aJ, aW; in vec4 iP, iF, iA, iB; uniform sampler2D uPose; out vec3 vP; ${i?"":"out vec3 vN, vAir, vR; flat out int vK; flat out vec4 vA, vB;"}
mat3x4 bone(int r, int j) { return mat3x4(texelFetch(uPose, ivec2(j * 3, r), 0), texelFetch(uPose, ivec2(j * 3 + 1, r), 0), texelFetch(uPose, ivec2(j * 3 + 2, r), 0)); }
void main() { ivec4 j = ivec4(aJ + .5); int a = int(iF.x + .5), b = int(iF.y + .5); mat3x4 m = mat3x4(0.);
#ifdef NEAR
  for (int i = 0; i < 4; i++) { if (aW[i] < .004) continue; mat3x4 x = bone(a, j[i]), y = bone(b, j[i]); m += aW[i] * (x * (1. - iF.z) + y * iF.z); }
#else
  int r = iF.z > .5 ? b : a; m = bone(r, j[0]) * aW[0] + bone(r, j[1]) * (1. - aW[0]);
#endif
  float c = cos(iP.w), s = sin(iP.w); vec3 p = vec4(aP, 1.) * m, n = vec4(aN.xyz, 0.) * m; p *= iF.w * vec3(abs(iB.w), 1., abs(iB.w)); vP = iP.xyz + vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c);
  ${i?"":"vN = vec3(n.x * c + n.z * s, n.y, -n.x * s + n.z * c); vK = int(aN.w * 127. + .5); vR = aP; vA = iA; vB = iB; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,eg=i=>`${i}${ye}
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
  col += uSunC * ggx(n, v, uSun, max(rough, .3), .04) * sat(nl) * sh * (vK == 1 || vK == 2 ? .3 : 1.) + rim * amb * .12; outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,ng="precision mediump float; in vec3 vP; out vec4 o; void main() { o = vec4(1.); }",ig=mh+"precision highp float; in vec3 aP; in vec4 iP, iF; out vec2 vU; void main() { vU = aP.xz; float c = cos(iP.w), s = sin(iP.w); vec3 p = aP * vec3(.40, 1., .46) * iF.w; gl_Position = projectionMatrix * viewMatrix * vec4(iP.xyz + vec3(p.x * c + p.z * s, .035, -p.x * s + p.z * c), 1.); }",sg="precision mediump float; in vec2 vU; layout(location = 0) out vec4 o; void main() { float k = max(0., 1. - length(vU)); o = vec4(vec3(1. - .55 * k * k), 1.); }",rg=[[.52,.49,.43],[.6,.58,.54],[.36,.33,.27],[.16,.19,.15],[.085,.095,.11],[.045,.045,.05],[.24,.27,.31],[.4,.26,.15],[.3,.095,.05],[.46,.4,.3],[.13,.165,.21],[.55,.47,.36]],ag=[[.045,.05,.065],[.1,.1,.1],[.28,.25,.2],[.16,.15,.13],[.07,.085,.12],[.42,.39,.33]];function gh({data:i,buf:t,uniforms:e,ground:n,rnd:s,crowd:r=1,common:c=re}){let o=Q0(),l=i.people,h=i.peoplebin,u=new Me,d={...e,uPose:{value:o.tex}},p=l.meshes.length,m=640,a=(k,Y)=>new Ce({glslVersion:Re,vertexShader:mh+tg(Y,c),fragmentShader:Y?ng:eg(c),uniforms:d,side:me,defines:{TAPS:5,...k?{NEAR:1}:{}}}),_=[a(!0),a(!1)],v=[a(!0,!0),a(!1,!0)],f=[],U=k=>{let Y={};for(let j of["iP","iF","iA","iB"])Y[j]=new Ie(new Float32Array(m*4),4),Y[j].setUsage(dn),k.setAttribute(j,Y[j]);return k.instanceCount=0,Y};l.meshes.forEach((k,Y)=>k.forEach((j,pt)=>{let ut=new Le,N=(Z,nt,at,gt,ot)=>new Jt(new Z(t,h+nt,at),gt,ot);ut.setAttribute("aP",N(Float32Array,j.p,j.v*3,3)),ut.setAttribute("aN",N(Int8Array,j.n,j.v*4,4,!0)),ut.setAttribute("aJ",N(Uint8Array,j.j,j.v*4,4)),ut.setAttribute("aW",N(Uint8Array,j.w,j.v*4,4,!0)),ut.setIndex(N(Uint16Array,j.f,j.i,1));let T=pt?1:0,lt=new Yt(ut,_[T]);lt.frustumCulled=!1,lt.userData={mat:_[T],dep:v[T]},u.add(lt),(f[Y]||=[])[pt]={o:lt,g:ut,a:U(ut),n:0,tris:j.i/3}}));let C=new Le,x=[0,0,0],D=[];for(let k=0;k<14;k++)x.push(Math.cos(k/14*wi),0,Math.sin(k/14*wi)),D.push(0,1+(k+1)%14,1+k);C.setAttribute("aP",new Kt(x,3)),C.setIndex(D);let E=U(C),w=new Yt(C,new Ce({glslVersion:Re,vertexShader:ig,fragmentShader:sg,transparent:!0,depthWrite:!1,blending:Cs,blendEquation:$n,blendSrc:rc,blendDst:sc,side:me}));w.frustumCulled=!1,w.renderOrder=2,w.userData={blob:!0},u.add(w);let A=[],y=k=>k[Math.floor(s()*k.length)],g=k=>{let Y=k.kind??Math.floor(s()*p),j=Y===0||Y===1||Y===4,pt=y(rg),ut=y(ag),N=.85+s()*.3,T={kind:Y,k:(j?.885:.95)+s()*.075,wide:.95+s()*.12,a:[pt[0]*N,pt[1]*N,pt[2]*N,s()<.72?s()*.45:s()],b:[ut[0],ut[1],ut[2]],ph:s(),pace:.9+s()*.2,x:0,y:0,z:0,yaw:0,...k};return A.push(T),T},M=(k,Y,j)=>{let pt=[],ut=gt=>{for(let ot=0;ot<gt.length;ot++){let S=gt[Math.max(0,ot-1)],b=gt[Math.min(gt.length-1,ot+1)],G=Math.hypot(b[0]-S[0],b[2]-S[2])||1,H=-(b[2]-S[2])/G,X=(b[0]-S[0])/G;pt.push([gt[ot][0]+H*Y,gt[ot][1],gt[ot][2]+X*Y])}},N=(gt,ot)=>{let S=Math.hypot(gt[0]-ot[0],gt[2]-ot[2])||1,b=(gt[0]-ot[0])/S,G=(gt[2]-ot[2])/S;for(let H=0;H<7;H++){let X=H/6*Math.PI,tt=Math.cos(X),vt=Math.sin(X);pt.push([gt[0]-G*Y*tt+b*Y*vt,gt[1],gt[2]+b*Y*tt+G*Y*vt])}};if(j)ut(k.concat([k[0]]));else{ut(k),N(k[k.length-1],k[k.length-2]);let gt=k.slice().reverse();ut(gt),N(gt[gt.length-1],gt[gt.length-2]),pt.push(pt[0])}let T=[0];for(let gt=1;gt<pt.length;gt++)T.push(T[gt-1]+Math.hypot(pt[gt][0]-pt[gt-1][0],pt[gt][2]-pt[gt-1][2]));let lt=T[T.length-1],Z=Math.max(8,Math.round(lt/.5)),nt=new Float32Array(Z*3),at=0;for(let gt=0;gt<Z;gt++){let ot=gt/Z*lt;for(;at<T.length-2&&T[at+1]<ot;)at++;let S=(ot-T[at])/(T[at+1]-T[at]||1);for(let b=0;b<3;b++)nt[gt*3+b]=pt[at][b]+(pt[at+1][b]-pt[at][b])*S}return{o:nt,n:Z,L:lt}},I=(k,Y,j)=>{let pt=(Y%k.L+k.L)%k.L/k.L*k.n,ut=Math.floor(pt)%k.n,N=(ut+1)%k.n,T=pt-Math.floor(pt);return k.o[ut*3+j]+(k.o[N*3+j]-k.o[ut*3+j])*T},P=["walkA","walkB","walkC","walkD","walkE","walkF","walkA","walkB"],R=(k,Y,j,pt,ut)=>{let N=M(k,Y,ut),T=Math.floor(N.L/pt*r);for(let lt=0;lt<T;lt++){let Z=y(P),nt=(lt+.15+s()*.7)/T*N.L;s()<.05&&(Z="walkE"),g({way:N,s:nt,v:j,move:Z})}};i.walks.forEach((k,Y)=>{let j=Y<2||k.air&&i.walks.findIndex(pt=>pt.air)===Y;R(k.p,k.w*.16,1.12,j?13:21),R(k.p,k.w*.29,1.34,j?17:26)});let O={r:.32,tall:1.7,step:.3},F=(k,Y,j)=>!n.push(k,Y,j+.02,O)&&Math.abs(n.floor(k,Y,j+.4)-j)<.12,V=[],z=(k,Y,j)=>V.every(pt=>Math.hypot(pt[0]-k,pt[1]-Y)>1.3||Math.abs(pt[2]-j)>2)&&F(k,Y,j),Q=(k,Y,j,pt,ut,N={})=>{V.push([k,Y,j]),g({x:k,y:j,z:Y,yaw:pt,move:ut,...N})};i.seats.forEach(([k,Y,j,pt],ut)=>{V.push([k,j,Y-.46]),s()<.62&&g({x:k,y:Y-.46,z:j,yaw:pt,move:["sitA","sitB","sitC"][ut%3],kind:y([0,1,2,4,5])})});for(let[k,Y]of i.roofs){let j=0,pt=0,ut=0;k.forEach((nt,at)=>{let gt=k[(at+1)%k.length],ot=nt[0]*gt[1]-gt[0]*nt[1];ut+=ot,j+=nt[0]+gt[0],pt+=nt[1]+gt[1]}),j/=k.length*2,pt/=k.length*2;let N=Math.abs(ut)/2;if(N<60||Y>40||Math.abs(pt)>170||j>95)continue;let T=j>60,lt=Y>17&&Y<19&&pt>0&&!T?16:0,Z=Math.round((N/(T?150:46)+lt)*r);for(let nt=0;nt<Z;nt++)for(let at=0;at<7;at++){let gt=Math.floor(s()*k.length),ot=k[gt],S=k[(gt+k.length-1)%k.length],b=k[(gt+1)%k.length],G=Math.hypot(b[0]-S[0],b[1]-S[1])||1,H=(b[1]-S[1])/G,X=-(b[0]-S[0])/G;if(ut<0&&(H=-H,X=-X),nt<lt&&(ot[0]<-14||ot[1]<12||ot[1]>62))continue;let tt=.45+s()*s()*(nt<lt?1.6:5),vt=ot[0]-H*tt,mt=ot[1]-X*tt;if(!z(vt,mt,Y))continue;let _t=Math.atan2(H,X);if(s()<.42){let Ct=s()*wi,yt=vt+Math.sin(Ct)*.95,Et=mt+Math.cos(Ct)*.95;if(!z(yt,Et,Y))continue;if(Q(vt,mt,Y,Ct,"talk"),Q(yt,Et,Y,Ct+Math.PI+.2,y(["hear","fold"])),s()<.35){let Ot=vt+Math.sin(Ct+1.05)*1,Vt=mt+Math.cos(Ct+1.05)*1;z(Ot,Vt,Y)&&Q(Ot,Vt,Y,Ct+1.05+Math.PI,"hear")}}else Q(vt,mt,Y,_t+(s()-.5)*.9,tt<1.2?y(["idle","fold","phone"]):y(["idle","phone","fold"]));break}}if(i.fore){let k=i.fore,Y=(j,pt)=>{let ut=!1;for(let N=0,T=k.length-1;N<k.length;T=N++)k[N][1]>pt!=k[T][1]>pt&&j<(k[T][0]-k[N][0])*(pt-k[N][1])/(k[T][1]-k[N][1])+k[N][0]&&(ut=!ut);return ut};for(let[j,pt]of[[[[-57,.1,-112],[-62,.1,-140],[-70,.1,-175],[-73,.1,-205],[-73,.1,-248]],5],[[[-97,.1,-108],[-92,.1,-132],[-84,.1,-165],[-79,.1,-200],[-78,.1,-246]],5],[[[-20,.1,-160],[-44,.1,-178],[-62,.1,-198],[-68,.1,-240]],6],[[[-124,.1,-176],[-104,.1,-184],[-88,.1,-204],[-83,.1,-240]],6],[[[-122,.1,-198],[-90,.1,-172],[-56,.1,-168],[-20,.1,-190]],9]]){let ut=new As(j.map(T=>ei(...T))),N=ut.getSpacedPoints(Math.round(ut.getLength()/3)).map(T=>[T.x,T.y,T.z]);R(N,.8,1.14,pt),R(N,2.2,1.3,pt*1.2),R(N,3.7,1.02,pt*1.5)}for(let j=0;j<230*r;j++){let pt=-128+s()*114,ut=-204+s()*70,N=.06;if(!Y(pt,ut)||!z(pt,ut,N))continue;let T=s()*wi,lt=s()<.3?1:2+Math.floor(s()*3);for(let Z=0;Z<lt;Z++){let nt=T+Z*wi/Math.max(2,lt)*(lt>2,1),at=pt+Math.sin(nt)*.62,gt=ut+Math.cos(nt)*.62;lt===1?Q(pt,ut,N,Math.PI+(s()-.5)*1.2,y(["idle","phone","fold"])):F(at,gt,N)&&(V.push([at,gt,N]),g({x:at,y:N,z:gt,yaw:nt+Math.PI+(s()-.5)*.3,move:Z===0?"talk":y(["hear","fold","idle","hear"])}))}}}{let k=i.walks.find(Y=>Y.air);if(k)for(let Y=4;Y<k.p.length-4;Y+=3+Math.floor(s()*4)){let j=k.p[Y],pt=k.p[Y+1],ut=Math.hypot(pt[0]-j[0],pt[2]-j[2]),N=s()<.65?-1:1,T=-(pt[2]-j[2])/ut*N,lt=(pt[0]-j[0])/ut*N,Z=k.w/2-.5;Q(j[0]+T*Z,j[2]+lt*Z,j[1],Math.atan2(T,lt),"lean")}}let B=[],st=new _i,ct=new qt,ht=new yn(new q,1.4),W=(k,Y,j)=>{if(k.n>=m)return;let pt=k.n++*4,ut=k.a;ut.iP.array.set([Y.x,Y.y,Y.z,Y.yaw],pt),ut.iF.array.set(j,pt),ut.iA.array.set(Y.a,pt),ut.iB.array.set(Y.b,pt),ut.iB.array[pt+3]=Y.kind===0||Y.kind===2||Y.kind===3?Y.wide:-Y.wide},rt={a:E,n:0},Mt=f.flat().map(k=>k.o),K={group:u,all:A,meshes:Mt,moves:o,behind:null,near:null,shadow:34,reach:[15,46,110,420],tris:0,drawn:0,update(k,Y,j=k.position){st.setFromProjectionMatrix(ct.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse));for(let N of f)for(let T of N)T.n=0;rt.n=0,K.tris=0;let pt=K.reach,ut=Math.min(2.2,Math.max(1,k.projectionMatrix.elements[5]/1.9))*(k.userData.fine||1);B.length=0;for(let N of A){let T=o.at[N.move],lt;if(N.way){let S=N.s+N.v*Y;N.x=I(N.way,S,0),N.y=I(N.way,S,1),N.z=I(N.way,S,2);let b=I(N.way,S+.45,0)-I(N.way,S-.25,0),G=I(N.way,S+.45,2)-I(N.way,S-.25,2);N.yaw=Math.atan2(b,G),lt=(S/(T.cyc*N.k)+N.ph)%1}else lt=(Y/11.4*N.pace+N.ph)%1;if(K.near){let S=N.x-K.near.x,b=N.z-K.near.z,G=Math.hypot(S,b),H=Math.abs(N.y-K.near.y)>1.6||G>1.15,X=H?0:1.15-G,tt=.16;N.ox=(N.ox||0)+(S/(G||1)*X-(N.ox||0))*tt,N.oz=(N.oz||0)+(b/(G||1)*X-(N.oz||0))*tt,!N.way&&N.hx===void 0&&(N.hx=N.x,N.hz=N.z),N.way?(N.x+=N.ox,N.z+=N.oz):(N.x=N.hx+N.ox,N.z=N.hz+N.oz)}if(K.round){let S=K.round,b=N.x-S.x,G=N.z-S.z,H=Math.abs(Math.sin(N.yaw))>.7&&N.way,X=H?b:G,tt=H?G:b,vt=S.r+.6+(N.ph||0)*2.4;if(Math.abs(X)<vt&&Math.abs(N.y)<1){let mt=Math.sqrt(vt*vt-X*X);if(Math.abs(tt)<mt){let _t=N.way?N.s*7.3%1>.5?1:-1:tt<0?-1:1;H?N.z=S.z+_t*mt:N.x=S.x+_t*mt}}}let Z=Math.hypot(N.x-j.x,N.y-j.y,N.z-j.z);if(Z>pt[3]*ut/(k.userData.fine||1)||K.near&&Z<3.2)continue;ht.center.set(N.x,N.y+.9,N.z);let nt=st.intersectsSphere(ht)&&!(Z>12&&K.behind&&K.behind(j,N.x,N.z,.45,N.y+1.9));if(!nt&&Z>K.shadow)continue;let at=Z<pt[0]*ut?0:Z<pt[1]*ut?1:Z<pt[2]*ut?2:3,gt=lt*ni,ot=Math.floor(gt)%ni;B.push([N,nt?at:-1,[T.base+ot,T.base+(ot+1)%ni,gt-Math.floor(gt),N.k],Z])}K.forEye()},forEye(){for(let k of f)for(let Y of k)Y.n=0;rt.n=0,K.tris=0;for(let[k,Y,j,pt]of B){if(Y<0)continue;let ut=f[k.kind][Y];W(ut,k,j),K.tris+=ut.tris,pt<90&&W(rt,k,j)}K.flush()},forShade(k,Y){for(let j of f)for(let pt of j)pt.n=0;rt.n=0;for(let[j,pt,ut,N]of B)Math.hypot(j.x-k.x,j.z-k.z)<Y+2&&Math.abs(j.y-k.y)<Y+4&&W(f[j.kind][pt===0&&N<8?1:2],j,ut);K.flush()},flush(){let k=(Y,j,pt)=>{if(j.instanceCount=Y.n,pt.visible=Y.n>0,Y.n)for(let ut in Y.a){let N=Y.a[ut];N.clearUpdateRanges(),N.addUpdateRange(0,Y.n*4),N.needsUpdate=!0}};for(let Y of f)for(let j of Y)k(j,j.g,j.o);k(rt,C,w),K.drawn=f.flat().reduce((Y,j)=>Y+j.n,0)}};return K}var og=.07,ii=i=>new Ce({glslVersion:Re,side:me,defines:{TAPS:2},...i}),er={transparent:!0,depthWrite:!1,blending:Cs,blendSrc:$r,blendDst:gs},cg=[[-168,66,-156,71,-128,70,-110,73,-84,74,-80,66,-94,60,-92,57,-82,55,-79,51,-77,60,-70,62,-64,59,-56,52,-66,45,-70,42,-76,36,-81,31,-80,25,-83,29,-90,29,-97,27,-97,20,-90,21,-87,16,-83,10,-78,8,-86,12,-95,16,-105,20,-112,28,-118,34,-124,41,-124,48,-132,55,-143,60,-158,57,-165,61],[-80,8,-72,12,-61,10,-50,1,-35,-6,-39,-15,-41,-22,-49,-27,-57,-36,-65,-42,-68,-51,-74,-51,-73,-38,-70,-20,-80,-5],[-54,82,-30,83,-20,74,-32,67,-44,60,-54,68,-60,76],[-17,15,-16,24,-6,35,10,37,20,32,33,31,38,18,43,12,51,11,41,-3,40,-15,35,-24,28,-33,18,-34,12,-18,13,-5,8,4,-8,4],[44,-25,47,-25,50,-16,48,-13,44,-17],[-9,37,-9,43,-1,44,-4,48,4,52,9,54,20,54,24,59,30,60,22,65,18,62,17,57,11,59,5,61,14,68,28,71,44,67,60,69,72,73,100,77,114,74,140,73,170,70,180,67,178,63,163,60,156,51,156,60,140,59,137,53,141,48,130,42,129,35,126,37,121,40,122,31,116,23,108,21,109,12,103,10,103,2,98,9,94,17,87,21,80,14,77,8,72,20,66,25,57,26,50,30,56,25,59,22,52,16,43,13,39,21,34,29,36,36,27,37,28,41,23,37,19,42,13,45,18,40,15,38,9,44,3,42,0,38],[-5,50,1,51,-2,56,-4,58,-5,54],[130,32,136,34,141,36,142,40,140,41,136,36,131,34],[141,42,145,43,142,45],[95,5,104,-3,106,-6,101,-2],[106,-7,114,-8,108,-6],[109,1,113,-3,116,-4,119,5,116,6],[120,-5,122,-4,121,1,125,1,119,0],[131,-1,141,-3,147,-6,150,-10,143,-8,138,-8],[114,-22,122,-18,130,-12,136,-12,140,-17,142,-11,146,-19,153,-27,150,-37,141,-38,136,-34,129,-32,116,-35],[173,-35,178,-38,174,-41],[172,-41,173,-43,167,-46],[120,18,122,18,126,7,122,7],[-24,65,-14,66,-15,64,-22,64],[-84,22,-75,20,-78,22]],lg=(i,t)=>{if(t<-72+4*Math.sin(i*.05))return!0;for(let e of cg){let n=!1;for(let s=0,r=e.length-2;s<e.length;r=s,s+=2)e[s+1]>t!=e[r+1]>t&&i<(e[r]-e[s])*(t-e[s+1])/(e[r+1]-e[s+1])+e[s]&&(n=!n);if(n)return!0}return!1};function vh({data:i,buf:t,uniforms:e,atlas:n,Q:s,chunk:r,rnd:c}){let o=i.hall,l=new Me,h=new Me,u=o.cx,p={...e,...n,uLM:{value:null},uLMR:{value:1},uDetail:{value:1},uMir:{value:null},uRes:{value:new ee(1,1)},uMirOn:{value:0},uDay:{value:new q(1,1,1)}},m=0;for(let g of o.chunks){let{g:M,box:I}=r(g),P=new Yt(M,ii({defines:{TAPS:2,HALL:1},vertexShader:_e+Vi,fragmentShader:Gi,uniforms:{...p,...I}}));l.add(P),m+=g.i/3}let a=o.window,_=[a.reduce((g,M)=>g+M[0],0)/a.length,a.reduce((g,M)=>g+M[1],0)/a.length],v=new ge;{let g=[_[0],_[1],o.wz],M=[];a.forEach((I,P)=>{g.push(I[0],I[1],o.wz),M.push(0,1+P,1+(P+1)%a.length)}),v.setAttribute("position",new Kt(g,3)),v.setIndex(M)}let f=new Yt(v,ii({...er,uniforms:{...e,uDay:p.uDay},vertexShader:_e+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${re}${ye} uniform vec3 uDay; in vec3 vP;
void main() { vec3 v = normalize(uEye - vP), n = vec3(.012 * sin(vP.x * .13 + 1.), .010 * sin(vP.y * .17), 1.); n = normalize(n); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); // the hall as it would lie on it: its floor dark, its slit bright
  float t = 88. / max(r.y, .02); vec3 q = vP + r * t; float s = q.x - ${u.toFixed(1)}; float slit = smoothstep(-34., -24., s) * smoothstep(6., -4., s) * step(q.z, ${o.z0.toFixed(1)} + 0.) * step(.02, r.y); vec3 c = mix(uHallF.rgb * .5, uDay * .55, slit); outC = vec4(c * F, F * .8 + .06); outC.rgb *= uK.rgb; }`}));f.renderOrder=70,h.add(f);{let g=o.mouth.filter(F=>F[1]>7.4),M=[],I=[],P=o.z0+.6;g.forEach((F,V)=>{if(M.push(F[0],7.2,P,F[0],F[1]-.3,P),V){let z=V*2;I.push(z-2,z-1,z,z,z-1,z+1)}});let R=new ge;R.setAttribute("position",new Kt(M,3)),R.setIndex(I);let O=new Yt(R,ii({...er,uniforms:{...e,uDay:p.uDay},vertexShader:_e+"in vec3 position; out vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${re}${ye} in vec3 vP; void main() { vec3 v = normalize(uEye - vP), n = normalize(vec3(.010 * sin(vP.x * .11), .012 * sin(vP.y * .14 + 1.), 1.)); float nv = abs(dot(v, n)), F = .05 + .95 * pow(1. - nv, 5.); vec3 r = reflect(-v, n); vec3 c = uEye.z > vP.z ? mix(vec3(.30, .30, .29) * uFogSky, skyAt(vec3(r.x, abs(r.y), r.z), 1.5), smoothstep(-.05, .08, r.y)) * .8 : uHallF.rgb; float e = smoothstep(.14, .10, abs(vP.y - 7.3)); vec3 lamp = vec3(1., .72, .42) * mix(.9, 1.7, uFog.z); outC = vec4(c * F + lamp * e, max(F * .8 + .04, e)); outC.rgb *= uK.rgb; }`}));O.renderOrder=78,h.add(O)}{let g=new Le,M=[[u-9.5,2.2,o.ring[1]+19,.42,4.6,2.5,0],[u+9.5,2.2,o.ring[1]+19,-.42,4.6,2.5,1],[u+20.3,1.62,o.ring[1]+14.6,-1.2,1.3,.78,0],[u+19.4,1.62,o.ring[1]+12,-1.45,1.3,.78,1],[u+20.3,1.62,o.ring[1]+9.4,-1.75,1.3,.78,0]];g.setAttribute("position",new Kt([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),g.setIndex([0,1,2,0,2,3]),g.setAttribute("iA",new Ie(new Float32Array(M.flatMap(P=>P.slice(0,4))),4)),g.setAttribute("iB",new Ie(new Float32Array(M.flatMap(P=>P.slice(4))),3)),g.instanceCount=M.length;let I=new Yt(g,ii({...er,uniforms:e,vertexShader:_e+"in vec3 position; in vec4 iA; in vec3 iB; out vec2 vU; flat out vec3 vB; void main() { float c = cos(iA.w), s = sin(iA.w); vec3 p = position * vec3(iB.xy, 1.); vU = p.xy; vB = iB; p = vec3(p.x * c, p.y, -p.x * s); gl_Position = projectionMatrix * viewMatrix * vec4(iA.xyz + p, 1.); }",fragmentShader:`${re}${ye} in vec2 vU; flat in vec3 vB; float ln(float d, float w) { float px = fwidth(d) + 1e-5; return smoothstep(w + px, w, abs(d)) * sat(w * 2. / px + .25); }
void main() { vec2 h = vB.xy * .5, q = vU / vB.y; vec2 b = abs(vU) - h + .06 * vB.y; float r = length(max(b, 0.)) - .06 * vB.y; if (r > 0.) discard; vec3 ink = vec3(.72, .86, 1.), amber = vec3(1., .66, .30); float w = .0035, edge = ln(r + .012 * vB.y, w * vB.y); vec3 c = ink * edge * .6; float T = uTime;
  if (vB.z < .5) { vec2 o = vec2(-.10, -1.55); float d = length(q - o); c += ink * ln(d - 1.28, w * 1.4) + ink * .35 * ln(d - 1.33, w * .7) + ink * .10 * smoothstep(1.28, 1.10, d); for (int i = 0; i < 3; i++) c += ink * .16 * ln(d - 1.45 - .13 * float(i), w * .5); float rr = d - 1.94; c += ink * .8 * ln(rr, w); // the ground, the air over it, the great ship's height
    float x = q.x + .52, k = sat(x / .95); vec2 p = o + vec2(sin((-.42 + .72 * k) * .75), cos((-.42 + .72 * k) * .75)) * (1.28 + .66 * (1. - pow(1. - k, 2.2))); float path = ln(q.y - p.y, w * 1.6) * step(0., x) * step(x, .95); c += amber * path * (.35 + 1.4 * smoothstep(.10, 0., abs(fract(T * .09) - k))); c += amber * smoothstep(.030, .018, length(q - (o + vec2(sin(.225), cos(.225)) * 1.94))) * (.8 + .3 * sin(T * 2.)); }
  else { for (int i = 0; i < 3; i++) { float x0 = -.45 + .45 * float(i); c += ink * .28 * (ln(q.x - x0 - .13, w * .7) + ln(q.x - x0 + .13, w * .7)) * step(abs(q.y), .36); float y = mod(q.y + (i == 1 ? T : -T) * .035 + h11(float(i) * 3.) , .36) - .18; vec2 e = vec2(q.x - x0, y); float s = length(max(abs(e) - vec2(.055, .010), 0.)) - .016; c += (i == 1 ? amber : ink) * (ln(s, w) + .25 * step(s, 0.)) * step(abs(q.y), .36); c += ink * .3 * ln(q.y - .36, w * .6) * step(abs(q.x - x0), .13); } c += ink * .18 * ln(fract(q.y * 12.) / 12. - .04, w * .5) * step(abs(abs(q.x) - .72), .02); }
  float k = mix(1.15, .75, uFog.z); outC = vec4(c * k + vec3(.02, .03, .04) * uHallF.g * 4., .16 + .5 * max(c.r, c.b)); outC.rgb *= uK.rgb; }`}));I.frustumCulled=!1,I.renderOrder=73,h.add(I)}{let g=[],M=[],I=[];for(let R of o.glass){let O=g.length/3,F=0;R.p.forEach((V,z)=>{if(z&&(F+=Math.hypot(V[0]-R.p[z-1][0],V[2]-R.p[z-1][2])),g.push(V[0],V[1]+.04,V[2],V[0],V[1]+R.h,V[2]),M.push(F,0,F,1),z){let Q=O+z*2;I.push(Q-2,Q-1,Q,Q,Q-1,Q+1)}})}let P=new ge;P.setAttribute("position",new Kt(g,3)),P.setAttribute("k",new Kt(M,2)),P.setIndex(I),h.add(new Yt(P,ii({...er,uniforms:e,vertexShader:_e+"in vec3 position; in vec2 k; out vec3 vP; out vec2 vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${re}${ye} in vec3 vP; in vec2 vK; void main() { vec3 a = airAt(vP); float e = smoothstep(.985, 1., vK.y); outC = vec4(a * (.10 + .5 * e), .10 + .3 * e); outC.rgb *= uK.rgb; }`})))}{let g=new Ks(2.95,2.95,1,40,1,!0),M=new Le;M.setAttribute("position",g.attributes.position),M.setAttribute("normal",g.attributes.normal),M.setIndex(g.index),M.setAttribute("iL",new Ie(new Float32Array(o.lifts.flatMap((F,V)=>[...F,V])),4)),M.instanceCount=o.lifts.length;let I=new Yt(M,ii({...er,uniforms:e,vertexShader:_e+"in vec3 position, normal; in vec4 iL; out vec3 vP, vN; void main() { vP = vec3(iL.x + position.x, (position.y + .5) * (iL.z - 4.1) + 4.1, iL.y + position.z); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP, vN; void main() { vec3 v = normalize(uEye - vP), n = normalize(vN); float nv = abs(dot(v, n)), F = .04 + .9 * pow(1. - nv, 3.); vec3 a = airAt(vP + n * 1.5); float ring = smoothstep(.10, .05, abs(mod(vP.y, 9.) - 4.5)); outC = vec4(a * (F * 1.1 + ring * .35) , F * .55 + .04 + ring * .6); outC.rgb *= uK.rgb; }`}));I.frustumCulled=!1,I.renderOrder=66,h.add(I);let P=new Ks(2.45,2.45,3.1,28,1,!1),R=new Le;R.setAttribute("position",P.attributes.position),R.setAttribute("normal",P.attributes.normal),R.setIndex(P.index),R.setAttribute("iL",M.attributes.iL),R.instanceCount=o.lifts.length;let O=new Yt(R,ii({uniforms:e,vertexShader:_e+"in vec3 position, normal; in vec4 iL; uniform float uTime; out vec3 vP, vN; out vec2 vK; void main() { float T = 46. + iL.w * 7., s = fract(uTime / T + iL.w * .29), k = s < .5 ? smoothstep(.06, .44, s) : 1. - smoothstep(.56, .94, s), y = mix(1.75, iL.z - 14., k); vP = vec3(iL.x, y, iL.y) + position; vN = normal; vK = vec2(position.y / 3.1 + .5, iL.w); gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP, vN; in vec2 vK; void main() { vec3 n = normalize(vN); vec3 a = airAt(vP + n); float y = vK.x; vec3 c; if (abs(n.y) > .5) c = a * .25; else { float band = smoothstep(.10, .13, y) * smoothstep(.93, .90, y), g = .35 + .65 * exp(-(1. - y) * 2.6), p = smoothstep(.16, .12, abs(fract(atan(n.x, n.z) * 1.27 + vK.y * .3) - .5)) * step(y, .62); c = mix(a * .3, vec3(1.25, .78, .42) * g * mix(1.3, 1., uFog.z) * (1. - .85 * p), band); } outC = vec4(haze(c, vP), 1.); }`}));O.frustumCulled=!1,l.add(O)}{let M=new Float32Array(36e3),I=0,P=(V,z,Q)=>lg(Math.atan2(-Q,V)*57.29578,Math.asin(z)*57.29578);for(let V=0;V<9e3*3&&I<8100;V++){let z=1-2*(V+.5)/27e3,Q=V*2.399963,B=Math.sqrt(1-z*z),st=Math.cos(Q)*B,ct=Math.sin(Q)*B;P(st,z,ct)&&M.set([st,z,ct,1],I++*4)}for(let V=0;V<620;V++){let z=V/620*6.28319;M.set([Math.cos(z)*1.22,Math.sin(z)*.3,Math.sin(z)*1.18,.5],I++*4)}for(let V=0;V<160;V++){let z=V/160;M.set([-.62*(1+z*.32)+z*z*.1,.55+.02*z,.56*(1+z*.5),2+z],I++*4)}let R=new ge;R.setAttribute("aP",new Jt(M,4)),R.setDrawRange(0,I);let O=new Ts(R,ii({transparent:!0,depthWrite:!1,blending:xn,uniforms:{...e,uRes:p.uRes,uC:{value:new q(o.ring[0],8.4,o.ring[1])}},vertexShader:_e+"in vec4 aP; uniform vec3 uC, uEye; uniform vec2 uRes; uniform vec4 uFog; uniform float uTime; out vec3 vC; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = aP.xyz; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vec3 q = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vec3 w = uC + q * 5.6; vec4 e = viewMatrix * vec4(w, 1.); gl_Position = projectionMatrix * e; float l = -e.z, front = dot(normalize(q), normalize(uEye - uC)); gl_PointSize = clamp(uRes.y * .066 / l * (aP.w > 1.5 ? 1.5 : 1.), 1.1, 5.); float run = aP.w > 1.5 ? .4 + 1.6 * smoothstep(.12, 0., abs(fract(uTime * .22) - (aP.w - 2.))) : 1.; vC = mix(vec3(.72, .86, 1.), vec3(1., .62, .28), step(1.5, aP.w)) * min(aP.w, 1.) * run * mix(.06, 1., smoothstep(-.05, .30, front)) * mix(2.6, 1.5, uFog.z) * min(1., l * .05 + .4); }",fragmentShader:"precision highp float; in vec3 vC; layout(location = 0) out vec4 o; void main() { float r = length(gl_PointCoord - .5); o = vec4(vC * smoothstep(.5, .25, r) * 1.25, 1.); }"}));O.frustumCulled=!1,O.renderOrder=72,h.add(O);let F=new Yt(new Xr(1,s.name==="low"?40:64,s.name==="low"?24:40),new Ce({glslVersion:Re,defines:{TAPS:1},transparent:!0,depthWrite:!1,blending:Cs,blendSrc:$r,blendDst:gs,uniforms:{...e,uC:O.material.uniforms.uC},vertexShader:_e+"in vec3 position; uniform vec3 uC; uniform float uTime; out vec3 vL, vP, vN; void main() { float a = uTime * .05 + 5.2, c = cos(a), s = sin(a); vec3 p = position; vL = p; p = vec3(p.x * c + p.z * s, p.y, -p.x * s + p.z * c); vN = vec3(p.x * .92 + p.y * .39, p.y * .92 - p.x * .39, p.z); vP = uC + vN * 5.52; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vL, vP, vN; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); float nv = sat(dot(n, v)), rim = pow(1. - nv, 3.); vec2 g = vec2(atan(vL.z, vL.x), asin(clamp(vL.y, -1., 1.))) * 57.29578 / 15., d = abs(fract(g + .5) - .5), w = max(fwidth(g), vec2(1e-4)); w.x = min(w.x, .4); float net = max(smoothstep(w.x * 1.3, 0., d.x) * smoothstep(.98, .90, abs(vL.y)), smoothstep(w.y * 1.3, 0., d.y)); outC = vec4(vec3(.012, .035, .060) * .7 + vec3(.30, .62, .95) * (rim * mix(1.6, 1.0, uFog.z) + net * .16 * (.3 + nv)), mix(.72, .9, rim)); outC.rgb *= uK.rgb; }`}));F.frustumCulled=!1,F.renderOrder=71,h.add(F)}let U={value:new ie(1,1,1,0)};{let g=s.light?16:26,M=[],I=[],P=[],[R,O]=o.edges;for(let z=0;z<g;z++){let Q=(z+.5)/g,B=Q*(R.length-1),st=Math.floor(B),ct=B-st,ht=k=>k[st].map((Y,j)=>Y+(k[Math.min(k.length-1,st+1)][j]-Y)*ct),W=ht(R),rt=ht(O),Mt=M.length/3,K=W[2];M.push(W[0]-3,89,K,W[0]+6,89,K,W[0]+60,10,K-8,W[0]+69,10,K-8),I.push(0,1,Q,1,1,Q,0,0,Q,1,0,Q),P.push(Mt,Mt+2,Mt+1,Mt+1,Mt+2,Mt+3)}let F=new ge;F.setAttribute("position",new Kt(M,3)),F.setAttribute("k",new Kt(I,3)),F.setIndex(P);let V=new Yt(F,ii({transparent:!0,depthWrite:!1,blending:xn,uniforms:{...e,uB:U},vertexShader:_e+"in vec3 position, k; out vec3 vP, vK; void main() { vP = position; vK = k; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:`${re}${ye} uniform vec4 uB; in vec3 vP, vK; void main() { float e = smoothstep(0., .22, vK.x) * smoothstep(1., .78, vK.x), h = smoothstep(.0, .25, vK.y) * mix(.45, 1., vK.y), n = .55 + .9 * vn(vP.xy * vec2(.10, .05) + vec2(uTime * .03 + vK.z * 40., vK.z * 9.)); float l = distance(uEye, vP); outC = vec4(uB.rgb * uB.w * e * h * n * smoothstep(1., 14., l), 1.); outC.rgb *= uK.rgb; }`}));V.frustumCulled=!1,V.renderOrder=74,h.add(V)}let C=o.well,x=(g,M,I)=>{let P=C[0]+Math.sin(g)*M,R=C[1]-Math.cos(g)*M,O=60,F=[];for(let V=0;V<=O;V++)F.push(new q(P+.6*Math.sin(V*.4),-64+394*(I?V:O-V)/O,R));return{a:F,L:394*2.7,n:O}},D=na(e,[],c,1,[[x(2.45,30,1),5,1.15],[x(3.8,28,1),5,1.35],[x(3.1,4,0),4,.95]]);l.add(D.group);let E=new Ne,w=new qt().set(1,0,0,0,0,-1,0,2*og,0,0,1,0,0,0,0,1);E.matrixAutoUpdate=E.matrixWorldAutoUpdate=!1;let A=null,y={low:.34,mid:.42,high:.55}[s.name]||.4;return{group:l,glass:h,own:p,tris:m,ships:D,beam:U,near:g=>g.z<o.z0+46&&Math.abs(g.x-u)<60&&g.y<70&&g.y>0,reflect(g,M,I,P,R,O){if(p.uRes.value.set(P,R),!this.near(I.position))return p.uMirOn.value=0,0;let F=Math.max(2,Math.round(P*y)),V=Math.max(2,Math.round(R*y));(!A||A.width!==F||A.height!==V)&&(A?.dispose(),A=new He(F,V,{type:fn,minFilter:Ze,magFilter:Ee,generateMipmaps:!0})),E.projectionMatrix.copy(I.projectionMatrix),E.projectionMatrixInverse.copy(I.projectionMatrixInverse),E.matrixWorld.copy(I.matrixWorld).premultiply(w),E.matrixWorldInverse.copy(E.matrixWorld).invert();let z=O.map(Q=>Q.visible);return O.forEach(Q=>{Q.visible=!1}),p.uMirOn.value=-1,p.uMir.value=null,e.uEye.value.setFromMatrixPosition(E.matrixWorld),g.setRenderTarget(A),g.autoClear=!1,g.clear(),g.render(M,E),O.forEach((Q,B)=>{Q.visible=z[B]}),p.uMir.value=A.texture,p.uMirOn.value=1,e.uEye.value.copy(I.position),1},memory:()=>A?A.width*A.height*(8*1.333+4):0}}var Ac=i=>new Ce({glslVersion:Re,side:me,defines:{TAPS:2},...i}),Bn=(i,t,e)=>(e=Math.min(1,Math.max(0,(e-i)/(t-i))),e*e*(3-2*e));async function xh({data:i,uniforms:t,atlas:e,chunk:n,load:s}){let r=i.wing,c=new Me,o={...t,...e,uLM:{value:null},uLMR:{value:1},uDetail:{value:.6}},l=0;for(let B of r.chunks){let{g:st,box:ct}=n(B);c.add(new Yt(st,Ac({defines:{TAPS:2,WING:1},vertexShader:_e+Vi,fragmentShader:Gi,uniforms:{...o,...ct}}))),l+=B.i/3}let[h,u]=await Promise.all([s.json("craft.dat"),s.bytes("craft.bin")]),d=r.pads,p=B=>new q(...B),m=new q(r.out[0],0,r.out[1]),a=p(r.tip),_=new q(0,1,0),v={jet:2.3,sakpung:2.7},f=(B,st)=>p(d[B].slice(0,3)).add(new q(0,v[st],0)),U=B=>m.clone().multiplyScalar(1).addScaledVector(a.clone().sub(p(d[B].slice(0,3))).setY(0).normalize(),.5).normalize(),C=[{k:"jet",does:"go",at:1,t0:.3,T:34},{k:"sakpung",does:"come",at:3,t0:.42,T:41},{k:"jet",does:"stay",at:0,yaw:.5},{k:"sakpung",does:"stay",at:2,yaw:-.35},{k:"jet",does:"in",at:1,yaw:0},{k:"jet",does:"in",at:2,yaw:.1}],x={};for(let B of["jet","sakpung"]){let st=h[B],ct=C.filter(Mt=>Mt.k===B),ht=new Le;ht.setAttribute("aP",new Jt(new Float32Array(u,st.p,st.v*3),3)),ht.setAttribute("aN",new Jt(new Int8Array(u,st.n,st.v*4),4,!0)),ht.setAttribute("aC",new Jt(new Uint8Array(u,st.c,st.v*4),4,!0)),ht.setIndex(new Jt(new Uint32Array(u,st.f,st.i),1));let W=[0,1,2,3].map(()=>new Ie(new Float32Array(ct.length*4),4));W.forEach((Mt,K)=>{Mt.setUsage(dn),ht.setAttribute("m"+K,Mt)}),ht.instanceCount=ct.length,l+=st.i/3*ct.length;let rt=new Yt(ht,Ac({uniforms:t,vertexShader:_e+"in vec3 aP; in vec4 aN, aC, m0, m1, m2, m3; out vec3 vP, vN; out vec4 vC; out float vJ; void main() { mat4 M = mat4(m0.xyz, 0., m1.xyz, 0., m2.xyz, 0., m3.xyz, 1.); vP = (M * vec4(aP, 1.)).xyz; vN = mat3(M) * aN.xyz; vC = aC; vC.rgb *= mix(.22, 1., smoothstep(-1.75, -1.3, aP.y));  vJ = m0.w; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }",fragmentShader:`${re}${ye} in vec3 vP, vN; in vec4 vC; in float vJ; void main() { vec3 n = normalize(vN), v = normalize(uEye - vP); vec3 c = vC.rgb * vC.rgb; float under = smoothstep(135., 90., vP.y) * vJ; vec3 amb = mix(uFogSky * .45 + vec3(.16, .10, .05) * uFog.z, uFogSky * 1.5, n.y * .5 + .5) * mix(1., .75, under); vec3 l = amb + uSunC / PI * sat(dot(n, uSun)) * (1. - .8 * under); vec3 r = reflect(-v, n); float F = .05 + .6 * pow(1. - sat(dot(v, n)), 5.); vec3 col = c * l + skyAt(vec3(r.x, abs(r.y), r.z), 3.) * F * .55; col = mix(col, c * 7., vC.a); outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`}));rt.frustumCulled=!1,c.add(rt),x[B]={m:rt,M:W,list:ct}}let D=C.length,E=new Float32Array(D*4),w=new Le;w.setAttribute("position",new Kt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),w.setIndex([0,1,2,0,2,3]);let A=new Ie(E,4);A.setUsage(dn),w.setAttribute("iA",A),w.instanceCount=D;let y=new Yt(w,Ac({transparent:!0,depthWrite:!1,blending:xn,uniforms:{...t,uAsp:{value:new ee(1,1)}},vertexShader:_e+"in vec3 position; in vec4 iA; uniform vec2 uAsp; out vec2 vU; out float vK; void main() { vU = position.xy; vK = iA.w; vec4 c = projectionMatrix * viewMatrix * vec4(iA.xyz, 1.); gl_Position = c + vec4(position.xy * 7. * uAsp, -.4, 0.); }",fragmentShader:`${re}${ye} in vec2 vU; in float vK; void main() { if (vK < .01) discard; float d = dot(vU, vU), f = .9 + .1 * sin(uTime * 61.); outC = vec4((vec3(1., .48, .16) * exp(-d * 6.) * 1.3 + vec3(1., .80, .55) * exp(-d * 34.) * 5.) * vK * f * smoothstep(1., .6, d), 1.); outC.rgb *= uK.rgb; }`}));y.frustumCulled=!1,y.renderOrder=61,c.add(y);let g=new q,M=new q,I=new se,P=new se,R=new qt,O=new q(1,1,1),F=new q,V=new q;function z(B,st,ct){let ht=U(B.at),W=f(B.at,B.k),rt=15*Bn(.5,6,st),Mt=Math.max(0,st-5),K=2.2*Mt*Mt*(Mt<9?1:0)+(Mt>=9?2.2*81+39.6*(Mt-9):0),k=.16*Math.max(0,Mt-3)**2.2;return ct.copy(W).addScaledVector(ht,K),ct.y+=rt+k,ht}let Q={jet:0,sakpung:0};return{group:c,own:o,tris:l,craft:C,step(B,st){Q.jet=Q.sakpung=0,C.forEach((ht,W)=>{let rt=0,Mt=1,K=0,k=U(ht.at);if(ht.does==="stay"||ht.does==="in"){if(ht.does==="in"){let N=r.mouths[ht.at];g.set(N[0],N[1]+v[ht.k],N[2]).addScaledVector(m,-20)}else g.copy(f(ht.at,ht.k));M.copy(m).applyAxisAngle(_,ht.yaw)}else{let N=(B/ht.T+ht.t0)%1*ht.T,T=ht.does==="go"?N:ht.T-N;z(ht,T,F),z(ht,T+.2,V),M.copy(V).sub(F);let lt=M.length()/.2;if(g.copy(F),M.y*=.6,(lt<4||M.lengthSq()<1e-6)&&M.lerp(k,1-Math.min(1,lt/4)),ht.does==="come"){M.y*=-.4,M.x*=-1,M.z*=-1;let Z=Bn(26,9,T);M.normalize().applyAxisAngle(_,Math.PI*Z*0),K=.35*Bn(20,14,T)*Bn(8,12,T)}M.normalize(),M.y+=ht.does==="go"?-.05*Bn(5,8,T)*Bn(14,9,T):.1*Bn(16,8,T),M.normalize(),rt=Bn(0,1.2,T)*(1.2-.5*Bn(8,16,T)),Mt=1-Bn(90,160,F.distanceTo(f(ht.at,ht.k)))}R.lookAt(M,F.set(0,0,0),_),I.setFromRotationMatrix(R),I.multiply(P.setFromAxisAngle(F.set(0,0,1),K)),R.compose(g,I,O);let Y=R.elements,j=x[ht.k],pt=ht.does==="in"&&g.distanceTo(st.position)>260,ut=pt?-1:Q[ht.k]++;if(ut>=0)for(let N=0;N<4;N++)j.M[N].array.set([Y[N*4],Y[N*4+1],Y[N*4+2],N===0?Mt:1],ut*4);F.copy(g).addScaledVector(M,-3),E.set([F.x,F.y-1.4,F.z,rt],W*4)});for(let ht in x)x[ht].m.geometry.instanceCount=Q[ht];for(let ht in x)x[ht].M.forEach(W=>{W.needsUpdate=!0});A.needsUpdate=!0;let ct=st.projectionMatrix.elements;y.material.uniforms.uAsp.value.set(ct[0],ct[5])}}}function yh(i,t,e){let n=e?e.map((l,h)=>[t[h],l]).filter(([,l])=>l):[],s=n.reduce((l,[,h])=>l+h.length,i.length),r=new i.constructor(s),c=[[0,0,i.length]];r.set(i);let o=i.length;for(let[l,h]of n)r.set(h,o),c.push([l,o,h.length]),o+=h.length;return{all:r,at:c}}function _h(i,t,e){let n=t*e*.5,s=0;for(;s+1<i.length&&i[s+1][0]<=n;)s++;return s}var hg={high:{samples:4,shadow:[4096,2048],tex:1024,taps:8,grass:230,reach:1.25,thin:1,light:!1,dpr:1.5,crowd:1,near:2048},mid:{samples:4,shadow:[3072,2048],tex:512,taps:5,grass:150,reach:.9,thin:.8,light:!0,dpr:1.25,crowd:.75,near:1536},low:{samples:2,shadow:[2048,1024],tex:512,taps:5,grass:90,reach:.62,thin:.55,light:!0,dpr:1,crowd:.5,near:1024}},ug=i=>{let t=(-i-180)/820;return t=Math.min(1,Math.max(0,t)),480*t*t*(3-2*t)},oa=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296};async function Mh({renderer:i,load:t,quality:e="high",hour:n="day",deep:s=!1,near:r=!1,floor:c=null,puddles:o=!0,thin:l=null,lend:h=d=>d(),onStep:u=()=>{}}){let d={...hg[e],name:e},p=new Ss,m=(J=[0,0,0])=>new q(...J);u("shapes");let[a,_]=await Promise.all([t.json("district.dat"),t.bytes("district.bin")]);u("surfaces");let v=[.06,.14,.3,.6,1.2,2.4],f=l?l(a.chunks.map(J=>({raw:{p:new Uint16Array(_,J.p,J.n*4).slice(),N:new Int8Array(_,J.N,J.n*4).slice(),lo:J.lo,s:J.s},ix:new Uint16Array(_,J.f,J.i).slice(),steps:v}))):null,U=Math.min(8,i.capabilities.getMaxAnisotropy()),C=(J,bt)=>{let{width:St,height:Tt,data:Nt}=J;for(;St>bt;){let Ft=St>>1,ce=Tt>>1,ve=new Uint8Array(Ft*ce*4);for(let Ue=0;Ue<ce;Ue++)for(let Pe=0;Pe<Ft;Pe++)for(let an=0;an<4;an++){let ai=(Ue*2*St+Pe*2)*4+an;ve[(Ue*Ft+Pe)*4+an]=Nt[ai]+Nt[ai+4]+Nt[ai+St*4]+Nt[ai+St*4+4]>>2}St=Ft,Tt=ce,Nt=ve}return{width:St,height:Tt,data:Nt}},x=J=>(J.needsUpdate=!0,h(()=>{i.initTexture(J),J.image.data=null}),J),D=async J=>{let bt=d.tex,St=new Uint8Array(bt*bt*4*10);await Promise.all([...Array(10).keys()].map(async Nt=>{St.set(C(await t.pixels(`${J}_${Nt}.webp`),bt).data,Nt*bt*bt*4)}));let Tt=new Fi(St,bt,bt,10);return Tt.format=Fe,Tt.wrapS=Tt.wrapT=jn,Tt.minFilter=Ze,Tt.magFilter=Ee,Tt.generateMipmaps=!0,Tt.anisotropy=U,x(Tt)},E=(J,bt={})=>{let St=new Oi(J.data,J.width,J.height,Fe);return St.minFilter=bt.mip?Ze:Ee,St.magFilter=Ee,St.generateMipmaps=!!bt.mip,bt.wrap&&(St.wrapS=jn),St.anisotropy=bt.aniso||1,x(St)},[w,A,y,g,M,I]=await Promise.all([D("a"),D("n"),t.pixels("leaves.webp"),t.pixels("leaves_n.webp"),t.pixels("leaves_a.webp"),t.pixels("lawn.png")]);{let J=y.data,bt=g.data,St=M.data;for(let Tt=0;Tt<J.length;Tt+=4)J[Tt+3]=St[Tt],bt[Tt+3]=St[Tt+1]}let P=e==="low"?1024:2048,R=E(C(y,P),{mip:!0,aniso:4}),O=E(C(g,P),{mip:!0}),F=E(I),V=a.ground,z=new Float32Array(_,V.o,V.w*V.h),Q=new Uint16Array(z.length);for(let J=0;J<z.length;J++)Q[J]=Wl.toHalfFloat(z[J]);let B=new Oi(Q,V.w,V.h,Js,fn);B.minFilter=B.magFilter=Ee,B.needsUpdate=!0;let st={},ct=J=>ht(a.probes[J],a.grid),ht=(J,bt)=>{let St=new Ys(new Uint8Array(_,J.o,bt.nx*bt.ny*bt.nz*4),bt.nx,bt.ny,bt.nz);return St.format=Fe,St.minFilter=St.magFilter=Ee,St.needsUpdate=!0,St},W=async J=>st[J]||=await(async()=>{let[bt,St]=await Promise.all([t.pixels(`lm_${J}.webp`),t.pixels(`sky_${J}.webp`)]);return{lm:E(bt,{aniso:2}),wing:a.wing?E(C(await t.pixels(`wing_${J}.webp`),e==="high"?2048:1024),{aniso:4}):null,hall:a.hall?E(C(await t.pixels(`hall_${J}.webp`),e==="low"?1024:2048),{aniso:2}):null,airH:a.hall?ht(a.hall.probes[J],a.hall.grid):null,sky:E(St,{mip:!0,wrap:!0}),air:ct(J)}})(),rt=J=>{let bt=new Mi(J,J,Rn);return bt.compareFunction=jr,bt.minFilter=bt.magFilter=Ee,new He(J,J,{depthTexture:bt,depthBuffer:!0,format:Js})},Mt=[rt(d.shadow[0]),rt(d.shadow[1]),rt(d.near)];h(()=>{for(let J of Mt)i.setRenderTarget(J),i.clear();i.setRenderTarget(null)});let K={uK:{value:new ie(1,1,1,r?1:0)},uSun:{value:m()},uSunC:{value:m()},uEye:{value:m()},uFogSky:{value:m()},uFogSun:{value:m()},uFog:{value:new ie},uTime:{value:0},uSoft:{value:1},uSh0:{value:Mt[0].depthTexture},uSh1:{value:Mt[1].depthTexture},uSh2:{value:Mt[2].depthTexture},uShM0:{value:new qt},uShM1:{value:new qt},uShM2:{value:new qt},uShOn:{value:m([1,1,0])},uSky:{value:null},uAir:{value:null},uAirR:{value:new ie(1,a.grid.x0,a.grid.y0,a.grid.z0)},uHallF:{value:new ie},uAirH:{value:null},uAirHR:{value:0}},k=c?await(async()=>{let J=ea.length,bt=async(ce,ve)=>{let Ue=new Uint8Array(ve*ve*4*J);await Promise.all(ea.map(async(an,ai)=>Ue.set(C(await c.pixels(`${ce}_${an}.webp`),ve).data,ai*ve*ve*4)));let Pe=new Fi(Ue,ve,ve,J);return Object.assign(Pe,{format:Fe,wrapS:jn,wrapT:jn,minFilter:Ze,magFilter:Ee,generateMipmaps:!0,anisotropy:U}),x(Pe)},[St,Tt,Nt]=await Promise.all([bt("a",1024),bt("n",e==="low"?512:1024),c.pixels("wear.png")]),Ft=E(Nt,{mip:!0,wrap:!0,aniso:4});return Ft.wrapT=jn,{uFA:{value:St},uFB:{value:Tt},uWear:{value:Ft}}})():null,Y=k?eh({quality:e}):null,j=k?{LAID:1}:{},pt={uA:{value:w},uB:{value:A}},ut={...K,...pt,...k,...Y?Y.uniforms:{},uLM:{value:null},uLMR:{value:1},uDetail:{value:1},uCut:{value:new ie}};u("building");let N=new Me,T=0,lt=J=>{let bt=new ge,St=(Tt,Nt,Ft,ce,ve)=>bt.setAttribute(Tt,new Jt(new Nt(_,Ft,J.n*ce),ce,ve));return St("aP",Uint16Array,J.p,4),St("aN",Int8Array,J.N,4,!0),St("aU",Float32Array,J.u,2),St("aL",Uint16Array,J.l,2,!0),St("aT",Float32Array,J.t,3),bt.setIndex(new Jt(new Uint16Array(_,J.f,J.i),1)),bt.boundingSphere=new yn(m([J.lo[0]+J.s[0]/2,J.lo[1]+J.s[1]/2,J.lo[2]+J.s[2]/2]),Math.hypot(...J.s)/2),{g:bt,box:{uLo:{value:m(J.lo)},uSz:{value:m(J.s)}}}},Z=await f,nt=0;for(let J of a.chunks){let{g:bt,box:St}=lt(J),Tt=Z&&Z[nt++],Nt=Tt?yh(new Uint16Array(_,J.f,J.i),v,Tt):null;Nt&&(bt.setIndex(new Jt(Nt.all,1)),bt.setDrawRange(0,J.i));let Ft=new Ce({glslVersion:Re,defines:{TAPS:d.taps,...j},vertexShader:_e+Vi,fragmentShader:Gi,uniforms:{...ut,...St},side:me}),ce=new Ce({glslVersion:Re,vertexShader:_e+nh,fragmentShader:ih,uniforms:St,side:me}),ve=new Yt(bt,Ft);ve.userData={mat:Ft,dep:ce,c:J,box:St,at:Nt&&Nt.at},N.add(ve),T+=J.i/3}p.add(N);let at=a.hall?vh({data:a,buf:_,uniforms:K,atlas:pt,Q:d,chunk:lt,rnd:oa(77)}):null;at&&p.add(at.group,at.glass);let gt=a.wing?await xh({data:a,uniforms:K,atlas:pt,chunk:lt,load:t}):null;gt&&p.add(gt.group);let ot=sh({data:a,buf:_,uniforms:K,leaf:R,leafN:O,atlas:pt,reach:d.reach});ot.thin=d.thin,p.add(ot.group);let S=rh({data:a,buf:_,uniforms:K,leaf:R,leafN:O,lawn:F,high:B,count:d.grass,span:d.grass*.12});p.add(S);let b=oa(5),G=a.lanes.concat(fg()),H=r?new Me:lh(K,ug,b),X=hh(K,G,b,e==="low"?.5:1),tt=oh(K),vt=r?new Me:ah(K),mt=na(K,a.ports,oa(9),e==="low"?.5:1);p.add(mt.group,X.group,ch(tt.river,a.pond)),r||p.add(H,tt.group,vt);let _t=fh({solids:a.solids,H:z,w:V.w,h:V.h,x0:V.x0,z0:V.z0}),Ct=gh({data:a,buf:_,uniforms:K,ground:_t,rnd:oa(41),crowd:d.crowd});p.add(Ct.group);let yt=r?{target:{width:1,height:1},size(J,bt){this.target.width=J,this.target.height=bt},memory:()=>0}:uh(i,{samples:d.samples,light:d.light,deep:s}),Et=new Zs,Ot=new qt().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),Vt=[];function Ut(J,bt,St,Tt,Nt,Ft){return J.left=J.bottom=-St,J.right=J.top=St,J.near=0,J.far=Nt*2,J.position.copy(bt).addScaledVector(Tt,Nt),J.up.set(0,1,0),J.lookAt(bt),J.updateMatrixWorld(),J.updateProjectionMatrix(),new qt().multiplyMatrices(Ot,J.projectionMatrix).multiply(J.matrixWorldInverse).premultiply(new qt().makeTranslation(0,0,-Ft))}let Zt=(J,bt,St=!0)=>{let Tt=p.children.map(Nt=>Nt.visible);p.children.forEach(Nt=>{Nt.visible=J.includes(Nt)}),i.setRenderTarget(bt),i.autoClear=!1,St&&i.clear(),i.render(p,Et),i.setRenderTarget(null),p.children.forEach((Nt,Ft)=>{Nt.visible=Tt[Ft]})};function Wt(){let J=K.uSun.value,bt=J.y<.3;N.children.forEach(Tt=>{Tt.material=Tt.userData.dep,Tt.frustumCulled=!1,ae(Tt,0)}),ot.group.children.forEach(Tt=>{Tt.material=Tt.userData.dep});let St=bt?[m([-48,6,-12]),128]:[m([-52,8,-8]),124];K.uShM0.value.copy(Ut(Et,St[0],St[1],J,520,16e-5)),ot.forShade({x0:-230,x1:130,z0:-260,z1:190},0),Zt([N,ot.group],Mt[0]),K.uShM1.value.copy(Ut(Et,m([40,40,-120]),430,J,900,5e-4)),ot.forShade({x0:-400,x1:500,z0:-600,z1:500},1),Zt([N,ot.group],Mt[1]),N.children.forEach(Tt=>{Tt.material=Tt.userData.mat,Tt.frustumCulled=!0}),ot.group.children.forEach(Tt=>{Tt.material=Tt.userData.mat})}let ae=(J,bt)=>{let{at:St}=J.userData;if(St){let Tt=St[_h(St,1,bt)];J.geometry.setDrawRange(Tt[1],Tt[2])}},$=null,At=n,xt=0,wt=m(),Lt=(J,bt)=>{let St=at&&J.z<-240&&Math.abs(J.x+72)<50,Tt=St?a.hall.grid:a.grid,Nt=(St?a.hall:a).probes[bt],Ft=Math.min(Tt.nx-1,Math.max(0,Math.round((J.x-Tt.x0)/3))),ce=Math.min(Tt.ny-1,Math.max(1,Math.round((J.y-Tt.y0)/3))),ve=Math.min(Tt.nz-1,Math.max(0,Math.round((J.z-Tt.z0)/3))),Ue=Nt.o+(ve*Tt.ny*Tt.nx+ce*Tt.nx+Ft)*4,Pe=an=>(an/255)**2;return(Pe(Pt[Ue])*.3+Pe(Pt[Ue+1])*.6+Pe(Pt[Ue+2])*.1)*Nt.r},Pt=new Uint8Array(_),Xt={},ne=0,ue=new Me,oe=[1,-1].map(J=>({uShift:{value:new ie(0,0,0,1)},uSide:{value:J}}));p.add(ue);function rn(J,bt,St){ut.uCut.value.set(J,bt,St,1),Ct.round={x:J,z:bt,r:St+7};for(let Tt of N.children){let Nt=Tt.userData.c;if(!(Nt.lo[0]>J+St||Nt.lo[0]+Nt.s[0]<J-St||Nt.lo[2]>bt+St||Nt.lo[2]+Nt.s[2]<bt-St||Nt.lo[1]>.3))for(let Ft of oe){let ce=new Yt(Tt.geometry,new Ce({glslVersion:Re,defines:{TAPS:d.taps,...j,LEAF:1},vertexShader:_e+Vi,fragmentShader:Gi,uniforms:{...ut,...Tt.userData.box,...Ft},side:me}));ce.frustumCulled=!1,ue.add(ce)}}}let Te={mirror:Y,cut:rn,leaf(J,bt,St){oe[0].uShift.value.set(J,-bt,0,St),oe[1].uShift.value.set(-J,-bt,0,St),ue.visible=J<15.9},tex:E,room:null,scene:p,data:a,buf:_,U:K,plants:ot,hall:at,wing:gt,traffic:X,post:yt,Q:d,city:H,grass:S,still:N,solidTris:T,extras:Vt,ground:_t,people:Ct,cargo:mt,sunMaps:Wt,atlas:pt,get hour(){return At},get L(){return $},heights:z,async setHour(J){ne=0;let bt=jl[J],St=await W(J);if(At=J,$=bt,K.uSun.value.set(...bt.sun).normalize(),K.uSunC.value.set(...bt.sunC).multiplyScalar(bt.sunE),K.uFogSky.value.set(...bt.fog.sky),K.uFogSun.value.set(...bt.fog.sun),K.uFog.value.set(bt.fog.a,1/bt.fog.h,bt.night,bt.lampE),K.uSky.value=St.sky,K.uAir.value=St.air,K.uAirR.value.x=a.probes[J].r*bt.amb,gt&&(gt.own.uLM.value=St.wing,gt.own.uLMR.value=a.wing.lm[J]*bt.amb*(J==="day"?1.3:1)),at){let Tt=bt.hall;K.uAirH.value=St.airH,K.uAirHR.value=a.hall.probes[J].r*Tt.amb*Tt.leaf,K.uHallF.value.set(...Tt.air),at.own.uLM.value=St.hall,at.own.uLMR.value=a.hall.lm[J]*Tt.amb,at.own.uDay.value.set(...Tt.day),at.beam.value.set(...Tt.beam)}ut.uLM.value=St.lm,ut.uLMR.value=a.lm[J]*bt.amb,r||Wt()},nearShade(J,bt=Vt,St=40){if(r&&e!=="high"&&K.uShOn.value.z&&xt++%2)return;if(Ct.forShade(J,St),bt=bt.concat(Ct.meshes).filter(Ft=>Ft.visible),!bt.length){Ct.forEye(),K.uShOn.value.z=0;return}let Tt=bt.map(Ft=>Ft.material);bt.forEach(Ft=>{Ft.material=Ft.userData.dep}),K.uShM2.value.copy(Ut(Et,J,St,K.uSun.value,90,3e-4));let Nt=p.children.filter(Ft=>bt.some(ce=>{let ve=ce;for(;ve.parent&&ve.parent!==p;)ve=ve.parent;return ve===Ft}));Zt(Nt,Mt[2]),bt.forEach((Ft,ce)=>{Ft.material=Tt[ce]}),Ct.forEye(),K.uShOn.value.z=1},get far(){return!ot.group.visible},set far(J){for(let bt of[ot.group,S,Ct.group,mt.group,X.group,tt.group,...at?[at.group,at.glass]:[]])bt.visible=!J},order(J,bt=0){let St=Tt=>{let{lo:Nt,s:Ft}=Tt.userData.c;return Math.hypot(Math.max(Nt[0]-J.x,0,J.x-Nt[0]-Ft[0]),Math.max(Nt[1]-J.y,0,J.y-Nt[1]-Ft[1]),Math.max(Nt[2]-J.z,0,J.z-Nt[2]-Ft[2]))};[...N.children].map(Tt=>[St(Tt),Tt]).sort((Tt,Nt)=>Tt[0]-Nt[0]).forEach(([Tt,Nt],Ft)=>{Nt.renderOrder=-1+Ft/1e3,ae(Nt,Tt*bt)})},step(J,bt,St){if(K.uTime.value=bt,K.uEye.value.copy(J.position),J.updateMatrixWorld(),Te.order(J.position,J.userData.px),Te.far)return ne=1,[0,0];ot.update(J,bt),mt.step(bt,J),gt&&gt.step(bt,J),Ct.update(J,bt);{let Ft=Xt[At]||=(()=>{let Ue=[];for(let Pe=0;Pe<400;Pe++)Ue.push(Lt({x:-130+Pe%20*7,y:4+Pe%3*7,z:-100+Math.floor(Pe/20)*10},At));return Ue.sort((Pe,an)=>Pe-an),Ue[260]})(),ce=Math.min(1.9,Math.max(.85,(Ft/Math.max(.001,Lt(J.position,At)))**$.eye)),ve=Te.room&&Te.room.open(J);ve&&(ce=ve),ne=ne?ne+(ce-ne)*(1-Math.exp(-(St||9)*1.6)):ce}Te.nearShade(J.getWorldDirection(wt).setY(0).normalize().multiplyScalar(26).add(J.position)),St&&X.step(St);let Tt=0,Nt=0;if(at){at.ships.step(bt,J);let Ft=K.uK.value.toArray();K.uK.value.set(1,1,1,Ft[3]),at.reflect(i,p,J,yt.target.width,yt.target.height,[N,ot.group,S,H,X.group,tt.group,vt,mt.group,at.glass,...gt?[gt.group]:[]])&&(Tt=i.info.render.calls,Nt=i.info.render.triangles,i.info.autoReset===!1&&(Tt=Nt=0)),Y&&o&&(Tt+=Y.draw(i,p,J,yt.target.width,yt.target.height,K,[S,H,X.group,tt.group,vt,mt.group,at.glass,...J.position.z<-170?[]:[at.group]],N.children)),K.uK.value.fromArray(Ft)}return Te.room&&Te.room.before(J,yt.target.width,yt.target.height,p),[Tt,Nt]},get open(){return ne},lift(J){if(K.uAirR.value.x=a.probes[At].r*$.amb*J,ut.uLMR.value=a.lm[At]*$.amb*J,gt&&(gt.own.uLMR.value=a.wing.lm[At]*$.amb*(At==="day"?1.3:1)*J),at){let bt=$.hall;K.uAirHR.value=a.hall.probes[At].r*bt.amb*bt.leaf*J,at.own.uLMR.value=a.hall.lm[At]*bt.amb*J,K.uHallF.value.set(bt.air[0]*J,bt.air[1]*J,bt.air[2]*J,bt.air[3])}},cast(J,bt){let St=[...N.children],Tt=St.map(Ft=>({...Ft.geometry.drawRange}));St.forEach(Ft=>{Ft.material=Ft.userData.dep,Ft.frustumCulled=!1,ae(Ft,(bt.right-bt.left)/J.width)});let Nt=p.children.map(Ft=>Ft.visible);p.children.forEach(Ft=>{Ft.visible=Ft===N}),i.setRenderTarget(J),i.autoClear=!1,i.clear(),i.render(p,bt),i.setRenderTarget(null),p.children.forEach((Ft,ce)=>{Ft.visible=Nt[ce]}),St.forEach((Ft,ce)=>{Ft.geometry.setDrawRange(Tt[ce].start,Tt[ce].count),Ft.material=Ft.userData.mat,Ft.frustumCulled=!0})},frame(J,bt,St,Tt=null){let[Nt,Ft]=Te.step(J,bt,St);i.setRenderTarget(yt.target),i.autoClear=!1,i.clear(),i.render(p,J),Te.calls=i.info.render.calls+Nt,Te.tris=i.info.render.triangles+Ft,Te.room&&Te.room.after(J,yt.target),yt.draw($,K.uSun.value,J,bt,Tt,ne)},memory(){let J=1.3333333333333333;return{surfaces:d.tex**2*4*10*2*J,leaves:P*P*8*J,hall:at?at.memory():0,light:Object.keys(st).length*((2048*2048+(at?(e==="low"?1024:2048)**2:0)+(gt?(e==="high"?2048:1024)**2:0))*4+2048*1024*4*J),floor:k?(1024**2+(e==="low"?512:1024)**2)*4*ea.length*J+1024**2*4*J+Y.memory():0,sun:(d.shadow[0]**2+d.shadow[1]**2+d.near**2)*5,shapes:a.bytes+ot.kinds.reduce((bt,St)=>bt+St.sets.length*St.n*24,0),screen:yt.memory()}}};return u("light"),await Te.setHour(n),Te}function fg(){let i=[],t=(e,n,s)=>{let r=[];for(let c=0;c<e.length-1;c++)for(let o=0;o<12;o++){let l=o/12;r.push(e[c].map((h,u)=>h+(e[c+1][u]-h)*l))}i.push({p:r,v:n,gap:s,air:1})};for(let[e,n,s]of[[0,0,1],[9,6,1],[-14,14,-1]]){let r=[[430+e,96+n,520],[62+e,88+n,120],[58+e,84+n,-160],[140+e,92+n,-480],[620+e,120+n,-1500]];t(s>0?r:r.reverse(),34,34)}for(let[e,n]of[[0,1],[9,-1]]){let s=[[-1500,150+e,-700],[-500,130+e,-420],[-60,124+e,-330],[500,150+e,-260],[1500,200+e,100]];t(n>0?s:s.reverse(),42,42)}return i}var Un={y:.19,z:2.66},Yi={x:1.62,y:1.05,z:2.46};var Si={v:29,t:.34,wind:.078,chain:.17,turn:1.5},kn={g:9.81,low:4.6,high:9.4,press:.09,cut:.16,vmax:40},ca={v:1.7,t:.42,down:2.6},Us={r:.32,tall:1.8,step:.55},dg=.34,pg=1.3,mg=.16,{clamp:tn}=Qr,Dn=(i,t,e)=>i+(t-i)*e,pn=(i,t,e)=>(e=tn((e-i)/(t-i),0,1),e*e*(3-2*e)),Qe=i=>Math.atan2(Math.sin(i),Math.cos(i)),nr=(i=0,t=0,e=0)=>new q(i,t,e),la=nr(0,1,0),bh=Math.PI/2,ha={out:1,deck:1.52,off:1.76,v:5.2,vy:3.7};function wh({rig:i,ship:t,land:e,hatch:n,fx:s,snd:r,input:c}){let o=nr(),l=nr(),h=nr(),u=new se,d=new se,p=new qe,m=i.root,a={mode:"off",t:0,time:0,m:"gait",mt:0,p:nr(),y:0,vx:0,vz:0,vy:0,yaw:0,cyaw:0,look:[0,0],idle:0,cd:0,next:null,dir:0,land:0,landT:.1,airDash:1,sprint:!1,air:!1,pu:!1,pd:!1,bufU:0,bufD:0,jet:[0,0],jup:0,boost:0,skid:0,sk0:0,sd:0,dashK:0,gT:0,sp:0,shake:0,kick:0,onShip:!1,onRoof:!1,wet:!1,soft:0,out:0,held:0,hung:0,hang:0,fall:0,far:0,go:null,f:0,f2:0,x:0,hop:0,big:0,dip:0,move:!1},_=(B,st,ct,ht)=>ht.set(B,st,ct).applyQuaternion(t.q).add(t.p),v=(B,st,ct,ht)=>ht.set(B,st,ct).sub(t.p).applyQuaternion(d.copy(t.q).invert()),f=(B,st,ct,ht,W=0)=>{_(B,st,ct,m.position),u.setFromEuler(p.set(0,ht,0)),m.quaternion.copy(t.q).multiply(u),W&&(l.set(0,0,1).applyQuaternion(m.quaternion),u.setFromEuler(p.set(0,Math.atan2(l.x,l.z),0)),m.quaternion.slerp(u,W))},U=()=>(l.set(0,0,1).applyQuaternion(t.q),Math.atan2(l.x,l.z));function C(){a.mode="leave",a.t=a.out=0,a.f=0,a.f2=0,a.soft=0,n.st.to=1,r.hatch(),a.look=[0,0],a.leap=!1,i.s.side=1,a.vx=a.vz=a.vy=0,a.jet[0]=a.jet[1]=0,a.cyaw=U()+Math.PI-.42}let x=()=>{a.leap=!0};function D(){let B=m.position;a.p.set(B.x,0,B.z),a.y=B.y,l.set(1,0,.35).applyQuaternion(t.q),a.vx=l.x*ha.v,a.vz=l.z*ha.v,a.vy=ha.vy,a.yaw=Math.atan2(a.vx,a.vz),a.m="air",a.mt=0,a.hop=1,a.big=0,a.airDash=1,E(),a.soft=1,r.jump(.5),a.boost=.7}function E(){a.mode="walk",a.t=0,m.quaternion.setFromAxisAngle(la,a.yaw),a.look=[0,0],a.idle=0,a.pu=c.up,a.pd=c.dash,a.skid=0}function w(B){a.leap&&a.t>.7&&(B*=2.3),a.t+=B,a.out+=B;let st=a.t,ct=ha;if(a.jet[0]=a.jet[1]=0,st<ct.out){f(0,Un.y,Un.z,0),i.pose({mode:"sit",look:[.7*pn(.4,.9,st),0]},B);return}if(st<ct.deck){let ht=(st-ct.out)/(ct.deck-ct.out),W=Dn(Un.y,Yi.y,ht)+4*.8*ht*(1-ht);f(Dn(0,Yi.x,pn(.05,1,ht)),W,Dn(Un.z,Yi.z,ht),bh*pn(0,.8,ht)),i.pose({mode:"vault",blend:.16},B),a.jet[0]=.5*(1-ht),a.f=0;return}if(a.f||(a.f=1,r.clank(.7)),st<ct.off){let ht=(st-ct.deck)/(ct.off-ct.deck);f(Yi.x,Yi.y,Yi.z,bh-.33*ht),i.pose({mode:"crouch",k:pn(0,.8,ht),blend:.09},B),a.jet[0]=.35*ht;return}D()}function A(B,st,ct){let ht=e.height(B,st);a.wet=e.wet(B,st),a.wet&&(ht+=dg),a.onShip=a.onRoof=!1;let W=e.roof(B,st);W>ht&&ct>W-Us.step&&(ht=W,a.onRoof=!0,a.wet=!1),v(B,ct,st,h);let rt=t.deck(h.x,h.z);return rt>-5&&Math.abs(h.y-rt)<6&&(_(h.x,rt,h.z,o),ct>o.y-.5&&o.y>ht)?(a.onShip=!0,a.onRoof=a.wet=!1,o.y):ht}let y=(B,st,ct)=>{if(v(B,ct,st,h),Math.abs(h.x)>=1.55||h.z<=-8.2||h.z>=7.4)return!1;let ht=t.deck(h.x,h.z);return h.y<ht-.45&&h.y+Us.tall>-.9},g=()=>!a.onShip&&!a.onRoof;function M(B){a.m="wind",a.mt=0,a.dir=B,a.next="dash",i.s.side=-i.s.side}function I(B){let st=a.soft;a.soft=0;let ct=st?.86:tn((B-3)/14,0,1);if(a.airDash=1,a.vy=0,m.position.set(a.p.x,a.y,a.p.z),a.onShip||a.onRoof?r.clank(.4+ct):r.thud(st?.4:.25+.9*ct),s.blast(m.position,null,.35+.65*ct,1.8+4.2*ct),ct>.35&&!st&&g()&&!a.wet&&s.scar(a.p.x,a.p.z,.9+1*ct,0),a.shake=Math.max(a.shake,(st?.2:.55)*ct),a.kick=.1*ct,a.dip=.25+1.1*ct,a.land=ct,!st&&ct<.62&&a.sp>(a.move?2.5:4.5)){a.m="gait",a.mt=0;return}a.landT=ct<.12?.06:.14+.62*ct,a.fall=a.held=0,ct>.5&&!st&&(o.copy(m.position),o.y+=.12,s.ring(o,la,1.6+2.2*ct,.8),s.split(m.position,a.yaw,ct,8)),a.m="land",a.mt=0,i.s.side=-i.s.side}let P=2.5,R=(B,st)=>{let ct=i.s.feet[B],ht=Math.sin(a.yaw),W=Math.cos(a.yaw);return st.set(a.p.x+W*ct.x+ht*(ct.z+.03),a.y,a.p.z-ht*ct.x+W*(ct.z+.03))};function O(B){let st=c;a.t+=B,a.mt+=B,a.idle+=B,a.cd-=B;let ct=Math.min(1,Math.hypot(st.x,st.y)),ht=a.cyaw+a.look[0],W=ct>.06,rt=W?ht-Math.atan2(st.x,st.y):a.yaw;a.move=W,a.dip*=Math.exp(-B*8);let Mt=st.up&&!a.pu,K=st.dash&&!a.pd;a.pu=st.up,a.pd=st.dash,K&&(a.bufD=.16),Mt&&(a.bufU=.14),a.bufD-=B,a.bufU-=B;let k=Math.hypot(a.vx,a.vz),Y="stand",j={},pt=0,ut=0,N=k>.2?Math.atan2(a.vx,a.vz):a.yaw,T=a.m!=="air"&&!((a.m==="dash"||a.m==="wind")&&a.air);a.jet[0]=a.jet[1]=0,a.jup=0;let lt=(vt,mt,_t)=>{pt=vt-a.vx,ut=mt-a.vz;let Ct=Math.hypot(pt,ut),yt=_t*B;Ct>yt&&(pt*=yt/Ct,ut*=yt/Ct),a.vx+=pt,a.vz+=ut,pt/=B,ut/=B};if(a.bufD>0&&a.m!=="wind"&&(a.m!=="dash"||a.mt>Si.chain)&&(T||a.airDash>0)&&a.cd<=0&&(a.bufD=0,a.air=!T,a.air&&(a.airDash=0),M(rt)),a.bufU>0&&T&&a.m!=="wind"&&(a.bufU=0,a.m="wind",a.next="jump",a.mt=0,a.air=!1),a.m==="wind"){a.yaw+=Qe((a.next==="dash"?a.dir:W?rt:a.yaw)-a.yaw)*(1-Math.exp(-B*45));let vt=Math.min(1,a.mt/kn.press);if(a.next==="dash"&&a.air&&(a.hang=1),k>P?(Y="gait",a.dip=Math.max(a.dip,.7*vt),j={v:k,dip:a.dip}):(Y="crouch",j={k:.4+.6*vt,blend:.09}),a.next==="dash")if(Y="coil",j={blend:.045},a.air)a.vy=Math.max(a.vy,0);else{k>12&&a.mt<=B*1.5&&(s.scar(a.p.x,a.p.z,1.9,N),s.blast(m.position,N,.7,7),r.skid(.7));let _t=Math.exp(-B*26);a.vx*=_t,a.vz*=_t}let mt=tn((a.mt-.045)/(kn.press-.045),0,1);if(a.next==="dash"?a.mt>=Si.wind:a.mt>=.045&&(!st.up||mt>=1)){a.mt=0;let _t=Math.sin(a.dir),Ct=Math.cos(a.dir);a.next==="dash"?(a.m="dash",a.x=0,a.yaw=a.dir,a.vx=_t*Si.v,a.vz=Ct*Si.v,a.cd=.02,r.dash(),a.shake=Math.max(a.shake,.38),a.kick=.07,a.boost=1,s.launch(m.position,a.dir,a.air),o.copy(m.position),o.y+=.95,l.set(_t,0,Ct),s.ring(o,l,a.air?2.5:2,1),s.streak(o,1,!0),a.air||s.split(m.position,a.dir,.9,9),a.fall=0,a.held=0,!a.air&&g()&&!a.wet&&s.scar(a.p.x-_t*.35,a.p.z-Ct*.35,1.5,a.dir)):(a.m="air",a.hop=1,a.vy=Dn(kn.low,kn.high,mt),a.big=mt,a.held=mt>=1?1:0,a.hung=0,a.fall=0,i.s.side=k>P?i.s.ph<.5?-1:1:-i.s.side,r.jump(mt),s.blast(m.position,null,.15+.4*mt,1.4+1.8*mt),mt>.5&&(s.split(m.position,a.yaw,.7,7),a.shake=Math.max(a.shake,.2)))}}if(a.m!=="air"&&!(a.m==="wind"&&a.air)&&(a.hang=0),a.m==="dash"){a.x=a.mt/Si.t,W&&(a.dir+=tn(Qe(rt-a.dir),-Si.turn*B,Si.turn*B));let vt=Si.v*(1-(st.dash?.3:.42)*pn(.45,1,a.x));a.vx=Math.sin(a.dir)*vt,a.vz=Math.cos(a.dir)*vt,a.yaw=a.dir,a.jet[0]=.85,a.jet[1]=.7,Y="dash",j={x:Math.min(1,a.x),blend:.045},a.air&&(a.vy=0),a.air||s.wake(m.position,a.dir,1-.5*a.x,a.wet),o.copy(m.position),o.y+=.95,s.streak(o,1-.6*a.x),a.x>=1&&(a.m=a.air?"air":"gait",a.mt=0,a.hop=0,a.vy=0,a.air=!1)}else if(a.m==="air"){a.held&&!st.up&&(a.mt<kn.cut&&(a.vy*=.72),a.held=0,a.hung&&(a.fall=1));let vt=a.held&&a.hung<ca.t&&Math.abs(a.vy)<ca.v;if(a.hang=0,vt){a.hung+=B,a.hang=1,a.vy*=Math.exp(-B*11),a.jet[0]=.35,a.jet[1]=.25;let _t=Math.exp(-B*2.2);a.vx*=_t,a.vz*=_t,a.hung>=ca.t&&(a.held=0,a.fall=1)}a.vy=Math.max(-kn.vmax,a.vy-kn.g*(vt?0:a.fall?ca.down:1)*B);{let _t=Math.exp(-mg*B);a.vx*=_t,a.vz*=_t}if(W){let _t=Math.max(Mn*.7*ct,Math.min(k,22));lt(Math.sin(rt)*_t,Math.cos(rt)*_t,13),a.yaw+=Qe(N-a.yaw)*(1-Math.exp(-B*6))}if(a.soft){let _t=a.y-(a.g??a.y);if(a.out+=B,a.vy<0&&_t<1.5&&(a.jet[0]=a.jet[1]=1,a.jup=0,a.vy+=(-(2.4+2.2*_t)-a.vy)*(1-Math.exp(-B*15)),!W)){let Ct=Math.exp(-B*5);a.vx*=Ct,a.vz*=Ct}}a.vy<(a.fall?-17:-10)&&a.y-e.height(a.p.x,a.p.z)<.5*(a.vy*a.vy-81)/45&&(a.jet[0]=a.jet[1]=1,a.vy+=(45+kn.g)*B);let mt=Math.max(0,a.y-(a.g??a.y));Y="air",j={vy:a.vy,v:k,big:a.hop?a.big:0,e:a.hop*pn(.34,.1,a.mt),tg:(a.vy+Math.sqrt(a.vy*a.vy+2*kn.g*mt))/kn.g,blend:.1}}else if(a.m==="land"){let vt=1-a.mt/a.landT;W?(a.mt>.05*a.land&&lt(Math.sin(rt)*Mn*ct,Math.cos(rt)*Mn*ct,60),a.mt>.05+.05*a.land&&(a.m="gait",a.mt=0,a.dip=Math.max(a.dip,a.land))):lt(0,0,45),Y="land",j={k:a.land*pn(0,.74,vt),blend:.055},a.mt>=a.landT&&(a.m="gait",a.mt=0)}if(a.m==="gait"&&Y==="stand"){a.sprint=st.dash&&W&&ct>.5;let vt=W&&k>5&&Math.cos(Qe(rt-N))<-.25,mt=a.sprint?Ec:W?st.slow?1.5*ct:ct<.6?Dn(.9,2.4,(ct-.06)/.54):Dn(3.4,Mn,(ct-.6)/.4):0;if(a.wet)a.skid=0,lt(W?Math.sin(rt)*Mn*1.4*ct:0,W?Math.cos(rt)*Mn*1.4*ct:0,W?30:16),a.yaw+=Qe((W?rt:a.yaw)-a.yaw)*(1-Math.exp(-B*8)),a.jet[0]=.62,a.jet[1]=.8,Y="glide",j={v:Math.hypot(a.vx,a.vz)*.7,blend:.22},a.gT+=B,a.gT>.07&&(a.gT=0,s.spray(m.position,.5+k*.05));else if(!W&&k>4.5||vt||a.skid){if(a.skid||(a.skid=1,a.sk0=Math.max(k,6),i.s.side=-i.s.side,a.sd=N,r.skid(tn(k/18,.2,1))),lt(0,0,k>12?52:34),k=Math.hypot(a.vx,a.vz),a.yaw+=Qe(a.sd-a.yaw)*(1-Math.exp(-B*20)),Y="skid",a.jup=1,a.jet[0]=.6*pn(10,20,k),j={k:tn(k/9,.25,1)*tn((a.sk0-3)/14,.3,1),blend:.09},(k<(W?3:.6)||W&&!vt&&Math.cos(Qe(rt-N))>.3)&&(a.skid=0),a.gT+=k*B,a.gT>.3){a.gT=0;for(let _t of["L","R"])R(_t,o),g()&&s.scar(o.x,o.z,.5,a.sd,.6),s.blast(o,a.sd,.1+.02*k,1.2+k*.42)}}else{let _t=k>3?Math.abs(Qe(rt-N)):0;lt(W?Math.sin(rt)*mt:0,W?Math.cos(rt)*mt:0,k>mt+.5&&W?22:k>Mn-.5?26+14*_t:W?k<3?34:40+30*_t:k<3?13:30);let Ct=Math.hypot(a.vx,a.vz);a.yaw+=Qe((W?Ct>1.5?Math.atan2(a.vx,a.vz):rt:a.yaw)-a.yaw)*(1-Math.exp(-B*16)),Ct>.25?(Y="gait",j={v:Ct,dip:a.dip,blend:.13}):(a.vx=a.vz=0,j={blend:.36})}}else a.m!=="gait"&&(a.skid=0);if(!F(B))return;k=Math.hypot(a.vx,a.vz),a.sp=k,a.dashK+=((a.m==="dash"?1:0)-a.dashK)*(1-Math.exp(-B*(a.m==="dash"?9:3.5)));let Z=a.p.x,nt=a.p.z;m.position.set(Z,a.y,nt),m.quaternion.setFromAxisAngle(la,a.yaw);let at=Math.sin(a.yaw),gt=Math.cos(a.yaw),ot=pt*gt-ut*at,S=pt*at+ut*gt,b=Qe(ht-a.yaw),G=Math.abs(b)<1.9?tn(b,-.8,.8):0,H=a.onShip||a.onRoof||a.wet,X=H?()=>0:(vt,mt)=>tn(e.height(Z+gt*vt+at*mt,nt-at*vt+gt*mt)-a.y,-.22,.22);if(i.pose({mode:Y,v:k,look:[Y==="dash"||Y==="skid"?0:G*.7,0],lean:[tn(ot*.0085,-.42,.42),tn(S*.0075,-.22,.32)],ground:X,...j},B),i.s.step){let vt=i.s.step>0?"L":"R";if(R(vt,o),a.onShip)r.clank(.12);else{let mt=tn(k/Mn,0,1.6);r.step(.45+.6*mt,a.onRoof),s.step(o,a.yaw,mt,vt,a.onRoof)}}a.idle>1.1&&k>1&&st.y>-.5&&(a.look[0]+=Qe(a.yaw-ht)*(1-Math.exp(-B*(k>4?1.5:.8))),a.look[1]*=Math.exp(-B*.6));let tt=Math.hypot(Z-t.p.x,nt-t.p.z);if(a.far=tt,a.go=tt<17?"leap":tt>45&&Math.abs(Qe(Math.atan2(t.p.x-Z,t.p.z-nt)-ht))>.6?"turn":null,a.turn>0){let vt=Qe(Math.atan2(t.p.x-Z,t.p.z-nt)-a.cyaw-a.look[0]),mt=1-Math.exp(-B*7);a.look[0]+=vt*mt,a.look[1]*=1-mt,a.idle=0,a.turn=Math.abs(vt)<.03?0:a.turn-B}}function F(B){let st=Math.hypot(a.vx,a.vz)*B,ct=Math.max(1,Math.ceil(st/.25)),ht=B/ct;for(let Mt=0;Mt<ct;Mt++){let K=a.p.x,k=a.p.z,Y=K+a.vx*ht,j=k+a.vz*ht,pt=!1;!y(K,k,a.y)&&y(Y,j,a.y)&&(y(Y,k,a.y)?y(K,j,a.y)?(Y=K,j=k,a.vx=a.vz=0):(Y=K,a.vx=0):(j=k,a.vz=0),pt=!0);let ut=e.push(Y,j,a.y,Us);if(ut){Y=ut.x,j=ut.z;let lt=a.vx*ut.nx+a.vz*ut.nz;lt<0&&(a.vx-=ut.nx*lt,a.vz-=ut.nz*lt,lt<-8&&(pt=!0)),ut.stuck&&(Y=K,j=k)}pt&&a.m==="dash"&&(a.m=a.air?"air":"gait",a.mt=0,a.air=!1,a.vy=0,a.shake=Math.max(a.shake,.3),r.thud(.5));let N=A(Y,j,a.y),T=Math.hypot(Y-K,j-k);a.m!=="air"&&!a.onShip&&!a.onRoof&&N>a.y-.1&&T>1e-5&&(e.height(K+(Y-K)/T*.5,k+(j-k)/T*.5)-e.height(K,k))/.5>pg&&(Y=K,j=k,N=A(Y,j,a.y),a.vx*=.2,a.vz*=.2),a.p.set(Y,0,j),a.g=N}let W=a.g;if(a.m==="air"||(a.m==="dash"||a.m==="wind")&&a.air){if(a.y+=a.vy*B,a.y<=W&&(a.y=W,a.m==="air"?I(-a.vy):a.air=!1),v(a.p.x,a.y,a.p.z,h),a.m==="air"&&a.vy<0&&Math.abs(h.x)<.95&&h.z>1.7&&h.z<3.7&&h.y<3.2&&h.y>1.2)return V(!0),!1}else W<a.y-.55?(a.m="air",a.mt=0,a.hop=0,a.vy=0):a.y+=(W-a.y)*(1-Math.exp(-B*(W>a.y?34:26)));return!0}function V(B=!1){return a.mode!=="walk"?!1:(a.mode="board",a.t=0,a.f=a.f2=0,a.soft=0,v(m.position.x,m.position.y,m.position.z,h),a.from=h.clone(),a.fy=Qe(a.yaw-U()),a.dur=tn(Math.hypot(h.x,h.z-Un.z)/12,.62,1.25),a.pre=B||a.m==="air"?0:.1,a.vx=a.vz=a.sp=0,a.m="gait",a.dashK=0,a.go=null,n.st.to=1,!0)}function z(B){a.t+=B;let st=a.t,ct=a.from,ht=Math.atan2(-ct.x,Un.z-ct.z);if(a.jet[0]=a.jet[1]=0,a.jup=0,st<a.pre){f(ct.x,ct.y,ct.z,a.fy+Qe(ht-a.fy)*pn(0,.8,st/a.pre),1),i.pose({mode:"crouch",k:1,blend:.07},B);return}st-=a.pre,a.f||(a.f=1,a.boost=1,a.shake=Math.max(a.shake,.3),r.jump(1),r.dash(),o.copy(m.position),s.streak(o,.9,!0),ct.y<-1.2&&(s.blast(m.position,null,.8,6),s.split(m.position,m.rotation.y,.9,9),o.y+=.15,s.ring(o,la,3.4,1)));let W=tn(st/a.dur,0,1),rt=W+.62*Math.sin(2*Math.PI*W)/(2*Math.PI);if(W<1){let Mt=(ct.y<0?2.1:.9)+(ct.z<1.2?2.2:0),K=Dn(ct.y,Un.y,rt)+4*Mt*rt*(1-rt)+1.05*pn(.55,.8,rt)*(1-pn(.86,1,rt));f(Dn(ct.x,0,rt),K,Dn(ct.z,Un.z,1-(1-rt)**2.2),ht*(1-pn(.45,.95,rt)),1-rt),i.pose(rt<.66?{mode:"air",vy:Dn(9,-1,rt/.66),v:rt<.3?0:3,big:1,e:pn(.3,.08,st),tg:9,blend:.1}:{mode:"vault",blend:.18},B),a.jet[0]=a.jet[1]=rt<.35?1:Dn(.45,.1,rt),rt<.5&&(o.copy(m.position),o.y+=.9,s.streak(o,.9-rt));return}f(0,Un.y,Un.z,0),i.pose({mode:"sit",blend:.22},B),a.f2||(a.f2=1,r.clank(.6),r.hatch(),n.st.to=0),st-a.dur>.55&&(a.f2=0,a.mode="in")}function Q(B){B=Math.min(B,.05),B>0&&(a.time+=B,a.shake*=Math.exp(-B*7),a.kick*=Math.exp(-B*9),a.boost*=Math.exp(-B*11),a.mode==="leave"?w(B):a.mode==="walk"?O(B):a.mode==="board"&&z(B),i.tail.step(m,B,a.mode==="walk"?a.g??null:null),n.step())}return{S:a,land:e,step:Q,leave:C,leap:x,board:V,turn(){a.turn=1},look(B,st){a.look[0]+=B,a.look[1]=tn(a.look[1]+st,-.55,1.1),a.idle=0,a.turn=0},L2W:_,W2L:v,shipYaw:U}}var{clamp:Sh}=Qr,si=(i,t,e)=>i+(t-i)*e,$i=(i,t,e)=>(e=Sh((e-i)/(t-i),0,1),e*e*(3-2*e)),gg=i=>Math.atan2(Math.sin(i),Math.cos(i)),ri={far:3.4,farTall:4.4,side:.62,up:1.38,pitch:.1,fov:50,fovTall:62},ua={yaw:1.15,near:2.7,nearTall:3.7,pitch:-.1};function Eh({walker:i,ship:t,land:e,calm:n=!1}){let s=i.S,r=()=>new q,c=r(),o=r(),l=r(),h=r(),u=r(),d=r(),p=r(),m=r(),a=r(),_=new q(0,1,0),v=new se,f=new se,U=new qt,C=!1,x=null,D="off",E=ri.fov,w=ri.far,A=0,y=(R,O,F)=>F.setFromRotationMatrix(U.lookAt(R,O,_)),g=(R,O,F,V)=>{let z=Math.max(e.height(O,F),M(O,R,F))+V;return R<z?z:R},M=(R,O,F)=>{let V=e.roof(R,F);return V<O+3?V:-1/0},I={pos:c,q:v,get fov(){return E},begin(R){x=R?{pos:R.pos.clone(),q:R.q.clone(),fov:R.fov,t:0,dur:.9}:null,C=!1,D="off"},update(R,O,F){let V=s.mode==="walk"&&s.soft?"leave":s.mode;V!==D&&(D!=="off"&&C&&(x={pos:c.clone(),q:v.clone(),fov:E,t:0,dur:V==="walk"?.85:.45}),D=V);let z=F?1.45:1,Q=F?ri.fovTall:ri.fov,B=Q;if(V!=="walk"){let ht=V==="leave",W=ht?$i(.9,1.75,s.out):0;ht?i.L2W(si(2.7,10.8,W)*z,si(3.15,.35,W),2.4+(si(5.3,7.4,W)-2.4)*z,c):i.L2W(5.6*z,3.7*z,2.4+6.2*z,c),c.y=g(c.y,c.x,c.z,.55),d.copy(O.position),d.y+=1,i.L2W(.15,1.35,2.45,o),o.lerp(d,ht?s.soft?.97:.25+.6*W:.5+.35*(1-$i(.3,.9,s.t))),ht&&(C||a.copy(o),o.copy(a.lerp(o,1-Math.exp(-R*9)))),y(c,o,v),C=!0,B=F?56:si(50,44,W)}else{let ht=s.sp,W=A+=((s.hang&&!n?1:0)-A)*(1-Math.exp(-R*(s.hang?10:s.m==="dash"?9:5))),rt=s.cyaw+s.look[0]+ua.yaw*W,Mt=Sh(ri.pitch+ua.pitch*W+s.look[1]*.85,-1.05,1.25);l.set(Math.sin(rt)*Math.cos(Mt),-Math.sin(Mt),Math.cos(rt)*Math.cos(Mt)),h.set(-Math.cos(rt),0,Math.sin(rt));let K=O.position;C||m.copy(K);let k=1-Math.exp(-R*(s.m==="dash"?7:13)),Y=1-Math.exp(-R*9);m.x+=(K.x-m.x)*k,m.z+=(K.z-m.z)*k,m.y+=(K.y-m.y)*Y;{let ut=K.x-m.x,N=K.z-m.z,T=Math.hypot(ut,N),lt=1.7;T>lt&&(m.x=K.x-ut/T*lt,m.z=K.z-N/T*lt);let Z=K.y-m.y;Math.abs(Z)>1.5&&(m.y=K.y-Math.sign(Z)*1.5)}let j=(F?ri.farTall:ri.far)+.45*$i(4,10,ht)+.5*s.dashK;j=si(j,F?ua.nearTall:ua.near,W),Mt<0&&(j=si(j,2.6,$i(0,-.9,Mt))),u.set(m.x,m.y+ri.up-.35*W-s.kick*2.2-.18*s.dashK,m.z).addScaledVector(h,(F?.25:ri.side)*(1-W)),j=P(u,l,j),w=j<w?j:w+(j-w)*(1-Math.exp(-R*5)),c.copy(u).addScaledVector(l,-w),c.y+=.1;{let ut=i.W2L(c.x,c.y,c.z,p),N=Math.max(6.4-Math.abs(ut.x),Math.abs(ut.x)-7.5,0),T=Math.max(-8.3-ut.z,ut.z+3.6,0),lt=1-$i(.2,2.2,Math.hypot(N,T));lt>0&&ut.y>-1.2&&ut.y<3.4&&(c.y+=(-1.2-ut.y)*lt)}let pt=c.y;c.y=g(pt,c.x,c.z,.28),o.copy(c).addScaledVector(l,10),o.y-=Math.min(14,(c.y-pt)*9/Math.max(1,w)),y(c,o,v),C=!0,B=Q+4*$i(4,10,ht)+10*s.dashK}if(E=B,x){x.t+=R;let ht=$i(0,1,x.t/x.dur);if(ht>=1)x=null;else{let W=t.p,rt=Math.hypot(x.pos.x-W.x,x.pos.z-W.z),Mt=Math.hypot(c.x-W.x,c.z-W.z),K=Math.atan2(x.pos.x-W.x,x.pos.z-W.z),k=Math.atan2(c.x-W.x,c.z-W.z),Y=si(rt,Mt,ht),j=K+gg(k-K)*ht,pt=si(x.pos.y,c.y,ht);f.copy(v),c.set(W.x+Math.sin(j)*Y,pt,W.z+Math.cos(j)*Y),c.y=g(c.y,c.x,c.z,.4),v.copy(x.q).slerp(f,ht),E=si(x.fov,E,ht)}}let st=s.shake,ct=ht=>Math.sin(s.time*ht)*.6+Math.sin(s.time*ht*1.73+1)*.4;return c.x+=st*.03*ct(47),c.y+=st*.03*ct(53),v.multiply(f.setFromAxisAngle(o.set(0,0,1),st*.02*ct(31))),I}};function P(R,O,F){for(let V=.6;V<=F;V+=.3){let z=R.x-O.x*V,Q=R.y-O.y*V,B=R.z-O.z*V;if(e.push(z,B,Q,{r:.22,tall:.2,step:0}))return Math.max(.5,V-.35)}return F}return I}var vg=`uniform mat4 projectionMatrix, viewMatrix;
`,xg=i=>`#define VERT
${i?"precision highp float;":re}
in vec3 aP; in vec4 aN, aJ, aW, aC, aK; uniform mat4 uB[24]; out vec3 vP; ${i?"":"out vec3 vN, vAir, vR; out vec4 vC, vK;"}
void main() { mat4 m = uB[int(aJ.x + .5)] * aW.x + uB[int(aJ.y + .5)] * aW.y + uB[int(aJ.z + .5)] * aW.z + uB[int(aJ.w + .5)] * aW.w; vec4 p = m * vec4(aP, 1.); vP = p.xyz / p.w; ${i?"":"vN = mat3(m) * aN.xyz; vC = aC; vK = aK; vR = aP; vAir = airAt(vP + vN * .4 + vec3(0., .3, 0.));"} gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }`,yg=`${re}${ye}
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
  outC = vec4(min(haze(col, vP), vec3(24.)), 1.); }`,Th=[1,-1].flatMap(i=>{let t=i>0?"L":"R";return[{bone:"chest",i:0,w:.05,l:1,p:[i*.072,1.132,-.128],d:[i*.074,-.99,-.1],up:[i*.093,.8,-.62]},{bone:"legF_"+t,i:1,w:.04,l:.6,p:[i*.115,.216,-.068],d:[0,-1,-.12],up:[0,.35,-.94]}]});async function Ah({load:i,uniforms:t,rig:e}){let[n,s]=await Promise.all([i.json("hero.dat"),i.bytes("hero.bin")]),r=n[0],c=new ge,o=(y,g,M,I,P)=>c.setAttribute(y,new Jt(new g(s,M,r.v*I),I,P));o("aP",Float32Array,r.p,3),o("aN",Int8Array,r.n,4,!0),o("aJ",Uint8Array,r.j,4),o("aW",Uint8Array,r.w,4,!0),o("aC",Uint8Array,r.c,4,!0),o("aK",Uint8Array,r.k,4,!0),c.setIndex(new Jt(new Uint32Array(s,r.f,r.i),1));let l=r.bones.map(()=>new qt),h=r.bones.map(y=>new qt().makeTranslation(...e.P0[y].map(g=>-g))),u={...t,uB:{value:l}},d=y=>new Ce({glslVersion:Re,vertexShader:vg+xg(y),fragmentShader:y?"precision mediump float; out vec4 o; void main() { o = vec4(1.); }":yg,uniforms:u,side:me,defines:{TAPS:6}}),p=new Yt(c,d(!1));p.frustumCulled=!1,p.userData={mat:p.material,dep:d(!0)};let m=new ge,a=[],_=[];for(let y=0;y<=8;y++)for(let g=0;g<12;g++){let M=g/12*6.2832,I=y/8,P=(1+.5*Math.sin(Math.min(1,I*4)*1.57))*(1-I)**.7;if(a.push(Math.cos(M)*P,Math.sin(M)*P,I),y<8){let R=y*12+g,O=y*12+(g+1)%12;_.push(R,O,R+12,O,O+12,R+12)}}m.setAttribute("position",new Kt(a,3)),m.setIndex(_);let v=()=>new Je({transparent:!0,depthWrite:!1,blending:xn,side:me,uniforms:{p:{value:0},t:{value:0}},vertexShader:"varying vec3 q; varying vec3 n; varying vec3 e; void main() { q = position; vec4 m = modelViewMatrix * vec4(position, 1.); e = m.xyz; n = normalMatrix * vec3(position.xy, .1); gl_Position = projectionMatrix * m; }",fragmentShader:"uniform float p, t; varying vec3 q, n, e; void main() { float c = pow(abs(dot(normalize(n), normalize(e))), 2.), f = 1. - q.z; f *= f; float d = pow(.5 + .5 * cos(q.z * 26.), 6.) * exp(-q.z * 3.) * step(.05, q.z); gl_FragColor = vec4((mix(vec3(.10, .30, 1.), vec3(.75, .88, 1.), c * f) * (.15 + c) * f * 3. + vec3(1., .85, .6) * d * c * 2.) * p, 1.); }"}),f=new Me,U=Th.map(()=>{let y=new Yt(m,v());return y.visible=!1,y.frustumCulled=!1,y.matrixAutoUpdate=!1,f.add(y),y}),C=new qt,x=new q,D=new q,E=new se,w=new q(0,0,1),A=new q;return{mesh:p,jets:f,tris:r.i/3,bytes:s.byteLength,update(y,g){e.root.updateMatrixWorld(!0),r.bones.forEach((M,I)=>l[I].multiplyMatrices(e.B[M].matrixWorld,h[I])),Th.forEach((M,I)=>{let P=U[I],R=y.jet[M.i];if(P.visible=R>.02,!P.visible)return;let O=e.B[M.bone],F=In[M.bone][1];x.set(M.p[0]-F[0],M.p[1]-F[1],M.p[2]-F[2]).applyMatrix4(O.matrixWorld),D.fromArray(y.jup?M.up:M.d).normalize().transformDirection(O.matrixWorld);let V=M.w*(1+1.2*y.boost),z=M.l*(.35+1.15*R)*(.88+.24*Math.random())*(1+1.6*y.boost);P.matrix.compose(x,E.setFromUnitVectors(w,D),A.set(V,V,z)),P.material.uniforms.p.value=Math.min(1.6,R*(1+1.4*y.boost)),P.material.uniforms.t.value=g})}}}var fa={day:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-24,9.5,12,Math.PI+.5],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI]],dusk:[[-57,61.8,9,Math.PI+.06],[-66,-118,2,Math.PI+.06],[-20,14,16,Math.PI+.4],[-72,-268,3,Math.PI],[-60,0,3,Math.PI+.05]]};async function Rh({D:i,load:t,input:e,snd:n}){let s=aa(),r=await Ah({load:t,uniforms:i.U,rig:s}),c=i.ground,o=null,h=dh(c,()=>o?o.S.y:0),u={q:new se,p:new q(1e5,0,1e5),deck:()=>-99},d={st:{to:0},step(){}},p=_g(i.U),m=()=>{};o=wh({rig:s,ship:u,land:h,hatch:d,fx:{blast:(I,P,R,O)=>p.blast(I,P,R,O),split:(I,P,R,O)=>{p.blast(I,P+1.6,R*.5,O*.6),p.blast(I,P-1.6,R*.5,O*.6)},launch:(I,P)=>p.blast(I,P+Math.PI,.6,5),wake:(I,P,R)=>p.blast(I,P+Math.PI,.1*R,3),spray:I=>p.blast(I,null,.12,1.6),step:m,scar:m,ring:m,streak:m},snd:n,input:e});let _=o.S,v=Eh({walker:o,ship:u,land:h,calm:!!(globalThis.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)}),f=new Ne(50,1,.12,9e3),U=[0,0,0,0],C=new se,x=new q(1,0,0),D=new q,E=0,w=0,A=0,y=88*Math.PI/180;function g(I,P){if(A>0&&P>0){let F=Math.min(A,P);A-=F,P-=F}let R=_.look[1];o.look(I,P);let O=R+P-_.look[1];O<0&&(A=Math.min(1.5,A-O))}function M(I,P,R,O){_.y=R,_.y=c.floor(I,P,R),_.p.set(I,0,P),_.g=_.y,_.vx=_.vz=_.vy=0,_.yaw=_.cyaw=O,_.mode="walk",_.m="gait",_.mt=0,_.look=[0,0],A=0,_.skid=0,_.soft=0,_.hop=0,s.root.position.set(I,_.y,P),s.root.quaternion.setFromAxisAngle(new q(0,1,0),O),s.tail.reset(),v.begin(null)}return i.scene.add(r.mesh,r.jets,p.points),i.extras.push(r.mesh),{walker:o,S:_,rig:s,hero:r,eye:f,put:M,look:g,get up(){return A},step(I,P,R){w+=I,o.step(I);let O=s.root.position;if(_.vy>0){let V=c.roof(_.p.x,_.p.z,_.y+_c);V<_.y+Us.tall&&(_.y=Math.max(_.g??-99,V-Us.tall),_.vy=0,O.y=_.y)}!yc(_.p.x,_.y)&&_.y>-4&&_.m==="gait"&&_.sp<9&&(U[0]=_.p.x,U[1]=_.p.z,U[2]=_.y,U[3]=_.yaw),E=yc(_.p.x,_.y)&&_.m!=="air"?E+I:0,E>1.1&&(E=0,M(U[0],U[1],U[2]+.3,U[3])),r.update(_,w),p.step(I);let F=v.update(I,s.root,P);if(f.position.copy(F.pos),f.quaternion.copy(F.q),A>0){let V=_.sp;_.idle>2.5&&V>1&&(A*=Math.exp(-I*.5)),D.set(0,0,-1).applyQuaternion(F.q);let z=Math.asin(Math.max(-1,Math.min(1,D.y))),Q=Math.max(0,y-z);A>Q&&(A=Q),f.quaternion.multiply(C.setFromAxisAngle(x,A))}return(f.fov!==F.fov||f.aspect!==R)&&(f.fov=F.fov,f.aspect=R,f.updateProjectionMatrix()),i.people.near=O,f}}}function _g(i,t=160){let e=new Float32Array(t*3),n=new Float32Array(t*2),s=new Float32Array(t*5),r=new ge;r.setAttribute("position",new Jt(e,3)),r.setAttribute("a",new Jt(n,2));let c=0,o=0,l=new Je({transparent:!0,depthWrite:!1,uniforms:{uSunC:i.uSunC,uFogSky:i.uFogSky},vertexShader:"attribute vec2 a; varying float k; void main() { k = a.x; vec4 p = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * p; gl_PointSize = a.y * 700. / max(.5, -p.z); }",fragmentShader:"uniform vec3 uSunC, uFogSky; varying float k; void main() { float r = length(gl_PointCoord - .5) * 2.; float a = k * pow(max(0., 1. - r), 1.6); if (a < .003) discard; gl_FragColor = vec4((uSunC * .10 + uFogSky * .7) * .55, a); }"}),h=new Ts(r,l);return h.frustumCulled=!1,h.visible=!1,{points:h,blast(u,d,p,m){let a=Math.min(26,Math.round(3+22*p));o=1.2;for(let _=0;_<a;_++){let v=c++%t,f=d===null?Math.random()*6.283:d+(Math.random()-.5)*1.2,U=m*(.3+.7*Math.random())*.5;e[v*3]=u.x+Math.sin(f)*.2,e[v*3+1]=u.y+.08,e[v*3+2]=u.z+Math.cos(f)*.2,s.set([Math.sin(f)*U,(.2+Math.random())*(.3+p),Math.cos(f)*U,1,.16+.14*p],v*5)}},step(u){if(o-=u,h.visible=o>0,o<=0)return;let d=Math.exp(-u*4);for(let p=0;p<t;p++){let m=p*5;if(s[m+3]<=0){n[p*2]=0;continue}s[m+3]-=u*1.1,s[m]*=d,s[m+1]*=d,s[m+2]*=d;for(let a=0;a<3;a++)e[p*3+a]+=s[m+a]*u;n[p*2]=.16*s[m+3]**2,n[p*2+1]=s[m+4]*(2.4-1.4*s[m+3])}r.attributes.position.needsUpdate=r.attributes.a.needsUpdate=!0}}}var Mg={gain:.9};function Ch(i,t=()=>!0){let e=null,n=null,s=null;function r(){let o=t()?i.rig():null;return o?(e||(e=o.noise(!1),n=o.noise(!0)),o):null}function c(o,l,h,u,d,p){let m=r();if(!m)return;let{ac:a,bus:_}=m,v=a.createBufferSource(),f=a.createGain(),U=a.createBiquadFilter(),C=a.currentTime;v.buffer=o==="w"?e:n,U.type=l,U.frequency.value=h,U.Q.value=u,d*=Mg.gain,f.gain.setValueAtTime(1e-4,C),f.gain.linearRampToValueAtTime(d,C+.008),f.gain.exponentialRampToValueAtTime(1e-4,C+p),v.connect(U).connect(f).connect(_),v.start(C,Math.random(),p+.05),v.onended=()=>f.disconnect()}return{step(o,l){let h=t()&&i.real&&i.real();h&&h.foot(o,l)&&(o*=.4),c("b","lowpass",l?170:130,1,.8*o,.13),c("w","bandpass",l?2300:1500,.8,.05*o,.09)},thud(o){c("b","lowpass",90,1.2,2.2*o,.55),c("w","bandpass",480,1,.16*o,.28)},dash(){c("w","bandpass",950,.5,.42,.46),c("b","lowpass",100,1.1,2.2,.36)},jump(){c("w","bandpass",1350,.6,.22,.36),c("b","lowpass",135,1,1,.2)},skid(o){c("w","bandpass",620,.5,.26*o,.5),c("b","lowpass",180,.8,1*o,.45)},clank(o){c("w","bandpass",1900,5,.26*o,.16),c("b","lowpass",260,1.4,1*o,.12)},hatch(){c("w","bandpass",2600,.6,.12,.9),c("b","lowpass",200,1,.7,.14)},jets(o){let l=o>.02||s?r():null;if(!l){if(s){try{s.s.stop()}catch{}s=null}return}let{ac:h,bus:u}=l;if(!s){let d=h.createBufferSource(),p=h.createBiquadFilter(),m=h.createGain();d.buffer=e,d.loop=!0,p.type="bandpass",p.frequency.value=800,p.Q.value=.45,m.gain.value=0,d.connect(p).connect(m).connect(u),d.start(),s={s:d,f:p,g:m}}s.g.gain.setTargetAtTime(.16*o,h.currentTime,.04),s.f.frequency.setTargetAtTime(600+900*o,h.currentTime,.05)},quiet(){if(s){try{s.s.stop(),s.g.disconnect()}catch{}s=null}}}}var bg=(i,t=0,e=1)=>i<t?t:i>e?e:i,Rc=(i,t,e)=>{let n=bg((e-i)/(t-i));return n*n*(3-2*n)};var wg=`#hq{position:fixed;inset:0;z-index:2147483000;background:#050302;color:#eda548;font:15px/1.45 'CG Term',ui-monospace,Menlo,monospace;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none}
#hq canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#hq button{font:inherit;color:inherit;background:rgba(11,7,4,.72);border:0;box-shadow:inset 0 0 0 1px #94621f;min-height:44px;padding:0 14px;white-space:nowrap}
#hq .bar{position:absolute;right:calc(12px + env(safe-area-inset-right));top:calc(12px + env(safe-area-inset-top));display:flex;gap:6px}
#hq .beta{position:absolute;left:calc(14px + env(safe-area-inset-left));top:calc(14px + env(safe-area-inset-top));font-size:12px;opacity:.75;pointer-events:none}
#hq .say{position:absolute;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);margin:0;padding:9px 14px;background:rgba(11,7,4,.72);box-shadow:inset 0 0 0 1px #4d3211;text-align:center;text-wrap:balance;transition:opacity .6s;width:max-content;max-width:min(78%,820px);box-sizing:border-box;pointer-events:none}#hq .say span{white-space:nowrap}
#hq .wait{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:#050302}#hq progress{width:min(320px,60vw);height:5px;accent-color:#eda548}
#hq .act{position:absolute;right:calc(18px + env(safe-area-inset-right));width:78px;height:78px;padding:0;background:rgba(11,7,4,.45);box-shadow:inset 0 0 0 1px #94621f;touch-action:none;font-weight:600}#hq .act.up{bottom:calc(26px + env(safe-area-inset-bottom))}#hq .act.dash{bottom:calc(96px + env(safe-area-inset-bottom));right:calc(104px + env(safe-area-inset-right))}#hq .act.on{background:rgba(255,184,120,.55)}
#hq .pad{position:absolute;width:116px;height:116px;margin:-58px;border-radius:50%;background:rgba(11,7,4,.35);pointer-events:none}#hq .pad i{position:absolute;left:50%;top:50%;width:50px;height:50px;margin:-25px;border-radius:50%;background:rgba(237,165,72,.3);box-shadow:inset 0 0 0 1px #ffd596}
#hq [hidden]{display:none!important}`;function Sg(i,t,e){let n=e?Rc(e.z0+16,e.z0-34,t)*Rc(48,34,Math.abs(i-e.cx)):0;return{open:1-n,lobby:n}}var Eg=i=>(i?["\uC67C\uCABD\uC744 \uBC00\uBA74 \uB2EC\uB9AC\uACE0","\uC624\uB978\uCABD\uC744 \uBC00\uBA74 \uB458\uB7EC\uBCF4\uAE30"]:["WASD \uB2EC\uB9AC\uAE30","\uB9C8\uC6B0\uC2A4 \uB04C\uAE30 \uB458\uB7EC\uBCF4\uAE30","\uC2A4\uD398\uC774\uC2A4 \uC810\uD504","\uC2DC\uD504\uD2B8 \uB3CC\uC9C4","U \uAE30\uCCB4\uB85C"]).map(t=>`<span>${t}</span>`).join(i?" ":" \xB7 ");async function Nv({parent:i,touch:t=!1,hour:e="day",sound:n=!0,audio:s=null,base:r="hq/",version:c="",onHold:o=()=>{},onLeave:l=()=>{}}){let h=document.createElement("div"),u=new AbortController,d=r,p=c?`?v=${c}`:"";h.id="hq",h.setAttribute("role","dialog"),h.setAttribute("aria-label","\uCC3D\uACF5 \uBCF8\uC0AC \uC55E\uB9C8\uB2F9"),h.innerHTML=`<style>${wg}</style><canvas></canvas><div class="beta">\uBCA0\uD0C0</div><p class="say" hidden></p><div class="pad" hidden><i></i></div><button class="act up" type="button" hidden>\uC810\uD504</button><button class="act dash" type="button" hidden>\uB3CC\uC9C4</button><div class="wait"><span role="status">\uBCF8\uC0AC\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC911</span><progress max="1" value="0"></progress></div><div class="bar"><button class="spot" type="button" hidden>\uB2E4\uB978 \uC790\uB9AC</button><button class="out" type="button">\uAE30\uCCB4\uB85C \uB3CC\uC544\uAC00\uAE30</button></div>`;let m=H=>h.querySelector(H),a=m("canvas"),_=m("progress"),v=m(".say"),f=m(".pad"),U=(H,X,tt,vt={})=>H.addEventListener(X,tt,{...vt,signal:u.signal}),C=null,x=null,D=null,E=null,w=null,A=0,y=!1,g=1,M=0,I=0;function P(){if(y)return null;y=!0,u.abort(),cancelAnimationFrame(A),clearTimeout(I);let H=null;if(C){H=C.getContext();try{C.setAnimationLoop(null),C.dispose()}catch{}try{C.forceContextLoss()}catch{}}return E&&E.close().catch(()=>{}),a.width=a.height=1,h.remove(),C=x=D=E=w=null,H}for(let H of["pointerdown","pointermove","pointerup","mousedown","mousemove","mouseup","touchstart","touchmove","touchend","wheel","click"])h.addEventListener(H,X=>X.stopPropagation());i.appendChild(h),o({close:P}),U(m(".out"),"click",()=>l());let R=22e6,O=0,F=H=>{O+=H,_.value=Math.min(.97,O/R)};async function V(H){let X=await fetch(d+H+p,{signal:u.signal});if(!X.ok)throw new Error(H+" "+X.status);if(!X.body){let yt=await X.arrayBuffer();return F(yt.byteLength),yt}let tt=X.body.getReader(),vt=[],mt=0;for(;;){let{done:yt,value:Et}=await tt.read();if(yt)break;vt.push(Et),mt+=Et.length,F(Et.length)}let _t=new Uint8Array(mt),Ct=0;for(let yt of vt)_t.set(yt,Ct),Ct+=yt.length;return _t.buffer}let z=async H=>new Response(new Blob([H]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer(),Q=[Promise.resolve(),Promise.resolve()],B=0,st={bytes:async H=>z(await V(H)),json:async H=>JSON.parse(new TextDecoder().decode(await z(await V(H.replace(".dat","-data.bin"))))),async pixels(H){let X=await V(H),tt=B++%Q.length,vt=Q[tt].then(async()=>{let mt=await createImageBitmap(new Blob([X],{type:H.endsWith("png")?"image/png":"image/webp"}),{colorSpaceConversion:"none",premultiplyAlpha:"none"}),_t=document.createElement("canvas");_t.width=mt.width,_t.height=mt.height;let Ct=_t.getContext("2d",{willReadFrequently:!0});Ct.drawImage(mt,0,0),mt.close();let yt=Ct.getImageData(0,0,_t.width,_t.height),Et={width:yt.width,height:yt.height,data:new Uint8Array(yt.data.buffer)};return _t.width=_t.height=0,Et});return Q[tt]=vt.catch(()=>{}),vt}},ct={x:0,y:0,up:!1,dash:!1,slow:!1},ht=new Set,W={up:!1,dash:!1},rt={id:null,x0:0,y0:0,x:0,y:0},Mt={id:null,x:0,y:0},K=[0,0],k={up:!1,dash:!1};U(window,"keydown",H=>{if(H.code==="Escape"||H.code==="KeyU"){H.repeat||l();return}ht.add(H.code),/Arrow|Space/.test(H.code)&&H.preventDefault()}),U(window,"keyup",H=>ht.delete(H.code)),U(window,"blur",()=>ht.clear()),U(a,"pointerdown",H=>{E&&E.state!=="running"&&E.resume().catch(()=>{}),a.setPointerCapture(H.pointerId),H.pointerType!=="mouse"&&H.clientX<innerWidth*.42&&rt.id===null?(Object.assign(rt,{id:H.pointerId,x0:H.clientX,y0:H.clientY,x:0,y:0}),f.hidden=!1,f.style.left=H.clientX+"px",f.style.top=H.clientY+"px",f.firstChild.style.transform=""):Mt.id===null&&Object.assign(Mt,{id:H.pointerId,x:H.clientX,y:H.clientY})}),U(a,"pointermove",H=>{if(H.pointerId===rt.id){let X=(H.clientX-rt.x0)/52,tt=(H.clientY-rt.y0)/52,vt=Math.hypot(X,tt);vt>1&&(X/=vt,tt/=vt),rt.x=X,rt.y=-tt,f.firstChild.style.transform=`translate(${X*40}px,${tt*40}px)`}else if(H.pointerId===Mt.id){let X=H.pointerType==="mouse"?.0042:.0062;K[0]-=(H.clientX-Mt.x)*X,K[1]+=(H.clientY-Mt.y)*X,Mt.x=H.clientX,Mt.y=H.clientY}});for(let H of["pointerup","pointercancel"])U(a,H,X=>{X.pointerId===rt.id&&(rt.id=null,rt.x=rt.y=0,f.hidden=!0),X.pointerId===Mt.id&&(Mt.id=null)});for(let H of["up","dash"]){let X=m(".act."+H);U(X,"pointerdown",tt=>{tt.preventDefault(),X.setPointerCapture(tt.pointerId),k[H]=!0,X.classList.add("on")});for(let tt of["pointerup","pointercancel","lostpointercapture"])U(X,tt,()=>{k[H]=!1,X.classList.remove("on")})}U(h,"contextmenu",H=>H.preventDefault());function Y(H){let X=(...yt)=>yt.some(Et=>ht.has(Et)),tt=[...navigator.getGamepads?.()||[]].find(Boolean),vt=yt=>Math.abs(yt)<.14?0:yt,mt=(X("KeyD","ArrowRight")?1:0)-(X("KeyA","ArrowLeft")?1:0)+rt.x,_t=(X("KeyW","ArrowUp")?1:0)-(X("KeyS","ArrowDown")?1:0)+rt.y;W.up=W.dash=!1,tt&&(mt+=vt(tt.axes[0]||0),_t-=vt(tt.axes[1]||0),K[0]-=vt(tt.axes[2]||0)*H*2.6,K[1]+=vt(tt.axes[3]||0)*H*1.8,W.up=!!tt.buttons[0]?.pressed,W.dash=!!tt.buttons[1]?.pressed||!!tt.buttons[7]?.pressed);let Ct=Math.hypot(mt,_t);Ct>1&&(mt/=Ct,_t/=Ct),ct.x=mt,ct.y=_t,ct.up=X("Space")||k.up||W.up,ct.dash=X("ShiftLeft","ShiftRight")||k.dash||W.dash,ct.slow=X("ControlLeft","KeyC")}let j=n&&s&&s.afoot?s:null;if(n&&!j)try{E=new(window.AudioContext||window.webkitAudioContext);let H=E.createGain();H.gain.value=.35,H.connect(E.destination),w={ac:E,bus:H,noise(X){let tt=E.createBuffer(1,E.sampleRate*2,E.sampleRate),vt=tt.getChannelData(0),mt=0;for(let _t=0;_t<vt.length;_t++){let Ct=Math.random()*2-1;mt=(mt+.02*Ct)/1.02,vt[_t]=X?mt*3.5:Ct}return tt}},E.resume().catch(()=>{})}catch{w=null}let pt=()=>{if(!C||!x)return;let H=g*Math.min(devicePixelRatio||1,x.Q.dpr);C.setPixelRatio(1),C.setSize(Math.max(2,Math.round(innerWidth*H)),Math.max(2,Math.round(innerHeight*H)),!1),x.post.size(C.domElement.width,C.domElement.height)};if(C=new Wr({canvas:a,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),C.outputColorSpace=bi,C.toneMapping=zn,C.info.autoReset=!1,U(a,"webglcontextlost",H=>{H.preventDefault(),l("\uADF8\uB798\uD53D \uBA54\uBAA8\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}),x=await Mh({renderer:C,load:st,quality:t?"low":"mid",hour:e}),y)return null;let ut=Ch(j?{rig:j.afoot,real:j.real}:{rig:()=>w}),N=await Rh({D:x,load:st,input:ct,snd:ut});if(y)return null;u.signal.addEventListener("abort",()=>ut.quiet()),D=N,D.put(...fa[e][0]),pt(),U(window,"resize",pt),m(".wait").remove(),m(".spot").hidden=!1,U(m(".spot"),"click",()=>{M=(M+1)%fa[e].length,D.put(...fa[e][M]),document.activeElement&&document.activeElement.blur()}),t&&(m(".act.up").hidden=m(".act.dash").hidden=!1),v.innerHTML=Eg(t),v.hidden=!1,I=setTimeout(()=>{v.style.opacity=0},8e3);let T=[],lt=performance.now(),Z=0,nt=0,at=0,gt=1,ot=H=>[...H].sort((X,tt)=>X-tt)[H.length>>1];function S(H){if(nt+=H,T.push(H*1e3),T.length>50&&T.shift(),nt<.9||T.length<24)return;let X=ot(T);X>23?(at=0,g>.58?(g=Math.max(.56,g*Math.min(.92,Math.sqrt(19/X))),gt=Math.max(.56,g*1.02),pt()):x.plants.reach>.4&&(x.plants.reach*=.85,x.plants.thin=Math.max(.4,x.plants.thin*.85),x.people.reach[3]*=.9,x.plants.reach<.55&&(x.grass.visible=!1)),nt=0,T.length=0):X<17.6?(at+=nt,nt=0,at>6&&g<gt*.98&&(g=Math.min(gt,g*1.08),pt(),at=0),at>40&&(gt=Math.min(1,gt*1.1),at=7)):nt=0}let b=0;function G(H){if(y)return;A=requestAnimationFrame(G);let X=(H-lt)/1e3;if(lt=H,X>.5||X<=0)return;let tt=Math.min(.05,X);Z+=tt;try{Y(tt),(K[0]||K[1])&&(D.look(K[0],K[1]),K[0]=K[1]=0);let vt=D.step(tt,innerHeight>innerWidth,innerWidth/innerHeight);j&&j.here(Sg(D.S.p.x,D.S.p.z,x.data.hall)),ut.jets(Math.min(1,D.S.jet[0]*.8+D.S.jet[1]*.3+D.S.boost*.5)),C.info.reset(),x.frame(vt,Z,tt),S(X),b=0}catch(vt){++b===1&&console.warn("hq",vt),b>20&&l("\uD654\uBA74 \uC624\uB958\uB85C \uC870\uC885\uC11D\uC73C\uB85C \uB3CC\uC544\uC654\uC2B5\uB2C8\uB2E4")}}return A=requestAnimationFrame(G),{get stats(){return x&&{tris:x.tris,calls:x.calls,memory:x.memory(),scale:g}},get walk(){return D}}}export{Eg as hints,Nv as openPlace,Sg as soundAt};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
