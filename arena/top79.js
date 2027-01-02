var Ju="169";var wg=0,wp=1,Mg=2;var T2=1,Sg=2,$o=3,Sa=0,Qs=1,Vi=2,wa=0,hl=1,Mp=2,Sp=3,Tp=4,Tg=5,lc=100,Ag=101,Eg=102,Cg=103,Rg=104,kg=200,Pg=201,Ig=202,Lg=203,Nf=204,zf=205,Dg=206,Ug=207,Ng=208,zg=209,Fg=210,Og=211,Bg=212,Vg=213,Hg=214,Ff=0,Of=1,Bf=2,pl=3,Vf=4,Hf=5,Gf=6,Wf=7,A2=0,Gg=1,Wg=2,Ma=0,Xg=1,Yg=2,Zg=3,jg=4,Jg=5,$g=6,Kg=7,Ap="attached",qg="detached",E2=300,ml=301,gl=302,Xf=303,Yf=304,rh=306,dc=1e3,uc=1001,Zf=1002,qs=1003,Qg=1004;var f1=1005;var ps=1006,nf=1007;var dr=1008;var Qo=1009,C2=1010,R2=1011,_0=1012,$u=1013,pc=1014,_o=1015,S0=1016,Ku=1017,qu=1018,xl=1020,k2=35902,P2=1021,I2=1022,Lr=1023,L2=1024,D2=1025,fl=1026,vl=1027,U2=1028,Qu=1029,N2=1030,td=1031;var ed=1033,D1=33776,U1=33777,N1=33778,z1=33779,jf=35840,Jf=35841,$f=35842,Kf=35843,qf=36196,Qf=37492,tu=37496,eu=37808,nu=37809,iu=37810,su=37811,ru=37812,ou=37813,au=37814,cu=37815,lu=37816,hu=37817,fu=37818,uu=37819,du=37820,pu=37821,F1=36492,mu=36494,gu=36495,z2=36283,xu=36284,vu=36285,yu=36286;var B1=2300,_u=2301,sf=2302,Ep=2400,Cp=2401,Rp=2402;var tx=3200,ex=3201;var F2=0,nx=1,ba="",Ir="srgb",Ea="srgb-linear",nd="display-p3",oh="display-p3-linear",V1="linear",ei="srgb",H1="rec709",G1="p3";var Jc=7680;var kp=519,ix=512,sx=513,rx=514,O2=515,ox=516,ax=517,cx=518,lx=519,Pp=35044,_c=35048;var Ip="300 es",qo=2e3,W1=2001,Ta=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ms=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,bu=180/Math.PI;function El(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ms[n&255]+Ms[n>>8&255]+Ms[n>>16&255]+Ms[n>>24&255]+"-"+Ms[t&255]+Ms[t>>8&255]+"-"+Ms[t>>16&15|64]+Ms[t>>24&255]+"-"+Ms[e&63|128]+Ms[e>>8&255]+"-"+Ms[e>>16&255]+Ms[e>>24&255]+Ms[i&255]+Ms[i>>8&255]+Ms[i>>16&255]+Ms[i>>24&255]).toLowerCase()}function Ks(n,t,e){return Math.max(t,Math.min(e,n))}function hx(n,t){return(n%t+t)%t}function of(n,t,e){return(1-e)*n+e*t}function u0(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $s(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var vn=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ks(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},en=class n{constructor(t,e,i,s,r,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],d=i[2],p=i[5],g=i[8],b=s[0],v=s[3],m=s[6],x=s[1],w=s[4],_=s[7],A=s[2],E=s[5],M=s[8];return r[0]=o*b+a*x+c*A,r[3]=o*v+a*w+c*E,r[6]=o*m+a*_+c*M,r[1]=l*b+h*x+f*A,r[4]=l*v+h*w+f*E,r[7]=l*m+h*_+f*M,r[2]=d*b+p*x+g*A,r[5]=d*v+p*w+g*E,r[8]=d*m+p*_+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,p=l*r-o*c,g=e*f+i*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=f*b,t[1]=(s*l-h*i)*b,t[2]=(a*i-s*o)*b,t[3]=d*b,t[4]=(h*e-s*c)*b,t[5]=(s*r-a*e)*b,t[6]=p*b,t[7]=(i*c-l*e)*b,t[8]=(o*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(af.makeScale(t,e)),this}rotate(t){return this.premultiply(af.makeRotation(-t)),this}translate(t,e){return this.premultiply(af.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},af=new en;function B2(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function X1(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fx(){let n=X1("canvas");return n.style.display="block",n}var Lp={};function O1(n){n in Lp||(Lp[n]=!0,console.warn(n))}function ux(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function dx(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function px(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Dp=new en().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Up=new en().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),d0={[Ea]:{transfer:V1,primaries:H1,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n,fromReference:n=>n},[Ir]:{transfer:ei,primaries:H1,luminanceCoefficients:[.2126,.7152,.0722],toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[oh]:{transfer:V1,primaries:G1,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.applyMatrix3(Up),fromReference:n=>n.applyMatrix3(Dp)},[nd]:{transfer:ei,primaries:G1,luminanceCoefficients:[.2289,.6917,.0793],toReference:n=>n.convertSRGBToLinear().applyMatrix3(Up),fromReference:n=>n.applyMatrix3(Dp).convertLinearToSRGB()}},mx=new Set([Ea,oh]),Dn={enabled:!0,_workingColorSpace:Ea,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!mx.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=d0[t].toReference,s=d0[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return d0[n].primaries},getTransfer:function(n){return n===ba?V1:d0[n].transfer},getLuminanceCoefficients:function(n,t=this._workingColorSpace){return n.fromArray(d0[t].luminanceCoefficients)}};function ul(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function cf(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $c,wu=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$c===void 0&&($c=X1("canvas")),$c.width=t.width,$c.height=t.height;let i=$c.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=$c}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=X1("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ul(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ul(e[i]/255)*255):e[i]=ul(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},gx=0,Y1=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=El(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lf(s[o].image)):r.push(lf(s[o]))}else r=lf(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function lf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xx=0,Ts=class n extends Ta{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=uc,s=uc,r=ps,o=dr,a=Lr,c=Qo,l=n.DEFAULT_ANISOTROPY,h=ba){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=El(),this.name="",this.source=new Y1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new vn(0,0),this.repeat=new vn(1,1),this.center=new vn(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new en,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==E2)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dc:t.x=t.x-Math.floor(t.x);break;case uc:t.x=t.x<0?0:1;break;case Zf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dc:t.y=t.y-Math.floor(t.y);break;case uc:t.y=t.y<0?0:1;break;case Zf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ts.DEFAULT_IMAGE=null;Ts.DEFAULT_MAPPING=E2;Ts.DEFAULT_ANISOTROPY=1;var xn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],b=c[2],v=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-b)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+b)<.1&&Math.abs(g+v)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(l+1)/2,_=(p+1)/2,A=(m+1)/2,E=(h+d)/4,M=(f+b)/4,L=(g+v)/4;return w>_&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=E/i,r=M/i):_>A?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=L/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=M/r,s=L/r),this.set(i,s,r,e),this}let x=Math.sqrt((v-g)*(v-g)+(f-b)*(f-b)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(v-g)/x,this.y=(f-b)/x,this.z=(d-h)/x,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mu=class extends Ta{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xn(0,0,t,e),this.scissorTest=!1,this.viewport=new xn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ps,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Ts(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Y1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ta=class extends Mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Z1=class extends Ts{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qs,this.minFilter=qs,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Su=class extends Ts{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qs,this.minFilter=qs,this.wrapR=uc,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Li=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],p=r[o+1],g=r[o+2],b=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=b;return}if(f!==b||c!==d||l!==p||h!==g){let v=1-a,m=c*d+l*p+h*g+f*b,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let A=Math.sqrt(w),E=Math.atan2(A,m*x);v=Math.sin(v*E)/A,a=Math.sin(a*E)/A}let _=a*x;if(c=c*v+d*_,l=l*v+p*_,h=h*v+g*_,f=f*v+b*_,v===1-a){let A=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=A,l*=A,h*=A,f*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*f+c*p-l*d,t[e+1]=c*g+h*d+l*f-a*p,t[e+2]=l*g+h*p+a*d-c*f,t[e+3]=h*g-a*f-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),f=a(r/2),d=c(i/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f+d*p*g;break;case"YZX":this._x=d*h*f+l*p*g,this._y=l*p*f+d*h*g,this._z=l*h*g-d*p*f,this._w=l*h*f-d*p*g;break;case"XZY":this._x=d*h*f-l*p*g,this._y=l*p*f-d*h*g,this._z=l*h*g+d*p*f,this._w=l*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ks(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},yt=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Np.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+c*l+o*f-a*h,this.y=i+c*h+a*l-r*f,this.z=s+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return hf.copy(this).projectOnVector(t),this.sub(hf)}reflect(t){return this.sub(hf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ks(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hf=new yt,Np=new Li,Aa=class{constructor(t=new yt(1/0,1/0,1/0),e=new yt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zr.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zr.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zr.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zr):Zr.fromBufferAttribute(r,o),Zr.applyMatrix4(t.matrixWorld),this.expandByPoint(Zr);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),u1.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),u1.copy(i.boundingBox)),u1.applyMatrix4(t.matrixWorld),this.union(u1)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zr),Zr.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(p0),d1.subVectors(this.max,p0),Kc.subVectors(t.a,p0),qc.subVectors(t.b,p0),Qc.subVectors(t.c,p0),ma.subVectors(qc,Kc),ga.subVectors(Qc,qc),nc.subVectors(Kc,Qc);let e=[0,-ma.z,ma.y,0,-ga.z,ga.y,0,-nc.z,nc.y,ma.z,0,-ma.x,ga.z,0,-ga.x,nc.z,0,-nc.x,-ma.y,ma.x,0,-ga.y,ga.x,0,-nc.y,nc.x,0];return!ff(e,Kc,qc,Qc,d1)||(e=[1,0,0,0,1,0,0,0,1],!ff(e,Kc,qc,Qc,d1))?!1:(p1.crossVectors(ma,ga),e=[p1.x,p1.y,p1.z],ff(e,Kc,qc,Qc,d1))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zr).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zr).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xo),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Xo=[new yt,new yt,new yt,new yt,new yt,new yt,new yt,new yt],Zr=new yt,u1=new Aa,Kc=new yt,qc=new yt,Qc=new yt,ma=new yt,ga=new yt,nc=new yt,p0=new yt,d1=new yt,p1=new yt,ic=new yt;function ff(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ic.fromArray(n,r);let a=s.x*Math.abs(ic.x)+s.y*Math.abs(ic.y)+s.z*Math.abs(ic.z),c=t.dot(ic),l=e.dot(ic),h=i.dot(ic);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var vx=new Aa,m0=new yt,uf=new yt,ea=class{constructor(t=new yt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;m0.subVectors(t,this.center);let e=m0.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(m0,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(uf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(m0.copy(t.center).add(uf)),this.expandByPoint(m0.copy(t.center).sub(uf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yo=new yt,df=new yt,m1=new yt,xa=new yt,pf=new yt,g1=new yt,mf=new yt,j1=class{constructor(t=new yt,e=new yt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yo)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yo.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yo.copy(this.origin).addScaledVector(this.direction,e),Yo.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){df.copy(t).add(e).multiplyScalar(.5),m1.copy(e).sub(t).normalize(),xa.copy(this.origin).sub(df);let r=t.distanceTo(e)*.5,o=-this.direction.dot(m1),a=xa.dot(this.direction),c=-xa.dot(m1),l=xa.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*c-a,d=o*a-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let b=1/h;f*=b,d*=b,p=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(df).addScaledVector(m1,d),p}intersectSphere(t,e){Yo.subVectors(t.center,this.origin);let i=Yo.dot(this.direction),s=Yo.dot(Yo)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Yo)!==null}intersectTriangle(t,e,i,s,r){pf.subVectors(e,t),g1.subVectors(i,t),mf.crossVectors(pf,g1);let o=this.direction.dot(mf),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;xa.subVectors(this.origin,t);let c=a*this.direction.dot(g1.crossVectors(xa,g1));if(c<0)return null;let l=a*this.direction.dot(pf.cross(xa));if(l<0||c+l>o)return null;let h=-a*xa.dot(mf);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mn=class n{constructor(t,e,i,s,r,o,a,c,l,h,f,d,p,g,b,v){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,f,d,p,g,b,v)}set(t,e,i,s,r,o,a,c,l,h,f,d,p,g,b,v){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=p,m[7]=g,m[11]=b,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/tl.setFromMatrixColumn(t,0).length(),r=1/tl.setFromMatrixColumn(t,1).length(),o=1/tl.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=p+g*l,e[5]=d-b*l,e[9]=-a*c,e[2]=b-d*l,e[6]=g+p*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,g=l*h,b=l*f;e[0]=d+b*a,e[4]=g*a-p,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=b+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,g=l*h,b=l*f;e[0]=d-b*a,e[4]=-o*f,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=b-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=a*h,b=a*f;e[0]=c*h,e[4]=g*l-p,e[8]=d*l+b,e[1]=c*f,e[5]=b*l+d,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=b-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*f+g,e[10]=d-b*f}else if(t.order==="XZY"){let d=o*c,p=o*l,g=a*c,b=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+b,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=a*h,e[10]=b*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yx,t,_x)}lookAt(t,e,i){let s=this.elements;return hr.subVectors(t,e),hr.lengthSq()===0&&(hr.z=1),hr.normalize(),va.crossVectors(i,hr),va.lengthSq()===0&&(Math.abs(i.z)===1?hr.x+=1e-4:hr.z+=1e-4,hr.normalize(),va.crossVectors(i,hr)),va.normalize(),x1.crossVectors(hr,va),s[0]=va.x,s[4]=x1.x,s[8]=hr.x,s[1]=va.y,s[5]=x1.y,s[9]=hr.y,s[2]=va.z,s[6]=x1.z,s[10]=hr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],d=i[9],p=i[13],g=i[2],b=i[6],v=i[10],m=i[14],x=i[3],w=i[7],_=i[11],A=i[15],E=s[0],M=s[4],L=s[8],F=s[12],u=s[1],y=s[5],C=s[9],S=s[13],P=s[2],N=s[6],k=s[10],I=s[14],T=s[3],G=s[7],B=s[11],W=s[15];return r[0]=o*E+a*u+c*P+l*T,r[4]=o*M+a*y+c*N+l*G,r[8]=o*L+a*C+c*k+l*B,r[12]=o*F+a*S+c*I+l*W,r[1]=h*E+f*u+d*P+p*T,r[5]=h*M+f*y+d*N+p*G,r[9]=h*L+f*C+d*k+p*B,r[13]=h*F+f*S+d*I+p*W,r[2]=g*E+b*u+v*P+m*T,r[6]=g*M+b*y+v*N+m*G,r[10]=g*L+b*C+v*k+m*B,r[14]=g*F+b*S+v*I+m*W,r[3]=x*E+w*u+_*P+A*T,r[7]=x*M+w*y+_*N+A*G,r[11]=x*L+w*C+_*k+A*B,r[15]=x*F+w*S+_*I+A*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],b=t[7],v=t[11],m=t[15];return g*(+r*c*f-s*l*f-r*a*d+i*l*d+s*a*p-i*c*p)+b*(+e*c*p-e*l*d+r*o*d-s*o*p+s*l*h-r*c*h)+v*(+e*l*f-e*a*p-r*o*f+i*o*p+r*a*h-i*l*h)+m*(-s*a*h-e*c*f+e*a*d+s*o*f-i*o*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],b=t[13],v=t[14],m=t[15],x=f*v*l-b*d*l+b*c*p-a*v*p-f*c*m+a*d*m,w=g*d*l-h*v*l-g*c*p+o*v*p+h*c*m-o*d*m,_=h*b*l-g*f*l+g*a*p-o*b*p-h*a*m+o*f*m,A=g*f*c-h*b*c-g*a*d+o*b*d+h*a*v-o*f*v,E=e*x+i*w+s*_+r*A;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/E;return t[0]=x*M,t[1]=(b*d*r-f*v*r-b*s*p+i*v*p+f*s*m-i*d*m)*M,t[2]=(a*v*r-b*c*r+b*s*l-i*v*l-a*s*m+i*c*m)*M,t[3]=(f*c*r-a*d*r-f*s*l+i*d*l+a*s*p-i*c*p)*M,t[4]=w*M,t[5]=(h*v*r-g*d*r+g*s*p-e*v*p-h*s*m+e*d*m)*M,t[6]=(g*c*r-o*v*r-g*s*l+e*v*l+o*s*m-e*c*m)*M,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*p+e*c*p)*M,t[8]=_*M,t[9]=(g*f*r-h*b*r-g*i*p+e*b*p+h*i*m-e*f*m)*M,t[10]=(o*b*r-g*a*r+g*i*l-e*b*l-o*i*m+e*a*m)*M,t[11]=(h*a*r-o*f*r-h*i*l+e*f*l+o*i*p-e*a*p)*M,t[12]=A*M,t[13]=(h*b*s-g*f*s+g*i*d-e*b*d-h*i*v+e*f*v)*M,t[14]=(g*a*s-o*b*s-g*i*c+e*b*c+o*i*v-e*a*v)*M,t[15]=(o*f*s-h*a*s+h*i*c-e*f*c-o*i*d+e*a*d)*M,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,p=r*h,g=r*f,b=o*h,v=o*f,m=a*f,x=c*l,w=c*h,_=c*f,A=i.x,E=i.y,M=i.z;return s[0]=(1-(b+m))*A,s[1]=(p+_)*A,s[2]=(g-w)*A,s[3]=0,s[4]=(p-_)*E,s[5]=(1-(d+m))*E,s[6]=(v+x)*E,s[7]=0,s[8]=(g+w)*M,s[9]=(v-x)*M,s[10]=(1-(d+b))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=tl.set(s[0],s[1],s[2]).length(),o=tl.set(s[4],s[5],s[6]).length(),a=tl.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jr.copy(this);let l=1/r,h=1/o,f=1/a;return jr.elements[0]*=l,jr.elements[1]*=l,jr.elements[2]*=l,jr.elements[4]*=h,jr.elements[5]*=h,jr.elements[6]*=h,jr.elements[8]*=f,jr.elements[9]*=f,jr.elements[10]*=f,e.setFromRotationMatrix(jr),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qo){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,g;if(a===qo)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===W1)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qo){let c=this.elements,l=1/(e-t),h=1/(i-s),f=1/(o-r),d=(e+t)*l,p=(i+s)*h,g,b;if(a===qo)g=(o+r)*f,b=-2*f;else if(a===W1)g=r*f,b=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=b,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},tl=new yt,jr=new Mn,yx=new yt(0,0,0),_x=new yt(1,1,1),va=new yt,x1=new yt,hr=new yt,zp=new Mn,Fp=new Li,Vs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ks(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ks(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ks(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ks(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ks(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ks(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return zp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vs.DEFAULT_ORDER="XYZ";var J1=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bx=0,Op=new yt,el=new Li,Zo=new Mn,v1=new yt,g0=new yt,wx=new yt,Mx=new Li,Bp=new yt(1,0,0),Vp=new yt(0,1,0),Hp=new yt(0,0,1),Gp={type:"added"},Sx={type:"removed"},nl={type:"childadded",child:null},gf={type:"childremoved",child:null},Hs=class n extends Ta{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=El(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new yt,e=new Vs,i=new Li,s=new yt(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mn},normalMatrix:{value:new en}}),this.matrix=new Mn,this.matrixWorld=new Mn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new J1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return el.setFromAxisAngle(t,e),this.quaternion.multiply(el),this}rotateOnWorldAxis(t,e){return el.setFromAxisAngle(t,e),this.quaternion.premultiply(el),this}rotateX(t){return this.rotateOnAxis(Bp,t)}rotateY(t){return this.rotateOnAxis(Vp,t)}rotateZ(t){return this.rotateOnAxis(Hp,t)}translateOnAxis(t,e){return Op.copy(t).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bp,t)}translateY(t){return this.translateOnAxis(Vp,t)}translateZ(t){return this.translateOnAxis(Hp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zo.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?v1.copy(t):v1.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),g0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zo.lookAt(g0,v1,this.up):Zo.lookAt(v1,g0,this.up),this.quaternion.setFromRotationMatrix(Zo),s&&(Zo.extractRotation(s.matrixWorld),el.setFromRotationMatrix(Zo),this.quaternion.premultiply(el.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gp),nl.child=t,this.dispatchEvent(nl),nl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sx),gf.child=t,this.dispatchEvent(gf),gf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zo.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zo.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zo),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gp),nl.child=t,this.dispatchEvent(nl),nl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g0,t,wx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(g0,Mx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Hs.DEFAULT_UP=new yt(0,1,0);Hs.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hs.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jr=new yt,jo=new yt,xf=new yt,Jo=new yt,il=new yt,sl=new yt,Wp=new yt,vf=new yt,yf=new yt,_f=new yt,bf=new xn,wf=new xn,Mf=new xn,hc=class n{constructor(t=new yt,e=new yt,i=new yt){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jr.subVectors(t,e),s.cross(Jr);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jr.subVectors(s,e),jo.subVectors(i,e),xf.subVectors(t,e);let o=Jr.dot(Jr),a=Jr.dot(jo),c=Jr.dot(xf),l=jo.dot(jo),h=jo.dot(xf),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Jo)===null?!1:Jo.x>=0&&Jo.y>=0&&Jo.x+Jo.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Jo)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jo.x),c.addScaledVector(o,Jo.y),c.addScaledVector(a,Jo.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return bf.setScalar(0),wf.setScalar(0),Mf.setScalar(0),bf.fromBufferAttribute(t,e),wf.fromBufferAttribute(t,i),Mf.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(bf,r.x),o.addScaledVector(wf,r.y),o.addScaledVector(Mf,r.z),o}static isFrontFacing(t,e,i,s){return Jr.subVectors(i,e),jo.subVectors(t,e),Jr.cross(jo).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jr.subVectors(this.c,this.b),jo.subVectors(this.a,this.b),Jr.cross(jo).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;il.subVectors(s,i),sl.subVectors(r,i),vf.subVectors(t,i);let c=il.dot(vf),l=sl.dot(vf);if(c<=0&&l<=0)return e.copy(i);yf.subVectors(t,s);let h=il.dot(yf),f=sl.dot(yf);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(il,o);_f.subVectors(t,r);let p=il.dot(_f),g=sl.dot(_f);if(g>=0&&p<=g)return e.copy(r);let b=p*l-c*g;if(b<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(sl,a);let v=h*g-p*f;if(v<=0&&f-h>=0&&p-g>=0)return Wp.subVectors(r,s),a=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Wp,a);let m=1/(v+b+d);return o=b*m,a=d*m,e.copy(i).addScaledVector(il,o).addScaledVector(sl,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},V2={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ya={h:0,s:0,l:0},y1={h:0,s:0,l:0};function Sf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ze=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ir){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Dn.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Dn.workingColorSpace){return this.r=t,this.g=e,this.b=i,Dn.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Dn.workingColorSpace){if(t=hx(t,1),e=Ks(e,0,1),i=Ks(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Sf(o,r,t+1/3),this.g=Sf(o,r,t),this.b=Sf(o,r,t-1/3)}return Dn.toWorkingColorSpace(this,s),this}setStyle(t,e=Ir){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ir){let i=V2[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ul(t.r),this.g=ul(t.g),this.b=ul(t.b),this}copyLinearToSRGB(t){return this.r=cf(t.r),this.g=cf(t.g),this.b=cf(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ir){return Dn.fromWorkingColorSpace(Ss.copy(this),t),Math.round(Ks(Ss.r*255,0,255))*65536+Math.round(Ks(Ss.g*255,0,255))*256+Math.round(Ks(Ss.b*255,0,255))}getHexString(t=Ir){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Dn.workingColorSpace){Dn.fromWorkingColorSpace(Ss.copy(this),e);let i=Ss.r,s=Ss.g,r=Ss.b,o=Math.max(i,s,r),a=Math.min(i,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-i)/f+2;break;case r:c=(i-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Dn.workingColorSpace){return Dn.fromWorkingColorSpace(Ss.copy(this),e),t.r=Ss.r,t.g=Ss.g,t.b=Ss.b,t}getStyle(t=Ir){Dn.fromWorkingColorSpace(Ss.copy(this),t);let e=Ss.r,i=Ss.g,s=Ss.b;return t!==Ir?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ya),this.setHSL(ya.h+t,ya.s+e,ya.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ya),t.getHSL(y1);let i=of(ya.h,y1.h,e),s=of(ya.s,y1.s,e),r=of(ya.l,y1.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ss=new ze;ze.NAMES=V2;var Tx=0,mc=class extends Ta{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=El(),this.name="",this.type="Material",this.blending=hl,this.side=Sa,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nf,this.blendDst=zf,this.blendEquation=lc,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=pl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jc,this.stencilZFail=Jc,this.stencilZPass=Jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==hl&&(i.blending=this.blending),this.side!==Sa&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nf&&(i.blendSrc=this.blendSrc),this.blendDst!==zf&&(i.blendDst=this.blendDst),this.blendEquation!==lc&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==pl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Jc&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Jc&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Jc&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dr=class extends mc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.combine=A2,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ii=new yt,_1=new vn,ni=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Pp,this.updateRanges=[],this.gpuType=_o,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)_1.fromBufferAttribute(this,e),_1.applyMatrix3(t),this.setXY(e,_1.x,_1.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix3(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix4(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyNormalMatrix(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.transformDirection(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=u0(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$s(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=u0(e,this.array)),e}setX(t,e){return this.normalized&&(e=$s(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=u0(e,this.array)),e}setY(t,e){return this.normalized&&(e=$s(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=u0(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$s(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=u0(e,this.array)),e}setW(t,e){return this.normalized&&(e=$s(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$s(e,this.array),i=$s(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$s(e,this.array),i=$s(i,this.array),s=$s(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$s(e,this.array),i=$s(i,this.array),s=$s(s,this.array),r=$s(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pp&&(t.usage=this.usage),t}};var yl=class extends ni{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var $1=class extends ni{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var rn=class extends ni{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ax=0,Pr=new Mn,Tf=new Hs,rl=new yt,fr=new Aa,x0=new Aa,ts=new yt,ii=class n extends Ta{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=El(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B2(t)?$1:yl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new en().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Pr.makeRotationFromQuaternion(t),this.applyMatrix4(Pr),this}rotateX(t){return Pr.makeRotationX(t),this.applyMatrix4(Pr),this}rotateY(t){return Pr.makeRotationY(t),this.applyMatrix4(Pr),this}rotateZ(t){return Pr.makeRotationZ(t),this.applyMatrix4(Pr),this}translate(t,e,i){return Pr.makeTranslation(t,e,i),this.applyMatrix4(Pr),this}scale(t,e,i){return Pr.makeScale(t,e,i),this.applyMatrix4(Pr),this}lookAt(t){return Tf.lookAt(t),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rl).negate(),this.translate(rl.x,rl.y,rl.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new rn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Aa);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new yt(-1/0,-1/0,-1/0),new yt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];fr.setFromBufferAttribute(r),this.morphTargetsRelative?(ts.addVectors(this.boundingBox.min,fr.min),this.boundingBox.expandByPoint(ts),ts.addVectors(this.boundingBox.max,fr.max),this.boundingBox.expandByPoint(ts)):(this.boundingBox.expandByPoint(fr.min),this.boundingBox.expandByPoint(fr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ea);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new yt,1/0);return}if(t){let i=this.boundingSphere.center;if(fr.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];x0.setFromBufferAttribute(a),this.morphTargetsRelative?(ts.addVectors(fr.min,x0.min),fr.expandByPoint(ts),ts.addVectors(fr.max,x0.max),fr.expandByPoint(ts)):(fr.expandByPoint(x0.min),fr.expandByPoint(x0.max))}fr.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ts.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ts));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ts.fromBufferAttribute(a,l),c&&(rl.fromBufferAttribute(t,l),ts.add(rl)),s=Math.max(s,i.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<i.count;L++)a[L]=new yt,c[L]=new yt;let l=new yt,h=new yt,f=new yt,d=new vn,p=new vn,g=new vn,b=new yt,v=new yt;function m(L,F,u){l.fromBufferAttribute(i,L),h.fromBufferAttribute(i,F),f.fromBufferAttribute(i,u),d.fromBufferAttribute(r,L),p.fromBufferAttribute(r,F),g.fromBufferAttribute(r,u),h.sub(l),f.sub(l),p.sub(d),g.sub(d);let y=1/(p.x*g.y-g.x*p.y);isFinite(y)&&(b.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(y),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(y),a[L].add(b),a[F].add(b),a[u].add(b),c[L].add(v),c[F].add(v),c[u].add(v))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let L=0,F=x.length;L<F;++L){let u=x[L],y=u.start,C=u.count;for(let S=y,P=y+C;S<P;S+=3)m(t.getX(S+0),t.getX(S+1),t.getX(S+2))}let w=new yt,_=new yt,A=new yt,E=new yt;function M(L){A.fromBufferAttribute(s,L),E.copy(A);let F=a[L];w.copy(F),w.sub(A.multiplyScalar(A.dot(F))).normalize(),_.crossVectors(E,F);let y=_.dot(c[L])<0?-1:1;o.setXYZW(L,w.x,w.y,w.z,y)}for(let L=0,F=x.length;L<F;++L){let u=x[L],y=u.start,C=u.count;for(let S=y,P=y+C;S<P;S+=3)M(t.getX(S+0)),M(t.getX(S+1)),M(t.getX(S+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new yt,r=new yt,o=new yt,a=new yt,c=new yt,l=new yt,h=new yt,f=new yt;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),b=t.getX(d+1),v=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),o.fromBufferAttribute(e,v),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,b),l.fromBufferAttribute(i,v),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(b,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ts.fromBufferAttribute(t,e),ts.normalize(),t.setXYZ(e,ts.x,ts.y,ts.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h),p=0,g=0;for(let b=0,v=c.length;b<v;b++){a.isInterleavedBufferAttribute?p=c[b]*a.data.stride+a.offset:p=c[b]*h;for(let m=0;m<h;m++)d[g++]=l[p++]}return new ni(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){let d=l[h],p=t(d,i);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){let p=l[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new Mn,sc=new j1,b1=new ea,Yp=new yt,w1=new yt,M1=new yt,S1=new yt,Af=new yt,T1=new yt,Zp=new yt,A1=new yt,Cn=class extends Hs{constructor(t=new ii,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){T1.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],f=r[c];h!==0&&(Af.fromBufferAttribute(f,t),o?T1.addScaledVector(Af,h):T1.addScaledVector(Af.sub(e),h))}e.add(T1)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),b1.copy(i.boundingSphere),b1.applyMatrix4(r),sc.copy(t.ray).recast(t.near),!(b1.containsPoint(sc.origin)===!1&&(sc.intersectSphere(b1,Yp)===null||sc.origin.distanceToSquared(Yp)>(t.far-t.near)**2))&&(Xp.copy(r).invert(),sc.copy(t.ray).applyMatrix4(Xp),!(i.boundingBox!==null&&sc.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sc)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let v=d[g],m=o[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let _=x,A=w;_<A;_+=3){let E=a.getX(_),M=a.getX(_+1),L=a.getX(_+2);s=E1(this,m,t,i,l,h,f,E,M,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(a.count,p.start+p.count);for(let v=g,m=b;v<m;v+=3){let x=a.getX(v),w=a.getX(v+1),_=a.getX(v+2);s=E1(this,o,t,i,l,h,f,x,w,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,b=d.length;g<b;g++){let v=d[g],m=o[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let _=x,A=w;_<A;_+=3){let E=_,M=_+1,L=_+2;s=E1(this,m,t,i,l,h,f,E,M,L),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let v=g,m=b;v<m;v+=3){let x=v,w=v+1,_=v+2;s=E1(this,o,t,i,l,h,f,x,w,_),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Ex(n,t,e,i,s,r,o,a){let c;if(t.side===Qs?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Sa,a),c===null)return null;A1.copy(a),A1.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(A1);return l<e.near||l>e.far?null:{distance:l,point:A1.clone(),object:n}}function E1(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,w1),n.getVertexPosition(c,M1),n.getVertexPosition(l,S1);let h=Ex(n,t,e,i,w1,M1,S1,Zp);if(h){let f=new yt;hc.getBarycoord(Zp,w1,M1,S1,f),s&&(h.uv=hc.getInterpolatedAttribute(s,a,c,l,f,new vn)),r&&(h.uv1=hc.getInterpolatedAttribute(r,a,c,l,f,new vn)),o&&(h.normal=hc.getInterpolatedAttribute(o,a,c,l,f,new yt),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new yt,materialIndex:0};hc.getNormal(w1,M1,S1,d.normal),h.face=d,h.barycoord=f}return h}var b0=class n extends ii{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new rn(l,3)),this.setAttribute("normal",new rn(h,3)),this.setAttribute("uv",new rn(f,2));function g(b,v,m,x,w,_,A,E,M,L,F){let u=_/M,y=A/L,C=_/2,S=A/2,P=E/2,N=M+1,k=L+1,I=0,T=0,G=new yt;for(let B=0;B<k;B++){let W=B*y-S;for(let X=0;X<N;X++){let q=X*u-C;G[b]=q*x,G[v]=W*w,G[m]=P,l.push(G.x,G.y,G.z),G[b]=0,G[v]=0,G[m]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(X/M),f.push(1-B/L),I+=1}}for(let B=0;B<L;B++)for(let W=0;W<M;W++){let X=d+W+N*B,q=d+W+N*(B+1),O=d+(W+1)+N*(B+1),J=d+(W+1)+N*B;c.push(X,q,J),c.push(q,O,J),T+=6}a.addGroup(p,T,F),p+=T,d+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _l(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Bs(n){let t={};for(let e=0;e<n.length;e++){let i=_l(n[e]);for(let s in i)t[s]=i[s]}return t}function Cx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function H2(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dn.workingColorSpace}var Rx={clone:_l,merge:Bs},kx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Px=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ur=class extends mc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kx,this.fragmentShader=Px,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_l(t.uniforms),this.uniformsGroups=Cx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},K1=class extends Hs{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mn,this.projectionMatrix=new Mn,this.projectionMatrixInverse=new Mn,this.coordinateSystem=qo}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_a=new yt,jp=new vn,Jp=new vn,ur=class extends K1{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=bu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return bu*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_a.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_a.x,_a.y).multiplyScalar(-t/_a.z),_a.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_a.x,_a.y).multiplyScalar(-t/_a.z)}getViewSize(t,e){return this.getViewBounds(t,jp,Jp),e.subVectors(Jp,jp)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(rf*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ol=-90,al=1,Tu=class extends Hs{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ur(ol,al,t,e);s.layers=this.layers,this.add(s);let r=new ur(ol,al,t,e);r.layers=this.layers,this.add(r);let o=new ur(ol,al,t,e);o.layers=this.layers,this.add(o);let a=new ur(ol,al,t,e);a.layers=this.layers,this.add(a);let c=new ur(ol,al,t,e);c.layers=this.layers,this.add(c);let l=new ur(ol,al,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===qo)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===W1)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=b,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},q1=class extends Ts{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ml,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Au=class extends ta{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new q1(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ps}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new b0(5,5,5),r=new Ur({name:"CubemapFromEquirect",uniforms:_l(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qs,blending:wa});r.uniforms.tEquirect.value=e;let o=new Cn(s,r),a=e.minFilter;return e.minFilter===dr&&(e.minFilter=ps),new Tu(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ef=new yt,Ix=new yt,Lx=new en,Ko=class{constructor(t=new yt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ef.subVectors(i,e).cross(Ix.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ef),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Lx.getNormalMatrix(t),s=this.coplanarPoint(Ef).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rc=new ea,C1=new yt,Q1=class{constructor(t=new Ko,e=new Ko,i=new Ko,s=new Ko,r=new Ko,o=new Ko){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qo){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],f=s[6],d=s[7],p=s[8],g=s[9],b=s[10],v=s[11],m=s[12],x=s[13],w=s[14],_=s[15];if(i[0].setComponents(c-r,d-l,v-p,_-m).normalize(),i[1].setComponents(c+r,d+l,v+p,_+m).normalize(),i[2].setComponents(c+o,d+h,v+g,_+x).normalize(),i[3].setComponents(c-o,d-h,v-g,_-x).normalize(),i[4].setComponents(c-a,d-f,v-b,_-w).normalize(),e===qo)i[5].setComponents(c+a,d+f,v+b,_+w).normalize();else if(e===W1)i[5].setComponents(a,f,b,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rc.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rc.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rc)}intersectsSprite(t){return rc.center.set(0,0,0),rc.radius=.7071067811865476,rc.applyMatrix4(t.matrixWorld),this.intersectsSphere(rc)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(C1.x=s.normal.x>0?t.max.x:t.min.x,C1.y=s.normal.y>0?t.max.y:t.min.y,C1.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(C1)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function G2(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Dx(n){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){let g=f[d],b=f[p];b.start<=g.start+g.count+1?g.count=Math.max(g.count,b.start+b.count-g.start):(++d,f[d]=b)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){let b=f[p];n.bufferSubData(l,b.start*h.BYTES_PER_ELEMENT,h,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bl=class n extends ii{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,f=t/a,d=e/c,p=[],g=[],b=[],v=[];for(let m=0;m<h;m++){let x=m*d-o;for(let w=0;w<l;w++){let _=w*f-r;g.push(_,-x,0),b.push(0,0,1),v.push(w/a),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){let w=x+l*m,_=x+l*(m+1),A=x+1+l*(m+1),E=x+1+l*m;p.push(w,_,E),p.push(_,A,E)}this.setIndex(p),this.setAttribute("position",new rn(g,3)),this.setAttribute("normal",new rn(b,3)),this.setAttribute("uv",new rn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ux=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ox=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Hx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gx=`#ifdef USE_BATCHING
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
#endif`,Wx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jx=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t5=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n5=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i5=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s5=`#define PI 3.141592653589793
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
} // validated`,r5=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,o5=`vec3 transformedNormal = objectNormal;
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
#endif`,a5=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,c5=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l5=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h5=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f5="gl_FragColor = linearToOutputTexel( gl_FragColor );",u5=`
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
}`,d5=`#ifdef USE_ENVMAP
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
#endif`,p5=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m5=`#ifdef USE_ENVMAP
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
#endif`,g5=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,x5=`#ifdef USE_ENVMAP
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
#endif`,v5=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y5=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_5=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b5=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w5=`#ifdef USE_GRADIENTMAP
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
}`,M5=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S5=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,A5=`uniform bool receiveShadow;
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
#endif`,E5=`#ifdef USE_ENVMAP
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
#endif`,C5=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,R5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,k5=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P5=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I5=`PhysicalMaterial material;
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
#endif`,L5=`struct PhysicalMaterial {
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
}`,D5=`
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
#endif`,U5=`#if defined( RE_IndirectDiffuse )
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
#endif`,N5=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,z5=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F5=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O5=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B5=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,V5=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,H5=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G5=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W5=`#if defined( USE_POINTS_UV )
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
#endif`,X5=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Y5=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Z5=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j5=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,J5=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$5=`#ifdef USE_MORPHTARGETS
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
#endif`,K5=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q5=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q5=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e6=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n6=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i6=`#ifdef USE_NORMALMAP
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
#endif`,s6=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r6=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o6=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a6=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c6=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l6=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h6=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f6=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u6=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d6=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p6=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m6=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x6=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v6=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y6=`float getShadowMask() {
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
}`,_6=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b6=`#ifdef USE_SKINNING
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
#endif`,w6=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M6=`#ifdef USE_SKINNING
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
#endif`,S6=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T6=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A6=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E6=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C6=`#ifdef USE_TRANSMISSION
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
#endif`,R6=`#ifdef USE_TRANSMISSION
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
#endif`,k6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I6=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L6=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D6=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U6=`uniform sampler2D t2D;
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
}`,N6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z6=`#ifdef ENVMAP_TYPE_CUBE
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
}`,F6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O6=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B6=`#include <common>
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
}`,V6=`#if DEPTH_PACKING == 3200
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
}`,H6=`#define DISTANCE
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
}`,G6=`#define DISTANCE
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
}`,W6=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X6=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y6=`uniform float scale;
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
}`,Z6=`uniform vec3 diffuse;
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
}`,j6=`#include <common>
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
}`,J6=`uniform vec3 diffuse;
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
}`,$6=`#define LAMBERT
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
}`,K6=`#define LAMBERT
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
}`,q6=`#define MATCAP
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
}`,Q6=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,ov=`#define TOON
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
}`,av=`#define TOON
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
}`,cv=`uniform float size;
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
}`,lv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,fv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,tn={alphahash_fragment:Ux,alphahash_pars_fragment:Nx,alphamap_fragment:zx,alphamap_pars_fragment:Fx,alphatest_fragment:Ox,alphatest_pars_fragment:Bx,aomap_fragment:Vx,aomap_pars_fragment:Hx,batching_pars_vertex:Gx,batching_vertex:Wx,begin_vertex:Xx,beginnormal_vertex:Yx,bsdfs:Zx,iridescence_fragment:jx,bumpmap_pars_fragment:Jx,clipping_planes_fragment:$x,clipping_planes_pars_fragment:Kx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:Qx,color_fragment:t5,color_pars_fragment:e5,color_pars_vertex:n5,color_vertex:i5,common:s5,cube_uv_reflection_fragment:r5,defaultnormal_vertex:o5,displacementmap_pars_vertex:a5,displacementmap_vertex:c5,emissivemap_fragment:l5,emissivemap_pars_fragment:h5,colorspace_fragment:f5,colorspace_pars_fragment:u5,envmap_fragment:d5,envmap_common_pars_fragment:p5,envmap_pars_fragment:m5,envmap_pars_vertex:g5,envmap_physical_pars_fragment:E5,envmap_vertex:x5,fog_vertex:v5,fog_pars_vertex:y5,fog_fragment:_5,fog_pars_fragment:b5,gradientmap_pars_fragment:w5,lightmap_pars_fragment:M5,lights_lambert_fragment:S5,lights_lambert_pars_fragment:T5,lights_pars_begin:A5,lights_toon_fragment:C5,lights_toon_pars_fragment:R5,lights_phong_fragment:k5,lights_phong_pars_fragment:P5,lights_physical_fragment:I5,lights_physical_pars_fragment:L5,lights_fragment_begin:D5,lights_fragment_maps:U5,lights_fragment_end:N5,logdepthbuf_fragment:z5,logdepthbuf_pars_fragment:F5,logdepthbuf_pars_vertex:O5,logdepthbuf_vertex:B5,map_fragment:V5,map_pars_fragment:H5,map_particle_fragment:G5,map_particle_pars_fragment:W5,metalnessmap_fragment:X5,metalnessmap_pars_fragment:Y5,morphinstance_vertex:Z5,morphcolor_vertex:j5,morphnormal_vertex:J5,morphtarget_pars_vertex:$5,morphtarget_vertex:K5,normal_fragment_begin:q5,normal_fragment_maps:Q5,normal_pars_fragment:t6,normal_pars_vertex:e6,normal_vertex:n6,normalmap_pars_fragment:i6,clearcoat_normal_fragment_begin:s6,clearcoat_normal_fragment_maps:r6,clearcoat_pars_fragment:o6,iridescence_pars_fragment:a6,opaque_fragment:c6,packing:l6,premultiplied_alpha_fragment:h6,project_vertex:f6,dithering_fragment:u6,dithering_pars_fragment:d6,roughnessmap_fragment:p6,roughnessmap_pars_fragment:m6,shadowmap_pars_fragment:g6,shadowmap_pars_vertex:x6,shadowmap_vertex:v6,shadowmask_pars_fragment:y6,skinbase_vertex:_6,skinning_pars_vertex:b6,skinning_vertex:w6,skinnormal_vertex:M6,specularmap_fragment:S6,specularmap_pars_fragment:T6,tonemapping_fragment:A6,tonemapping_pars_fragment:E6,transmission_fragment:C6,transmission_pars_fragment:R6,uv_pars_fragment:k6,uv_pars_vertex:P6,uv_vertex:I6,worldpos_vertex:L6,background_vert:D6,background_frag:U6,backgroundCube_vert:N6,backgroundCube_frag:z6,cube_vert:F6,cube_frag:O6,depth_vert:B6,depth_frag:V6,distanceRGBA_vert:H6,distanceRGBA_frag:G6,equirect_vert:W6,equirect_frag:X6,linedashed_vert:Y6,linedashed_frag:Z6,meshbasic_vert:j6,meshbasic_frag:J6,meshlambert_vert:$6,meshlambert_frag:K6,meshmatcap_vert:q6,meshmatcap_frag:Q6,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:ov,meshtoon_frag:av,points_vert:cv,points_frag:lv,shadow_vert:hv,shadow_frag:fv,sprite_vert:uv,sprite_frag:dv},de={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new en},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new en}},envmap:{envMap:{value:null},envMapRotation:{value:new en},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new en}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new en}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new en},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new en},normalScale:{value:new vn(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new en},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new en}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new en}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new en}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0},uvTransform:{value:new en}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new vn(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new en},alphaMap:{value:null},alphaMapTransform:{value:new en},alphaTest:{value:0}}},yo={basic:{uniforms:Bs([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:tn.meshbasic_vert,fragmentShader:tn.meshbasic_frag},lambert:{uniforms:Bs([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)}}]),vertexShader:tn.meshlambert_vert,fragmentShader:tn.meshlambert_frag},phong:{uniforms:Bs([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:tn.meshphong_vert,fragmentShader:tn.meshphong_frag},standard:{uniforms:Bs([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag},toon:{uniforms:Bs([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new ze(0)}}]),vertexShader:tn.meshtoon_vert,fragmentShader:tn.meshtoon_frag},matcap:{uniforms:Bs([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:tn.meshmatcap_vert,fragmentShader:tn.meshmatcap_frag},points:{uniforms:Bs([de.points,de.fog]),vertexShader:tn.points_vert,fragmentShader:tn.points_frag},dashed:{uniforms:Bs([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tn.linedashed_vert,fragmentShader:tn.linedashed_frag},depth:{uniforms:Bs([de.common,de.displacementmap]),vertexShader:tn.depth_vert,fragmentShader:tn.depth_frag},normal:{uniforms:Bs([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:tn.meshnormal_vert,fragmentShader:tn.meshnormal_frag},sprite:{uniforms:Bs([de.sprite,de.fog]),vertexShader:tn.sprite_vert,fragmentShader:tn.sprite_frag},background:{uniforms:{uvTransform:{value:new en},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tn.background_vert,fragmentShader:tn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new en}},vertexShader:tn.backgroundCube_vert,fragmentShader:tn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tn.cube_vert,fragmentShader:tn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tn.equirect_vert,fragmentShader:tn.equirect_frag},distanceRGBA:{uniforms:Bs([de.common,de.displacementmap,{referencePosition:{value:new yt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tn.distanceRGBA_vert,fragmentShader:tn.distanceRGBA_frag},shadow:{uniforms:Bs([de.lights,de.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:tn.shadow_vert,fragmentShader:tn.shadow_frag}};yo.physical={uniforms:Bs([yo.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new en},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new en},clearcoatNormalScale:{value:new vn(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new en},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new en},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new en},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new en},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new en},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new en},transmissionSamplerSize:{value:new vn},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new en},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new en},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new en},anisotropyVector:{value:new vn},anisotropyMap:{value:null},anisotropyMapTransform:{value:new en}}]),vertexShader:tn.meshphysical_vert,fragmentShader:tn.meshphysical_frag};var R1={r:0,b:0,g:0},oc=new Vs,pv=new Mn;function mv(n,t,e,i,s,r,o){let a=new ze(0),c=r===!0?0:1,l,h,f=null,d=0,p=null;function g(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?e:t).get(w)),w}function b(x){let w=!1,_=g(x);_===null?m(a,c):_&&_.isColor&&(m(_,1),w=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,w){let _=g(w);_&&(_.isCubeTexture||_.mapping===rh)?(h===void 0&&(h=new Cn(new b0(1,1,1),new Ur({name:"BackgroundCubeMaterial",uniforms:_l(yo.backgroundCube.uniforms),vertexShader:yo.backgroundCube.vertexShader,fragmentShader:yo.backgroundCube.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),oc.copy(w.backgroundRotation),oc.x*=-1,oc.y*=-1,oc.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(oc.y*=-1,oc.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(oc)),h.material.toneMapped=Dn.getTransfer(_.colorSpace)!==ei,(f!==_||d!==_.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=_,d=_.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Cn(new bl(2,2),new Ur({name:"BackgroundMaterial",uniforms:_l(yo.background.uniforms),vertexShader:yo.background.vertexShader,fragmentShader:yo.background.fragmentShader,side:Sa,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Dn.getTransfer(_.colorSpace)!==ei,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(f!==_||d!==_.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,f=_,d=_.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,w){x.getRGB(R1,H2(n)),i.buffers.color.setClear(R1.r,R1.g,R1.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:b,addToRenderList:v}}function gv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(u,y,C,S,P){let N=!1,k=f(S,C,y);r!==k&&(r=k,l(r.object)),N=p(u,S,C,P),N&&g(u,S,C,P),P!==null&&t.update(P,n.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,_(u,y,C,S),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return n.createVertexArray()}function l(u){return n.bindVertexArray(u)}function h(u){return n.deleteVertexArray(u)}function f(u,y,C){let S=C.wireframe===!0,P=i[u.id];P===void 0&&(P={},i[u.id]=P);let N=P[y.id];N===void 0&&(N={},P[y.id]=N);let k=N[S];return k===void 0&&(k=d(c()),N[S]=k),k}function d(u){let y=[],C=[],S=[];for(let P=0;P<e;P++)y[P]=0,C[P]=0,S[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:C,attributeDivisors:S,object:u,attributes:{},index:null}}function p(u,y,C,S){let P=r.attributes,N=y.attributes,k=0,I=C.getAttributes();for(let T in I)if(I[T].location>=0){let B=P[T],W=N[T];if(W===void 0&&(T==="instanceMatrix"&&u.instanceMatrix&&(W=u.instanceMatrix),T==="instanceColor"&&u.instanceColor&&(W=u.instanceColor)),B===void 0||B.attribute!==W||W&&B.data!==W.data)return!0;k++}return r.attributesNum!==k||r.index!==S}function g(u,y,C,S){let P={},N=y.attributes,k=0,I=C.getAttributes();for(let T in I)if(I[T].location>=0){let B=N[T];B===void 0&&(T==="instanceMatrix"&&u.instanceMatrix&&(B=u.instanceMatrix),T==="instanceColor"&&u.instanceColor&&(B=u.instanceColor));let W={};W.attribute=B,B&&B.data&&(W.data=B.data),P[T]=W,k++}r.attributes=P,r.attributesNum=k,r.index=S}function b(){let u=r.newAttributes;for(let y=0,C=u.length;y<C;y++)u[y]=0}function v(u){m(u,0)}function m(u,y){let C=r.newAttributes,S=r.enabledAttributes,P=r.attributeDivisors;C[u]=1,S[u]===0&&(n.enableVertexAttribArray(u),S[u]=1),P[u]!==y&&(n.vertexAttribDivisor(u,y),P[u]=y)}function x(){let u=r.newAttributes,y=r.enabledAttributes;for(let C=0,S=y.length;C<S;C++)y[C]!==u[C]&&(n.disableVertexAttribArray(C),y[C]=0)}function w(u,y,C,S,P,N,k){k===!0?n.vertexAttribIPointer(u,y,C,P,N):n.vertexAttribPointer(u,y,C,S,P,N)}function _(u,y,C,S){b();let P=S.attributes,N=C.getAttributes(),k=y.defaultAttributeValues;for(let I in N){let T=N[I];if(T.location>=0){let G=P[I];if(G===void 0&&(I==="instanceMatrix"&&u.instanceMatrix&&(G=u.instanceMatrix),I==="instanceColor"&&u.instanceColor&&(G=u.instanceColor)),G!==void 0){let B=G.normalized,W=G.itemSize,X=t.get(G);if(X===void 0)continue;let q=X.buffer,O=X.type,J=X.bytesPerElement,nt=O===n.INT||O===n.UNSIGNED_INT||G.gpuType===$u;if(G.isInterleavedBufferAttribute){let ot=G.data,vt=ot.stride,gt=G.offset;if(ot.isInstancedInterleavedBuffer){for(let Mt=0;Mt<T.locationSize;Mt++)m(T.location+Mt,ot.meshPerAttribute);u.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Mt=0;Mt<T.locationSize;Mt++)v(T.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Mt=0;Mt<T.locationSize;Mt++)w(T.location+Mt,W/T.locationSize,O,B,vt*J,(gt+W/T.locationSize*Mt)*J,nt)}else{if(G.isInstancedBufferAttribute){for(let ot=0;ot<T.locationSize;ot++)m(T.location+ot,G.meshPerAttribute);u.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ot=0;ot<T.locationSize;ot++)v(T.location+ot);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ot=0;ot<T.locationSize;ot++)w(T.location+ot,W/T.locationSize,O,B,W*J,W/T.locationSize*ot*J,nt)}}else if(k!==void 0){let B=k[I];if(B!==void 0)switch(B.length){case 2:n.vertexAttrib2fv(T.location,B);break;case 3:n.vertexAttrib3fv(T.location,B);break;case 4:n.vertexAttrib4fv(T.location,B);break;default:n.vertexAttrib1fv(T.location,B)}}}}x()}function A(){L();for(let u in i){let y=i[u];for(let C in y){let S=y[C];for(let P in S)h(S[P].object),delete S[P];delete y[C]}delete i[u]}}function E(u){if(i[u.id]===void 0)return;let y=i[u.id];for(let C in y){let S=y[C];for(let P in S)h(S[P].object),delete S[P];delete y[C]}delete i[u.id]}function M(u){for(let y in i){let C=i[y];if(C[u.id]===void 0)continue;let S=C[u.id];for(let P in S)h(S[P].object),delete S[P];delete C[u.id]}}function L(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:F,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfProgram:M,initAttributes:b,enableAttribute:v,disableUnusedAttributes:x}}function xv(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];e.update(p,i,1)}function c(l,h,f,d){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,f);let g=0;for(let b=0;b<f;b++)g+=h[b];for(let b=0;b<d.length;b++)e.update(g,i,d[b])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(M){return!(M!==Lr&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let L=M===S0&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Qo&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==_o&&!L)}function c(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let M=t.get("EXT_clip_control");M.clipControlEXT(M.LOWER_LEFT_EXT,M.ZERO_TO_ONE_EXT)}let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:_,vertexTextures:A,maxSamples:E}}function yv(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ko,a=new en,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,b=f.clipIntersection,v=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!v)r?h(null):l();else{let x=r?0:i,w=x*4,_=m.clippingState||null;c.value=_,_=h(g,d,w,p);for(let A=0;A!==w;++A)_[A]=e[A];m.clippingState=_,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,p,g){let b=f!==null?f.length:0,v=null;if(b!==0){if(v=c.value,g!==!0||v===null){let m=p+b*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(v===null||v.length<m)&&(v=new Float32Array(m));for(let w=0,_=p;w!==b;++w,_+=4)o.copy(f[w]).applyMatrix4(x,a),o.normal.toArray(v,_),v[_+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,v}}function _v(n){let t=new WeakMap;function e(o,a){return a===Xf?o.mapping=ml:a===Yf&&(o.mapping=gl),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xf||a===Yf)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Au(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var w0=class extends K1{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ll=4,$p=[.125,.215,.35,.446,.526,.582],fc=20,Cf=new w0,Kp=new ze,Rf=null,kf=0,Pf=0,If=!1,cc=(1+Math.sqrt(5))/2,cl=1/cc,qp=[new yt(-cc,cl,0),new yt(cc,cl,0),new yt(-cl,0,cc),new yt(cl,0,cc),new yt(0,cc,-cl),new yt(0,cc,cl),new yt(-1,1,-1),new yt(1,1,-1),new yt(-1,1,1),new yt(1,1,1)],th=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Rf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Pf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Rf,kf,Pf),this._renderer.xr.enabled=If,t.scissorTest=!1,k1(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ml||t.mapping===gl?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Rf=this._renderer.getRenderTarget(),kf=this._renderer.getActiveCubeFace(),Pf=this._renderer.getActiveMipmapLevel(),If=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ps,minFilter:ps,generateMipmaps:!1,type:S0,format:Lr,colorSpace:Ea,depthBuffer:!1},s=Qp(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qp(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bv(r)),this._blurMaterial=wv(r,t,e)}return s}_compileMaterial(t){let e=new Cn(this._lodPlanes[0],t);this._renderer.compile(e,Cf)}_sceneToCubeUV(t,e,i,s){let a=new ur(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Kp),h.toneMapping=Ma,h.autoClear=!1;let p=new Dr({name:"PMREM.Background",side:Qs,depthWrite:!1,depthTest:!1}),g=new Cn(new b0,p),b=!1,v=t.background;v?v.isColor&&(p.color.copy(v),t.background=null,b=!0):(p.color.copy(Kp),b=!0);for(let m=0;m<6;m++){let x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));let w=this._cubeSize;k1(s,x*w,m>2?w:0,w,w),h.setRenderTarget(s),b&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=v}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ml||t.mapping===gl;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=e2()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=t2());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Cn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;k1(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Cf)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qp[(s-r-1)%qp.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Cn(this._lodPlanes[s],l),d=l.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*fc-1),b=r/g,v=isFinite(r)?1+Math.floor(h*b):fc;v>fc&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${fc}`);let m=[],x=0;for(let M=0;M<fc;++M){let L=M/b,F=Math.exp(-L*L/2);m.push(F),M===0?x+=F:M<v&&(x+=2*F)}for(let M=0;M<m.length;M++)m[M]=m[M]/x;d.envMap.value=t.texture,d.samples.value=v,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-i;let _=this._sizeLods[s],A=3*_*(s>w-ll?s-w+ll:0),E=4*(this._cubeSize-_);k1(e,A,E,3*_,2*_),c.setRenderTarget(e),c.render(f,Cf)}};function bv(n){let t=[],e=[],i=[],s=n,r=n-ll+1+$p.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>n-ll?c=$p[o-n+ll-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,b=3,v=2,m=1,x=new Float32Array(b*g*p),w=new Float32Array(v*g*p),_=new Float32Array(m*g*p);for(let E=0;E<p;E++){let M=E%3*2/3-1,L=E>2?0:-1,F=[M,L,0,M+2/3,L,0,M+2/3,L+1,0,M,L,0,M+2/3,L+1,0,M,L+1,0];x.set(F,b*g*E),w.set(d,v*g*E);let u=[E,E,E,E,E,E];_.set(u,m*g*E)}let A=new ii;A.setAttribute("position",new ni(x,b)),A.setAttribute("uv",new ni(w,v)),A.setAttribute("faceIndex",new ni(_,m)),t.push(A),s>ll&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Qp(n,t,e){let i=new ta(n,t,e);return i.texture.mapping=rh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function k1(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function wv(n,t,e){let i=new Float32Array(fc),s=new yt(0,1,0);return new Ur({name:"SphericalGaussianBlur",defines:{n:fc,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:id(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function t2(){return new Ur({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:wa,depthTest:!1,depthWrite:!1})}function e2(){return new Ur({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wa,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function Mv(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Xf||c===Yf,h=c===ml||c===gl;if(l||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new th(n)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new th(n)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Sv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&O1("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tv(n,t,e,i){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let b=d.morphAttributes[g];for(let v=0,m=b.length;v<m;v++)t.remove(b[v])}d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(f){let d=f.attributes;for(let g in d)t.update(d[g],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let g in p){let b=p[g];for(let v=0,m=b.length;v<m;v++)t.update(b[v],n.ARRAY_BUFFER)}}function l(f){let d=[],p=f.index,g=f.attributes.position,b=0;if(p!==null){let x=p.array;b=p.version;for(let w=0,_=x.length;w<_;w+=3){let A=x[w+0],E=x[w+1],M=x[w+2];d.push(A,E,E,M,M,A)}}else if(g!==void 0){let x=g.array;b=g.version;for(let w=0,_=x.length/3-1;w<_;w+=3){let A=w+0,E=w+1,M=w+2;d.push(A,E,E,M,M,A)}}else return;let v=new(B2(d)?$1:yl)(d,1);v.version=b;let m=r.get(f);m&&t.remove(m),r.set(f,v)}function h(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Av(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function l(d,p,g){g!==0&&(n.drawElementsInstanced(i,p,r,d*o,g),e.update(p,i,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,g);let v=0;for(let m=0;m<g;m++)v+=p[m];e.update(v,i,1)}function f(d,p,g,b){if(g===0)return;let v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<d.length;m++)l(d[m]/o,p[m],b[m]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,b,0,g);let m=0;for(let x=0;x<g;x++)m+=p[x];for(let x=0;x<b.length;x++)e.update(m,i,b[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Ev(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Cv(n,t,e){let i=new WeakMap,s=new xn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let F=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,b=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),b===!0&&(w=3);let _=a.attributes.position.count*w,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let E=new Float32Array(_*A*4*f),M=new Z1(E,_,A,f);M.type=_o,M.needsUpdate=!0;let L=w*4;for(let u=0;u<f;u++){let y=v[u],C=m[u],S=x[u],P=_*A*4*u;for(let N=0;N<y.count;N++){let k=N*L;p===!0&&(s.fromBufferAttribute(y,N),E[P+k+0]=s.x,E[P+k+1]=s.y,E[P+k+2]=s.z,E[P+k+3]=0),g===!0&&(s.fromBufferAttribute(C,N),E[P+k+4]=s.x,E[P+k+5]=s.y,E[P+k+6]=s.z,E[P+k+7]=0),b===!0&&(s.fromBufferAttribute(S,N),E[P+k+8]=s.x,E[P+k+9]=s.y,E[P+k+10]=s.z,E[P+k+11]=S.itemSize===4?s.w:1)}}d={count:f,texture:M,size:new vn(_,A)},i.set(a,d),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Rv(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var eh=class extends Ts{constructor(t,e,i,s,r,o,a,c,l,h=fl){if(h!==fl&&h!==vl)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===fl&&(i=pc),i===void 0&&h===vl&&(i=xl),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:qs,this.minFilter=c!==void 0?c:qs,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},W2=new Ts,n2=new eh(1,1),X2=new Z1,Y2=new Su,Z2=new q1,i2=[],s2=[],r2=new Float32Array(16),o2=new Float32Array(9),a2=new Float32Array(4);function Cl(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=i2[s];if(r===void 0&&(r=new Float32Array(s),i2[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Hi(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Gi(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ah(n,t){let e=s2[t];e===void 0&&(e=new Int32Array(t),s2[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;n.uniform2fv(this.addr,t),Gi(e,t)}}function Iv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hi(e,t))return;n.uniform3fv(this.addr,t),Gi(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;n.uniform4fv(this.addr,t),Gi(e,t)}}function Dv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hi(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,i))return;a2.set(i),n.uniformMatrix2fv(this.addr,!1,a2),Gi(e,i)}}function Uv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hi(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,i))return;o2.set(i),n.uniformMatrix3fv(this.addr,!1,o2),Gi(e,i)}}function Nv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hi(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,i))return;r2.set(i),n.uniformMatrix4fv(this.addr,!1,r2),Gi(e,i)}}function zv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;n.uniform2iv(this.addr,t),Gi(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hi(e,t))return;n.uniform3iv(this.addr,t),Gi(e,t)}}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;n.uniform4iv(this.addr,t),Gi(e,t)}}function Vv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;n.uniform2uiv(this.addr,t),Gi(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hi(e,t))return;n.uniform3uiv(this.addr,t),Gi(e,t)}}function Wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;n.uniform4uiv(this.addr,t),Gi(e,t)}}function Xv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(n2.compareFunction=O2,r=n2):r=W2,e.setTexture2D(t||r,s)}function Yv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Y2,s)}function Zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Z2,s)}function jv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||X2,s)}function Jv(n){switch(n){case 5126:return kv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Uv;case 35676:return Nv;case 5124:case 35670:return zv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return Vv;case 36294:return Hv;case 36295:return Gv;case 36296:return Wv;case 35678:case 36198:case 36298:case 36306:case 35682:return Xv;case 35679:case 36299:case 36307:return Yv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return jv}}function $v(n,t){n.uniform1fv(this.addr,t)}function Kv(n,t){let e=Cl(t,this.size,2);n.uniform2fv(this.addr,e)}function qv(n,t){let e=Cl(t,this.size,3);n.uniform3fv(this.addr,e)}function Qv(n,t){let e=Cl(t,this.size,4);n.uniform4fv(this.addr,e)}function ty(n,t){let e=Cl(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ey(n,t){let e=Cl(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ny(n,t){let e=Cl(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function iy(n,t){n.uniform1iv(this.addr,t)}function sy(n,t){n.uniform2iv(this.addr,t)}function ry(n,t){n.uniform3iv(this.addr,t)}function oy(n,t){n.uniform4iv(this.addr,t)}function ay(n,t){n.uniform1uiv(this.addr,t)}function cy(n,t){n.uniform2uiv(this.addr,t)}function ly(n,t){n.uniform3uiv(this.addr,t)}function hy(n,t){n.uniform4uiv(this.addr,t)}function fy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);Hi(i,r)||(n.uniform1iv(this.addr,r),Gi(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||W2,r[o])}function uy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);Hi(i,r)||(n.uniform1iv(this.addr,r),Gi(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Y2,r[o])}function dy(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);Hi(i,r)||(n.uniform1iv(this.addr,r),Gi(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Z2,r[o])}function py(n,t,e){let i=this.cache,s=t.length,r=ah(e,s);Hi(i,r)||(n.uniform1iv(this.addr,r),Gi(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||X2,r[o])}function my(n){switch(n){case 5126:return $v;case 35664:return Kv;case 35665:return qv;case 35666:return Qv;case 35674:return ty;case 35675:return ey;case 35676:return ny;case 5124:case 35670:return iy;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return cy;case 36295:return ly;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return uy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}var Eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Jv(e.type)}},Cu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=my(e.type)}},Ru=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Lf=/(\w+)(\])?(\[|\.)?/g;function c2(n,t){n.seq.push(t),n.map[t.id]=t}function gy(n,t,e){let i=n.name,s=i.length;for(Lf.lastIndex=0;;){let r=Lf.exec(i),o=Lf.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){c2(e,l===void 0?new Eu(a,n,t):new Cu(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Ru(a),c2(e,f)),e=f}}}var dl=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);gy(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function l2(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var xy=37297,vy=0;function yy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function _y(n){let t=Dn.getPrimaries(Dn.workingColorSpace),e=Dn.getPrimaries(n),i;switch(t===e?i="":t===G1&&e===H1?i="LinearDisplayP3ToLinearSRGB":t===H1&&e===G1&&(i="LinearSRGBToLinearDisplayP3"),n){case Ea:case oh:return[i,"LinearTransferOETF"];case Ir:case nd:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function h2(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+yy(n.getShaderSource(t),o)}else return s}function by(n,t){let e=_y(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function wy(n,t){let e;switch(t){case Xg:e="Linear";break;case Yg:e="Reinhard";break;case Zg:e="Cineon";break;case jg:e="ACESFilmic";break;case $g:e="AgX";break;case Kg:e="Neutral";break;case Jg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var P1=new yt;function My(){Dn.getLuminanceCoefficients(P1);let n=P1.x.toFixed(4),t=P1.y.toFixed(4),e=P1.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(v0).join(`
`)}function Ty(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ay(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function v0(n){return n!==""}function f2(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function u2(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(Ey,Ry)}var Cy=new Map;function Ry(n,t){let e=tn[t];if(e===void 0){let i=Cy.get(t);if(i!==void 0)e=tn[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ku(e)}var ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d2(n){return n.replace(ky,Py)}function Py(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function p2(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Iy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===T2?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Sg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===$o&&(t="SHADOWMAP_TYPE_VSM"),t}function Ly(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ml:case gl:t="ENVMAP_TYPE_CUBE";break;case rh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case gl:t="ENVMAP_MODE_REFRACTION";break}return t}function Uy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case A2:t="ENVMAP_BLENDING_MULTIPLY";break;case Gg:t="ENVMAP_BLENDING_MIX";break;case Wg:t="ENVMAP_BLENDING_ADD";break}return t}function Ny(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function zy(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Iy(e),l=Ly(e),h=Dy(e),f=Uy(e),d=Ny(e),p=Sy(e),g=Ty(r),b=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(v0).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(v0).join(`
`),m.length>0&&(m+=`
`)):(v=[p2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(v0).join(`
`),m=[p2(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ma?"#define TONE_MAPPING":"",e.toneMapping!==Ma?tn.tonemapping_pars_fragment:"",e.toneMapping!==Ma?wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",tn.colorspace_pars_fragment,by("linearToOutputTexel",e.outputColorSpace),My(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(v0).join(`
`)),o=ku(o),o=f2(o,e),o=u2(o,e),a=ku(a),a=f2(a,e),a=u2(a,e),o=d2(o),a=d2(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let w=x+v+o,_=x+m+a,A=l2(s,s.VERTEX_SHADER,w),E=l2(s,s.FRAGMENT_SHADER,_);s.attachShader(b,A),s.attachShader(b,E),e.index0AttributeName!==void 0?s.bindAttribLocation(b,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(b,0,"position"),s.linkProgram(b);function M(y){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(b).trim(),S=s.getShaderInfoLog(A).trim(),P=s.getShaderInfoLog(E).trim(),N=!0,k=!0;if(s.getProgramParameter(b,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,b,A,E);else{let I=h2(s,A,"vertex"),T=h2(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(b,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+C+`
`+I+`
`+T)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(S===""||P==="")&&(k=!1);k&&(y.diagnostics={runnable:N,programLog:C,vertexShader:{log:S,prefix:v},fragmentShader:{log:P,prefix:m}})}s.deleteShader(A),s.deleteShader(E),L=new dl(s,b),F=Ay(s,b)}let L;this.getUniforms=function(){return L===void 0&&M(this),L};let F;this.getAttributes=function(){return F===void 0&&M(this),F};let u=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return u===!1&&(u=s.getProgramParameter(b,xy)),u},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(b),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vy++,this.cacheKey=t,this.usedTimes=1,this.program=b,this.vertexShader=A,this.fragmentShader=E,this}var Fy=0,Pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Iu(t),e.set(t,i)),i}},Iu=class{constructor(t){this.id=Fy++,this.code=t,this.usedTimes=0}};function Oy(n,t,e,i,s,r,o){let a=new J1,c=new Pu,l=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,p=s.vertexTextures,g=s.precision,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(u){return l.add(u),u===0?"uv":`uv${u}`}function m(u,y,C,S,P){let N=S.fog,k=P.geometry,I=u.isMeshStandardMaterial?S.environment:null,T=(u.isMeshStandardMaterial?e:t).get(u.envMap||I),G=T&&T.mapping===rh?T.image.height:null,B=b[u.type];u.precision!==null&&(g=s.getMaxPrecision(u.precision),g!==u.precision&&console.warn("THREE.WebGLProgram.getParameters:",u.precision,"not supported, using",g,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,X=W!==void 0?W.length:0,q=0;k.morphAttributes.position!==void 0&&(q=1),k.morphAttributes.normal!==void 0&&(q=2),k.morphAttributes.color!==void 0&&(q=3);let O,J,nt,ot;if(B){let fn=yo[B];O=fn.vertexShader,J=fn.fragmentShader}else O=u.vertexShader,J=u.fragmentShader,c.update(u),nt=c.getVertexShaderID(u),ot=c.getFragmentShaderID(u);let vt=n.getRenderTarget(),gt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,Zt=!!u.map,ee=!!u.matcap,rt=!!T,ke=!!u.aoMap,Ht=!!u.lightMap,ne=!!u.bumpMap,bt=!!u.normalMap,z=!!u.displacementMap,Z=!!u.emissiveMap,D=!!u.metalnessMap,U=!!u.roughnessMap,st=u.anisotropy>0,ct=u.clearcoat>0,pt=u.dispersion>0,_t=u.iridescence>0,Bt=u.sheen>0,Nt=u.transmission>0,Xt=st&&!!u.anisotropyMap,Yt=ct&&!!u.clearcoatMap,It=ct&&!!u.clearcoatNormalMap,Vt=ct&&!!u.clearcoatRoughnessMap,Qt=_t&&!!u.iridescenceMap,ce=_t&&!!u.iridescenceThicknessMap,jt=Bt&&!!u.sheenColorMap,we=Bt&&!!u.sheenRoughnessMap,at=!!u.specularMap,He=!!u.specularColorMap,ut=!!u.specularIntensityMap,re=Nt&&!!u.transmissionMap,Et=Nt&&!!u.thicknessMap,At=!!u.gradientMap,oe=!!u.alphaMap,ie=u.alphaTest>0,le=!!u.alphaHash,Ne=!!u.extensions,$e=Ma;u.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&($e=n.toneMapping);let Jt={shaderID:B,shaderType:u.type,shaderName:u.name,vertexShader:O,fragmentShader:J,defines:u.defines,customVertexShaderID:nt,customFragmentShaderID:ot,isRawShaderMaterial:u.isRawShaderMaterial===!0,glslVersion:u.glslVersion,precision:g,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:gt,instancingColor:gt&&P.instanceColor!==null,instancingMorph:gt&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:vt===null?n.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ea,alphaToCoverage:!!u.alphaToCoverage,map:Zt,matcap:ee,envMap:rt,envMapMode:rt&&T.mapping,envMapCubeUVHeight:G,aoMap:ke,lightMap:Ht,bumpMap:ne,normalMap:bt,displacementMap:p&&z,emissiveMap:Z,normalMapObjectSpace:bt&&u.normalMapType===nx,normalMapTangentSpace:bt&&u.normalMapType===F2,metalnessMap:D,roughnessMap:U,anisotropy:st,anisotropyMap:Xt,clearcoat:ct,clearcoatMap:Yt,clearcoatNormalMap:It,clearcoatRoughnessMap:Vt,dispersion:pt,iridescence:_t,iridescenceMap:Qt,iridescenceThicknessMap:ce,sheen:Bt,sheenColorMap:jt,sheenRoughnessMap:we,specularMap:at,specularColorMap:He,specularIntensityMap:ut,transmission:Nt,transmissionMap:re,thicknessMap:Et,gradientMap:At,opaque:u.transparent===!1&&u.blending===hl&&u.alphaToCoverage===!1,alphaMap:oe,alphaTest:ie,alphaHash:le,combine:u.combine,mapUv:Zt&&v(u.map.channel),aoMapUv:ke&&v(u.aoMap.channel),lightMapUv:Ht&&v(u.lightMap.channel),bumpMapUv:ne&&v(u.bumpMap.channel),normalMapUv:bt&&v(u.normalMap.channel),displacementMapUv:z&&v(u.displacementMap.channel),emissiveMapUv:Z&&v(u.emissiveMap.channel),metalnessMapUv:D&&v(u.metalnessMap.channel),roughnessMapUv:U&&v(u.roughnessMap.channel),anisotropyMapUv:Xt&&v(u.anisotropyMap.channel),clearcoatMapUv:Yt&&v(u.clearcoatMap.channel),clearcoatNormalMapUv:It&&v(u.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Vt&&v(u.clearcoatRoughnessMap.channel),iridescenceMapUv:Qt&&v(u.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&v(u.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&v(u.sheenColorMap.channel),sheenRoughnessMapUv:we&&v(u.sheenRoughnessMap.channel),specularMapUv:at&&v(u.specularMap.channel),specularColorMapUv:He&&v(u.specularColorMap.channel),specularIntensityMapUv:ut&&v(u.specularIntensityMap.channel),transmissionMapUv:re&&v(u.transmissionMap.channel),thicknessMapUv:Et&&v(u.thicknessMap.channel),alphaMapUv:oe&&v(u.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(bt||st),vertexColors:u.vertexColors,vertexAlphas:u.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!k.attributes.uv&&(Zt||oe),fog:!!N,useFog:u.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:u.flatShading===!0,sizeAttenuation:u.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:d,skinning:P.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:q,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:u.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:$e,decodeVideoTexture:Zt&&u.map.isVideoTexture===!0&&Dn.getTransfer(u.map.colorSpace)===ei,premultipliedAlpha:u.premultipliedAlpha,doubleSided:u.side===Vi,flipSided:u.side===Qs,useDepthPacking:u.depthPacking>=0,depthPacking:u.depthPacking||0,index0AttributeName:u.index0AttributeName,extensionClipCullDistance:Ne&&u.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&u.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:u.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function x(u){let y=[];if(u.shaderID?y.push(u.shaderID):(y.push(u.customVertexShaderID),y.push(u.customFragmentShaderID)),u.defines!==void 0)for(let C in u.defines)y.push(C),y.push(u.defines[C]);return u.isRawShaderMaterial===!1&&(w(y,u),_(y,u),y.push(n.outputColorSpace)),y.push(u.customProgramCacheKey),y.join()}function w(u,y){u.push(y.precision),u.push(y.outputColorSpace),u.push(y.envMapMode),u.push(y.envMapCubeUVHeight),u.push(y.mapUv),u.push(y.alphaMapUv),u.push(y.lightMapUv),u.push(y.aoMapUv),u.push(y.bumpMapUv),u.push(y.normalMapUv),u.push(y.displacementMapUv),u.push(y.emissiveMapUv),u.push(y.metalnessMapUv),u.push(y.roughnessMapUv),u.push(y.anisotropyMapUv),u.push(y.clearcoatMapUv),u.push(y.clearcoatNormalMapUv),u.push(y.clearcoatRoughnessMapUv),u.push(y.iridescenceMapUv),u.push(y.iridescenceThicknessMapUv),u.push(y.sheenColorMapUv),u.push(y.sheenRoughnessMapUv),u.push(y.specularMapUv),u.push(y.specularColorMapUv),u.push(y.specularIntensityMapUv),u.push(y.transmissionMapUv),u.push(y.thicknessMapUv),u.push(y.combine),u.push(y.fogExp2),u.push(y.sizeAttenuation),u.push(y.morphTargetsCount),u.push(y.morphAttributeCount),u.push(y.numDirLights),u.push(y.numPointLights),u.push(y.numSpotLights),u.push(y.numSpotLightMaps),u.push(y.numHemiLights),u.push(y.numRectAreaLights),u.push(y.numDirLightShadows),u.push(y.numPointLightShadows),u.push(y.numSpotLightShadows),u.push(y.numSpotLightShadowsWithMaps),u.push(y.numLightProbes),u.push(y.shadowMapType),u.push(y.toneMapping),u.push(y.numClippingPlanes),u.push(y.numClipIntersection),u.push(y.depthPacking)}function _(u,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),u.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),u.push(a.mask)}function A(u){let y=b[u.type],C;if(y){let S=yo[y];C=Rx.clone(S.uniforms)}else C=u.uniforms;return C}function E(u,y){let C;for(let S=0,P=h.length;S<P;S++){let N=h[S];if(N.cacheKey===y){C=N,++C.usedTimes;break}}return C===void 0&&(C=new zy(n,y,u,r),h.push(C)),C}function M(u){if(--u.usedTimes===0){let y=h.indexOf(u);h[y]=h[h.length-1],h.pop(),u.destroy()}}function L(u){c.remove(u)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:A,acquireProgram:E,releaseProgram:M,releaseShaderCache:L,programs:h,dispose:F}}function By(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Vy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function m2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function g2(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,d,p,g,b,v){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:b,group:v},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=g,m.renderOrder=f.renderOrder,m.z=b,m.group=v),t++,m}function a(f,d,p,g,b,v){let m=o(f,d,p,g,b,v);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(f,d,p,g,b,v){let m=o(f,d,p,g,b,v);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||Vy),i.length>1&&i.sort(d||m2),s.length>1&&s.sort(d||m2)}function h(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Hy(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new g2,n.set(i,[o])):s>=r.length?(o=new g2,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new yt,color:new ze};break;case"SpotLight":e={position:new yt,direction:new yt,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new yt,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new yt,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new yt,halfWidth:new yt,halfHeight:new yt};break}return n[t.id]=e,e}}}function Wy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vn};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vn};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vn,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Xy=0;function Yy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Zy(n){let t=new Gy,e=Wy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new yt);let s=new yt,r=new Mn,o=new Mn;function a(l){let h=0,f=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let p=0,g=0,b=0,v=0,m=0,x=0,w=0,_=0,A=0,E=0,M=0;l.sort(Yy);for(let F=0,u=l.length;F<u;F++){let y=l[F],C=y.color,S=y.intensity,P=y.distance,N=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=C.r*S,f+=C.g*S,d+=C.b*S;else if(y.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(y.sh.coefficients[k],S);M++}else if(y.isDirectionalLight){let k=t.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let I=y.shadow,T=e.get(y);T.shadowIntensity=I.intensity,T.shadowBias=I.bias,T.shadowNormalBias=I.normalBias,T.shadowRadius=I.radius,T.shadowMapSize=I.mapSize,i.directionalShadow[p]=T,i.directionalShadowMap[p]=N,i.directionalShadowMatrix[p]=y.shadow.matrix,x++}i.directional[p]=k,p++}else if(y.isSpotLight){let k=t.get(y);k.position.setFromMatrixPosition(y.matrixWorld),k.color.copy(C).multiplyScalar(S),k.distance=P,k.coneCos=Math.cos(y.angle),k.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),k.decay=y.decay,i.spot[b]=k;let I=y.shadow;if(y.map&&(i.spotLightMap[A]=y.map,A++,I.updateMatrices(y),y.castShadow&&E++),i.spotLightMatrix[b]=I.matrix,y.castShadow){let T=e.get(y);T.shadowIntensity=I.intensity,T.shadowBias=I.bias,T.shadowNormalBias=I.normalBias,T.shadowRadius=I.radius,T.shadowMapSize=I.mapSize,i.spotShadow[b]=T,i.spotShadowMap[b]=N,_++}b++}else if(y.isRectAreaLight){let k=t.get(y);k.color.copy(C).multiplyScalar(S),k.halfWidth.set(y.width*.5,0,0),k.halfHeight.set(0,y.height*.5,0),i.rectArea[v]=k,v++}else if(y.isPointLight){let k=t.get(y);if(k.color.copy(y.color).multiplyScalar(y.intensity),k.distance=y.distance,k.decay=y.decay,y.castShadow){let I=y.shadow,T=e.get(y);T.shadowIntensity=I.intensity,T.shadowBias=I.bias,T.shadowNormalBias=I.normalBias,T.shadowRadius=I.radius,T.shadowMapSize=I.mapSize,T.shadowCameraNear=I.camera.near,T.shadowCameraFar=I.camera.far,i.pointShadow[g]=T,i.pointShadowMap[g]=N,i.pointShadowMatrix[g]=y.shadow.matrix,w++}i.point[g]=k,g++}else if(y.isHemisphereLight){let k=t.get(y);k.skyColor.copy(y.color).multiplyScalar(S),k.groundColor.copy(y.groundColor).multiplyScalar(S),i.hemi[m]=k,m++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let L=i.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==b||L.rectAreaLength!==v||L.hemiLength!==m||L.numDirectionalShadows!==x||L.numPointShadows!==w||L.numSpotShadows!==_||L.numSpotMaps!==A||L.numLightProbes!==M)&&(i.directional.length=p,i.spot.length=b,i.rectArea.length=v,i.point.length=g,i.hemi.length=m,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=_+A-E,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=M,L.directionalLength=p,L.pointLength=g,L.spotLength=b,L.rectAreaLength=v,L.hemiLength=m,L.numDirectionalShadows=x,L.numPointShadows=w,L.numSpotShadows=_,L.numSpotMaps=A,L.numLightProbes=M,i.version=Xy++)}function c(l,h){let f=0,d=0,p=0,g=0,b=0,v=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){let w=l[m];if(w.isDirectionalLight){let _=i.directional[f];_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),f++}else if(w.isSpotLight){let _=i.spot[p];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),p++}else if(w.isRectAreaLight){let _=i.rectArea[g];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(w.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(w.width*.5,0,0),_.halfHeight.set(0,w.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){let _=i.point[d];_.position.setFromMatrixPosition(w.matrixWorld),_.position.applyMatrix4(v),d++}else if(w.isHemisphereLight){let _=i.hemi[b];_.direction.setFromMatrixPosition(w.matrixWorld),_.direction.transformDirection(v),b++}}}return{setup:a,setupView:c,state:i}}function x2(n){let t=new Zy(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function jy(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new x2(n),t.set(s,[a])):r>=o.length?(a=new x2(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lu=class extends mc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Du=class extends mc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Jy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Ky(n,t,e){let i=new Q1,s=new vn,r=new vn,o=new xn,a=new Lu({depthPacking:ex}),c=new Du,l={},h=e.maxTextureSize,f={[Sa]:Qs,[Qs]:Sa,[Vi]:Vi},d=new Ur({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vn},radius:{value:4}},vertexShader:Jy,fragmentShader:$y}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ii;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Cn(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=T2;let m=this.type;this.render=function(E,M,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;let F=n.getRenderTarget(),u=n.getActiveCubeFace(),y=n.getActiveMipmapLevel(),C=n.state;C.setBlending(wa),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let S=m!==$o&&this.type===$o,P=m===$o&&this.type!==$o;for(let N=0,k=E.length;N<k;N++){let I=E[N],T=I.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",I,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;s.copy(T.mapSize);let G=T.getFrameExtents();if(s.multiply(G),r.copy(T.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,T.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,T.mapSize.y=r.y)),T.map===null||S===!0||P===!0){let W=this.type!==$o?{minFilter:qs,magFilter:qs}:{};T.map!==null&&T.map.dispose(),T.map=new ta(s.x,s.y,W),T.map.texture.name=I.name+".shadowMap",T.camera.updateProjectionMatrix()}n.setRenderTarget(T.map),n.clear();let B=T.getViewportCount();for(let W=0;W<B;W++){let X=T.getViewport(W);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),C.viewport(o),T.updateMatrices(I,W),i=T.getFrustum(),_(M,L,T.camera,I,this.type)}T.isPointLightShadow!==!0&&this.type===$o&&x(T,L),T.needsUpdate=!1}m=this.type,v.needsUpdate=!1,n.setRenderTarget(F,u,y)};function x(E,M){let L=t.update(b);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ta(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(M,null,L,d,b,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(M,null,L,p,b,null)}function w(E,M,L,F){let u=null,y=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(y!==void 0)u=y;else if(u=L.isPointLight===!0?c:a,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let C=u.uuid,S=M.uuid,P=l[C];P===void 0&&(P={},l[C]=P);let N=P[S];N===void 0&&(N=u.clone(),P[S]=N,M.addEventListener("dispose",A)),u=N}if(u.visible=M.visible,u.wireframe=M.wireframe,F===$o?u.side=M.shadowSide!==null?M.shadowSide:M.side:u.side=M.shadowSide!==null?M.shadowSide:f[M.side],u.alphaMap=M.alphaMap,u.alphaTest=M.alphaTest,u.map=M.map,u.clipShadows=M.clipShadows,u.clippingPlanes=M.clippingPlanes,u.clipIntersection=M.clipIntersection,u.displacementMap=M.displacementMap,u.displacementScale=M.displacementScale,u.displacementBias=M.displacementBias,u.wireframeLinewidth=M.wireframeLinewidth,u.linewidth=M.linewidth,L.isPointLight===!0&&u.isMeshDistanceMaterial===!0){let C=n.properties.get(u);C.light=L}return u}function _(E,M,L,F,u){if(E.visible===!1)return;if(E.layers.test(M.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&u===$o)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let S=t.update(E),P=E.material;if(Array.isArray(P)){let N=S.groups;for(let k=0,I=N.length;k<I;k++){let T=N[k],G=P[T.materialIndex];if(G&&G.visible){let B=w(E,G,F,u);E.onBeforeShadow(n,E,M,L,S,B,T),n.renderBufferDirect(L,null,S,B,E,T),E.onAfterShadow(n,E,M,L,S,B,T)}}}else if(P.visible){let N=w(E,P,F,u);E.onBeforeShadow(n,E,M,L,S,N,null),n.renderBufferDirect(L,null,S,N,E,null),E.onAfterShadow(n,E,M,L,S,N,null)}}let C=E.children;for(let S=0,P=C.length;S<P;S++)_(C[S],M,L,F,u)}function A(E){E.target.removeEventListener("dispose",A);for(let L in l){let F=l[L],u=E.target.uuid;u in F&&(F[u].dispose(),delete F[u])}}}var qy={[Ff]:Of,[Bf]:Gf,[Vf]:Wf,[pl]:Hf,[Of]:Ff,[Gf]:Bf,[Wf]:Vf,[Hf]:pl};function Qy(n){function t(){let ut=!1,re=new xn,Et=null,At=new xn(0,0,0,0);return{setMask:function(oe){Et!==oe&&!ut&&(n.colorMask(oe,oe,oe,oe),Et=oe)},setLocked:function(oe){ut=oe},setClear:function(oe,ie,le,Ne,$e){$e===!0&&(oe*=Ne,ie*=Ne,le*=Ne),re.set(oe,ie,le,Ne),At.equals(re)===!1&&(n.clearColor(oe,ie,le,Ne),At.copy(re))},reset:function(){ut=!1,Et=null,At.set(-1,0,0,0)}}}function e(){let ut=!1,re=!1,Et=null,At=null,oe=null;return{setReversed:function(ie){re=ie},setTest:function(ie){ie?nt(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(ie){Et!==ie&&!ut&&(n.depthMask(ie),Et=ie)},setFunc:function(ie){if(re&&(ie=qy[ie]),At!==ie){switch(ie){case Ff:n.depthFunc(n.NEVER);break;case Of:n.depthFunc(n.ALWAYS);break;case Bf:n.depthFunc(n.LESS);break;case pl:n.depthFunc(n.LEQUAL);break;case Vf:n.depthFunc(n.EQUAL);break;case Hf:n.depthFunc(n.GEQUAL);break;case Gf:n.depthFunc(n.GREATER);break;case Wf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}At=ie}},setLocked:function(ie){ut=ie},setClear:function(ie){oe!==ie&&(n.clearDepth(ie),oe=ie)},reset:function(){ut=!1,Et=null,At=null,oe=null}}}function i(){let ut=!1,re=null,Et=null,At=null,oe=null,ie=null,le=null,Ne=null,$e=null;return{setTest:function(Jt){ut||(Jt?nt(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(Jt){re!==Jt&&!ut&&(n.stencilMask(Jt),re=Jt)},setFunc:function(Jt,fn,Ui){(Et!==Jt||At!==fn||oe!==Ui)&&(n.stencilFunc(Jt,fn,Ui),Et=Jt,At=fn,oe=Ui)},setOp:function(Jt,fn,Ui){(ie!==Jt||le!==fn||Ne!==Ui)&&(n.stencilOp(Jt,fn,Ui),ie=Jt,le=fn,Ne=Ui)},setLocked:function(Jt){ut=Jt},setClear:function(Jt){$e!==Jt&&(n.clearStencil(Jt),$e=Jt)},reset:function(){ut=!1,re=null,Et=null,At=null,oe=null,ie=null,le=null,Ne=null,$e=null}}}let s=new t,r=new e,o=new i,a=new WeakMap,c=new WeakMap,l={},h={},f=new WeakMap,d=[],p=null,g=!1,b=null,v=null,m=null,x=null,w=null,_=null,A=null,E=new ze(0,0,0),M=0,L=!1,F=null,u=null,y=null,C=null,S=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,k=0,I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(I)[1]),N=k>=1):I.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),N=k>=2);let T=null,G={},B=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),X=new xn().fromArray(B),q=new xn().fromArray(W);function O(ut,re,Et,At){let oe=new Uint8Array(4),ie=n.createTexture();n.bindTexture(ut,ie),n.texParameteri(ut,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ut,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let le=0;le<Et;le++)ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,At,0,n.RGBA,n.UNSIGNED_BYTE,oe):n.texImage2D(re+le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,oe);return ie}let J={};J[n.TEXTURE_2D]=O(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=O(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=O(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=O(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),nt(n.DEPTH_TEST),r.setFunc(pl),Ht(!1),ne(wp),nt(n.CULL_FACE),rt(wa);function nt(ut){l[ut]!==!0&&(n.enable(ut),l[ut]=!0)}function ot(ut){l[ut]!==!1&&(n.disable(ut),l[ut]=!1)}function vt(ut,re){return h[ut]!==re?(n.bindFramebuffer(ut,re),h[ut]=re,ut===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),ut===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function gt(ut,re){let Et=d,At=!1;if(ut){Et=f.get(re),Et===void 0&&(Et=[],f.set(re,Et));let oe=ut.textures;if(Et.length!==oe.length||Et[0]!==n.COLOR_ATTACHMENT0){for(let ie=0,le=oe.length;ie<le;ie++)Et[ie]=n.COLOR_ATTACHMENT0+ie;Et.length=oe.length,At=!0}}else Et[0]!==n.BACK&&(Et[0]=n.BACK,At=!0);At&&n.drawBuffers(Et)}function Mt(ut){return p!==ut?(n.useProgram(ut),p=ut,!0):!1}let Zt={[lc]:n.FUNC_ADD,[Ag]:n.FUNC_SUBTRACT,[Eg]:n.FUNC_REVERSE_SUBTRACT};Zt[Cg]=n.MIN,Zt[Rg]=n.MAX;let ee={[kg]:n.ZERO,[Pg]:n.ONE,[Ig]:n.SRC_COLOR,[Nf]:n.SRC_ALPHA,[Fg]:n.SRC_ALPHA_SATURATE,[Ng]:n.DST_COLOR,[Dg]:n.DST_ALPHA,[Lg]:n.ONE_MINUS_SRC_COLOR,[zf]:n.ONE_MINUS_SRC_ALPHA,[zg]:n.ONE_MINUS_DST_COLOR,[Ug]:n.ONE_MINUS_DST_ALPHA,[Og]:n.CONSTANT_COLOR,[Bg]:n.ONE_MINUS_CONSTANT_COLOR,[Vg]:n.CONSTANT_ALPHA,[Hg]:n.ONE_MINUS_CONSTANT_ALPHA};function rt(ut,re,Et,At,oe,ie,le,Ne,$e,Jt){if(ut===wa){g===!0&&(ot(n.BLEND),g=!1);return}if(g===!1&&(nt(n.BLEND),g=!0),ut!==Tg){if(ut!==b||Jt!==L){if((v!==lc||w!==lc)&&(n.blendEquation(n.FUNC_ADD),v=lc,w=lc),Jt)switch(ut){case hl:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mp:n.blendFunc(n.ONE,n.ONE);break;case Sp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ut);break}else switch(ut){case hl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ut);break}m=null,x=null,_=null,A=null,E.set(0,0,0),M=0,b=ut,L=Jt}return}oe=oe||re,ie=ie||Et,le=le||At,(re!==v||oe!==w)&&(n.blendEquationSeparate(Zt[re],Zt[oe]),v=re,w=oe),(Et!==m||At!==x||ie!==_||le!==A)&&(n.blendFuncSeparate(ee[Et],ee[At],ee[ie],ee[le]),m=Et,x=At,_=ie,A=le),(Ne.equals(E)===!1||$e!==M)&&(n.blendColor(Ne.r,Ne.g,Ne.b,$e),E.copy(Ne),M=$e),b=ut,L=!1}function ke(ut,re){ut.side===Vi?ot(n.CULL_FACE):nt(n.CULL_FACE);let Et=ut.side===Qs;re&&(Et=!Et),Ht(Et),ut.blending===hl&&ut.transparent===!1?rt(wa):rt(ut.blending,ut.blendEquation,ut.blendSrc,ut.blendDst,ut.blendEquationAlpha,ut.blendSrcAlpha,ut.blendDstAlpha,ut.blendColor,ut.blendAlpha,ut.premultipliedAlpha),r.setFunc(ut.depthFunc),r.setTest(ut.depthTest),r.setMask(ut.depthWrite),s.setMask(ut.colorWrite);let At=ut.stencilWrite;o.setTest(At),At&&(o.setMask(ut.stencilWriteMask),o.setFunc(ut.stencilFunc,ut.stencilRef,ut.stencilFuncMask),o.setOp(ut.stencilFail,ut.stencilZFail,ut.stencilZPass)),z(ut.polygonOffset,ut.polygonOffsetFactor,ut.polygonOffsetUnits),ut.alphaToCoverage===!0?nt(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(ut){F!==ut&&(ut?n.frontFace(n.CW):n.frontFace(n.CCW),F=ut)}function ne(ut){ut!==wg?(nt(n.CULL_FACE),ut!==u&&(ut===wp?n.cullFace(n.BACK):ut===Mg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),u=ut}function bt(ut){ut!==y&&(N&&n.lineWidth(ut),y=ut)}function z(ut,re,Et){ut?(nt(n.POLYGON_OFFSET_FILL),(C!==re||S!==Et)&&(n.polygonOffset(re,Et),C=re,S=Et)):ot(n.POLYGON_OFFSET_FILL)}function Z(ut){ut?nt(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function D(ut){ut===void 0&&(ut=n.TEXTURE0+P-1),T!==ut&&(n.activeTexture(ut),T=ut)}function U(ut,re,Et){Et===void 0&&(T===null?Et=n.TEXTURE0+P-1:Et=T);let At=G[Et];At===void 0&&(At={type:void 0,texture:void 0},G[Et]=At),(At.type!==ut||At.texture!==re)&&(T!==Et&&(n.activeTexture(Et),T=Et),n.bindTexture(ut,re||J[ut]),At.type=ut,At.texture=re)}function st(){let ut=G[T];ut!==void 0&&ut.type!==void 0&&(n.bindTexture(ut.type,null),ut.type=void 0,ut.texture=void 0)}function ct(){try{n.compressedTexImage2D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function pt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function _t(){try{n.texSubImage2D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Bt(){try{n.texSubImage3D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Nt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Xt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Yt(){try{n.texStorage2D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function It(){try{n.texStorage3D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Vt(){try{n.texImage2D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function Qt(){try{n.texImage3D.apply(n,arguments)}catch(ut){console.error("THREE.WebGLState:",ut)}}function ce(ut){X.equals(ut)===!1&&(n.scissor(ut.x,ut.y,ut.z,ut.w),X.copy(ut))}function jt(ut){q.equals(ut)===!1&&(n.viewport(ut.x,ut.y,ut.z,ut.w),q.copy(ut))}function we(ut,re){let Et=c.get(re);Et===void 0&&(Et=new WeakMap,c.set(re,Et));let At=Et.get(ut);At===void 0&&(At=n.getUniformBlockIndex(re,ut.name),Et.set(ut,At))}function at(ut,re){let At=c.get(re).get(ut);a.get(re)!==At&&(n.uniformBlockBinding(re,At,ut.__bindingPointIndex),a.set(re,At))}function He(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},T=null,G={},h={},f=new WeakMap,d=[],p=null,g=!1,b=null,v=null,m=null,x=null,w=null,_=null,A=null,E=new ze(0,0,0),M=0,L=!1,F=null,u=null,y=null,C=null,S=null,X.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:nt,disable:ot,bindFramebuffer:vt,drawBuffers:gt,useProgram:Mt,setBlending:rt,setMaterial:ke,setFlipSided:Ht,setCullFace:ne,setLineWidth:bt,setPolygonOffset:z,setScissorTest:Z,activeTexture:D,bindTexture:U,unbindTexture:st,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:Vt,texImage3D:Qt,updateUBOMapping:we,uniformBlockBinding:at,texStorage2D:Yt,texStorage3D:It,texSubImage2D:_t,texSubImage3D:Bt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:Xt,scissor:ce,viewport:jt,reset:He}}function v2(n,t,e,i){let s=t7(i);switch(e){case P2:return n*t;case L2:return n*t;case D2:return n*t*2;case U2:return n*t/s.components*s.byteLength;case Qu:return n*t/s.components*s.byteLength;case N2:return n*t*2/s.components*s.byteLength;case td:return n*t*2/s.components*s.byteLength;case I2:return n*t*3/s.components*s.byteLength;case Lr:return n*t*4/s.components*s.byteLength;case ed:return n*t*4/s.components*s.byteLength;case D1:case U1:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case N1:case z1:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Jf:case Kf:return Math.max(n,16)*Math.max(t,8)/4;case jf:case $f:return Math.max(n,8)*Math.max(t,8)/2;case qf:case Qf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case iu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case su:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ou:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case au:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case cu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case pu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case F1:case mu:case gu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case z2:case xu:return Math.ceil(n/4)*Math.ceil(t/4)*8;case vu:case yu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t7(n){switch(n){case Qo:case C2:return{byteLength:1,components:1};case _0:case R2:case S0:return{byteLength:2,components:1};case Ku:case qu:return{byteLength:2,components:4};case pc:case $u:case _o:return{byteLength:4,components:1};case k2:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function e7(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new vn,h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,U){return p?new OffscreenCanvas(D,U):X1("canvas")}function b(D,U,st){let ct=1,pt=Z(D);if((pt.width>st||pt.height>st)&&(ct=st/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let _t=Math.floor(ct*pt.width),Bt=Math.floor(ct*pt.height);f===void 0&&(f=g(_t,Bt));let Nt=U?g(_t,Bt):f;return Nt.width=_t,Nt.height=Bt,Nt.getContext("2d").drawImage(D,0,0,_t,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+_t+"x"+Bt+")."),Nt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),D;return D}function v(D){return D.generateMipmaps&&D.minFilter!==qs&&D.minFilter!==ps}function m(D){n.generateMipmap(D)}function x(D,U,st,ct,pt=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let _t=U;if(U===n.RED&&(st===n.FLOAT&&(_t=n.R32F),st===n.HALF_FLOAT&&(_t=n.R16F),st===n.UNSIGNED_BYTE&&(_t=n.R8)),U===n.RED_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.R8UI),st===n.UNSIGNED_SHORT&&(_t=n.R16UI),st===n.UNSIGNED_INT&&(_t=n.R32UI),st===n.BYTE&&(_t=n.R8I),st===n.SHORT&&(_t=n.R16I),st===n.INT&&(_t=n.R32I)),U===n.RG&&(st===n.FLOAT&&(_t=n.RG32F),st===n.HALF_FLOAT&&(_t=n.RG16F),st===n.UNSIGNED_BYTE&&(_t=n.RG8)),U===n.RG_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RG8UI),st===n.UNSIGNED_SHORT&&(_t=n.RG16UI),st===n.UNSIGNED_INT&&(_t=n.RG32UI),st===n.BYTE&&(_t=n.RG8I),st===n.SHORT&&(_t=n.RG16I),st===n.INT&&(_t=n.RG32I)),U===n.RGB_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RGB8UI),st===n.UNSIGNED_SHORT&&(_t=n.RGB16UI),st===n.UNSIGNED_INT&&(_t=n.RGB32UI),st===n.BYTE&&(_t=n.RGB8I),st===n.SHORT&&(_t=n.RGB16I),st===n.INT&&(_t=n.RGB32I)),U===n.RGBA_INTEGER&&(st===n.UNSIGNED_BYTE&&(_t=n.RGBA8UI),st===n.UNSIGNED_SHORT&&(_t=n.RGBA16UI),st===n.UNSIGNED_INT&&(_t=n.RGBA32UI),st===n.BYTE&&(_t=n.RGBA8I),st===n.SHORT&&(_t=n.RGBA16I),st===n.INT&&(_t=n.RGBA32I)),U===n.RGB&&st===n.UNSIGNED_INT_5_9_9_9_REV&&(_t=n.RGB9_E5),U===n.RGBA){let Bt=pt?V1:Dn.getTransfer(ct);st===n.FLOAT&&(_t=n.RGBA32F),st===n.HALF_FLOAT&&(_t=n.RGBA16F),st===n.UNSIGNED_BYTE&&(_t=Bt===ei?n.SRGB8_ALPHA8:n.RGBA8),st===n.UNSIGNED_SHORT_4_4_4_4&&(_t=n.RGBA4),st===n.UNSIGNED_SHORT_5_5_5_1&&(_t=n.RGB5_A1)}return(_t===n.R16F||_t===n.R32F||_t===n.RG16F||_t===n.RG32F||_t===n.RGBA16F||_t===n.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function w(D,U){let st;return D?U===null||U===pc||U===xl?st=n.DEPTH24_STENCIL8:U===_o?st=n.DEPTH32F_STENCIL8:U===_0&&(st=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===pc||U===xl?st=n.DEPTH_COMPONENT24:U===_o?st=n.DEPTH_COMPONENT32F:U===_0&&(st=n.DEPTH_COMPONENT16),st}function _(D,U){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==qs&&D.minFilter!==ps?Math.log2(Math.max(U.width,U.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?U.mipmaps.length:1}function A(D){let U=D.target;U.removeEventListener("dispose",A),M(U),U.isVideoTexture&&h.delete(U)}function E(D){let U=D.target;U.removeEventListener("dispose",E),F(U)}function M(D){let U=i.get(D);if(U.__webglInit===void 0)return;let st=D.source,ct=d.get(st);if(ct){let pt=ct[U.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&L(D),Object.keys(ct).length===0&&d.delete(st)}i.remove(D)}function L(D){let U=i.get(D);n.deleteTexture(U.__webglTexture);let st=D.source,ct=d.get(st);delete ct[U.__cacheKey],o.memory.textures--}function F(D){let U=i.get(D);if(D.depthTexture&&D.depthTexture.dispose(),D.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(U.__webglFramebuffer[ct]))for(let pt=0;pt<U.__webglFramebuffer[ct].length;pt++)n.deleteFramebuffer(U.__webglFramebuffer[ct][pt]);else n.deleteFramebuffer(U.__webglFramebuffer[ct]);U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer[ct])}else{if(Array.isArray(U.__webglFramebuffer))for(let ct=0;ct<U.__webglFramebuffer.length;ct++)n.deleteFramebuffer(U.__webglFramebuffer[ct]);else n.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&n.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&n.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ct=0;ct<U.__webglColorRenderbuffer.length;ct++)U.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(U.__webglColorRenderbuffer[ct]);U.__webglDepthRenderbuffer&&n.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let st=D.textures;for(let ct=0,pt=st.length;ct<pt;ct++){let _t=i.get(st[ct]);_t.__webglTexture&&(n.deleteTexture(_t.__webglTexture),o.memory.textures--),i.remove(st[ct])}i.remove(D)}let u=0;function y(){u=0}function C(){let D=u;return D>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+s.maxTextures),u+=1,D}function S(D){let U=[];return U.push(D.wrapS),U.push(D.wrapT),U.push(D.wrapR||0),U.push(D.magFilter),U.push(D.minFilter),U.push(D.anisotropy),U.push(D.internalFormat),U.push(D.format),U.push(D.type),U.push(D.generateMipmaps),U.push(D.premultiplyAlpha),U.push(D.flipY),U.push(D.unpackAlignment),U.push(D.colorSpace),U.join()}function P(D,U){let st=i.get(D);if(D.isVideoTexture&&bt(D),D.isRenderTargetTexture===!1&&D.version>0&&st.__version!==D.version){let ct=D.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(st,D,U);return}}e.bindTexture(n.TEXTURE_2D,st.__webglTexture,n.TEXTURE0+U)}function N(D,U){let st=i.get(D);if(D.version>0&&st.__version!==D.version){q(st,D,U);return}e.bindTexture(n.TEXTURE_2D_ARRAY,st.__webglTexture,n.TEXTURE0+U)}function k(D,U){let st=i.get(D);if(D.version>0&&st.__version!==D.version){q(st,D,U);return}e.bindTexture(n.TEXTURE_3D,st.__webglTexture,n.TEXTURE0+U)}function I(D,U){let st=i.get(D);if(D.version>0&&st.__version!==D.version){O(st,D,U);return}e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture,n.TEXTURE0+U)}let T={[dc]:n.REPEAT,[uc]:n.CLAMP_TO_EDGE,[Zf]:n.MIRRORED_REPEAT},G={[qs]:n.NEAREST,[Qg]:n.NEAREST_MIPMAP_NEAREST,[f1]:n.NEAREST_MIPMAP_LINEAR,[ps]:n.LINEAR,[nf]:n.LINEAR_MIPMAP_NEAREST,[dr]:n.LINEAR_MIPMAP_LINEAR},B={[ix]:n.NEVER,[lx]:n.ALWAYS,[sx]:n.LESS,[O2]:n.LEQUAL,[rx]:n.EQUAL,[cx]:n.GEQUAL,[ox]:n.GREATER,[ax]:n.NOTEQUAL};function W(D,U){if(U.type===_o&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===ps||U.magFilter===nf||U.magFilter===f1||U.magFilter===dr||U.minFilter===ps||U.minFilter===nf||U.minFilter===f1||U.minFilter===dr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,T[U.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,T[U.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,T[U.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,G[U.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,G[U.minFilter]),U.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,B[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===qs||U.minFilter!==f1&&U.minFilter!==dr||U.type===_o&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function X(D,U){let st=!1;D.__webglInit===void 0&&(D.__webglInit=!0,U.addEventListener("dispose",A));let ct=U.source,pt=d.get(ct);pt===void 0&&(pt={},d.set(ct,pt));let _t=S(U);if(_t!==D.__cacheKey){pt[_t]===void 0&&(pt[_t]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,st=!0),pt[_t].usedTimes++;let Bt=pt[D.__cacheKey];Bt!==void 0&&(pt[D.__cacheKey].usedTimes--,Bt.usedTimes===0&&L(U)),D.__cacheKey=_t,D.__webglTexture=pt[_t].texture}return st}function q(D,U,st){let ct=n.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ct=n.TEXTURE_3D);let pt=X(D,U),_t=U.source;e.bindTexture(ct,D.__webglTexture,n.TEXTURE0+st);let Bt=i.get(_t);if(_t.version!==Bt.__version||pt===!0){e.activeTexture(n.TEXTURE0+st);let Nt=Dn.getPrimaries(Dn.workingColorSpace),Xt=U.colorSpace===ba?null:Dn.getPrimaries(U.colorSpace),Yt=U.colorSpace===ba||Nt===Xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let It=b(U.image,!1,s.maxTextureSize);It=z(U,It);let Vt=r.convert(U.format,U.colorSpace),Qt=r.convert(U.type),ce=x(U.internalFormat,Vt,Qt,U.colorSpace,U.isVideoTexture);W(ct,U);let jt,we=U.mipmaps,at=U.isVideoTexture!==!0,He=Bt.__version===void 0||pt===!0,ut=_t.dataReady,re=_(U,It);if(U.isDepthTexture)ce=w(U.format===vl,U.type),He&&(at?e.texStorage2D(n.TEXTURE_2D,1,ce,It.width,It.height):e.texImage2D(n.TEXTURE_2D,0,ce,It.width,It.height,0,Vt,Qt,null));else if(U.isDataTexture)if(we.length>0){at&&He&&e.texStorage2D(n.TEXTURE_2D,re,ce,we[0].width,we[0].height);for(let Et=0,At=we.length;Et<At;Et++)jt=we[Et],at?ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,jt.width,jt.height,Vt,Qt,jt.data):e.texImage2D(n.TEXTURE_2D,Et,ce,jt.width,jt.height,0,Vt,Qt,jt.data);U.generateMipmaps=!1}else at?(He&&e.texStorage2D(n.TEXTURE_2D,re,ce,It.width,It.height),ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,It.width,It.height,Vt,Qt,It.data)):e.texImage2D(n.TEXTURE_2D,0,ce,It.width,It.height,0,Vt,Qt,It.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){at&&He&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,ce,we[0].width,we[0].height,It.depth);for(let Et=0,At=we.length;Et<At;Et++)if(jt=we[Et],U.format!==Lr)if(Vt!==null)if(at){if(ut)if(U.layerUpdates.size>0){let oe=v2(jt.width,jt.height,U.format,U.type);for(let ie of U.layerUpdates){let le=jt.data.subarray(ie*oe/jt.data.BYTES_PER_ELEMENT,(ie+1)*oe/jt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,ie,jt.width,jt.height,1,Vt,le,0,0)}U.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,jt.width,jt.height,It.depth,Vt,jt.data,0,0)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Et,ce,jt.width,jt.height,It.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Et,0,0,0,jt.width,jt.height,It.depth,Vt,Qt,jt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Et,ce,jt.width,jt.height,It.depth,0,Vt,Qt,jt.data)}else{at&&He&&e.texStorage2D(n.TEXTURE_2D,re,ce,we[0].width,we[0].height);for(let Et=0,At=we.length;Et<At;Et++)jt=we[Et],U.format!==Lr?Vt!==null?at?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,Et,0,0,jt.width,jt.height,Vt,jt.data):e.compressedTexImage2D(n.TEXTURE_2D,Et,ce,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,jt.width,jt.height,Vt,Qt,jt.data):e.texImage2D(n.TEXTURE_2D,Et,ce,jt.width,jt.height,0,Vt,Qt,jt.data)}else if(U.isDataArrayTexture)if(at){if(He&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,ce,It.width,It.height,It.depth),ut)if(U.layerUpdates.size>0){let Et=v2(It.width,It.height,U.format,U.type);for(let At of U.layerUpdates){let oe=It.data.subarray(At*Et/It.data.BYTES_PER_ELEMENT,(At+1)*Et/It.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,At,It.width,It.height,1,Vt,Qt,oe)}U.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,It.width,It.height,It.depth,Vt,Qt,It.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,It.width,It.height,It.depth,0,Vt,Qt,It.data);else if(U.isData3DTexture)at?(He&&e.texStorage3D(n.TEXTURE_3D,re,ce,It.width,It.height,It.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,It.width,It.height,It.depth,Vt,Qt,It.data)):e.texImage3D(n.TEXTURE_3D,0,ce,It.width,It.height,It.depth,0,Vt,Qt,It.data);else if(U.isFramebufferTexture){if(He)if(at)e.texStorage2D(n.TEXTURE_2D,re,ce,It.width,It.height);else{let Et=It.width,At=It.height;for(let oe=0;oe<re;oe++)e.texImage2D(n.TEXTURE_2D,oe,ce,Et,At,0,Vt,Qt,null),Et>>=1,At>>=1}}else if(we.length>0){if(at&&He){let Et=Z(we[0]);e.texStorage2D(n.TEXTURE_2D,re,ce,Et.width,Et.height)}for(let Et=0,At=we.length;Et<At;Et++)jt=we[Et],at?ut&&e.texSubImage2D(n.TEXTURE_2D,Et,0,0,Vt,Qt,jt):e.texImage2D(n.TEXTURE_2D,Et,ce,Vt,Qt,jt);U.generateMipmaps=!1}else if(at){if(He){let Et=Z(It);e.texStorage2D(n.TEXTURE_2D,re,ce,Et.width,Et.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,Qt,It)}else e.texImage2D(n.TEXTURE_2D,0,ce,Vt,Qt,It);v(U)&&m(ct),Bt.__version=_t.version,U.onUpdate&&U.onUpdate(U)}D.__version=U.version}function O(D,U,st){if(U.image.length!==6)return;let ct=X(D,U),pt=U.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+st);let _t=i.get(pt);if(pt.version!==_t.__version||ct===!0){e.activeTexture(n.TEXTURE0+st);let Bt=Dn.getPrimaries(Dn.workingColorSpace),Nt=U.colorSpace===ba?null:Dn.getPrimaries(U.colorSpace),Xt=U.colorSpace===ba||Bt===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,U.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,U.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let Yt=U.isCompressedTexture||U.image[0].isCompressedTexture,It=U.image[0]&&U.image[0].isDataTexture,Vt=[];for(let At=0;At<6;At++)!Yt&&!It?Vt[At]=b(U.image[At],!0,s.maxCubemapSize):Vt[At]=It?U.image[At].image:U.image[At],Vt[At]=z(U,Vt[At]);let Qt=Vt[0],ce=r.convert(U.format,U.colorSpace),jt=r.convert(U.type),we=x(U.internalFormat,ce,jt,U.colorSpace),at=U.isVideoTexture!==!0,He=_t.__version===void 0||ct===!0,ut=pt.dataReady,re=_(U,Qt);W(n.TEXTURE_CUBE_MAP,U);let Et;if(Yt){at&&He&&e.texStorage2D(n.TEXTURE_CUBE_MAP,re,we,Qt.width,Qt.height);for(let At=0;At<6;At++){Et=Vt[At].mipmaps;for(let oe=0;oe<Et.length;oe++){let ie=Et[oe];U.format!==Lr?ce!==null?at?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,ie.width,ie.height,ce,ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,we,ie.width,ie.height,0,ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,0,0,ie.width,ie.height,ce,jt,ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe,we,ie.width,ie.height,0,ce,jt,ie.data)}}}else{if(Et=U.mipmaps,at&&He){Et.length>0&&re++;let At=Z(Vt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,re,we,At.width,At.height)}for(let At=0;At<6;At++)if(It){at?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Vt[At].width,Vt[At].height,ce,jt,Vt[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,we,Vt[At].width,Vt[At].height,0,ce,jt,Vt[At].data);for(let oe=0;oe<Et.length;oe++){let le=Et[oe].image[At].image;at?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,le.width,le.height,ce,jt,le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,we,le.width,le.height,0,ce,jt,le.data)}}else{at?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,ce,jt,Vt[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,we,ce,jt,Vt[At]);for(let oe=0;oe<Et.length;oe++){let ie=Et[oe];at?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,0,0,ce,jt,ie.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,oe+1,we,ce,jt,ie.image[At])}}}v(U)&&m(n.TEXTURE_CUBE_MAP),_t.__version=pt.version,U.onUpdate&&U.onUpdate(U)}D.__version=U.version}function J(D,U,st,ct,pt,_t){let Bt=r.convert(st.format,st.colorSpace),Nt=r.convert(st.type),Xt=x(st.internalFormat,Bt,Nt,st.colorSpace);if(!i.get(U).__hasExternalTextures){let It=Math.max(1,U.width>>_t),Vt=Math.max(1,U.height>>_t);pt===n.TEXTURE_3D||pt===n.TEXTURE_2D_ARRAY?e.texImage3D(pt,_t,Xt,It,Vt,U.depth,0,Bt,Nt,null):e.texImage2D(pt,_t,Xt,It,Vt,0,Bt,Nt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),ne(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,pt,i.get(st).__webglTexture,0,Ht(U)):(pt===n.TEXTURE_2D||pt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,pt,i.get(st).__webglTexture,_t),e.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(D,U,st){if(n.bindRenderbuffer(n.RENDERBUFFER,D),U.depthBuffer){let ct=U.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,_t=w(U.stencilBuffer,pt),Bt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=Ht(U);ne(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Nt,_t,U.width,U.height):st?n.renderbufferStorageMultisample(n.RENDERBUFFER,Nt,_t,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,_t,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Bt,n.RENDERBUFFER,D)}else{let ct=U.textures;for(let pt=0;pt<ct.length;pt++){let _t=ct[pt],Bt=r.convert(_t.format,_t.colorSpace),Nt=r.convert(_t.type),Xt=x(_t.internalFormat,Bt,Nt,_t.colorSpace),Yt=Ht(U);st&&ne(U)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt,Xt,U.width,U.height):ne(U)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt,Xt,U.width,U.height):n.renderbufferStorage(n.RENDERBUFFER,Xt,U.width,U.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ot(D,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(U.depthTexture).__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),P(U.depthTexture,0);let ct=i.get(U.depthTexture).__webglTexture,pt=Ht(U);if(U.depthTexture.format===fl)ne(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ct,0);else if(U.depthTexture.format===vl)ne(U)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function vt(D){let U=i.get(D),st=D.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==D.depthTexture){let ct=D.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ct){let pt=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),U.__depthDisposeCallback=pt}U.__boundDepthTexture=ct}if(D.depthTexture&&!U.__autoAllocateDepthBuffer){if(st)throw new Error("target.depthTexture not supported in Cube render targets");ot(U.__webglFramebuffer,D)}else if(st){U.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer[ct]),U.__webglDepthbuffer[ct]===void 0)U.__webglDepthbuffer[ct]=n.createRenderbuffer(),nt(U.__webglDepthbuffer[ct],D,!1);else{let pt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=U.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,_t),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=n.createRenderbuffer(),nt(U.__webglDepthbuffer,D,!1);else{let ct=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=U.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(D,U,st){let ct=i.get(D);U!==void 0&&J(ct.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),st!==void 0&&vt(D)}function Mt(D){let U=D.texture,st=i.get(D),ct=i.get(U);D.addEventListener("dispose",E);let pt=D.textures,_t=D.isWebGLCubeRenderTarget===!0,Bt=pt.length>1;if(Bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=U.version,o.memory.textures++),_t){st.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(U.mipmaps&&U.mipmaps.length>0){st.__webglFramebuffer[Nt]=[];for(let Xt=0;Xt<U.mipmaps.length;Xt++)st.__webglFramebuffer[Nt][Xt]=n.createFramebuffer()}else st.__webglFramebuffer[Nt]=n.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){st.__webglFramebuffer=[];for(let Nt=0;Nt<U.mipmaps.length;Nt++)st.__webglFramebuffer[Nt]=n.createFramebuffer()}else st.__webglFramebuffer=n.createFramebuffer();if(Bt)for(let Nt=0,Xt=pt.length;Nt<Xt;Nt++){let Yt=i.get(pt[Nt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&ne(D)===!1){st.__webglMultisampledFramebuffer=n.createFramebuffer(),st.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,st.__webglMultisampledFramebuffer);for(let Nt=0;Nt<pt.length;Nt++){let Xt=pt[Nt];st.__webglColorRenderbuffer[Nt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,st.__webglColorRenderbuffer[Nt]);let Yt=r.convert(Xt.format,Xt.colorSpace),It=r.convert(Xt.type),Vt=x(Xt.internalFormat,Yt,It,Xt.colorSpace,D.isXRRenderTarget===!0),Qt=Ht(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Vt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,st.__webglColorRenderbuffer[Nt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(st.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(st.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(_t){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),W(n.TEXTURE_CUBE_MAP,U);for(let Nt=0;Nt<6;Nt++)if(U.mipmaps&&U.mipmaps.length>0)for(let Xt=0;Xt<U.mipmaps.length;Xt++)J(st.__webglFramebuffer[Nt][Xt],D,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Xt);else J(st.__webglFramebuffer[Nt],D,U,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);v(U)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Nt=0,Xt=pt.length;Nt<Xt;Nt++){let Yt=pt[Nt],It=i.get(Yt);e.bindTexture(n.TEXTURE_2D,It.__webglTexture),W(n.TEXTURE_2D,Yt),J(st.__webglFramebuffer,D,Yt,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,0),v(Yt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let Nt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Nt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(Nt,ct.__webglTexture),W(Nt,U),U.mipmaps&&U.mipmaps.length>0)for(let Xt=0;Xt<U.mipmaps.length;Xt++)J(st.__webglFramebuffer[Xt],D,U,n.COLOR_ATTACHMENT0,Nt,Xt);else J(st.__webglFramebuffer,D,U,n.COLOR_ATTACHMENT0,Nt,0);v(U)&&m(Nt),e.unbindTexture()}D.depthBuffer&&vt(D)}function Zt(D){let U=D.textures;for(let st=0,ct=U.length;st<ct;st++){let pt=U[st];if(v(pt)){let _t=D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Bt=i.get(pt).__webglTexture;e.bindTexture(_t,Bt),m(_t),e.unbindTexture()}}}let ee=[],rt=[];function ke(D){if(D.samples>0){if(ne(D)===!1){let U=D.textures,st=D.width,ct=D.height,pt=n.COLOR_BUFFER_BIT,_t=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(D),Nt=U.length>1;if(Nt)for(let Xt=0;Xt<U.length;Xt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Xt=0;Xt<U.length;Xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(pt|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(pt|=n.STENCIL_BUFFER_BIT)),Nt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Xt]);let Yt=i.get(U[Xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,st,ct,0,0,st,ct,pt,n.NEAREST),c===!0&&(ee.length=0,rt.length=0,ee.push(n.COLOR_ATTACHMENT0+Xt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(ee.push(_t),rt.push(_t),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,rt)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Nt)for(let Xt=0;Xt<U.length;Xt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[Xt]);let Yt=i.get(U[Xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let U=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[U])}}}function Ht(D){return Math.min(s.maxSamples,D.samples)}function ne(D){let U=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function bt(D){let U=o.render.frame;h.get(D)!==U&&(h.set(D,U),D.update())}function z(D,U){let st=D.colorSpace,ct=D.format,pt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||st!==Ea&&st!==ba&&(Dn.getTransfer(st)===ei?(ct!==Lr||pt!==Qo)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",st)),U}function Z(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=y,this.setTexture2D=P,this.setTexture2DArray=N,this.setTexture3D=k,this.setTextureCube=I,this.rebindTextures=gt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=ne}function n7(n,t){function e(i,s=ba){let r,o=Dn.getTransfer(s);if(i===Qo)return n.UNSIGNED_BYTE;if(i===Ku)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===k2)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===C2)return n.BYTE;if(i===R2)return n.SHORT;if(i===_0)return n.UNSIGNED_SHORT;if(i===$u)return n.INT;if(i===pc)return n.UNSIGNED_INT;if(i===_o)return n.FLOAT;if(i===S0)return n.HALF_FLOAT;if(i===P2)return n.ALPHA;if(i===I2)return n.RGB;if(i===Lr)return n.RGBA;if(i===L2)return n.LUMINANCE;if(i===D2)return n.LUMINANCE_ALPHA;if(i===fl)return n.DEPTH_COMPONENT;if(i===vl)return n.DEPTH_STENCIL;if(i===U2)return n.RED;if(i===Qu)return n.RED_INTEGER;if(i===N2)return n.RG;if(i===td)return n.RG_INTEGER;if(i===ed)return n.RGBA_INTEGER;if(i===D1||i===U1||i===N1||i===z1)if(o===ei)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===D1)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===U1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===N1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===z1)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===D1)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===U1)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===N1)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===z1)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jf||i===Jf||i===$f||i===Kf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===jf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$f)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qf||i===Qf||i===tu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qf||i===Qf)return o===ei?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eu||i===nu||i===iu||i===su||i===ru||i===ou||i===au||i===cu||i===lu||i===hu||i===fu||i===uu||i===du||i===pu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===iu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===su)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ru)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ou)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===au)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===du)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pu)return o===ei?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===F1||i===mu||i===gu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===F1)return o===ei?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===z2||i===xu||i===vu||i===yu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===F1)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xl?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Uu=class extends ur{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ms=class extends Hs{constructor(){super(),this.isGroup=!0,this.type="Group"}},i7={type:"move"},y0=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new yt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new yt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new yt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new yt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let b of t.hand.values()){let v=e.getJointPose(b,i),m=this._getHandJoint(l,b);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;l.inputState.pinching&&d>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(i7)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ms;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},s7=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,r7=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Ts,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ur({vertexShader:s7,fragmentShader:r7,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Cn(new bl(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Ta{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,p=null,g=null,b=new Nu,v=e.getContextAttributes(),m=null,x=null,w=[],_=[],A=new vn,E=null,M=new ur;M.layers.enable(1),M.viewport=new xn;let L=new ur;L.layers.enable(2),L.viewport=new xn;let F=[M,L],u=new Uu;u.layers.enable(1),u.layers.enable(2);let y=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let J=w[O];return J===void 0&&(J=new y0,w[O]=J),J.getTargetRaySpace()},this.getControllerGrip=function(O){let J=w[O];return J===void 0&&(J=new y0,w[O]=J),J.getGripSpace()},this.getHand=function(O){let J=w[O];return J===void 0&&(J=new y0,w[O]=J),J.getHandSpace()};function S(O){let J=_.indexOf(O.inputSource);if(J===-1)return;let nt=w[J];nt!==void 0&&(nt.update(O.inputSource,O.frame,l||o),nt.dispatchEvent({type:O.type,data:O.inputSource}))}function P(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let O=0;O<w.length;O++){let J=_[O];J!==null&&(_[O]=null,w[O].disconnect(J))}y=null,C=null,b.reset(),t.setRenderTarget(m),p=null,d=null,f=null,s=null,x=null,q.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),v.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){let J={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new ta(p.framebufferWidth,p.framebufferHeight,{format:Lr,type:Qo,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil})}else{let J=null,nt=null,ot=null;v.depth&&(ot=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=v.stencil?vl:fl,nt=v.stencil?xl:pc);let vt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(vt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ta(d.textureWidth,d.textureHeight,{format:Lr,type:Qo,depthTexture:new eh(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function N(O){for(let J=0;J<O.removed.length;J++){let nt=O.removed[J],ot=_.indexOf(nt);ot>=0&&(_[ot]=null,w[ot].disconnect(nt))}for(let J=0;J<O.added.length;J++){let nt=O.added[J],ot=_.indexOf(nt);if(ot===-1){for(let gt=0;gt<w.length;gt++)if(gt>=_.length){_.push(nt),ot=gt;break}else if(_[gt]===null){_[gt]=nt,ot=gt;break}if(ot===-1)break}let vt=w[ot];vt&&vt.connect(nt)}}let k=new yt,I=new yt;function T(O,J,nt){k.setFromMatrixPosition(J.matrixWorld),I.setFromMatrixPosition(nt.matrixWorld);let ot=k.distanceTo(I),vt=J.projectionMatrix.elements,gt=nt.projectionMatrix.elements,Mt=vt[14]/(vt[10]-1),Zt=vt[14]/(vt[10]+1),ee=(vt[9]+1)/vt[5],rt=(vt[9]-1)/vt[5],ke=(vt[8]-1)/vt[0],Ht=(gt[8]+1)/gt[0],ne=Mt*ke,bt=Mt*Ht,z=ot/(-ke+Ht),Z=z*-ke;if(J.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Z),O.translateZ(z),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),vt[10]===-1)O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let D=Mt+z,U=Zt+z,st=ne-Z,ct=bt+(ot-Z),pt=ee*Zt/U*D,_t=rt*Zt/U*D;O.projectionMatrix.makePerspective(st,ct,pt,_t,D,U),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function G(O,J){J===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(J.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let J=O.near,nt=O.far;b.texture!==null&&(b.depthNear>0&&(J=b.depthNear),b.depthFar>0&&(nt=b.depthFar)),u.near=L.near=M.near=J,u.far=L.far=M.far=nt,(y!==u.near||C!==u.far)&&(s.updateRenderState({depthNear:u.near,depthFar:u.far}),y=u.near,C=u.far);let ot=O.parent,vt=u.cameras;G(u,ot);for(let gt=0;gt<vt.length;gt++)G(vt[gt],ot);vt.length===2?T(u,M,L):u.projectionMatrix.copy(M.projectionMatrix),B(O,u,ot)};function B(O,J,nt){nt===null?O.matrix.copy(J.matrixWorld):(O.matrix.copy(nt.matrixWorld),O.matrix.invert(),O.matrix.multiply(J.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(J.projectionMatrix),O.projectionMatrixInverse.copy(J.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=bu*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return u},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(O){c=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(u)};let W=null;function X(O,J){if(h=J.getViewerPose(l||o),g=J,h!==null){let nt=h.views;p!==null&&(t.setRenderTargetFramebuffer(x,p.framebuffer),t.setRenderTarget(x));let ot=!1;nt.length!==u.cameras.length&&(u.cameras.length=0,ot=!0);for(let gt=0;gt<nt.length;gt++){let Mt=nt[gt],Zt=null;if(p!==null)Zt=p.getViewport(Mt);else{let rt=f.getViewSubImage(d,Mt);Zt=rt.viewport,gt===0&&(t.setRenderTargetTextures(x,rt.colorTexture,d.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(x))}let ee=F[gt];ee===void 0&&(ee=new ur,ee.layers.enable(gt),ee.viewport=new xn,F[gt]=ee),ee.matrix.fromArray(Mt.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Mt.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),gt===0&&(u.matrix.copy(ee.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale)),ot===!0&&u.cameras.push(ee)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")){let gt=f.getDepthInformation(nt[0]);gt&&gt.isValid&&gt.texture&&b.init(t,gt,s.renderState)}}for(let nt=0;nt<w.length;nt++){let ot=_[nt],vt=w[nt];ot!==null&&vt!==void 0&&vt.update(ot,J,l||o)}W&&W(O,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),g=null}let q=new G2;q.setAnimationLoop(X),this.setAnimationLoop=function(O){W=O},this.dispose=function(){}}},ac=new Vs,o7=new Mn;function a7(n,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function i(v,m){m.color.getRGB(v.fogColor.value,H2(n)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,x,w,_){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),f(v,m)):m.isMeshPhongMaterial?(r(v,m),h(v,m)):m.isMeshStandardMaterial?(r(v,m),d(v,m),m.isMeshPhysicalMaterial&&p(v,m,_)):m.isMeshMatcapMaterial?(r(v,m),g(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),b(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?c(v,m,x,w):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Qs&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Qs&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let x=t.get(m),w=x.envMap,_=x.envMapRotation;w&&(v.envMap.value=w,ac.copy(_),ac.x*=-1,ac.y*=-1,ac.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ac.y*=-1,ac.z*=-1),v.envMapRotation.value.setFromMatrix4(o7.makeRotationFromEuler(ac)),v.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,x,w){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*x,v.scale.value=w*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function d(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,x){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qs&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,m){m.matcap&&(v.matcap.value=m.matcap)}function b(v,m){let x=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function c7(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){let _=w.program;i.uniformBlockBinding(x,_)}function l(x,w){let _=s[x.id];_===void 0&&(g(x),_=h(x),s[x.id]=_,x.addEventListener("dispose",v));let A=w.program;i.updateUBOMapping(x,A);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let w=f();x.__bindingPointIndex=w;let _=n.createBuffer(),A=x.__size,E=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,_),_}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let w=s[x.id],_=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let E=0,M=_.length;E<M;E++){let L=Array.isArray(_[E])?_[E]:[_[E]];for(let F=0,u=L.length;F<u;F++){let y=L[F];if(p(y,E,F,A)===!0){let C=y.__offset,S=Array.isArray(y.value)?y.value:[y.value],P=0;for(let N=0;N<S.length;N++){let k=S[N],I=b(k);typeof k=="number"||typeof k=="boolean"?(y.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,C+P,y.__data)):k.isMatrix3?(y.__data[0]=k.elements[0],y.__data[1]=k.elements[1],y.__data[2]=k.elements[2],y.__data[3]=0,y.__data[4]=k.elements[3],y.__data[5]=k.elements[4],y.__data[6]=k.elements[5],y.__data[7]=0,y.__data[8]=k.elements[6],y.__data[9]=k.elements[7],y.__data[10]=k.elements[8],y.__data[11]=0):(k.toArray(y.__data,P),P+=I.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,y.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(x,w,_,A){let E=x.value,M=w+"_"+_;if(A[M]===void 0)return typeof E=="number"||typeof E=="boolean"?A[M]=E:A[M]=E.clone(),!0;{let L=A[M];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return A[M]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(x){let w=x.uniforms,_=0,A=16;for(let M=0,L=w.length;M<L;M++){let F=Array.isArray(w[M])?w[M]:[w[M]];for(let u=0,y=F.length;u<y;u++){let C=F[u],S=Array.isArray(C.value)?C.value:[C.value];for(let P=0,N=S.length;P<N;P++){let k=S[P],I=b(k),T=_%A,G=T%I.boundary,B=T+G;_+=G,B!==0&&A-B<I.storage&&(_+=A-B),C.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=I.storage}}}let E=_%A;return E>0&&(_+=A-E),x.__size=_,x.__cache={},this}function b(x){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function v(x){let w=x.target;w.removeEventListener("dispose",v);let _=o.indexOf(w.__bindingPointIndex);o.splice(_,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}var nh=class{constructor(t={}){let{canvas:e=fx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),g=new Int32Array(4),b=null,v=null,m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ir,this.toneMapping=Ma,this.toneMappingExposure=1;let w=this,_=!1,A=0,E=0,M=null,L=-1,F=null,u=new xn,y=new xn,C=null,S=new ze(0),P=0,N=e.width,k=e.height,I=1,T=null,G=null,B=new xn(0,0,N,k),W=new xn(0,0,N,k),X=!1,q=new Q1,O=!1,J=!1,nt=new Mn,ot=new Mn,vt=new yt,gt=new xn,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function ee(){return M===null?I:1}let rt=i;function ke(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ju}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",ie,!1),rt===null){let H="webgl2";if(rt=ke(H,R),rt===null)throw ke(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let Ht,ne,bt,z,Z,D,U,st,ct,pt,_t,Bt,Nt,Xt,Yt,It,Vt,Qt,ce,jt,we,at,He,ut;function re(){Ht=new Sv(rt),Ht.init(),at=new n7(rt,Ht),ne=new vv(rt,Ht,t,at),bt=new Qy(rt),ne.reverseDepthBuffer&&bt.buffers.depth.setReversed(!0),z=new Ev(rt),Z=new By,D=new e7(rt,Ht,bt,Z,ne,at,z),U=new _v(w),st=new Mv(w),ct=new Dx(rt),He=new gv(rt,ct),pt=new Tv(rt,ct,z,He),_t=new Rv(rt,pt,ct,z),ce=new Cv(rt,ne,D),It=new yv(Z),Bt=new Oy(w,U,st,Ht,ne,He,It),Nt=new a7(w,Z),Xt=new Hy,Yt=new jy(Ht),Qt=new mv(w,U,st,bt,_t,d,c),Vt=new Ky(w,_t,ne),ut=new c7(rt,z,ne,bt),jt=new xv(rt,Ht,z),we=new Av(rt,Ht,z),z.programs=Bt.programs,w.capabilities=ne,w.extensions=Ht,w.properties=Z,w.renderLists=Xt,w.shadowMap=Vt,w.state=bt,w.info=z}re();let Et=new zu(w,rt);this.xr=Et,this.getContext=function(){return rt},this.getContextAttributes=function(){return rt.getContextAttributes()},this.forceContextLoss=function(){let R=Ht.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Ht.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(R){R!==void 0&&(I=R,this.setSize(N,k,!1))},this.getSize=function(R){return R.set(N,k)},this.setSize=function(R,H,j=!0){if(Et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=R,k=H,e.width=Math.floor(R*I),e.height=Math.floor(H*I),j===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(N*I,k*I).floor()},this.setDrawingBufferSize=function(R,H,j){N=R,k=H,I=j,e.width=Math.floor(R*j),e.height=Math.floor(H*j),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(u)},this.getViewport=function(R){return R.copy(B)},this.setViewport=function(R,H,j,Y){R.isVector4?B.set(R.x,R.y,R.z,R.w):B.set(R,H,j,Y),bt.viewport(u.copy(B).multiplyScalar(I).round())},this.getScissor=function(R){return R.copy(W)},this.setScissor=function(R,H,j,Y){R.isVector4?W.set(R.x,R.y,R.z,R.w):W.set(R,H,j,Y),bt.scissor(y.copy(W).multiplyScalar(I).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(R){bt.setScissorTest(X=R)},this.setOpaqueSort=function(R){T=R},this.setTransparentSort=function(R){G=R},this.getClearColor=function(R){return R.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(R=!0,H=!0,j=!0){let Y=0;if(R){let V=!1;if(M!==null){let Q=M.texture.format;V=Q===ed||Q===td||Q===Qu}if(V){let Q=M.texture.type,et=Q===Qo||Q===pc||Q===_0||Q===xl||Q===Ku||Q===qu,ht=Qt.getClearColor(),mt=Qt.getClearAlpha(),Ct=ht.r,ft=ht.g,Rt=ht.b;et?(p[0]=Ct,p[1]=ft,p[2]=Rt,p[3]=mt,rt.clearBufferuiv(rt.COLOR,0,p)):(g[0]=Ct,g[1]=ft,g[2]=Rt,g[3]=mt,rt.clearBufferiv(rt.COLOR,0,g))}else Y|=rt.COLOR_BUFFER_BIT}H&&(Y|=rt.DEPTH_BUFFER_BIT,rt.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),j&&(Y|=rt.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),rt.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",ie,!1),Xt.dispose(),Yt.dispose(),Z.dispose(),U.dispose(),st.dispose(),_t.dispose(),He.dispose(),ut.dispose(),Bt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",ir),Et.removeEventListener("sessionend",Ys),Jn.stop()};function At(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let R=z.autoReset,H=Vt.enabled,j=Vt.autoUpdate,Y=Vt.needsUpdate,V=Vt.type;re(),z.autoReset=R,Vt.enabled=H,Vt.autoUpdate=j,Vt.needsUpdate=Y,Vt.type=V}function ie(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function le(R){let H=R.target;H.removeEventListener("dispose",le),Ne(H)}function Ne(R){$e(R),Z.remove(R)}function $e(R){let H=Z.get(R).programs;H!==void 0&&(H.forEach(function(j){Bt.releaseProgram(j)}),R.isShaderMaterial&&Bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,j,Y,V,Q){H===null&&(H=Mt);let et=V.isMesh&&V.matrixWorld.determinant()<0,ht=Ei(R,H,j,Y,V);bt.setMaterial(Y,et);let mt=j.index,Ct=1;if(Y.wireframe===!0){if(mt=pt.getWireframeAttribute(j),mt===void 0)return;Ct=2}let ft=j.drawRange,Rt=j.attributes.position,Lt=ft.start*Ct,Ft=(ft.start+ft.count)*Ct;Q!==null&&(Lt=Math.max(Lt,Q.start*Ct),Ft=Math.min(Ft,(Q.start+Q.count)*Ct)),mt!==null?(Lt=Math.max(Lt,0),Ft=Math.min(Ft,mt.count)):Rt!=null&&(Lt=Math.max(Lt,0),Ft=Math.min(Ft,Rt.count));let ge=Ft-Lt;if(ge<0||ge===1/0)return;He.setup(V,Y,ht,j,mt);let $t,Ot=jt;if(mt!==null&&($t=ct.get(mt),Ot=we,Ot.setIndex($t)),V.isMesh)Y.wireframe===!0?(bt.setLineWidth(Y.wireframeLinewidth*ee()),Ot.setMode(rt.LINES)):Ot.setMode(rt.TRIANGLES);else if(V.isLine){let kt=Y.linewidth;kt===void 0&&(kt=1),bt.setLineWidth(kt*ee()),V.isLineSegments?Ot.setMode(rt.LINES):V.isLineLoop?Ot.setMode(rt.LINE_LOOP):Ot.setMode(rt.LINE_STRIP)}else V.isPoints?Ot.setMode(rt.POINTS):V.isSprite&&Ot.setMode(rt.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ot.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Ht.get("WEBGL_multi_draw"))Ot.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let kt=V._multiDrawStarts,se=V._multiDrawCounts,Kt=V._multiDrawCount,We=mt?ct.get(mt).bytesPerElement:1,on=Z.get(Y).currentProgram.getUniforms();for(let Xe=0;Xe<Kt;Xe++)on.setValue(rt,"_gl_DrawID",Xe),Ot.render(kt[Xe]/We,se[Xe])}else if(V.isInstancedMesh)Ot.renderInstances(Lt,ge,V.count);else if(j.isInstancedBufferGeometry){let kt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,se=Math.min(j.instanceCount,kt);Ot.renderInstances(Lt,ge,se)}else Ot.render(Lt,ge)};function Jt(R,H,j){R.transparent===!0&&R.side===Vi&&R.forceSinglePass===!1?(R.side=Qs,R.needsUpdate=!0,Pn(R,H,j),R.side=Sa,R.needsUpdate=!0,Pn(R,H,j),R.side=Vi):Pn(R,H,j)}this.compile=function(R,H,j=null){j===null&&(j=R),v=Yt.get(j),v.init(H),x.push(v),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),R!==j&&R.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(v.pushLight(V),V.castShadow&&v.pushShadow(V))}),v.setupLights();let Y=new Set;return R.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Q=V.material;if(Q)if(Array.isArray(Q))for(let et=0;et<Q.length;et++){let ht=Q[et];Jt(ht,j,V),Y.add(ht)}else Jt(Q,j,V),Y.add(Q)}),x.pop(),v=null,Y},this.compileAsync=function(R,H,j=null){let Y=this.compile(R,H,j);return new Promise(V=>{function Q(){if(Y.forEach(function(et){Z.get(et).currentProgram.isReady()&&Y.delete(et)}),Y.size===0){V(R);return}setTimeout(Q,10)}Ht.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let fn=null;function Ui(R){fn&&fn(R)}function ir(){Jn.stop()}function Ys(){Jn.start()}let Jn=new G2;Jn.setAnimationLoop(Ui),typeof self<"u"&&Jn.setContext(self),this.setAnimationLoop=function(R){fn=R,Et.setAnimationLoop(R),R===null?Jn.stop():Jn.start()},Et.addEventListener("sessionstart",ir),Et.addEventListener("sessionend",Ys),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(H),H=Et.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,H,M),v=Yt.get(R,x.length),v.init(H),x.push(v),ot.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),q.setFromProjectionMatrix(ot),J=this.localClippingEnabled,O=It.init(this.clippingPlanes,J),b=Xt.get(R,m.length),b.init(),m.push(b),Et.enabled===!0&&Et.isPresenting===!0){let Q=w.xr.getDepthSensingMesh();Q!==null&&os(Q,H,-1/0,w.sortObjects)}os(R,H,0,w.sortObjects),b.finish(),w.sortObjects===!0&&b.sort(T,G),Zt=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,Zt&&Qt.addToRenderList(b,R),this.info.render.frame++,O===!0&&It.beginShadows();let j=v.state.shadowsArray;Vt.render(j,R,H),O===!0&&It.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=b.opaque,V=b.transmissive;if(v.setupLights(),H.isArrayCamera){let Q=H.cameras;if(V.length>0)for(let et=0,ht=Q.length;et<ht;et++){let mt=Q[et];Eo(Y,V,R,mt)}Zt&&Qt.render(R);for(let et=0,ht=Q.length;et<ht;et++){let mt=Q[et];sr(b,R,mt,mt.viewport)}}else V.length>0&&Eo(Y,V,R,H),Zt&&Qt.render(R),sr(b,R,H);M!==null&&(D.updateMultisampleRenderTarget(M),D.updateRenderTargetMipmap(M)),R.isScene===!0&&R.onAfterRender(w,R,H),He.resetDefaultState(),L=-1,F=null,x.pop(),x.length>0?(v=x[x.length-1],O===!0&&It.setGlobalState(w.clippingPlanes,v.state.camera)):v=null,m.pop(),m.length>0?b=m[m.length-1]:b=null};function os(R,H,j,Y){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)j=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)v.pushLight(R),R.castShadow&&v.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||q.intersectsSprite(R)){Y&&gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);let et=_t.update(R),ht=R.material;ht.visible&&b.push(R,et,ht,j,gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||q.intersectsObject(R))){let et=_t.update(R),ht=R.material;if(Y&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),gt.copy(R.boundingSphere.center)):(et.boundingSphere===null&&et.computeBoundingSphere(),gt.copy(et.boundingSphere.center)),gt.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(ht)){let mt=et.groups;for(let Ct=0,ft=mt.length;Ct<ft;Ct++){let Rt=mt[Ct],Lt=ht[Rt.materialIndex];Lt&&Lt.visible&&b.push(R,et,Lt,j,gt.z,Rt)}}else ht.visible&&b.push(R,et,ht,j,gt.z,null)}}let Q=R.children;for(let et=0,ht=Q.length;et<ht;et++)os(Q[et],H,j,Y)}function sr(R,H,j,Y){let V=R.opaque,Q=R.transmissive,et=R.transparent;v.setupLightsView(j),O===!0&&It.setGlobalState(w.clippingPlanes,j),Y&&bt.viewport(u.copy(Y)),V.length>0&&gr(V,H,j),Q.length>0&&gr(Q,H,j),et.length>0&&gr(et,H,j),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Eo(R,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;v.state.transmissionRenderTarget[Y.id]===void 0&&(v.state.transmissionRenderTarget[Y.id]=new ta(1,1,{generateMipmaps:!0,type:Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float")?S0:Qo,minFilter:dr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dn.workingColorSpace}));let Q=v.state.transmissionRenderTarget[Y.id],et=Y.viewport||u;Q.setSize(et.z,et.w);let ht=w.getRenderTarget();w.setRenderTarget(Q),w.getClearColor(S),P=w.getClearAlpha(),P<1&&w.setClearColor(16777215,.5),w.clear(),Zt&&Qt.render(j);let mt=w.toneMapping;w.toneMapping=Ma;let Ct=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),v.setupLightsView(Y),O===!0&&It.setGlobalState(w.clippingPlanes,Y),gr(R,j,Y),D.updateMultisampleRenderTarget(Q),D.updateRenderTargetMipmap(Q),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Rt=0,Lt=H.length;Rt<Lt;Rt++){let Ft=H[Rt],ge=Ft.object,$t=Ft.geometry,Ot=Ft.material,kt=Ft.group;if(Ot.side===Vi&&ge.layers.test(Y.layers)){let se=Ot.side;Ot.side=Qs,Ot.needsUpdate=!0,Co(ge,j,Y,$t,Ot,kt),Ot.side=se,Ot.needsUpdate=!0,ft=!0}}ft===!0&&(D.updateMultisampleRenderTarget(Q),D.updateRenderTargetMipmap(Q))}w.setRenderTarget(ht),w.setClearColor(S,P),Ct!==void 0&&(Y.viewport=Ct),w.toneMapping=mt}function gr(R,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let V=0,Q=R.length;V<Q;V++){let et=R[V],ht=et.object,mt=et.geometry,Ct=Y===null?et.material:Y,ft=et.group;ht.layers.test(j.layers)&&Co(ht,H,j,mt,Ct,ft)}}function Co(R,H,j,Y,V,Q){R.onBeforeRender(w,H,j,Y,V,Q),R.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),V.onBeforeRender(w,H,j,Y,R,Q),V.transparent===!0&&V.side===Vi&&V.forceSinglePass===!1?(V.side=Qs,V.needsUpdate=!0,w.renderBufferDirect(j,H,Y,V,R,Q),V.side=Sa,V.needsUpdate=!0,w.renderBufferDirect(j,H,Y,V,R,Q),V.side=Vi):w.renderBufferDirect(j,H,Y,V,R,Q),R.onAfterRender(w,H,j,Y,V,Q)}function Pn(R,H,j){H.isScene!==!0&&(H=Mt);let Y=Z.get(R),V=v.state.lights,Q=v.state.shadowsArray,et=V.state.version,ht=Bt.getParameters(R,V.state,Q,H,j),mt=Bt.getProgramCacheKey(ht),Ct=Y.programs;Y.environment=R.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(R.isMeshStandardMaterial?st:U).get(R.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Ct===void 0&&(R.addEventListener("dispose",le),Ct=new Map,Y.programs=Ct);let ft=Ct.get(mt);if(ft!==void 0){if(Y.currentProgram===ft&&Y.lightsStateVersion===et)return oa(R,ht),ft}else ht.uniforms=Bt.getUniforms(R),R.onBeforeCompile(ht,w),ft=Bt.acquireProgram(ht,mt),Ct.set(mt,ft),Y.uniforms=ht.uniforms;let Rt=Y.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Rt.clippingPlanes=It.uniform),oa(R,ht),Y.needsLights=Ic(R),Y.lightsStateVersion=et,Y.needsLights&&(Rt.ambientLightColor.value=V.state.ambient,Rt.lightProbe.value=V.state.probe,Rt.directionalLights.value=V.state.directional,Rt.directionalLightShadows.value=V.state.directionalShadow,Rt.spotLights.value=V.state.spot,Rt.spotLightShadows.value=V.state.spotShadow,Rt.rectAreaLights.value=V.state.rectArea,Rt.ltc_1.value=V.state.rectAreaLTC1,Rt.ltc_2.value=V.state.rectAreaLTC2,Rt.pointLights.value=V.state.point,Rt.pointLightShadows.value=V.state.pointShadow,Rt.hemisphereLights.value=V.state.hemi,Rt.directionalShadowMap.value=V.state.directionalShadowMap,Rt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Rt.spotShadowMap.value=V.state.spotShadowMap,Rt.spotLightMatrix.value=V.state.spotLightMatrix,Rt.spotLightMap.value=V.state.spotLightMap,Rt.pointShadowMap.value=V.state.pointShadowMap,Rt.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=ft,Y.uniformsList=null,ft}function Or(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=dl.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function oa(R,H){let j=Z.get(R);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Ei(R,H,j,Y,V){H.isScene!==!0&&(H=Mt),D.resetTextureUnits();let Q=H.fog,et=Y.isMeshStandardMaterial?H.environment:null,ht=M===null?w.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Ea,mt=(Y.isMeshStandardMaterial?st:U).get(Y.envMap||et),Ct=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,ft=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Rt=!!j.morphAttributes.position,Lt=!!j.morphAttributes.normal,Ft=!!j.morphAttributes.color,ge=Ma;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(ge=w.toneMapping);let $t=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ot=$t!==void 0?$t.length:0,kt=Z.get(Y),se=v.state.lights;if(O===!0&&(J===!0||R!==F)){let Hn=R===F&&Y.id===L;It.setState(Y,R,Hn)}let Kt=!1;Y.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==se.state.version||kt.outputColorSpace!==ht||V.isBatchedMesh&&kt.batching===!1||!V.isBatchedMesh&&kt.batching===!0||V.isBatchedMesh&&kt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&kt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&kt.instancing===!1||!V.isInstancedMesh&&kt.instancing===!0||V.isSkinnedMesh&&kt.skinning===!1||!V.isSkinnedMesh&&kt.skinning===!0||V.isInstancedMesh&&kt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&kt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&kt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&kt.instancingMorph===!1&&V.morphTexture!==null||kt.envMap!==mt||Y.fog===!0&&kt.fog!==Q||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==It.numPlanes||kt.numIntersection!==It.numIntersection)||kt.vertexAlphas!==Ct||kt.vertexTangents!==ft||kt.morphTargets!==Rt||kt.morphNormals!==Lt||kt.morphColors!==Ft||kt.toneMapping!==ge||kt.morphTargetsCount!==Ot)&&(Kt=!0):(Kt=!0,kt.__version=Y.version);let We=kt.currentProgram;Kt===!0&&(We=Pn(Y,H,V));let on=!1,Xe=!1,di=!1,Ge=We.getUniforms(),En=kt.uniforms;if(bt.useProgram(We.program)&&(on=!0,Xe=!0,di=!0),Y.id!==L&&(L=Y.id,Xe=!0),on||F!==R){ne.reverseDepthBuffer?(nt.copy(R.projectionMatrix),dx(nt),px(nt),Ge.setValue(rt,"projectionMatrix",nt)):Ge.setValue(rt,"projectionMatrix",R.projectionMatrix),Ge.setValue(rt,"viewMatrix",R.matrixWorldInverse);let Hn=Ge.map.cameraPosition;Hn!==void 0&&Hn.setValue(rt,vt.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&Ge.setValue(rt,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ge.setValue(rt,"isOrthographic",R.isOrthographicCamera===!0),F!==R&&(F=R,Xe=!0,di=!0)}if(V.isSkinnedMesh){Ge.setOptional(rt,V,"bindMatrix"),Ge.setOptional(rt,V,"bindMatrixInverse");let Hn=V.skeleton;Hn&&(Hn.boneTexture===null&&Hn.computeBoneTexture(),Ge.setValue(rt,"boneTexture",Hn.boneTexture,D))}V.isBatchedMesh&&(Ge.setOptional(rt,V,"batchingTexture"),Ge.setValue(rt,"batchingTexture",V._matricesTexture,D),Ge.setOptional(rt,V,"batchingIdTexture"),Ge.setValue(rt,"batchingIdTexture",V._indirectTexture,D),Ge.setOptional(rt,V,"batchingColorTexture"),V._colorsTexture!==null&&Ge.setValue(rt,"batchingColorTexture",V._colorsTexture,D));let oi=j.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&ce.update(V,j,We),(Xe||kt.receiveShadow!==V.receiveShadow)&&(kt.receiveShadow=V.receiveShadow,Ge.setValue(rt,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(En.envMap.value=mt,En.flipEnvMap.value=mt.isCubeTexture&&mt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(En.envMapIntensity.value=H.environmentIntensity),Xe&&(Ge.setValue(rt,"toneMappingExposure",w.toneMappingExposure),kt.needsLights&&Zs(En,di),Q&&Y.fog===!0&&Nt.refreshFogUniforms(En,Q),Nt.refreshMaterialUniforms(En,Y,I,k,v.state.transmissionRenderTarget[R.id]),dl.upload(rt,Or(kt),En,D)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dl.upload(rt,Or(kt),En,D),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ge.setValue(rt,"center",V.center),Ge.setValue(rt,"modelViewMatrix",V.modelViewMatrix),Ge.setValue(rt,"normalMatrix",V.normalMatrix),Ge.setValue(rt,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Hn=Y.uniformsGroups;for(let Gn=0,yn=Hn.length;Gn<yn;Gn++){let $n=Hn[Gn];ut.update($n,We),ut.bind($n,We)}}return We}function Zs(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Ic(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(R,H,j){Z.get(R.texture).__webglTexture=H,Z.get(R.depthTexture).__webglTexture=j;let Y=Z.get(R);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=j===void 0,Y.__autoAllocateDepthBuffer||Ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let j=Z.get(R);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,j=0){M=R,A=H,E=j;let Y=!0,V=null,Q=!1,et=!1;if(R){let mt=Z.get(R);if(mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(rt.FRAMEBUFFER,null),Y=!1;else if(mt.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(mt.__hasExternalTextures)D.rebindTextures(R,Z.get(R.texture).__webglTexture,Z.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Rt=R.depthTexture;if(mt.__boundDepthTexture!==Rt){if(Rt!==null&&Z.has(Rt)&&(R.width!==Rt.image.width||R.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}let Ct=R.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(et=!0);let ft=Z.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ft[H])?V=ft[H][j]:V=ft[H],Q=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?V=Z.get(R).__webglMultisampledFramebuffer:Array.isArray(ft)?V=ft[j]:V=ft,u.copy(R.viewport),y.copy(R.scissor),C=R.scissorTest}else u.copy(B).multiplyScalar(I).floor(),y.copy(W).multiplyScalar(I).floor(),C=X;if(bt.bindFramebuffer(rt.FRAMEBUFFER,V)&&Y&&bt.drawBuffers(R,V),bt.viewport(u),bt.scissor(y),bt.setScissorTest(C),Q){let mt=Z.get(R.texture);rt.framebufferTexture2D(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,rt.TEXTURE_CUBE_MAP_POSITIVE_X+H,mt.__webglTexture,j)}else if(et){let mt=Z.get(R.texture),Ct=H||0;rt.framebufferTextureLayer(rt.FRAMEBUFFER,rt.COLOR_ATTACHMENT0,mt.__webglTexture,j||0,Ct)}L=-1},this.readRenderTargetPixels=function(R,H,j,Y,V,Q,et){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ht=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&et!==void 0&&(ht=ht[et]),ht){bt.bindFramebuffer(rt.FRAMEBUFFER,ht);try{let mt=R.texture,Ct=mt.format,ft=mt.type;if(!ne.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-Y&&j>=0&&j<=R.height-V&&rt.readPixels(H,j,Y,V,at.convert(Ct),at.convert(ft),Q)}finally{let mt=M!==null?Z.get(M).__webglFramebuffer:null;bt.bindFramebuffer(rt.FRAMEBUFFER,mt)}}},this.readRenderTargetPixelsAsync=async function(R,H,j,Y,V,Q,et){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ht=Z.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&et!==void 0&&(ht=ht[et]),ht){let mt=R.texture,Ct=mt.format,ft=mt.type;if(!ne.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-Y&&j>=0&&j<=R.height-V){bt.bindFramebuffer(rt.FRAMEBUFFER,ht);let Rt=rt.createBuffer();rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Rt),rt.bufferData(rt.PIXEL_PACK_BUFFER,Q.byteLength,rt.STREAM_READ),rt.readPixels(H,j,Y,V,at.convert(Ct),at.convert(ft),0);let Lt=M!==null?Z.get(M).__webglFramebuffer:null;bt.bindFramebuffer(rt.FRAMEBUFFER,Lt);let Ft=rt.fenceSync(rt.SYNC_GPU_COMMANDS_COMPLETE,0);return rt.flush(),await ux(rt,Ft,4),rt.bindBuffer(rt.PIXEL_PACK_BUFFER,Rt),rt.getBufferSubData(rt.PIXEL_PACK_BUFFER,0,Q),rt.deleteBuffer(Rt),rt.deleteSync(Ft),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,j=0){R.isTexture!==!0&&(O1("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let Y=Math.pow(2,-j),V=Math.floor(R.image.width*Y),Q=Math.floor(R.image.height*Y),et=H!==null?H.x:0,ht=H!==null?H.y:0;D.setTexture2D(R,0),rt.copyTexSubImage2D(rt.TEXTURE_2D,j,0,0,et,ht,V,Q),bt.unbindTexture()},this.copyTextureToTexture=function(R,H,j=null,Y=null,V=0){R.isTexture!==!0&&(O1("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,R=arguments[1],H=arguments[2],V=arguments[3]||0,j=null);let Q,et,ht,mt,Ct,ft;j!==null?(Q=j.max.x-j.min.x,et=j.max.y-j.min.y,ht=j.min.x,mt=j.min.y):(Q=R.image.width,et=R.image.height,ht=0,mt=0),Y!==null?(Ct=Y.x,ft=Y.y):(Ct=0,ft=0);let Rt=at.convert(H.format),Lt=at.convert(H.type);D.setTexture2D(H,0),rt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,H.flipY),rt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),rt.pixelStorei(rt.UNPACK_ALIGNMENT,H.unpackAlignment);let Ft=rt.getParameter(rt.UNPACK_ROW_LENGTH),ge=rt.getParameter(rt.UNPACK_IMAGE_HEIGHT),$t=rt.getParameter(rt.UNPACK_SKIP_PIXELS),Ot=rt.getParameter(rt.UNPACK_SKIP_ROWS),kt=rt.getParameter(rt.UNPACK_SKIP_IMAGES),se=R.isCompressedTexture?R.mipmaps[V]:R.image;rt.pixelStorei(rt.UNPACK_ROW_LENGTH,se.width),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,se.height),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,ht),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,mt),R.isDataTexture?rt.texSubImage2D(rt.TEXTURE_2D,V,Ct,ft,Q,et,Rt,Lt,se.data):R.isCompressedTexture?rt.compressedTexSubImage2D(rt.TEXTURE_2D,V,Ct,ft,se.width,se.height,Rt,se.data):rt.texSubImage2D(rt.TEXTURE_2D,V,Ct,ft,Q,et,Rt,Lt,se),rt.pixelStorei(rt.UNPACK_ROW_LENGTH,Ft),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,ge),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,$t),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,Ot),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,kt),V===0&&H.generateMipmaps&&rt.generateMipmap(rt.TEXTURE_2D),bt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,j=null,Y=null,V=0){R.isTexture!==!0&&(O1("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,Y=arguments[1]||null,R=arguments[2],H=arguments[3],V=arguments[4]||0);let Q,et,ht,mt,Ct,ft,Rt,Lt,Ft,ge=R.isCompressedTexture?R.mipmaps[V]:R.image;j!==null?(Q=j.max.x-j.min.x,et=j.max.y-j.min.y,ht=j.max.z-j.min.z,mt=j.min.x,Ct=j.min.y,ft=j.min.z):(Q=ge.width,et=ge.height,ht=ge.depth,mt=0,Ct=0,ft=0),Y!==null?(Rt=Y.x,Lt=Y.y,Ft=Y.z):(Rt=0,Lt=0,Ft=0);let $t=at.convert(H.format),Ot=at.convert(H.type),kt;if(H.isData3DTexture)D.setTexture3D(H,0),kt=rt.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)D.setTexture2DArray(H,0),kt=rt.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}rt.pixelStorei(rt.UNPACK_FLIP_Y_WEBGL,H.flipY),rt.pixelStorei(rt.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),rt.pixelStorei(rt.UNPACK_ALIGNMENT,H.unpackAlignment);let se=rt.getParameter(rt.UNPACK_ROW_LENGTH),Kt=rt.getParameter(rt.UNPACK_IMAGE_HEIGHT),We=rt.getParameter(rt.UNPACK_SKIP_PIXELS),on=rt.getParameter(rt.UNPACK_SKIP_ROWS),Xe=rt.getParameter(rt.UNPACK_SKIP_IMAGES);rt.pixelStorei(rt.UNPACK_ROW_LENGTH,ge.width),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,ge.height),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,mt),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,Ct),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,ft),R.isDataTexture||R.isData3DTexture?rt.texSubImage3D(kt,V,Rt,Lt,Ft,Q,et,ht,$t,Ot,ge.data):H.isCompressedArrayTexture?rt.compressedTexSubImage3D(kt,V,Rt,Lt,Ft,Q,et,ht,$t,ge.data):rt.texSubImage3D(kt,V,Rt,Lt,Ft,Q,et,ht,$t,Ot,ge),rt.pixelStorei(rt.UNPACK_ROW_LENGTH,se),rt.pixelStorei(rt.UNPACK_IMAGE_HEIGHT,Kt),rt.pixelStorei(rt.UNPACK_SKIP_PIXELS,We),rt.pixelStorei(rt.UNPACK_SKIP_ROWS,on),rt.pixelStorei(rt.UNPACK_SKIP_IMAGES,Xe),V===0&&H.generateMipmaps&&rt.generateMipmap(kt),bt.unbindTexture()},this.initRenderTarget=function(R){Z.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),bt.unbindTexture()},this.resetState=function(){A=0,E=0,M=null,bt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===nd?"display-p3":"srgb",e.unpackColorSpace=Dn.workingColorSpace===oh?"display-p3":"srgb"}};var ih=class extends Hs{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vs,this.environmentIntensity=1,this.environmentRotation=new Vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var y2=new yt,_2=new xn,b2=new xn,l7=new yt,w2=new Mn,I1=new yt,Df=new ea,M2=new Mn,Uf=new j1,wl=class extends Cn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ap,this.bindMatrix=new Mn,this.bindMatrixInverse=new Mn,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Aa),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,I1),this.boundingBox.expandByPoint(I1)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ea),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,I1),this.boundingSphere.expandByPoint(I1)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Df.copy(this.boundingSphere),Df.applyMatrix4(s),t.ray.intersectsSphere(Df)!==!1&&(M2.copy(s).invert(),Uf.copy(t.ray).applyMatrix4(M2),!(this.boundingBox!==null&&Uf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Uf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new xn,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===qg?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;_2.fromBufferAttribute(s.attributes.skinIndex,t),b2.fromBufferAttribute(s.attributes.skinWeight,t),y2.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=b2.getComponent(r);if(o!==0){let a=_2.getComponent(r);w2.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),e.addScaledVector(l7.copy(y2).applyMatrix4(w2),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},gc=class extends Hs{constructor(){super(),this.isBone=!0,this.type="Bone"}},xc=class extends Ts{constructor(t=null,e=1,i=1,s,r,o,a,c,l=qs,h=qs,f,d){super(null,o,a,c,l,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},S2=new Mn,h7=new Mn,Ml=class n{constructor(t=[],e=[]){this.uuid=El(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new Mn)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new Mn;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:h7;S2.multiplyMatrices(a,e[r]),S2.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new xc(e,t,t,Lr,_o);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new gc),this.bones.push(o),this.boneInverses.push(new Mn().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=i[s];t.boneInverses.push(a.toArray())}return t}};var Sl=class extends Ts{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fu=class n extends ii{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new rn(r,3)),this.setAttribute("normal",new rn(r.slice(),3)),this.setAttribute("uv",new rn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let w=new yt,_=new yt,A=new yt;for(let E=0;E<e.length;E+=3)p(e[E+0],w),p(e[E+1],_),p(e[E+2],A),c(w,_,A,x)}function c(x,w,_,A){let E=A+1,M=[];for(let L=0;L<=E;L++){M[L]=[];let F=x.clone().lerp(_,L/E),u=w.clone().lerp(_,L/E),y=E-L;for(let C=0;C<=y;C++)C===0&&L===E?M[L][C]=F:M[L][C]=F.clone().lerp(u,C/y)}for(let L=0;L<E;L++)for(let F=0;F<2*(E-L)-1;F++){let u=Math.floor(F/2);F%2===0?(d(M[L][u+1]),d(M[L+1][u]),d(M[L][u])):(d(M[L][u+1]),d(M[L+1][u+1]),d(M[L+1][u]))}}function l(x){let w=new yt;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(x),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let x=new yt;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let _=v(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(_,1-A)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let w=o[x+0],_=o[x+2],A=o[x+4],E=Math.max(w,_,A),M=Math.min(w,_,A);E>.9&&M<.1&&(w<.2&&(o[x+0]+=1),_<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function p(x,w){let _=x*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function g(){let x=new yt,w=new yt,_=new yt,A=new yt,E=new vn,M=new vn,L=new vn;for(let F=0,u=0;F<r.length;F+=9,u+=6){x.set(r[F+0],r[F+1],r[F+2]),w.set(r[F+3],r[F+4],r[F+5]),_.set(r[F+6],r[F+7],r[F+8]),E.set(o[u+0],o[u+1]),M.set(o[u+2],o[u+3]),L.set(o[u+4],o[u+5]),A.copy(x).add(w).add(_).divideScalar(3);let y=v(A);b(E,u+0,x,y),b(M,u+2,w,y),b(L,u+4,_,y)}}function b(x,w,_,A){A<0&&x.x===1&&(o[w]=x.x-1),_.x===0&&_.z===0&&(o[w]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.details)}};var Tl=class n extends Fu{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var M0=class n extends ii{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new yt,f=new yt,d=new yt;for(let p=0;p<=i;p++)for(let g=0;g<=s;g++){let b=g/s*r,v=p/i*Math.PI*2;f.x=(t+e*Math.cos(v))*Math.cos(b),f.y=(t+e*Math.cos(v))*Math.sin(b),f.z=e*Math.sin(v),a.push(f.x,f.y,f.z),h.x=t*Math.cos(b),h.y=t*Math.sin(b),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=s;g++){let b=(s+1)*p+g-1,v=(s+1)*(p-1)+g-1,m=(s+1)*(p-1)+g,x=(s+1)*p+g;o.push(b,v,x),o.push(v,m,x)}this.setIndex(o),this.setAttribute("position",new rn(a,3)),this.setAttribute("normal",new rn(c,3)),this.setAttribute("uv",new rn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Gs=class extends mc{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=F2,this.normalScale=new vn(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function L1(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function f7(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Al=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ou=class extends Al{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ep,endingEnd:Ep}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cp:r=t,a=2*e-i;break;case Rp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Cp:o=t,c=2*i-e;break;case Rp:o=1,c=i+s[1]-s[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(i-e)/(s-e),b=g*g,v=b*g,m=-d*v+2*d*b-d*g,x=(1+d)*v+(-1.5-2*d)*b+(-.5+d)*g+1,w=(-1-p)*v+(1.5+p)*b+.5*g,_=p*v-p*b;for(let A=0;A!==a;++A)r[A]=m*o[h+A]+x*o[l+A]+w*o[c+A]+_*o[f+A];return r}},Bu=class extends Al{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*f+o[c+d]*h;return r}},Vu=class extends Al{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$r=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=L1(e,this.TimeBufferType),this.values=L1(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:L1(t.times,Array),values:L1(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ou(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case B1:e=this.InterpolantFactoryMethodDiscrete;break;case _u:e=this.InterpolantFactoryMethodLinear;break;case sf:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return B1;case this.InterpolantFactoryMethodLinear:return _u;case this.InterpolantFactoryMethodSmooth:return sf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&f7(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sf,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*i,d=f-i,p=f+i;for(let g=0;g!==i;++g){let b=e[f+g];if(b!==e[d+g]||b!==e[p+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$r.prototype.TimeBufferType=Float32Array;$r.prototype.ValueBufferType=Float32Array;$r.prototype.DefaultInterpolation=_u;var vc=class extends $r{constructor(t,e,i){super(t,e,i)}};vc.prototype.ValueTypeName="bool";vc.prototype.ValueBufferType=Array;vc.prototype.DefaultInterpolation=B1;vc.prototype.InterpolantFactoryMethodLinear=void 0;vc.prototype.InterpolantFactoryMethodSmooth=void 0;var Hu=class extends $r{};Hu.prototype.ValueTypeName="color";var Gu=class extends $r{};Gu.prototype.ValueTypeName="number";var Wu=class extends Al{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Li.slerpFlat(r,0,o,l-a,o,l,c);return r}},sh=class extends $r{InterpolantFactoryMethodLinear(t){return new Wu(this.times,this.values,this.getValueSize(),t)}};sh.prototype.ValueTypeName="quaternion";sh.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends $r{constructor(t,e,i){super(t,e,i)}};yc.prototype.ValueTypeName="string";yc.prototype.ValueBufferType=Array;yc.prototype.DefaultInterpolation=B1;yc.prototype.InterpolantFactoryMethodLinear=void 0;yc.prototype.InterpolantFactoryMethodSmooth=void 0;var Xu=class extends $r{};Xu.prototype.ValueTypeName="vector";var Yu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){let p=l[f],g=l[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},u7=new Yu,Zu=class{constructor(t){this.manager=t!==void 0?t:u7,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Zu.DEFAULT_MATERIAL_NAME="__DEFAULT";var sd="\\[\\]\\.:\\/",d7=new RegExp("["+sd+"]","g"),rd="[^"+sd+"]",p7="[^"+sd.replace("\\.","")+"]",m7=/((?:WC+[\/:])*)/.source.replace("WC",rd),g7=/(WCOD+)?/.source.replace("WCOD",p7),x7=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),v7=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),y7=new RegExp("^"+m7+g7+x7+v7+"$"),_7=["material","materials","bones","map"],ju=class{constructor(t,e,i){let s=i||fi.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fi=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(d7,"")}static parseTrackName(t){let e=y7.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);_7.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fi.Composite=ju;fi.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fi.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fi.prototype.GetterByBindingType=[fi.prototype._getValue_direct,fi.prototype._getValue_array,fi.prototype._getValue_arrayElement,fi.prototype._getValue_toArray];fi.prototype.SetterByBindingTypeAndVersioning=[[fi.prototype._setValue_direct,fi.prototype._setValue_direct_setNeedsUpdate,fi.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_array,fi.prototype._setValue_array_setNeedsUpdate,fi.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_arrayElement,fi.prototype._setValue_arrayElement_setNeedsUpdate,fi.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fi.prototype._setValue_fromArray,fi.prototype._setValue_fromArray_setNeedsUpdate,fi.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ju}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ju);var{sin:j2,PI:J2,min:b7,max:w7}=Math;function $2(n,t,e,i){if(!n||!n.left||!n.right||!t||!Number.isFinite(n.hit)||!Number.isFinite(n.turn))return;let s=i==="finish"?1:i==="counter"?.86:.47,r=e<n.hit?e/n.hit:(e-n.hit)/(1-n.hit),o=s*j2(J2*b7(1,w7(0,r))),a=e<n.hit?o:0,c=e<n.hit?0:o,l=a-.79*c,h=s*j2(J2*e);switch(t){case"brann":n.turn-=.259*l,n.bank+=.108*a-.167*c,n.sink+=.062*h,n.left[1]+=.14*l,n.left[3]+=.31*l,n.right[2]+=.085*a;break;case"veya":n.bank+=.129*l,n.bend-=.115*c,n.step+=.063*a,n.left[5]+=.26*l,n.left[3]+=.072*c,n.left[2]-=.088*c;break;case"elion":n.turn+=.18*l,n.bend+=.121*c,n.sink+=.061*a,n.left[1]+=.119*a,n.left[3]+=.282*a-.135*c,n.right[1]+=.119*c,n.right[2]+=.093*a;break;case"nyra":n.turn-=.278*l,n.step+=.108*h,n.sink+=.075*a,n.bank+=.14*c,n.left[5]+=.49*l,n.right[5]-=.49*l,n.left[0]-=.12*c,n.right[0]+=.16*a;break;case"raven":n.turn-=.21*l,n.sink+=.052*h,n.step+=.045*h,n.right[1]+=.14*a,n.left[1]+=.101*a-.06*c;break;case"asta":n.bank+=.138*l,n.turn+=.18*l,n.bend+=.089*h,n.right[2]+=.137*a,n.left[0]-=.109*c,n.left[3]+=.28*l;break;case"lior":n.turn-=.061*h,n.sink+=.052*a,n.bank-=.08*l,n.x+=.053*l;break;case"oryn":n.turn+=.087*h,n.bank+=.132*l,n.bend+=.092*a,n.x-=.056*l,n.step+=.066*c;break;case"siren":n.turn+=.185*l,n.right[1]+=.193*a,n.left[3]+=.134*l,n.bank-=.078*c,n.shift+=.05*c;break;case"mirra":n.turn-=.168*l,n.x+=.072*l,n.bank+=.118*l,n.left[0]-=.15*a,n.right[1]-=.147*a,n.right[2]+=.152*c;break;case"kael":n.sink+=.093*a,n.turn-=.27*l,n.left[0]-=.11*c,n.right[0]+=.097*a,n.shift+=.078*c;break;case"taren":n.turn+=.325*l,n.bank-=.144*l,n.bend+=.108*a,n.sink+=.049*c,n.left[1]+=.18*a,n.right[1]-=.13*a,n.right[3]+=.316*l;break}}function K2(){let n=0,t=0,e=0,i={trail:0,sway:0,breath:0,load:0,drop:0,v:0,w:0};return(s,r,o,a,c,l,h,f,d)=>{r&&(t=c,e=0,n=a,i.trail=i.sway=i.load=i.drop=i.v=i.w=0);let p=Math.min(.09,Math.max(0,s));if(!p)return i;let g=Math.max(-20,Math.min(20,(a-n)/p));n=a;let b=Math.ceil(p*90),v=p/b,m=1+l*.63+h*1.7,x=Math.min(1,a*.218),w=(.05*x+.027*f*x+.007*g-.049*l+.08*d)/m,_=Math.max(-6,Math.min(6,(c-t)/p));t=c,e+=(-.021*_+.007*f*x-e)*(1-Math.exp(-p*17/m));let A=Math.max(-.31,Math.min(.31,-c*.61+e));for(let E=0;E<b;E++)i.v+=v*(146*(w-i.trail)/m-(12+l*3)*i.v),i.trail+=v*i.v,i.w+=v*(82*(A-i.sway)/m-(9+l*2)*i.w),i.sway+=v*i.w;return i.load+=(x-i.load)*(1-Math.exp(-p*(x>i.load?2.45:.79))),i.drop+=(Math.max(0,i.load-x)-i.drop)*(1-Math.exp(-p*9)),i.breath=i.drop*(.58*Math.sin(o*7.7)+.42*Math.sin(o*8.15)),i}}var M7=[{id:"asta",role:"knight",name:"\u0410\u0441\u0442\u0430",title:"\u0429\u0438\u0442 \u0411\u0430\u0433\u0440\u044F\u043D\u043E\u0439 \u0433\u0430\u0432\u0430\u043D\u0438",story:"\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u043E\u0442\u043B\u0438\u0432\u0430 \u0410\u0441\u0442\u0430 \u0434\u0435\u0440\u0436\u0430\u043B\u0430 \u0443\u0437\u043A\u0438\u0439 \u043F\u0440\u0438\u0447\u0430\u043B, \u043F\u043E\u043A\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043F\u0430\u0440\u043E\u043C \u043D\u0435 \u0443\u0432\u0451\u0437 \u0436\u0438\u0442\u0435\u043B\u0435\u0439. \u041E\u0431\u043B\u043E\u043C\u043A\u0438 \u044F\u043A\u043E\u0440\u043D\u043E\u0439 \u0446\u0435\u043F\u0438 \u043E\u043D\u0430 \u0432\u043F\u043B\u0430\u0432\u0438\u043B\u0430 \u0432 \u0441\u0432\u043E\u0439 \u0449\u0438\u0442.",passive:"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u043F\u0435\u0440\u0435\u043F\u0440\u0430\u0432\u0430",bonus:"\u041F\u0440\u0438 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0438 \u043D\u0438\u0436\u0435 \u043F\u043E\u043B\u0443\u0447\u0430\u0435\u0442 \u043D\u0430 22% \u043C\u0435\u043D\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#ff9671",gem:16738872,region:3,variant:0,face:{sex:1,hair:1,beard:0,skin:3,tint:6,eyes:2,scar:2,ink:1,helmet:0,height:7,build:6,muscle:8,shoulder:7,age:3,jaw:5,nose:5,eyeSize:7,faceShape:6,lips:7,cheekbone:8}},{id:"oryn",role:"ranger",name:"\u041E\u0440\u0438\u043D",title:"\u041E\u0445\u043E\u0442\u043D\u0438\u043A \u0411\u0435\u043B\u044B\u0445 \u0441\u043A\u0430\u043B",story:"\u041E\u0440\u0438\u043D \u0443\u0437\u043D\u0430\u0451\u0442 \u043F\u0443\u0442\u044C \u0441\u043D\u0435\u0436\u043D\u043E\u0433\u043E \u0437\u0432\u0435\u0440\u044F \u043F\u043E \u0441\u043B\u043E\u043C\u0430\u043D\u043D\u044B\u043C \u0438\u0433\u043B\u0430\u043C \u0441\u043E\u0441\u043D\u044B. \u041A \u0435\u0433\u043E \u0430\u0440\u0431\u0430\u043B\u0435\u0442\u043D\u044B\u043C \u0431\u043E\u043B\u0442\u0430\u043C \u043F\u0440\u0438\u0432\u044F\u0437\u0430\u043D\u044B \u043F\u0435\u0440\u044C\u044F \u0441\u043E\u043A\u043E\u043B\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043E\u0434\u043D\u0430\u0436\u0434\u044B \u0432\u044B\u0432\u0435\u043B \u0435\u0433\u043E \u0438\u0437 \u043C\u0435\u0442\u0435\u043B\u0438.",passive:"\u0421\u043E\u043A\u043E\u043B\u0438\u043D\u044B\u0439 \u0433\u043B\u0430\u0437",bonus:"\u0421 \u0440\u0430\u0441\u0441\u0442\u043E\u044F\u043D\u0438\u044F 6 \u043C \u0438 \u0434\u0430\u043B\u044C\u0448\u0435 \u043D\u0430\u043D\u043E\u0441\u0438\u0442 \u043D\u0430 20% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#92dcff",gem:6015743,region:1,variant:1,face:{sex:0,hair:3,beard:2,skin:4,tint:0,eyes:6,scar:1,ink:3,helmet:0,height:8,build:5,muscle:7,shoulder:6,age:5,jaw:9,nose:7,eyeSize:5,faceShape:7,lips:4,cheekbone:9}},{id:"mirra",role:"arcane",name:"\u041C\u0438\u0440\u0440\u0430",title:"\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u0438\u0446\u0430 \u043F\u0440\u0438\u043B\u0438\u0432\u0430",story:"\u041A\u043E\u0433\u0434\u0430 \u0445\u0440\u0430\u043C \u0441\u043A\u0440\u044B\u043B\u0441\u044F \u043F\u043E\u0434 \u0432\u043E\u0434\u043E\u0439, \u041C\u0438\u0440\u0440\u0430 \u0443\u0441\u043F\u0435\u043B\u0430 \u0437\u0430\u043F\u043E\u043C\u043D\u0438\u0442\u044C \u043A\u0430\u0440\u0442\u0443 \u0435\u0433\u043E \u0441\u0432\u043E\u0434\u043E\u0432. \u0412 \u0437\u0432\u0451\u0437\u0434\u043D\u043E\u0439 \u0441\u0444\u0435\u0440\u0435 \u043E\u043D\u0430 \u0445\u0440\u0430\u043D\u0438\u0442 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043E\u0441\u043A\u043E\u043B\u043E\u043A \u0445\u0440\u0430\u043C\u043E\u0432\u043E\u0433\u043E \u0437\u0435\u0440\u043A\u0430\u043B\u0430.",passive:"\u041F\u043E\u043B\u043D\u0430\u044F \u043B\u0443\u043D\u0430",bonus:"\u041F\u0440\u0438 \u0437\u0430\u043F\u0430\u0441\u0435 \u044D\u043D\u0435\u0440\u0433\u0438\u0438 \u043E\u0442 50 \u043D\u0430\u043D\u043E\u0441\u0438\u0442 \u043D\u0430 15% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#6ef4ca",gem:2162646,region:0,variant:2,face:{sex:1,hair:2,beard:0,skin:1,tint:7,eyes:6,scar:0,ink:2,helmet:0,height:6,build:3,muscle:2,shoulder:3,age:2,jaw:2,nose:3,eyeSize:8,faceShape:4,lips:8,cheekbone:6}},{id:"taren",role:"shade",name:"\u0422\u0430\u0440\u0435\u043D",title:"\u041F\u0435\u0441\u0447\u0430\u043D\u044B\u0439 \u0432\u043E\u0440\u043E\u043D",story:"\u0412 \u043A\u0430\u0440\u0430\u0432\u0430\u043D\u0430\u0445 \u0422\u0430\u0440\u0435\u043D \u0448\u0451\u043B \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u043C \u0438 \u0437\u0430\u043C\u0435\u0442\u0430\u043B \u0441\u043B\u0435\u0434\u044B. \u0422\u0435\u043F\u0435\u0440\u044C \u0434\u0432\u0430 \u043F\u043E\u0437\u043E\u043B\u043E\u0447\u0435\u043D\u043D\u044B\u0445 \u0441\u0435\u0440\u043F\u0430 \u043D\u0430\u043F\u043E\u043C\u0438\u043D\u0430\u044E\u0442 \u0435\u043C\u0443 \u043E \u0434\u043E\u043B\u0433\u0435 \u043F\u0435\u0440\u0435\u0434 \u043F\u0440\u043E\u043F\u0430\u0432\u0448\u0438\u043C \u0431\u0440\u0430\u0442\u043E\u043C.",passive:"\u041C\u0435\u0442\u043A\u0430 \u0432\u043E\u0440\u043E\u043D\u0430",bonus:"\u041D\u0430\u043D\u043E\u0441\u0438\u0442 \u043D\u0430 28% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430 \u0432\u0440\u0430\u0433\u0430\u043C \u0441 35% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0438 \u043D\u0438\u0436\u0435.",color:"#ffd270",gem:16755497,region:2,variant:1,face:{sex:0,hair:4,beard:1,skin:2,tint:4,eyes:4,scar:3,ink:0,helmet:0,height:5,build:4,muscle:5,shoulder:6,age:4,jaw:8,nose:6,eyeSize:5,faceShape:6,lips:4,cheekbone:9}},{id:"brann",role:"knight",name:"\u0411\u0440\u0430\u043D\u043D",title:"\u041A\u0443\u0437\u043D\u0435\u0446 \u041F\u0435\u043F\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u0440\u0430\u0442",story:"\u0423 \u041F\u0435\u043F\u0435\u043B\u044C\u043D\u044B\u0445 \u0432\u0440\u0430\u0442 \u0411\u0440\u0430\u043D\u043D \u0440\u0430\u0437\u0431\u0438\u043B \u043F\u043B\u0438\u0442\u044B \u043C\u043E\u0441\u0442\u0430, \u043E\u0442\u0440\u0435\u0437\u0430\u044F \u043F\u0443\u0442\u044C \u043E\u0441\u0430\u0434\u043D\u044B\u043C \u043C\u0430\u0448\u0438\u043D\u0430\u043C. \u0412 \u0435\u0433\u043E \u0441\u0435\u043A\u0438\u0440\u0435 \u0434\u043E \u0441\u0438\u0445 \u043F\u043E\u0440 \u0433\u043E\u0440\u0438\u0442 \u043E\u0433\u043E\u043D\u044C \u0442\u043E\u0439 \u043D\u043E\u0447\u0438.",passive:"\u0420\u0430\u0437\u043B\u043E\u043C \u0431\u0440\u043E\u043D\u0438",bonus:"\u041F\u043E \u0432\u0440\u0430\u0433\u0430\u043C \u0441 \u0440\u0430\u0437\u0431\u0438\u0442\u043E\u0439 \u0441\u0442\u043E\u0439\u043A\u043E\u0439 \u0438\u043B\u0438 \u043F\u043E\u0434 \u0441\u043B\u0430\u0431\u043E\u0441\u0442\u044C\u044E \u043D\u0430\u043D\u043E\u0441\u0438\u0442 \u043D\u0430 24% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#ffae6c",gem:16741929,region:3,variant:1,face:{sex:0,hair:3,beard:2,skin:3,tint:2,eyes:2,scar:3,ink:1,helmet:0,height:8,build:10,muscle:10,shoulder:9,age:6,jaw:10,nose:8,eyeSize:4,faceShape:7,lips:4,cheekbone:6}},{id:"veya",role:"ranger",name:"\u0412\u0435\u044F",title:"\u0421\u0442\u0440\u0430\u0436 \u044F\u043D\u0442\u0430\u0440\u043D\u044B\u0445 \u0442\u0440\u043E\u043F",story:"\u0412\u0435\u044F \u043E\u0445\u0440\u0430\u043D\u044F\u043B\u0430 \u0433\u043E\u0440\u043D\u044B\u0435 \u0442\u0440\u043E\u043F\u044B, \u043F\u043E\u043A\u0430 \u0438\u0445 \u043D\u0435 \u0437\u0430\u0441\u044B\u043F\u0430\u043B\u043E \u043F\u0435\u043F\u043B\u043E\u043C. \u0418\u0437 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D \u0441\u0442\u0430\u0440\u043E\u0439 \u043B\u0435\u0431\u0451\u0434\u043A\u0438 \u043E\u043D\u0430 \u0441\u043E\u0431\u0440\u0430\u043B\u0430 \u043B\u0443\u043A, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u0434\u0430\u0436\u0435 \u043A\u0430\u0440\u0430\u0432\u0430\u043D\u043D\u0443\u044E \u0431\u0440\u043E\u043D\u044E.",passive:"\u041F\u0435\u0440\u0432\u0430\u044F \u043A\u0440\u043E\u0432\u044C",bonus:"\u041F\u043E \u0446\u0435\u043B\u044F\u043C \u0441 \u0437\u0430\u043F\u0430\u0441\u043E\u043C \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0432\u044B\u0448\u0435 75% \u043D\u0430\u043D\u043E\u0441\u0438\u0442 \u043D\u0430 22% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#cbeb89",gem:11196985,region:0,variant:2,face:{sex:1,hair:1,beard:0,skin:4,tint:4,eyes:1,scar:1,ink:3,helmet:0,height:7,build:4,muscle:6,shoulder:6,age:3,jaw:4,nose:7,eyeSize:7,faceShape:3,lips:8,cheekbone:9}},{id:"elion",role:"arcane",name:"\u042D\u043B\u0438\u043E\u043D",title:"\u0425\u0440\u0430\u043D\u0438\u0442\u0435\u043B\u044C \u0433\u0440\u043E\u0437\u043E\u0432\u043E\u0433\u043E \u043C\u0430\u044F\u043A\u0430",story:"\u0412\u043E \u0432\u0440\u0435\u043C\u044F \u0448\u0442\u043E\u0440\u043C\u0430 \u042D\u043B\u0438\u043E\u043D \u043D\u0430\u043F\u0440\u0430\u0432\u0438\u043B \u043C\u043E\u043B\u043D\u0438\u044E \u0432 \u0448\u043F\u0438\u043B\u044C \u043C\u0430\u044F\u043A\u0430 \u0438 \u0432\u0435\u0440\u043D\u0443\u043B \u0444\u043B\u043E\u0442 \u0432 \u0433\u0430\u0432\u0430\u043D\u044C. \u0421 \u0442\u0435\u0445 \u043F\u043E\u0440 \u043D\u0430\u0434 \u0435\u0433\u043E \u0442\u0440\u0435\u0437\u0443\u0431\u0446\u0435\u043C \u043F\u043B\u044F\u0448\u0443\u0442 \u0441\u0438\u043D\u0438\u0435 \u0438\u0441\u043A\u0440\u044B.",passive:"\u041F\u0440\u043E\u0432\u043E\u0434\u043D\u0438\u043A \u0431\u0443\u0440\u0438",bonus:"\u0417\u0430\u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u0438 \u0437\u0430\u043C\u043E\u0440\u043E\u0436\u0435\u043D\u043D\u044B\u0435 \u0432\u0440\u0430\u0433\u0438 \u043F\u043E\u043B\u0443\u0447\u0430\u044E\u0442 \u043E\u0442 \u042D\u043B\u0438\u043E\u043D\u0430 \u043D\u0430 18% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#9fcaff",gem:5807359,region:1,variant:1,face:{sex:0,hair:4,beard:1,skin:5,tint:6,eyes:0,scar:2,ink:2,helmet:0,height:9,build:3,muscle:5,shoulder:5,age:5,jaw:6,nose:4,eyeSize:5,faceShape:7,lips:7,cheekbone:10}},{id:"nyra",role:"shade",name:"\u041D\u0438\u0440\u0430",title:"\u041A\u043E\u0433\u043E\u0442\u044C \u043B\u0443\u043D\u043D\u043E\u0439 \u0441\u0442\u0440\u0430\u0436\u0438",story:"\u041D\u0438\u0440\u0430 \u0441\u0431\u0435\u0436\u0430\u043B\u0430 \u0438\u0437 \u043F\u043E\u0434\u0437\u0435\u043C\u0435\u043B\u0438\u0439 \u043A\u0440\u0435\u043F\u043E\u0441\u0442\u0438 \u043F\u043E \u043E\u0442\u0432\u0435\u0441\u043D\u043E\u0439 \u0441\u0442\u0435\u043D\u0435. \u0418\u0437 \u0443\u0446\u0435\u043B\u0435\u0432\u0448\u0438\u0445 \u0437\u0432\u0435\u043D\u044C\u0435\u0432 \u043A\u0430\u043D\u0434\u0430\u043B\u043E\u0432 \u043E\u043D\u0430 \u0432\u044B\u043A\u043E\u0432\u0430\u043B\u0430 \u0448\u0435\u0441\u0442\u044C \u0438\u0437\u043E\u0433\u043D\u0443\u0442\u044B\u0445 \u043A\u043E\u0433\u0442\u0435\u0439.",passive:"\u0421\u043B\u0435\u043F\u0430\u044F \u0437\u043E\u043D\u0430",bonus:"\u0410\u0442\u0430\u043A\u0438 \u0441\u043E \u0441\u043F\u0438\u043D\u044B \u043D\u0430\u043D\u043E\u0441\u044F\u0442 \u043D\u0430 25% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430.",color:"#ff9dce",gem:16015798,region:2,variant:0,face:{sex:1,hair:0,beard:0,skin:0,tint:1,eyes:5,scar:1,ink:2,helmet:0,height:4,build:3,muscle:6,shoulder:4,age:2,jaw:3,nose:3,eyeSize:8,faceShape:4,lips:5,cheekbone:7}}],G_=Object.freeze({asta:"\u0411\u043E\u0435\u0432\u043E\u0439 \u043C\u043E\u043B\u043E\u0442",oryn:"\u0410\u0440\u0431\u0430\u043B\u0435\u0442",mirra:"\u0417\u0432\u0451\u0437\u0434\u043D\u0430\u044F \u0441\u0444\u0435\u0440\u0430",taren:"\u041F\u0430\u0440\u043D\u044B\u0435 \u0441\u0435\u0440\u043F\u044B",brann:"\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0441\u0435\u043A\u0438\u0440\u0430",veya:"\u0411\u043B\u043E\u0447\u043D\u044B\u0439 \u043B\u0443\u043A",elion:"\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439 \u0442\u0440\u0435\u0437\u0443\u0431\u0435\u0446",nyra:"\u0421\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u043A\u043E\u0433\u0442\u0438"}),S7=Object.freeze(M7.map((n,t)=>Object.freeze({...n,index:t,face:Object.freeze(n.face)}))),T7=new Map(S7.map(n=>[n.id,n]));function ch(n,t){let e=T7.get(n);return e&&(t===void 0||e.role===t)?e:null}var od=null,A7=0;function Ca(n){return od&&n===od.role?od:null}var q2=()=>A7;var As=[-1,1];function Q2(n,t,e,{egg:i,tube:s,horn:r,quad:o,fin:a,V:c}){let l=t.recruit71.id;if(n!=="weapon"&&!(n==="aura"&&l==="mirra"))return!1;let[h,f,d,p,,g,,b,v,m,x,w]=e,_=t.rank>=3||t.plus>=10,A=(S,P,N,k,I=k,T=8)=>s(S,[0,0,P],[0,0,N],k,I,T),E=(S,P,N=g)=>A(N,S-.014,S+.014,P,P,10),M=(S,P,N,k)=>{i(g,S,P,N,k,.038,k*1.22,8),i(d,S,P,N,k*.82,.046,k,8),i(x,S,P,N,k*.65,.057,k*.81,7)};function L(S,P=0){for(let N of As){let k;for(let[I,T,G,B,W]of S){let X=(O,J)=>c(I+(G-I)*O,P+N*W*J,T+(B-T)*O),q=[X(0,0),X(.18,.84),X(.26,.9),X(.61,1),X(1,0)];if(k)for(let O=0;O<4;O++){let J=k[O],nt=k[O+1],ot=q[O+1],vt=q[O],gt=O===3?f:O===2?h:O===1?_?x:g:p;N>0?o(J,nt,ot,vt,gt):o(nt,J,vt,ot,gt)}k=q}}}function F(S,P,N,k){let I=P(0);for(let T=1;T<=N;T++){let G=P(T*2*Math.PI/N);s(S,I,G,k,k,5,0),I=G}}if(n==="aura"){for(let S of As){let P=N=>[.312*Math.cos(N),.215*Math.sin(N),.53+S*.175*Math.sin(N)];F(S===1?g:f,P,28,.013),i(S===1?x:g,...P(S*1.2),.052,.052,.04,7)}return!0}if(l==="oryn"){r(b,[[0,-.061,-.366,.091],[0,-.026,-.197,.062],[0,0,.043,.081],[0,.023,.47,.057],[0,.024,.62,.045]],8);for(let S of As){s(g,[S*.042,.075,-.22],[S*.042,.075,.613],.014,.012,6),r(d,[[0,.1,.405,.071],[S*.19,.1,.401,.054],[S*.36,.1,.31,.043],[S*.46,.1,.17,.021]],7),r(f,[[S*.069,.104,.456,.016],[S*.215,.104,.44,.024],[S*.39,.104,.32,.022],[S*.46,.104,.168,.006]],6),r(h,[[S*.04,.032,.31,.032],[S*.23,.076,.326,.047],[S*.348,.101,.263,.004]],6);for(let P=0;P<3;P++){let N=.141+.077*P,k=.409-.034*P;a(P===1?g:f,[[S*(N-.066),.1,k],[S*N,.1,k+.02],[S*(N+.113),.1,k+.11-P*.009],[S*(N+.065),.1,k]],.025)}for(let[P,N]of[[.155,.396],[.356,.31],[.462,.168]])i(g,S*P,.1,N,.037,.054,.04,6);i(x,S*.155,.147,.396,.023,.019,.023,7),r(p,[[S*.041,.053,.608,.023],[S*.091,.055,.726,.013],[0,.055,.731,.014]],6),s(g,[S*.064,.029,-.19],[S*.064,.149,-.19],.027,.013,6)}if(s(f,[-.064,.148,-.19],[.064,.148,-.19],.014,.014,6),i(x,0,.152,-.19,.028,.027,.027,6),_)for(let S of As)i(x,S*.362,.145,.31,.022);return s(g,[0,-.061,-.379],[0,-.059,-.352],.105,.096,8),!0}if(l==="veya"){s(b,[0,-.164,0],[0,.164,0],.039,.039,8);for(let S of As){s(g,[0,S*.106,0],[0,S*.14,0],.057,.059,10),r(h,[[0,S*.125,0,.047],[0,S*.286,.086,.061],[0,S*.415,.054,.05]],7);for(let N of As){let k=N*.044;r(g,[[0,S*.14,.021,.013],[k,S*.265,.106,.019],[k,S*.401,.075,.015]],5),r(d,[[k,S*.361,.072,.036],[k,S*.515,.019,.032],[k,S*.64,-.082,.025],[k,S*.689,-.19,.02]],6),r(f,[[k,S*.396,.104,.016],[k,S*.529,.049,.022],[k,S*.655,-.062,.011],[k,S*.688,-.167,.005]],5),s(p,[k,S*.276,.063],[k,S*.623,-.219],.006,.006,5),a(m,[[k,S*.236,.058],[k,S*.392,.089],[k,S*.547,.154],[k,S*.404,.027]],.016,"x"),i(x,N*.062,S*.361,.083,.026,.045,.03,7),_&&i(x,N*.063,S*.514,.019,.021,.022,.021,5)}let P=N=>[0,S*(.689+.07*Math.cos(N)),-.189+.07*Math.sin(N)];F(g,P,16,.014);for(let N=0;N<4;N++)s(f,[0,.689*S,-.189],P(Math.PI*N/2),.009,.008,4,0);s(g,[-.071,.689*S,-.189],[.071,.689*S,-.189],.029,.029,7);for(let N of As)i(x,N*.067,.689*S,-.189,.016,.02,.02,6)}return!0}let u=l==="nyra"||l==="taren"||l==="mirra",y=u?-.16:l==="elion"?-.966:-.297,C=u?.173:l==="elion"?.58:.742;A(d,y,C,.046,.048),A(b,-.12,.145,.053);for(let S=0;S<6;S++)E(-.107+S*.044,.054,S===0||S===5?g:v);for(let S of[y,C])E(S,.073);if(A(g,y,y-.081,.057,.006),!u){for(let S of As)s(g,[S*.044,0,.139],[S*.044,0,C],.008,.011,5);for(let S of[.181,C-.118,C-.071])E(S,.061)}if(_)for(let S of As)i(x,0,S*.054,C,.028,.021,.046,6);switch(l){case"asta":A(p,.718,1.121,.064,.089),A(g,1.047,1.232,.119,.003);for(let S of As){let P=(N,k,I,T,G)=>s(G,[N*S,0,.924],[k*S,0,.924],I,T,8);P(0,.224,.194,.146,h),P(.187,.249,.159,.178,g),P(.246,.323,.168,.209,d),P(.322,.365,.216,.209,g),P(.363,.41,.202,.176,f),P(.409,.417,.128,.116,h),P(.416,.422,.069,.056,g),M(0,S*.172,.967,.087);for(let N of As)r(g,[[0,S*.162,.782,.015],[N*.102,S*.168,.824,.02],[N*.158,S*.161,.904,.008]],6),i(_?x:f,N*.258,S*.166,.921,.033,.026,.044,6)}break;case"brann":A(p,.708,1.091,.085,.097),A(g,1.07,1.232,.102,.003),L([[0,1.058,0,.793,.078],[-.186,1.081,-.156,.835,.082],[-.297,1.143,-.237,.746,.071],[-.392,1.204,-.226,.654,.044],[-.477,1.074,-.327,.622,.028],[-.495,.866,-.386,.629,.021],[-.414,.584,-.41,.577,.002]]),L([[0,1.051,0,.843,.068],[.182,1.031,.15,.868,.067],[.317,1.067,.266,.933,.042],[.425,1.17,.423,1.163,.002]]);for(let S of[.767,1.066])E(S,.119);for(let S of As)M(0,S*.081,.935,.098),r(g,[[0,S*.063,1.047,.017],[-.16,S*.071,1.029,.023],[-.312,S*.05,1.091,.009]],5),i(x,-.18,S*.078,.968,.032,.024,.038,6);break;case"mirra":A(h,.171,.282,.061,.163),E(.246,.151),E(.28,.164,f),i(x,0,0,.53,.222,.222,.161,14);for(let S=0;S<6;S++){let P=S*Math.PI/3,N=Math.cos(P),k=Math.sin(P);r(S%2?g:f,[[N*.033,k*.033,.148,.019],[N*.154,k*.154,.243,.028],[N*.224,k*.224,.32,.008]],6),i(w,N*.191,k*.191,.594,.031,.027,.043,6)}i(w,0,0,.688,.073,.073,.046,8);break;case"elion":A(p,.533,.98,.061,.035),E(-.826,.066),E(-.776,.059,f);for(let S of As)r(g,[[0,0,.477,.042],[S*.098,0,.62,.062],[S*.241,0,.672,.047],[S*.261,0,.829,.029]],7),r(f,[[S*.022,0,.591,.026],[S*.156,0,.701,.031],[S*.084,0,.688,.023],[S*.207,0,.814,.004]],5),M(0,S*.049,.633,.083);for(let S of[-1,0,1]){let P=S*.257,N=S?.816:.941;a(f,[[P,0,N-.07],[P-.072,0,N-.032],[P,0,N+.19],[P+.072,0,N-.032]],.059);for(let k of As)r(x,[[P,k*.054,N-.021,.019],[P,k*.006,N+.162,.002]],5)}break;case"taren":A(g,.168,.531,.054,.065),L([[-.027,.441,.104,.486,.048],[-.051,.574,.145,.52,.064],[-.017,.687,.187,.545,.066],[.136,.782,.256,.565,.059],[.323,.83,.343,.601,.057],[.469,.804,.421,.594,.042],[.621,.698,.493,.553,.027],[.681,.557,.558,.486,.021],[.595,.342,.591,.336,.002]]);for(let S of As)M(.034,S*.056,.555,.077),r(g,[[0,S*.018,.239,.026],[-.112,S*.024,.342,.031],[-.164,S*.018,.512,.001]],6);break;case"nyra":for(let S of As)a(h,[[0,0,-.108],[S*.237,0,.103],[S*.204,0,.264],[0,0,.317]],.094),r(g,[[S*.027,0,-.096,.015],[S*.211,0,.11,.027],[S*.201,0,.246,.018]],6),M(0,S*.077,.137,.071);for(let S of[-1,0,1]){let P=S*.167,N=S===0?.077:0;r(d,[[P*.34,0,.034,.051],[P,0,.201,.068],[P,0,.305,.048]],6),s(g,[P,0,.213],[P,0,.261],.068,.068,7);let k=[[P,0,.25,.048],[P*1.09,.032,.39,.066],[P*1.18,.041,.568+N,.045],[P*1.19,.017,.693+N,.025],[P*1.17,-.064,.758+N,.001]];r(f,k,5),r(p,k.slice(0,4).map(([I,T,G,B])=>[I,T+B*.82,G,B*.28]),4),i(x,P,.063,.232,.021,.021,.029,5)}break;default:return!1}return!0}var E7=[[10105664,16768436,3348007,16760163,7607849,15038776],[3302026,15661055,1451844,12839935,1587553,6665948],[3502953,16773045,1125948,15383153,1064516,6352833],[7619622,16770735,2104363,16433254,3286593,13142081],[4084068,14872063,1517110,16030545,8595740,16499805],[2647107,15596754,1453091,16764528,1459010,13757784],[2571399,14608127,1513784,11129594,2171245,12692735],[6366293,16179176,2692915,16100032,3280693,16077480]];function tm(n,t,e,i,{dye:s,badge:r,horn:o,fin:a,egg:c}){let l=[0,1,2,5,8,9],h=E7[e.index];for(let x=0;x<l.length;x++){let w=l[x],_=t.house71?.98:w===5?.58:.62;i[w].c.lerp(s(h[x]).c,_)}i[10].c.lerp(s(e.gem).c,t.rune?.28:.97);let[f,d,p,,,g,,,b,,v]=i;if(n==="torso"){let _=(A,E,M,L=0)=>{r(g,A,E,.227+L,M*.78,M,.012),r(p,A,E,.23900000000000002+L,M*.66,M*.81,.008),r(v,A,E,.249+L,M*.38,M*.57,.012)};if(e.id==="brann"){_(0,.326+.045,.067,.028);for(let A of[-1,1])o(d,[[A*.135,.442,.17,.011],[A*.101,.355,.217,.022],[0,.237,.242,.008]],6),o(g,[[A*.15,.38,.187,.014],[A*.102,.295,.206,.014],[0,.221,.243,.003]],5),c(v,A*.096,.344,.239,.014)}else if(e.id==="veya"){_(0,.326-.012,.048,.024);for(let A of[-1,1])for(let E=0;E<3;E++){let M=.376-E*.043,L=.021+.012*E;a(E===1?g:d,[[A*L,M-.018,.244],[A*(L+.032),M+.043,.248],[A*(L+.114),M+.086,.197],[A*(L+.071),M+.01,.219]],.014,"z")}}else if(e.id==="elion"){_(0,.394,.071,.016);for(let A of[-1,1])o(g,[[A*.079,.44,.227,.005],[A*.119,.365,.216,.018],[A*.05,.316,.244,.013],[A*.081,.302,.232,.009],[0,.211,.241,.001]],6)}else if(e.id==="nyra"){for(let A of[-1,1])for(let E=0;E<3;E++){let M=.483-E*.047;o(E===1?d:g,[[A*.127,M,.202,.005],[A*.078,M-.055,.239,.017],[0,M-.101,.259,.004]],6)}_(0,.355,.041,.039)}else if(e.id==="asta"){_(0,.326+.034,.059,.034);for(let A of[-1,1])o(g,[[0,.326-.088,.227+.022,.011],[A*.062,.326-.07,.227+.008,.009],[A*.092,.326-.039,.227-.004,.013],[A*.094,.326-.006,.227,.002]],6),o(d,[[A*.064,.326-.011,.227,.003],[A*.09,.326-.03,.227+.014,.013],[A*.117,.326-.028,.227,.001]],5);o(g,[[0,.326-.09,.227+.019,.012],[0,.326+.028,.227+.031,.009]],6)}else if(e.id==="oryn"){_(0,.326,.051);for(let A of[-1,1])for(let E=0;E<3;E++){let M=.023+.027*E,L=.369+.024*E,F=.227-.022*E;a(E%2?f:d,[[A*M,L-.045,F],[A*(M+.067),L,F-.048],[A*(M+.123),L+.072,F-.087],[A*(M+.039),L+.035,F-.006]],.008,"z")}}else if(e.id==="mirra"){_(0,.326,.07,.009);for(let A of[-1,1])o(g,[[0,.247,.218,.001],[A*.085,.284,.211,.009],[A*.101,.361,.202,.014],[A*.063,.431,.223,.008],[A*.013,.485,.244,.001]],6)}else{_(0,.326,.042,.016);for(let A of[-1,1])for(let E=0;E<3;E++){let M=.278+E*.038;a(E===1?g:b,[[A*.014,M,.226],[A*.097,M+.014,.207],[A*.173,M+.088,.164],[A*.069,M+.041,.215]],.011,"z")}}}if(!n.startsWith("shoulder"))return;let m=n==="shoulder1"?1:-1;if(e.id==="brann")for(let x=0;x<3;x++){let w=.104-x*.098;o(x===1?g:f,[[m*.063,.046,w,.067],[m*.104,.127,w,.044],[m*.159,.161,w,.004]],7),c(d,m*(.092+.061*x),-.013,.147,.014)}else if(e.id==="veya")for(let x=0;x<4;x++){let w=.143-x*.069;a(x===1?g:f,[[m*.031,.026,w],[m*.141,.166,w-.011],[m*.235,.177,w-.042],[m*.159,.019,w-.032]],.02,"z"),o(d,[[m*.059,.082,w+.011,.007],[m*.213,.167,w-.036,.003]],4)}else if(e.id==="elion")for(let x=0;x<3;x++){let w=m*(.098+.044*x),_=x===1?.277:.192;o(d,[[w,.053,.08,.031],[w*1.14,_*.57,.034,.024],[w*1.38,_,0,.002]],6),c(v,w*1.15,_*.58,.045,.018,.036,.023,6)}else if(e.id==="nyra")for(let x=0;x<3;x++){let w=.11-.072*x;o(x===1?g:d,[[m*.06,.023,w,.028],[m*.18,.092,w-.042,.031],[m*.235,.173,w-.114,.009],[m*.22,.203,w-.126,.001]],6)}else if(e.id==="asta")for(let x=0;x<5;x++){let w=m*(.034+.037*x),_=.063-.007*x;c(x%2?g:d,w,_,.128,.021,.015,.013,6),c(p,w,_,.139,.009,.006,.003,5)}else if(e.id==="oryn")for(let x=0;x<3;x++){let w=.106+x*.025,_=.245-x*.039;a(x===1?d:f,[[m*w,.021,.085],[m*(w+.047),.129,.032],[m*(w+.124),_,-.091],[m*(w+.102),.087,.006]],.012,"z")}else if(e.id==="mirra")for(let x=0;x<3;x++){let w=m*(.12+x*.031),_=.06+x*.029,A=.076-.032*x;o(g,[[w,_,A,.014],[w*1.24,_+.095,A-.046,.007],[w*1.21,_+.136,A-.094,.001]],5),c(v,w*1.241,_+.096,A-.036,.014,.026,.016,5)}else for(let x=0;x<4;x++){let w=.076+.033*x,_=.04-x*.026;a(x===1?g:p,[[m*w,_,.086],[m*(w+.052),_+.119,.068],[m*(w+.152),_+.137,-.047],[m*(w+.083),_+.014,.049]],.015,"z")}}function em(n,t,e,i,{lock:s,ball:r}){if(n.id==="brann")for(let o of[-1,1]){s(t,[[0,.858,1.482,.065],[o*.63,1.012,1.431,.079],[o*1.14,1.13,1.039,.069],[o*1.32,1.38,.672,.005]],7);for(let a=0;a<3;a++)r(a===1?e:t,o*(.235+a*.211),.936+a*.049,1.521-a*.048,.077,.124,.063,6)}else if(n.id==="veya")for(let o of[-1,1])for(let a=0;a<3;a++){let c=o*(.662+a*.163),l=1.36-.106*a;s(a===1?e:t,[[c,1.051,l,.022],[c+o*.225,1.211,l-.032,.082],[c+o*.356,1.46-a*.075,l-.22,.002]],6)}else if(n.id==="elion"){for(let o of[-1,1])s(t,[[0,.835,1.52,.045],[o*.372,1.127,1.465,.048],[o*.348,.97,1.485,.031],[o*.923,1.286,1.19,.002]],7);r(e,0,.924,1.512,.134,.197,.082,10),r(i,-.046,.981,1.594,.019)}else if(n.id==="nyra")for(let o of[-1,1])s(t,[[o*1.28,-.27,.33,.043],[o*1.434,-.406,.374,.043],[o*1.35,-.839,.443,.026],[o*1.224,-.477,.462,.015]],6),r(e,o*1.353,-.841,.452,.091,.156,.064,7);if(n.id==="asta"){for(let o of[-1,1]){s(t,[[0,.789,1.486,.031],[o*.356,.907,1.476,.046],[o*.782,1.036,1.395,.064],[o*1.158,1.265,.977,.017]],7);for(let a=0;a<3;a++){let c=.175+.218*a,l=.865+.062*a,h=1.498-a*.046;s(t,[[o*c,l,h,.035],[o*(c+.126),l+.13,h+.02,.058],[o*(c+.24),l+.382,h-.054,.002]],7),r(e,o*(c+.117),l+.134,h+.049,.034,.054,.03,6)}}r(t,0,.812,1.503,.139,.187,.103,9),r(e,0,.819,1.555,.102,.136,.084,8),r(i,-.032,.878,1.626,.019)}if(n.id==="mirra")for(let o of[-1,1])for(let a=0;a<3;a++){let c=o*(.28+.228*a),l=1.541-.069*a;s(t,[[c,.965+.07*a,l,.037],[c*1.08,1.27,l-.017,.018],[c*1.04,1.515-.047*a,l-.047,.001]],7),r(e,c*1.05,1.255,l,.053,.138,.059,8)}if(n.id==="oryn"||n.id==="taren"){let o=n.id==="oryn"?1:-1;for(let a=0;a<3;a++){let c=o*(1.317-a*.036),l=-.564-a*.109,h=.14+.015*a;r(t,c,l,h,.064,.073,.043,7),r(e,c,l,h+.044,.043,.051,.035,6)}}}var{sin:C7,PI:R7}=Math;function na(n){if(n<=0||n>=1)return 0;let t=C7(R7*n);return t*t}function nm(n){let t=n==="knight"||n==="lord",e=n==="ranger",i=n==="shade",s=n==="arcane"||n==="mage",r=n==="lord"?1.26:t?1.09:s?.83:i?.74:e?.68:.91,o={};return function(c,l,h,f,d,p,g){let b=l&&c.stroke?.exit70,v=l&&c.step70,m=v?v.age/v.span:0;o.plant=na(m),o.left=v?na(m/.54):0,o.right=v?na((m-.46)/.54):0;let x=l&&g?.contact52,w=x?g.t/g.life:0,_=x?(x.hard*.52+.48)*g.weight:0,A=x?_*(na(w/.48)-.43*na((w-.32)/.68)):0,E=x?_*na((w-.14)/.79):0,M=x?g.side*.52+x.lever*.48:0,L=p-.165,F=p+.17,u=h&&d<L?na(d/L):0,y=h&&d>F?na((d-F)/(1-F)):0,C=h&&d>F?na((d-F-.044)/(1-F-.044)):0,S=b?i?-.21:s?.166:t?-.154:.12:.058*r,P=b?1.58:1;return o.yaw=(u-.86*y)*S*f+M*.164*A-.105*o.plant,o.roll=(u-.79*y)*(b?-.107:.037)*f+.046*o.plant,o.pitch=(s?-.066:.047)*r*P*u+.043*y*r-.116*o.plant,x&&(o.pitch+=.126*A*x.normal*(x.high<0?-.46:1)),o.neck=-.81*o.yaw+.119*M*E,o.tilt=-.69*o.pitch+(x?.078*E*x.normal:0),o.hand=(C-.59*u)*r*P,o.recoil=E,o.sign=g?.side||0,o.exit=b,o}}var{sin:k7,cos:P7,exp:im,min:I7,max:L7}=Math;function sm(n){let t=n==="shade",e=n==="ranger",i=n==="arcane"||n==="mage",s=n==="lord"?1.31:n==="knight"?1.16:i?.83:e?.76:t?.69:.96,r=t?1.36:i?.72:e?1.12:1,o={pitch:0,turn:0,roll:0,neck:0,tilt:0,scapula:0,carry:0},a=0,c=0,l=0;return function(f,d,p,g,b,v,m,x){if(d||g<=1e-5)return a=c=l=0,o.pitch=o.turn=o.roll=o.neck=o.tilt=o.scapula=o.carry=0,o;let w=I7(1,L7(0,g)),_=w*(1-.37*b),A=k7(p-.31),E=P7(p-.173),M=2*E*E-1,L=w*(v*A+.41*m*E),F=1-im(-f*(28/s));return a+=(L-a)*F,l+=(M*w-l)*F,c+=(a-c)*(1-im(-f*(17/s))),o.turn=.043*r*a-.034*x*_,o.roll=(.024*E-.029*m)*_/s,o.pitch=.014*s*l+.026*w*b*v*(t?1.52:i?.56:1),o.neck=-.88*o.turn-.018*(a-c),o.tilt=-.79*o.pitch-.017*l,o.scapula=.019*r*a,o.carry=.025*s*(L-a)+.014*(a-c),o}}var{cos:bc,sin:qr,PI:lh}=Math;function rm(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g]=e,{fin:b,badge:v,horn:m,tube:x,egg:w,V:_,quad:A}=i,E=t==="knight",M=t==="arcane",L=t==="shade",F=t==="ranger";if(n==="torso"){for(let u of[-1,1]){let y=E?.24:M?.253:F?.214:.235,C=[],S=[];for(let T=0;T<=10;T++){let G=T/10,B=G*lh*.78,W=.159-.361*G,X=(E?.469:M?.495:F?.449:.482)+.062*qr(B)+.03*G,q=_(u*(y+.025*qr(B)-.036*G),X,W),O=_(u*(.139-.023*qr(B)),X+.055+(M?.116:L?.062:.04)*G,W);if(T){let[J,nt]=S[T-1];A(J,nt,O,q,L?d:o,.74+.16*qr(T*1.6))}S.push([q,O]),C.push([...O.toArray(),M?.009:.006])}m(M||E?l:L?p:f,C,5);let P=u*(y-.027),N=E?.486:M?.498:F?.46:.49,k=E?.068:M?.054:.044;v(h,P,N,.16,k*1.03,k*1.16,.031),v(l,P,N+.004,.173,k,k*1.11,.03),v(o,P,N+.005,.19,k*.64,k*.81,.022),v(M||L?g:r,P,N+.006,.204,k*.35,k*.56,.017);let I=[P,N,.171,.006];if(E||M){m(l,[I,[u*.14,.458,.193,.005],[u*.093,.446,.223,.004],[u*.04,.461,.225,.003]],5);for(let T=0;T<4;T++)w(l,u*(.092+.021*T),.446+.005*T,.223-.008*T,.006,.007,.004,5)}else if(F)for(let T=0;T<3;T++){let G=.081+T*.029,B=.303+T*.021,W=.207-T*.006;b(T===1?d:s,[[u*G,B,W],[u*(G+.066),B+.015,W-.024],[u*(G+.115),B+.092,W-.091],[u*(G+.043),B+.05,W-.018]],.012,"z"),x(l,[u*G,B,W+.004],[u*(G+.106),B+.091,W-.077],.004,.001,4)}else for(let T=0;T<3;T++){let G=u*(.098+T*.034),B=.21+.028*T,W=.16-.009*T;x(f,[G,B,W],[G-u*.058,B+.093,W+.037],.018,.011,7),x(l,[G-u*.035,B+.054,W+.021],[G-u*.044,B+.069,W+.029],.017,.017,6)}}if(M)for(let u=0;u<8;u++){let y=lh*u/4,C=u%2?.089:.122;b(l,[[-.015*qr(y),.362+.015*bc(y),.274],[qr(y+.29)*.049,.362+bc(y+.29)*.049,.272],[C*qr(y),.362+C*bc(y),.239],[qr(y-.29)*.049,.362+bc(y-.29)*.049,.272]],.008,"z")}}else if(n.startsWith("shoulder")){let u=n.endsWith("-1")?-1:1,y=E?.182:M?.203:.166;for(let N=0;N<(E||L?2:1);N++){let k=[],I=[],T=[];for(let G=0;G<=12;G++){let B=G/12,W=(B-.5)*lh*1.08,X=bc(W),q=qr(W),O=y-N*.019,J=(E?.021:M?.024:-.024)-N*.069+.03*X,nt=_(u*(.035+X*O),J,q*(O-.004)),ot=_(u*(.027+X*O*.67),J+.071-.019*q,q*O*.76);if(G){let[vt,gt]=T[G-1];A(vt,nt,ot,gt,L?o:M?d:F?s:N?a:s,.76+.19*X)}T.push([nt,ot]),k.push([...nt.toArray(),.007]),I.push([nt.x+u*X*.002,J+.016,nt.z*.99,.0038]),G%3===0&&w(l,nt.x+.002*X*u,J+.013,nt.z,.009,.009,.009,5)}m(l,k,5),m(E?r:h,I,4)}let C=u*.059,S=E?.036:-.009,P=E?.159:.151;for(let N of[-1,1]){let k=(I,T,G)=>_(C+N*I,S+T,P+G);for(let I=0;I<3;I++){let T=k(.024,-.009+I*.016,.03),G=k(.03,-.028+I*.017,.028),B=k(.072-I*.006,.003+I*.022,-.005),W=k(.049-I*.005,I*.02-.002,.027);i.tri(T,W,B,l,1.22),i.tri(G,W,B,l,.78),i.tri(G,W,T,h)}}}else if(n==="hand")for(let u=0;u<4;u++)w(l,-.034,.083-(u===0||u===3?.011:0),-.052+u*.035,.008,.005,.009,5);else if(n==="weapon")if(M)for(let u of[-1,1]){let y=[];for(let C=0;C<=20;C++){let S=C*lh*.1;y.push([.129*qr(S),u*.087*qr(S),.85+.189*bc(S),.006+.002*bc(4*S)])}m(l,y,5)}else if(F)for(let u of[-1,1])for(let y of[-1,1]){let C=[[y*.029,u*.204,.061,.006],[y*.038,u*.381,.099,.009],[y*.024,u*.499,.042,.006],[y*.016,u*.631,-.078,.002]];m(l,C,5),b(s,[C[0],C[1],[y*.013,u*.445,.128],[y*.021,u*.347,.145]],.008,"x")}else for(let u of[-1,1]){let y=E?.124:.082;for(let C=0;C<3;C++){let S=.427+C*.054,P=u*((E?.03:.024)-C*.001);for(let N of[-1,1]){let k=N*.013;A(_(0,P,S-.019),_(k,P*.87,S+.013),_(k*.88,P*.94,S-.006),_(0,P,S-.026),l,1.19)}}b(l,[[-y,0,.165],[0,u*.029,.105],[y,0,.165],[0,u*.022,.307]],.022,"y"),w(o,0,u*.046,.178,.044,.014,.052,8),w(g,0,u*.057,.178,.022,.012,.036,7);for(let C of[-1,1])m(l,[[y*C,0,.166,.012],[C*.051,u*.023,.267,.006],[C*.014,u*.026,.414,.001]],5)}}var Rl=[["\u0412\u043E\u043B\u0447\u044C\u0435 \u043F\u043B\u0430\u0442\u043E","\u0421\u043E\u043A\u043E\u043B\u0438\u043D\u044B\u0439 \u0445\u043E\u043B\u043C","\u041A\u0443\u0440\u0433\u0430\u043D \u043F\u0440\u0435\u0434\u043A\u043E\u0432","\u041B\u0438\u0441\u044C\u044F \u0431\u0430\u043B\u043A\u0430","\u041F\u0430\u0441\u0435\u043A\u0430","\u041C\u043E\u043D\u0430\u0441\u0442\u044B\u0440\u044C","\u041F\u043E\u043B\u044F\u043D\u0430 \u0442\u0440\u0430\u0432","\u0425\u043C\u0435\u043B\u044C\u043D\u043E\u0439 \u0434\u0432\u043E\u0440"],["\u0411\u0430\u0448\u043D\u044F \u0432\u044C\u044E\u0433\u0438","\u041F\u0438\u043A \u041E\u0445\u043E\u0442\u043D\u0438\u043A\u0430","\u0425\u0440\u0430\u043C \u043C\u0435\u0442\u0435\u043B\u0438","\u041B\u0435\u0434\u044F\u043D\u043E\u0435 \u043A\u043E\u043F\u044C\u0451","\u0421\u0442\u0430\u043D \u0440\u044B\u0431\u0430\u043A\u043E\u0432","\u0421\u043E\u0441\u043D\u043E\u0432\u044B\u0439 \u044F\u0440","\u041A\u0430\u043C\u043D\u0438 \u043F\u0440\u0435\u0434\u043A\u043E\u0432","\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0439 \u043E\u0447\u0430\u0433"],["\u041F\u0435\u0440\u0435\u0432\u0430\u043B \u0434\u0436\u0438\u043D\u043D\u043E\u0432","\u0420\u044B\u0436\u0438\u0435 \u0434\u044E\u043D\u044B","\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u043F\u0438\u043B\u043E\u043D","\u0421\u0442\u0443\u043F\u0435\u043D\u0438 \u041B\u0443\u043D\u044B","\u041C\u0435\u0434\u043D\u044B\u0439 \u0441\u0442\u0430\u043D","\u0421\u043E\u043B\u044F\u043D\u043E\u0439 \u043A\u043B\u044E\u0447","\u0422\u0451\u043F\u043B\u044B\u0439 \u0438\u0441\u0442\u043E\u0447\u043D\u0438\u043A","\u0424\u0438\u043D\u0438\u043A\u043E\u0432\u044B\u0439 \u0441\u0430\u0434"],["\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0432\u0437\u043C\u043E\u0440\u043E\u043A","\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u0430\u044F \u0438\u0433\u043B\u0430","\u0427\u0435\u0440\u0442\u043E\u0433 \u0432\u0435\u043B\u0438\u043A\u0430\u043D\u043E\u0432","\u041F\u0435\u0449\u043D\u043E\u0439 \u0437\u0430\u043B","\u041C\u0435\u0434\u0435\u043F\u043B\u0430\u0432\u0438\u043B\u044C\u043D\u044F","\u0421\u0442\u0430\u043B\u044C\u043D\u044B\u0435 \u0442\u0438\u0441\u043A\u0438","\u0423\u0433\u043E\u043B\u044C\u043D\u044B\u0439 \u044F\u0440","\u0417\u0430\u0431\u044B\u0442\u044B\u0439 \u0433\u043E\u0440\u043D"]].map((n,t)=>[[-79,-52],[78,-52],[-26,-59],[26,-57],[-76,36],[79,38],[-34,60],[32,61]].map(([i,s],r)=>{let o=Math.sign(i),a=t*13+r*11;return{x:i+a%7-3,z:s+a%9-4,dx:-o*3.25,dz:r%4<2?-1.36:1.75,name:n[r],outer40:r}})),om=[-66,66],wc={x:100,z:80},ad=Rl.map((n,t)=>[...n.map((e,i)=>({x:e.x+Math.sign(e.x)*3.54,z:e.z+.18,cache40:i,post:i+4,name:"\u0421\u0443\u043D\u0434\u0443\u043A \u0437\u0430\u0441\u0442\u0430\u0432\u044B"})),...[[-54,-36],[54,-33],[-91,67],[92,66]].map(([e,i],s)=>({x:e+Math.sin(t*5+s)*2,z:i+Math.cos(t*3+s)*3,cache40:8+s,post:-1,name:"\u0422\u0430\u0439\u043D\u0438\u043A \u0441\u0442\u0440\u0430\u043D\u043D\u0438\u043A\u0430"}))]),D7=Rl.map((n,t)=>{let e=[];for(let i=0;i<2;i++){let s=i?1:-1,r=(t-1)*3,[o,a,c,l]=[0,2,4,6].map(b=>[n[b+i].x,n[b+i].z]),h=[s*52,-4+r],f=[s*66,2],d=[s*66,18],p=[s*48,27-r],g=[s*35,-30+r];e.push([[s*26,-4],[s*39,-5],h,f,[s*66,5],[s*66,14],d,c],[[s*24,22],[s*37,23],p,d],[h,g,a,[s*49,-61+r],o,[s*79,-31+r],f],[p,[s*42,44+r],l,[s*62,57+r],c],[[.5,26.8],[s*9,37],[s*14,49+r],l])}return e.push([[n[2].x,n[2].z],[0,-65],[n[3].x,n[3].z]]),e}),U7=12,$_=7+3*U7;function am(n,t,e=0){return t<-13&&t>-30-e&&Math.abs(n)<11+e&&(Math.abs(n)>8-e||t<-27.1+e)}function cm(n){let t=[];for(let e of D7[n])for(let i=1;i<e.length;i++){let[s,r]=e[i-1],o=e[i][0]-s,a=e[i][1]-r;t.push({x:s,z:r,dx:o,dz:a,inv:1/(o*o+a*a),left:Math.min(s,e[i][0])-4,right:Math.max(s,e[i][0])+4,top:Math.min(r,e[i][1])-4,bottom:Math.max(r,e[i][1])+4})}return(e,i)=>{let s=16;for(let r of t){if(e<r.left||e>r.right||i<r.top||i>r.bottom)continue;let o=e-r.x,a=i-r.z,c=Math.max(0,Math.min(1,(o*r.dx+a*r.dz)*r.inv));s=Math.min(s,(o-c*r.dx)**2+(a-c*r.dz)**2)}return Math.sqrt(s)}}var q_=new Uint32Array(128721),Q_=new Uint32Array(128721),tb=new Float32Array(128721),eb=new Uint32Array(128721),N7=new Int8Array(128721);function lm(){N7.fill(0)}var z7=[["\u0421\u0442\u0430\u0440\u0430\u044F \u043C\u0435\u043B\u044C\u043D\u0438\u0446\u0430","\u042F\u043D\u0442\u0430\u0440\u043D\u0430\u044F \u0432\u044B\u0448\u043A\u0430","\u0417\u0435\u043B\u0451\u043D\u044B\u0439 \u0434\u043E\u0437\u043E\u0440","\u041F\u043E\u0441\u0442\u043E\u044F\u043B\u044B\u0439 \u0434\u0432\u043E\u0440"],["\u0418\u043D\u0435\u0439\u043D\u044B\u0439 \u0448\u043F\u0438\u043B\u044C","\u041C\u043E\u0440\u043E\u0437\u043D\u0430\u044F \u0432\u0430\u0445\u0442\u0430","\u0417\u0438\u043C\u043E\u0432\u044C\u0435","\u041B\u0435\u0434\u044F\u043D\u0430\u044F \u0441\u0442\u0440\u0430\u0436\u0430"],["\u0413\u0440\u043E\u0431\u043D\u0438\u0446\u0430 \u0441\u043E\u043B\u043D\u0446\u0430","\u041B\u0443\u043D\u043D\u044B\u0439 \u043E\u0431\u0435\u043B\u0438\u0441\u043A","\u0421\u0442\u043E\u044F\u043D\u043A\u0430 \u043A\u0430\u0440\u0430\u0432\u0430\u043D\u0430","\u041E\u0430\u0437\u0438\u0441 \u043F\u0430\u043B\u044C\u043C"],["\u041F\u0435\u0447\u044C \u0438\u0441\u043F\u043E\u043B\u0438\u043D\u043E\u0432","\u0427\u0451\u0440\u043D\u044B\u0439 \u0431\u0430\u0441\u0442\u0438\u043E\u043D","\u041F\u0435\u043F\u0435\u043B\u044C\u043D\u0430\u044F \u043F\u0440\u0438\u0441\u0442\u0430\u043D\u044C","\u0413\u043E\u0440\u043D \u0442\u0438\u0442\u0430\u043D\u043E\u0432"]],cd=[-23,23],hh=z7.map((n,t)=>n.map((e,i)=>{let s=i%2?1:-1;return{name:e,x:(i<2?26:24)*s,z:i<2?-4:22,dx:-4.4*s,dz:(t+i)%2?1.1:-1.1}})),F7=[[[-11.46,-9],[10,-8]],[[-10,-5],[10,-5.7]],[[-12.14,-.33],[9.11,-3.65]],[[-11.5,-6.63],[10.55,-4.52]]],hm=hh.map((n,t)=>{let e=[[[0,18.55],[0,22],[.5,26.8]]];for(let i=0;i<2;i++){let s=i?1:-1,r=n[i],o=n[i+2],a=[r.x,r.z],c=[o.x,o.z],l=s*(t-1.6);e.push([F7[t][i],...i===0&&t===0?[[-13,-8]]:[],[14.5*s,t===2?-2:-5],[18*s,-3+l],[r.x+r.dx,r.z+r.dz],a],[a,[23*s,2.1],[23*s,5.1],[23*s,14],[21*s,17+l],[o.x+o.dx,o.z+o.dz],c],[[.5,26.8],[7*s,26+l],[13*s,27.8],[17*s,26],[o.x+o.dx,o.z+o.dz]],[c,[30*s,19+l],[30.5*s,15.2],[26*s,14],[23*s,14]],[a,[29*s,1],[27*s,3.8],[23*s,5.1]])}return e});function fm(n){let t=[];for(let e of hm[n])for(let i=1;i<e.length;i++){let[s,r]=e[i-1],o=e[i][0]-s,a=e[i][1]-r;t.push({x:s,z:r,dx:o,dz:a,inv:1/(o*o+a*a)})}return(e,i)=>{let s=1/0;for(let r of t){let o=e-r.x,a=i-r.z,c=Math.max(0,Math.min(1,(o*r.dx+a*r.dz)*r.inv));s=Math.min(s,(o-c*r.dx)**2+(a-c*r.dz)**2)}return Math.sqrt(s)}}var O7=[[0,4.03,"\u041F\u043E\u0434\u043D\u0438\u043C\u0438\u0441\u044C \u043F\u043E \u043B\u0435\u0441\u0442\u043D\u0438\u0446\u0435"],[0,-1.45,"\u0421\u043F\u0443\u0441\u0442\u0438\u0441\u044C \u043F\u043E \u0441\u043A\u043B\u043E\u043D\u0443"],[0,-7.7,"\u041F\u0440\u043E\u0439\u0434\u0438 \u043C\u0435\u0436\u0434\u0443 \u0444\u043B\u0430\u0433\u0430\u043C\u0438"],[5.85,-1.6,"\u041F\u0435\u0440\u0435\u043F\u043B\u044B\u0432\u0438 \u043A\u0443\u043F\u0435\u043B\u044C \u0441\u043F\u0440\u0430\u0432\u0430"],[5.85,3.8,"\u041F\u043B\u044B\u0432\u0438 \u043A \u0434\u0430\u043B\u044C\u043D\u0435\u043C\u0443 \u043A\u043E\u043B\u044C\u0446\u0443"]];var{abs:Mc,min:sb,max:rb,ceil:ob}=Math;function um(n,t,e,i){if(Mc(Mc(n)-1.64)<e+.063&&t<7.98+e&&t>.18-e||Mc(Mc(n-5.85)-2.08)<e+.09&&Mc(t-1.08)<6.66+e)return!1;for(let s of i)if(!s.broken&&Mc(n-s.x)<s.w+e&&Mc(t-s.z)<s.depth+e)return!1;return!0}var ab=[...O7.slice(0,3),[5.85,-6.76,"\u041E\u0431\u043E\u0439\u0434\u0438 \u0444\u043B\u0430\u0433\u0438 \u0441\u043F\u0440\u0430\u0432\u0430"],[5.85,-1.62,"\u0421\u043F\u0443\u0441\u0442\u0438\u0441\u044C \u0432 \u0432\u043E\u0434\u0443"],[5.85,3.8,"\u041F\u043B\u044B\u0432\u0438 \u043A \u0434\u0430\u043B\u044C\u043D\u0435\u043C\u0443 \u043A\u043E\u043B\u044C\u0446\u0443"],[5.85,8.64,"\u0412\u044B\u0439\u0434\u0438 \u0438\u0437 \u043A\u0443\u043F\u0435\u043B\u0438"],[3.17,10.3,"\u041E\u0431\u043E\u0433\u043D\u0438 \u0441\u0438\u043D\u0438\u0439 \u0444\u043B\u0430\u0433"],[0,10.32,"\u0412\u0435\u0440\u043D\u0438\u0441\u044C \u043D\u0430 \u0441\u0442\u0430\u0440\u0442"]];function dm(n,t,e,i){for(let s of n.blocks)if((t-s.x)**2+(e-s.z)**2<(s.r+i)**2)return!1;for(let s of n.disks)if((t-s.x)**2+(e-s.z)**2<=(s.r-i)**2)return!0;for(let s of n.lanes){let r=t-s.a.x,o=e-s.a.z,a=(r*s.dx+o*s.dz)*s.inv;if(a>0&&a<1&&(r-a*s.dx)**2+(o-a*s.dz)**2<=(s.r-i)**2)return!0}return!1}var{sin:B7,cos:V7,max:H7,min:pm,abs:T0,sqrt:hb}=Math,G7=(n,t,e)=>{let i=pm(1,H7(0,(e-n)/(t-n)));return i*i*(3-2*i)};function mm(n,t){return 26+G7(3.2,10,pm(T0(t),T0(T0(t)-25)))*(1.13*B7(t*.245+1.6*n)+.57*V7(t*.61+n))}function gm(n,t,e=0){return T0(T0(t)-25)<=3-e}var{abs:ub,min:db,max:pb}=Math;var mb=new Uint16Array(512),gb=new Float64Array(512);var{abs:ld,max:vb,min:yb,hypot:_b,sin:bb,PI:wb}=Math;function xm(n,t,e,i){if(!n)return!1;let s=ld(t),r=ld(e+12);return s<6-i||s>16.2+i||r>1.65+i?!1:n.deck&&Math.sign(t)===n.deck?s<6.55+i||s>15.9-i||r>1.39-i:n.walls[t<0?0:1]>0||ld(s-11.2)>2.43-i}var W7=[...cd,...om],Db=hh.map((n,t)=>[...n,...Rl[t]]);var{sin:Ws,cos:ia,hypot:gs,min:wo,max:E0,abs:Se,atan2:Ub,sqrt:X7,PI:A0,floor:R0}=Math,Tm=(n,t,e)=>wo(e,E0(n,t)),Y7=(n,t,e)=>n+(t-n)*e;var Sn=(n,t,e)=>(e=Tm((e-n)/(t-n),0,1),e*e*(3-2*e));function uh(n){return()=>(n=1664525*n+1013904223>>>0)/4294967296}var es=0,Z7=[0,-10.65];var Am=[[-11.25,2.1],[11.3,-1.7],[.3,-12.1]],Pl=n=>9.55+(es?(es===2?-.88:.55)*Sn(9,17,Se(n))*Ws(n*.57):Ws(n*.26)*1.3*Sn(2,9,Se(n))),Sc=n=>9.55+Sn(1.95,6.1,wo(Se(Se(n)-23),Se(Se(n)-66)))*(Pl(n)-9.55);function Em(n){return es===0&&Math.abs(n+10.65)<2.06||es===2&&Math.abs(n)<2.06}function Cm(n,t){let e=Se(n),i=Se(t),s=E0((e-32)/5,(t-29)/5,(-t-26)/7,wo((-t-11)/6,(e-10)/6));if(s<=0)return vm(n,t);let r=Se(t-Sc(n)),o=Sn(3.35,8,Se(t-9.55)),a=Ws(.099*n+.053*t+es)*1.02+ia(.149*t-.035*n)*.82+Ws(.243*n-.18*t+.22*es)*.24,c=Sn(5,-16,t)*(1.36+Sn(-21,-47,t)*.4),l=Sn(98,109,e)+Sn(78,89,i),h=c+o*(a+.1*Ws(.62*t+n*.54)+.06*ia(n*.49))-1.44*Sn(3.13,1.52,r)+l*(4.4+Ws(.37*n+.19*t)+1.2*ia(.57*t));return s>=1?h:Y7(vm(n,t),h,Sn(0,1,s))}function vm(n,t){let e=Se(t-Sc(n)),i=.09*Ws(n*.73)*ia(t*.6)+.14*Ws(t*.49+n*.18),s=1.44;(es===0||es===2)&&(s-=.66*Sn(2.62,1.66,Se(n+(es===0?10.65:0))));let r=Sn(14,20,Se(n)),o=Sn(3.65,7,Se(t-9.55));i=i*(1-r*(1-o))+r*o*(.28*Ws(n*.32+t*.27)+.18*ia(t*.65))+Sn(23,31,t)*.39*Ws(n*.35);let a=r*Sn(-12,-19,t)*Sn(14,11,Se(n));if(es){let l=Sn(3,5,e),h=Sn(4,-11,t)*.78+Sn(-13,-18,t)*1.36,f=Sn(6,17,Se(n))*Sn(6,0,t)*Sn(-21,-14,t),d=es===1?.92+.2*ia(t):es===2?.18+.24*ia(t*.76+n*.59):.66+.23*Ws(t*.94);return h+f*d+i*l*Sn(0,8,Se(n))+(es===2?1.32:1)*a*(3.25+1.6*ia(t*.6)+Ws(n*.8))-s*Sn(3.13,1.52,e)}return i*Sn(2,7,Se(n))*Sn(3,8,Se(t-17))+.87*Sn(5,-11,t)+.74*Sn(-13,-19,t)+a*(3.25+2*ia(t*.6)+Ws(n*.8))+(.37+.26*Ws(t))*Sn(6,16,Se(n))*Sn(12,4,t)*(1-r*(1-o))-s*Sn(3.13,1.52,e)}function j7(n,t){for(let e of Z7)if(Se(n-e)<=t)return!0;for(let e of W7)if(Se(n-e)<=t)return!0;return!1}var ym=null,_m=null;var bm=!1,Rm=1,J7=!1,fh=null,Ra=null,wm=null,$7=Array.from({length:32*32},()=>[]),Mm=n=>R0((n+64)*.25);function K7(n,t,e){if(!(n*n+t*t<=(9.05*Rm-e)**2)||Ra.gate>0&&Se(t+12)<.48+e&&Se(n)<2.78+e)return!1;if(Ra.extended){if(xm(Ra.siege34,n,t,e)||Se(t-26)<3.8+e&&Se(t-mm(Ra.i,n))<2+e&&!gm(Ra.i,n,e)&&!(Ra.ice>0&&Se(n)<=2-e))return!1;let i=e>1?wm:$7[Mm(t)*32+Mm(n)];for(let s of i)if(!(s.kind==="cover"&&Ra.forts[s.camp].breach)&&(n-s.x)**2+(t-s.z)**2<(s.r+e)**2)return!1}else for(let i of wm)if((n-i.x)**2+(t-i.z)**2<(i.r+e)**2)return!1;return!0}function q7(n,t,e){return Math.abs(n)<=1.94-e&&t<=-6.55&&t>=-15.91+e||Math.abs(n)<=8.42-e&&t<=-12.31-e&&t>=-15.91+e||Math.abs(Math.abs(n)-6)<=2.48-e&&t<=-11.82-e&&t>=-17.26+e}var Es=[],ud=[],Il=[];function C0(n,t,e,i=e,s=!1){Es.push({x:n,z:t,w:e,d:i,round:s})}function Tn(n,t,e,i=0,s=0,r=s,o=1){let a={kind:n,x:t,z:e,r:i,s:o};ud.push(a),s&&(C0(t,e,s,r),["barrel","crate","fence","cover","cart"].includes(n)&&(a.timber=!0,a.w=s,a.depth=r,Es.at(-1).timber=a))}function Q7(){Tn("crate",1.33,15.87,0,.443,.443),Tn("barrel",2.16,15.71,0,.34),Tn("fence",1.94,14.58,0,.94,.13),es===0&&(Tn("crate",-8.37,14.1,0,.44),Tn("fence",-10.62,14.23,0,.94,.13));for(let[t,e,i]of[[-5.8,-3.3,"fence"],[5.75,-1.7,"barrel"],[5.05,-1.92,"crate"],[-3.29,-10.55,"barrel"],[3.74,-10.7,"fence"],[4.54,-21.36,"crate"],[-3.95,-22.6,"barrel"]])Es.some(s=>Se(s.x-t)<s.w+1.1&&Se(s.z-e)<s.d+.64)||[...kl,...km,...Am].some(([s,r])=>gs(s-t,r-e)<1.82)||(i==="fence"?Tn(i,t,e,0,.92,.13):Tn(i,t,e,0,i==="barrel"?.34:.44));let n=[[[-6,1],[5,-4]],[[-6,-1],[6,-4]],[[-5,0],[-4,-8]],[[-5,-8],[4,-5]]];for(let[t,e]of n[es])Tn("cover",t,e,0,1.27,.34)}Tn("inn",-7.5,15.95,1.23,3.18,3.54);Tn("forge",7.29,16.3,-1.34,2.77,3.1);Tn("stall",-4.1,21.5,2.37,1.6,1.25);Tn("cart",5.38,21.3,-.74,1.18,1.42);Tn("tower",-6.82,5.08,.54,1.77,1.77,1.04);Tn("gate",0,5.35,0);C0(-3.3,5.35,1.34,1.15);C0(3.3,5.35,1.34,1.15);Tn("ruin",0,-27.9,0,5,.88,1.23);Tn("tower",14,-11,-1,2,2,.97);Tn("camp",2.45,17.33,0,.84,.74,.87);Tn("camp",-9.45,-8.7,0,.71,.67,.91);for(let[n,t,e]of[[-2.25,13.63,1.56],[2.25,13.63,-1.56],[-3.95,19.5,1.1],[4.13,19.48,-1.4],[-2.65,-14.5,1.6],[2.65,-14.5,-1.6]])Tn("lamp",n,t,e,.19);for(let[n,t]of[[-4.24,17.4],[-3.71,17.74],[4.08,18.64],[3.77,20.66],[-4.53,19.05],[-10.6,-7.2],[-11.3,-7.26],[10,-9.6],[10.61,-9.35]])Tn("barrel",n,t,0,.34);var km=[[-11.42,-9],[11.43,-10.65],[0,-25.5]];var kl=[[-2,1.25,"raider"],[2,-1.25,"raider"],[-7,-6.2,"raider"],[-10,-10.54,"mage"],[7.25,-6.4,"mage"],[9.04,-8.13,"raider"],[0,-22.67,"lord"]];function Pm(n,t){if(es){let i=99;for(let s=0;s<Sm.length;s++){let[r,o,a,c,l]=Sm[s],h=n-r,f=t-o,d=Tm((h*a+f*c)*l,0,1);i=wo(i,(h-d*a)**2+(f-d*c)**2)}return wo(X7(i)/1.61,gs(n*.76,t-17.24)/3.12,gs(n,t+22.34)/6.7,gs(n-kl[2][0],t-kl[2][1])/2.9,gs(n-kl[4][0],t-kl[4][1])/2.9)}let e=Se(n-1.02*Ws(t*.54)*Sn(6,-1,t));return t<.2&&(e=wo(e,Se(gs(n*.86,t+3.46)-5.35)+.37)),t<-1&&t>-12.5&&(e=wo(e,gs(E0(0,Se(n)-11),t+7.86+.12*Se(n))+.4)),wo(e/(t<5?1.67:2.1),gs(n*.73,t-17.24)/3.14,gs(n,t+22.34)/6.7,gs(n+9,t+8)/3.4,gs(n-9,t+8)/3.8)}var Zn=uh(2471),dn=(n,t)=>n+(t-n)*Zn();function Mo(n,t,e,i=1){Il.push({kind:n,x:t,z:e,y:Cm(t,e)-.028,s:i,r:dn(0,A0*2),seed:R0(Zn()*1e6)}),["oak","gold","snag","fir"].includes(n)&&C0(t,e,(n==="fir"?.27:.39)*i,(n==="fir"?.27:.39)*i,!0),n==="stone"&&C0(t,e,1.05*i,1.05*i,!0)}for(let[n,t,e,i]of[[4.85,4,1.17,"gold"],[-4.6,12.92,.86,"gold"],[5.6,12.7,.79,"oak"],[-12,17,1.1,"gold"],[-7,-1.15,1.17,"oak"],[7.26,.53,1.1,"gold"],[-4,-11.4,.86,"snag"],[4.18,-11.37,1.05,"snag"],[-9.8,-16,1.13,"gold"],[9,-16.46,1.1,"fir"],[-8.54,-23.9,1.14,"snag"],[8.62,-24.3,1.19,"snag"]])Mo(i,n,t,e);for(let n=0;n<620;n++){let t=dn(-26,26),e=dn(-39,33),i=Se(t);Se(e-Pl(t))<3.7||i<13.45&&e<24&&e>-30.5||i<4.2&&e>21||Es.some(s=>gs(s.x-t,s.z-e)<2.3)||Mo(e<-15?Zn()<.22?"snag":"fir":Zn()<.44?"fir":Zn()<.51?"gold":"oak",t,e,dn(.73,1.56))}for(let n=0;n<244;n++){let t=dn(-19.5,19.5),e=dn(-34,28),i=dn(.3,1.64);Em(t)&&Se(e-Pl(t))<4.2||Se(t)<3||Pm(t,e)<1.76||Se(t)<11.4&&e<22&&e>-28&&Se(e-Pl(t))>2.7&&!(e<-13&&Se(t)>8.45)||Se(e-Pl(t))<1||Mo("stone",t,e,i)}for(let n=0;n<3600;n++){let t=dn(-16,16),e=dn(-29,24),i=Pm(t,e);if(Se(e-Pl(t))<2.32||i<.84||Zn()<.25&&i<1.26)continue;let r=Zn(),o=r<.08&&i>1.5?"bush":r<.17?"pebble":r<.27?"fern":r<.37?"flowers":"grass";e<-15&&o!=="pebble"&&Zn()<.81||Mo(o,t,e,dn(.56,1.33)*(i<1.18?.55:1))}for(let n of[-1,1])for(let t=0;t<14;t++)Mo("fern",n*dn(2.42,4.27),dn(12.37,13.43),dn(.48,.98)),Mo("flowers",n*dn(2.34,3.9),dn(13.45,14.61),dn(.5,.96));function t8(){let n=es,t=hh[n],e=fm(n),i=o=>(Se(o.x)>13.45||o.z>=23)&&o.z>-16;for(let o=Il.length-1;o>=0;o--)i(Il[o])&&Il.splice(o,1);for(let o=Es.length-1;o>=0;o--)Es[o].round&&i(Es[o])&&Es.splice(o,1);if(n===2){let o=[[-16.36,-36.8,-9],[-18.75,-19,-19],[18.55,33,-17]];for(let[a,c,l]of o)for(let h of[ud,Es]){let f=h.find(d=>d.x===a);f.x=c,f.z=l}}Zn=uh(45719+n*233),Tn("fork22",-2.41,24.34,0,.18);for(let o of cd)Tn("fork22",o-Math.sign(o)*2.46,4.52,0,.18);let s=[["mill22","tower","stall","inn"],["floe","tower","mill22","floe"],["obelisk","obelisk","stall","palm"],["kiln","tower","stall","kiln"]][n];for(let o=0;o<4;o++){let{x:a,z:c}=t[o],l=Math.sign(a),h=o<2?-1:1,f=s[o],[d,p]={mill22:[1.66,1],tower:[1.86,1.04],inn:[2.78,.76],stall:[1.65,1.04],floe:[1.44,2.1],obelisk:[1.23,1.55],palm:[.6,1.5],kiln:[1.67,1.6]}[f];Tn(f,a+5.25*l,c+h*5.7,h>0?A0+l*.37:-l*.37,d,d,p),Tn("camp",a+(h>0?7.46:5.72)*l,c+h*.43,0,.8,.8,.91),Tn("lamp",a-l*1.3,c+h*4.86,-l*1.57,.18),(n===2||n===1)&&Tn(n===2?"palm":"floe",a+l*2.15,c+h*6.37,l*1.5,.75,.75,1.04)}let r=(o,a,c)=>e(o,a)>c+1.6&&t.every(l=>gs(o-l.x,a-l.z)>c+4.05&&gs(o-l.x-l.dx,a-l.z-l.dz)>c+2.35);for(let o=0;o<900;o++){let a=dn(-39.6,39.6),c=dn(-18,35.6),l=Se(a),h=l>36.45||c<-13.94||c>32.52;if(l<17.5&&c<25.5||Se(c-Sc(a))<3.6||!h&&Zn()<.66||!r(a,c,1.25))continue;let f=h?dn(.95,1.63):dn(.56,1.15);if(Es.some(p=>Se(p.x-a)<p.w+f+1.12&&Se(p.z-c)<p.d+f+1.12))continue;let d=n===0?Zn()<.35?"fir":Zn()<.5?"gold":"oak":n===1?"fir":n===3?"snag":"stone";Zn()<.36&&(d="stone"),Mo(d,a,c,f)}for(let o=0;o<(n===0?2150:1090);o++){let a=dn(-37,37),c=dn(-13.5,33),l=Se(c-Sc(a));if(Se(a)<13.45&&c<23||l<2.68||e(a,c)<1.36)continue;let h=n===0?Zn()<.57?"grass":Zn()<.42?"flowers":Zn()<.6?"fern":"pebble":n===2&&l<4.2?"fern":n===1&&Zn()<.21?"grass":"pebble";Mo(h,a,c,dn(.52,1.21))}}function e8(){let n=es,t=cm(n),e=[...Rl[n],...ad[n]];Zn=uh(245056+n*5567);let i=[["mill22","ruin","tower","forge","stall","inn","mill22","tower"],["tower","floe","ruin","obelisk","forge","floe","inn","tower"],["pyramid","tower","obelisk","obelisk","stall","palm","palm","pyramid"],["kiln","obelisk","tower","ruin","kiln","forge","tower","kiln"]][n];for(let c of Rl[n]){let l=Math.sign(c.x),h=Math.sign(c.z),f=i[c.outer40],d={pyramid:3.34,floe:1.55,ruin:3.75,inn:2.86,forge:2.58,palm:.62}[f]||1.75;Tn(f,c.x+l*4.4,c.z+h*7.9,h>0?A0+.24*l:-.24*l,d,d,f==="pyramid"||f==="ruin"?.75:f==="palm"||f==="floe"||f==="kiln"?1.66:.96),Tn("camp",c.x+l*6.2,c.z-h*2.9,0,.81,.81,.9),Tn("lamp",c.x+l*4.1,c.z+h*2.1,0,.22),Tn(n===2?"palm":n===1?"floe":"fork22",c.x+l*7.3,c.z+.6,0,n===2?.66:.38)}for(let c of ad[n].slice(8))Tn(["fork22","floe","palm","obelisk"][n],c.x+1.9,c.z-1.42,.52,.56,.56,.82);let s=(c,l,h)=>Il.push({kind:"stone",x:c,z:l,y:Cm(c,l)-.13,s:h,r:dn(0,A0*2),seed:Math.floor(Zn()*1e6)}),r=Zn;Zn=uh(78910+n*977);for(let c of[-1,1])for(let l=0;l<=10;l++)s(c*(9.48+dn(-.12,.12)),-14.14-l*1.35,dn(1.05,1.46));for(let c=0;c<13;c++)s(-8.58+1.43*c,-28.64,dn(1.11,1.42));for(let c of[-1,1])for(let l=0;l<=64;l++)s(c*102.1,166*l/64-83,dn(1.23,2.1)),s(202*l/64-101,c*82.1,dn(1.33,2.12));Zn=r;let o=(c,l)=>Se(c)<40&&l>-34&&l<36||Se(l-Sc(c))<3.96||t(c,l)<2.54,a=Es.length;for(let c=0;c<1160;c++){let l=dn(-108,108),h=dn(-88,88);if(o(l,h)||e.some(b=>gs(b.x-l,b.z-h)<6.65))continue;let f=Se(l)>99||Se(h)>79,d=f?dn(1.1,1.65):dn(.65,1.38),p=[Zn()<.35?"gold":"oak","fir","stone","snag"][n];n===2&&Zn()<.38&&(p="palm"),Zn()<.35&&(p="stone");let g=!0;for(let b=a;b<Es.length;b++){let v=Es[b];if(Se(v.x-l)<v.w+d+1.6&&Se(v.z-h)<v.d+d+1.6){g=!1;break}}g&&(p==="palm"?Tn(p,l,h,dn(0,A0*2),.36,.36,d):Mo(p,l,h,d))}for(let c=0;c<3900;c++){let l=dn(-102,102),h=dn(-82,82);if(o(l,h))continue;let f=Zn(),d=f<.2?"pebble":n===0?f<.61?"grass":f<.83?"fern":"flowers":n===1?f<.65?"grass":"pebble":n===2&&Se(h-9.55)<7?"fern":f<.42?"bush":"pebble";Mo(d,l,h,dn(.6,1.38))}}Q7();t8();e8();var dh=n=>R0((n+wc.x)/3),ph=n=>R0((n+wc.z)/3),mh=dh(wc.x)+1,Im=ph(wc.z)+1,fd=Array.from({length:mh*Im},()=>[]);function n8(){for(let n of fd)n.length=0;for(let n of Es){let t=n.w+.75,e=n.d+.75;for(let i=E0(0,ph(n.z-e));i<=wo(Im-1,ph(n.z+e));i++)for(let s=E0(0,dh(n.x-t));s<=wo(mh-1,dh(n.x+t));s++)fd[i*mh+s].push(n)}}function dd(n,t,e=.39){if(fh?.open40)return fh.allowed(n,t,e);if(Ra)return K7(n,t,e);if(_m){for(let s of _m)if(!s.broken&&Se(n-s.x)<s.w+e&&Se(t-s.z)<s.depth+e)return!1}if(ym&&!um(n,t,e,ym))return!1;if(bm&&fh)return dm(fh,n,t,e);if(bm)return gs(n,t)<=9.05*Rm-e||J7&&q7(n,t,e);if(!Number.isFinite(n+t)||Se(n)>wc.x-e||Se(t)>wc.z-e||am(n,t,e)||Se(t-Sc(n))<2.78+e&&!j7(n,1.77-e*.54))return!1;let i=e<=.75?fd[ph(t)*mh+dh(n)]:Es;for(let s of i)if(!(s.gone||Se(s.x-n)>s.w+e||Se(s.z-t)>s.d+e)&&(!s.round||gs(s.x-n,s.z-t)<s.w+e))return!1;return!0}var bo=145,Lm=121,hd=[],Ll=new Array(bo*Lm),Vb=[-1,1,-bo,bo,-bo-1,-bo+1,bo+1,bo-1],Hb=new Uint16Array(Ll.length),Gb=new Int16Array(Ll.length),i8=new Uint8Array(Ll.length),s8=new Uint8Array(Ll.length);function r8(){n8(),lm(),hd.length=0,Ll.fill(null),i8.fill(0),s8.fill(0);for(let n=0;n<bo*Lm;n++){let t=n%bo*.5-36,e=R0(n/bo)*.5-27;Se(t)<=35.5&&e<=31.5&&e>=-26.5&&(e>=-13||Se(t)<8)&&dd(t,e,.44)&&hd.push({i:n,x:t,z:e})}for(let n of hd)Ll[n.i]=n}r8();var Wb={woods:Il.slice(),spots:ud.slice(),obstacles:Es.slice(),relicSpots:Am,spawns:kl,lootSpots:km},Sm=[];var{min:o8,max:a8,sin:Zb,cos:jb,abs:Jb,ceil:$b,hypot:Kb,PI:qb}=Math;function Dm(n,t,e,i,s,r){if(r)return n.pivotYaw54=0,0;let o=(n.pivotYaw54||0)-t*e,a=3.9+29*i+17*(1-e);return n.pivotYaw54=a8(-.43,o8(.43,o*Math.exp(-s*a))),n.pivotYaw54}var{sin:gd,cos:c8,min:e9,max:Um,PI:gh,abs:l8}=Math;var pd=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Dl=n=>n<=0||n>=1?0:gd(n*gh)**2;function md(n,t=0){let e=n?.contact52;if(!e)return 0;let i=n.t/n.life;return(e.lever*.76+e.slide*.43)*n.weight*(.59+.51*e.hard)*(Dl((i-t)/.55)-.39*Dl((i-t-.35)/(.65-t)))}function Nm(n,t){return n?(.12*n.slide+.18*n.lever)*Dl(t/.86):0}function zm(n){let t=n==="shade",e=n==="ranger",i=n==="arcane"||n==="mage",r=n==="lord"?1.39:t?.73:i?.89:e?.82:1,o={};return function(c,l,h,f,d,p,g,b,v,m,x){let w=h*(.73+.27*f),_=w*gd(l-.58)*d,A=w*c8(l-.36),E=w*gd(2*l-.74),M=md(x),L=md(x,.135),F=g?Dl(v/Um(.025,m-.156)):0,u=g?Dl((v-m-.159)/Um(.025,1-m-.159)):0,y=(F-(t?1.22:.77)*u)*b;o.turn=.046*_+.021*A*p+.114*y*r+.132*M,o.roll=-.025*A*r+(t?.09:.042)*y+.064*M,o.pitch=.018*E*r+(i?-.074:.052)*F-.046*u+.069*l8(M)*(x?.contact52?.high||0),o.neck=-.71*o.turn+.093*L-.019*A*p,o.cape=-.251*w*p+.065*_-.185*y+.164*L,o.step=A,o.swing=_,o.pulse=E,o.pre=F,o.post=u,o.sign=b,o.lag=md(x,.22);let C=c.grip50;return o.shear=C?.scrape52?C.scrape52*C.strength*Dl(C.t/C.life):0,o}}function Fm(n){let t=n==="shade",e=n==="arcane",i=n==="ranger",s=new Vs(0,0,0,"YXZ"),r=new yt,o=new yt,a=new yt,c=new Li,l=new Li,h=new Li().setFromEuler(new Vs(gh/2,0,0)),f=0,d=0;return{aim(p,g,b,v,m,x,w,_){f=pd(p/.255);let A=pd((p-.255)/.383);if(d=pd((p-.565)/.435),i||e)r.set(-.246,.367,-.297).applyQuaternion(w.quaternion).add(w.position),c.copy(w.quaternion).multiply(l.setFromEuler(i?s.set(0,gh,.595):s.set(-1.11,-gh/2,0))),o.copy(r),o.x-=.235*A,o.z+=.384*A,o.y+=.087*A,i&&c.multiply(l.setFromEuler(s.set(0,-1.23*A,0)));else{let M=t?g:1;r.copy(_.position),r.x*=M,r.applyQuaternion(x.quaternion).add(x.position),c.copy(x.quaternion).multiply(l.setFromEuler(s.set(_.rotation.x,M*_.rotation.y,M*_.rotation.z))).multiply(h),a.set(0,0,-1).applyQuaternion(c),r.addScaledVector(a,.138),o.copy(r).addScaledVector(a,A*(t?.502:.624)),o.x+=g*.215*A}let E=4*d*(1-d);o.lerp(v,d),o.x+=g*.107*E,o.y+=.104*E,a.subVectors(o,b),a.lengthSq()>.635*.635&&o.copy(b).addScaledVector(a,.635/a.length()),v.lerp(o,f),m.x+=g*(.47+.29*A)*f*(1-d),m.z+=.53*f*(1-d)},wrist(p){p.quaternion.slerp(c,f*(1-d))},prop(p){f<1&&(p.position.copy(r),p.quaternion.copy(c))}}}var{sin:Bm,cos:h8,abs:f8,min:xd,max:vd,exp:u8,PI:d8,sqrt:p8}=Math,Om=n=>vd(-1,xd(1,n)),Ul=n=>n<=0||n>=1?0:Bm(n*d8)**2;function m8(n,t=0,e=!1){let i=n==="knight"?t===2?1.54:t===1?1.23:1:n==="shade"?.62:n==="arcane"||n==="mage"?1.09:n==="ranger"?.73:n==="lord"||n==="ogre"||n==="golem"?1.44:1;return e?i*1.07:i}function Vm(n){let t={},e=n==="shade"||n==="spider"||n==="wolf"||n==="harpy",i=n==="lord"||n==="ogre"||n==="dragon"||n==="golem",s,r,o,a;return function(l,h,f,d,p,g,b,v,m,x,w,_){let A=m8(n,l.weapon18,l.twoHand),E=i?14:e?25:20/p8(A);if(f||!(h>=0)||h>.14||s==null)s=d,r=p,o=a=0;else if(h>0){let B=u8(-E*h),W=s-d,X=r-p,q=(o+W*E)*h,O=(a+X*E)*h;s=d+(W+q)*B,r=p+(X+O)*B,o=(o-E*q)*B,a=(a-E*O)*B}let M=h8(g),L=Bm(g),F=(s-d)*L+(r-p)*M,u=(s-d)*M-(r-p)*L,y=b*xd(1,vd(0,F*.287)),C=b*Om(u*.33);t.brake=y,t.cross=C,t.pivot=b*Om((o*M-a*L)*.029);let S=v&&w>.16?Ul(x/(w-.15)):0,P=v&&w<.83?Ul((x-w-.16)/(.84-w)):0,N=f?null:l.grip50,k=N?.shot?1:v?xd(1,vd(0,(x-w-.158)*22)):1,I=N?k*N.strength:0,T=I?I*Ul(N.t/N.life/.73):0,G=I?I*Ul((N.t/N.life-.21)/.79):0;if(t.hand=T-.51*G,t.coil=(S-.68*P)*A,t.seat=.015*y+.011*f8(C)+.015*S*A+.012*T,t.shift=.014*y-.018*A*S-.026*T,t.bank=.017*C+.009*m*t.coil,t.pitch=.067*y-.055*T+.032*G,t.roll=-.069*C+.048*m*t.coil,t.turn=.055*t.pivot-.069*(N?.side||m)*G,t.impact=t.tilt=t.snap=0,_?.contact50){let B=_.t/_.life,W=_.weight*(i?.72:1),X=_.contact50,q=W*Ul(B/.68),O=W*Ul((B-.17)/.83);t.impact=q*X.side,t.tilt=(q-.56*O)*X.high,t.snap=O*X.side,t.seat+=.032*q*(1-X.high),t.bank+=.032*t.impact,t.pitch+=.045*t.tilt*X.forward,t.roll-=.073*t.impact,t.turn-=.049*t.snap}return t}}var{min:Xm,max:Ym,sin:_d,cos:Hm,exp:Gm,PI:g8,atan2:x8}=Math,yd=n=>Xm(1,Ym(-1,n));function Nl(n){return n>0&&n<1?_d(g8*n)**2:0}var Wm={knight:[.89,.9,.88,.086],shade:[1.32,1.14,1.21,.131],arcane:[.94,.83,.94,.062],ranger:[1.14,.91,1.07,.041],raider:[1.05,1,1,.087],mage:[.91,.94,1,.07],guide:[1,.62,.65,0],lord:[.74,.72,.68,.101],golem:[.56,.39,.45,.055],dragon:[.79,.72,.91,.08],ogre:[.72,.69,.65,.103],spider:[1.47,.72,1.14,.047],wolf:[1.27,1.03,1,.074],werewolf:[1.2,1.14,1.2,.1]};function Zm(n){let[t,e,i,s]=Wm[n]||Wm.raider,r=0,o=0,a=0,c=0,l,h=0,f=0,d={};return function(g,b,v,m,x,w,_,A,E,M,L){if(Number.isFinite(x+v+m+g)||(b=!0,x=v=m=g=0),(b||l==null||g>.14)&&(r=a=v,o=c=m,l=x,h=f=0),g>0){let gt=1-Gm(-g*t*29),Mt=1-Gm(-g*t*7.4);r+=gt*(v-r),o+=gt*(m-o),a+=Mt*(v-a),c+=Mt*(m-c);let Zt=x-l,ee=x8(_d(Zt),Hm(Zt));h+=gt*(yd(ee/g*.134)-h),f+=Mt*(h-f),l=x}let F=_d(x),u=Hm(x),y=r-a,C=o-c,S=yd((y*F+C*u)*.575)*w*e,P=yd((y*u-C*F)*.56)*w*e,N=e*w*(h*.6+f*.4),k=w*(f+.36*(h-f))*i,I=Xm(.89,Ym(.11,M)),T=_&&E<I-.062?E/(I-.062):0,G=_&&E>I+.074?(E-I-.074)/(.926-I):0,B=_*(Nl(T*1.22)-.8*Nl(G*1.17)),W=_*(Nl((T-.15)/.85)-.72*Nl((G-.17)/.83)),X=A*B*s,q=L?.stage48||0,O=q?(q===4?1.18:q===3?1:q===2?.52:.16)*e:0,J=q?L.t/L.life:0,nt=q?L.side:1,ot=O*Nl(J/.78),vt=O*Nl((J-.18)/.82);return d.drive=S,d.bank=P,d.turn=N,d.shift=.023*S-.025*B-.013*ot,d.sway=.022*P+.014*N+.014*A*B,d.hip=X+.042*N,d.pitch=.116*S-.138*ot+.043*vt,d.roll=-.091*P-.056*N-.035*W*A+.087*nt*ot,d.yaw=-.103*k-.058*W*A+.16*nt*(ot-.47*vt),d.head=.142*N-.15*nt*vt,d.neck=-.72*d.pitch-.096*vt,d.wrist=i*S*.058,d.lag=k*.075,d.lift=i*W*.031,d.recoil=i*vt,d}}var{min:jm,max:r9,sin:Jm,PI:$m}=Math;function Km(n){if(n.hit||n.frozen>0||n.down>0||n.disarmed>0||n.hp<=0||n.stagger>0||!(n.act==="slash"||n.act==="backhand"||n.act==="cast"||n.act==="heavy"||n.act==="roar"))return 0;let t=n.duration||1,e=n.contact??.49,i=t*(e-n.u);if(!(i>0)||i>=.31)return 0;let s=jm(1,(.31-i)/.214,n.u*t/.08);return s*s*(3-2*s)*jm(1,i/.064)}function qm(n,t){return n<=0||n>=t-.15?0:Jm($m*n/(t-.15))**2}function Qm(n,t){return n>=1||n<=t+.16?0:Jm($m*(n-t-.16)/(.84-t))**2}var{sqrt:v8,cos:t3,abs:s3,min:wd,max:Md,exp:y8,PI:r3}=Math,o3=n=>wd(1,Md(0,n)),bd=n=>(n=o3(n),n*n*(3-2*n)),e3={knight:[12.3,4.6,32,1.08],ranger:[9.4,4.3,29,.94],arcane:[8.3,4.2,28,.92],shade:[16.4,4.9,37,1],raider:[15.1,5.1,32,1.04],mage:[10.4,4.1,29,.96],guide:[11.4,4,29,.98],lord:[17.4,5.4,36,1.12]};function n3(n,t,e){let i=n.pivot36,s=n.goal36,r=i.x-s.x,o=i.z-s.z;return s.y+(t-i.y)+v8(Md(.15,e-r*r-o*o))}function i3(n,t,e){let i=Md(0,e-s3(n-t));return wd(n,t)-.25*i*i/e}function a3(n){let[t,e,i,s]=e3[n]||e3.raider,r=0;return function(a,c,l,h,f,d,p,g,b,v,m,x,w,_){if(!f)return r=0,c;let A=bd((g-.43)/.48),E=.5+.5*t3(p*2-.42),L=(t+e*b*(1-E)+A*(i-t)*(E*.89+.24)+1.24*w)*r3/180,F=.447*.447+.443*.443+2*.447*.443*t3(L),u=F+.93*A*(.785-F),y=i3(n3(a[0],c,u),n3(a[1],c,u),.012+.012*A),C=.945+.0011*(31-i)-.008*E-.037*_,S=.99-.02*_,P=i3(S+(C-S)*A,y,.01+.009*A),N=P+.00195*x-s*(.043*v+m);(h||!r)&&(r=N);let k=1-y8(-l*(70-g*27-18*_)/s);return r+=(N-r)*k,r=wd(r,P+.0018),c+(r-c)*d}}function c3(n,t,e,i,s){let r=i>0?n<.5:n>.5,o=n<.5?n:1-n,a=r?.178+.201*s:-.124-.055*s,c=r?.71+.086*s:.79+.087*s,l=bd((2*o/e-c)/(1-c)),h=t<.5?t:1-t;return s3(i)*a*l*(1-bd(h/(r?.224:.269)))}function sa(n,t=0){if(!n||!(n.life>0)||n.t>=n.life)return 0;let e=o3((n.t/n.life-t)/(1-t));return 1.727*Math.sin(r3*e)*(1-e)}var{sin:So,cos:l3,exp:Sd,min:f3,max:Tc,sqrt:h3}=Math,xh=n=>f3(1,Tc(0,n)),zl=n=>(n=xh(n),n*n*(3-2*n));function u3(n){let t=n==="knight",e=n==="arcane",i=n==="ranger",s=n==="shade",r=0,o=0,a=0,c=0;return{inspect44:0,turn44:0,plant42:0,rest:0,run:0,drive:0,drift:0,phase:0,wrist:0,sprint:0,glance:0,tick(l,h,f,d,p,g,b,v,m,x,w){let _=.05*(l.stance28||0)-.044;c+=(_-c)*(f?1:1-Sd(-h*17));let A=l.threat40||w;(f||!d)&&(r=+!!A,a=0,o=0),A?o=w?.81:.39:o=Tc(0,o-h),w?r=1:r+=(+!!o-r)*(1-Sd(-h*(o?10.2:3.47)));let E=p&&d?1-zl(r):0;this.rest=E;let M=((m+x)%11.73-5.31)/(s?1.39:i?2.36:e?2.15:1.93),L=E*(1-zl(b/.64))*(1-zl(g/.26));this.inspect44=M>0&&M<1?So(Math.PI*M)**2*L:0,this.turn44=this.inspect44?So(Math.PI*(M*2-.48))*this.inspect44:0,this.run=g,this.sprint=zl((g-.39)/.56);let F=m*.72+x;this.drift=So(F)*.64+.36*So(F*1.63+.73),this.glance=So(Math.PI*xh(((m+x)%10.79-2.95)/2.12))**2*So(F*.82);let u=b*zl(g/.184),y=So(v-.195)*u;a+=(y-a)*(1-Sd(-h*(t?20:e?19:s?33:26))),this.drive=So(v-.067)*u,this.phase=a,this.wrist=a-this.drive,e&&(this.plant42=(1-this.sprint)*u*zl((this.drive+.121)/1.05))},solve(l,h,f,d,p,g,b,v,m){let x=l<0,w=t&&!x,_=e&&x,A=i&&x,E=w?.57:_?.74:A?.79:t?.86:s?.97:1,M=-l,L=this.run,F=this.sprint,u=M*(this.drive*.39+.61*this.phase)*f,y=u*E,C=Tc(0,y),S=Tc(-y,0),P=.027*b+.023*this.drift,N=(w?.434:_?.349:A?.308:.227)+.108*L+.247*C+F*(.32+.51*C-.307*S)+.039*v+P+.051*g*l,k=this.inspect44*(t?w?1:.21:e?x?.17:1:i?x?1:.25:x?1:.48),I=h3(.315*.315+.323*.323+2*.315*.323*l3(N+.158*k)),T=(w?.252:_?.179:A?.078:s?.053:.082)+P+.054*v+y*(.263+.22*L)+F*(.137+.098*C)+p*.048*l,G=(w?.272:_?.32:A?.293:x||s?.206:.182)+.036*L+.034*C+.065*v+.024*l*this.drift,B=-l*this.drive*d*.158-p*.104-g*.061,W=l*(G+.047*k)+B;this.x=l*Tc(w?.375:_?.406:A?.372:.283,l*(h.x+So(W)*I));let X=this.x-h.x,q=h3(Tc(0,I*I-X*X));this.y=h.y-q*l3(T+.046*k),this.z=h.z+q*So(T+.046*k);let O=-l*this.wrist*f,J=.085*y+.128*O+.016*b;if(t&&x?(this.pitch=(m?-.269:-.446)+F*.23+J+c,this.yaw=-.519-.185*F-.173*S+.094*g,this.roll=1.217+.119*O-.107*p+(m?.053*O:0)):w?(this.pitch=-.11+J,this.yaw=1.37-.229*C+.07*p+.12*O,this.roll=.066-.132*u+.069*O):_?(this.pitch=.593-.158*F+J+c,this.yaw=.109+.132*S-.083*C+.057*p,this.roll=.536+.195*O):A?(this.pitch=.243+J+c,this.yaw=-1.38+.104*C+.111*O,this.roll=1.08+.121*F+.074*u+c):s?(this.pitch=-.519+.145*F+J+c,this.yaw=l*(.87+.271*S-.11*C+.137*O)+.15*p,this.roll=l*(1.15-.17*u)):(this.pitch=-.777+.284*u+.393*F+J,this.yaw=.084+.103*p,this.roll=.393+.237*u),k&&(this.pitch+=k*(s?.271:_?.054:i?.155:.113),this.roll+=l*k*(s?.872:w?-.203:e?.618:.328),this.yaw+=l*k*(i?-.223:w?.114:-.146)+this.turn44*(s?.247:.081)),_){let nt=Math.asin(xh((this.y-.061)/1.071));this.pitch=f3(this.pitch+(nt-this.pitch)*this.plant42,nt)}t&&x&&(this.pitch=Tc(this.pitch,-Math.asin(xh((this.y-.092)/1.245))))}}}var{sin:Fl,cos:Td,min:Ol,max:ka,exp:k0,abs:P0,PI:Ad}=Math,I0=n=>ka(0,Ol(1,n)),d3=n=>(n=I0(n),n*n*(3-2*n));function Ed(n){if(!n?.left)return 0;let t=I0(1-n.left/.34);return Fl(Ad*Ol(1,t/.74))-.24*Fl(Ad*I0((t-.59)/.41))}function p3(n){let t=0,e=0,i=0,s=n==="knight"?.94:n==="ranger"?.56:n==="shade"?.41:.62,r=23-9*s;return{wave:0,carry:0,bank:0,snow:0,wall:0,wallSide:0,wallBack:0,swim:0,move:0,stroke:0,saddle:0,tick(o,a,c,l,h,f,d,p,g){let b=!!o.swim38&&!l&&o.hp!==0&&["idle","run"].includes(o.act||"idle"),v=I0(o.snow38??o.snow??0),m=o.frozen>0,x=b?0:v*(1-.23*f),w=I0((o.speed||0)/6);c&&(this.snow=0,i=w,this.swim=b?1:0,t=e=0,this.stroke=0);let _=Ed(o.kick38);this.snow+=(x-this.snow)*(1-k0(-a*(b?6:o.rain>.01?.91:.21))),this.snow*=k0(-a*(ka(0,_)*3+P0(p)*.18)),this.wave=ka(.22*v,this.snow,m?.89:0),this.swim+=(Number(b)-this.swim)*(1-k0(-a*(b?17:24))),this.swim<.002&&(this.swim=0),i+=(w-i)*(1-k0(-a*12)),this.move=i,this.stroke=(this.stroke+a*(3.25+3.77*i))%(2*Ad);let A=o.wall38,E=!l&&!b&&A?.t>0?d3(A.t/.33):0;this.wall=E,this.wallSide=E?ka(-1,Ol(1,Td(h)*A.x-Fl(h)*A.z)):0,this.wallBack=E?ka(-1,Ol(1,Fl(h)*A.x+Td(h)*A.z)):0,this.saddle=l?Fl((o.stride||0)*2.54+.43)*i:0;let M=(d+.61*P0(p)+.54*_)*(s+g)*(!l&&!b?1:0),L=t-M,F=e+r*L,u=k0(-r*a);t=M+(L+F*a)*u,e=(e-r*F*a)*u,this.carry=Ol(1,ka(-.18,t)),this.bank=p*(.43+.6*g+.45*s)}}}function m3(n,t,e,i,s,r,o,a,c,l,h){if(c<.006)return;let f=n.goal36,d=Td(s),p=Fl(s),g=e+r*(d*f.x+p*f.z),b=i+r*(d*f.z-p*f.x),v=.198*(p*l+d*h),m=.198*(d*l-p*h),x=t(g,b),w=t(g+v,b+m),_=t(g-v,b-m),A=w-x,E=x-_,M=P0(A-E);if(!Number.isFinite(M)||M<.058||ka(P0(A),P0(E))>.275)return;let L=d3((M-.058)/.068)*c,F=Ol(.236,ka(A,-E,0)+.039)*L;f.y+=F/o,n.pitch36-=L*(.182-.221*a),n.clearance36+=F/o}var{sin:g3,cos:_8,PI:x3}=Math;function v3(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g,b]=e,{badge:v,fin:m,tube:x,horn:w,egg:_}=i,A=n==="knight",E=n==="arcane",M=n==="shade",L=t*.059,F=A?.036:-.009,u=A?.159:.151;if(v(h,L,F,u,.073,.072,.022),v(l,L,F,u+.015,.055,.064,.019),v(g,L,F,u+.033,.029,.041,.018),A)for(let y=0;y<3;y++){let C=.035+.027*y,S=.181-.019*y,P=.116-.059*y,N=[t*(.28-.024*y),.145+y*.033,P-.169];m(y===1?r:s,[[t*.108,C,P],[t*S,C+.018,P+.016],N,[t*.161,C+.058,P-.031]],.014,"z"),w(l,[[t*.119,C+.006,P+.012,.011],[t*S,C+.02,P+.03,.008],[...N,.001]],5)}else if(E)for(let y=0;y<3;y++){let C=.155+.028*y,S=.104+.047*y;m(y===1?b:g,[[t*.108,.015,.068-y*.036],[t*C,.051,.035-y*.036],[t*(.08+C),S,-.08-y*.046],[t*.159,.065,.016-y*.038]],.021),x(l,[t*.095,.014,.028-y*.031],[t*(.083+C),S,-.078-y*.046],.009,.002,5)}else if(M)for(let y=0;y<3;y++){let C=-.086+.047*y,S=[[t*.124,C+.015,.104],[t*.211,C+.035,.029],[t*.248,C+.046,-.158],[t*.167,C,-.041]];m(a,S,.016),w(y===2?r:p,[S[0].concat(.009),S[1].concat(.013),S[2].concat(.001)],5)}else for(let y=0;y<4;y++){let C=t*(.098+y*.021),S=.069-.017*y,P=.109-y*.058,N=[C+.092*t,S+.076,P-.14];m(y%2?p:d,[[C,S,P],[C+.084*t,S+.041,P-.021],N,[C+.008*t,S+.011,P-.085]],.008),x(l,[C,S+.01,P],N,.006,.003,5)}}function y3(n,t,e){let[i,s,r,o,a,c,l,h,f,d,p,g]=t,{tube:b,horn:v,egg:m,save:x,badge:w,fin:_,quad:A,V:E}=e;if(n==="ranger"){let M=(L,F=0,u=0)=>[.352*L+F,.51*L,-.09*L+u];b(h,M(0),M(1),.086,.12,12);for(let L of[0,.16,.85,.98]){let F=.091+.036*L;b(L===.16||L===.85?r:c,M(L-.018),M(L+.026),F,F,12)}for(let L of[-1,1])v(c,[M(.2,.076*L,-.056).concat(.007),M(.515,.081*L,-.064).concat(.009),M(.87,.094*L,-.072).concat(.007)],5);for(let L=0;L<6;L++){let F=.067*_8(L*x3/3),u=.077*g3(L*x3/3),y=1.32+.086*g3(L*3.43);b(l,M(.91,F,u),M(y,F,u),.01,.008,5);for(let C of[-1,1])_(L%2?d:s,[M(y-.149,F,u),M(y-.108,F,u+.032*C),M(y+.012,F,u+.036*C),M(y-.031,F,u)],.005,"x");b(c,M(y-.024,F,u),M(y+.023,F,u),.011,.011,4)}x("quiver38")}else{for(let M=-2;M<=2;M++){let L=M*.105,F=.32-.024*Math.abs(M),u=.103-.016*Math.abs(M);A(E(L-.051,-F,u),E(L+.051,-F,u),E(L+.051,F,u),E(L-.051,F,u),M%2?h:f);for(let y of[-1,1])b(i,[L-.051,y*F,u],[L+.051,y*F,u],.022,.022,6),m(c,L,.74*y*F,u+.011,.019)}for(let M of[-1,1])b(i,[M*.264,-.266,.071],[M*.264,.266,.071],.023,.023,6);w(c,0,0,.112,.166,.212,.048),w(o,0,0,.155,.133,.178,.044),w(p,0,0,.198,.071,.112,.031),x("shield38"),b(h,[0,0,-.441],[0,0,1.525],.032,.024,9);for(let M of[-.44,-.177,.168,1.278,1.475])b(c,[0,0,M],[0,0,M+.045],.037,.041,8);b(i,[0,0,-.405],[0,0,-.579],.053,.002,7);for(let M of[-1,1])_(s,[[0,0,1.467],[M*.112,0,1.426],[M*.065,0,1.631],[0,0,1.91]],.026),b(c,[0,M*.021,1.506],[0,0,1.88],.011,.002,5);x("spear38")}}var{min:b8,max:L0,sqrt:w8,cos:_3,sin:b3,abs:vh,exp:w3}=Math,Bl=(n,t,e)=>L0(t,b8(e,n));function M3(){let n=0,t=0;return{landing:0,depth:0,tick(e,i,s,r){if(s||!r){n=this.landing=this.depth=0,t=0;return}n<-2.35&&i===0&&(t=L0(t,Bl(-n*.86,0,6.1))),n=i;let o=this.landing,a=t+17*o,c=w3(-17*e);this.landing=(o+e*a)*c,t=(t-17*a*e)*c,vh(t)+this.landing<1e-4&&(t=this.landing=0)},lower(e,i,s){return this.depth=Bl(s?e:L0(e,this.depth*w3(-i*17)),0,.165),this.depth<1e-4&&(this.depth=0),this.depth}}}function S3(n,t){let e=n.x-t.x,i=n.z-t.z;return L0(0,n.y-t.y-w8(L0(.2,.881*.881-e*e-i*i)))}function T3(n,t,e,i,s){let r=0;i?(n.fixed36&&(r=Bl(n.angle36-e-t,-.36,.36)),n.twist36=r):s>0&&s<.5?r=n.twist36*(1-2*s)**2:n.twist36=0,n.fixed36=i,n.angle36=t+r}function A3(n,t,e,i,s,r,o,a,c,l){let{goal36:h}=n,f=_3(s)*r,d=b3(s)*r,p=e+f*h.x+d*h.z,g=i+f*h.z-d*h.x,b=t(p,g),v=b-a;if(!Number.isFinite(v)||vh(v)>.29||(h.y+=Bl(v/o,-.185,.21)*c,!l||c<.025))return;let m=s+n.angle36,x=b3(m),w=_3(m),_=t(p+.154*x,g+.154*w)-b,A=t(p+.091*w,g-.091*x)-b;vh(_)<.13&&(n.pitch36-=c*Bl(Math.atan2(_,.154*o),-.47,.47)),vh(A)<.08&&(n.roll36+=c*Bl(Math.atan2(A,.091*o),-.45,.45))}var{sin:M8,cos:S8,atan2:u9,abs:T8,min:Vl,max:Hl,exp:A8}=Math;function E3(){let n=0,t=0,e=0,i=0,s=0;return{pitch:0,bank:0,slope:0,brake:0,tick(r,o,a,c,l,h,f,d,p,g,b){let v=a>0&&l?1/a:0,m=r*v,x=o*v,w=S8(c),_=M8(c);if(h||!(a>0))e=i=s=0;else{let E=1-A8(-a*12);e+=(Hl(-55,Vl(55,(m-n)*v))-e)*E,i+=(Hl(-55,Vl(55,(x-t)*v))-i)*E;let M=_*m+w*x,L=f&&T8(M)>.22&&!b?f(d+.44*_,p+.44*w)-g:0;s+=(Hl(-.23,Vl(.23,L||0))-s)*E}n=m,t=x;let A=_*e+w*i;this.pitch=Hl(-1,Vl(1,A/22)),this.bank=Hl(-1,Vl(1,(w*e-_*i)/26)),this.brake=Hl(0,Vl(1,-(e*m+i*x)/57)),this.slope=s}}}var{sin:ns,cos:Ec,hypot:Cd,sqrt:E8,min:yh,max:Pa,PI:D0,atan2:C3,abs:Rd}=Math,U0=D0*2,kd=n=>yh(1,Pa(0,n)),Ac=(...n)=>new yt(...n);function C8(n){let t=new ms,e=[],i=[],s=[],r=[],o=[],a=[];t.name=n;let c=new Gs({vertexColors:!0,metalness:.08,roughness:.71,side:Vi}),l=0,h=0,f=0;function d(F,u=F,y=0){l=F.userData.index,h=u.userData.index,f=y}function p(F,u=g,y=0,C=0,S=0){let P=new gc;return P.name=F,P.userData.index=e.length,P.userData.origin=Ac(y,C,S),P.position.set(y,C,S),u&&(u.add(P),P.position.sub(u.userData.origin)),e.push(P),d(P),P}let g=p("root",null),b=new Map;function v(F,u,y,C,S=1){let P=b.get(F);return P||(P=new ze(F),b.set(F,P)),s.push(P.r*S,P.g*S,P.b*S),o.push(l,h,0,0),a.push(1-f,f,0,0),i.push(u,y,C),i.length/3-1}function m(F,u){for(let y=0;y<u;y++){let C=F+y,S=F+(y+1)%u;r.push(C-u,S-u,C,S-u,S,C)}}function x(F,u,y){for(let C=1;C<u-1;C++)r.push(F,F+C+(y?0:1),F+C+(y?1:0))}function w(F,u,y=!1,C=12){for(let S=0;S<u.length;S++){let[P,N,k,I,T,G=F,B=1]=u[S],W=i.length/3;for(let X=0;X<C;X++){let q=U0*X/C,O=ns(q);v(G,P+I*Ec(q),N+(y?0:T*O),k+(y?-T*O:0),B*(y?.97+.08*S/u.length:.91+.14*O))}S?m(W,C):x(W,C,!1),S===u.length-1&&x(W,C,!0)}}function _(F,u,y,C,S,P=S,N=S,k=8){let I=[],T=k>9?8:k>6?5:3;for(let G=0;G<=T;G++){let B=D0*(G/T-.5),W=Pa(.03,Ec(B));I.push([u,y+P*ns(B),C,S*W,N*W,F,.93+.13*ns(B)])}w(F,I,!0,k)}function A(F,u,y,C,S){let P=v(F,...u);v(F,...y),v(F,...C),r.push(P,P+1,P+2),S&&(v(F,...S),r.push(P,P+2,P+3))}function E(F,u,y,C){let S=i.length/3;for(let[P,N]of[u,y,C])d(N),v(F,...P);r.push(S,S+1,S+2)}function M(F,u,y=6,C=null){let S=null;for(let P=0;P<u.length;P++){let[N,k,I,T,G=T,B=F]=u[P],W=i.length/3,X=Ac(...u[yh(P+1,u.length-1)]).sub(Ac(...u[Pa(0,P-1)])).normalize();S||(S=Rd(X.x)>.84?Ac(0,1,0):Ac(1,0,0)),S.addScaledVector(X,-S.dot(X)).normalize();let q=Ac().crossVectors(X,S);C&&d(C[0],C[1],C[2]?.[P]??P/(u.length-1));for(let O=0;O<y;O++){let J=U0*O/y,nt=S.clone().multiplyScalar(Ec(J)*T).addScaledVector(q,ns(J)*G);v(B,N+nt.x,k+nt.y,I+nt.z,1+.12*nt.y/G)}P?m(W,y):x(W,y,!1),P===u.length-1&&x(W,y,!0)}}function L(){let F=new ii;F.setIndex(r),F.setAttribute("position",new rn(i,3)),F.setAttribute("color",new rn(s,3)),F.setAttribute("skinIndex",new yl(o,4)),F.setAttribute("skinWeight",new rn(a,4)),F.computeVertexNormals();let u=new wl(F,c);return u.name=n,u.add(g),t.add(u),u.updateMatrixWorld(!0),u.bind(new Ml(e)),u.castShadow=u.receiveShadow=!0,u.boundingSphere=new ea(Ac(0,.82,0),2.32),t}return{root:t,base:g,bone:p,bind:d,egg:_,skin:w,face:A,membrane:E,cord:M,finish:L}}function R8(n,t,e,i,s,r,o,a){let c=(e>0?"fore":"hind")+(t>0?".L":".R"),l=n.bone(c+".upper",n.base,i,s,r),h=n.bone(c+".lower",n.base,i,s-o,r),f=n.bone(c+".foot",n.base,i,a,r);function d(p,g,b,v,m,x,w=0){let _=g-Math.floor(g),A=kd((_-m)/(1-m)),E=ns(D0*A),M=_<m?.5-_/m:-.5+(.5-.5*Ec(D0*A)),L=v*M,F=a+x*E*E,u=s+p,y=u-F,C=Pa(.02,Cd(y,L)),S=e*E8(Pa((o*.126)**2,o*o-C*C*.25)),P=(u+F)*.5+S*L/C,N=r+L*.5+S*y/C;l.position.y=u,l.rotation.x=-C3(N-r,u-P),l.scale.y=Cd(N-r,u-P)/o,h.position.set(i,P,N),h.rotation.x=-C3(r+L-N,P-F),h.scale.y=Cd(r+L-N,P-F)/o,f.position.set(i,F,r+L),f.rotation.x=b*E*(.49*Ec(D0*A)+w)}return{s:t,f:e,upper:l,lower:h,foot:f,draw:d}}var R3=[[10307625,13199926,6629409,2694692,5320742,16113598,1522541,3643836],[2962241,5463920,1645866,1053729,3159884,11182475,7413558,12664382],[16772557,16775915,12560007,13870694,16767622,7953222,809570,4440493]];function k3(n=0){let t=C8("\u041A\u043E\u043D\u044C"),{bone:e,base:i,skin:s,egg:r,face:o,cord:a,bind:c,finish:l}=t,[h,f,d,p,g,b,v,m]=R3[n]||R3[0],x=16761949,w=11561515,_=4663082,A=7419939,E=1314585,M=16776414,L=e("saddle");s(h,[[0,.905,-.782,.045,.06],[0,.881,-.742,.172,.181],[0,.887,-.645,.284,.257],[0,.902,-.477,.338,.295],[0,.887,-.342,.334,.296],[0,.837,-.16,.313,.27],[0,.833,.046,.325,.28],[0,.839,.261,.328,.307],[0,.884,.433,.339,.321],[0,.872,.571,.281,.284],[0,.908,.696,.165,.197],[0,.936,.745,.065,.09]],!1,18);for(let T of[-1,1]){r(h,T*.178,.816,-.489,.186,.281,.222,12),r(h,T*.163,.835,.438,.164,.257,.206,12);let G=[[T*.09,1.128,-.58],[T*.288,1.055,-.59],[T*.345,.924,-.602],[T*.36,.712,-.547],[T*.365,.62,-.379],[T*.36,.702,-.202],[T*.348,.878,-.14],[T*.316,1.009,-.092],[T*.215,1.12,-.116]];for(let B=0;B<G.length-1;B++)o(v,G[B],G[B+1],[T*.38,.924,-.38]);a(x,G.map(B=>[...B,.014]),5),a(m,G.slice(1,7).map(([B,W,X])=>[B+T*.008,W+.046,X+.009,.016]),5);for(let[B,W,X,q]of[[.104,.124,w,.387],[.081,.105,x,.391],[.049,.081,m,.394]]){let O=T*q;o(X,[O,.841+W,-.384],[O,.841,-.384+B],[O,.841-W,-.384],[O,.841,-.384-B])}r(x,T*.4,.839,-.384,.012,.032,.024,6),a(_,[[T*.21,1.132,.107,.041],[T*.325,1,.142,.043],[T*.332,.759,.15,.044],[T*.24,.608,.153,.045],[0,.549,.156,.036]]),a(A,[[T*.302,1.047,.18,.029],[T*.344,.981,.385,.034],[T*.305,.915,.574,.041],[T*.189,.834,.699,.038],[0,.81,.746,.028]]);for(let B=0;B<4;B++)r(x,T*(.337-.011*B*B),.964-.034*B,.421+.079*B,.018,.018,.018,6);a(x,[[T*.259,1.116,.016,.011],[T*.335,.977,.016,.011],[T*.35,.774,.003,.012],[T*.396,.578,.179,.014],[T*.418,.534,.303,.015],[T*.414,.588,.396,.014],[T*.346,.839,.179,.012],[T*.25,1.121,.109,.012]])}r(x,0,.812,.755,.073,.086,.029),r(m,0,.822,.779,.045,.051,.021),r(_,0,1.099,-.003,.325,.065,.318,12),s(A,[[0,1.18,-.34,.192,.025],[0,1.149,-.274,.261,.073],[0,1.113,-.146,.286,.062],[0,1.11,.085,.24,.055],[0,1.145,.21,.23,.06],[0,1.166,.259,.175,.038]]),a(x,[[-.235,1.159,-.283,.013],[0,1.212,-.321,.015],[.235,1.159,-.283,.013]]),a(v,[[-.282,1.198,-.446,.062],[-.25,1.194,-.447,.079],[.25,1.194,-.447,.079],[.282,1.198,-.446,.062]],10);for(let T of[-1,1])a(w,[[T*.174,1.195,-.446,.084],[T*.205,1.195,-.446,.084]],9),r(m,T*.282,1.198,-.446,.011,.044,.044);let F=e("neck",L,0,1.03,.451);s(h,[[0,.951,.49,.263,.21],[0,1.078,.481,.243,.249],[0,1.237,.524,.211,.218],[0,1.381,.581,.17,.178],[0,1.535,.644,.144,.146],[0,1.634,.671,.117,.127]],!0,16),s(h,[[0,1.586,.556,.08,.134],[0,1.573,.653,.139,.174],[0,1.588,.748,.17,.184],[0,1.569,.843,.161,.163],[0,1.528,.919,.137,.139],[0,1.463,.99,.108,.122],[0,1.383,1.075,.111,.117],[0,1.362,1.138,.102,.094,d],[0,1.35,1.181,.066,.059,d]],!1,14),a(b,[[0,1.743,.797,.033,.01],[0,1.723,.852,.056,.012],[.009,1.649,.95,.029,.01],[0,1.498,1.083,.021,.01],[0,1.425,1.151,.035,.01]],7);let u=[];for(let T of[-1,1]){c(F),r(h,.119*T,1.538,.793,.065,.091,.088),r(E,.152*T,1.627,.849,.023,.032,.037),r(11822881,.17*T,1.626,.861,.01,.019,.018),r(E,.176*T,1.628,.857,.007,.016,.011,6),r(M,.18*T,1.641,.866,.008,.008,.008,6),a(d,[[T*.151,1.642,.79,.011],[T*.166,1.671,.842,.015],[T*.13,1.662,.897,.008]]),r(E,T*.076,1.378,1.156,.027,.02,.018,7),a(E,[[T*.109,1.319,1.071,.009],[T*.097,1.305,1.134,.006],[T*.061,1.308,1.17,.003]],5),a(_,[[T*.107,1.719,.694,.019],[T*.161,1.644,.743,.018],[T*.178,1.55,.839,.018],[T*.134,1.452,.972,.018],[T*.113,1.339,1.064,.015]]),a(A,[[T*.116,1.355,1.042,.016],[T*.112,1.439,1.063,.017],[T*.066,1.492,1.065,.017],[0,1.519,1.068,.016]]),a(_,[[T*.168,1.594,.778,.014],[T*.142,1.685,.841,.016],[T*.088,1.718,.853,.016],[0,1.715,.877,.02]]),r(x,T*.183,1.572,.819,.015,.033,.034);let G=[];for(let W=0;W<=10;W++)G.push([T*.12,1.348+Ec(W*U0/10)*.039,1.056+ns(W*U0/10)*.035,.008]);a(x,G,5),a(_,[[T*.123,1.332,1.021,.009],[T*.249,1.252,.881,.011],[T*.233,1.257,.706,.01],[T*.2,1.332,.583,.01],[T*.122,1.43,.54,.009]],6,[F,L]);let B=e("ear",F,T*.092,1.709,.706);u.push(B),s(h,[[T*.093,1.695,.701,.039,.037],[T*.106,1.762,.722,.047,.035],[T*.121,1.855,.744,.027,.02],[T*.135,1.895,.75,.004,.004]],!0,8),o(10311751,[T*.081,1.756,.755],[T*.149,1.757,.75],[T*.13,1.859,.769])}c(F),r(x,0,1.699,.891,.029,.043,.018),r(m,0,1.703,.906,.019,.029,.009);let y=e("mane",F,0,1.567,.59);for(let T=0;T<8;T++){let G=.25+T*.045,B=1.187+T*.073;a(T%3===0?g:p,[[0,B,G+.124,.069,.059],[-.018,B+.03,G+.019,.077,.063],[-.074,B-.003,G-.054,.052,.044],[-.137,B-.113,G-.085,.004,.003]],7),a(p,[[.031,B,G+.104,.071,.058],[.135,B-.03,G+.061,.059,.046],[.154,B-.124,G+.014,.008,.007]])}a(p,[[0,1.723,.612,.092,.1],[0,1.809,.748,.059,.057],[.037,1.786,.846,.039,.04],[.063,1.733,.904,.003,.004]]);let C=e("tail",L,0,1.032,-.688);for(let T=-2;T<=2;T++){let G=T*.038;a(Rd(T)===1?g:p,[[G*.46,1.032,-.69,.041],[G,.927,-.836,.051],[G*1.25,.693,-.911+.019*T,.068],[G*.94,.415,-.998,.043],[G*1.4,.228+Rd(T)*.068,-1.083+.033*T,.006]],7)}let S=[];for(let T of[-1,1])for(let G of[-1,1]){let B=G*.175,W=T>0?.94:.937,X=T>0?.45:-.466,q=T>0?.44:.464,O=R8(t,G,T,B,W,X,q,.082);S.push(O),c(O.upper),s(h,[[B,W-q-.036,X,.051,.052,d],[B,W-q+.039,X,.066,.079],[B,W-.295,X+.02*T,.082,.103],[B,W-.16,X,.116,.147],[B,W-.042,X,.144,.181],[B,W+.072,X,.114,.151]],!0,9),c(O.lower);let J=W-q*2;s(T===G||n===2?b:d,[[B,J-.018,X,.065,.072],[B,J+.048,X-.021,.054,.062],[B,J+.135,X-.022,.049,.048],[B,J+.184,X,.048,.045],[B,J+.219,X,.045,.045,d],[B,W-q-.066,X,.053,.056,d],[B,W-q,X,.076,.073,d],[B,W-q+.048,X,.053,.052,d]],!0,9),s(_,[[B,W-q-.092,X,.057,.063,x],[B,W-q-.075,X,.059,.067],[B,W-q-.039,X,.065,.07]],!0,9),c(O.foot),s(2695466,[[B,.001,X+.023,.078,.099,1316129],[B,.022,X+.023,.082,.105],[B,.073,X+.006,.069,.081],[B,.111,X,.057,.063,d]],!0,10)}let P=l(),N=0,k=0;function I(T,G,B=0){k+=(yh(11,Pa(0,B))-k)*(1-Math.exp(-G*17)),k<.006&&(k=0);let W=kd(k/2),X=kd((k-3)/3.2),q=1.14+.16*k,O=1/q;N=(N+G*q*W)%1;let J=U0*N,nt=.009*ns(T*2.35)+(1-X)*.026*W*Ec(J*2)+X*(.048*ns(J-.97)+.009);L.position.y=nt,F.rotation.x=.034*ns(1.7*T)+.06*W*ns(J+.35)+.052*X,F.rotation.y=.076*ns(.89*T)*(1-W*.58),u[0].rotation.x=-.14+.26*Pa(0,ns(T*4.12))**10,u[1].rotation.z=.043+.17*Pa(0,ns(T*3.13))**9,y.rotation.z=.045*ns(T*3.4)+.097*W*ns(J-.61),C.rotation.x=.07+.65*W+.1*W*ns(J-.28),C.rotation.z=.225*ns(T*2.1)+.094*ns(T*4.42);let ot=.59-.31*X,vt=yh(.94,k*O*ot);for(let gt of S){let Mt=(gt.f>0?.5:0)+(gt.s>0?.5-.33*X:0)+(gt.f<0?.21*(1-W):0);gt.draw(nt,N+Mt,W,vt,ot,W*(.134+.101*X))}return nt}return I(0,0,0),{root:P,update:I}}var{sin:Cs,cos:Ia,min:I3,max:Id,exp:k8,PI:Qr}=Math,Pd=Qr*2,N0=n=>Id(0,I3(1,n)),_i=n=>(n=N0(n),n*n*(3-2*n));function L3(n,t,e,i){let s=n.hit,r=i-s,o=_i(i/(s*.64)),a=_i((r+.178)/.195),c=_i((r-.033)/.255),l=_i((r+.241)/.482),h=Cs(Qr*l),f=_i((1-i)/.264),d=a*(1-.73*c),p=Cs(Qr*_i(i)),g=_i((r-.103)/.25),b=Cs(Qr*_i(r/.213)),v=Pd*l;n.drive=a,n.weight=_i(i/I3(.17,s*.68))*f;let m=(x,w,_,A=a,E=c)=>x.map((M,L)=>M+(w[L]-M)*A+(_[L]-w[L])*E);if(e==="knight")if(t===4){let x=_i(i/.147)*_i((1-i)/.225);n.turn=-.94+.28*a-.12*c,n.bend=.227+.37*x-.13*b,n.bank=-.13-.097*d,n.sink=.21+.121*h,n.shift=.35*x-.067*b,n.lead=1,n.step=.528,n.foot=.092,n.right=m([.09,1.31,.377,.28,.211,.15],[.026,1.431,.811,-.031,-.018,.012],[.253,1.117,.381,.13,.61,.112],a,_i((i-.731)/.229)),n.left=[-.577-.081*h,1.118+.127*a,-.057+.517*c,-.33+.731*c,-2.324+1.703*c,1.22]}else if(t===5){let x=_i(i/(s*.47)),w=Cs(Qr*N0((i-.086)/Id(.08,s-.086)));n.left=m([-.244,1.942,-.128,2.526,-.484,1.52],[-.171,.886,.823,-.48,.06,1.56],[-.469,1.083,.449,.443,-.63,1.05]),n.right=[.157,1.76-.68*a,.32+.33*a,1.05,.21,.76],n.grip28=x*(1-c),n.turn=.38-.68*a+.25*c,n.bend=-.336+.988*a-.317*c,n.sink=.044+.393*d,n.lift=.369*w*w,n.step=.425,n.foot=.14,n.shift=-.067+.366*d}else t===6?(n.kneel26=_i(i/.351)*_i((1-i)/.282),n.step=.31,n.turn=-.52+.176*c,n.left=[-.414,1.196+.481*(1-a)+.067*b,.359,-1.49*o,-.33,1.2],n.right=[.062,1.348+.289*h,.654,.199+.43*h,-.122,.086+.033*b],n.sink=.373,n.bend=.329,n.bank=.15,n.x=-.062):(n.right=m([.328,1.126,.238,.03,1.139,.43],[.099,1.425,.832,.42,-.237,.22],[-.326,1.102,.375,-.37,-1.65,1.23],a,_i((r-.014)/.32)),n.left=[-.546+.167*d,1.089+.415*d,.118+.25*c,.411+.34*h,-1.323+.88*c,1.24],n.lead=1,n.step=.511,n.foot=.13,n.shift=.239*h,n.sink=.089+.216*h,n.turn=.122-1.159*a+1.941*c,n.bank=-.22*h+.233*c,n.bend=.267+.311*h-.232*b,n.x=.166*h-.132*c);else if(e==="ranger"){let x=t===5,w=t===6,_=t===7,A=_i((i-.04)/(s*.712))*(1-_i((r+.008)/.041)),E=Cs(Qr*N0(i/(s*.49))),M=Cs(Qr*_i(r/.234));n.reach=.922*E*E,n.arrow26=i<s,n.notch=A,n.kick=M,n.pull=(w?.594:x?.427:.558)*A,n.left=[-.175+.073*A-.139*M-(_?.143*b:0),1.431+.086*A+.084*M-(w?.19*c:0),.641+.116*A-.189*M-(w?.22*c:0),(x?-.293:w?.099:_?.044:-.023)+.178*M,-.056+(_?.363*Ia(Qr*l):0),(_?1.39:x?-.911:w?.563:-.083)-.253*M],n.turn=.516+.491*A-.318*M-(w?.62*c:0),n.bank=x?.44*h:_?-.321:-.079,n.bend=x?-.411*h+.322*c:w?.188-.511*c:.077+.092*A-.081*M,n.sink=x?.21*(1-h):w?.24:_?.263:.137,n.x=_?.147*Cs(v):x?.132*h:0,n.step=x?.157:w?.481:.365,n.foot=x?.143:.071,x&&(n.tuck28=h,n.shift=-.118*h,n.pivot=-.587*h),w&&(n.free26=i>s+.119,n.right=[.471-.253*g,1.311-.194*g,.61-.527*g,-.233,.19,.31],n.shift=-.15*c)}else if(e==="arcane"){let x=Cs(Qr*N0((i-.018)/.962))**2;n.charge28=x,t===4?(n.left=m([-.438,1.431,.24,1.141,-.563,.1],[-.207,1.979,.211,1.461,-.148,.349],[-.377,1.334,.561,.134,.078,.371],_i(i/s),c),n.right=[.524-.21*h,1.267+.672*h-.093*c,.227+.41*c,1.238-.911*c,.162,1.489],n.bend=-.317*h+.312*c,n.turn=-.515+.767*l,n.lift=.28*x,n.step=.192):t===5?(n.left=[-.513+.245*l,1.727-.698*a+.391*c,.221+.349*a,1.473-2.396*a+1.677*c,-.227,.113],n.right=[.617-.651*l,1.263+.239*h,.322+.431*h,.281,-1.139*l,1.479],n.bend=-.167+.717*d,n.sink=.067+.311*d,n.turn=-.747+1.378*l,n.bank=.291-.39*l,n.shift=.232*d,n.step=.521):t===6?(n.left=[-.471+.269*h,1.43+.263*Ia(v),.256+.261*h,1.11+.372*Ia(v),-.467,.19],n.right=[.37+.288*Ia(v),1.364+.368*Cs(v),.42+.26*h,.3,1.052*Cs(v),1.52-v],n.lift=.391*x,n.turn=-.41+.84*h,n.bank=.21*Ia(v),n.bend=.13-.281*h,n.step=.047):(n.left=[-.122-.563*a,1.547-.188*a,.377-.188*a,1.32,-1.227*a,.28],n.right=[.097+.545*a,1.459+.16*h,.436-.258*a,.761,1.448*a,1.441],n.pivot=Pd*_i((i-.109)/.767),n.bend=-.144*h,n.lift=.317*x,n.sink=.064,n.step=.236,n.foot=.154)}else t===4?(n.left=[-.511+.416*a,1.102+.267*a,-.092+.891*a,.136,-1.79+1.88*a,.043],n.right=[.327+.184*a,1.36-.259*a,.592-.644*a,.217,.34+1.832*a,-.21],n.turn=-.731+1.611*a,n.bend=.521+.292*h,n.sink=.271+.168*h,n.shift=.311*a,n.lift=.231*Cs(Qr*N0(i/s))**2,n.step=.49,n.foot=.13,n.bank=.377*h):t===5?(n.pivot=2*Pd*_i((i-.018)/.966),n.bend=.408+.191*h,n.sink=.244-.121*h,n.left=[-.654,1.294+.311*Cs(v),.19+.167*h,.311*Ia(v),-1.219,1.52],n.right=[.652,1.211-.27*Cs(v),.19+.173*h,-.267*Ia(v),1.223,-1.51],n.turn=-.389+.752*l,n.bank=.296*Cs(v),n.step=.136,n.lift=.123*p):t===6?(n.left=m([-.542,1.317,.122,.726,-.919,.8],[.087,1.239,.683,.297,.814,1.394],[-.631,1.645,.03,1.109,-1.083,.612]),n.right=[.519-.46*h,1.112+.315*h,.147+.646*h,.388,-.924*h,.137],n.lead=1,n.turn=-.961*h+.478*c,n.bend=.471*h+.111,n.bank=-.283*h+.178*c,n.sink=.176+.112*h,n.shift=.226*h-.09*c,n.step=.451):(n.left=[-.452+.575*h,1.111+.539*h,.283+.257*h,.081+.814*h,-1.317+2.581*h,1.41],n.right=[.487-.643*h,1.172+.168*h,.34+.335*h,.167-.611*h,1.42-2.699*h,-1.34],n.turn=.457*Ia(v),n.bank=-.167*Cs(v),n.bend=.28-.219*h,n.lift=.235*p,n.sink=.236-.141*h,n.foot=.141);return n}var P3={knight:[[-.57,.108,-.046,.092,.057,.118,-.466,1.139,.397,.846,-.531,1.187,.126,1.329,.628,.134,.142,.08],[.302,.195,.109,.138,.093,-.061,-.496,1.629,.061,1.81,-.851,1.322,.494,1.111,.176,-.084,1.29,.19],[.622,.089,-.079,.054,-.016,-.307,-.161,1.272,.615,.141,.129,1.268,.499,1.106,.054,.269,1.031,.561]],ranger:[[.533,.079,.011,.036,.026,-.134,-.247,1.342,.532,.053,-.119,-.065,.259,1.214,.272,.017,-.29,.166],[.073,.144,-.118,.114,.068,.091,-.523,1.038,.298,-.192,-.612,1.33,.467,1.201,.087,.369,.247,.51],[.288,.233,.125,.179,.104,-.03,-.426,1.159,.418,.162,-.317,-.837,.36,1.507,-.061,1.386,.354,.063]],arcane:[[-.526,.116,.085,.098,.083,.013,-.428,1.201,.224,.71,-.491,.291,.153,1.356,.708,.65,.327,1.26],[.283,-.044,-.068,.022,.021,-.177,-.436,1.307,.297,1.567,-.092,.364,.427,1.371,.332,.123,.414,1.527],[-.11,-.155,.083,.014,.052,.084,-.412,1.64,.179,1.194,-.77,.462,.434,1.649,.215,1.071,.836,1.475]],shade:[[.427,.511,-.092,.14,.037,-.333,-.39,1.094,.364,.103,-.136,1.364,.445,.981,-.061,-.265,2.231,-1.26],[-.186,.28,.13,.103,.119,.037,-.216,1.323,.413,.531,.833,.41,.299,1.163,.473,.155,-.747,-.32],[-.401,.326,-.172,.152,.087,.17,-.564,1.431,.144,.873,-1.42,.22,.566,1.413,.156,.892,1.346,-.28]]},D3={knight:[7585023,16732970,16764762],ranger:[16764271,7339923,6809343],arcane:[16733728,6088959,12161535],shade:[12553465,9891129,16726363]};function U3(n){let t=new Float32Array(18),e=-1,i=0;return function(s,r,o){let a=s.stance28;if(!Number.isInteger(a)||!P3[n]?.[a])return e=-1,null;let c=P3[n][a];if(o||e<0)t.set(c),i=0;else{e!==a&&(i=.326);let l=1-k8(-r*17);for(let h=0;h<t.length;h++)t[h]+=(c[h]-t[h])*l}return e=a,i=Id(0,i-r),t.catch28=Cs(Qr*i/.326),t}}var{max:_h,min:P8,ceil:bh,round:z0}=Math;function Wl(n,t=-1){if(!Number.isFinite(n.distance28)||n.faceFrame||n.expression||n.detail28===2&&!n.lean28&&n.distance28<3.6)return 0;let e=n.distance28*(n.lean28?1.38:n.touch28?1.19:1),i=(s,r)=>e>r*(t<0?1:t<s?1.073:.927);return i(3,15)?3:i(2,8.2)?2:i(1,2.85)?1:0}function Gl(n,t,e,i,s,r){let o=e+1,a=t;for(let c=1;c<=r;c++){let l=t+o*z0(i*c/r),h=0;for(let f=1;f<=s;f++){let d=z0(e*f/s);n.push(a+h,a+d,l+d,a+h,l+d,l+h),h=d}a=l}}function I8(n,t){let e=[],i=[22,16,10,6][t],s=[16,12,8,4][t];return n==="cape"?Gl(e,0,22,20,i,s):(Gl(e,0,22,16,i,s),e.reverse(),Gl(e,23*17,22,16,i,s)),e}function L8(n,t,e){let i=[],s=n.userData.patches;for(let r=0;r<s.length;r++){let{n:o,u:a,v:c}=s[r];if(e){if(t>1&&a<=3||t>2&&c===1&&a<16)continue;let l=[1,2,4,7][t];Gl(i,o,a,c,P8(a,_h(3,bh(a/l))),_h(1,bh(c/l)))}else if(!r&&a===172&&c===112)Gl(i,o,a,c,[172,48,30,18][t],[112,34,19,12][t]);else{if(t>=1&&a<=5&&c<10||t>=2&&a<=6&&c<12||t===3&&a<8&&c<23||t>=1&&a<=8&&c>=9&&r%(t===1?2:t===2?3:4))continue;let l=[1,3.8,5.5,8][t];Gl(i,o,a,c,_h(3,bh(a/l)),_h(1,bh(c/l)))}}return i}function D8(n,t,e){let i=n.userData.seams74;i&&(t=t.subarray(0,e<.02?i.outline:i.body));let{position:s,skinIndex:r}=n.attributes,o=new Map,a=new Uint32Array(s.count),c=[];for(let l=0;l<s.count;l++){let h=((r.getX(l)*1024+z0(s.getX(l)/e))*1024+z0(s.getY(l)/e))*1024+z0(s.getZ(l)/e),f=o.get(h);f===void 0&&(o.set(h,l),f=l),a[l]=f}for(let l=0;l<t.length;l+=3){let h=a[t[l]],f=a[t[l+1]],d=a[t[l+2]];h!==f&&h!==d&&f!==d&&c.push(h,f,d)}return c}var N3=new WeakMap;function La(n,t,e=null){let i=0,s=null,r=e&&N3.get(e);return r||(r=[],e&&N3.set(e,r)),o=>{if(o===i)return!1;i=o;let a=n.index;s||(s=r[0]??(r[0]=a.array.slice()));let c=r[o];if(!c){let l=t==="skin"?D8(n,s,[0,.014,.0345,.069][o]):t==="cape"||t==="coat"?I8(t,o):L8(n,o,t==="live");c=r[o]=new s.constructor(l)}return a.array.set(c),a.clearUpdateRanges?.(),a.addUpdateRange?.(0,c.length),a.needsUpdate=!0,n.setDrawRange(0,c.length),!0}}var{sin:Da,cos:wh,min:z3,max:Mh,PI:Ua}=Math,Cc=n=>Mh(0,z3(1,n)),pr=n=>(n=Cc(n),n*n*(3-2*n)),Xl=(n,t,e)=>n+(t-n)*e;function ra(n,t,e,i){let s=i<0?n:t,r=i<0?t:e,o=pr(i<0?i+1:i);return[Xl(s[0],r[0],o),Xl(s[1],r[1],o),Xl(s[2],r[2],o),Xl(s[3],r[3],o),Xl(s[4],r[4],o),Xl(s[5],r[5],o)]}function F3(n){let{id:t,role:e}=n,i=Cc(n.age/Mh(.01,n.duration)),s=Mh(t>=4?.12:.25,z3(.76,n.contact||.48)),r=pr(i/.192)*pr((1-i)/.211),o=(i-s)/.255,a=pr((i-s+.16)/.235),c=pr((i-s+.223)/.421),l=pr((i-s-.026)/.331),h=Da(Ua*c),f={left:null,right:[.36,1.31,.45,.17,.13,.238],weight:r,hit:s,drive:a,lead:-1,step:.31,foot:.062,x:0,turn:0,bend:.06,bank:0,pivot:0,lift:0,shift:.034,sink:.087,pull:0,kick:0,notch:0,reach:0};if(t>=4&&t<=7)return L3(f,t,e,i);if(e==="knight")t===1?(f.right=ra([.32,1.11,.22,-.056,.516,.35],[.019,1.47,.755,.05,-.068,.022],[.044,1.323,.644,-.032,-.21,.05],o),f.left=[-.432-.104*a,1.332-.25*a,.191+.19*a,1.13-.96*a,-.49-.387*a,.899],f.turn=-.864+.128*l,f.sink=.21+.08*h,f.bend=.046+.292*a,f.bank=-.103,f.shift=.25*a-.084*l,f.lead=1,f.step=.488,f.foot=.13):t===2?(f.right=ra([.105,1.079,.32,-.03,.86,.37],[.135,1.612,.61,.389,.038,-.32],[.56,1.32,.24,.062,1.15,.343],o),f.left=ra([-.15,1.546,.46,.509,1.37,.11],[-.356,1.214,.324,.53,.028,1.36],[-.186,1.519,.796,-.05,-.25,1.142],o),f.turn=-.63+1.23*l,f.bend=.219-.32*a+.291*l,f.bank=.31-.52*c,f.sink=.15-.107*h,f.x=-.14*h,f.step=.228,f.lead=1):(f.left=ra([-.332,1.893,-.107,2.52,-.65,1.42],[-.175,1.24,.863,-.122,.13,1.56],[.32,.967,.393,-.48,1.24,.961],o),f.right=ra([.152,1.608,.561,.383,.252,.323],[.615,1.1,.2,-.18,.92,.227],[.428,.97,.095,-.288,1.312,.26],o),f.turn=-.85+1.856*c,f.bend=-.311+.921*a,f.bank=.25-.495*a,f.lift=.235*Da(Ua*Cc((i-.101)/(s-.101)))**2,f.shift=.352*a-.123,f.sink=.096+.203*a,f.step=.463);else if(e==="ranger"){let d=t!==3?s:i<.341?.27:i<.575?.48:.72,p=pr((i-d+(t===3?.164:.48))/(t===3?.121:.316))*(1-pr((i-d+.012)/.059)),g=Da(Ua*Cc((i-d)/(t===3?.118:.225)));if(f.arrow26=i<d&&p>.025,t===2)f.free26=!0,f.lead=1,f.step=.337,f.bank=-.18,f.turn=-.581+.21*a,f.bend=.257+.563*h,f.sink=.291+.216*h,f.shift=.172*h,f.left=[-.572,1.34+.16*h,-.066,.082,-.89,1.51],f.right=ra([.388,1.079,.047,-.51,1.45,.17],[.051,.66,.733,-1.24,.11,.828],[.452,1.245,.34,.43,.98,1.03],o);else{let b=t===3;f.kneel26=b?pr(i/.28)*pr((1-i)/.288):0,f.left=[-.12-.138*g,1.486+.059*g+.027*p,.637+.101*p-.202*g,(b?.173:.016)+.139*g,-.031-.14*g,(b?.946:-.119)-.285*g],f.turn=.45+.59*p-.264*g,f.bend=.161-.192*g,f.bank=b?-.25:.059,f.sink=b?.431:.135,f.pull=(b?.471:.576)*p,f.notch=p,f.kick=g,f.step=.482,f.lead=-1,f.foot=.055}}else if(e==="arcane"){let d=2*Ua*c,p=Da(Ua*Cc((i-.083)/.643));t===1?(f.turn=-.47+.71*c,f.bank=-.18+.26*c,f.lift=.286*p*p,f.sink=.065,f.bend=.187-.235*h,f.step=.152,f.left=[-.496+.344*h,1.1+.489*h,.181+.428*h,1.341-.774*a,-.247,.228],f.right=[.537-.418*h,1.157+.488*h,.206+.475*h,.71,.29,1.49]):t===2?(f.pivot=2*Ua*pr((i-.054)/.784),f.bend=.193-.397*p,f.lift=.34*p**2,f.turn=.512-.818*c,f.bank=.19*wh(d),f.x=.052*Da(d),f.left=[-.47,1.097+.817*p,.244+.196*wh(d),.283+1.17*p,-1.324,.114],f.right=[.52+.148*wh(d),1.324+.443*Da(d),.236,.328,1.29,-1.431]):(f.left=ra([-.448,1.816,.066,1.523,-.38,.26],[-.19,.859,.551,1.403,.033,.24],[-.38,1.162,.423,1.61,.111,.34],o),f.right=ra([.344,1.647,.198,.56,.67,.91],[.28,.855,.473,-1.45,.014,.654],[.293,1.683,.55,1.42,.177,1.06],o),f.sink=.079+.358*h,f.bend=-.126+.717*h,f.turn=.32-.532*l,f.shift=.176*a,f.step=.43)}else if(t===1){let d=Ua*(i<.27?.5*Cc(i/.27):i<.48?.5+(i-.27)/.21:i<.72?1.5+(i-.48)/.24:2.5+.5*Cc((i-.72)/.223)),p=wh(d),g=Da(d);f.bank=.36*p,f.turn=-.963*p,f.bend=.461+.209*g*g,f.sink=.189+.082*p*p,f.x=.237*g,f.shift=.173,f.step=.492,f.foot=.135,f.left=[-.26-.401*p,1.28+.245*p,.339+.342*g,-.44*p,-1.381*p,.17],f.right=[.25-.376*p,1.21-.304*p,.369-.322*g,.28*p,-1.441*p,-.27]}else t===2?(f.left=[-.207-.44*a,1.263+.418*a,.38-.27*a,.128,-1.32,.31],f.right=ra([.34,1.753,.194,1.137,1.32,-1.18],[-.132,.694,.537,-.78,.171,-.92],[.65,1.142,.068,-.68,1.41,.039],o),f.sink=.148+.24*h,f.turn=.58-1.11*a,f.bank=.381*h,f.bend=.72*h,f.shift=.113-.315*l,f.lift=.253*Da(Ua*l)**2,f.step=-.365):(f.turn=.144-.592*a,f.bend=.133+.291*h,f.bank=-.143,f.sink=.173,f.left=[-.55+.33*h,1.247+.25*h,.388-.168*h,.173,1.33*h-.513*(1-h),.228],f.right=[.56-.34*h,1.298+.232*h,.327,.122,-1.39*h+.665*(1-h),-.209]);return f}function O3(n,t,e,i){if(!n||!t)return n;let s=e-n.hit,r=pr((s+.278)/.222)*pr((.318-s)/.241),o=(t.type==="beast"?-.324:t.type==="lord"?.277:t.type==="mage"?.097:0)+(t.zone===1?.193:t.zone===4?-.252:0),a=t.type==="mage"?.276:t.type==="lord"?-.169:t.type==="beast"?.142:-.118;return n.turn+=a*r,n.bank+=a*.448*r,n.bend-=o*.25*r,n.sink+=Mh(0,-o)*.226*r,n.x+=(t.type==="mage"?.126:-.053)*r,n.shift+=(t.type==="lord"?.153:.055)*r,n.left[1]+=o*r*.621,n.left[3]+=o*r*(i==="ranger"?.29:.48),i==="shade"&&(n.right[1]+=o*r*.551,n.right[3]+=o*r*.43,n.right[4]-=.377*r),i==="arcane"&&(n.right[1]+=.294*r,n.right[2]+=.119*r),i==="knight"&&(n.step+=.052*r,n.right[0]+=.116*r),n}var U8,B3=new Gs({color:16763766,metalness:.51,roughness:.31,emissive:10372373,emissiveIntensity:.42}),V3=new Dr({color:8977151}),N8=new Gs({color:5569279,flatShading:!0,metalness:.39,roughness:.14,emissive:31445,emissiveIntensity:.71});function z8(){let n=new ms;n.name="ember-of-the-watch";let t=new Cn(new Tl(.088),N8);t.scale.set(.92,1.58,.92),n.add(t);let e=new Cn(new M0(.117,.012,6,6),B3);e.rotation.z=Math.PI/6,e.scale.set(1,1.34,1),n.add(e);let i=new Cn(new M0(.123,.005,5,32),V3);i.rotation.x=1.36,n.add(i);let s=new Cn(new Tl(.033),V3);s.scale.y=1.75,s.position.y=.2,n.add(s);let r=new Cn(new Tl(.033),B3);return r.position.y=-.188,r.scale.y=1.74,n.add(r),n}function H3(){let n=(U8??(U8=z8())).clone(),[t,e,i,s]=n.children;return{gem:n,animate(r,o){n.position.set(-.66+.055*Math.cos(r*1.6),1.68+.086*Math.sin(r*2.7)+(o?.28:0),-.27+.09*Math.sin(r*1.5)),n.rotation.y=.31*Math.sin(r*2),n.rotation.z=.14*Math.sin(r*1.65),t.rotation.y=r*1.72,e.rotation.y=.61*Math.sin(r*1.8),i.rotation.y=.45*Math.cos(r*1.6),s.position.y=.205+.024*Math.sin(r*3.1)}}}var{abs:_9,sin:G3,cos:F8,min:W3,max:Dd,sqrt:b9,exp:O8,PI:w9}=Math,B8=(n,t,e)=>W3(e,Dd(t,n));var Ld=n=>n<=0||n>=4.5?0:1.68*G3(1.11*n)*O8(-.59*n)*W3(1,(4.5-n)*1.8);function X3(n,t=n.dir||0){let e=n.reaction21;if(!e||e.age>=e.life)return null;let i=e.age/e.rise,s=e.travel-t,r=G3(s),o=F8(s),a=e.power*Ld(i),c=e.torsion*a,l=e.power*Ld((i-.22)*.9),h=a*e.tilt,f=e.neck*(1.55*l-.65*a),d=Dd(0,Ld((i-.32)*1.13))*e.power;return{x:r,z:o,drive:a,torque:c,bend:h,tip:f,lag:l,plant:d,side:e.side,braced:e.braced,fade:B8((5.31-i)/1.77,0,1),compression:Dd(0,l)*e.compression,pitch:.328*h*o,roll:-.317*h*r,yaw:.459*c}}var Y3=new WeakMap;function To(n,t,e){let i=(n-t)/e,s=Math.max(0,1-i*i);return s*s}function Z3(n,t,e,i){let s=t.geometry,r=Y3.get(s);if(r){n.setAttribute("position",new ni(r.position.array,3)),n.setAttribute("normal",new ni(r.normal.array,3)),n.boundingBox=null,n.boundingSphere=null;return}let o=n.attributes.position,a=t.skeleton.bones,c=new yt,l=e==="lord"||e==="raider"||i==="knight"&&e==="hero",h=i==="ranger",f=i==="shade",d=e==="mage"||i==="arcane",p=l?1.13:h?.97:f?.86:.72;for(let[g,b]of Object.entries(t.userData.zones)){let v=g.replace(/[LR]$/,"");if(!["torso","upper","fore","thigh","shin"].includes(v))continue;let m=t.skeleton.boneInverses[a.findIndex(w=>w.name==="VD_"+g)];if(!m)continue;let x=m.clone().invert();for(let w=b.start,_=w+b.count;w<_;w++){c.fromBufferAttribute(o,w).applyMatrix4(m);let A=c.y;if(v==="torso"){let E=Math.max(Math.abs(c.x)-.29,Math.abs(c.z)-.31,0),M=To(E,0,.139),L=To(A,.395,.185)*M,F=To(A,.171,.124)*M;c.x*=1+.064*p*L-(d||f?.061:.034)*F,c.z*=1+(c.z>0?.047:.031)*L-.032*F,c.z+=.006*p*M*To(A,.426,.089)}else if(v==="upper"){let E=To(-A,.068,.094),M=To(-A,.176,.124);c.x*=1+p*(.121*E+.094*M),c.z*=1+p*(.095*E+.162*M),c.z+=.004*p*M}else if(v==="fore"){let E=To(-A,.092,.129),M=To(-A,.249,.072);c.x*=1+(h?.119:.086*p)*E-.037*M,c.z*=1+.098*p*E-.031*M}else if(v==="thigh"){let E=To(-A,.195,.184);c.x*=1+.054*p*E,c.z*=1+.079*p*E,c.z+=.006*E}else{let E=To(-A,.17,.148);c.x*=1+(f?.093:.071)*E,c.z*=1+.112*E,c.z-=.006*E}c.applyMatrix4(x),o.setXYZ(w,c.x,c.y,c.z)}}n.computeVertexNormals(),n.boundingBox=null,n.boundingSphere=null,Y3.set(s,{position:o,normal:n.attributes.normal})}var V8=new Map;function Yl(n){return V8.get(n)||null}function F0(n){let t=Ca(n),e=t&&Ud(t.id);return e&&Yl(e)?e:Ud(n)}var Ud=(n,t="hero")=>t+(t==="hero"||t==="lord"?n[0].toUpperCase()+n.slice(1):"Guard"),Nd=173*113;function H8(n){let t={},e=["hip","torso","shoulder-1","shoulder1","upper","fore","hand","thigh","shin","foot"];for(let i of n.children)if(e.includes(i.name)){let s=i.name.replace("-1","L").replace("1","R");["upper","fore","hand","thigh","shin","foot"].includes(s)?t[s+(t[s+"L"]?"R":"L")]=i:t[s]=i}return t}var G8=new Dr({visible:!1}),si=(n,t,e)=>Math.max(t,Math.min(n,e));function j3(n,t,e,i="hero"){let s=i==="hero"?F0(t):Ud(t,i),r=Yl(s);if(!r)return null;let o=r.scene.getObjectByName("Armour");if(!o?.isSkinnedMesh)return null;let a=H8(n),c=o.skeleton.bones,l=c.map(E=>{let M=new gc;return M.name=E.name,M.position.copy(E.position),M.scale.copy(E.scale),M.quaternion.copy(E.quaternion),M});l.forEach((E,M)=>(l[c.indexOf(c[M].parent)]||n).add(E));let h=new Ml(l,o.skeleton.boneInverses);function f(E){let M=E.geometry.clone(),L=new ni(new Float32Array(M.attributes.position.count*3),3),F=new ni(new Float32Array(M.attributes.position.count*3),3),u=E.geometry.getAttribute("color"),y=E.userData.embroidery74;if(Number.isInteger(y))for(let C=y;C<L.count;C++){let S=u.getX(C),P=u.getY(C),N=u.getZ(C);L.setXYZ(C,S,P,N);let k=Math.round(u.getW(C)*255);k===250?F.setXYZ(C,.61,.32,0):k===245?F.setXYZ(C,.096,.317,.215):F.setXYZ(C,.013,.822,0)}return M.setAttribute("color",L),M.setAttribute("finish",F),M.userData.seams74=E.userData.seams74,Z3(M,E,i,t),M}let d=f(o),p=W8(e),g=new wl(d,e);g.frustumCulled=!1,g.name="ValdorSkin20",g.receiveShadow=g.castShadow=!0,g.bind(h,new Mn),n.add(g);let b=[],v=[];for(let E=0;E<l.length;E++){let M=l[E],L=M.name.slice(3),F=a[L];if(L==="head"){b.push({n:M,joint:n.getObjectByName("head"),socket:!0});continue}if(!F){L.startsWith("Digit")&&v.push({b:M,num:+L.at(-1),s:L.at(-2)==="L"?-1:1});continue}if(!o.userData.zones[L]){b.push({n:M,joint:F,socket:!0});continue}let{start:u,count:y}=o.userData.zones[L];if(F.geometry.attributes.position.count!==y)throw new Error("Outdated model "+t+" / "+L);b.push({n:M,joint:F,start:u,count:y,base:F.geometry,last:null})}let m=La(d,"skin",o.geometry),x=-1;g.userData.model=s;function w(E){let M=Yl(E)?.scene.getObjectByName("Armour");if(!M||M===o||M.skeleton.bones.length!==l.length)return;for(let F=0;F<l.length;F++)if(M.skeleton.bones[F].name!==l[F].name)return;for(let F of b)if(!F.socket){let u=M.userData.zones[F.n.name.slice(3)];if(!u||u.count!==F.count||u.start!==F.start)return}let L=d;o=M,d=f(M),g.geometry=d,h.boneInverses=M.skeleton.boneInverses;for(let F of b)F.last=null;for(let F=0;F<l.length;F++)l[F].name.startsWith("VD_Digit")&&l[F].position.copy(M.skeleton.bones[F].position);m=La(d,"skin",M.geometry),x=-1,_=0,g.userData.model=s=E,g.boundingSphere=null,g.boundingBox=null,L.dispose()}let _=0;function A(E,M,L,F,u,y=0,C=0,S=0,P=0){if(i==="hero"){let Ht=F0(t);Ht!==s&&(w(Ht),L=!0)}let N=Wl(E,L?-1:x);N!==x&&(x=N,g.userData.detail28=x,m(x));let k=!1;for(let Ht of b){let{n:ne,joint:bt,start:z,base:Z,count:D}=Ht;if(ne.position.copy(bt.position),ne.quaternion.copy(bt.quaternion),ne.scale.copy(bt.scale),Ht.socket)continue;let U=bt.geometry;if(U!==Ht.last){Ht.last=U,k=!0,i!=="hero"||U===Z||U.index.count===Z.index.count?bt.material=G8:(bt.material=e,U.setDrawRange(Z.index.count,U.index.count-Z.index.count));for(let st of["finish","color"]){let ct=U.attributes[st];d.attributes[st].array.set(ct.array.subarray(0,D*3),3*z)}}}k&&(d.attributes.color.needsUpdate=d.attributes.finish.needsUpdate=!0);let I=E.tech26,T=I?si(I.age/(I.duration||1),0,1):0,G=I?.contact??.48,B=I?Math.sin(Math.PI*si((T-G)/.208,0,1)):0,X=u*.74+(E.art==="throw"||E.art==="trap"||E.act==="cast"?.53:0)*F-.095*F+.034*Math.sin(2.6*(E.time||0));_=L?X:_+(X-_)*Math.min(1,M*19);let q=E.hit42,O=sa(q,.189)*(q?.weight||0)*(1-u);for(let{b:Ht,num:ne,s:bt}of v){let z=t==="arcane"&&bt>0?.48:t==="ranger"&&bt>0?.34:0,Z=_+z*(1-F);if(y){let pt=bt>0&&(t==="ranger"||t==="arcane")?.19-.026*ne:.049-.009*ne;Z+=y*(pt+.022*Math.sin((E.time||0)*2.09+.4*ne))}if(I&&bt>0&&(t==="ranger"&&(Z=Z*(1-F)+F*(B*(ne<3?.918:.43)-.16)),t==="arcane"&&(Z+=F*(.106+.21*Math.sin(T*7+ne*.84))),t==="knight"&&I.id===7&&(Z+=F*(T<G?.524:-.47)),t==="shade"&&I.id===6&&(Z+=F*(T<G?.391:-.415))),E.raid32||E.combat34){let ct=E.u||0,pt=E.contact??.49,_t=Math.sin(Math.PI*si((ct-pt+.008*ne)/.23,0,1)),Bt=t==="arcane"&&bt>0?.66+.211*Math.sin(6*ct+ne*.857):t==="ranger"&&bt>0?(ne<3?.944:.451)*_t-.148:t==="shade"?.743*_t-.173:-.211;Z+=(Bt-Z)*si(Math.min(ct,1-ct)*5,0,1)}if(E.combat34){let ct=E.u||0,pt=Math.sin(Math.PI*si((ct-.12)/.723,0,1));t==="knight"&&E.combat34.i===1&&bt>0&&(Z+=pt*(.53-.87*si((ct-.18)/.21,0,1))),t==="arcane"&&bt>0&&(Z+=pt*.271*Math.sin(13*ct+ne*.81)),t==="shade"&&E.combat34.i===1&&(Z-=.374*pt)}if(C||S||P){let ct=bt>0&&(t==="ranger"||t==="arcane");Z+=ct?(.241*C+.171*P-.12*S)*(1.13-.081*ne):(-.12*S+.057*P-.069*C)*(.76+.085*ne)}if(O){let ct=bt>0&&(t==="ranger"||t==="arcane");Z+=O*(q.side===bt?1:.53)*(ct?.109+.017*ne:-.097)}let D=0;if(E.showcase52&&Number.isFinite(E.draw52)&&!u&&!E.mounted&&(bt<0||t==="shade")&&E.draw52<1){let ct=si(E.draw52,0,1),pt=si((ct-.124-.017*ne)/.106,0,1),_t=pt*pt*(3-2*pt),Bt=si((ct-.59)/.321,0,1),Nt=1-Bt*Bt*(3-2*Bt),Xt=si(ct/.144,0,1),Yt=.404-.032*ne+.293*Xt*Xt*(3-2*Xt);Z+=((1-_t)*Yt-_t*.086-Z)*Nt,D=(1-_t)*bt*(ne-2)*.068}else if(!u&&t==="ranger"&&bt>0&&E.charging){let ct=si(Number.isFinite(E.charge)?E.charge:.5,0,1);Z+=(ne<=2?-.46:.13)*(.49+.51*ct)}let U=E.act==="ultimate73"?Math.sin(Math.PI*si(E.u||0,0,1)):0,st=U*(t==="arcane"&&bt>0?.29:t==="ranger"&&bt>0&&ne<=1?.37:-.111);Ht.rotation.x=(ne-1.5)*(.016+.067*U+.053*y),Ht.rotation.z=Z*(.77+.09*ne)+st*(.75+.124*ne),Ht.rotation.y=D+(t==="arcane"&&bt>0?(ne-2)*.054*F:0)}let J=E.wound26,nt=e.userData.wound30.value,ot=J?.side===-1?-1:1,vt=J?.zone===1,gt=J?.zone===4,Mt=J?.zone===3;nt.set(ot*(Mt?.336:gt?.162:.112),vt?1.54:gt?.59:Mt?1.26:1.291,si((J?.t||0)*1.5,0,1),x===0?1:x===1&&!E.lean28?.44:0);let Zt=e.userData.notch42.value;if(q&&x<2){let Ht=q.side;Zt.set(Ht*(Mt?.336:gt?.162:.188),vt?1.54:gt?.59:Mt?1.26:1.291,sa(q)*q.weight,(.52+1.8*q.pitch)*Ht)}else Zt.z&&(Zt.z=0);let ee=E.wear20||{},rt=E.armor38,ke=E.kick38;e.userData.damage38.value.set(rt?si(1-rt.shoulder/(rt.cap||100),0,1):0,rt?si(1-rt.helm/(rt.cap||100),0,1):0,ke?si(ke.left/.34,0,1):0),p.set(ee.dents||0,ee.soot||0,Math.max(ee.mud||0,(E.rain||0)*(.43+.312*si((E.speed||0)/5,0,1))),ee.frost||0)}return{mesh:g,tick:A}}function W8(n){let t=n.onBeforeCompile,e=new xn(0,0,0,0),i=n.userData.damage38={value:new yt},s=n.userData.notch42={value:new xn},r=n.userData.wound30={value:new xn};return n.onBeforeCompile=o=>{t(o),o.uniforms.scars20={value:e},o.uniforms.wound30=r,o.uniforms.notch42=s,o.uniforms.damage38=i,o.vertexShader=`varying float bound30;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   #ifdef USE_SKINNING
    bound30=1.;
   #else
    bound30=0.;
   #endif
  `),o.fragmentShader=`varying float bound30;uniform vec4 scars20,wound30,notch42;uniform vec3 damage38;
`+o.fragmentShader.replace("#include <metalnessmap_fragment>"," #include <metalnessmap_fragment>").replace("float metalnessFactor=vFinish.x",`
    float mudMask=scars20.z*(1.-smoothstep(.27,1.26,vBrush.y+grain*.56));
    float sootMask=scars20.y*smoothstep(-.5,.4,grain+weather.g-.15);
    float frostMask=scars20.w*smoothstep(-.31,.84,grain+vSlope.y);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.132,.073,.042),.67*mudMask);
    diffuseColor.rgb*=1.-.63*sootMask;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.67,.84,1.),.85*frostMask);
    float scratch=step(.73,weather.r)*scars20.x*iron;
    diffuseColor.rgb+=vec3(.27,.29,.31)*scratch;
    // Shallow burnished dents with a rolled lip. Stable in bind space.
    vec2 scarUV26=fract(vBrush.xy*vec2(4.7,3.8)+vBrush.z*vec2(.31,1.1)+weather.gb*.088)-.5;
    float pit26=length(scarUV26);
    float wear26=iron*clamp(scars20.x,0.,1.)*smoothstep(.31,.77,weather.b);
    float gouge26=1.-smoothstep(.028,.166,pit26);
    float bevel26=1.-smoothstep(.0,.053,abs(pit26-.157));
    diffuseColor.rgb*=1.+wear26*(bevel26*.362-gouge26*.69);
    grain+=wear26*(.29*bevel26-.63*gouge26);
    roughnessFactor=clamp(roughnessFactor+.3*mudMask+.22*sootMask-.19*scratch,.11,.99);
    if(bound30>.5){
    vec2 joint30=vBrush.xy*.6134969;
    // Paired chased borders follow the chest and the forearm. Bind-pose
    // coordinates keep the enamel attached even when rolling or aiming.
    float gold49=show28*worn*(1.-dust);
    if(gold49>.006){
     vec2 chest49=vec2(abs(joint30.x),joint30.y);
     float panel49=smoothstep(.052,.15,vBrush.z);
     float torso49=panel49*(1.-smoothstep(.24,.305,chest49.x))*smoothstep(.873,1.023,chest49.y)*(1.-smoothstep(1.379,1.438,chest49.y));
     float drape49=chest49.y-.78*chest49.x+.205*chest49.x*chest49.x;
     float roll49=abs(abs(drape49-1.11)-.093);
     float seam49=abs(roll49-.014);
     float lip49=(1.-smoothstep(.0012,.0061,roll49))*torso49;
     float seamLight49=(1.-smoothstep(.0012,.0047,seam49))*torso49;
     float wire49=gold49*(lip49+.49*seamLight49);
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.889,.52,.159),wire49*.688);
     grain+=wire49*.304;
     roughnessFactor=mix(roughnessFactor,.209,wire49);
     // A paired row of recessed fasteners follows the seam. Use the same
     // filtered bind coordinates as the seam so discs neither float above
     // curved metal nor cross over into the shoulder or weapon sockets.
     float fine51=gold49*wound30.w;
     if(fine51>.002){
      vec2 rivet51=vec2((fract((chest49.x-.014)*17.)-.5)*.05882,roll49-.034);
      rivet51.x+=.38*rivet51.y;
      float radius51=dot(rivet51,rivet51);
      float row51=fine51*torso49*smoothstep(.031,.076,chest49.x);
      float seat51=row51*(1.-smoothstep(.000068,.000124,radius51));
      float stud51=row51*(1.-smoothstep(.000022,.000058,radius51));
      float light51=clamp(.511+64.*(rivet51.y-rivet51.x),0.,1.);
      diffuseColor.rgb*=1.-seat51*.702;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.923,.633,.248)*(.427+.87*light51),stud51);
      grain+=.51*stud51-.201*seat51;
      roughnessFactor=mix(roughnessFactor,.221,stud51);
      // Cross-stitch on the leather belt. Cloth and metallic buckles
      // retain their own finish and do not inherit the thread colour.
      float belt51=(1.-smoothstep(.222,.278,chest49.x))*hide*fine51;
      float margin51=abs(abs(chest49.y-.988)-.029);
      float track51=belt51*(1.-smoothstep(.0012,.004,margin51));
      float tack51=track51*smoothstep(.095,.222,abs(fract(uv28.x*32.+.39*uv28.y)-.5));
      diffuseColor.rgb*=1.-track51*.51;
      diffuseColor.rgb+=vec3(.227,.127,.052)*tack51;
      grain+=.32*tack51-.084*track51;
      // Small knotwork between the rivet rows. Bind-space coordinates
      // follow the breastplate, including its flexion when the hero leans.
      vec2 knot53=vec2(abs(fract(chest49.x*8.5)-.5),abs(drape49-1.11)*8.5);
      float seam53=abs(knot53.x+.67*knot53.y-.354);
      float scroll53=fine51*torso49*(1.-smoothstep(.314,.458,knot53.y));
      float relief53=scroll53*(1.-smoothstep(.01,.048,seam53));
      float shade53=scroll53*(1.-smoothstep(.024,.081,seam53));
      grain+=.32*relief53-.147*shade53;
      diffuseColor.rgb*=1.-.471*shade53;
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.87,.487,.111),.831*relief53);
      roughnessFactor=mix(roughnessFactor,.24,relief53);
      // Double-welt seams on leather arm guards and gloves. The colour
      // mask leaves bare hands, cuffs and steel knuckles untouched.
      float leather53=hide*fine51*smoothstep(.218,.31,chest49.x);
      float hem53=abs(abs(fract((chest49.y+.23*chest49.x)*8.9)-.5)-.417);
      float thread53=leather53*(1.-smoothstep(.012,.053,hem53));
      float stitch53=thread53*smoothstep(.126,.341,abs(fract(uv28.x*28.)-.5));
      diffuseColor.rgb*=1.-.51*thread53;
      diffuseColor.rgb+=vec3(.31,.144,.069)*stitch53;
      grain+=.19*stitch53-.095*thread53;
     }
    }
    // Stagger alternating rows of interlocking mail over the sleeves and
    // short skirt. The outer armour, buckles and belt keep their own finish.
    vec2 rings30=vec2(vBrush.x+.71*vBrush.z,vBrush.y)*vec2(36.,57.);
    float near30=(1.-smoothstep(.31,1.05,length(fwidth(rings30))))*wound30.w;
    float rim30=smoothstep(.22,.31,abs(joint30.x))+1.-smoothstep(.817,.879,joint30.y);
    float links30=near30*clamp(rim30,0.,1.)*smoothstep(.67,.74,joint30.y)*(1.-smoothstep(1.35,1.41,joint30.y));
    // Crossed warp and weft on the lining. Preserve existing dyed
    // colours; suppress sub-pixel threads before they shimmer. No new
    // texture fetches or variant per class.
    vec2 weave45=uv28*vec2(63.,71.);
    float close45=(1.-smoothstep(.21,.76,length(fwidth(weave45))))*wound30.w;
    float cloth45=(1.-iron)*worn*(1.-dust)*close45;
    if(cloth45>.002){
     vec2 thread45=cos(weave45*6.2831853+weather.xy*.92);
     float interlace45=.5+.5*thread45.x*thread45.y;
     float height45=mix(thread45.y,thread45.x,interlace45);
     diffuseColor.rgb*=1.+cloth45*(.094*height45-.028*interlace45);
     roughnessFactor=clamp(roughnessFactor+cloth45*(.047*height45-.061*interlace45),.12,.97);
     grain+=.165*height45*cloth45;
    }
    // Soft compressed folds at the waist and below the belt. The
    // position on the skinned GLB is in bind space. At a distance all
    // oscillations fade before the thread or seam can shimmer.
    float tuck47=show28*(1.-iron)*worn*(1.-dust)*wound30.w;
    if(tuck47>.002){
     float waist47=1.-smoothstep(.03,.241,abs(joint30.y-1.026));
     float axis47=uv28.x*32.+.862*sin(uv28.y*19.+uv28.x*2.9);
     float fold47=sin(axis47+weather.b*.347);
     float crease47=fold47*fold47*(.551+.449*fold47);
     float pleat47=waist47*tuck47;
     diffuseColor.rgb*=1.+pleat47*(.081*fold47-.147*crease47);
     roughnessFactor=clamp(roughnessFactor+.038*pleat47*fold47,.12,.973);
     grain+=pleat47*(.327*fold47-.237*crease47);
    }
    if(links30>.002){
     rings30.x+=mod(floor(rings30.y),2.)*.5;
     vec2 local30=fract(rings30)-.5;
     float ring30=length(vec2(local30.x,local30.y*.725));
     float metal30=1.-smoothstep(.018,.083,abs(ring30-.317));
     float edge30=metal30*(.51+local30.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*(.43+.75*metal30)+vec3(.18,.21,.23)*edge30,links30);
     grain+=links30*(edge30*.31-.12);roughnessFactor=mix(roughnessFactor,.356,links30*metal30);
    }
    // Wet cloth develops a dark, scalloped tide line. Lighter flecks
    // collect on upward-facing rivets. Both use the same material UVs.
    if(wound30.w>.001){
     // Directional scuffs concentrated at the plate edge; use the fetched
     // patina and bind coordinates instead of a separate decal or pass.
     vec2 scuff38=vec2(vBrush.x-.51,vBrush.y-2.28);
     float defect38=damage38.x*(1.-smoothstep(.115,.41,length(scuff38)));
     float neck38=damage38.y*smoothstep(2.27,2.51,vBrush.y);
     float polish38=smoothstep(.71,.93,weather.r)*iron*worn;
     float flake38=polish38*defect38;
     diffuseColor.rgb*=1.-.44*defect38-.154*neck38;
     diffuseColor.rgb+=vec3(.243,.25,.263)*flake38;
     roughnessFactor=clamp(roughnessFactor+.21*defect38-.166*flake38,.095,.99);
     totalEmissiveRadiance+=vec3(.076,.056,.022)*damage38.z*polish38;
     // A thin polished lip at the edge of a fresh dent. Keep both
     // flanks on the same bound triangles as the permanent scuff.
     if(notch42.z>.001){
      vec2 mark42=joint30-notch42.xy;
      float radius42=dot(mark42,mark42);
      float score42=mark42.y+mark42.x*notch42.w+.012*grain;
      float edge42=notch42.z*wound30.w*(1.-smoothstep(.003,.051,radius42));
      float crush42=edge42*(1.-smoothstep(.001,.036,abs(score42)));
      float fleck42=edge42*(1.-smoothstep(.0,.017,abs(score42-.027)))*iron;
      grain+=fleck42*.53-.322*crush42;
      diffuseColor.rgb*=1.-.287*crush42;
      diffuseColor.rgb+=vec3(.32,.33,.31)*fleck42;
      roughnessFactor=mix(roughnessFactor,.129,fleck42);
     }
     float wet34=clamp(scars20.z,0.,1.)*(1.-iron*.72);
     float tide34=1.-smoothstep(.26,.64,vBrush.y+(weather.b-.5)*.24+grain*.068);
     float beads34=smoothstep(.72,.93,weather.r)*smoothstep(.52,.9,weather.g);
     diffuseColor.rgb*=1.-wet34*(.134+.194*tide34);
     roughnessFactor=clamp(roughnessFactor-wet34*(.092+.274*beads34),.097,.99);
     diffuseColor.rgb+=vec3(.11,.14,.17)*beads34*wet34;
    }
    // Local scuff and a torn dark-red line on the exposed underlayer.
    if(wound30.z>.001){
     vec2 cut30=joint30-wound30.xy;
     float streak30=abs(cut30.y+.54*cut30.x+grain*.018);
     float scratch30=(1.-smoothstep(.004,.027,streak30))*(1.-smoothstep(.056,.172,length(cut30)))*wound30.z;
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.129,.005,.006),vec3(.559,.553,.474),iron),scratch30);
     grain-=.284*scratch30;
     roughnessFactor=mix(roughnessFactor,.165,scratch30);
    }
    }
    float metalnessFactor=vFinish.x`)},n.customProgramCacheKey=()=>"valdor-forge51",e}function J3(n,t){let e=()=>new yt,i=new Mn,s=new Mn,r=e(),o=e(),a=e(),c=e(),l=e(),h=e(),f=e(),d=new Map,p=0,g=0,b=1/120,v=0,m=0,x=0,w=0,_=0,A=0,E=0,M=new yt,L=new yt;function F(S,P,N,k,I){p=0;let T=S.act!=="die"&&((S.fall28||0)>0||(S.down||0)>0);if(S.act!=="die"&&!T||!I||S.mounted){d.size&&d.clear();return}let G=T?1-Math.max(S.down||0,(S.fall28||0)/.95):S.u||0;(k||v>G+.001)&&d.clear(),v=G,m=(S.fallDir??P+Math.PI)-P,o.set(Math.sin(m),0,Math.cos(m));let B=S.reaction21;x=si(B?.power??.46,.125,1.27),w=si(B?.torsion??0,-1.23,1.23),_=B?.zone==="head"?1.32:B?.zone==="leg"?.71:1;let W=Math.tan(si(S.fallSlope||0,-.54,.54));r.set(-o.x*W,1,-o.z*W).normalize();let X=Number.isFinite(S.x+S.y+S.z);if(L.set(0,0,0),X){if(d.size&&!k){L.set(M.x-S.x,M.y-S.y,M.z-S.z);let O=L.x,J=L.z;L.x=O*Math.cos(P)-J*Math.sin(P),L.z=J*Math.cos(P)+O*Math.sin(P),L.clampLength(0,.29)}M.set(S.x,S.y,S.z)}A=si((S.impact34?.depth||0)*(.8+.24*_),0,1.25),E=si(S.impact34?.spin||0,-1.2,1.2),i.compose(n.position,n.quaternion,n.scale),s.copy(i).invert(),p=si((I-.059)/.534,0,1),p=p*p*(3-2*p);let q=si(N,0,.088);g=Math.max(1,Math.ceil(q*120)),b=q/g}function u(S,P,N,k,I){if(!p)return;let T=P?S.shin:S.fore,G=P?S.foot:S.hand,B=P?.447:.315,W=P?.443:.323,X=P?.092:.074,q=P?.104:.077,O=S.side,J=l.copy(N).applyMatrix4(i),nt=h.copy(k).applyMatrix4(i),ot=d.get(T);if(!ot){let Z=e().copy(o).multiplyScalar((P?.22:.74)+O*.108);Z.multiplyScalar((.58+x)*(P?2-_:_)),Z.x+=.29*O+.56*w*(P?-1:1),Z.z+=O*w*.49,Z.y=(P?.59:.312)+x*(P?.264:.668)+A*(P?.39:.67),Z.x+=E*A*(P?-.497:.877),Z.z+=O*A*(P?-.42:.38);let D=G.position.lengthSq()>.02&&v<.16?G.position:k,U=e().copy(D).applyMatrix4(i),st=e().copy(T.position).applyMatrix4(i);st.distanceTo(J)>B*1.52&&st.copy(J).lerp(U,.5),ot={mid:st,e:U,v0:Z.clone().multiplyScalar(.69),v1:Z,t0:e(),t1:e()},d.set(T,ot)}let{mid:vt,e:gt,v0:Mt,v1:Zt,t0:ee,t1:rt}=ot;vt.addScaledVector(L,.336*p),gt.addScaledVector(L,.627*p);let ke=n.scale.x;function Ht(Z,D){let U=r.dot(Z)-D*ke;U<0&&Z.addScaledVector(r,-U)}function ne(Z,D,U,st){if(!b)return;let ct=U.dot(r);U.subVectors(Z,D).multiplyScalar(Math.exp(-b*2.7)/b).clampLength(0,5.8),Z.dot(r)<st*ke+.003&&(U.addScaledVector(r,-U.dot(r)).multiplyScalar(Math.exp(-b*16.5)),ct<-.831&&U.addScaledVector(r,-ct*.157))}let bt=(B+W)*ke*.989,z=(P?.247:.134)*ke;for(let Z=0;Z<g;Z++){ee.copy(vt),rt.copy(gt),Mt.y-=9.81*b,Zt.y-=9.81*b,a.copy(I).transformDirection(i),c.copy(J).lerp(nt,.5).addScaledVector(a,P?.083:.131),Mt.addScaledVector(f.subVectors(c,vt),b*19),Zt.addScaledVector(f.subVectors(nt,gt),b*11),vt.addScaledVector(Mt,b),gt.addScaledVector(Zt,b);for(let D=0;D<7;D++){a.subVectors(vt,J).setLength(B*ke),vt.copy(J).add(a),a.subVectors(gt,vt);let U=Math.max(1e-5,a.length()),st=.5*(U-W*ke)/U;vt.addScaledVector(a,st),gt.addScaledVector(a,-st),a.subVectors(gt,J),a.lengthSq()>bt*bt?gt.copy(J).add(a.setLength(bt)):a.lengthSq()<z*z&&gt.copy(J).add(a.setLength(z)),Ht(vt,X),Ht(gt,q)}ne(vt,ee,Mt,X),ne(gt,rt,Zt,q)}k.lerp(c.copy(gt).applyMatrix4(s),p),a.copy(vt).applyMatrix4(s).sub(N).normalize(),I.lerp(a,p*.91),I.lengthSq()<1e-5&&I.set(.22*O,P?-1:1,1)}function y(S,P){if(!p)return;let N=a.set(0,0,1).applyQuaternion(S.quaternion),k=c.copy(r).transformDirection(s),I=N.dot(k);if(Math.abs(I)<.001)return;let T=f.crossVectors(N,k);T.lengthSq()<1e-4||S.quaternion.premultiply(C.setFromAxisAngle(T.normalize(),-Math.asin(si(I,-1,1))*p*(P?.53:.91)))}let C=new Li;return{begin:F,solve:u,relax:y}}var{cos:Nr,sin:mr,PI:Sh,abs:X8,max:zd,min:N9}=Math,Rs=[-1,1],Y8=(n,t=1)=>n.c.clone().multiplyScalar(t);function $3(n,t,e){let[i,s,r,o,a,c,l,h,f,d,p]=t,{shell:g,horn:b,egg:v,badge:m,tube:x,fin:w}=e,_=n==="knight",A=n==="arcane",E=n==="ranger",M=n==="shade",L=e.dye(A?3615068:E?1459511:M?2301473:2503758,.09,.75),F=e.dye(A?12694444:E?13017195:M?9725256:13609576,.48,.33),u=e.dye(M?3220264:3482390,.05,.875),y=_?r:A?L:E?f:u,C=[[.031,.199,.151],[.101,.19,.143],[.166,E?.178:.19,.141],[.243,E?.194:.215,.156],[.293,.234,.18],[.335,.259,.198],[.394,.286,.203],[.444,.293,.193],[.486,.288,.169],[.516,.263,.145],[.549,.18,.118],[.56,.111,.095]],S=(N,k)=>{let I=zd(1,C.findIndex(W=>W[0]>=k)),T=C[I-1],G=C[I],B=(k-T[0])/(G[0]-T[0]);return(T[2]*(1-B)+G[2]*B)*Math.sqrt(zd(.05,1-(N/(T[1]*(1-B)+G[1]*B))**2))};function P(N,k,I=.006,T=.006,G=7){let B=[];for(let W=1;W<k.length;W++){let[X,q]=k[W-1],[O,J]=k[W],nt=Math.ceil(Math.hypot(X-O,q-J)/.039);for(let ot=+(W>1);ot<=nt;ot++){let vt=X+(O-X)*ot/nt,gt=q+(J-q)*ot/nt;B.push([vt,gt,S(vt,gt)+T,I])}}b(N,B,G)}if(g(y,C,26),_){for(let N=0;N<4;N++){let k=.075+N*.042,I=.199+N*N*.0024,T=.158+N*N*.0016;g(N%2?i:r,[[k,I,T,0,0,r,.03],[k+.008,I+.004,T+.003,0,0,N===0?F:o,.03],[k+.065,I+.005,T-.003]],20)}for(let N of Rs){P(F,[[0,.203],[.119*N,.268],[.203*N,.34],[.236*N,.482]],.009,.012),P(o,[[0,.238],[N*.131,.296],[N*.202,.359],[N*.221,.494]],.006),P(F,[[0,.44],[N*.12,.481],[N*.152,.529]],.008,.009);for(let k=0;k<6;k++)v(F,N*(.044+k*.026),.267+k*.016,S(.044+k*.026,.267+k*.016)+.012,.006);x(L,[N*.172,.517,-.14],[N*.204,.468,.144],.078,.049,12)}for(let N of Rs){let k=(I,T,G)=>e.V(N*I,T,S(I,T)+G);for(let I=0;I<5;I++){let T=I/4,G=.182-.086*T,B=.449-.148*T,W=k(.028,.384-.055*T,.038),X=k(.073-.028*T,.402-.083*T,.029),q=k(G,B,.019),O=k(G*.69,.377-.087*T,.022),J=k(.079-.026*T,.383-.081*T,.05);e.tri(W,X,J,c,.84),e.tri(X,q,J,c,1.3),e.tri(q,O,J,c,.77),e.tri(O,W,J,l,.9)}for(let I=0;I<3;I++){let T=.166-.03*I,G=.42-.012*I;w(c,[[N*(T-.05),G-.023,S(T-.05,G-.023)+.035],[N*(T-.012),G+.008,S(T-.012,G+.008)+.031],[N*T,G+.037,S(T,G+.037)+.016],[N*(T-.036),G+.012,S(T-.036,G+.012)+.034]],.007,"z")}w(c,[[0,.346,.239],[N*.036,.34,.23],[N*.061,.265,.194],[N*.021,.285,.215]],.009,"z"),w(c,[[N*.005,.405,.238],[N*.047,.443,.221],[N*.031,.391,.24]],.012,"z")}m(c,0,.309,.218,.019,.083,.026),m(l,0,.365,.238,.055,.077,.022),m(c,0,.368,.247,.052,.075,.025),m(r,0,.369,.262,.037,.052,.02),m(p,0,.369,.27,.026,.041,.021)}else{for(let N of Rs){let k=[[N*.164,.526],[N*.094,.451],[N*.025,.381],[-N*.076,.262],[-N*.123,.124]];P(A?f:u,k,A?.039:.032,.007,12),P(F,k.map(([I,T])=>[I+N*.015,T]),.004,.039),P(F,k.map(([I,T])=>[I-N*.015,T]),.004,.039);for(let I=0;I<3;I++){let T=.12+I*.044;P(A?f:h,[[N*.166,T+.032],[N*.131,T+.022],[N*.079,T-.003],[N*.023,T-.019]],.012),v(F,.152*N,T+.028,S(.152,T+.028)+.013,.008)}for(let I=0;I<3;I++){let T=.337+I*.03;P(I===1?F:L,[[N*.118,T-.018],[N*.148,T],[N*.189,T+.04],[N*.219,T+.064]],.003)}}if(E){for(let N of Rs)for(let k=0;k<3;k++){let I=.018+.024*k,T=.337+.037*k,G=.248-.004*k,B=e.V(N*I,T,G),W=e.V(N*(I+.073),T+.092,G-.049),X=e.V(N*(I+.021),T+.061,G-.008),q=e.V(N*(I+.06),T+.036,G-.018),O=e.V(N*(I+.038),T+.046,G+.004);e.tri(B,X,O,f,1.6),e.tri(X,W,O,f,1.9),e.tri(W,q,O,f,.95),e.tri(q,B,O,f,.7);for(let[J,nt]of[[B,X],[X,W],[B,O],[O,W]])x(c,J.toArray(),nt.toArray(),.0035,.002,4)}m(F,0,.365,.249,.049,.067,.017),m(p,0,.365,.27,.019,.029,.01)}if(A){let N=[0,.367,.258];for(let k=0;k<12;k++){let I=Sh*k/6;b(k%2?s:F,[[...N,.008],[.058*Nr(I),.367+.058*mr(I),.259,.006],[.085*Nr(I),.367+.085*mr(I),.238,.001]])}m(F,0,.368,.269,.032,.066,.015),m(p,0,.368,.286,.02,.049,.014)}}if(M||A){let N=M?e.dye(7873336,.08,.81):f;for(let k=0;k<3;k++){let I=.568+.027*k,T=.208-.014*k,G=.153-.014*k,B=k===2;g(N,[[I,T+.013,G+.017,.01,.004,N,.031],[I+.014,T+.014,G+.013,.011,.003,N,.038],[I+.027,T+.007,G+.004,.012,.002,k===0?L:B?F:N,.039],[I+.037,T-.014,G-.006,.008,.001,N,.034],[I+.023,T-.044,G-.023,.004,0,L,.029]],31)}for(let k of Rs){let I=[[k*.119,.487,.187,.007],[k*.159,.521,.152,.006],[k*.206,.551,.081,.005]];b(F,I,5),b(L,I.map(([T,G,B])=>[T,G-.012,B+.006,.009]),7),m(F,k*.129,.49,.199,.012,.016,.005)}}if(!M){g(_?r:L,[[.492,.176,.141],[.539,.16,.13],[.564,.148,.122],[.588,.142,.119,0,0,L,.011],[.595,.146,.119,0,0,F,.01],[.608,.143,.117,0,0,_?i:f,.009],[.618,.139,.111,0,0,F,.009],[.62,.131,.104,0,0,F,.009],[.612,.113,.091,0,0,L,.009],[.591,.089,.079,0,0,l,.01]],32);for(let N=-6;N<=6;N++){let k=N*.211;v(F,.149*mr(k),.572-.011*Nr(k),.122*Nr(k),.005,.006,.005,6)}m(F,0,.54,.144,.029,.026,.008),m(p,0,.54,.152,.016,.019,.006);for(let N of Rs){let k=[[0,.526,.157,.005],[N*.069,.546,.142,.005],[N*.111,.561,.087,.004]];b(F,k,6)}for(let N of Rs){let k=.194*N,I=.475,T=.129;v(l,k,I,T,.044,.052,.022,10),v(F,k,I,T+.016,.038,.045,.02,12),v(r,k,I,T+.031,.026,.032,.016,10),m(F,k,I,T+.051,.019,.026)}}if(M||A){let N=M?e.dye(8199467,.07,.85):f;for(let k=0;k<6;k++){let I=.494+k*.023,T=.206-k*.016,G=.271-k*.024;if(g(k===0?L:N,[[I-.048,G-.021,T-.02,.013,.008*mr(k),N,.098-.013*k],[I-.02,G,T,.016,.008*mr(k),k===0?L:N,.094-.011*k],[I+.014,G-.008,T-.01,.015,0,N,.075-.011*k]],25,0,.05*k),k===1||k===4){let B=(W,X)=>{let q=Sh*2*W/25+.05*k,O=Nr(q);return e.V(.008*mr(k)*(1-X)+mr(q)*(G-.008*X+.002),I-.02+.034*X-(.094-.011*k-.019*X)*zd(0,O)**4,.019-.001*X+O*(T-.01*X))};for(let W=-6;W<6;W++){let X=B(W,0),q=B(W+1,0),O=B(W,.13),J=B(W+1,.13);e.quad(X,q,J,O,k===4?c:F,1.04);let nt=B(W,.34).lerp(B(W+1,.34),.5);if(A){let ot=B(W,.15).lerp(B(W+1,.15),.5),vt=B(W,.56).lerp(B(W+1,.56),.5);e.quad(ot,nt.clone().lerp(B(W+1,.34),.52),vt,nt.clone().lerp(B(W,.34),.52),c,1.17)}else{let ot=B(W+1,.28);e.quad(nt,nt.clone().lerp(ot,.55),nt.clone().lerp(ot,.55).add(e.V(0,.003,0)),nt.clone().add(e.V(0,.003,0)),F)}}}}if(A)for(let k of Rs){let I=[[k*.087,.44,.199],[k*.238,.592,.023],[k*.199,.715,-.189],[k*.145,.579,-.211]];w(L,I,.025,"x"),b(F,I.map(T=>[...T,.007]))}}}function Fd(n,t,e){let[i,s,r,o,a,c,l,h,f,d,p]=t,{egg:g,horn:b,tube:v,fin:m,badge:x}=e;v(l,[0,0,-.254],[0,0,1.121],.029,.038,12);for(let w=0;w<19;w++){let _=-.213+.031*w;v(w%6?h:c,[0,0,_],[0,0,_+.028],.035,.035,10)}for(let w of[-.235,.384,.793,.899,1.089,1.19])v(c,[0,0,w],[0,0,w+.031],.047,.042,10);v(i,[0,0,.85],[0,0,1.187],.054,.05,12),v(l,[0,0,1.19],[0,0,1.25],.044,.002,10);for(let w of Rs){if(n===1){let _=w<0?.69:1,E=[[.021,.926],[.124,.893],[.207,.795],[.282,.678],[.338,.837],[.333,1.051],[.299,1.207],[.135,1.1],[.032,1.102]].map(([M,L])=>[M*w*_,0,L]);m(i,E,.077);for(let M of Rs){let L=E.slice(3,7).map(([F,u,y])=>[F,M*.008,y,.009]);b(s,L,7),b(c,[[w*.05,M*.067,.967,.009],[w*_*.155,M*.061,.938,.011],[w*_*.281,M*.017,.802,.004]]),b(c,[[w*.055,M*.061,1.08,.007],[w*.164*_,M*.056,1.041,.009],[w*.281*_,M*.013,1.119,.002]])}}else{let _=(A,E,M,L,F)=>v(A,[w*E,0,1.033],[w*M,0,1.033],L,F,8);_(r,0,.204,.155,.14),_(c,.141,.182,.153,.151),_(i,.181,.22,.141,.174),_(s,.22,.258,.174,.165),_(o,.258,.268,.142,.136);for(let A of Rs)b(c,[[w*.053,A*.137,.985,.008],[w*.126,A*.142,1.037,.007],[w*.05,A*.132,1.084,.008]])}g(c,0,w*(n===2?.143:.072),1.032,.078,.016,.078,8),g(p,0,w*(n===2?.159:.088),1.032,.048,.019,.048,8)}}function K3(n,t,e){let i=n==="arcane",s=n==="shade",r=n==="ranger",o=i?.898:r?.454:s?.55:.412,a=new ze(i?3286864:s?5707297:r?1264957:1914740),c=new ze(i?10321257:r?9860167:10185790),l=a.clone().multiplyScalar(.46),h=new ii,f=[],d=[],p=[],g=[],b=[];for(let x of Rs)for(let w=0;w<=16;w++)for(let _=0;_<=22;_++){let A=b.length,E=_===1?.018:_===21?.982:_/22,M=w===15?.984:w/16,L=i?E*3.13:r?E*2.85:s?E*2.02:E*.61,F=Math.sin(.3+L*(i?10:7));b.push([x,E,M,L,F]);let u=_===1||_===21||w===15||w===16,y=u?c:Y8({c:_===0||_===22?l:a},.78+.22*F);g.push(y.r,y.g,y.b),p.push(u?.42:.03,u?.48:.76,0),f.push(0,0,0),_&&w&&d.push(...x>0?[A-24,A-23,A,A-24,A,A-1]:[A-24,A,A-23,A-24,A-1,A])}h.setIndex(d),h.setAttribute("finish",new rn(p,3)),h.setAttribute("color",new rn(g,3));let v=new rn(f,3);v.setUsage(_c),h.setAttribute("position",v);let m=new Cn(h,e);return m.name="coat18",m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,t.add(m),function(x,w,_,A,E,M,L,F,u){if(m.visible=!F&&L<.68,!m.visible)return;let y=x.rotation.y*.47;for(let C=0;C<b.length;C++){let[S,P,N,k,I]=b[C],T=w[S===1?1:0],G=i?.125:r?.842:s?.48:.078,B=N*o*(1-G*(1-P)**1.92),W=N*N*(i?.059:.202)*(1+A*.48);k+=.013+W;let X=.22*u+.025+B*(.223+.026*I),q=.151*u+.027+.168*B,O=(.012+.022*B)*I,J=S*Math.sin(k)*(X+O),nt=-B,ot=Math.cos(k)*(q+O),vt=Math.max(0,T.shin.position.z-x.position.z),gt=N*N;ot+=vt*Math.sin(N*2.19)*Math.max(0,1-P*1.737)*1.31,ot-=gt*(A*.113+M*.067),J+=gt*(E*.132+.035*Math.sin(_*2.32+P*5.7)),nt+=.011+.015*gt*Math.sin(_*2.65+P*8),v.setXYZ(C,x.position.x+J*Math.cos(y)+ot*Math.sin(y),Math.max(.024,x.position.y+nt+M*.063*gt),x.position.z+ot*Math.cos(y)-J*Math.sin(y))}v.needsUpdate=!0,h.computeVertexNormals()}}function q3(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g]=e,{egg:b,horn:v,tube:m,fin:x,badge:w,shell:_}=i,A=n==="knight",E=n==="arcane",M=n==="ranger",L=n==="shade",F=A?s:E?d:L?o:f;for(let u=0;u<(A?3:2);u++){let y=-.162+u*.064,C=(.049-u*.006)*t,S=.122+.014*u;_(F,[[y,S,S,0,0,F,.016],[y+.011,S+.006,S+.011,0,0,l,.014],[y+.082,S,S],[y+.131,S*.82,S*.77],[y+.167,.051,.056],[y+.177,.012,.017]],18,C)}if(E){let u=[[t*.024,.006,.178],[t*.211,-.009,.095],[t*.199,.124,-.194],[t*.107,.134,-.129],[t*-.036,.078,.043]];x(d,u,.026),v(l,[...u,u[0]].map(y=>[...y,.007]))}if(L)for(let u=0;u<3;u++){let y=[[t*.008,.034,.141-u*.051],[t*.114,.048,.119-u*.051],[t*.159,.082,.041-u*.043],[t*.083,.048,.049-u*.05]];x(s,y,.026),v(h,y.map(C=>[...C,.006]))}for(let u=0;u<6;u++){let y=u/5*2-.69;b(l,t*(.041+.138*Math.sin(y)),A?.003:-.048,.164*Math.cos(y),.008)}if(M)for(let u=0;u<3;u++){let y=t*(.038+u*.037),C=.132-u*.015,S=.138-.031*u,P=[[y,C-.068,S],[y+.045*t,C,S-.063],[y+.098*t,C+.047,S-.197],[y+.013*t,C+.014,S-.086]];x(s,P,.015),v(l,[P[0],P[2]].map(N=>[...N,.005]))}}var Z8={knight:[.244,.871,.833,.82,.836,.874,.168,.96],ranger:[.202,.711,.742,.715,.717,.702,.14,1.032],arcane:[.206,.683,.684,.699,.709,.717,.136,1.046],shade:[.218,.768,.692,.688,.778,.751,.204,.934]},j8={knight:[.036,.025,.014,.005,.015,[-.322,.844,.129,-.681,-.421,1.281],[.337,.932,.215,-.089,.289,-.041]],ranger:[.182,.016,.034,-.04,.104,[-.348,.95,.227,.008,-.371,.291],[.263,.832,.171,-.202,.139,.29]],arcane:[.062,-.017,-.053,.009,-.092,[-.397,1.089,.227,1.52,-.539,-.096],[.288,.88,.178,.227,-.224,.036]],shade:[.065,.047,.051,.018,-.012,[-.372,.779,.261,-.413,-1.087,1.465],[.351,.878,.16,-.343,1.079,1.31]]};function Q3(n,t){let[e,i,s,r,o,a,c,l]=Z8[n],[h,f,d,p,g,b,v]=j8[n],m=t.sex??0,x=(t.height??5)-5,w=(t.build??5)-5,_=(t.muscle??5)-5,A=(t.shoulder??5)-5;return{...t,span:e*(1+.013*w+.026*A-.051*m+.008*_),chest:i*(1+.022*w+.012*A-.056*m+.011*_),depth:s*(1+.026*w+.01*_+.019*m),waist:r*(1+.028*w+.058*m),fore:o*(1+.016*w+.032*_-.061*m),thigh:a*(1+.027*w+.019*_+.041*m),stance:c,hip:.096*(1+.019*w+.068*m),stride:l,torsion:h,lean:f,leanRun:d,hipSet:p,bank:g,left:b,right:v,stature:(n==="arcane"?1.067:n==="knight"?1.034:n==="ranger"?1.002:.987)*(1+.018*x-.024*m),shoulderScale:(n==="knight"?.842:n==="ranger"?.63:.726)*(1+.025*A+.011*_+.009*w-.055*m)}}function t4(n,t,e,i,s,r,o,a,c,l){let{stature:h,fore:f,thigh:d,waist:p,chest:g,depth:b,shoulderScale:v}=n;e.scale.y=h,s.scale.set(g,1,b),i.scale.set(p,1,p);let m=(t==="knight"?.749:t==="shade"?.74:.734)*(n.helmet?1.17:1);r.scale.set(m/g,m/h,m/b),r.position.y=.752,a&&a.scale.set(1.11,1.289,1),l&&(l.scale.set(.594,.621,1),c.scale.copy(l.scale)),t==="arcane"&&c.scale.set(.68,.69,1);for(let x of o)x.upper.scale.set(f*.964,1,f),x.fore.scale.set(f*.88,1,f*.88),x.hand.scale.set(.779,.81,.851),x.thigh.scale.set(d,1,d),x.shin.scale.set(d*.942,1,d*.964),x.foot.scale.set(.801,1/h,.861),x.shoulder.scale.setScalar(v)}function e4(n,t,e){let[i,s,r,o,a,c,l,h,f,d,p]=t,{egg:g,horn:b,tube:v,fin:m,badge:x,shell:w}=e,_=e.dye(13213012,.51,.38),A=e.dye(5321503,.031,.885);w(A,[[.001,.268,.231],[.009,.276,.239,0,0,_],[.066,.259,.234],[.08,.245,.224,0,0,l]],22);for(let E=0;E<26;E++){let M=E/26*Sh*2;g(E%3===0?_:a,.269*mr(M),.045,.24*Nr(M),.009,.009,.009,7)}for(let E of Rs){let M=[[-E*.076,.012,.245],[-E*.076,.077,.245],[E*.076,.077,.245]];b(_,M.map(L=>[...L,.009]))}b(_,[[-.073,.046,.255,.007],[.019,.046,.258,.006],[.092,.044,.243,.007]]),x(r,0,.045,.268,.039,.037,.006),x(c,0,.045,.28,.022,.021,.007);for(let E of Rs){for(let M=0;M<2;M++){let L=E*(.096+.045*M),F=.233-M*.023;v(h,[L,.077,F],[L,.004,F+.005],.017,.017,7),g(c,L,.054,F+.014,.008)}if(n==="knight"||n==="ranger"){let M=n==="knight"&&E>0?i:A,L=(F,u,y,C,S,P)=>w(M,[[u-S,C*.83,P*.83,y,F],[u-S*.84,C,P,y,F],[u+S,C,P,y,F]],12);L(.253*E,-.056,.087,.068,.078,.073),L(.253*E,-.018,.091,.073,.046,.078),g(c,.253*E,-.046,.167,.015,.015,.009)}}}function n4(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g]=e,{egg:b,horn:v,tube:m,fin:x,badge:w,shell:_}=i,A=t==="knight",E=t==="arcane",M=t==="ranger",L=t==="shade",F=A?s:E?o:i.dye(L?2695719:4404010,.062,.78),u=i.dye(4073245,.032,.811),y=i.dye(12950892,.56,.4);if(n==="thigh"){if(_(A?o:i.dye(M?3879972:2498603),[[-.445,.081,.088],[-.41,.087,.094],[-.375,.097,.097],[-.33,.102,.107],[-.21,.125,.129],[-.106,.133,.148],[-.046,.133,.137],[.043,.108,.126]],18),A){_(F,[[-.313,.113,.121],[-.304,.114,.122,0,0,y],[-.217,.129,.135],[-.113,.145,.151]],18);for(let C=0;C<2;C++){let S=-.157+C*.064;_(F,[[S,.154,.167,0,0,F,.032],[S+.008,.154,.167,0,0,y,.032],[S+.072,.132,.148,0,0,s,.025]],16)}}else{for(let C=0;C<3;C++){let S=-.322+.023*C;_(A?o:F,[[S,.108,.114],[S+.011,.113,.119],[S+.021,.111,.117]],15)}for(let C of Rs)if(m(a,[C*.116,-.266,.035],[C*.133,-.075,.061],.013,.018,8),L)for(let S of[-.22,-.19])_(u,[[S,.13,.138],[S+.017,.131,.138]],18)}return}if(n==="shin"){b(o,0,0,0,.094,.094,.098,15),_(F,[[-.435,.068,.077],[-.364,.069,.077],[-.338,.065,.076],[-.288,.067,.077],[-.177,.098,.101,-.008],[-.121,.108,.113,-.012],[-.063,.104,.11],[-.032,.094,.103]],18);for(let C=0;C<4;C++){let S=-.358+C*.019;_(F,[[S,.069,.076],[S+.009,.077,.082],[S+.019,.072,.077]],16)}for(let C of Rs)v(A?y:f,[[C*.069,-.11,.085,.007],[C*.055,-.23,.061,.008],[C*.029,-.309,.069,.006],[C*.019,-.352,.076,.003]]),v(A?y:f,[[C*.067,-.012,.077,.014],[C*.054,-.038,.106,.011],[0,-.061,.119,.007]]);for(let C of[-.264,-.116]){let S=C<-.2?.081:.113;_(u,[[C,S,S+.008],[C+.027,S+.003,S+.009]],18),b(y,.045,C+.014,S,.017,.013,.008,8)}b(A?s:F,0,-.009,.089,.082,.062,.031,14),w(y,0,-.017,.118,.016,.027,.005);return}if(n==="foot"){_(c,[[-.101,.086,.162,.065],[-.089,.091,.17,.066],[-.072,.09,.173,.068]],17),_(F,[[-.077,.091,.175,.064],[-.06,.093,.173,.065,0,A?y:u],[-.014,.092,.146,.049],[.026,.084,.106,.023],[.081,.072,.091,.01]],18);for(let C=0;C<3;C++){let S=.054+C*.048;v(A?s:f,[[-.083,.004-.016*C,S,.014],[0,.033-.012*C,S,.017],[.081,.003-.016*C,S,.013]],8)}return}if(n==="hand"){let C=i.dye(2760990,.023,.82);b(C,-.038,.005,-.004,.055,.062,.092,15);for(let S=0;S<3;S++)m(S===1?y:F,[-.072,.053,.051-.054*S],[-.079,-.04,.031-.038*S],.008,.011,7);for(let S=0;S<4;S++){let P=-.052+.035*S,N=.01*(S===3||S===0?1:0);v(C,[[-.045,.049-N,P,.023],[.003,.064-N,P,.021],[.042,.044-N,P,.02],[.052,-.007,P,.018],[.027,-.03,P,.015]],8),v(A?s:u,[[-.062,.045-N,P,.018],[-.027,.073-N,P,.017],[.007,.076-N,P,.014]],8),b(A?r:F,-.035,.069-N,P,.017,.018,.016),m(A?s:f,[.033,.053-N,P],[.049,.033-N,P],.024,.021,7),m(S===1?y:F,[.051,.022-N,P],[.054,.012-N,P],.021,.021,7),b(F,.058,-.009,P,.016,.017,.014,7)}v(C,[[-.043,-.021,.067,.029],[.004,-.048,.043,.027],[.045,-.042,.016,.021],[.049,-.03,-.014,.016]]),m(A?o:f,[-.068,.022,.062],[-.068,.025,-.065],.029,.026,10)}}function i4(n,t){let[e,i,s,r,o,a,c,l,h,f,d]=n,{egg:p,horn:g,tube:b,fin:v,badge:m,shell:x}=t,w=t.dye(12949077,.54,.33),_=t.dye(15977860,.58,.32);g(w,[[.042,.048,.127,.039],[.028,.02,.139,.043],[-.017,-.015,.145,.032],[-.032,-.062,.137,.036]],11),g(w,[[-.027,-.062,.146,.009],[-.094,-.093,.138,.009],[-.15,-.048,.111,.009],[-.147,.018,.114,.007],[-.115,.037,.132,.008],[-.087,.03,.143,.007],[-.083,-.003,.143,.006],[-.108,-.009,.14,.006],[-.123,.008,.14,.003]],9),g(w,[[-.137,.02,.121,.011],[-.159,.067,.103,.015],[-.143,.106,.109,.001]],9);let E=[[[.047,.042,.149],[.107,.046,.131],[.132,.099,.111]],[[.044,.027,.153],[.09,-.01,.138],[.134,.009,.117]],[[-.024,-.071,.144],[.03,-.1,.143],[.029,-.136,.129],[.075,-.17,.131]],[[-.048,-.059,.141],[-.081,-.125,.132],[-.04,-.199,.113]]];for(let M=0;M<E.length;M++){let L=E[M],F=L.at(-1);g(w,L.map((u,y)=>[...u,y===0?.023:y===1?.018:.011]),9),p(w,F[0],F[1],F[2],.023,.014,.009,8);for(let u=0;u<3;u++)g(_,[[F[0]+.009,F[1]+(u-1)*.008,F[2]+.003,.004],[F[0]+.022,F[1]+(u-1)*.014,F[2],.003],[F[0]+.026,F[1]+(u-1)*.015-.005,F[2],.001]],6)}for(let M=0;M<7;M++){let L=M*.43;g(M%2?_:w,[[.02,.079,.153,.022],[.019-.026*mr(L),.093+.035*Nr(L),.151,.015],[.006-.068*mr(L),.083+.066*Nr(L)-.022*mr(L),.144,.001]],9)}p(w,.036,.091,.15,.036,.033,.023,12),g(_,[[.043,.092,.155,.019],[.073,.083,.15,.013],[.081,.09,.14,.008]]),p(r,.05,.101,.17,.007,.004,.004,7),g(_,[[.017,.103,.158,.014],[.027,.14,.148,.002]]);for(let M=0;M<6;M++){let L=.023-M*.008;g(_,[[L,.052-M*.017,.169,.004],[L+.013,.044-M*.017,.184,.004],[L+.016,.041-M*.017,.178,.002]],6)}}function s4(n,t){let e=[16240310,14392700,12420454,10905159,8408379,5714215].map(g=>new ze(g)),i=[[.527,.125,.116,-.015],[.558,.106,.096,-.012],[.582,.089,.079,-.008],[.607,.082,.073,-.006],[.627,.079,.075,-.006],[.656,.076,.074,-.005],[.692,.082,.076,-.008],[.718,.083,.073,-.009],[.743,.071,.061,-.008]],s=[],r=[],o=[],a=[],c=[],l=32;for(let g=0;g<i.length;g++){let[b,v,m,x]=i[g];for(let w=0;w<l;w++){let _=Sh*2*w/l,A=w+g*l,E=(w+1)%l+g*l,M=Math.exp(-((X8(Math.atan2(mr(_),Nr(_)))-.23-g*.146)**2)*63),L=M*.0074,F=.0053*Math.max(0,Nr(_))**10*Math.exp(-((g-4)**2)*.61);s.push((v+L)*mr(_),b,x+(m+L+F)*Nr(_)),r.push((.314+.417*(1-Math.abs(g-3)*.199))*(.92+.08*Nr(_)+M*.047)),o.push(1,1,1),c.push(.03,.713,0),g&&a.push(A-l,E-l,A,A,E-l,E)}}let h=new ii;h.setIndex(a),h.setAttribute("position",new rn(s,3)),h.setAttribute("finish",new rn(c,3));let f=new rn(o,3);h.setAttribute("color",f),h.computeVertexNormals();let d=new Gs({vertexColors:!0,metalness:.012,roughness:.72});d.color=t.color,d.emissive=t.emissive;let p=new Cn(h,d);return p.name="neck18",p.castShadow=p.receiveShadow=!0,n.add(p),g=>{let b=e[g.skin]||e[1];r.forEach((m,x)=>f.setXYZ(x,m*b.r,m*b.g,m*b.b)),f.needsUpdate=!0;let v=g.sex?.746:.871;p.scale.set(v/g.chest,1,v/g.depth)}}var r4={open46_00:[8,.1,3.91],open46_01:[8,4.21,3.69],hit46_04:[8,8.1,3.78],hit46_05:[8,12.08,3.73],crit46_07:[8,16.01,2.5],crit46_08:[8,18.71,3.43],down46_09:[8,22.34,3.48],dodge46_10:[9,.1,3.9],dodge46_11:[9,4.2,3.91],parry46_12:[9,8.31,3.9],parry46_13:[9,12.41,3.87],counter46_15:[9,16.48,3.79],hurt46_16:[9,20.47,3.9],hurt46_17:[9,24.57,3.67],hurt46_18:[9,28.44,3.66],low46_19:[9,32.3,3.87],multi46_21:[10,.1,3.83],down46_22:[10,4.13,3.83],down46_23:[10,8.16,3.73],streak46_24:[10,12.09,3.79],streak46_25:[10,16.08,3.49],knight46_26:[10,19.77,3.92],ranger46_27:[10,23.89,3.71],arcane46_28:[10,27.8,3.72],shade46_29:[10,31.72,3.71],block46_30:[11,.1,4.11],break46_33:[11,4.41,3.85],counter46_34:[11,8.46,3.88],multi46_35:[11,12.54,3.82],hurt46_36:[11,16.56,3.78],down46_37:[11,20.54,3.7],hit46_39:[11,24.44,3.6]};var o4={shade44:[5,.15,4.58],company44:[5,5.03,4.42],rush44:[5,9.75,4.33],school44:[5,14.38,4.09],watch44:[5,18.77,4.37],world44:[6,.15,4.5],inn44:[6,4.95,4.35],shop44:[6,9.6,4.34],house44:[6,14.24,4.21],forge44:[6,18.75,4.19],trade44:[6,23.24,4.26],chest44:[6,27.8,4.36],relic44:[6,32.46,4.19],job44:[6,36.95,4.18],boss44:[7,.15,4.53],danger44:[7,4.98,4.57],low44:[7,9.85,4.88],loss44:[7,15.03,4.39],loss45:[7,19.72,4.37],win44:[7,24.39,4.41],mini44:[7,29.1,4.35],cave44:[7,33.75,4.33]};var a4={title:[4,.1667,2.81],ch0:[0,3.9367,5.21],ch1:[0,9.3467,5.28],ch2:[0,14.8267,5.26],ch3:[0,20.2867,5.15],ch4:[0,25.6367,5.19],ch5:[1,.1667,5.23],ch6:[1,5.5967,5.1],ch7:[1,10.8967,5.24],ch8:[1,16.3367,4.93],ch9:[1,21.4667,5.33],march:[1,26.9967,3.25],move:[1,30.4467,2.35],cross:[4,22.1167,2.82],ambush:[2,2.6967,2.38],reinforce:[2,5.2767,2.8],camp:[4,18.7567,3.16],mini:[4,28.1267,3.23],boss:[4,31.5567,2.58],low:[4,25.1367,2.79],win:[4,38.7567,3.31],loss:[4,47.9867,3.23],end:[2,25.7167,4.73],knight:[2,30.6467,2],shade:[2,32.8467,3.31],ranger:[3,.1667,3.29],arcane:[3,3.6567,3.34],capital:[3,7.1967,2.26],school:[3,9.6567,2.86],realm:[3,12.7167,2.82],watch:[4,34.3367,4.22],hunt:[3,18.7667,2.37],trap:[3,21.3367,2.32],ready:[3,23.8567,2.28],advance:[3,26.3367,2.39],world:[4,3.1767,5.13],job:[4,8.5067,3.01],relic:[4,11.7167,4.23],chest:[4,16.1467,2.41],trade:[4,42.2667,2.75],forge:[4,45.2167,2.57]};var J8;function c4(){let n=J8;if(!n)return;let t=(n.ctx.currentTime-n.start)*25;if(t<0||t>=n.levels.length)return 0;let e=t|0;return n.levels[e]*(1-t+e)+(n.levels[e+1]||0)*(t-e)}var W9={...a4,...o4,...r4};var{sin:$8,cos:l4,min:h4,max:O0,exp:K8}=Math,Ah=n=>n<=0?0:n>=1?1:n*n*(3-2*n),Th=(n,t,e)=>Ah(n/.063)*(1-Ah((n-t)/e));function f4(n,t=0){let e=n%12.47,i=Th(e,.092,.146),s=Th(e-3.394,.082,.128),r=O0(Th(e-7.833,.092,.166),.88*Th(e-8.172,.076,.146));return O0(i,s,r)*(1-.32*O0(0,h4(1,t)))}function u4(n,t,e=0){let i=t%7.91,s=(f,d)=>Ah((i-f)/.072)*(1-Ah((i-d)/.113)),r=s(.15,.83),o=s(1.47,2.38),a=s(3.21,3.54),c=s(4.23,5.63),l=s(6.39,7.36),h=l4(e*2.03)>.05?1:-1;n.x=h*(.306*r-.348*o-.157*a+.246*c-.28*l)+.016*$8(14.79*t),n.y=.098*r+.137*o-.244*a-.076*c+.07*l+.011*l4(12.13*t),n.weight=O0(r,o,a,c,l)}function d4(n,t,e,i=n){let s=h4(.2,O0(0,e))*(t>n?85:35);if(s<1e-7)return n;let r=1-K8(-s);return n+(i-n)*r+(t-i)*(1-r/s)}function Eh(n,t,e="1."){return`
    vec3 bendX78=dFdx(nonPerturbedNormal),bendY78=dFdy(nonPerturbedNormal);
    float span78=dot(${n},${n})+dot(${t},${t});
    float slope78=-(dot(bendX78,${n})+dot(bendY78,${t}))/max(span78,1.e-8);
    float resolve78=(1.-smoothstep(.00018,.00166,span78))*(${e});
    float hollow78=smoothstep(.85,14.,-slope78)*resolve78;
    float crown78=smoothstep(1.3,18.,slope78)*resolve78;
    // Protect emissive markings and combat flash; shade only reflected light.
    outgoingLight+=totalDiffuse*(crown78*vec3(.118,.107,.095)-hollow78*vec3(.185,.222,.241));
    outgoingLight+=totalSpecular*(.084*crown78-.174*hollow78);
 `}var p4={value:0},Ch={value:0};var q8;function Q8(){let n=new Uint8Array(262144),t=82157,e=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/4294967296;for(let s=0;s<256*256*4;s++)n[s]=e()*256;let i=new xc(n,256,256);return i.wrapS=i.wrapT=dc,i.magFilter=ps,i.minFilter=dr,i.generateMipmaps=!0,i.needsUpdate=!0,i}function m4(n,t){let e=new Gs({vertexColors:!0,side:Vi}),i=e.userData;return e.defaultAttributeValues={expressionWeight:[0,0,0]},i.flex={value:new yt},i.expression28={value:new vn},i.wet=n.userData.wet||{value:0},i.frost=n.userData.frost||{value:0},i.portrait44={value:new xn},i.profile47={value:new xn(t.sex,(t.nose-5)*.2,(t.jaw-5)*.2,(t.cheekbone-5)*.2)},i.flow30={value:new xn},i.stain={value:0},i.heat={value:0},i.age={value:t.age*.1},e.onBeforeCompile=s=>{Object.assign(s.uniforms,i,{detail73:Ch,skinPattern:{value:q8??(q8=Q8())}});let r=`uniform vec4 flow30,portrait44,profile47;varying vec3 vSculpt, vCoat; varying vec2 vLock;
`;s.vertexShader=r+`attribute vec3 finish, expressionWeight;uniform vec3 flex;uniform vec2 expression28;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
   vSculpt=position;vCoat=finish;vLock=uv;
   vec3 expressionInfluence=expressionWeight*flex;
   transformed.y+=dot(expressionInfluence,vec3(-.129,.048,-.034));
   transformed.z+=dot(expressionInfluence,vec3(-.019,.026,.014));
   transformed.x+=.028*position.x*expressionInfluence.y;
   // Let the alae expand during exertion. Both the nasal wing and its
   // crease are sampled in head space, keeping the contour attached.
   vec2 wing28=(vec2(abs(position.x),position.y)-vec2(.192,-.657))*vec2(8.7,11.9);
   float ala28=max(0.,1.-dot(wing28,wing28))*smoothstep(1.09,1.34,position.z);
   transformed.x+=sign(position.x)*ala28*.024*expression28.x;
   transformed.z+=.017*ala28*expression28.x;
   transformed.y+=expressionWeight.y*position.x*.037*expression28.y;
   // Head-space deformations apply equally to GLB skin, freckles,
   // stubble, the eyelid mesh and scar accents without new morph targets.
   // x = emphasis, y = cheek press, z = rounded vowels, w = eyelid closure.
   if(position.z>.55&&position.y<.93){
    float face44=smoothstep(.55,1.21,position.z);
    vec2 side44=vec2(abs(position.x),position.y);
    vec2 jaw44=(side44-vec2(.3,-1.23))*vec2(1.37,2.1);
    float mass44=max(0.,1.-dot(jaw44,jaw44))*face44;
    transformed.x*=1.-.042*mass44;
    transformed.z+=.048*mass44;
    vec2 malar44=(side44-vec2(.72,-.358))*vec2(2.26,3.8);
    float press44=face44*max(0.,1.-dot(malar44,malar44));
    transformed.z+=press44*(.022+.028*portrait44.y);
    transformed.y+=press44*.042*portrait44.y;
    vec2 temple44=(side44-vec2(.486,.367))*vec2(2.,3.91);
    transformed.y+=face44*max(0.,1.-dot(temple44,temple44))*.019*portrait44.x;
    vec2 mouth44=(side44-vec2(0.,-.984))*vec2(1.84,4.27);
    transformed.z+=max(0.,1.-dot(mouth44,mouth44))*portrait44.z*.028*face44;
   }
   // Volumes between the eye socket and side of the nose need a gentler
   // falloff than the central ridge. Keep both lids and eyebrows attached.
   if(position.z>.68&&position.y<.52&&position.y>-.77){
    vec2 upper45=vec2(abs(position.x),position.y);
    vec2 hollow45=(upper45-vec2(.33,-.073))*vec2(4.4,4.14);
    vec2 zygoma45=(upper45-vec2(.81,-.347))*vec2(2.94,3.8);
    float seat45=smoothstep(.72,1.14,position.z);
    transformed.z+=seat45*(.026*pow(max(0.,1.-dot(zygoma45,zygoma45)),2.)-
      .029*pow(max(0.,1.-dot(hollow45,hollow45)),2.));
   }
   // Shape the whole surface including the mobile parts in the same frame.
   // Narrow the tip, lift the underside of the nostrils, fill the buccal
   // hollow and carry the jaw mass back towards the ear. Smooth compact
   // envelopes avoid seams on the hairline, piercings and jaw beard.
   if(position.z>.08&&position.y<.56){
    vec2 side47=vec2(abs(position.x),position.y);
    float seat47=smoothstep(.08,1.12,position.z);
    vec2 buccal47=(side47-vec2(.897,-.755))*vec2(1.95,2.14);
    vec2 jawline47=(side47-vec2(.855,-1.167))*vec2(1.9,2.67);
    float fill47=max(0.,1.-dot(buccal47,buccal47));
    float jaw47=max(0.,1.-dot(jawline47,jawline47));
    transformed.x+=position.x*(fill47*fill47*.012+jaw47*jaw47*(.009+.021*profile47.z))*seat47;
    transformed.z+=fill47*fill47*seat47*(.042+.009*profile47.w);
    vec2 tip47=(side47-vec2(.0,-.587))*vec2(2.61,2.53);
    vec2 bridge47=(side47-vec2(.0,-.289))*vec2(3.43,1.35);
    float bulb47=max(0.,1.-dot(tip47,tip47))*seat47;
    float back47=max(0.,1.-dot(bridge47,bridge47))*seat47;
    transformed.x*=1.-bulb47*(.138+.039*profile47.x)+.026*back47;
    transformed.z-=bulb47*bulb47*(.1-.021*profile47.y)+.018*back47;
    transformed.y+=.054*bulb47*bulb47;
    vec2 smile47=(side47-vec2(.425,-.998))*vec2(3.5,4.27);
    float corner47=seat47*max(0.,1.-dot(smile47,smile47));
    transformed.z-=corner47*corner47*(.011+.023*flex.y);
    transformed.y+=corner47*(.011*flex.y+.012*position.x*expression28.y);
    // Smile, frown and pain also affect the skin, not just the lip and
    // brow strips. Apply the same envelope on overlapping beard meshes.
    vec2 fan51=(side47-vec2(.714,-.24))*vec2(2.42,4.93);
    float cheek51=max(0.,1.-dot(fan51,fan51))*seat47;
    float smile51=max(0.,flex.y+.34*min(0.,flex.z));
    transformed.y+=.038*smile51*cheek51*cheek51;
    transformed.z+=.029*smile51*cheek51;
    vec2 brow51=(side47-vec2(.24,.24))*vec2(3.11,5.08);
    float glabella51=max(0.,1.-dot(brow51,brow51))*seat47;
    transformed.x-=position.x*.101*glabella51*flex.z;
    transformed.z+=.018*glabella51*abs(flex.z);
    transformed.y+=.015*corner47*flex.y*expression28.y*sign(position.x);
    // Jaw clench during impact, speech and recovery. Tension lifts the
    // masseter and draws the lower lid in on the side taking the blow.
    float clench53=clamp(.83*portrait44.y+.34*abs(flex.z)-.39*flex.x,0.,1.);
    vec2 side53=(side47-vec2(.879,-.968))*vec2(2.84,2.4);
    float jaw53=clench53*max(0.,1.-dot(side53,side53))*seat47;
    transformed.x+=.048*position.x*jaw53;
    transformed.y+=.058*jaw53;
    transformed.z+=.039*jaw53;
    float wince53=max(0.,-flex.z)*cheek51*(1.+.45*sign(position.x)*expression28.y);
    transformed.y+=.057*wince53;
    transformed.z+=.029*wince53;
   }
   if(finish.z>10.5&&finish.z<11.5){
    // Do not let the wind dislodge the moustache from the upper lip.
    float beard47=smoothstep(.63,1.13,position.z)*(1.-smoothstep(-.66,-.28,position.y));
    float root47=mix(1.,.04+.56*smoothstep(1.18,2.68,-position.y),beard47);
    float strand30=smoothstep(.31,1.,uv.y)*(1.-.874*smoothstep(.43,1.85,position.y))*root47;
    // The secondary bend is zero at the root and lags the global sway.
    float arc30=flow30.x+flow30.z*position.x;
    float bend51=uv.y*uv.y*(1.-uv.y);
    transformed.z+=strand30*bend51*(.39*flow30.y-.17*arc30);
    transformed.x+=strand30*arc30;
    transformed.y+=strand30*(.23*abs(arc30)+flow30.y*.27);
    transformed.z-=strand30*flow30.y;
   }`),s.fragmentShader=r+`uniform float wet,frost,stain,heat,age,detail73;uniform sampler2D skinPattern;
`+s.fragmentShader.replace("#include <roughnessmap_fragment>",`
    float roughnessFactor=vCoat.y;
    float relief=0.;
    float mode=vCoat.z;
    float battle39=smoothstep(2.4,6.8,vViewPosition.z);
    float scatter39=0.;
    float soft45=0.;
    float clear45=1.-smoothstep(.012,.065,length(fwidth(vSculpt.xy)));
    float iris45=0.;
    // Strand tangent from screen derivatives. Evaluated before diverging
    // material branches so fragments on the silhouette retain a valid basis.
    vec3 screenX45=dFdx(vViewPosition),screenY45=dFdy(vViewPosition);
    vec3 axis45=screenX45*dFdy(vLock.x)-screenY45*dFdx(vLock.x);
    vec2 skinUV=vSculpt.xy+vec2(.34,-.16)*vSculpt.z;
    // Reduce the remote game camera to vertex pigment, metal and
    // shadow response. A filtered transition hides the MIP cutover.
    float loft62=1.-smoothstep(4.1,7.8,vViewPosition.z);
    vec4 pr=vec4(.5),blot=vec4(0.);
    vec2 sampleX62=dFdx(skinUV),sampleY62=dFdy(skinUV);
    if(loft62>.001&&mode>8.5&&mode<12.5&&abs(mode-11.)>.45){
     pr=mix(pr,textureGrad(skinPattern,skinUV*.65,sampleX62*.65,sampleY62*.65),loft62);
     blot=(textureGrad(skinPattern,skinUV*.055,sampleX62*.055,sampleY62*.055)-.5)*loft62;
    }

    if(mode>13.5){
      float strandY=vLock.y;
      float shaft=texture2D(skinPattern,vec2(vLock.x*.736,strandY*.032)).r;
      float root=smoothstep(.04,.77,strandY);
      diffuseColor.rgb*=(.78+.46*shaft)*(.79+.28*root);
      float silk26=sin(strandY*8.46+vLock.x*11.+shaft)*.5+.5;
      roughnessFactor=.682-.204*silk26-.089*wet;
    }else if(mode>12.5){
     // Vermilion ridges run across the boundary of the lip, not across the face.
     float grooves=texture2D(skinPattern,vec2(vLock.x*.421,vLock.y*.011)).g-.5;
     float center21=sin(vLock.y*3.1415926);
     float roll21=1.-abs(vLock.x*2.-1.);
     diffuseColor.rgb*=(.878+.098*center21+.089*grooves)*(.915+.085*roll21);
     roughnessFactor=clamp(.691-.154*center21*roll21+.093*grooves-.092*wet,.37,.77);
     float bead26=(1.-smoothstep(.02,.171,abs(vLock.y-.412)))*roll21;
     roughnessFactor-=bead26*.104;
     float border44=smoothstep(.37,1.,vLock.y);
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.05,1.09,1.065),border44);
     diffuseColor.rgb+=vec3(.044,.018,.021)*bead26;
     // Soften the border where it blends into the face. The corners
     // retain their pigment, and the central lip has a moist highlight.
     float fade45=.58*border44*roll21+.41*smoothstep(.64,1.,vLock.y);
     diffuseColor.rgb*=mix(vec3(1.),vec3(1.08,1.12,1.11),fade45);
     diffuseColor.rgb*=1.-.114*(1.-smoothstep(.0,.121,vLock.y));
     roughnessFactor+=.077*border44-.083*bead26;
     relief=.000117*grooves*center21;
     // A broad transition from moist core to dry, skin-coloured lip edge.
     float core47=(1.-smoothstep(.0,.32,vLock.y))*roll21;
     diffuseColor.rgb*=1.-vec3(.095,.175,.213)*core47;
     roughnessFactor=mix(roughnessFactor,.621,border44);
    }else if(mode>11.5){
     float pore=pr.x-.50;
     vec3 tone20=vec3(0.);
     float follicle=.5;
     if(loft62>.001){
      tone20=(textureGrad(skinPattern,skinUV*.178,sampleX62*.178,sampleY62*.178).gbr-.5)*loft62;
      follicle+=loft62*(textureGrad(skinPattern,skinUV*.375,sampleX62*.375,sampleY62*.375).r-.5);
     }
     pore+=tone20.g*.416;
     float nfold=abs(vSculpt.y+.226-.22*(abs(vSculpt.x)-.62));
     float creaseMask=exp(-19.*pow(abs(abs(vSculpt.x)-.72),2.))*exp(-33.*nfold);
     diffuseColor.rgb*=1.-.094*creaseMask*age;
     diffuseColor.rgb*=1.-.086*max(0.,tone20.r)+.063*tone20.b;
     diffuseColor.rgb+=vec3(.014,.004,.002)*max(0.,tone20.b);
     diffuseColor.rgb*=1.-.04*smoothstep(.86,1.,follicle);
     float blemish=smoothstep(.72,1.,pr.y);
     float sun=blot.x*.063+blot.g*.081;
     float sheen=wet+.47*heat;
     vec2 cheek=abs(vSculpt.xy);
     float facial=smoothstep(.72,1.07,vSculpt.z);
     float templ=smoothstep(.42,.91,cheek.x)*smoothstep(.0,.69,vSculpt.y);
     float orbital=exp(-19.*(cheek.x-.52)*(cheek.x-.52)-53.*(vSculpt.y-.096)*(vSculpt.y-.096));
     diffuseColor.rgb*=1.-facial*((.161+.128*battle39)*orbital+.069*templ);
     vec2 bruise=(vSculpt.xy-vec2(-.76,-.38))*vec2(4.5,8.5);
     float mark=exp(-dot(bruise,bruise))*smoothstep(.42,.85,vSculpt.z);
     float cut=1.-smoothstep(.003,.049,abs(vSculpt.y+.48+.64*(vSculpt.x+.78)));
     float line=mark*(.92+2.*cut+blot.g)*stain;
     diffuseColor.rgb*=1.+pore*.101-blemish*.064+sun*.647;
     diffuseColor.rgb*=vec3(1.+heat*.07+sun*.4,1.-heat*.081,1.-heat*.075);
     diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.15,.13),clamp(line,0.,1.));
     // Malar flush, freckles and a finer brow furrow. Use filtered noise
     // from the existing skin fetches so facial detail remains stable at range.
     vec2 malar26=(vec2(cheek.x,vSculpt.y)-vec2(.711,-.402))*vec2(2.82,4.14);
     float flush26=facial*exp(-dot(malar26,malar26));
     float freckle26=smoothstep(.847,.989,pr.g)*flush26;
     float line26=abs(vSculpt.y-.325+.231*cheek.x+.025*blot.r);
     float fold26=facial*(1.-smoothstep(.008,.045,line26))*smoothstep(.166,.44,cheek.x)*(1.-smoothstep(.63,.91,cheek.x));
     diffuseColor.rgb*=vec3(1.+.069*flush26,1.-.029*flush26,1.-.052*flush26);
     diffuseColor.rgb*=1.-.132*freckle26-.078*fold26;
     // Tiny pigment clusters, brow compression and tear troughs. Sample
     // existing filtered skin noise so this adds no texture fetch.
     float near28=clear45;
     float spot28=flush26*near28*smoothstep(.663,.89,pr.r+.091*blot.b);
     float trough28=abs(vSculpt.y+.197-.361*(cheek.x-.561)*(cheek.x-.561));
     float lid28=facial*exp(-19.*abs(cheek.x-.553)*abs(cheek.x-.553))*(1.-smoothstep(.002,.059,trough28));
     float bridge28=facial*exp(-51.*cheek.x*cheek.x-10.*abs(vSculpt.y+.34)*abs(vSculpt.y+.34));
     diffuseColor.rgb*=vec3(1.)-vec3(.209,.338,.427)*spot28-vec3(.048,.084,.114)*lid28;
     diffuseColor.rgb+=vec3(.023,.016,.012)*bridge28;
     // Keep the lid fold and dynamic crow's feet just within the
     // resolving power of the portrait camera. No extra texture samples.
     if(near28>0.&&facial>0.){
      float slope44=cheek.x-.727;
      float line44=vSculpt.y+.056+.007*blot.r+.081*slope44;
      float crease44=min(abs(line44-.28*slope44),abs(line44+.413*slope44+.031));
      float taper44=smoothstep(.011,.111,slope44)*(1.-smoothstep(.143,.301,slope44));
      float wrinkle44=near28*facial*taper44*(1.-smoothstep(.002,.021,crease44));
      wrinkle44*=.132*age+.19*portrait44.y+.16*portrait44.w;
      diffuseColor.rgb*=1.-wrinkle44;
      relief-=.00048*wrinkle44;
      // Reflected sky on the cheekbone rolls into a softer, warmer hollow.
      vec2 ridge44=(vec2(cheek.x,vSculpt.y)-vec2(.627,-.289))*vec2(2.78,8.32);
      float ridgeMask44=near28*facial*max(0.,1.-dot(ridge44,ridge44));
      diffuseColor.rgb+=vec3(.029,.026,.023)*ridgeMask44;
      roughnessFactor-=.068*ridgeMask44;
     }
     relief-=.00011*lid28*near28;
     // Amber scatter at the nostril, compressed folds from nose to
     // mouth and flush from exertion, all in head coordinates.
     vec2 nose30=(vec2(cheek.x,vSculpt.y)-vec2(.177,-.573))*vec2(4.36,5.4);
     float warmth30=(1.-smoothstep(.0,1.1,dot(nose30,nose30)))*facial;
     float jaw30=abs(cheek.x-.197+.685*(vSculpt.y+.596));
     float crease30=facial*(1.-smoothstep(.004,.044,jaw30))*near28*
      smoothstep(.49,.721,-vSculpt.y)*(1.-smoothstep(.856,1.15,-vSculpt.y));
     diffuseColor.rgb*=1.-crease30*(.074+.128*age+.19*flow30.w);
     diffuseColor.rgb+=vec3(.024,.007,.004)*(warmth30+.76*flush26*flow30.w);
     relief-=.000093*crease30;
     // Broad opposing planes around each eye and the sides of the
     // nose. Fade the nasolabial and philtrum detail before minification.
     vec2 side42=vec2(cheek.x-.13-.134*cheek.y,vSculpt.y+.302)*vec2(6.7,2.52);
     float noseShade42=facial*(1.-smoothstep(.0,1.08,dot(side42,side42)));
     vec2 groove42=vec2(cheek.x*10.,(vSculpt.y+.76)*8.6);
     float philtrum42=near28*facial*(1.-smoothstep(0.,1.,dot(groove42,groove42)));
     diffuseColor.rgb*=1.-.107*noseShade42-.141*philtrum42;
     diffuseColor.rgb+=(vec3(.039,.032,.024)*orbital+.009*flush26)*facial*near28;
     relief-=.000093*philtrum42;
     
     // Separate tiny skin pores, larger pigment and surface oil. The
     // masks follow the head and die out smoothly as it shrinks on screen.
     float creases45=clear45*facial*age;
     float valley45=vSculpt.y+.145-.218*(cheek.x-.51)*(cheek.x-.51);
     float under45=(1.-smoothstep(.012,.121,abs(valley45)))*facial*
       smoothstep(.16,.42,cheek.x)*(1.-smoothstep(.74,.97,cheek.x));
     vec2 contour45=vec2((cheek.x-.78)*2.65,(vSculpt.y+.59-.35*(cheek.x-.61))*6.34);
     float plane45=facial*max(0.,1.-dot(contour45,contour45));
     float minute45=smoothstep(.726,.92,pr.a+.12*tone20.g+.15*blot.r)*clear45;
     vec2 satin45=vec2(cheek.x*5.79,(vSculpt.y+.49)*2.77);
     float nose45=facial*max(0.,1.-dot(satin45,satin45));
     diffuseColor.rgb*=1.-under45*vec3(.075,.111,.094)-plane45*vec3(.036,.054,.072);
     diffuseColor.rgb*=1.-minute45*(.047+.132*creases45);
     diffuseColor.rgb*=vec3(1.,1.-.033*warmth30,1.-.072*warmth30);
     if(clear45>.001&&facial>.001){
      // A subtle cool undertone below the lower eyelid and the lightly
      // flushed cartilage at the side of the nose. Keep pore normals and
      // creasing independent of pigment, fade before subpixel footprints.
      vec2 tear47=(vec2(cheek.x,vSculpt.y)-vec2(.417,-.128))*vec2(4.98,9.78);
      float trough47=max(0.,1.-dot(tear47,tear47))*clear45*facial;
      float sebum47=max(nose45,flush26*.53);
      float pores47=clear45*facial*smoothstep(.671,.97,tone20.r+pr.g*.827);
      float mottling47=(blot.b+.31*tone20.b)*facial*clear45;
      diffuseColor.rgb*=1.-vec3(.172,.171,.105)*trough47-vec3(.08,.07,.07)*pores47;
      diffuseColor.rgb*=1.+vec3(.085,-.013,-.052)*mottling47;
      roughnessFactor+=.083*pores47-.052*sebum47;
      relief-=.000179*pores47+.000113*trough47;
      // The nasolabial fold shortens when the cheek lifts. Match its
      // warm underside and cool upper plane to the changing expression.
      float jaw47=vSculpt.y+.757;
      float arc47=cheek.x-.291+.591*jaw47-.049*portrait44.y;
      float fold47=clear45*facial*smoothstep(.636,.784,cheek.y)*
         (1.-smoothstep(.87,1.076,cheek.y))*(.041+.083*age+.113*portrait44.y);
      float shade47=1.-smoothstep(.002,.059,abs(arc47));
      float lip47=1.-smoothstep(.0,.049,abs(arc47-.057));
      diffuseColor.rgb*=1.+fold47*(.423*lip47-shade47);
      relief+=.0015*fold47*(.51*lip47-shade47);
     }
     // Warm reflected light under the cheek, cooler orbital shadow
     // and a narrow highlight along the curved bridge. No extra sample.
     if(clear45>.001&&facial>.001){
      vec2 ridge49=(vec2(cheek.x,vSculpt.y)-vec2(.044,-.364))*vec2(10.3,3.64);
      float tip49=max(0.,1.-dot(ridge49,ridge49));
      vec2 plane49=(vec2(cheek.x,vSculpt.y)-vec2(.79,-.545))*vec2(2.19,3.3);
      float peach49=max(0.,1.-dot(plane49,plane49));
      vec2 arch49=(vec2(cheek.x,vSculpt.y)-vec2(.56,.066))*vec2(2.56,6.31);
      float socket49=max(0.,1.-dot(arch49,arch49));
      diffuseColor.rgb*=1.+clear45*facial*(vec3(.118,.131,.161)*tip49+
        vec3(.061,-.053,-.044)*peach49-vec3(.196,.213,.134)*socket49);
      roughnessFactor-=clear45*facial*(.042*peach49+.031*tip49);
      // A broken crease from the outer corner and a thin opposing
      // catchlight on the ridge, articulated by the underlying cheek.
      vec2 fan51=vec2(cheek.x-.751,vSculpt.y+.036);
      float fanMask51=clear45*facial*smoothstep(.002,.059,fan51.x)*
       (1.-smoothstep(.067,.234,fan51.x))*(.046+.115*age+.149*portrait44.y);
      float arc51=fan51.y+.356*fan51.x+.021*portrait44.y+.004*blot.r;
      float wrinkle51=1.-smoothstep(.004,.023,abs(arc51));
      float ridge51=1.-smoothstep(.002,.017,abs(arc51+.021));
      diffuseColor.rgb*=1.+fanMask51*(.52*ridge51-wrinkle51);
      relief+=.00095*fanMask51*(.37*ridge51-wrinkle51);
      // Satin highlight above the cheek; avoid the tip and tear duct.
      vec2 high51=(vec2(cheek.x,vSculpt.y)-vec2(.796,-.321))*vec2(3.67,7.88);
      float gleam51=clear45*facial*max(0.,1.-dot(high51,high51));
      roughnessFactor-=.068*gleam51;
      // Break up the transition from the warm cheek to the cooler
      // lower orbit with the existing mip-filtered skin pigment.
      float resolve53=clear45*facial;
      // Soft tissue below the lower lip and the two philtral columns.
      // Keep micro-relief in sculpt coordinates and filter by pixel span.
      vec2 chin74=vec2(cheek.x,vSculpt.y+.994)*vec2(3.21,17.);
      float pocket74=resolve53*max(0.,1.-dot(chin74,chin74));
      vec2 lip74=vec2(cheek.x-.092+.112*(vSculpt.y+.599),vSculpt.y+.597)*vec2(23.,8.4);
      float arch74=resolve53*max(0.,1.-dot(lip74,lip74));
      diffuseColor.rgb*=1.+vec3(.079,.065,.051)*arch74-vec3(.117,.157,.139)*pocket74;
      roughnessFactor+=.045*pocket74-.044*arch74;
      vec2 eye53=(vec2(cheek.x,vSculpt.y)-vec2(.495,-.138))*vec2(3.21,10.26);
      float trough53=resolve53*max(0.,1.-dot(eye53,eye53));
      vec2 ridge53=vec2(cheek.x-.751,vSculpt.y+.412-.346*(cheek.x-.7));
      ridge53*=vec2(2.84,5.74);
      float capillary53=resolve53*max(0.,1.-dot(ridge53,ridge53))*(.64+.65*blot.r);
      float warmth53=capillary53*(.65+.68*tone20.g);
      float stipple53=smoothstep(.72,.961,pr.g+.18*blot.b);
      diffuseColor.rgb*=1.+warmth53*vec3(.059,-.023,-.01)
        -trough53*vec3(.146,.159,.059)-.119*stipple53*capillary53;
      roughnessFactor+=.061*trough53-.038*capillary53;
      diffuseColor.rgb*=1.+gleam51*vec3(.112,.127,.144);
     }
     relief-=.000053*minute45;
     roughnessFactor-=.062*nose45+.039*flush26+.026*orbital;
     soft45=.23+.37*flush26+.26*warmth30+.17*orbital;
     float centerFace=facial*exp(-9.*cheek.x*cheek.x-2.*cheek.y*cheek.y);
     roughnessFactor=clamp(roughnessFactor+.038-.053*centerFace-.197*sheen+pr.y*.087-.042+blot.r*.082,.28,.855);
     relief+=(pore*(.000082+.000106*age)+blot.r*.00018)*(1.-battle39);
     // Keep the eye sockets, the cheek planes and underside of the jaw
     // readable when the face shrinks to just a handful of pixels.
     float jaw39=smoothstep(.83,1.51,-vSculpt.y);
     diffuseColor.rgb*=1.-.18*jaw39+.082*flush26+.032*bridge28;
     // Soft contact under the lower lip and a warm chin plane behind it.
     vec2 chin40=vec2(cheek.x*2.7,(vSculpt.y+1.052+.428*cheek.x*cheek.x)*9.);
     float hollow40=facial*(1.-smoothstep(.0,1.02,dot(chin40,chin40)));
     diffuseColor.rgb*=1.-hollow40*(.198+.053*age);
     diffuseColor.rgb+=vec3(.018,.007,.004)*(jaw39-hollow40)*facial*flush26;
     // Blood perfusion appears at exertion. Lower the accumulated
     // saturation of the cheek under sunset or warm indoor light.
     float bloom62=facial*flush26*(1.-.53*heat);
     diffuseColor.rgb*=1.+bloom62*vec3(-.111,.176,.193);
     scatter39=(1.-.71*orbital*facial)*(1.-.84*jaw39)*(1.-.72*line);
    }else if(mode>9.5){
     float u=vLock.x+.014*sin(vLock.x*18.84956+vLock.y*4.)+.003*sin(vLock.y*20.);
     vec4 stria=texture2D(skinPattern,vec2(u*.298,vLock.y*.0083));
     float wave=sin(vLock.y*12.+vLock.x*25.13274);
     float clear44=1.-smoothstep(.011,.092,fwidth(vLock.x));
     float filament44=clear44*sin(119.381*u+stria.y*2.+3.81*vLock.y);
     float silk47=clear44*cos(81.68141*u+stria.a*1.6+7.61*vLock.y);
     float root47=1.-smoothstep(.011,.29,vLock.y);
     diffuseColor.rgb*=1.-.232*root47+.093*silk47;
     diffuseColor.rgb*=1.-vec3(.03,.07,.088)*(1.-smoothstep(.28,.99,vLock.y));
     float feather44=.5+.5*wave;
     // Break the ribbon into tapered fibres. Tint the tips in direct
     // proportion to the hair dye, so dark hair stays dark in shade.
     float comb51=clear44*(1.-smoothstep(.14,.46,abs(stria.b-.52)));
     float ends51=smoothstep(.27,.96,vLock.y);
     float fibre51=comb51*ends51*(.5+.5*silk47);
     diffuseColor.rgb*=1.+filament44*.14+feather44*.048+vec3(.251,.19,.127)*fibre51;
     float frostline=frost*smoothstep(.17,.61,vSculpt.y)*(1.-vLock.y)*stria.y;
     float strand21=.659+.413*smoothstep(.0,.37,vLock.y)-.176*smoothstep(.79,.99,vLock.y);
     diffuseColor.rgb*=max(.2,.662+stria.x*.624+wave*.041-wet*.182)*strand21;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.93,1.),frostline);
     roughnessFactor=clamp(vCoat.y+.043*wave+.141*stria.z+.012-.093*wet-.057*fibre51,.37,.83);
     relief=.000118*(stria.r-.5)+.00005*filament44+.000085*silk47;
    }else if(mode>8.5){
     float s=pow(abs(vLock.x-.5)*2.,2.);
     float lidShade=1.053-.43*s-.53*vLock.y*vLock.y;
     diffuseColor.rgb*=mix(vec3(.913,.928,.954),vec3(.833,.564,.492),s)*max(.206,lidShade);
     float red28=smoothstep(.32,.84,s)*(.071+.071*sin(vLock.x*11.+pr.g));
     diffuseColor.rgb*=vec3(1.,1.-red28,1.-red28);
     float meniscus30=(1.-smoothstep(.0,.118,vLock.y))*(1.-s);
     diffuseColor.rgb+=vec3(.093,.113,.139)*meniscus30;
     float film45=(1.-smoothstep(.04,.253,vLock.y))*(1.-s);
     diffuseColor.rgb*=1.-.131*smoothstep(.65,1.,vLock.y);
     diffuseColor.rgb+=vec3(.035,.044,.061)*film45;
     roughnessFactor=.278-.123*meniscus30;
    }else if(mode>7.5){
     float iris=texture2D(skinPattern,vec2(vLock.x*.253,vLock.y*.019)).b;
     float angle20=vLock.x*6.2831853;
     float resolve44=1.-smoothstep(.018,.089,fwidth(vLock.x));
     float sparkle20=.614-.281*sin(angle20);
     float vein20=.5+.5*cos(angle20*27.0+sin(angle20*31.)+vLock.y);
     diffuseColor.rgb*=.623+.818*iris+.28*vein20;
     diffuseColor.rgb*=.531+.66*sparkle20;
     float limbus=1.-smoothstep(.688,1.,vLock.y);
     diffuseColor.rgb*=.51+.624*limbus;
     float spoke26=.5+.5*cos(angle20*56.+iris*1.7);
     float limbal26=smoothstep(.3,.48,vLock.y)*(1.-smoothstep(.73,.923,vLock.y));
     diffuseColor.rgb*=1.+limbal26*resolve44*(.376*spoke26-.174);
     diffuseColor.rgb+=vec3(.068,.041,.016)*(1.-smoothstep(.11,.445,vLock.y));
     float caustic21=smoothstep(.51,.91,vLock.y)*max(0.,-sin(angle20));
     diffuseColor.rgb+=vec3(.053,.081,.099)*caustic21;
     // Golden collarette and a soft shadow from the upper lid.
     float crown30=abs(vLock.y-.632+.063*vein20+.032*iris);
     diffuseColor.rgb+=vec3(.093,.049,.008)*(1.-smoothstep(.0,.073,crown30));
     // Diffuse lower reflection from the curved tear film. Keep
     // the limbus dark where it passes under the upper eyelid.
     float lid42=sin(angle20)*vLock.y;
     diffuseColor.rgb*=1.-.428*smoothstep(.08,.817,lid42);
     diffuseColor.rgb+=vec3(.045,.061,.084)*smoothstep(.24,.85,-lid42)*limbus;
     // Reflected sky breaks over the upper arc of the cornea.
     float sky44=1.-smoothstep(.06,.232,abs(lid42-.458+.107*cos(angle20)));
     diffuseColor.rgb+=vec3(.018,.029,.048)*sky44*limbus;
     // The iris is behind a transparent cornea. Bending the sky band
     // radially and using the view normal keeps the moving reflection in
     // the same pass as the fibres and the dark limbal ring.
     float lace45=cos(17.*angle20+7.*vLock.y+2.7*iris);
     float rind45=1.-smoothstep(.037,.117,abs(vLock.y-.61-.023*lace45));
     diffuseColor.rgb*=.856+.127*rind45*resolve44;
     diffuseColor.rgb+=vec3(.064,.037,.014)*rind45*(1.-lid42)*resolve44;
     // Warm broken spokes, shadow cast by the upper lid, subdued
     // corneal reflection. Distant characters keep a single dark iris.
     float rays47=resolve44*cos(32.*angle20+3.1*iris+7.3*vLock.y);
     // The iris casts its strongest refracted light opposite the
     // upper-lid shadow. Retain the dark contour of the limbus.
     float crescent51=limbal26*(1.-smoothstep(-.73,.07,lid42));
     diffuseColor.rgb+=crescent51*(.31*diffuseColor.rgb+vec3(.039,.038,.024));
     float brow47=smoothstep(-.27,.64,lid42);
     diffuseColor.rgb*=1.-.272*brow47+.106*rays47*limbal26;
     diffuseColor.rgb+=vec3(.043,.029,.01)*max(0.,rays47)*rind45;
     // Refract the lower light through a shallow, irregular crypt ring.
     float crypt53=resolve44*limbal26*(1.-smoothstep(.043,.212,
       abs(vLock.y-.656+.072*lace45+.037*vein20)));
     diffuseColor.rgb+=crypt53*(.28+.57*vein20)*vec3(.158,.088,.023)*(1.-lid42);
     diffuseColor.rgb*=1.-.33*resolve44*smoothstep(.749,1.,vLock.y);
     float depth73=resolve44*limbal26*detail73;
     float threads73=sin(19.*angle20+lace45+4.*vLock.y+.4*vein20);
     diffuseColor.rgb*=1.+depth73*threads73*(.12-.06*brow47);
     iris45=limbus;
     roughnessFactor=.214;
    }
    `).replace("#include <metalnessmap_fragment>",`
    if(mode>7.5&&mode<9.5)diffuseColor.rgb*=mode>8.5?.838:.797;
    float metalnessFactor=vCoat.x;
    if(mode<7.5)totalEmissiveRadiance+=diffuseColor.rgb*mode;
    if(mode>11.5&&mode<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(.043,.021,.015);
   `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    float eyeCoat=step(7.5,mode)*(1.-step(9.5,mode));
    vec3 dp1=screenX45,dp2=screenY45;
    vec3 rt=cross(dp2,normal),rb=cross(normal,dp1);
    float det=dot(dp1,rt);
    vec3 grad=sign(det)*(dFdx(relief)*rt+dFdy(relief)*rb);
    normal=normalize(normal+grad/max(abs(det),1e-8));
    normal=normalize(mix(normal,vec3(0.,-.23,.9),eyeCoat*.42));
    // The catchlight moves with the cornea's world-to-view normal.
    float bead28=pow(clamp(dot(normal,normalize(vec3(-.26,.24,1.))),0.,1.),74.);
    totalEmissiveRadiance+=eyeCoat*bead28*vec3(.049,.081,.099);
    vec3 cover45=reflect(-normalize(vViewPosition),normal);
    float gloss45=smoothstep(.106,.374,cover45.y)*(1.-smoothstep(.56,.74,cover45.y));
    totalEmissiveRadiance+=iris45*gloss45*vec3(.055,.078,.115);
   `).replace("#include <opaque_fragment>",`
    // Warm bounce light, scaled by the actual skin dye, preserved across
    // complexions. Leave pupils, eyebrows and metallic earrings alone.
    float wrap39=1.-clamp(dot(normal,geometryViewDir),0.,1.);
    outgoingLight+=max(0.,scatter39)*diffuseColor.rgb*
      (vec3(.104,.066,.049)*(.5+battle39)+vec3(.143,.054,.03)*wrap39);
    // Directional wrap approximation. Only ears, cheeks and the nose
    // receive the warm backscatter. Fall off when the light points away.
    #if NUM_DIR_LIGHTS > 0
    // The glint moves with the curved cornea, never with the UV decal.
    // Balance it with a narrower, cooler reflection on the lower iris.
    if(eyeCoat>.01&&clear45>.01){
     vec3 key60=directionalLights[0].direction;
     float spot60=max(0.,dot(reflect(-geometryViewDir,normal),key60));
     float pin60=smoothstep(.932,.995,spot60);
     outgoingLight+=clear45*eyeCoat*pin60*pin60*min(vec3(.79),directionalLights[0].color*.46);
     outgoingLight+=iris45*clear45*smoothstep(-.04,.37,-normal.y)*vec3(.023,.039,.061);
    }
    if(soft45>0.){
     float light45=dot(normal,directionalLights[0].direction);
     // A thin layer of moisture on the skin, distinct from iris sheen.
     vec3 half73=geometryViewDir+directionalLights[0].direction;
     float layer73=dot(normal,half73)*inversesqrt(max(.0001,dot(half73,half73)));
     float film73=smoothstep(.871,.997,layer73)*clear45*soft45*(1.-frost)*detail73;
     outgoingLight+=film73*film73*(.031+.072*wet+.029*heat)*min(directionalLights[0].color,vec3(1.18))*vec3(1.,.89,.8);
     outgoingLight+=diffuseColor.rgb*vec3(.136,.032,.016)*heat*soft45*clear45*(.34+.66*wrap39);

     float rim45=max(0.,1.-abs(light45+.057)*1.69);
     float gain45=min(1.,dot(directionalLights[0].color,vec3(.31,.38,.16)));
     outgoingLight+=diffuseColor.rgb*rim45*soft45*gain45*vec3(.211,.111,.065);
     // Skin peach fuzz subtly brightens grazing angles. Key strength
     // drives it so the silhouette does not glow in shadow or at night.
     float under60=max(0.,-light45)*gain45*clear45*soft45;
     outgoingLight+=under60*diffuseColor.rgb*vec3(.167,.074,.061);
     // Broad oily highlight over the forehead, nose and cheekbone.
     // Use actual irradiance, so roofs and shadow maps attenuate it.
     vec3 key62=directionalLights[0].direction;
     float facing62=max(0.,dot(cover45,key62));
     float polish62=smoothstep(.618,.998,facing62);
     float oil62=clear45*polish62*polish62*(1.-roughnessFactor)*soft45;
     outgoingLight+=oil62*(.115+.12*wet)*min(vec3(1.),reflectedLight.directDiffuse);
     float peach47=wrap39*wrap39*clear45*soft45*gain45;
     outgoingLight+=peach47*(.49+.51*light45)*(vec3(.035,.026,.018)+.096*diffuseColor.rgb);
    }
    #endif
    // Soft shadow under locks or headbands. The forehead and chin
    // use local coordinates so the falloff follows faces at every angle.
    if(mode>11.5&&mode<12.5&&clear45>.01){
     vec2 local70=vec2(abs(vSculpt.x),vSculpt.y);
     float mask70=clear45*smoothstep(.25,.97,vSculpt.z);
     float brow70=1.-smoothstep(.06,.24,abs(local70.y-.045-.11*(local70.x-.52)));
     float socket70=brow70*(1.-smoothstep(.182,.386,abs(local70.x-.515)));
     float cheek70=(1.-smoothstep(.027,.325,abs(local70.y+.467-.39*(local70.x-.661))))*
        smoothstep(.47,.83,local70.x);
     float beard70=smoothstep(.886,1.44,-local70.y);
     float fringe70=smoothstep(.708,1.391,local70.y+.207*local70.x);
     outgoingLight*=vec3(1.)-mask70*(socket70*vec3(.181,.209,.198)+fringe70*.18+beard70*.067);
     outgoingLight+=mask70*cheek70*diffuseColor.rgb*vec3(.082,.043,.029)*(.57+.43*wet);
    }
    // A broad travelling highlight across the curved locks. Varying the
    // ribbon by strand breaks up the uniform reflection on the ponytail.
    if(mode>9.5&&mode<11.5){
     // A longitudinal split along the individual keratin fibres breaks
     // up plastic highlights without transparent cards or alpha sorting.
     float comb70=vLock.x*64.+1.78*vLock.y+.49*sin(11.*vLock.y+17.*vLock.x);
     float groove70=cos(3.141593*comb70)*.54+.46*sin(comb70*4.12+vLock.y);
     float strand70=clear45*smoothstep(.012,.19,vLock.y)*(1.-smoothstep(.89,.998,vLock.y));
     outgoingLight*=1.-.13*(1.-vLock.y)+.076*groove70*strand70;
     float band40=abs(normal.y-.39+.204*(vLock.y-.5)+.046*normal.x);
     float silk40=(1.-smoothstep(.028,.296,band40))*(1.-.41*vLock.y);
     float edge44=wrap39*wrap39*(1.-.62*battle39);
     outgoingLight+=silk40*(diffuseColor.rgb*.158+vec3(.017,.015,.013))*(1.+wet*.39);
     outgoingLight+=edge44*(diffuseColor.rgb*.123+vec3(.019,.017,.02));
     #if NUM_DIR_LIGHTS > 0
     if(clear45>.001){
      // Longitudinal lobe follows each swept lock, not the UV of the scalp.
      vec3 along45=axis45*inversesqrt(max(dot(axis45,axis45),1e-18));
      vec3 half45=normalize(geometryViewDir+directionalLights[0].direction);
      float azimuth45=dot(along45,half45);
      float fibre45=azimuth45+.151*dot(normal,half45);
      // Directional satin band broken at the parting, warm transmitted
      // light through the fine locks on the far contour of the hair.
      float back62=max(0.,-dot(geometryViewDir,directionalLights[0].direction));
      float fly62=wrap39*clear45*smoothstep(.44,.94,vLock.y);
      outgoingLight+=fly62*back62*(.014+.127*diffuseColor.rgb)*min(vec3(1.7),directionalLights[0].color);
      float primary45=pow(max(0.,1.-fibre45*fibre45),14.);
      float secondary45=pow(max(0.,1.-(azimuth45-.28)*(azimuth45-.28)),13.);
      float envelope45=clear45*(mode>10.5?1.:.48)*clamp(.24+dot(normal,directionalLights[0].direction),0.,1.)*
       smoothstep(.025,.31,vLock.y)*(1.-smoothstep(.86,1.,vLock.y));
      outgoingLight+=directionalLights[0].color*envelope45*
       (primary45*(vec3(.019,.016,.014)+diffuseColor.rgb*.124)*(1.+wet*.51)+secondary45*diffuseColor.rgb*.118);
     }
     #endif
    }
    ${Eh("screenX45","screenY45","1.-clamp(eyeCoat+iris45,0.,1.)")}
    #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"valdor-portrait70",e}var{sin:Gt,cos:hn,sqrt:g4,PI:Rn,exp:to,abs:tr,max:Oe,min:bi,pow:zr}=Math,Rc=Rn*2,mi=n=>Oe(0,bi(1,n)),nn=(n,t,e)=>n+(t-n)*e,An=n=>(n=mi(n),n*n*(3-2*n)),Wn=n=>n*n,Hd=["knight","ranger","arcane","shade"],eo=Array.from({length:11},(n,t)=>String(t*10)+"%"),t_={sex:["\u041C\u0443\u0436\u0441\u043A\u043E\u0439","\u0416\u0435\u043D\u0441\u043A\u0438\u0439"],hair:["\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F","\u0412\u043E\u043B\u043D\u044B","\u0414\u043B\u0438\u043D\u043D\u0430\u044F","\u0412\u044B\u0431\u0440\u0438\u0442\u044B\u0435 \u0432\u0438\u0441\u043A\u0438","\u0425\u0432\u043E\u0441\u0442","\u0411\u0435\u0437 \u0432\u043E\u043B\u043E\u0441"],beard:["\u041D\u0435\u0442","\u0429\u0435\u0442\u0438\u043D\u0430","\u041A\u043E\u0440\u043E\u0442\u043A\u0430\u044F","\u0414\u043B\u0438\u043D\u043D\u0430\u044F","\u0423\u0441\u044B"],skin:["\u0424\u0430\u0440\u0444\u043E\u0440","\u0421\u0432\u0435\u0442\u043B\u0430\u044F","\u041C\u0435\u0434\u043E\u0432\u0430\u044F","\u0417\u0430\u0433\u043E\u0440\u0435\u043B\u0430\u044F","\u0411\u0440\u043E\u043D\u0437\u043E\u0432\u0430\u044F","\u0422\u0451\u043C\u043D\u0430\u044F"],tint:["\u0427\u0451\u0440\u043D\u044B\u0439","\u041A\u0430\u0448\u0442\u0430\u043D","\u0420\u044B\u0436\u0438\u0439","\u0420\u0443\u0441\u044B\u0439","\u0417\u043E\u043B\u043E\u0442\u043E","\u0421\u0435\u0434\u043E\u0439","\u041B\u0443\u043D\u043D\u044B\u0439","\u0412\u0438\u0448\u043D\u044F"],eyes:["\u041D\u0435\u0431\u0435\u0441\u043D\u044B\u0435","\u0417\u0435\u043B\u0451\u043D\u044B\u0435","\u042F\u043D\u0442\u0430\u0440\u043D\u044B\u0435","\u041A\u0430\u0440\u0438\u0435","\u0421\u0442\u0430\u043B\u044C\u043D\u044B\u0435","\u041B\u0438\u043B\u043E\u0432\u044B\u0435","\u0411\u0438\u0440\u044E\u0437\u043E\u0432\u044B\u0435"],scar:["\u041D\u0435\u0442","\u0411\u0440\u043E\u0432\u044C","\u0429\u0435\u043A\u0430","\u0414\u0432\u0430 \u043F\u043E\u0440\u0435\u0437\u0430"],ink:["\u041D\u0435\u0442","\u0413\u0440\u043E\u043C","\u041B\u0443\u043D\u0430","\u0421\u0442\u0440\u0435\u043B\u0430"],helmet:["\u0421\u043A\u0440\u044B\u0442","\u041D\u0430\u0434\u0435\u0442"],height:eo,build:eo,muscle:eo,shoulder:eo,age:eo.map((n,t)=>String(20+t*5)),jaw:eo,nose:eo,eyeSize:eo,faceShape:eo,lips:eo,cheekbone:eo},Gd=[[0,0,2,2,3,0,1,0,0],[1,4,0,1,2,1,0,0,0],[0,2,3,2,5,5,0,0,0],[1,3,0,3,0,3,0,0,0]];for(let n=0;n<4;n++)Gd[n].push(5,5,5,5,[4,2,8,3][n],[7,4,4,3][n],[6,4,7,5][n],[6,8,6,6][n],[6,5,4,6][n],[5,7,5,4][n],[7,6,7,8][n]);var e_=Object.keys(t_),n_={},i_={};function V0(n){let t=Gd[Hd.indexOf(n)]||Gd[0];return Object.fromEntries(e_.map((e,i)=>[e,t[i]]))}function Wd(n){return(i_[n]||0)+(n==="guide"?0:q2())}function Xd(n){return{...n_[n]||V0(n)}}var s_=[16240310,15051920,13471856,11824720,8408379,5714215],r_=[1512481,5712149,11485976,6370072,11960897,10855588,12040127,10164285],Od=[6789566,4952941,9724211,7356713,5005416,7362432,3528699],is=n=>new ze(n),sn=(n,t=.68,e=0,i=0)=>[n instanceof ze?n:is(n),e,t,i],Na=sn(16761698,.3,.71),o_=sn(3478562),Bd=sn(16777215,.19,.01,.77),Rh=(n,t,e)=>new yt(n,t,e);function Vd(n=!1){let t=[],e=[],i=[],s=[],r=[],o=[],a=Rh(0,0,0);function c(p,g,b){let v=t.length/3,m=p+1;o.push({u:p,v:g,n:v});for(let x=0;x<=g;x++)for(let w=0;w<=p;w++){let[_,A,E,M,L=1]=b(w/p,x/g,w,x),F=M[0];if(r.push(w/p,x/g),t.push(_,A,E),e.push(L*F.r,L*F.g,L*F.b),i.push(M[1],M[2],M[3]),w*x){let u=v+w+x*m;s.push(u-m-1,u-m,u,u-m-1,u,u-1)}}}function l(p,g,b,v,m,x=m,w=m,_=9){n&&(_=bi(_,5)),c(_,Oe(3,_>>1),(A,E)=>{let M=Rc*A,L=Rn*(E-.5);return[g+m*Gt(M)*hn(L),b+x*Gt(L),v+w*hn(M)*hn(L),p]})}function h(p,g,b=8,v=.76,m=null,x=3){if(n){if(g.every(L=>L[3]<.012))return;b=bi(b,5),x=1}let w=g.length-1,_=[],A=[];for(let L=0;L<=w*x;L++){let F=bi(w-1,Math.floor(L/x)),u=L/x-F,y=g[Oe(0,F-1)],C=g[F],S=g[F+1],P=g[bi(w,F+2)],N=C.map((k,I)=>k+.5*u*(S[I]-y[I]+u*(2*y[I]-5*k+4*S[I]-P[I]+u*(3*(k-S[I])+P[I]-y[I]))));_.push(Rh(...N)),A.push(Oe(2e-4,N[3]))}let E=Rh(0,0,1),M=Rh(1,0,0);c(b,w*x,(L,F,u,y)=>{if(!u){let k=a.subVectors(_[bi(y+1,_.length-1)],_[Oe(y-1,0)]).normalize();tr(k.dot(E))>.99&&E.set(1,0,0),M.crossVectors(k,E).normalize(),E.crossVectors(M,k).normalize()}let C=_[y],S=A[y],P=S*Gt(Rc*L),N=S*hn(Rc*L)*v;return[C.x+P*M.x+N*E.x,C.y+P*M.y+N*E.y,C.z+P*M.z+N*E.z,m&&(u===1||u===b-2)?m:p,.73+.27*Gt(Rn*F)]})}function f(p,g){let b=new ii;for(let[m,x]of[["position",t],["color",e],["finish",i]])b.setAttribute(m,new rn(x,3));if(b.setAttribute("uv",new rn(r,2)),b.setIndex(s),b.computeVertexNormals(),p==="portrait"){let w=function(L,F,u,y){let C=Math.sqrt(F*F+u*u+y*y);C>1e-6&&(m[L]=F/C,m[L+1]=u/C,m[L+2]=y/C)},m=b.attributes.normal.array,x=b.attributes.position.array;for(let{n:L,u:F,v:u}of o)if(!(F<4))for(let y=0;y<=u;y++){let C=3*(L+y*(F+1)),S=C+F*3;Wn(x[C]-x[S])+Wn(x[C+1]-x[S+1])+Wn(x[C+2]-x[S+2])>1e-10||(w(C,m[C]+m[S],m[C+1]+m[S+1],m[C+2]+m[S+2]),m[S]=m[C],m[S+1]=m[C+1],m[S+2]=m[C+2])}let{u:_,v:A}=o[0],E=(_+1)*3,M=m.slice(0,E*(A+1));for(let L=1;L<A;L++)for(let F=1;F<_;F++){let u=L*E+3*F;if(x[u+2]<.1)continue;let y=0,C=0,S=0;for(let N=-1;N<=1;N++)for(let k=-1;k<=1;k++){let I=u+N*E+k*3,T=(N===0?2:1)*(k===0?2:1);y+=M[I]*T,C+=M[I+1]*T,S+=M[I+2]*T}let P=tr(x[u])<.31&&x[u+1]<-.39&&x[u+1]>-.74?13:2;w(u,y+P*M[u],C+P*M[u+1],S+P*M[u+2])}}b.userData.patches=o;let v=new Cn(b,g);return v.name=p,v.castShadow=!0,v.receiveShadow=!0,v}function d(){let p=t.length;return()=>{for(let g=p;g<t.length;g+=3){let b=tr(t[g]),v=t[g+1],m=t[g+2],x=An((b-.48)/.7)*An((-v-.69)/.73),w=An((1.12-m)/.79);t[g]*=1-x*(.067+.021*w),t[g+1]+=x*(.152+.063*w);let _=1-.19*w-.116*An((-v-1.11)/.7);e[g]*=_,e[g+1]*=_,e[g+2]*=_}}}return{ball:l,quad:c,lock:h,mesh:f,jawline:d}}function B0(n,t){let e=Math.max(1,n.findIndex(f=>f[0]>=t)),i=t>n[n.length-1][0]?n.length-1:e,s=n[Oe(0,i-2)],r=n[i-1],o=n[i],a=n[bi(n.length-1,i+1)],c=o[0]-r[0],l=mi((t-r[0])/c),h=An(l);return[1,2,3].map(f=>nn(r[f],o[f],h)+(1-l)*l*c*((1-l)*(o[f]-s[f])/(o[0]-s[0])-l*(a[f]-r[f])/(a[0]-r[0])))}function a_(n,t,e,i){let{ball:s,quad:r,lock:o,mesh:a,jawline:c}=Vd(!!i),l=t.sex===1,h=n==="arcane",f=n==="shade",d=n==="ranger",p=n==="guide",g=n==="knight",b=t.age/10,v=(t.jaw-5)/5,m=(t.nose-5)/5,x=1+(t.lips-5)*.069,w=(t.cheekbone-5)*.015,_=1+.031*(t.eyeSize-5),A=(l?f?.911:.895:g?.976:f?.928:.944)*(1+.015*(t.faceShape-5)),E=i?i.champion:Ca(n),M=is(s_[t.skin]),L=M.clone().lerp(is(10045245),.296),F=is(r_[t.tint]);g&&t.tint===3&&F.multiply(new ze(.55,.65,.76));let u=sn(M,.637,0,12),y=sn(M.clone().lerp(L,.6),.69,0,12),C=sn(F,.532,0,11),S=sn(F.clone().multiplyScalar(1.38).lerp(is(16767115),.017),.51,0,11),P=sn(F.clone().multiplyScalar(.52).lerp(is(5650988),.27),.53,0,14),N=sn(F.clone().multiplyScalar(.24),.59,0,11),k=sn(M.clone().multiplyScalar(.34)),I=sn(M.clone().lerp(is(l?10236477:9451329),l?.783:.602),.59,0,13),T=sn(E?.gem||[3974911,1298830,14308607,15602491][Hd.indexOf(n)]||16763136,.23,.11,.52),G=[[-1.666,.025,.02,.767],[-1.576,(l?.414:g?.561:.488)+.1*v,.499,.762],[-1.393,(l?.781:g?.978:.861)+.129*v,.847,.468],[-1.08,(l?1.048:g?1.158:1.101)+.112*v,1.091,.262],[-.829,(f&&l?1.214:1.204)+.068*v,1.296,.057],[-.562,l?1.266:1.261,1.376,-.023],[-.294,(l?1.277:1.298)+w*.426,1.427,-.065],[.115,1.298,1.462,-.093],[.552,1.309,1.513,-.096],[1.028,1.302,1.421,-.106],[1.32,1.172,1.276,-.124],[1.68,.862,.936,-.178],[1.891,.39,.45,-.211],[1.947,.017,.02,-.21]],B=(R,H)=>to(-R*R-H*H),W=(R,H)=>R-.32+.53*(H+.66)-.04*Math.sin(6*(H+.6)),X=(R,H)=>B((R-(l?.133:.156)-.017*m)*17,(H+.703-(R-.165)*.18)*39);function q(R,H){let j=tr(R),Y=(l?.217:.282)+.039*m,V=B((j-.919)*5.31,(H+.737)*3.95),Q=B((j-.55)*3.18,(H+.027)*5.5),et=B(R/((l?.13:.158)-.062*H+.018*m),(H+.306)*1.71),ht=B((j-.527)*4.41,(H+.196+.07*(j-.6))*14.8),mt=B((j-.531)*4.11,(H+.181)*11.83),Ct=B((j-.536)*3.94,(H-.251+.096*(j-.5))*9.91),ft=B((j-.391)*5.31,(H+1.329+.27*j)*6.92),Rt=B((j-.998)*5.64,(H-.235)*3.87),Lt=B((j-.396)*5.9,(H+.17+.163*(j-.361))*15.2),Ft=B((j-.565)*4.53,(H-.116-.128*(j-.45))*18.31),ge=B((j-.829)*4.34,(H+.366-.36*(j-.795))*6.43),$t=B((j-.807)*4.05,(H+1.092+.341*(j-.776))*6.13),Ot=B((j-.203-.017*m)*13,(H+.637-.22*(j-.199))*17),kt=B((j-.416)*3.8,(H-.227-.226*(j-.411))*8.6),se=B((j-.754)*3.53,(H+.341-.38*(j-.711))*6.69),Kt=B((j-.799)*4.74,(H+.75-.609*(j-.808))*4.26),We=B((j-.177)*5.08,(H+1.393+.133*(j-.18))*7.22),on=B((j-.502)*3.42,(H+.186-.12*(j-.5))*7.74),Xe=B(R*4.74,(H+.085)*3.97),di=B((j-.624)*3.01,(H+.748-.31*(j-.64))*3.52);return Y*et-(l?.029:.018)*Xe+.028*on+(l?f?.087:.068:h?.013:.024)*di+(l?.019:.051)*B((j-.658)*2.52,(H+.668-.21*(j-.6))*2.72)+.021*B((j-.41)*6.54,(H+.88)*6.52)+.012*Gt(R*3.47)*B((j-.522)*2.1,(H+.3)*2.11)+(.031+.012*m)*Ot-(.016+.009*b)*B((j-.302)*17,(H+.648-.2*(j-.294))*14)+(l?.022:h?.061:.049)*kt-(l?.011:.022)*Q+(l?f?.004:.011:g?.019:.012)*se-(l?.002:.014)*Kt+(g?.044:h?.027:.012)*We-.017*B((j-.366)*9.7,(H+1.193)*12.4)+.042*B(R*7.7,(H+.438)*5.6)-.025*B(R*8.01,(H+.092)*11.8)-.018*B((j-.207)*15,(H+.784+.37*(j-.131))*19)+.013*B((j-.38)*11.1,(H+.947+.14*(j-.411))*14)-.021*B((j-.146)*19,(H-.266-.18*(j-.146))*7.2)-(.008+.011*b)*Lt-.018*Ft+(l?.009:f?.035:.018)*ge+(g?.021:f?.014:h?.012:.006)*$t+(.008+.011*b)*mt+(g?.049:h?.036:.021)*Ct+.014*R*B((j-.66)*4.04,(H+.405)*5.431)+(g?.027:f?.019:.005)*ft-(h?.059:f?.031:.014)*Rt-.012*B((j-.308)*21,(H+.279)*17.21)+.016*B(R*19,(H+.642)*18.4)+((l?.165:.185)+m*.041)*B(R/(.182+.024*m),(H+.563-.021*j)*6.66)+((l?.116:.14)+m*.021)*B((j-(l?.194:.215)-.02*m)*12.6,(H+.636)*12.1)+.102*B(R*9.13,(H+.676)*11)-.014*X(j,H)-.019*B((j-.296)*19,(H+.68+(j-.25)*.37)*11)+((l?.016:.031)+w*.216)*B((j-.754)*3.1,(H+.369-.26*(j-.754))*3.97)+.01*B((j-.431)*5.18,(H+.489)*4.754)-(l?.012:.018)*V-(l?.013:.025)*B((j-.679)*4.09,(H+.914)*4.735)+.071*B(R*2.7,(H+.953)*4.37)+.045*B(R*2.18,(H+.806)*5.47)-(.01+.012*b)*B(W(j,H)*22,(H+.884)*4.125)+.018*B((j-.073)*34,(H+.804)*12.124)-.011*B(R*32,(H+.841)*14)+((l?.084:.128)+.027*v)*B(R*(2.88-.36*v),(H+1.419)*6.89)-.018*B(R*3.86,(H+1.208)*13)-.013*B(R*21,(H+1.417)*12)*(g?1:.27)+.021*B(R*4.29,(H+1.077)*13)-.019*B((j-.417)*19,(H+1.012)*17)+.033*B((j-.411)*5.8,(H+.776)*6.233)+.019*B((j-.969)*4.65,(H+.258-.27*(j-.817))*5.24)-(l?.004:.01)*B((j-.721)*4.86,(H+.55+1.03*(j-.724))*7.84)+(h?.034:f?.024:.008)*B(R*7,(H+.303)*5)+(g?.028:.014)*B((j-.187)*11,(H-.21)*6)+.016*B((j-.263)*13,(H+.765)*12)-.011*b*B((j-.152)*52,(H-.36)*8)-.019*B((j-.421)*18,(H+1.008)*14)-(.091+.013*b)*Q+(.016+.012*b)*ht+(l?.069:.106)*B((j-.428)*2.65,(H-.225-.091*(j-.428))*7.821)+.062*B(R*4.18,(H-.177)*6.5)}function O(R,H){let[j,Y,V]=B0(G,H);return V+Y*zr(Oe(0,1-Wn(R/(j*A))),.443)+q(R,H)}r(i?52:172,i?38:112,(R,H)=>{let j=nn(-1.666,1.947,H),Y=Rc*(R-.5),[V,Q,et]=B0(G,j),ht=V*A*Gt(Y),mt=hn(Y),Ct=mt>0,ft=tr(ht),Rt=M.clone(),Lt=.976;if(Ct){let ge=(l?.36:.291)*B((ft-.762)*2.353,(j+.451)*3.292)+.42*B(ht*4.04,(j+.603)*7)+.21*B((ft-.51)*4.01,(j+.045)*8);Rt.lerp(L,ge);let $t=B((ft-.228-.017*m)*13,(j+.682-.33*(ft-.198))*18),Ot=B((ft-.249)*11.52,(j+.131+.24*(ft-.25))*7.3),kt=B((ft-.75)*4.2,(j+.63-.47*(ft-.75))*4.04);Lt-=.201*$t+.079*Ot+.039*kt+.153*B((ft-.473)*13,(j+1.013)*10),Lt+=.085*B((ft-.175)*10,(j+.532-.283*(ft-.187))*15)+.084*B((ft-.218)*5,(j+1.396)*6.7)+.073*B((ft-.431)*5,(j-.379)*6.7),Rt.g*=1-.073*kt-.037*$t,Rt.b*=1-.068*kt,Lt-=.375*B((ft-.539)*2.387,(j-.072)*5.117)+.151*B((ft-.457)*2.787,(j-.215-.197*(ft-.457))*9.1)+.166*B((ft-.249)*9,(j+.413)*4)+.177*B((ft-.471)*16,(j+1.021)*12)+.082*B((ft-.878)*3.72,(j+.621-.28*ft)*4.29)+.208*B((ft-1.11)*4.62,(j-.48)*2.77)+.358*B(ht*4.7,(j+.721)*14.4)+.228*B(ht*3.31,(j+1.19)*15),Lt-=.65*X(ft,j)+.141*B((ft-.302)*22,(j+.654)*15),Lt-=b*.16*B(W(ft,j)*26,(j+.91)*4.434)+.133*b*B((ft-.537)*4.1,(j+.237)*18);let se=B((ft-.734)*2.87,(j+.454)*5.2)+.55*B(ft*5.37,(j+.565)*9);Rt.r+=.031*se*M.r,Rt.g*=1-.039*se,Lt-=.128*B(ht*3.71,(j+1.155)*19)+.083*b*B((ft-.339)*7.5,(j+.716)*8),Lt+=(l?.061:.139)*B((ft-.776)*5.32,(j+.219-.12*(ft-.776))*7.5)+.083*B((ft-.368)*4.29,(j-.528)*4.35)+.14*B(ht*7,(j+.395)*4.5)+.023*B((ft-.803)*6.3,(j+.27)*7.3);let We=1.09-.453*An((ft-.861)*2.65)+.062*Gt(6.7*ht),on=t.hair===5?0:An((j-We+.274)*3.45),Xe=B((ft-1.11)*4.4,(j-.23)*2.39);if(Lt-=.119*on+.068*Xe,Rt.g*=1-.031*on,Rt.b*=1-.082*on,t.beard&&t.beard!==4){let di=An((-j-.651+zr(ft,2.4)*.326)*5.322)*An((ft-.41)*6.4+(-j-1.021)*5.4),Ge=Gt(23*ht+71*j)*hn(41*j);Rt.lerp(F,(t.beard===1?.336+.081*Ge:.779+.103*Ge)*di)}}let Ft=Ct?Oe(.036,Lt)*(.98-(t.hair===5?.08:.36)*An((j-.735)*2.2+.63*ft*ft)):1;return[ht,j,et+Q*(Ct?zr(mt,.886):mt)+(Ct?q(ht,j):0),sn(Rt,.657,0,12),Ft]});let J=(R,H,j=.018,Y=.014)=>o(R,H.map(([V,Q,et=1])=>[V,Q,O(V,Q)+Y,j*et]),6,.46,null,3),nt=sn(M.clone().multiplyScalar(.549),.729,0,12),ot=sn(M.clone().multiplyScalar(.803),.692,0,12);for(let R of[-1,1]){let H=R*1.335*A,j=(l?.133:.156)+.017*m;J(nt,[[R*(j-.066),-.717,.03],[R*j,-.695,.86],[R*(j+.059),-.691,.87],[R*(j+.092),-.674,.19]],.009,.003),J(ot,[[R*.239,-.748,.02],[R*.298,-.697,.68],[R*.316,-.631,.84],[R*.28,-.567,.07]],.007,.003);let Y=sn(M.clone().lerp(L,.26).multiplyScalar(.82),.57,0,12);if(J(Y,[[R*.34,-.169,.04],[R*.541,-.196,.83],[R*.723,-.167,.89],[R*.916,-.067,.03]],.004,.003),J(sn(M.clone().multiplyScalar(1.11),.479,0,12),[[R*.41,-.196,.04],[R*.601,-.215,.71],[R*.776,-.166,.01]],.003,.003),o(y,[[H+R*.036,-.516,.127,.006],[H+R*.082,-.349,.142,.037],[H+R*.051,-.192,.134,.023],[H-R*.016,-.189,.109,.009]],5),t.hair!==5)for(let et=0;et<8;et++){let ht=R*A*(1.089+.012*et),mt=.433-.073*et+.041*hn(et*.88),Ct=(ft,Rt,Lt)=>[ht+R*ft,Rt,O(ht+R*ft,Rt)+.005,Lt];o(et%3?P:S,[Ct(.022,mt+.1,.002),Ct(.006,mt+.034,.006),Ct(.015,mt-.052,4e-4)],4,.48,null,2)}s(u,H,-.311,-.077,.203,.403,.15,18),s(y,H,-.316,.012,.142,.263,.096,14),o(u,[[R*1.215,-.512,.062,.032],[H,-.528,.116,.048],[R*1.423*A,-.269,.115,.045],[R*1.389*A,-.132,.119,.012]],7),(d||p)&&(o(y,[[R*1.332*A,-.44,-.023,.081],[R*1.529*A,-.121,-.102,.202],[R*1.75*A,.026,-.267,.128],[R*1.985*A,.269,-.393,.002]],12,.55),o(u,[[R*1.325*A,-.471,.053,.027],[R*1.55*A,-.112,.031,.072],[R*1.76*A,.125,-.141,.053],[R*1.985*A,.269,-.39,.002]],10));let V=R*1.334*A;(l||h||f)&&(s(Na,V,-.645,.066,.059,.059,.066),o(Na,[[V,-.648,.09,.014],[V,-.756,.154,.014],[V,-.873,.12,.018]]),s(T,V,-.883,.138,.047,.115,.044,7),s(Bd,V-.013,-.837,.179,.013));let Q=(l?.139:.161)+.018*m;if(J(sn(is(4926241)),[[R*(Q-.068),-.707,.14],[R*(Q-.026),-.695,.89],[R*(Q+.017),-.691,.87],[R*(Q+.057),-.702,.28]],.024,.016),J(ot,[[R*.235,-.726,.1],[R*.291,-.694],[R*.303,-.662],[R*.306,-.61,.1]],.009,.008),d||p)for(let et=0;et<42;et++){let ht=R*(.096+.021*et+.055*Gt(et*2.95)),mt=-.314-.095*hn(et*24)-.069*et/31+.064*Gt(et+14),Ct=.003+et%3*.003;s(et%3===0?k:nt,ht,mt,O(ht,mt)+.005,Ct,Ct,.006,5)}if(b>.27){for(let et=0;et<3;et++){let ht=.026-et*.092;J(et===1?nt:ot,[[R*.763,-.036,.1],[R*.901,-.028+ht,.813],[R*1.024,-.024+1.65*ht,.13]],.005*b,.002)}for(let et=0;et<2;et++)J(ot,[[R*.359,-.136-.037*et,.1],[R*.527,-.143-.051*et,.9],[R*.799,-.127-.043*et,.04]],.004*b,.003)}b>.62&&(J(ot,[[.102*R,.146,.1],[.148*R,.338],[.138*R,.468,.17],[.181*R,.544,.01]],.012*b,.006),J(ot,[[.342*R,-.736,.07],[.437*R,-.88],[.496*R,-1.021,.39],[.501*R,-1.157,.01]],.012*b,.005))}if(b>.53)for(let R=0;R<3;R++){let H=.451+R*.088;J(ot,[[-.68,H+.058,.13],[-.373,H-.006],[0,H+.031],[.294,H+.011],[.685,H+.049,.05]],.006*b,.002)}let vt=R=>{J(sn(M.clone().lerp(is(8333086),.39)),R,.019,.016),J(sn(M.clone().multiplyScalar(1.35)),R.map(([H,j,Y])=>[H+.017,j,Y]),.008,.014)};if(t.scar===1&&(vt([[-.98,.784,.06],[-.799,.41],[-.714,.146,.4]]),vt([[-.55,-.176,.6],[-.416,-.432],[-.345,-.623,.12]])),t.scar===2&&vt([[1.1,-.178,.12],[.919,-.484],[.715,-.721,.68],[.56,-.92,.1]]),t.scar===3)for(let R=0;R<2;R++)vt([[.754+R*.13,-.241,.1],[.667+R*.12,-.454],[.441+R*.14,-.739,.09]]);let gt=sn(is(1124415).lerp(is(3158854),.21));if(t.ink===1&&J(gt,[[.667,-.243,.1],[.955,-.413],[.735,-.532,.8],[.839,-.582,.8],[.604,-.873,.07]],.042,.045),t.ink===2){let R=t.beard===2||t.beard===3?.168:0;J(gt,[[-.926,-.304+R,.1],[-.993,-.473+R],[-.871,-.631+R],[-.669,-.563+R,.1]],.028,.021),s(T,-.847,-.443+R,O(-.847,-.443+R)+.028,.051,.062,.032)}if(t.ink===3)for(let R of[-1,1])for(let H=0;H<2;H++)J(gt,[[R*.47,-.254-H*.16,.08],[R*.842,-.441-H*.16],[R*1.13,-.234-H*.16,.11]],.03);let Mt=t.hair,Zt=Mt===0,ee=Mt===2||Mt===1||Mt===4,rt=Mt===3,ke=2173,Ht=()=>(ke=Math.imul(ke,1664525)+1013904223>>>0)/4294967296,ne=[.54,.744,.948,1.128,1.329].map(R=>sn(F.clone().multiplyScalar(R),.561,0,11)),bt=(R,H=7,j=.619,Y=3,V=ne[Math.floor(ne.length*Ht())])=>o(V,R,H,j,null,Y);if(Mt!==5){let R=sn(F.clone().multiplyScalar(.69),.66,0,11),H=Y=>{let V=tr(Math.atan2(Gt(Y),hn(Y)));return 1.151+.062*Gt(V*6.97)+.056*Gt(Y*5.27)-.116*B((Gt(Y)-.084)*6,0)-.57*An((V-.51)/.63)-.576*An((V-1.071)/.228)+.18*An((V-1.32)/.21)-1.09*An((V-1.6)/1.44)+.0095*Gt(Y*22)+.004*hn(Y*13)},j=(Y,V,Q=0)=>{let[et,ht,mt]=B0(G,V),Ct=(et+.048+Q)*A*Gt(Y),ft=hn(Y);return[Ct,V,mt+(ht+.048+Q)*(ft>0?zr(ft,.886):ft)+(ft>0?q(Ct,V):0)]};if(r(i?35:141,i?12:26,(Y,V)=>{let Q=Rc*Y,et=nn(H(Q)-.026+.009*Gt(Q*22),1.947,V),[ht,mt,Ct]=j(Q,et,.058*Gt(Rn*V));return[ht,mt+V*.085,Ct,R,.76+.24*V]}),ee)for(let Y=0;Y<13;Y++){let V=Y/12-.5,Q=V*.98,et=.073*Gt(11*V),ht=.031*hn(Y*2.7);bt([[Q*.62,1.29,1.008,.051],[Q*.87,1.64+.052*et,1.043,.164],[Q+et,1.917-.577*Q*Q+ht,.673,.163],[Q-.09+et,2.053-.533*Q*Q+ht,.146,.175],[Q-.168,1.994-.51*Q*Q+ht,-.381,.164],[Q*.71-.225,1.806-.38*Q*Q,-.817,.119],[Q*.55-.199,1.483,-1.03,.003]],7,.686,3,ne[(Y*3+1)%5])}for(let Y=0;Y<52;Y++){let V=1.181+(Rc-2.362)*Y/51,Q=Gt(V),et=hn(V),ht=Zt?.537:rt?.29:ee&&Mt!==4?1.56:1.04,mt=Mt===3?.435:1,Ct=ht*(1+.217*Gt(Y*3+.4)),ft=Ht()-.5,Rt=H(V),Lt=j(V,1.65),Ft=j(V,1.344,.032),ge=j(V,nn(1.33,Rt,.66),.056),$t=j(V,Rt+.053,.005),Ot=Mt===4?[Q*.512,.739,-1.672]:[$t[0]*.987+ft*.18,Rt-(.216-.073*et)*Ct,$t[2]-.086+et*.042];bt([[...Lt,.009],[...Ft,.176],[...ge,.147*mt],[...$t,.092*mt],[...Ot,.001]],7,.52)}for(let Y=0;Y<53;Y++){let V=-1.161+2.322*(Y+Ht()*.87)/52,Q=H(V),et=tr(V),ht=Math.sign(V),mt=An((et-.55)/.54),Ct=Ht()-.5,ft=Gt(11*V+.21*ht),Rt=hn(V*7.1+.4),Lt=(Zt?.36:rt?-.392:0)+Ct*.23+.074*Rt,Ft=ee?ht*(.192+.211*(1-mt)+.111*Rt):Lt,ge=j(V,Q-.079+.089*Ht(),-.026),$t=j(V+.095*Ft,Q+.108+.031*ft,.019+.009*Rt),Ot=j(V+.51*Ft,nn(Q,1.71,.56)+.067*ft,.151+Ht()*.088+.053*Rt),kt=1.912-.414*mt+.096*Ct,se=j(V+1.01*Ft,Math.min(1.81,kt-.099-.151*Wn(et)),.159+.064*ft),Kt=rt?-.19:Zt?.187:ht*ee*.169,We=Gt(V)*(1.411*A)+(ee?Kt*.412:Kt),on=[We*.889,2.091-.456*Wn(We/1.351)-.066*mt+.049*Ct+.043*ft,.279-mt*.186+.143*Rt],Xe=[We*.814,1.949-.526*Wn(We/1.36)-.055*mt+.021*Gt(Y),-.498-.343*mt+.097*Ct],di=[We*.726,1.442-.478*mt+.19*Ct,-1.181-.104*mt],Ge=.093+Ht()*.052+.018*ft,En=[[...ge,.002],[...$t,.035],[...Ot,Ge*.869],[...se,Ge],[...on,Ge*1.231],[...Xe,Ge],[...di,.002]],oi=(.7+.3*hn(6*V))*(1-mt),Hn=(Zt?.141:rt?.036:Mt===4?.109:.071)*oi,Gn=(Zt?.158:rt?-.221:.109*ht)*oi;for(let yn=1;yn<6;yn++){let $n=yn/6,Xi=Gt(Rn*$n);En[yn][0]+=1.18*Gn*Xi+.055*Gt(V*8+$n*5.7)+.043*Gt(Rn*2*$n+V*5.8)*Xi,En[yn][1]+=Hn*Xi+.041*ft*Xi+.033*hn(V*7.9+$n*7.6)*Xi,En[yn][2]+=(.146*oi+.059*ft)*Gt(2*Rn*$n)}if(bt(En,7,.694),Y%3!==2){let yn=Gt(2.39*Y),$n=.047*hn(4.21*Y);bt(En.map(([Xi,Ps,xr,io],Qe)=>{let so=Qe===1?.021:Qe===2?.077:Qe===3?.094:Qe===4?.116:Qe===5?.063:0;return[Xi+.028*yn+$n*Gt(Qe*1.26),Ps+so*(Qe<3?.52:.94),xr+so*(Qe<4?.91:Qe<5?.45:-.826),io*(.043+.015*Gt(Y+2*Qe))]}),4,.82,2,Y%4?S:N)}Y%2===0&&bt(En.map(([yn,$n,Xi,Ps],xr)=>[yn+.036*Gt(Y+2*xr),$n+.024+Ht()*.067,xr<1?Xi:Xi+.042,Ps*.07]),4,.83,4,Ht()>.42?S:C)}for(let Y of[-1,1]){let V=rt?.043:.119;for(let Q=0;Q<7;Q++){let et=1.096+Q*.052,ht=A*(1.231+.025*Gt(Q));bt([[...j(Y*et,.806),.023],[...j(Y*et,.608,.042),V],[...j(Y*(et+.094),.184,.057),V],[Y*ht,-.076-.084*Ht(),.502-Q*.051,V*.681],[Y*(ht-.094),-.292-.179*Ht(),.553-Q*.052,.002]],6,.537)}if(ee)for(let Q=0;Q<10;Q++){let et=Q/10,ht=Ht()*.08;bt([[Y*.065-.018,1.313+.134*et,1.061+.149*et,.042],[Y*(.443+.489*et),1.646-.311*et,1.194-.144*et,.132],[Y*(1.04+.213*et),1.296-.267*et,1.011-.344*et,.171],[Y*(1.323+.071*et),.529,.659-.266*et,.152],[Y*(1.323-.049*et),-.081,.443-.233*et,.108],[Y*(1.216-.105*et),-.349-et*.398-ht,.513-.185*et,.002]],7,.632)}if(Mt===1||Mt===4)for(let Q=0;Q<5;Q++){let et=Ht()*.102,ht=Y*(.973+.059*Q);bt([[Y*.547,1.477,1.115,.067],[ht,1.109,1.19-et,.087],[ht*1.112,.667,1.04-et,.064],[Y*(1.165-.138*et),.141,.694+.054*Q,.032],[Y*(1.128+.025*Q),-.261,.724+.076*Q,.014],[Y*(1.014+.067*Q),-1.163+.114*Q,.84+.024*Q,.001]],6,.52)}if(Mt===1)for(let Q=0;Q<3;Q++){let et=Q*.21;bt([[Y*1.182,.823,.317-et,.198],[Y*1.363,.32,.567-et,.285],[Y*1.223,-.267,.589-et,.184],[Y*1.412,-.837,.54-et,.182],[Y*1.269,-1.27,.494-et,.097],[Y*1.383,-1.542,.419-et,.002]])}}if(Zt||rt)for(let Y=0;Y<17;Y++){let V=Y/16,Q=rt?-1:1,et=rt?.45:Zt?.173:.26,ht=(Zt?-.45:rt?-.62:-.113)+.49*V,mt=.82+.17*Gt(5.2*V)+.147*Gt(2.4*Y),Ct=(Rt,Lt,Ft,ge)=>[...j(Rt*Q,Lt,Ft),ge],ft=.057+.021*hn(Y*2.99);bt([Ct(ht+.482,1.719,.041,.002),Ct(ht+.341,1.536+.116*V,.257,ft),Ct(ht,1.236+.126*V,.2,1.39*ft),Ct(ht-.24,.98+.11*V-.167*mt,.099,ft*.58),Ct(ht-.182-.087*V,.763-et*mt+.18*Gt(4.39*V),.052,.001)],6,.65,3,ne[Y*3%5])}if(Zt)for(let Y=0;Y<7;Y++){let V=Y/7;bt([[.241-.31*V,1.042+.08*Ht(),1.175,.032],[.264-.34*V,1.387,1.422+.033*hn(Y),.071],[.647-.413*V,1.68+.086*Gt(Y),1.216+.083*V,.118],[.68-.355*V,1.991+.039*Gt(Y),.639+.02*Ht(),.115],[.474-.259*V,2.001,.041,.033],[.286-.3*V,1.845,-.521,.003]],6,.802)}if(rt)for(let Y=0;Y<6;Y++){let V=Y/6;bt([[.667-V*.219,1.569,.624,.039],[.226-V*.259,1.664,1.064,.115],[-.383-V*.406,1.19+.096*Gt(2*Y),1.382-V*.239,.121],[-.724-V*.382,.778-V*.324+.064*hn(Y),1.271-V*.351,.056],[-.717-V*.332,.37-V*.286,1.087-V*.241,.006]],8,.596)}for(let Y=0;Y<30;Y++){let V=(Y+.3*Ht())/30,Q=2.14*V-1.067,et=rt?-1:ee?Math.sign(Q):1,ht=H(Q),mt=Q+.15*et,Ct=Q-.044*et,ft=Y%3?C:N;bt([[...j(mt,ht+.402,.096),.006],[...j(Q+.064*et,ht+.217,.099),.012],[...j(Q,ht+.056,.041),.013],[...j(Ct,ht-.031-Ht()*.039,.013),.001]],4,.66,2,ft)}if(Zt||rt||ee){let Y=rt?-1:1;for(let V=0;V<(Zt?9:17);V++){let Q=V/16,et=Zt?.034:.036,ht=et*(.59+Ht()*.83),mt=(Zt?-.267:-.34)-Q*.29+.111*Gt(2.84*V),Ct=(Rt,Lt,Ft)=>j((ee&&(d||h)?Rt-.33*An((1.63-Lt)/.56):Rt)*Y,Lt,Ft),ft=(Zt?.079:Mt===4?-.024:.113)+.097*Gt(V*2.241);bt([[...Ct(mt+.47,1.685,.123),.035],[...Ct(mt+.136,1.52,.184),ht*1.7],[...Ct(mt-.098,1.101+Q*.16,.159),ht*1.45],[...Ct(mt-.218,.695+Q*.193+ft*.8,.102),ht*.754],[...Ct(mt-.147,.437+Q*.163+ft+Ht()*.11,.068),.001]],6,.591,3,V%4===0?S:C)}}if(ee)for(let Y of[-1,1])for(let V=0;V<9;V++){let Q=V/9,et=Y*(.004+.218*Q),ht=H(et),mt=(Ct,ft,Rt,Lt)=>[...j(Ct,ft,Rt),Lt];bt([mt(et,ht-.015,.043,.015),mt(et+.019*Y,ht+.126,.144,.082),mt(Y*(.143+.221*Q),1.427+.061*Q,.208,.126),mt(Y*(.505+.304*Q),1.612-.134*Q,.151,.078),mt(Y*(1.022+.111*Q),1.32-.177*Q,.132,.003)],6,.64,2,ne[(V+(Y>0?1:0))%5])}for(let Y=0;Y<62;Y++){let V=-1.24+2.48*(Y+Ht())/62,Q=(Zt?.131:rt?-.148:Math.sign(V)*.139)*(.46+.86*Ht()),et=H(V),ht=et+.177+.218*Ht(),mt=et-.043-.099*Ht(),Ct=.0029+.0044*Ht();bt([[...j(V+Q,ht,.112),.0014],[...j(V+.48*Q,et+.118,.088),Ct],[...j(V,et-.013,.054),Ct*.754],[...j(V-.37*Q,mt,.004),4e-4]],4,.58,2,Y%6?C:S)}for(let Y of[-1,1])for(let V=0;V<(ee?13:7);V++){let Q=V/13,et=.042*Gt(V*3.71+Y),ht=.046*hn(V*2.48+Y),mt=Mt===4?1.69:ee?1.29:rt?.74:.72,Ct=(Mt===4?.108:ee?.083:.034)+.042*Gt(3.43*V+1.6*Y),ft=(ee?.042:.014)*Gt(2.2*V+1.3*Y),Rt=(Ft,ge,$t,Ot)=>[Y*Ft*A,ge,$t,Ot],Lt=V%4?ne[(V+(Y>0?1:0))%5]:S;bt([Rt(.788+.16*Q,1.386-.2*Q,1.108-.232*Q,.008),Rt(1.038+.197*Q+et,.916+.048*Y,1.054-.188*Q+ht,.061-.029*Q),Rt(1.126+.24*Q-Ct,.49-.214*mt+et,.889-.215*Q+ht,.05-.027*Q),Rt(1.131+.238*Q+.7*Ct+et,1.05-1.189*mt+.197*Q+et+2*ft,.827-.307*Q+ft,.001)],5,.63,3,Lt)}Mt===4&&(s(Na,0,1.52,-1.37,.517,.479,.571,10),s(T,0,1.55,-1.48,.481,.402,.639,9))}let z=c();if(t.beard){let R=sn(F.clone().multiplyScalar(.733),.54,0,10),H=t.beard===3,j=H?.909:t.beard===2?.147:.052;if(t.beard===2||H)for(let Y of[-1,1]){r(16,12,(V,Q)=>{let et=.536+1.472*V-.187*Q,ht=-.88+.502*Gt(Rn*V)-.206*V-.092*hn(4.12*Rn*V),mt=nn(ht,-1.568+.181*V,Q),[Ct,ft,Rt]=B0(G,mt),Lt=.039*Gt(Rn*Q)*Gt(Rn*V)-.009,Ft=hn(et),ge=Y*(Ct+Lt)*A*Gt(et);return[ge,mt,Rt+(ft+Lt)*(Ft>0?zr(Ft,.886):Ft)+(Ft>0?q(ge,mt):0),R,.58+.18*Gt(Rn*Q)]});for(let V=0;V<24;V++){let Q=V/23,et=1.048+.74*Q,ht=B((Q-.333)*4.41,0),mt=-.43-.213*Q+.216*ht+.037*hn(V*2.34),Ct=-1.634+.174*Q+.018*Gt(V*2.18),ft=(Lt,Ft,ge,$t)=>{let[Ot,kt,se]=B0(G,Ft),Kt=hn(Lt),We=Y*(Ot+$t)*A*Gt(Lt);return[We,Ft,se+(kt+$t)*(Kt>0?zr(Kt,.886):Kt)+(Kt>0?q(We,Ft):0),ge]},Rt=.042*Gt(V*2.17);bt([ft(et,mt,.012,-.015),ft(et-.026,mt-.176,.089,.028),ft(et-.087+Rt,-1.049+.069*Q,.104,.087),ft(et-.102,-1.34+.121*Q,.104,.093),ft(et-.155,Ct,.004,.052)],6,.736,3,ne[(V+2)%4])}}for(let Y of[-1,1]){if(t.beard!==4){for(let V=0;V<43;V++){let Q=(V+Ht())/43,et=.473+Q*.741,ht=-.772+.466*Wn(Q)+.095*(Ht()-.5),mt=et*A,Ct=-1.434+.443*Wn(Q)+.035*Gt(14*Q),ft=(1-.374*Q)*(.192+j*(.203+.452*(1-Q))),Rt=.034+Ht()*.026;if(t.beard===1)continue;let Lt=.054*Gt(14*Q+Y)+.034*Gt(V*3.87),Ft=mt-.089+Lt,ge=nn(ht,Ct,.655);bt([[mt*Y,ht,O(mt,ht)-.018,.009],[Y*(mt-.031),ht-.158,O(mt-.031,ht-.158)+.023,Rt*.935],[Y*Ft,ge,O(Ft,ge)+.055,Rt*1.16],[Y*(Ft-.071),Ct,O(Ft-.071,Ct)+.048,Rt],[Y*(Ft-.182),Ct-ft,O(Ft-.163,Ct)-.206,.002]],6,.85)}for(let V=-1;V<27;V++){let Q=(V+Ht())/27,et=Y*Q*A*.687,ht=-1.111-.036*Gt(Q*2.76)-.045*hn(V*3.44),mt=-1.54+.195*Wn(Q),Ct=.053+Ht()*.032,ft=.056*Gt(16*Q+Y),Rt=mt-j*(1-.389*Q*Q)+.116*(Ht()-.5),Lt=1.259+.479*j-.192*Wn(Q)+Ht()*.051;if(t.beard===1)continue;let Ft=O(et,ht);bt([[et,ht,Ft-.029,.009],[et*.978,ht-.123,O(et*.978,ht-.123)+.018,.052],[et*.954+ft,mt+.091,O(et*.956,mt+.091)+.049,Ct*1.09],[et*.878+ft,mt-.022,1.409-.214*Wn(Q),Ct*1.188],[et*(H?.669:.856)+.032*Gt(V),nn(mt,Rt,.604),Lt+.058,Ct*.913],[et*(H?.32:.828)+.027*Gt(2*V),Rt,Lt,.001]],6,1.096)}if(t.beard!==1){s(R,Y*.174,-1.522,1.197,.508,.248,.256,18);for(let V=0;V<18;V++){let Q=V/18,et=(ht,mt,Ct,ft)=>[Y*ht*A,mt,ft,Ct];bt([et(1.156,-.461-Q*.137,.036,.28+Q*.357),et(1.102,-.842+.107*Q,.119,.162+Q*.541),et(.911,-1.254+.099*Q,.117,.434+.543*Q),et(.643,-1.476-.038*Q,.127,.627+.531*Q),et(.181,-1.618-.093*Q,.013,.878+.474*Q)],6,.744)}}if(t.beard!==1)for(let V=0;V<49;V++){let Q=Ht(),et=(.377+.836*Q)*A,mt=-.831+.506*Q*Q+.087*(Ht()-.35)+Ht()*.032,Ct=.003+Ht()*.0034;bt([[Y*et,mt,O(et,mt)-.005,.001],[Y*(et+.021),mt-.042,O(et+.021,mt-.042)+.021,Ct],[Y*(et+.044),mt-.137,O(et+.044,mt-.137)+.049,Ct*.865],[Y*(et+.04),mt-.197,O(et+.04,mt-.197)+.096,.001]],4,.67,2,V%5?C:S)}if(H){bt([[Y*.13,-1.379,1.257,.254],[Y*.08,-1.699,1.438,.36],[Y*.044,-2.045,1.534,.293],[Y*.064,-2.251,1.642,.176],[.04,-2.472,1.735,.001]],10,.634,4);for(let V=0;V<9;V++){let Q=V/9,et=.024*Gt(1.71*V+Y);bt([[Y*(.057+Q*.428),-1.42,1.384,.024],[Y*(.021+Q*.411),-1.649,1.566-.131*Q,.066],[Y*(.01+.328*Q+et),-1.972,1.76-.144*Q,.062],[Y*(.019+.178*Q-et),-2.261+.072*Q,1.806-.137*Q,.051],[Y*(.033+.103*Q),-2.518+.185*Q+et,1.75-.097*Q,.001]],5,.616,2,V%4?C:S)}}}if(t.beard===1&&!i)for(let V=0;V<179;V++){let Q=.034+1.151*Ht(),et=-.798-.593*Ht()+.41*Wn(Q);if(Q<.471&&et>-1.162||Q>1.063+(et+1.32)*.227)continue;let ht=.003+Ht()*.009;s(V%2?k:nt,Y*Q,et,O(Q,et)+.003,ht*.55,ht,.004,3)}if(t.beard>=2)for(let V=0;V<17;V++){let Q=V/17,et=-.014+Q*.263,ht=-.738-.055*Q-.025*Ht(),mt=.058+Q*.299,Ct=-.88+.054*Q-.021*Gt(V*2.37),ft=.024+.572*zr(Q,.73),Rt=-.892-.001*Q+.009*hn(V*3.7);bt([[Y*et,ht,O(et,ht)-.027,.017],[Y*(et+.021),ht-.059,O(et+.021,ht-.059)+.039,.044],[Y*mt,Ct,O(mt,Ct)+.053,.046],[Y*(ft*.817),Rt,O(ft*.817,Rt)+.052,.041],[Y*ft,-.912-.156*Q+.011*Gt(V),1.521-.174*Q,.001]],6,.78)}}}if(t.beard>=2&&t.beard!==4){for(let R of[-1,1])for(let H=0;H<19;H++){let j=(H+.28*Gt(H*4.83))/19,Y=(.483+.602*j)*A,V=-.818+.393*Wn(j)+.027*Gt(13*H+R),Q=.026*hn(H*2.83),et=(ht,mt,Ct,ft)=>[R*ht,mt,O(R*ht,mt)+Ct,ft];bt([et(Y,V,.001,.001),et(Y+Q,V-.126,.079,.006),et(Y-.021,V-.26,.118,.0073),et(Y-.122+Q,V-.409,.102,6e-4)],4,.72,2,H%3?S:N)}z()}if(h||d){for(let R of[-1,1])o(Na,[[0,.771,1.451,.034],[R*.414,.921,1.422,.038],[R*.932,1.163,1.252,.049],[R*1.375,1.189,.699,.023]],7),o(Na,[[R*.078,.844,1.451,.041],[R*.312,1.056,1.485,.023],[R*.521,1.142,1.42,.006]],7);s(Na,0,.853,1.5,.131,.218,.088,7),s(T,0,.856,1.556,.096,.15,.058,7),s(Bd,-.023,.896,1.6,.02)}if(d||h){let R=sn(h?15458498:11633725,.312,.741);for(let H of[-1,1])for(let j=0;j<4;j++){let Y=.194+.146*j,V=.819+.067*j,Q=1.445-j*.026;o(R,[[H*Y,V,Q,.012],[H*(Y+.08),V+.004,Q-.008,.029],[H*(Y+.196),V+.037,Q-.074,.002]],6,.711),s(T,H*(Y+.035),V+.019,Q+.011,.019,.027,.016)}o(Na,[[0,.731,1.453,.029],[0,.581,1.462,.016],[0,.464,1.428,.005]]),s(T,0,.532,1.47,.038,.058,.027)}if(t.hair!==5&&n!=="guide"){let R=Mt===1||Mt===2||Mt===4,H=E?.index??Hd.indexOf(n);for(let j of[-1,1])for(let Y=0;Y<5;Y++){let V=j*(.88+.041*Y),Q=.922+.021*Y,et=O(V,Q),ht=(R?.93:.39)+.121*hn(2*Y+H*j),mt=.036*Gt(1.7*Y+H);o(Y%2?C:S,[[V,Q,et+.042,.011],[V+j*.134,Q-.18,et+.121,.019],[V+j*(.262+mt),Q-.64*ht,et-.118,.014],[V+j*(.25-mt),Q-ht,et-.239,.001]],4,.6,null,2)}}E&&em(E,Na,T,Bd,{lock:o,ball:s});let Z=m4(e,t),D=a("portrait",Z),U=!i&&Yl(F0(n))?.scene.getObjectByName("Visage");if(U){let R=U.geometry.attributes.position;if(R.count<Nd)throw new Error("incomplete head: "+n);let H=E?.face||V0(n),j=["sex","age","eyeSize","jaw","nose","faceShape","lips","cheekbone"].some(et=>H[et]!==t[et]),Y=D.geometry.attributes.position,V=173*41+104,Q=173*64+96;!j&&tr(R.getZ(V)-Y.getZ(V))<1e-4&&tr(R.getX(Q)-Y.getX(Q))<1e-4&&Y.array.set(R.array.subarray(0,Nd*3)),D.userData.model=F0(n)}let st=D.geometry.attributes.position,ct=new Float32Array(st.count*3);for(let R=0;R<st.count;R++){let H=Math.abs(st.getX(R)),j=st.getY(R),Y=st.getZ(R);if(Y<.014||j>1.17||H>1.37)continue;let V=An((Y-.047)/.918);ct[R*3]=V*An((-j-.863)/.62),ct[R*3+1]=V*B((H-.664)*3.473,(j+.446)*4.86),ct[R*3+2]=V*B(H*3.47,(j-.329)*4.811)}D.geometry.setAttribute("expressionWeight",new ni(ct,3));let pt=[];if(ee)for(let R of[-1,1]){let H=Mt===4,{lock:j,mesh:Y}=Vd();for(let Q=0;Q<4;Q++){let et=H?.05:1.32*A,ht=Q*.109,mt=Mt===2?2.2:1.71,Ct=H?[[.22,.114,0,.19],[.297+ht,.521,-.717,.271],[.376+ht,.15,-1.21+ht,.259],[.376+ht,-1.275,-1.229+ht,.243],[.334+ht,-2.48+ht,-1.157+ht,.127],[.25+ht,-3.02+ht,-1.296,.002]]:[[et,.872,.013,.072],[et+ht*.514,.232,-.121-ht,.261],[et-.074+ht*.8,-.367,-.179-ht,.212],[et+.013+ht*.361,-.987,-.229-ht,.198],[et+.198,-mt+.183*ht,-.145-ht,.133],[et+.157+ht,-mt-.466+ht,-.043,.003]];j(C,Ct.map(([ft,Rt,Lt,Ft])=>[ft*R,Rt,Lt,Ft]),8,.719,S)}let V=Y("silk-lock",Z);V.position.set(0,H?1.401:.21,H?-1.509:-.613),pt.push(V)}let _t=Vd(),Bt=[],Nt=sn(13877935,.38,0,9),Xt=sn(Od[t.eyes],.31,.04,8),Yt=sn(is(Od[t.eyes]).multiplyScalar(.102),.43,.01,h?.085:0),It=sn(591879,.587),Vt=sn(15003639,.174,.02,h?.92:.63),Qt=(l?.255:g?.258:.254)*_,ce=(l?.087:.081)*_,jt=(l?.513:.496)*A,we=.004,at={emphasis44:0,press44:0,focus32:0,glow32:0,asym28:0,flare28:0,shut:0,smile:0,anger:0,pain:0,gx:0,gy:0,talk:0,dilate:1,inhale:0,round:0},He=0,ut=88,re=new Float32Array(ut+1),Et=new Float32Array(ut+1),At=(R,H)=>{let j=mi(.5+.5*R)*ut,Y=bi(ut-1,j|0),V=H?Et:re;return nn(V[Y],V[Y+1],j-Y)};function oe(R){He=R;let H=.008*at.asym28*R+.0036*R*(f?1:-1),Y=.017*(R*at.gx),V=.008*at.anger+.004*at.press44,Q=.012*at.smile+.002*at.inhale;for(let et=0;et<=ut;et++){let ht=et*2/ut-1,mt=zr(Oe(0,1-Wn(ht)),.743),Ct=(f?.025:l?.019:h?.006:.009)*ht,ft=we+Ct+.0036*mt*at.inhale-ce*(.546+.107*ht)*mt+(Q*(1+.66*ht)+.005*at.pain+.009*at.press44+.014*at.gy+.44*H+V*ht)*mt,Rt=we+Ct-(.028+.007*ht)*mt,Lt=(at.gy>0?.032:.041)*at.gy+.007*at.emphasis44-.0026*at.inhale,Ft=Oe(ft+.006*mt,we+Ct+(ce*(.843-.121*ht-.083*ht*ht)-at.anger*.022*(1-.62*ht)-.032*at.pain+Lt+Y*ht-H)*mt);re[et]=nn(ft,Rt,at.shut),Et[et]=nn(Ft,Rt,at.shut)}}let ie=[];for(let R of[-1,1]){let et=function($t,Ot,kt,se,Kt=0,We=null){_t.quad($t,Ot,(on,Xe,di,Ge)=>{let En=()=>{let[oi,Hn,Gn=0,yn=0]=se(on,Xe),$n=H+oi*Qt*R,Xi=Y(oi,Hn)+Kt;if(Gn>0){let Ps=Oe(0,bi(23.999,(Hn+.324)/.042)),xr=Oe(0,bi(52.999,(tr($n)-V)/.024)),io=xr|0,Qe=Ps|0,so=xr-io,Ro=io+Qe*54,za=nn(nn(Q[Ro],Q[Ro+1],so),nn(Q[Ro+54],Q[Ro+55],so),Ps-Qe);return[$n,Hn,nn(Xi,za+Kt,Gn)+yn]}return[$n,Hn,Xi+yn]};return Bt.push(En),[...En(),kt,We?We(on,Xe):1]})},mt=function($t,Ot,kt,se=0,Kt=0){et(Ot<.21?9:28,Ot<.21?1:2,$t,(We,on)=>{let Xe=Ot<.21,di=ht*Ot*on*($t===It?at.dilate:Xe?1-at.shut:1),Ge=Rc*We,En=(R*(di*hn(Ge)+at.gx*(Xe?.037:.056)+se+(Xe?.014*at.glow32:0))-.0061-.009*at.focus32)/Qt,oi=At(En,0),Hn=At(En,1),Gn=we+.016+Kt+at.gy*(Xe?.027:.036)+di*Gt(Ge);return[En,Oe(oi,bi(Hn,Gn)),0,(1-at.shut)*(.013-.012*Ot*Ot*on*on)]},kt)},ge=function($t,Ot){let kt=f?.036:h?.018:l?.026:.034,se=An(1-$t*1.41),Kt=Gt(Rn*($t*1.305-.234));return(l?.188:g?.164:.173)+Kt*(l?.053:f?.047:.041)+kt*Ot+.006*se+.012*R+.019*R*at.gx*(1-$t)+.029*at.gy+at.anger*(.039*Ot-.023*se)+at.pain*(.049*se-.039*Ot)+(.026+.017*R)*at.smile+.028*R*at.asym28*(.34+.66*se)+at.inhale*(.003*Kt+.008*se)+.024*se*at.talk+(.036+.013*R)*Kt*at.emphasis44-.016*se*at.press44};oe(R);let H=R*jt,j=O(H,we)+.092,Y=($t,Ot)=>j-.083*$t-.068*Wn($t)-1.92*Wn(Ot-we-.018*$t),V=jt-1.6*Qt,Q=new Float32Array(54*25);for(let $t=0;$t<54;$t++)for(let Ot=0;Ot<25;Ot++)Q[$t+Ot*54]=O(V+$t*.024,Ot*.042-.324);et(22,4,Nt,($t,Ot)=>{let kt=(2*$t-1)*.9999;return[kt,nn(At(kt,0),At(kt,1),Ot)]}),et(6,2,sn(M.clone().lerp(is(12085081),.69),.38),($t,Ot)=>{let kt=-.999+.239*$t;return[kt,nn(At(kt,0),At(kt,1),Ot*(1-.82*An($t))),0,.005*Gt(Rn*$t)]},.004,($t,Ot)=>.73+.24*Ot);let ht=(l?.097:h?.09:.093)*_;mt(Yt,1,.003),mt(Xt,.915,.007),mt(sn(is(Od[t.eyes]).lerp(is(13999979),.219),.33,.04,.04),.541,.008),mt(It,.493,.011),mt(Vt,.158,.019,-.037,.031),mt(Vt,.069,.017,.043,-.021);let Ct=sn(l?2101777:3547161,.81),ft=sn(M.clone().lerp(is(8205607),.192),.624,0,12),Rt=sn(M.clone().lerp(is(5123113),.465),.672,0,12);for(let $t of[-1,1]){let Ot=$t===1;et(26,5,Ot?Rt:ft,(kt,se)=>{let Kt=kt*1.9998-.9999,on=At(Kt,Ot)+$t*(Ot?.152+.042*at.shut:.115)*se*(.15+.85*g4(Oe(0,1-Kt*Kt)));return[Kt+.246*se*Kt,on,An(se),.021*Gt(Rn*se)*(.74+.26*Gt(Rn*kt))]},.002,(kt,se)=>.656+.344*An(se)),et(26,1,Ot?Ct:ot,(kt,se)=>{let Kt=kt*1.9998-.9999,We=At(Kt,Ot);return[Kt,We+(Ot?l?.024:.016:.0053)*$t*(se-.23)*(.39+.62*Gt(Rn*kt)+.35*Kt)]},.019),Ot&&et(21,1,nt,(kt,se)=>{let Kt=kt*1.9998-.9999,We=At(Kt,1);return[Kt*1.098,We+(.058+se*.014+.009*Kt)*g4(Oe(0,1-Kt*Kt)),.366,.011]},.014)}for(let $t=0;$t<22;$t++)et(3,1,Ct,(Ot,kt)=>{let se=-.687+$t*.078,Kt=(l?.107:.068)*(.51+.31*se+.12*Gt(2.612*$t));return[se+(.062+.142*se)*Ot+.041*(1-Ot)*kt,At(se,1)+Kt*Ot*Ot*(1-1.42*at.shut)+.014*kt*(1-Ot),0,.085*Ot*(1-.25*Ot)]},.021);et(21,1,sn(is(11958374),.29),($t,Ot)=>{let kt=1.866*$t-.94;return[kt,At(kt,0)-.008-.009*Ot,0,.009]},.014),et(19,1,Rt,($t,Ot)=>{let kt=1.724*$t-.881;return[kt,At(kt,0)-.037*Gt($t*Rn)-.012-.007*Ot,.161,.018]},.017),et(19,1,nt,($t,Ot)=>{let kt=1.822*$t-.881;return[kt,At(kt,1)+(.079+Ot*.013)*Gt(Rn*$t)+.011,.324,.015]},.012);let Lt=sn(P[0].clone().multiplyScalar(.741),.657,0,14),Ft=t.scar===1&&R===-1?[[0,.621],[.718,1]]:[[0,1]];for(let[$t,Ot]of Ft)et(34,3,P,(kt,se)=>{kt=nn($t,Ot,kt);let Kt=kt*2.965-1.208,We=ge(kt,Kt),on=zr(Oe(0,Gt(Rn*zr(kt,.612))),.587)*(1.14-.319*kt)*(.917+.067*hn(34*kt+1.42*R)+.034*Gt(69*kt));return[Kt,We+(se-.5)*(l?.072:.096)*on+.004*Gt(57*kt+2*se+R)*on,1,.004*Gt(se*Rn)]},.013,(kt,se)=>.82+.39*se+.65*Wn(2*se-1));for(let $t=0;$t<43;$t++)et(1,1,$t%5===0?P:Lt,(Ot,kt)=>{let se=($t+.33*Gt($t*7.91))/43;if(t.scar===1&&R===-1&&se>.604&&se<.703)return[0,.222,1];let Kt=se*2.877-1.203,We=ge(se,Kt),on=(.058+.022*hn(3.91*$t))*(1-.72*se);return[Kt+(.079+se*.143)*Ot+.026*(1-Ot)*kt,We+(Ot-.433)*(on-.021*se)+.006*(1-Ot)*kt+.053*(1-.63*se)*Gt($t*3.91),1]},.02);ie.push(Bt.length)}let le=(l?.445:g?.459:.442)*(1+.007*(t.lips-5)),Ne=Array.from({length:29},(R,H)=>{let j=H/14-1,Y=tr(j),V=zr(Oe(0,1-Y*Y),.656);return{q:j,l:Y,full:V,skin:O(j*le,-.997),inner:1-zr(Y,1.81),top:(.078+.027*to(-Wn((Y-.272)*4.61))-.014*to(-Wn(Y*9)))*V*x,bottom:(.089+.031*to(-Wn(Y*2.23)))*V*x}});function $e(){for(let R of Ne){let{q:H,l:j,inner:Y,skin:V}=R;R.y=-.984-(l?.003:.014)*H*H+(at.smile*(.116+.017*H)-at.anger*.044)*H*H-.012*at.pain-.011*to(-Wn(H*4.6))+.004*to(-Wn((j-.29)*5))+.006*H+at.talk*(.014-.007*H)*Y+.005*at.inhale+.023*H*j*at.asym28+.004*at.emphasis44*H,R.y+=.016*at.pain*H+.011*at.anger*Y,R.gap=Y*(.006+.147*at.talk+.073*at.pain+.076*at.smile+.009*at.anger),R.gap*=1-.106*j*at.round,R.show=Math.min(.056,R.gap*(.395*at.talk+.716*at.smile+.476*at.anger))*An((1-j)*2.89),R.show*=1-.15*j-.056*Math.cos(21.3*H),R.x=H*le*(1+.074*at.smile-.093*at.round+.015*at.anger),R.z=V+.011+at.round*.041*Y-.013*at.smile*Wn(j)}}$e();function Jt(R,H,j){_t.quad(28,j,(Y,V,Q)=>{let et=Ne[Q],ht=Gt(V*Rn),mt=et.full,Ct=()=>{let{x:Ft,y:ge,gap:$t,z:Ot,show:kt}=et;return H===0?[Ft,ge-$t*V,Ot+.004]:H===2?[Ft,ge-V*kt,Ot+.011]:H===1?[Ft,ge+V*et.top,Ot+.005+.021*ht*mt-.018*V*V]:[Ft,ge-$t-V*et.bottom,Ot+.006+.03*ht*mt-.017*V*V]},ft=H===2?.761-Gt(32*Y)**8*.16-.323*et.l:1,Rt=An((V-.51)/.49)*(.82+.07*mt),Lt=tr(H)===1?sn(R[0].clone().lerp(M,Rt),R[2],0,13):R;return Bt.push(Ct),[...Ct(),Lt,(H===1?.842+.114*V:ft)*(.88+.12*mt)]})}Jt(o_,0,2),Jt(sn(14994603,.582),2,2),Jt(I,1,6),Jt(sn(I[0].clone().multiplyScalar(1.134),.507,0,13),-1,6);let fn=_t.mesh("eyelids-lips",Z),Ui=fn.geometry.attributes.position;Ui.setUsage(_c);let ir=new ms;ir.name="visage",ir.scale.set(g?.092:l?.094:.093,.099,.098),ir.add(D,fn,...pt),fn.frustumCulled=!1;let Ys=(i?[fn]:[D,fn,...pt]).map(R=>La(R.geometry,R===fn?"live":"portrait")),Jn=[],os=-1,sr=null,Eo=-1,gr=null,Co=0,Pn=0,Or=0,oa=0,Ei={x:0,y:0,weight:0},Zs=0;function Ic(R,H,j,Y,V,Q,et,ht,mt){let Ct=Wl(H,Y?-1:os),ft=Ct!==os;if(ft){os=Ct,ir.userData.detail28=os;for(let Be of Ys)Be(os);sr=os?Jn[os]??(Jn[os]=Uint16Array.from(new Set(fn.geometry.index.array.subarray(0,fn.geometry.drawRange.count)))):null}let Rt=H.expression51,Lt=Rt==="joy"?"smile":Rt==="anger"?"angry":Rt==="hurt"?"pain":Rt==="calm"?"idle":Rt==="talk"?"talk":H.expression,Ft=!Lt&&H.max>0&&H.hp>0?An((.43-H.hp/H.max)/.4):0,ge=!Lt&&H.wound26?An(H.wound26.t/.42):0,{stain:$t,heat:Ot}=Z.userData;$t.value=Lt==="pain"?1:Math.max(ht*.8,(Y?0:$t.value)-j*.21),Ot.value=nn(Y?0:Ot.value,bi(1,Q*.72+ht),bi(1,j*1.4));let kt=Lt||H.act||"idle",se=Y||gr===null,Kt=Lt==="aim"||!Lt&&d&&(H.charging||["slash","cast","thrust","heavy","roar","backhand"].includes(H.act)),We=!Lt&&H.tech26&&H.tech26.id>=4,on=We?Gt(Rn*mi(H.tech26.age/Oe(.001,H.tech26.duration))):0,Xe=kt==="pain"||kt==="hit"||kt==="break"||!Lt&&ht>.21,di=kt==="angry"||!Lt&&!Kt&&["slash","backhand","heavy","roar","cast","block"].includes(H.act),Ge=!Lt&&!mt&&!Xe&&H.threat40?d?.342:f?.421:.322:0,En=kt==="smile"||kt==="victory"||!Lt&&H.victory,oi=kt==="talk"||!Lt&&H.talk,Hn=R-Eo;if(!se&&!ft&&kt===gr&&Hn>=0&&Hn<[!Lt&&(H.touch28||H.lean28)?.021:.0158,.055,.107,.232][os]&&!H.faceFrame)return;kt!==gr&&(oa=R),gr=kt;let Gn=se?j:Oe(j,bi(.145,Oe(0,Hn))),yn=se?1:1-to(-Gn*18),$n=se?1:1-to(-Gn*8.6);Eo=R;let Xi=g?1.67:h?1.43:f?1.94:1.75,Ps=Gt(R*Xi+V)+.16*Gt(R*Xi*2.21),xr=R+V,io=at.shut,Qe=f4(xr,Q),so=(R-oa)%1.24;at.shut=mt?1:Lt==="blink"?An(so/.12)*(1-An((so-.31)/.164)):Kt||di||Xe?0:Qe,at.pain=nn(at.pain,Xe?1:ge*.41+.165*Ft,Xe||Lt?yn:$n),at.smile=nn(at.smile,En?1:!Lt&&d?.143:0,En||Lt?yn:$n),at.anger=nn(at.anger,di?1:Kt?.761:Oe(Ge,.779*on),yn),at.shut=Oe(at.shut,.445*at.pain,Kt?.276:0,.237*on,Ge*.326);let Ro=(R+.07*V)%2.831,za=1-.93*An((Ro-2.332)/.206)*(1-An((Ro-2.701)/.13)),X0=12*R+.45*Gt(4.09*R+V),$l=(.094+.574*Wn(Gt(X0))+.306*Wn(Gt(7*R+.31)))*za;if(at.talk=nn(at.talk,oi?Rt==="talk"?c4()??(H.played54?0:$l):$l:Lt?0:.176*Q*(.56+.44*Gt(8*R)),yn),!mt&&!oi&&!Lt&&!Xe&&!Kt){let Be=Oe(0,Ot.value-.72*Q);at.talk=Oe(at.talk,Be*(.169+.148*Gt(5.41*R+V)))}We&&!d&&(at.talk=Oe(at.talk,on*(h?.417+.178*Gt(19*R):.433))),at.round=nn(at.round,oi?za*An(.5+.5*hn(R*7.62)):.094*Oe(0,Ps),yn),Ft&&(at.talk=Oe(at.talk,.16*Ft*(1.15+.81*Gt(4.74*R+V))),at.round=Oe(at.round,Ft*.055),at.shut=Oe(at.shut,Ft*.154)),at.inhale=mt?0:Kt?.09*Ps:Ps+Ft*.52*Gt(4.74*R+V),u4(Ei,xr,V);let Lc=Kt||di||mt||Xe||Ge?0:1-.77*mi(tr(H.gazeX||0)+tr(H.gazeY||0)),Y0=Lc*Ei.weight,Z0=se?1:1-to(-Gn*(io>.66?46:27));at.gx=nn(at.gx,Oe(-1,bi(1,(H.gazeX??0)+Lc*Ei.x)),Z0),at.gy=nn(at.gy,Oe(-1,bi(1,(H.gazeY??(Kt?.09:0))+Lc*Ei.y)),Z0);let rr=H.raid32||H.combat34?Gt(Rn*mi(H.u||0)):0,$=H.contact32?Gt(Rn*mi(H.contact32.age/.19))*H.contact32.depth:0;at.focus32=nn(at.focus32,rr*mi(2.4/(H.combat34?.reach||H.raid32?.reach||3)),yn),at.glow32=nn(at.glow32,H.fire32?.62+.29*hn(R*8):h?rr:0,yn),at.gy=nn(at.gy,d?.74:h?.526-.71*(H.u||0):.044,rr),at.shut=Oe(at.shut,.47*$,.194*rr,.118*mi(H.gallop32||0)),rr&&!d&&(at.talk=Oe(at.talk,rr*(h?.413:f?.182:.295)));let Ae=mi(.534*at.glow32+.65*(H.snow||0)+.41*(H.flash||0)+.71*on),Le=mi(H.light47??.48),Xn=Oe(.61,bi(1.21,1.08-.193*Le-.1*at.anger+.043*at.pain+.028*Ps-.091*on+.051*(H.rain||0)-.221*Ae)),pi=se?1:1-to(-Gn*(Xn<at.dilate?9.8:2.66));at.dilate=nn(at.dilate,Xn,pi);let In=H.wound26?.side??H.reaction21?.side??1;if(at.asym28=nn(at.asym28,Oe(-1,bi(1,(f?.48:.16)*at.smile-.771*In*at.pain+(oi?.344*Gt(4.64*R):.075*Ps)+.156*at.anger)),yn),at.flare28=nn(at.flare28,Oe(0,bi(1,.232*rr+.174*at.inhale+.362*at.anger+.45*Ft+.3*Q+.23*at.pain)),yn),H.combat34){let Be=H.u||0,wi=H.contact||.49,an=Gt(Rn*mi((Be-wi+.078)/.23));at.shut=Oe(at.shut,.384*an),at.gy=nn(at.gy,h&&H.combat34.i===0?.85:H.gazeY||0,rr),at.talk=nn(at.talk,.086+.376*an,rr),at.dilate=nn(at.dilate,h?.731:.879,rr),at.asym28+=.1*Gt(Rn*Be*2)*rr}if(!mt&&!Lt){if(H.act==="ultimate73"){let xe=H.ultimate73,gn=mi(H.u||0),ro=xe==="asta"?.7:xe==="raven"?.55:xe==="mirra"?.62:xe==="oryn"?.44:H.contact??.49,ye=Gt(Rn*mi((gn-ro+.42)/.43))**2,Je=Gt(Rn*mi((gn-ro+.142)/.37))**2,Ue=mi(.49*ye+.86*Je);at.talk=Oe(at.talk,Je*(h?.71:d?.119:f?.247:.65)),at.round=Oe(at.round,h?.62*Ue:.12*ye),at.anger=Oe(at.anger,Ue*(g?.83:f?.73:.45)),at.flare28=Oe(at.flare28,Ue),at.shut=Oe(at.shut,(d?.071:.38)*Je),at.asym28=nn(at.asym28,xe==="kael"||xe==="taren"?-.72:h?.13:.36,ye),at.dilate=nn(at.dilate,h?.673:.88,Je)}let Be=H.kick38?.left>0?Gt(Rn*mi((.34-H.kick38.left)/.34)):0,wi=An((H.wall38?.t||0)/.32),an=H.swim38?.5+.5*hn(R*4.413):0,Kn=Kt||di?Gt(Rn*mi(((H.u||0)-(H.contact??.49)+.13)/.3)):0;at.shut=Oe(at.shut,.708*Be,.41*wi,.303*an,(d?.301:.189)*Kn),at.talk=Oe(at.talk,.29*an,.236*Be,(f?.071:h?.48:g?.334:.109)*Kn),at.flare28=mi(at.flare28+.42*Kn+.253*an),at.asym28=Oe(-1,bi(1,at.asym28-.51*Be*(H.kick38?.side||1))),at.round=Oe(at.round,.387*an,h?.37*Kn:0)}if(H.rain>0&&(at.shut=Oe(at.shut,.107*mi(H.rain)*(.77+.21*hn(R*4)))),!mt&&!Lt&&H.hit42){let Be=H.hit42,wi=sa(Be)*Be.weight,an=sa(Be,.19)*Be.weight;at.shut=Oe(at.shut,.968*wi),at.talk=Oe(at.talk,.347*an),at.flare28=Oe(at.flare28,.86*an),at.asym28=Oe(-1,bi(1,at.asym28-.151*Be.side*wi*yn))}let ko=mt?0:oi?.25+.75*Wn(Gt(4.29*R+V)):En?.56:Y0*.47,Ni=mt?0:mi(.51*at.anger+.62*at.pain+.411*at.smile+.21*Ft),zi=se?1:1-to(-Gn*9);at.emphasis44=nn(at.emphasis44,ko,zi),at.press44=nn(at.press44,Ni,Ni>at.press44?yn:zi);let Ci=at.shut;!se&&!mt&&Lt!=="blink"&&(at.shut=d4(io,Ci,Gn,Zs)),Zs=Ci,Z.userData.portrait44.value.set(at.emphasis44,at.press44,at.round,at.shut),Z.userData.expression28.value.set(at.flare28,at.asym28),oe(-1),$e(),Z.userData.flex.value.set(at.talk+.42*at.pain+.29*at.smile,at.smile+.24*at.pain,at.anger-.629*at.pain);let Yi=sr?.length||Bt.length;for(let Be=0;Be<Yi;Be++){let wi=sr?sr[Be]:Be;if(wi<ie[1]){let Kn=wi<ie[0]?-1:1;He!==Kn&&oe(Kn)}let an=Bt[wi]();Ui.setXYZ(wi,an[0],an[1],an[2])}Ui.needsUpdate=!0,os===0&&fn.geometry.computeVertexNormals(),se&&(Co=Pn=Or=0);for(let Be=0,wi=Math.ceil(Gn*120);Be<wi;Be++){let an=Gn/wi,Kn=mi(H.rain||H.wet18||0),xe=.071*Gt(R*3.18+V)*(1-.78*Kn);Co+=((et*.368+ht*.162+xe-Pn)*(74-11*Kn)-(12+3.1*Kn)*Co)*an,Pn+=an*Co}Or=nn(Or,Q*.441+ht*.394,yn);let vr=1-.53*(H.rain||0);Z.userData.flow30.value.set(mt?0:vr*(.063*Gt(2.17*R+V)+Pn*.33),mt?0:vr*(.051*hn(3.43*R+V)+.18*Or),mt?0:vr*(.051+.068*Q),mi(.48*at.pain+.42*at.anger+.62*Ft+.51*Q));for(let Be=0;Be<pt.length;Be++){let wi=pt[Be],an=1-.29*(H.rain||0),Kn=Be%3*.07;wi.rotation.set(.049*Gt(R*2.81+V+Be)+Or*an+.072*Q*Gt(9*R-Kn*7+Be),.07*hn(R*2.23+V+Be)+Pn*(.091+Kn),Oe(-.44,bi(.44,Pn*(.593+Kn)*an))+.032*Gt(R*3.109+V+Be))}}return{root:ir,move:Ic,dispose(){Z.dispose();for(let R of ir.children)R.geometry.dispose()}}}var c_=new Dr({visible:!1});function x4(n,t,e,i,s,r=null){let o=-1,a,c;return function(h,f,d,p,g,b,v){let m=r?0:Wd(n);o!==m&&(o=m,a&&(t.remove(a.root),a.dispose(),a=null),c=r?r.face:n==="guide"?{...V0("ranger"),hair:1,tint:1,skin:2,eyes:3}:Ca(n)?.face||Xd(n),t.material=c.helmet?e:c_,t.castShadow=!!c.helmet,c.helmet||(a=a_(n,c,e,r),t.add(a.root)),d=!0);for(let x of i)x&&(x.visible=!!c.helmet);a&&a.move(h.time||0,h,f,d,s,p,g,b,v>.61)}}var{sin:no,cos:Ao,PI:Yd}=Math,H0=2*Yd;function v4(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g,b]=e,{egg:v,tri:m,quad:x,fin:w,badge:_,horn:A,tube:E,shell:M,dye:L,V:F}=i,u=t==="knight",y=t==="arcane",C=t==="ranger",S=t==="shade",P=[-1,1];function N(I,T,G,B,W=.008){let X=F(...T),q=F(...G),O=X.clone().lerp(q,.4),J=F(G[1]-T[1],T[0]-G[0],0).normalize().multiplyScalar(B),nt=O.clone().sub(J),ot=O.clone().add(J);O.z+=W,m(X,ot,O,I,.59),m(ot,q,O,I,.83),m(q,nt,O,I,1.25),m(nt,X,O,I,1.01)}function k(I,T,G=.006){for(let B=1;B<T.length;B++)E(I,T[B-1],T[B],G,G,4,0)}if(n==="head"){if(C){let I=L(14986375),T=L(16428417),G=L(12343123),B=L(3610652),W=L(1273431),X=L(16772060),q=L(9191718);for(let O of P){let J=.052*O;v(X,J,.002,.138,.027,.014,.009,10),v(W,J,.002,.146,.011,.013,.004,9),v(B,J,.002,.15,.0065,.008,.003,8),v(b,J-.003,.007,.153,.0027,.0025,.001,5),A(B,[[O*.025,.004,.145,.001],[O*.047,.016,.149,.003],[O*.073,.012,.14,.004],[O*.089,.015,.119,.001]],5),A(q,[[O*.025,.027,.145,.004],[O*.064,.04,.132,.007],[O*.091,.034,.114,.001]],5);for(let nt=0;nt<3;nt++)v(L(11756105),(.06+nt*.011)*O,-.028+nt%2*.007,.142-nt*.008,.002);A(q,[[O*.033,.122,.111,.042],[O*.094,.071,.122,.029],[O*.11,-.03,.12,.021],[O*.085,-.138,.118,.001]],6),A(L(12676665),[[O*.017,.132,.149,.004],[O*.089,.069,.151,.008],[O*.116,-.053,.14,.004],[O*.1,-.162,.111,1e-4]],4);for(let nt=0;nt<3;nt++){let ot=[O*.141,.026,.067-nt*.027],vt=[O*(.314-.026*nt),.125+.066*nt,-.076-.024*nt];N(nt===1?p:s,ot,vt,.038,.019),N(l,[ot[0],ot[1],ot[2]+.021],vt,.006)}k(l,[[O*.134,-.09,.118],[O*.142,-.15,.122]],.005),_(l,O*.142,-.155,.123,.02,.036),_(g,O*.142,-.155,.138,.011,.022),N(l,[O*.151,.049,.067],[O*.016,.159,.18],.012)}A(I,[[0,.013,.143,.009],[0,-.041,.157,.015],[0,-.055,.15,.011]],8),v(T,0,-.043,.164,.013,.011,.009),v(G,0,-.093,.144,.022,.005,.004,7),A(B,[[-.032,-.085,.137,.001],[0,-.089,.147,.0028],[.032,-.085,.137,.001]],6),_(g,0,.175,.192,.019,.027,.011)}if(u){for(let I of P){for(let T=0;T<4;T++){let G=[I*.161,.011,.066-.019*T],B=[I*(.312-.018*T),.086+.055*T,-.023-.034*T];N(T===3?l:r,G,B,.035,.02),N(l,[G[0],G[1],G[2]+.022],B,.007)}k(l,[[0,.131,.162],[I*.075,.116,.15],[I*.142,.085,.097]]);for(let T=0;T<3;T++)v(r,I*(.041+.034*T),.082,.182-.017*T-.009*T*T,.007);_(l,.152*I,.006,.107,.026,.042),_(g,.152*I,.006,.125,.015,.023),k(r,[[0,-.173,.166],[I*.125,-.117,.114],[I*.134,-.056,.135]],.005)}_(l,0,.107,.193,.041,.067,.017),_(g,0,.106,.213,.023,.042,.012)}if(y||S){for(let I of P){if(y){for(let G=0;G<4;G++){let B=.023+G*.028;A(G%2?r:s,[[B*I,-.052,.219-G*.008,.028],[(B+.025)*I,-.153,.214-G*.009,.036],[I*(B-.01),-.315+G*.039,.173,5e-4]],6)}A(r,[[I*.003,-.037,.244,.019],[I*.063,-.057,.241,.027],[I*.113,-.043,.213,.017],[I*.144,-.005,.177,1e-4]],6),A(s,[[I*.023,.025,.225,.017],[I*.08,.052,.213,.021],[I*.128,.06,.16,.001]],5);continue}let T=[0,-.16,.239];N(s,[I*.128,-.049,.201],T,.027,.023),N(l,[I*.123,-.042,.206],[0,-.123,.266],.009),N(o,[I*.13,.095,.193],[I*.157,-.13,.185],.011);for(let G=0;G<3;G++){let B=I*(.023+G*.028);N(G===1?l:r,[B,-.066+G*.006,.25-G*.014],[B,-.116+G*.014,.25-G*.014],.006)}if(S){for(let G=0;G<3;G++)N(G%2?h:o,[I*.147,.021-.048*G,.166],[I*(.213+.011*G),.137-.071*G,-.017],.023,.014);k(l,[[0,.152,.19],[I*.136,.067,.207],[I*.162,-.032,.195],[I*.158,-.149,.169]],.004),A(o,[[0,.171,-.166,.037],[I*.12,.099,-.164,.032],[I*.197,-.049,-.067,.01]],5);for(let G=0;G<5;G++)N(r,[I*.117,.105-G*.023,.174],[I*.154,.096-G*.023,.198],.004)}}S&&(_(l,0,-.087,.255,.019,.044,.008),_(g,0,-.083,.265,.009,.025,.004))}if(y){for(let I=0;I<18;I++){let T=I*H0/18;v(I%3?l:g,.204*no(T),.206,-.009+.19*Ao(T),.011,.019,.011,5),N(I%2?l:p,[.373*no(T),.119,.309*Ao(T)-.019],[.265*no(T),.151,.227*Ao(T)-.016],.018)}for(let I=0;I<3;I++){let T=[-.137,.212,.109-I*.024],G=[-.415+.035*I,.446+.06*I,-.046-I*.041];N(I===2?r:p,T,G,.056,.03),N(l,[T[0],T[1],T[2]+.029],G,.008)}for(let I of P)N(l,[I*.138,.22,.11],[I*.044,.33,.092],.013)}}if(n==="plume")for(let I of P)for(let T=0;T<4;T++){let G=.29+T*.022;A(T===3?p:d,[[0,.186,.018,.021],[I*.045,G,-.052,.036],[I*(.076-.009*T),G-.022,-.213,.041],[I*.073,G-.122,-.319,.021],[I*.077,G-.29,-.39-.013*T,1e-4]],5)}if(n==="hand")for(let I=0;I<4;I++){let T=-.053+.034*I;E(s,[-.021,.067,T],[.05,.044,T],.017,.017,6),E(o,[.05,.044,T],[.071,.006,T],.017,.012,6),E(l,[.041,.05,T],[.047,.048,T],.018,.018,5,0)}if(n==="shin"||n==="fore"){let I=n==="shin";for(let T of P){let G=T*(I?.081:.066),B=I?-.018:-.16,W=I?.111:.084;N(o,[G,B,W],[0,B+(I?.108:.079),W],.028),N(l,[G,B,W+.004],[0,B+(I?.108:.079),W+.003],.007),N(r,[G,B,W],[T*.014,I?-.293:-.247,W-.019],.013),v(l,G*.9,B-.021,W+.009,.009)}I&&_(g,0,-.029,.154,.017,.041,.008)}if(n==="torso"){for(let I of P){if(u)for(let T=0;T<4;T++){let G=.238-.031*T;N(T%2?l:r,[I*.031,.409-.026*T,.242],[I*G,.49-.019*T,.174+.012*T],.018)}else{k(l,[[I*.196,.487,.15],[I*.164,.396,.194],[I*.076,.299,.222],[0,.257,.206]],.006);for(let T=0;T<5;T++)v(l,I*(.064+.029*T),.277+.039*T,.222-.012*T,.007);for(let T=0;T<3;T++)N(r,[I*.037,.106+.048*T,.181],[I*.201,.186+.048*T,.114],.009)}k(l,[[I*.204,.509,.143],[I*.134,.466,.197],[I*.078,.449,.235],[0,.409,.263]],.005);for(let T=0;T<3;T++)N(y?p:l,[I*.026,.412,.267],[I*(.163-.026*T),.437+.023*T,.196+.01*T],.012)}_(b,0,.415,.295,.009,.033,.004)}if(n==="hip"){for(let I of P){let T=[0,.006,.184],G=[I*.104,.001,.169],B=[I*.098,-.2,.202],W=[0,-.319,.225];w(d,[T,G,B,W],.018,"z"),k(l,[G,B,W],.008),N(p,[I*.009,-.252,.231],[I*.069,-.089,.218],.009);for(let X=0;X<4;X++)v(l,I*(.072+.035*X),.021,.169-.013*X,.006);if(y)for(let X=0;X<3;X++)N(X===1?l:p,[I*.187,.02,.03-X*.029],[I*(.204+.038*X),-.432+.052*X,.139-.082*X],.056,.026)}_(l,0,-.137,.227,.029,.075,.011),_(g,0,-.139,.238,.012,.042,.009)}if(n.startsWith("shoulder")){let I=n.endsWith("-1")?-1:1,T=u?1:y?.92:.74;for(let X=0;X<3;X++){let q=[I*.055*T,.049*T,.153*T-X*.043],O=[I*(.252+.031*X)*T,(.243-X*.046)*T,.04-X*.057];N(X===1?l:S?a:C?p:r,q,O,.041,.023),N(l,[q[0],q[1],q[2]+.023],O,.008)}let G=I*.127*T,B=-.039*T,W=.151*T;_(l,G,B,W,.05*T,.072*T,.021),_(o,G,B,W+.024,.035*T,.054*T),_(g,G,B,W+.037,.017,.031,.011)}if(n==="shield"){for(let I of P){k(l,[[0,.219,.119],[I*.181,.156,.064],[I*.161,-.074,.074],[0,-.257,.118]],.005);for(let T=0;T<4;T++){let G=.158-.045*T;N(T===3?l:r,[I*.026,G-.069,.147],[I*(.167-.009*T),G,.096],.019,.011)}for(let T=0;T<5;T++){let G=T*Yd/5,B=(T+1)*Yd/5;k(l,[[I*.089*no(G),.024+.093*Ao(G),.16],[I*.089*no(B),.024+.093*Ao(B),.16]],.006)}}_(b,0,.041,.189,.013,.032)}if(n==="weapon")for(let I of P){if(C)for(let T=0;T<4;T++){let G=.258+T*.066;N(T%2?r:p,[0,G*I,.107-T*.019],[.043*I,I*(G+.17),.208-T*.024],.031,.02),N(l,[0,G*I,.111-T*.019],[.044*I,I*(G+.17),.223-T*.024],.009)}if(y){for(let T=0;T<14;T++){let G=T*H0/14,B=(T+1)*H0/14;E(T%7===0?g:l,[I*.049*no(G),I*.049*Ao(G),.148+T*.028],[I*.049*no(B),I*.049*Ao(B),.176+T*.028],.007,.007,4,0)}for(let T=0;T<8;T++){let G=H0*T/8,B=G+H0/8;E(l,[.112*Ao(G),I*.109,.841+.177*no(G)],[.112*Ao(B),I*.109,.841+.177*no(B)],.007,.007,5,0)}}if(u||S)for(let T of P){for(let B=0;B<4;B++){let W=.31+B*(S?.081:.141),X=S?.041:.047;w(B===0?l:p,[[0,I*.035,W],[T*X,I*.022,W-.045],[T*X,I*.022,W-.019],[0,I*.035,W+.039]],.003)}let G=S?.124:.173;w(r,[[T*.046,I*.033,.166],[T*G,I*.023,.181],[T*G*1.17,I*.012,.26],[T*.091,I*.028,.21]],.011)}}}function y4(n,t,e,i,s,r,o){if(typeof document>"u")return;let a=document.createElement("canvas");a.width=320,a.height=480;let c=a.getContext("2d");if(!c)return;let l=new Sl(a);l.colorSpace=Ir;let h=new Gs({map:l,side:Vi,metalness:.07,roughness:.79});h.emissive=t.emissive;let f=[];for(let p=0;p<=s;p++)for(let g=0;g<=i;g++)f.push(g/i,1-p/s);n.setAttribute("uv",new rn(f,2));function d(p){let[g,b,v]=p?o(p):r,m=u=>"#"+u.getHexString(),x=m(g),w=m(b),_=m(v),A=c.createLinearGradient(0,0,320,480);for(let[u,y]of[[0,w],[.38,"#fff5cd"],[.49,w],[.77,"#ffe9b2"],[1,w]])A.addColorStop(u,y);let E=p?.rarity??0;c.fillStyle=x,c.fillRect(0,0,320,480);let M=c.createLinearGradient(0,0,0,480);M.addColorStop(0,"rgba(15,9,21,.58)"),M.addColorStop(.33,"rgba(0,0,0,.03)"),M.addColorStop(1,"rgba(4,8,37,.24)"),c.fillStyle=M,c.fillRect(0,0,320,480);for(let u=0;u<800;u+=6)c.beginPath(),c.moveTo(u,0),c.lineTo(u-480,480),c.strokeStyle="rgba(0,0,19,.1)",c.lineWidth=2,c.stroke();c.strokeStyle=A,c.lineWidth=12,c.strokeRect(4,-12,312,488),c.lineWidth=3,c.strokeRect(16,-12,288,474);function L(u,y=A,C=0){c.beginPath();for(let S=0;S<u.length;S+=2)c.lineTo(u[S],u[S+1]);C?(c.lineWidth=C,c.strokeStyle=y,c.stroke()):(c.closePath(),c.fillStyle=y,c.fill())}function F(u,y,C,S=A){L([u,y-C,u+C*.57,y,u,y+C,u-C*.57,y],S)}c.save(),c.translate(160,0);for(let u of[-1,1]){c.save(),c.scale(u,1),L([6,378,132,309,132,30,126,30,126,298],A),L([0,386,138,313,138,401,128,387,128,334,0,391],A),L([0,439,84,387,47,418,84,417,92,382,121,370,103,432,26,432,0,453]);for(let y=0;y<6;y++)F(132,67+42*y,E>1?12:8,y%2?_:A);for(let y=0;y<6;y++)F(126-22*y,447,7,y%2?A:_);if(L([0,73,109,187,0,333,100,188],A),E>0&&L([0,67,118,186,0,349,112,187],_),e==="knight"){L([0,137,19,107,27,125,64,102,39,148,0,142]);for(let y=0;y<4;y++){let C=156+y*19,S=104-y*11;L([16,C+14,S,C-34+y*7,S-18,C+3,16,C+27])}L([0,145,16,165,7,244,0,304],u===1?_:A)}else if(e==="ranger"){for(let y=0;y<4;y++){let C=188+y*27,S=69+23*no(y*1.53);L([12,C,S*.31,C-41,S,C-80,S*.81,C-35]),L([18,C-13,S*.74,C-58,30,C-29],x)}L([0,106,38,172,6,147,8,295,0,278],_)}else if(e==="shade")L([5,137,86,163,66,213,50,172,16,163,58,217,12,281,24,220,4,183]),L([6,177,70,133,33,178],_),F(0,180,18,_);else{c.save(),c.rotate(0),c.beginPath(),c.arc(0,193,78,-1.34,1.34),c.strokeStyle=A,c.lineWidth=8,c.stroke(),c.restore();for(let y=0;y<4;y++)F(86*Ao(.47*y),193+86*no(.47*y),10,_);L([0,107,16,169,72,187,16,198,0,278]),L([0,138,10,185,0,220],_),F(41,234,11)}c.restore()}F(0,358,16,_),F(0,407,15,A),c.restore(),l.needsUpdate=!0}return d(null),{mat:h,draw:d}}var{sin:xs,PI:ri,min:_4,max:Zd,abs:hw}=Math,Fr=n=>Zd(0,_4(1,n)),Ie=n=>(n=Fr(n),n*n*(3-2*n)),l_=new Set(["slash","backhand","thrust","spin","heavy","counter","finish"]);function Wt(n,t,e,i){let s=e-t,r=i-e,o=s*r<=0?0:2*s*r/(s+r);if(n<0){let c=Fr(1+n);return t+(s*(3-2*c)-o*(1-c))*c*c}let a=Fr(n);return e+r*a*a*(3-2*a)+o*a*(1-a)*(1-a)}function Ce(n,t,e,i){let s=[];for(let r=0;r<6;r++)s.push(Wt(n,t[r],e[r],i[r]));return s}function h_(n){let{act:t,t:e,b:i,hit:s,drive:r,side:o}=n;if(n.turn=Wt(i,-.78*o,.61*o,.98*o),n.bank=Wt(i,.21*o,-.11*o,-.28*o),n.bend=Wt(i,-.07,.27,.39),n.right=Ce(i,[.036,1.34,.57,.11,-.29,.21],[.54,1.32,.19,.09,.33,.23],[.58,1.17,.09,.16,.53,.27]),t==="slash")n.left=Ce(e,[-.62,1.56,.04,.5,-1.73,-.28],[-.16,1.34,.838,-.145,.128,-.39],[.362,1.01,.36,-.4,1.48,-.31]);else if(t==="backhand")n.left=Ce(e,[.29,1.06,.362,-.588,1.46,.51],[-.237,1.154,.79,.05,.19,.52],[-.729,1.645,.12,.593,-1.491,.49]),n.right=Ce(i,[.613,1.412,.2,.11,.73,.11],[.387,1.197,.534,.03,.19,.15],[.153,1.224,.622,.167,-.19,-.25]);else if(t==="thrust"||t==="counter"){let a=t==="counter";n.turn=Wt(i,a?-.68:-.24,.975,.703),n.bend=Wt(i,.096,.413,.225),n.bank=-.096,n.sink=Wt(i,a?.084:.143,.173,.133),n.step=a?.29:.402,n.shift=Wt(i,-.091,.262,.136),n.right=Ce(i,[.055,1.326,.663,.141,-.296,-.043],[.551,1.183,.017,.19,.751,.41],[.504,1.184,.303,.019,.212,.038]),n.left=Ce(e,a?[-.343,1.416,.424,.443,1.033,.431]:[-.416,1.192,.076,.148,.22,.93],[-.089,1.252,1.067,.014,.056,1.29],[-.17,1.213,.694,a?-.49:.003,a?1.45:.109,1.17])}else if(t==="spin")n.pivot=2*ri*Ie((n.u-.035)/(s-.035)),n.turn=Wt(i,-.53,.61,1.09),n.bend=.175,n.sink=.17-.111*r,n.bank=Wt(i,.262,.026,-.32),n.left=Ce(e,[-.81,1.003,.145,-.143,-1.37,.11],[-.133,1.271,.917,-.02,.105,.035],[.45,1.337,.307,.136,1.745,.022]),n.right=Ce(i,[.684,1.23,.1,.132,1.26,.251],[.544,1.234,-.175,.04,1.55,.18],[.297,1.141,-.191,.191,1.982,.337]);else{let a=t==="finish",c=a?.355:.069;n.turn=Wt(i,-.31,.491,.678),n.bend=Wt(i,-.337,.442,.728),n.bank=Wt(i,.083,-.079,-.161),n.step=a?.44:.342,n.sink=Wt(i,.145,.186,.266),n.lift=c*Wi(n.u,.15,s+(a?.025:.007)),n.shift=Wt(i,-.099,.185,.21),n.left=Ce(e,[-.314,1.96,.11,a?2.36:1.923,-.153,1.499],[-.149,1.343,.884,-.108,.113,1.482],[-.176,.896,.811,-.527,.11,1.52]),n.right=Ce(i,[.496,1.467,.493,.045,.316,.231],[.649,1.29,.048,.045,1.113,.485],[.581,1.303,.079,-.179,.847,.146])}}function f_(n){let{act:t,t:e,b:i,hit:s,side:r}=n;if(n.turn=Wt(i,-.668*r,.792*r,.926*r),n.bank=Wt(i,.33*r,-.165*r,-.355*r),n.bend=Wt(i,.378,.535,.382),n.sink=Wt(i,.217,.151,.239),n.shift=Wt(i,-.05,.224,.16),n.left=Ce(e,[-.566,1.398,.141,.129,-1.46,-.379],[-.106,1.314,.931,-.127,.106,-.318],[.316,1.209,.482,-.187,1.746,-.421]),n.right=Ce(e,[.213,1.301,.562,.12,-.728,-.14],[.581,1.043,-.119,-.164,1.68,.56],[.426,1.135,.24,.433,.859,.47]),t==="backhand"||t==="counter"){let o=t==="counter";n.step=o?.329:.245,n.lead=1,n.left=Ce(i,[-.234,1.365,.475,.41,o?1.23:.45,.232],[-.486,1.276,.003,.121,-1.71,.626],[-.607,1.152,-.024,-.23,-1.957,.329]),n.right=Ce(e,o?[.118,1.324,.421,.677,-1.206,.371]:[.493,.921,.242,-.393,1.739,-.606],[.175,1.226,1.034,.131,-.19,-.443],[-.187,1.727,.352,.568,-1.538,-.496])}else if(t==="thrust")n.turn=Wt(i,-.062,.952,.625),n.bend=Wt(i,.183,.638,.341),n.sink=Wt(i,.224,.246,.186),n.step=.445,n.shift=Wt(i,-.114,.288,.169),n.left=Ce(e,[-.526,1.241,-.069,.212,.541,1.21],[-.047,1.202,1.158,.017,.032,1.421],[-.261,1.142,.747,-.163,-.481,1.088]);else if(t==="spin")n.pivot=-2*ri*Ie((n.u-.021)/(s-.021)),n.lead=1,n.turn=Wt(i,.88,-.62,-.991),n.bank=Wt(i,-.31,.037,.396),n.bend=.179,n.foot=.13,n.lift=.152*Wi(n.u,.093,s+.116),n.right=Ce(e,[.805,1.561,.193,.259,1.65,.18],[.185,1.322,.936,-.028,-.221,.092],[-.321,1.113,.381,-.2,-1.501,.191]),n.left=Ce(e,[-.511,1.127,-.172,-.113,-1.916,.436],[-.693,1.156,.128,-.061,-1.69,.195],[-.497,1.201,-.066,.242,-1.837,.178]);else if(t==="heavy"||t==="finish"){let o=t==="finish";o&&(n.pivot=2*ri*Ie((n.u-.123)/(s-.181))),n.lift=(o?.406:.156)*Wi(n.u,.104,s+.077),n.turn=Wt(i,.208,-.061,-.137),n.bend=Wt(i,-.153,.467,.639),n.bank=Wt(i,.15,-.061,-.174),n.sink=Wt(i,.215,.126,.31),n.step=.334,n.shift=Wt(i,-.09,.198,.223),n.left=Ce(e,[-.495,1.781,.267,1.14,-1.053,-.877],[-.134,1.428,.921,-.061,.405,-.824],[.283,1.126,.515,-.575,1.542,-.679]),n.right=Ce(e,[.428,1.656,.124,1.067,.987,.81],[.167,1.222,.861,-.096,-.44,.786],[-.291,.947,.377,-.706,-1.663,.66])}}function Wi(n,t,e){let i=Fr((n-t)/(e-t));return 4*i*(1-i)}function b4(n){let{act:t,hit:e,u:i,b:s}=n,r=t==="finish",o=t==="spin"||r,a=t==="thrust",c=t==="counter",l=t==="heavy",h=Ie((i-e*.147)/(e*.798)),f=Ie((i-e)/.115),d=xs(f*ri),p=r?-1.26:o?1.117:a?-.878:t==="backhand"?.736:c?-.531:l?-.062:-.23,g=r?-.276:o?-.144:a?.122:l?.024:0,b=l||r?.603:c?.397:.539;n.pull=b*h*(1-f),n.kick=d,n.notch=Ie(i/(e*.48))*(1-Ie((i-e)/.057)),n.turn=.488+.508*h-.314*f,n.bank=-p*.181+.055*d,n.bend=(o?-.071:a?.159:l?.127:.052)-.159*d,n.sink=a?.373:c?.209:o?.161-.104*h+.172*f:l?.117:.056,n.step=c?-.193:a?.322:.214,n.shift=(c?-.164:-.049*h)-.068*d,n.x=p*.052,n.foot=a?.13:.052,o&&(n.lift=(r?.489:.282)*Wi(i,.207*e,e+.243),n.bank+=.108*n.lift),n.left=Ce(s,[-.324,1.284,.438,g+.23,-.64,p*.453],[-.168,1.431,.861,g,-.021,p],[-.229,1.459,.743,g+.11,-.166,p*1.11]),n.left[1]+=.086*d,n.left[2]-=.067*d,n.left[3]+=.151*d}function u_(n){let{act:t,t:e,b:i,hit:s,u:r,side:o}=n,a=t==="finish"||t==="heavy",c=t==="spin",l=t==="counter",h=t==="thrust";if(n.turn=Wt(i,-.53,.776,.518),n.bank=Wt(i,.226*o,-.092*o,-.242*o),n.bend=Wt(i,-.183,.249,.257),n.step=h?.27:.181,n.sink=Wt(i,.096,.046,.138),n.shift=Wt(i,-.11,.094,.03),n.right=Ce(i,[.103,1.376,.49,.745,-.937,.944],[.516,1.523,.24,.371,.211,.521],[.642,1.281,.007,.176,.147,.791]),a){let f=t==="finish";n.bend=Wt(i,-.29,.241,.452),n.lift=(f?.394:.146)*Ie(r/(s*.805))*Ie((1-r)/.323),n.turn=Wt(i,-.266,.45,.528),n.step=.22,n.left=Ce(e,[-.476,1.85,.068,1.93,-.62,.28],[-.415,1.593,.697,-.255,.27,1.127],[-.411,1.066,.62,-.462,.398,1.713]),n.right=Ce(i,[.339,1.676,.184,1.053,-.23,.49],[.09,1.386,.709,.226,-.34,.753],[.251,1.218,.664,.197,-.15,.496])}else c?(n.pivot=2*ri*Ie((r-.021)/(s-.021)),n.lift=.255*Wi(r,.09,.826),n.left=Ce(e,[-.561,1.409,.141,.499,-1.353,.327],[-.377,1.483,.674,-.102,.24,1.344],[-.505,1.277,.475,.681,.961,2.025])):t==="backhand"?(n.turn=Wt(i,.014,.523,.317),n.left=Ce(e,[-.622,1.118,.25,.085,-.807,.322],[-.405,1.344,.635,.019,.327,.63],[-.557,1.579,.227,1.241,.513,1.162])):h||l?(n.bend=Wt(i,.06,.33,.217),n.shift=Wt(i,l?-.144:-.031,.16,.02),n.left=Ce(e,[-.526,1.259,.062,l?1.346:.164,.226,.312],[-.364,1.285,.951,.021,.263,1.451],[-.39,1.352,.519,.288,.451,1.903]),n.right=Ce(i,[.057,1.525,.546,.542,-.448,.43],[.064,1.35,.489,.151,-.643,1.299],[.137,1.329,.398,.331,-.337,1.62])):n.left=Ce(e,[-.548,1.245,.071,1.412,-1.021,-.251],[-.367,1.443,.689,-.068,.252,.326],[-.457,1.299,.491,-.223,.602,.842])}var d_={knight:h_,shade:f_,ranger:b4,arcane:u_};function p_(n,t,e){let{u:i,hit:s,t:r,b:o}=t,a=(l,h,f)=>l*Wi(i,h,f),c=(l,h,f)=>l*Ie((i-h)/(f-h));if(n==="knight")e===1?(t.pivot=c(2*ri,.035,s-.023),t.step=.396,t.foot=.13,t.bend=Wt(o,.26,.187,.417),t.bank=Wt(o,.26,-.04,-.35),t.turn=Wt(o,-.81,.68,1.19),t.sink=.134,t.shift=Wt(o,-.14,.16,.17),t.left=Ce(r,[-.815,1.31,-.033,-.18,-1.55,.18],[-.171,1.261,.924,.05,.12,.064],[.32,1.411,.416,.197,1.772,.41]),t.right=Ce(o,[.364,1.264,.406,.31,-.13,.53],[.471,1.16,-.16,.31,1.08,-.09],[.296,1.126,-.08,-.237,1.89,-.21])):e===2?(t.shift=Wt(o,-.116,.284,.064),t.sink=Wt(o,.068,.274,.197),t.step=.489,t.turn=Wt(o,-.68,1.057,.576),t.bend=Wt(o,-.036,.531,.071),t.left=Ce(r,[-.431,1.157,-.119,.32,.076,1.46],[-.094,1.444,1.091,.011,.073,1.336],[-.397,1.201,.401,-.19,.67,.67]),t.right=Ce(o,[.077,1.488,.679,.38,-.1,-.28],[.678,1.117,-.185,.34,1.21,.48],[.35,1.286,.32,.1,.79,.119])):e===3?(t.turn=Wt(o,.81,-.43,-.789),t.bank=Wt(o,-.272,.29,.48),t.bend=Wt(o,-.044,.341,.461),t.lead=1,t.step=.369,t.lift=a(.21,.23,s+.035),t.sink=.131,t.shift=Wt(o,.03,.18,.153),t.left=Ce(r,[.261,1.757,.469,.957,1.129,-.41],[-.115,1.531,.875,-.261,.081,-.876],[-.672,.946,.12,-.715,-1.842,-1.07]),t.right=Ce(o,[.607,1.043,.39,-.27,.816,.311],[.382,1.281,.407,.054,.21,.211],[.086,1.381,.572,.34,-.351,.178])):(t.turn=Wt(o,-.901,.688,.812),t.sink=Wt(o,.398,.095,.138),t.lift=a(.292,.36,.83),t.bank=Wt(o,.22,.106,-.344),t.bend=Wt(o,.493,.024,-.241),t.shift=Wt(o,-.13,.17,.126),t.left=Ce(r,[-.506,1.007,.194,-.669,-1.17,-.821],[-.166,1.117,.926,-.041,.149,-.927],[.223,1.791,.507,1.117,.997,-.949]));else if(n==="shade")if(e===1)t.pivot=c(-2*ri,.024,s-.012),t.lead=1,t.lift=a(.264,.077,.71),t.turn=Wt(o,.653,-.621,-1.091),t.bank=Wt(o,-.157,.041,.242),t.sink=.189,t.step=.378,t.foot=.14,t.left=Ce(o,[-.572,1.435,.206,.339,-.527,.48],[-.641,1.319,-.019,.228,-1.674,.81],[-.476,1.598,-.167,.203,-1.863,.328]),t.right=Ce(r,[.634,1.413,.022,.146,1.582,-.126],[.147,1.406,.967,-.078,-.161,.072],[-.249,1.152,.339,-.338,-1.812,.34]);else if(e===2)t.pivot=0,t.lift=0,t.sink=Wt(o,.216,.335,.207),t.shift=Wt(o,-.031,.331,-.085),t.turn=Wt(o,-.406,1.003,.24),t.bend=Wt(o,.17,.716,.295),t.step=.447,t.left=Ce(r,[-.422,1.153,-.086,.072,.149,-1.29],[-.11,1.33,1.2,.152,.093,-1.51],[-.37,1.333,.166,.391,-.27,-1.18]),t.right=Ce(o,[.168,1.549,.336,.643,-.15,.571],[.55,1.492,-.281,.351,1.667,.419],[.33,1.427,.16,.201,.616,.281]);else if(e===3){t.pivot=0,t.lift=a(.47,.208,s+.221),t.lead=1,t.step=.23,t.turn=Wt(o,-.174,.038,.651),t.sink=.218,t.bend=Wt(o,.33,.13,-.123),t.bank=Wt(o,-.363,.11,.24);for(let l of[-1,1])t[l===1?"right":"left"]=Ce(r,[l*.423,.943,.138,-.887,l*1.35,l*.557],[l*.159,1.14,.94,-.155,-l*.245,l*.937],[-l*.301,1.776,.435,.671,-l*1.73,l*.738])}else t.pivot=c(2*ri,.022,.438),t.lift=0,t.shift=Wt(o,-.037,.205,.251),t.sink=Wt(o,.105,.406,.277),t.turn=Wt(o,-.753,.541,.993),t.bank=Wt(o,.307,.083,-.207),t.bend=Wt(o,.287,.526,.341),t.left=Ce(r,[-.659,1.431,.14,.27,-1.48,.342],[-.12,1.319,.986,.173,.172,.044],[.247,1.592,.264,.378,1.65,.098]),t.right=Ce(r,[.274,1.471,.316,.723,-.593,1.451],[.489,1.208,.081,.303,1.077,.541],[.673,1.269,-.274,.137,1.66,1.13]);else n==="ranger"?e===1?(t.lift=0,t.sink=.422-.092*t.kick,t.bend=.253,t.step=.441,t.left[3]=.153,t.left[5]=.98,t.turn+=.18,t.bank=-.241):e===2?(t.pivot=c(2*ri,.004,.407),t.lift=a(.278,.158,.764),t.left[5]=.331,t.left[3]=-.11,t.sink=.124,t.bank=-.128,t.foot=.12,t.pull*=Ie((i-.195)/.31)):e===3?(t.lift=0,t.lead=1,t.step=.37,t.shift=Wt(o,-.124,.247,.152),t.sink=Wt(o,.177,.092,.331),t.left[5]=-.077,t.left[3]=.04,t.bank=-.063,t.turn=Wt(o,-.096,1.18,.55),t.left[1]+=.166):(t.lift=a(.4,.074,.839),t.x=Wt(o,-.123,.191,.33),t.step=-.195,t.bank=Wt(o,-.417,.383,.062),t.bend=-.239,t.left[3]=-.193,t.left[5]=1.146,t.shift=Wt(o,.187,-.101,-.29)):n==="arcane"&&(e===1?(t.pivot=c(2*ri,.033,s-.066),t.lift=a(.275,.067,.731),t.turn=Wt(o,-.741,.786,1.001),t.bank=Wt(o,.268,.044,-.277),t.left=Ce(r,[-.721,1.038,-.049,.39,-1.663,-.54],[-.367,1.366,.747,-.119,.36,.36],[.208,1.542,.46,.551,1.41,.671])):e===2?(t.lift=0,t.step=.331,t.sink=Wt(o,.03,.401,.345),t.left=Ce(r,[-.406,1.94,.286,1.362,.46,.071],[-.408,.99,.662,1.44,.464,.03],[-.423,1.012,.681,1.391,.332,.154]),t.right=Ce(r,[.464,1.89,.118,.381,.408,.71],[.183,.751,.833,-.696,-.419,1.271],[.43,.753,.613,-.32,-.221,.393])):e===3?(t.lift=a(.588,.036,.794),t.bend=Wt(o,-.468,.389,.635),t.bank=Wt(o,-.231,.123,.278),t.left=Ce(r,[-.583,1.831,.097,1.36,-.319,1.21],[-.61,1.418,.346,.81,-.133,.663],[-.438,1.08,.318,.188,.331,.552]),t.right=Ce(r,[.561,1.948,.198,1.346,.269,.682],[.051,1.151,.929,-.47,.12,1.214],[.198,.859,.517,-.939,.42,.787])):(t.lift=0,t.sink=.131,t.turn=Wt(o,-.457,.84,.511),t.shift=Wt(o,-.21,.26,.118),t.step=.344,t.left=Ce(r,[-.433,1.324,.114,.421,-.581,1.316],[-.208,1.417,.949,-.12,.166,1.372],[-.39,1.544,.264,.37,1.115,1.541]),t.right=Ce(o,[.107,1.452,.79,.11,-.32,.174],[.562,1.192,-.149,.612,1.521,.276],[.463,1.122,.278,.301,.673,.654])))}function ks(n,t,e,i=.49,s=!1,r=0){if(!l_.has(t))return null;let o=Zd(.25,_4(.72,i)),c=t==="finish"||t==="heavy"?.229:n==="ranger"?.285:n==="shade"?.244:.216,l=(e-o)/c,h=(e-o+.043)/(.057+c),f=t==="backhand"||n==="shade"&&t==="counter"?-1:1,d=o*(t==="finish"?.47:.517),p=t==="finish"?.233:.319,g=Ie(e/d)*Ie((1-e)/p),b=Ie((e-o+c+.08)/c),v={act:t,u:e,hit:o,t:l,b:h,weight:g,drive:b,side:f,lead:-1,step:.243,foot:.074,lift:0,pivot:0,x:0,shift:Wt(h,-.088,.143,.126),sink:Wt(h,.094,.118,.145)};return s?m_(n,v):d_[n](v),t==="finish"&&r>0&&r<5&&p_(n,v,r),n==="ranger"&&(v.reach=Ie(e/(o*.21))*(1-Ie((e-o*.195)/(o*.31))),v.weight=Zd(v.weight,Ie(e/(o*.207))*v.reach),v.notch*=1-v.reach,v.bank-=.092*v.reach,v.turn-=.26*v.reach),v}function m_(n,t){let{t:e,b:i,u:s,hit:r}=t;if(t.shift=Wt(i,-.143,.224,.174),t.sink=Wt(i,.184,.136,.196),t.bend=Wt(i,.138,.419,.27),t.bank=Wt(i,-.18,.124,.15),t.turn=Wt(i,.323,-.83,-.5),t.lead=1,t.step=.386,n==="knight")t.left=Ce(e,[-.386,1.494,.546,.756,.264,.811],[-.581,1.24,.037,.494,-1.031,1.346],[-.541,1.227,.153,.132,-.921,1.17]),t.right=Ce(e,[.358,1.391,.225,.063,.804,-.311],[.04,1.281,1.048,.043,-.043,.061],[.196,1.317,.799,.164,.452,.34]);else if(n==="shade")t.bend=Wt(i,.273,.61,.296),t.turn=Wt(i,.048,.008,.271),t.left=Ce(e,[-.493,.915,.137,-.472,-.696,1.23],[-.147,1.236,.947,.147,.106,1.47],[-.568,1.563,.531,.476,-.918,1.111]),t.right=Ce(e,[.497,.96,.095,-.377,.641,-1.077],[.16,1.307,.87,.15,-.115,-1.363],[.568,1.552,.453,.581,.925,-1.216]);else if(n==="arcane")t.bend=Wt(i,-.21,.321,.338),t.turn=Wt(i,.05,.391,.113),t.left=Ce(e,[-.481,1.582,.242,1.624,-.803,.653],[-.516,1.216,.774,.932,-.631,.374],[-.607,1.111,.638,.908,-.873,.186]),t.right=Ce(e,[.371,1.326,.054,1.123,-.451,.841],[.027,1.348,.878,.062,-.037,.817],[.238,1.375,.523,.317,.046,.74]);else{b4(t);let o=Ie(s/(r*.87));t.left[5]=.22+1.116*o,t.left[1]-=.093*o,t.pull*=1.067,t.kick*=1.15,t.sink+=.102*o,t.bank-=.31*o,t.shift=-.089*o,t.lead=-1,t.step=.317}}function w4(n,t,e=.49){let i=(t-e)/.174,s=(t-e+.046)/.257,r=Ie(t/.271),o=r*Ie((1-t)/.325),a={t:i,b:s,u:t,weight:o,hit:e,drive:Ie((t-.189)/.264),x:0,turn:Wt(s,-.622,.313,.52),step:.294,foot:.12,lead:-1,lift:0,pivot:0,sink:Wt(s,.174,.098,.189),bank:Wt(s,.14,-.121,-.211),bend:Wt(s,-.251,.412,.559),shift:Wt(s,-.143,.104,.138)};return n==="ice"?(a.lift=.186*Wi(t,.152,.778),a.bend=Wt(s,.357,-.163,-.083),a.turn=-.12,a.left=Ce(i,[-.132,1.203,.512,.571,1.463,.971],[-.871,1.487,.105,.174,-1.337,1.034],[-.764,1.481,-.064,.498,-1.668,1.328]),a.right=Ce(i,[.09,1.36,.584,.246,.243,.543],[.826,1.517,.048,.544,1.143,.834],[.747,1.411,-.03,.595,1.351,.741])):n==="dune"?(a.turn=Wt(s,-.993,.473,1.132),a.bend=Wt(s,.071,.241,.333),a.left=Ce(i,[-.761,1.446,-.091,.143,-1.951,.083],[-.124,1.361,.936,-.067,.084,.013],[.398,1.204,.474,-.221,1.763,-.126]),a.right=Ce(i,[.176,1.413,.611,.216,.041,.417],[.537,1.176,.126,.055,.691,.671],[.518,1.211,-.096,.163,1.533,.676])):n==="ember"?(a.turn=Wt(s,-.318,.201,.446),a.bend=Wt(s,-.339,.28,.515),a.lift=.295*Wi(t,.107,.641),a.left=Ce(i,[-.608,1.824,.158,1.191,-.69,1.048],[-.582,1.337,.682,.211,-.421,1.51],[-.542,.832,.509,-.26,-.311,1.56]),a.right=Ce(i,[.554,1.873,.269,1.278,.976,.793],[.293,1.462,.713,.262,.074,.745],[.117,.841,.417,-.469,-.123,.421])):(a.lift=.237*Wi(t,.137,e-.016),a.bend=Wt(s,-.453,.548,.867),a.sink=Wt(s,.119,.177,.293),a.left=Ce(i,[-.197,1.967,.072,2.369,-.089,1.559],[-.125,1.126,.921,-.395,.019,1.547],[-.168,1.058,.753,-.307,.057,1.536]),a.right=Ce(i,[.329,1.714,.446,1.126,-.094,.619],[.428,1.296,.256,.146,.481,.641],[.507,1.412,.183,.182,.871,.773])),a}function M4(n,t,e,i){let s=g_(n,t,e,i),r=t.stroke?.zone;if(!s)return null;if((r==="head"||r==="arm"||r==="leg")&&t.act!=="finish"&&!t.art){let a=r==="head"?.52:r==="leg"?-.58:.13,c=Ie((i-s.hit+.287)/.19)*Ie((s.hit+.236-i)/.15);s.bend-=a*.196*c,s.sink+=Math.max(0,-a*.192*c);for(let l of[s.left,s.right])l&&(l[1]+=a*.36*c,l[3]+=a*(n==="ranger"?.29:.591)*c)}let o=t.weapon18||t.stroke?.weapon18||0;if(n==="knight"&&o&&!t.art&&!t.breaker){let a=o===2,c=t.charging?1:Ie((s.hit-i)/(s.hit*.69)),l=Ie((i-s.hit)/.27),h=xs(l*ri),f=e==="backhand"?-1:1,d=e==="heavy"||e==="finish";if(a){let p=d?1.54:.36*f;s.left[5]+=(p-s.left[5])*.82,s.turn-=c*.341*f,s.bend+=l*.136-c*.16,s.sink+=.108*l+.066*c,s.bank-=.18*c*f,s.left[0]-=c*.14,s.left[1]+=c*(d?.064:.39)-.092*h,s.left[2]-=.114*c,s.left[3]+=c*(d?.18:1.04)-.261*h,s.left[4]*=1-.28*c,s.right[1]+=.14*c,s.lift*=.46}else s.left[0]-=c*.167*f,s.left[1]+=(c*.197-h*.067)*f,s.left[3]+=(c*.41-l*.079)*f,s.left[4]+=(l*.34-c*.215)*f,s.left[5]+=(d?.11:.282)*f,s.bank+=.194*l*f,s.turn+=(l*.284-c*.198)*f,s.sink+=.038*l}if(n==="ranger"&&!t.art){let a=Ie((s.hit-i)/s.hit),c=s.reach||0,l=Fr((i-s.hit)/.31),h=xs(ri*l)*Math.exp(-2.8*l);s.turn-=c*.21,s.bank-=.08*c,s.left[1]-=.087*c,s.left[2]-=.034*a,s.left[5]+=.233*c+.113*h,s.left[3]+=.073*xs(15*l)*h,s.bend-=.106*h}if(n==="arcane"&&!t.art){let a=t.charging?Fr(t.charging/.9):Fr(i/s.hit),c=e==="backhand"||e==="spin"?-1:1,l=xs(a*ri)*c,h=a*ri*2;s.right[0]+=.183*Math.cos(h)*l,s.right[1]+=.186*xs(h)*l,s.right[2]+=.088*l,s.right[5]+=1.46*l,s.left[5]-=.36*l,s.turn+=.148*l,s.bank+=.093*xs(h)*l}if(n==="shade"&&!t.art){let a=Ie((s.hit-i)/.203),c=Ie((i-s.hit)/.207),l=e==="backhand"||e==="counter"?1:-1,h=l===1?s.left:s.right;h[1]+=.104*a,h[0]+=.063*l*a,h[5]+=.384*l*xs(c*ri),s.bank+=.151*l*(a-c),s.sink+=.057*(a+c)}if(t.tech20&&t.act===t.tech20.act&&x_(n,s,t.tech20,i),n==="knight"&&t.twoHand&&!t.art){let[a,c,l,h,f,d]=s.left;s.right=[a-.14*xs(f)*Math.cos(h),c-.14*xs(h),l-.14*Math.cos(f)*Math.cos(h),h,f,d]}return s}function g_(n,t,e,i){let s=t.art,r=t.stroke?.mode,o=Fr(t.charging||0),a=n==="ranger";if(o>0||r==="charged"){let c=t.contact??.55,l=o||Fr(t.stroke?.charge||.9),h=a?c*(.53+l*.45):.285,f=o?h:i<c?h+(c-h)*Ie(i/c):i,d=ks(n,"heavy",f,c),p=o?1:1-Ie(i/c);if(d.weight=o?Ie(o/.24):1-Ie((i-.71)/.29),d.lift*=1-p,d.sink+=.107*l*p,d.bend-=.09*l*p,a&&(d.left[3]*=1-.87*p,d.left[4]*=1-.97*p,d.notch=o?Ie(l*7):d.notch,d.pull=o?.617*l:d.pull),n==="knight"){let[g,b,v,m,x,w]=d.left;d.right=[g-.156*xs(x)*Math.cos(m),b-.156*xs(m),v-.156*Math.cos(x)*Math.cos(m),m,x,w],d.turn*=.38,d.left[0]*=.69}return d}if(r==="sweep"){let c=ks(n,"spin",i,t.contact),l=n==="shade"?c.right:c.left;return c.sink+=.226*c.weight,c.lift=0,c.bend+=.309*c.weight,l[3]-=.48*c.weight,l[1]-=.093*c.weight,c.bank*=.45,c}if(n==="shade"&&(e==="run"||e==="idle")&&(t.hidden||t.disarm>0)){let c=t.disarm>0?xs(ri*Fr(t.disarm/.48)):0,l=ks(n,"thrust",.41,.41);return l.weight=c||.33,l.lift=0,l.shift=.237*c,l.bank=.13,l.step=.12,l.bend=.57+c*.31,l.sink=.322+c*.146,l.left=[-.42,1.076,.22,.02,-1.23,.043],l.right=[.324-.19*c,1.092-.407*c,.28+.487*c,-.202,1.135,.121],l.turn=-.195,l}if(!s)return ks(n,e,i,t.contact,t.breaker&&!t.twoHand,t.variant||t.stroke?.variant||0);if(s==="knife"){let c=ks("shade","slash",i,.49);return c.left[2]+=.088*c.weight,c.shift+=.089*c.weight,c.bend+=.122*c.weight,c.pull=c.kick=c.notch=0,c}if(s==="rollshot"){let c=ks("ranger","counter",i,.65);return c.pull*=Ie((i-.331)/.269),c.notch*=Ie((i-.35)/.153),c.step=-.281,c.shift=-.119,c.bank=-.419*Math.sin(ri*i),c}if(s==="rush"){let c=ks("knight","heavy",i,.55,!0),l=Ie(i/.169)*(1-Ie((i-.51)/.256));return c.bank-=.276*l,c.sink+=.038*l,c.right[0]*=1-l,c.right[2]+=.258*l,c.left[4]-=.58*l,c}if(s==="throw"){let c=ks("knight","backhand",i,.59),l=Ie(i/.183),h=Ie((i-.193)/.217),f=Ie((i-.431)/.174);return c.weight=l*(1-Ie((i-.641)/.359)),c.turn=.68+.194*h-.318*f,c.bank=.08-.296*h+.299*f,c.bend=.32-.582*h+.744*f,c.shift=.234-.229*h+.322*f,c.sink=.154-.138*h+.18*f,c.step=.39,c.right=[.57,1.256,.203,.16,1.363,.144],c.left=[-.011-.185*h+.161*f,1.518+.486*h-.455*f,1.133-.516*h+.673*f,-.065,.044,.473],c}if(s==="fort"||s==="mirror"){let c=n==="knight",l=ks(n,"heavy",i,.32,!0),h=Ie(i/.218);return l.weight=h*(1-Ie((i-.451)/.549)),l.left=c?[-.511,1.371,.311,1.193,-.456,.41]:[-.416,1.492,.193,1.453,-.939,.32],l.right=[.096,1.433,.811,.16,-.079,.012],l.sink=.116,l.turn=-.42,l.bend=.113,l.step=.168,l}if(s==="trap"||s==="smoke"){let c=ks(n,"thrust",i,.49),l=s==="trap"&&t.trapThrow,h=l?.19:.472,f=Ie(i/.271),d=Ie((i-.224)/.277),p=Ie((i-.594)/.342),g=f*(1-d),b=d*(1-p);return c.weight=Ie(i/.251)*(1-Ie((i-.649)/.351)),c.turn=.22*g-.571*b,c.sink=h*(.412+.588*b),c.bend=l?-.144*g+.411*b:.224+.642*b,c.bank=.089*g-.137*b,c.shift=.211*b-.031*g,c.left=[-.463,1.372+.085*b,.28,.05,-1.279,1.509],c.right=l?[.31-.23*b,1.444+.311*g,.219-.424*g+.833*b,.295,1.22,.419]:[.299-.161*b,1.142-.503*b,.16+.613*b,-.46,1.61,.216],c.step=.434,c.lead=1,c.reach=c.pull=c.notch=c.kick=0,c}if(s==="harvest"){let c=i<.361?0:i<.619?1:2,l=Fr(.49+(i-[.23,.49,.74][c])*2.849),h=ks(n,["slash","backhand","heavy"][c],l,.49);return h.weight=Ie(i/.134)*(1-Ie((i-.815)/.185)),h.pivot=2*ri*Ie((i-.506)/.231),h.sink+=.084,h.lift*=.514,h}if(s==="ambush"){let c=ks("shade","heavy",i,.6);return c.lift=0,c.sink=.184,c.turn=.252*c.b,c.left[1]+=.307,c.right[1]+=.261,c}if(s==="glacier"||s==="elemental"){let c=ks("arcane",s==="glacier"?"thrust":"heavy",i,t.contact);return s==="elemental"&&(c.left[3]=1.463,c.left[4]=-.682,c.lift=.281*xs(ri*i),c.right=[.541,1.576+.438*xs(ri*i),.383,.741,.084,.331]),c}if(s==="veil"){let c=ks("shade","heavy",i,.31,!0);return c.left=[.081,1.289,.53,.45,1.281,-.042],c.right=[-.083,1.197,.48,.426,-1.371,.071],c.sink=.289,c.bend=.413,c}return null}function x_(n,t,e,i){let s=e.id,r=t.left,o=t.right,a=(h,f)=>xs(ri*Fr((i-h+f)/(2*f))),c=(h,f)=>Ie((i-h)/(f-h)),l=n==="shade"?-1:1;if(s===0&&(n==="knight"||n==="shade")){let h=n==="shade",f=h?.2:.24,d=h?.43:.47,p=h?.7:.72,g=a(f,.16),b=a(d,.167),v=a(p,.187);t.turn=l*(-.46+.98*g-.26*b+1.23*v),t.sink=.17+.08*b+.06*v,t.bend=.12+.22*g+.116*b+.34*v,t.bank=.14-.21*g+.16*b-.24*v,t.step=.345,t.shift=.13*g+.1*b+.232*v,t.weight=Ie(i/.114)*Ie((1-i)/.209),t.left=[-.519+.38*g+.44*v+.29*b,1.39-.194*g+.161*b-.144*v,.141+.69*g+.812*v+.27*b,.33-.54*g-.35*v,.18-1.42*(1-g)*(1-v)+1.62*b,.41-.54*v],t.right=h?[.418-.324*b,1.174+.18*b,.185+.73*b,.67-.42*b,1.41-1.61*b,-.51]:[.42+.18*g-.27*b,1.26+.11*g,.316+.45*b-.161*v,.17,.42-.37*b,-.246]}else if(n==="knight"){if(s===1){let h=a(.253,.34),f=a(.648,.24);t.step=.49,t.foot=.13,t.lift=.212*Wi(i,.144,.556),t.sink+=.18*f,t.bend-=.307*h,t.bank*=.35,r[1]+=.22*h-.24*f,r[5]=1.57,o[2]+=.232*h}else if(s===2||s===7){let h=a(.316,.176),f=a(.667,.198),d=a(.475,.184);t.turn=-.94*h+.48*f,t.bend=.204+.22*h+.26*f,t.sink=.172+.067*h-.079*d,t.step=.445,t.lead=1,t.shift=.254*h+.229*f,t.right=[.531-.406*h,1.28+.063*h,.233+.759*h,-.061,.56-.6*h,.099],r[0]=-.584+.393*f,r[1]=1.18+(s===7?.74:.39)*d+.22*f,r[2]=.108+.804*f,r[3]=-.396+.49*f+1.15*d,r[4]=-.706-.69*d+.821*f}else if(s===3){let h=a(.42,.265);t.step=.523,t.bend+=.262*h,t.sink+=.127*h,r[1]+=.153*h,r[2]+=.17*h,o[2]-=.12*h}else if(s===4){let h=a(.24,.205);t.lead=1,t.bend-=.163*h,t.turn-=h*.47,o[0]-=.186*h,o[1]+=.24*h,o[2]+=.385*h,o[4]-=.41*h,r[5]+=1.46*h}else if(s===5){let h=a(.56,.33);t.lift=.26*Wi(i,.29,.715),t.bank+=.24*h,t.sink-=.069*h,r[1]+=.258*h,r[5]=-.71,o[1]-=.201*h}else if(s===6){let h=a(.455,.358);t.turn=.12,t.step=.19,t.sink=.23,t.bend=.13,t.shift=.08,t.right=[.16,1.38+.313*h,.702,.024,.021,-.08],r[0]=-.51,r[1]+=.25*h,r[3]+=1.08*h}}else if(n==="ranger"){let h=a(t.hit,.29);if(s===0&&(r[5]=1.45*h,t.pull*=1.24,t.bank-=.31*h,t.step=.368),s===1&&(r[5]=-.044,t.turn+=.18*h,t.bend+=.137*h,t.pull*=1.22,t.sink+=.186*h),s===2&&(t.lift=.615*Wi(i,.045,.838),t.bend-=.273*h,r[3]-=.091*h,t.step=-.304,t.lead=1,t.bank+=.22*h),s===3&&(t.sink=.128,t.bend=-.311*h,r[1]+=.345*h,r[3]+=.41*h,r[5]=-.26,t.step=.149),s===4&&(t.sink+=.173*h,t.turn+=.257*h,t.bank+=.181*h,r[5]=-.711,r[1]-=.099*h,t.kick*=1.19),s===5&&(t.lead=1,t.bank=-.28*h,r[5]=1.371,r[2]+=.078*h,t.pull*=.87),s===6&&(t.sink=.28+.111*h,r[5]=1.46,r[3]-=.132*h,r[1]-=.081*h,t.shift+=.193*h),s===7){t.pivot=2*ri*c(.335,.661),t.lift=.311*Wi(i,.273,.724),t.step=.457;let f=a(.648,.154);r[5]=-.711+.92*f,t.pull+=.51*f,t.notch+=.8*f,r[1]+=.183*f}}else if(n==="arcane"){let h=a(.28,.28),f=a(.69,.274);if(s===0&&(t.bank=h*.21-f*.166,t.bend=h*.226-.26*f,t.turn=-.41+.97*f,t.right=[.086+.511*f,1.16+.2*h+.29*f,.42+.45*h,-.5+.9*f,.211,1.38*f],r[3]+=1.03*h,r[1]+=.211*f),s===1&&(t.sink+=.172*a(.692,.238),t.lift=.312*Wi(i,.11,.5),o[1]+=.441*h,o[3]+=1.26*h,r[2]-=.256*h),s===2&&(t.bank=-.152,t.turn=.142,t.step=.46,t.bend=.44-.52*c(.34,.475),t.sink=.383-.293*c(.29,.57),r[3]=1.535,r[1]=.836+.923*c(.26,.55),r[2]=.438,o[1]=r[1],o[2]=.603,o[3]=-.272+1.11*c(.33,.56)),s===3){let d=c(.111,.32)*(1-c(.638,.805));t.turn=.19,t.pivot=0,t.step=.206,t.bank=.11*d,t.bend=.388-.55*d,t.sink=.18-.15*d,t.lift=.218*d,t.weight=Ie(i/.18)*Ie((1-i)/.145),r[1]=.899+1.006*d,r[3]=1.311,o[1]=.826+1.04*d,o[2]=.66,o[3]=-.427+1.627*d}s===4&&(t.turn=.38*h-.536*f,t.bend+=.416*f,t.step=.42,o[1]+=.23*h,r[1]+=.211*f,r[2]+=.34*f),s===5&&(t.bank=.35*xs(i*2*ri),t.lift=.41*Wi(i,.15,.752),o[1]+=.39*h,o[4]+=.61*f,r[3]+=.62*h),s===6&&(t.bend-=.235*f,o[1]-=.33*f,o[0]-=.196*h,o[2]-=.34*f,r[3]+=1.16*f,t.shift-=.235*f),s===7&&(t.sink+=.197*f,t.lift=.412*Wi(i,.099,.542),r[3]=1.45,r[1]-=.413*a(.49,.19))}else if(n==="shade"){if(s===1||s===3){let h=Wi(i,.072,.63);t.lift=(s===3&&e.wall?1.12:.789)*h,t.bank+=(s===3?-.413:.19)*h,t.turn+=.387*h,t.bend+=.307*a(.606,.167),t.sink+=.159*a(.684,.27),s===3&&(t.pivot=-2*ri*c(.062,.534),t.x+=.198*h,o[3]-=h*.42,r[1]+=.44*h)}if(s===2&&(t.step=-.257,t.bank+=.527*a(.302,.281),t.x-=.33*a(.423,.333),t.lift=.253*Wi(i,.045,.677),r[4]-=.51),s===4||s===6){let h=a(.372,.351),f=a(.502,.207);t.sink=.11+.147*h,t.bend=.29+.35*f,t.turn=.69*h-.54*f,t.step=.371,t.x=.134*h,r[0]=-.37+.417*h,r[1]=s===4?1.556:1.244,r[2]=.284+.641*h,r[5]=1.48,o[0]=.463-.538*f,o[1]=s===4?1.468:1.118,o[2]=.154+.75*f,o[5]=-.67}s===5&&(r[3]+=.42,o[3]-=.71,t.lift=0,t.sink+=.116,t.bank-=.23*a(.541,.33)),s===7&&(t.pivot=2*ri*c(.045,.521),t.lift=.481*Wi(i,.061,.74),t.step=.338,r[1]+=.21,o[1]+=.24)}}var v_=n=>Math.max(0,Math.min(1,n)),Zl=n=>(n=v_(n),n*n*(3-2*n)),Fn=(n,t,e)=>Math.sin(Math.PI*Zl(.5+(n-t)/e))**2;function S4(n,t,e,i){let s=t==="asta"||t==="oryn"||t==="mirra"||t==="kael"||t==="brann"||t==="veya"||t==="nyra",r=Math.sin(Math.PI*e),o=i(n,+s,e);switch(t){case"brann":{let a=Fn(e,.34,.49),c=Fn(e,.71,.49);o.pivot=2*Math.PI*(Zl((e-.121)/.399)+Zl((e-.524)/.409)),o.left=[-.571,1.19+.343*a-.14*c,.516,.137+.53*(1-a-c),-.682,.185],o.bank=.21*(a-c),o.bend=.12+.264*c,o.step=.217+.134*a,o.sink=.079+.169*c;break}case"veya":{let a=e<.39?.39:e<.53?.53:.7,c=Zl((e-a+.118)/.069)*(1-Zl((e-a+.014)/.014)),l=Fn(e,.419,.142)+Fn(e,.559,.142)+Fn(e,.731,.175);o.turn=.735+.168*c,o.bank=-.105-.129*l,o.shift=.112*c-.048*l,o.sink=.172*r,o.left=[-.253,1.412+.062*l,.784-.107*l,.026+.143*l,-.027,-.17-.09*c],o.pull=.469*c,o.kick=l,o.notch=c,o.arrow26=e<a&&c>.11,o.reach=0;break}case"elion":{let a=Fn(e,.34,.35)+Fn(e,.57,.35)+Fn(e,.79,.35);o.turn=.18*r-.513*a,o.bank=.12*r,o.bend=.256*a,o.left=[-.432,1.522-.234*a,.337+.352*a,1.52-1.11*a,-.32+.31*a,-.319],o.right=[.471-.227*a,1.29+.175*a,.193+.428*a,.74,.134,-.43],o.lift=.176*r-.084*a;break}case"nyra":{let a=Fn(e,.22,.291)+Fn(e,.56,.295),c=Fn(e,.39,.286)+Fn(e,.74,.339);o.turn=.575*(c-a),o.bank=.219*(a-c),o.step=.189+.151*r,o.lift=.146*Fn(e,.145,.32),o.sink=.091+.11*Fn(e,.718,.31),o.shift=.128*(a+c),o.bend=.16+.233*r,o.left=[-.413+.331*a,1.121+.28*a,.27+.58*a,.31-.29*a,-1.23+1.462*a,.823],o.right=[.413-.331*c,1.38-.26*c,.26+.59*c,.18-.262*c,1.23-1.462*c,-.823];break}case"raven":{let a=Fn(e,.55,.44);o.step=.23+.17*a,o.bank=-.23*r,o.sink=.21*r,o.left=[-.42+.23*r,1.29+.15*r,.46+.32*a,.68,-.34,.16],o.right[1]+=.31*Fn(e,.34,.44),o.turn=.43*r-.8*a;break}case"asta":o.sink=.094*r,o.lift=.093*r,o.left[1]+=.23*r,o.turn-=.39*Fn(e,.7,.42),o.bank=.12*Math.sin(4*Math.PI*e);break;case"lior":{let a=Fn(e,.44,.28)+Fn(e,.57,.23)+Fn(e,.7,.23);o.turn=.64+.17*a,o.bend=.09*a,o.left[1]+=.1*r,o.shift=.08*r-.12*a,o.pull=.72*a;break}case"oryn":o.left[1]+=.28*r,o.left[2]+=.17*r,o.lift=.19*r,o.pull*=1-.88*r,o.bank=-.17*r;break;case"siren":o.turn=.52*Math.sin(4*Math.PI*e)*r,o.lift=.25*r,o.left[1]+=.24*Fn(e,.29,.45),o.right[1]+=.27*Fn(e,.79,.43),o.bend=.24*Fn(e,.55,.46)-.08*r;break;case"mirra":o.left[1]+=.37*r,o.right[1]+=.39*r,o.lift=.22*r,o.turn=.43*Math.sin(2*Math.PI*e),o.bank=-.17*r,o.shift=.13*r;break;case"kael":o.pivot=2*Math.PI*Zl((e-.04)/.41),o.sink=.29*Fn(e,.14,.42),o.shift=.32*Fn(e,.56,.47),o.bend=.29*r,o.lift=.15*Fn(e,.34,.39);break;case"taren":o.step=.23+.15*r,o.bank+=.12*Math.sin(5*Math.PI*e)*r,o.lift=.16*Fn(e,.64,.49),o.sink=.19*Fn(e,.81,.41),o.shift+=.16*Fn(e,.74,.36);break}return o}var{cos:Ai,sin:jn,PI:G0}=Math,er=G0*2,kn=[-1,1];function T4(n,t,e,i,s){let[r,o,a,c,l,h,f,d,p,g,b,v]=i,{quad:m,tri:x,fin:w,badge:_,horn:A,tube:E,shell:M,egg:L,dye:F,V:u}=s,y=t==="hero",C=t==="lord",S=t==="raider",P=t==="mage";C&&y_(n,e,i,s);let N=e==="knight"&&y,k=e==="shade",I=e==="ranger",T=e==="arcane";function G(W,X,q,O=.006){E(W,X,q,O,O,4,0)}function B(W,X,q,O,J,nt,ot=.003){let vt=gt=>u(X+J*jn(gt),q+nt*Ai(gt),O+.003*jn(gt*2));for(let gt=0;gt<6;gt++){let Mt=er*gt/6,Zt=Mt+er/6,ee=vt(Mt),rt=vt(Zt);m(ee,rt,rt.clone().lerp(u(X,q,O),ot/nt),ee.clone().lerp(u(X,q,O),ot/nt),W,.64+.44*Ai(Mt))}}if(n==="hip"){for(let W of kn){for(let X=0;X<3;X++)for(let q=0;q<5;q++){let O=.512+(q+.5*(X%2))*.171;B(q%2?r:o,W*(.259-X*.004)*jn(O),-.203+X*.027,.201*Ai(O),.018,.021,.008)}for(let X=0;X<5;X++)G(h,[W*(.121+X*.012),.009,.148-X*.011],[W*(.129+X*.012),.009,.142-X*.011],.0035);if(!y)for(let X=0;X<3;X++){let q=W*(.054+.069*X),O=.214-.039*X;w(X===1?a:r,[[q-.046,.015,O],[q+.046,.015,O],[q+.052,-.177,O+.042],[q,-.317+.042*X,O+.058],[q-.052,-.177,O+.042]],.023,"z"),_(h,q,-.088,O+.05,.028,.064),_(b,q,-.088,O+.064,.01,.037,.005)}}for(let W of kn)G(h,[0,.081,.19],[.068*W,.038,.19],.008),G(h,[.068*W,.038,.19],[0,-.013,.191],.008),L(o,W*.067,.04,.194,.009)}if(n==="upper"){for(let W=0;W<5;W++)for(let X=0;X<2;X++){let q=-1.24+(W+X%2*.5)*.546;B(X?r:o,.079*jn(q),-.286-.029*X,.08*Ai(q),.018,.017,.007)}for(let W of kn)L(h,.077*W,-.2,.018,.012)}if(n==="shin"||n==="thigh"){let W=n==="thigh";for(let X=0;X<2;X++){let q=W?-.337:-.251-.078*X;if(W&&X)continue;let O=W?.099:.091;M(d,[[q,O,O+.012,.006],[q+.034,O,O+.012,.006]],10);for(let J of kn){let nt=J*O*.714,ot=O*.859+.014;for(let vt of kn)G(h,[nt+vt*.017,q-.006,ot-vt*J*.017],[nt+vt*.017,q+.038,ot-vt*J*.017],.0047);for(let vt of[-.006,.038])G(h,[nt-.017,q+vt,ot+J*.017],[nt+.017,q+vt,ot-J*.017],.0047);L(o,nt,q+.015,ot+.003,.007)}}if(!W)for(let X of kn)for(let q=0;q<4;q++)L(h,X*.04,-.126-q*.032,.083-.006*q,.005)}if(n==="fore")for(let W of kn)for(let X=0;X<3;X++){let q=-.19+X*.045;w(X===1?a:r,[[W*.064,q+.05,.06],[W*.071,q+.06,-.071],[W*.099,q-.046,-.057],[W*.101,q-.056,.044]],.026,"x"),L(h,W*.106,q-.021,.042,.008)}if(n==="hand"){for(let W=0;W<4;W++){let X=.035*W-.053;L(r,-.041,.033,X,.029,.035,.021,5),L(h,-.053,.052,X,.011,.013,.008,5),G(o,[-.061,.012,X],[-.045,.031,X],.007)}E(d,[-.069,.004,.046],[-.021,-.025,.074],.023,.022,6)}if(n==="foot")for(let W=0;W<3;W++)for(let X of kn)L(h,X*(.083-.01*W),.03-.012*W,.077+W*.053,.008);if(n==="torso"){for(let W of kn){let X=.008*W,q=.492,O=.207;for(let J=0;J<8;J++){let nt=J/7;B(J%2?h:o,X+W*.189*nt,q+.05*nt*nt,O-.054*nt*nt,.019,.016,.005)}if(L(c,W*.205,.508,.168,.049,.044,.014),_(h,W*.205,.508,.182,.042,.044),_(b,W*.205,.508,.195,.024,.027,.009),!y){for(let J=0;J<3;J++){let nt=.162+J*.048;A(J===2?h:a,[[0,nt-.042,.191,.013],[W*.148,nt+.042,.173,.027],[W*.204,nt+.103,.115,.008]],5),L(o,W*.15,nt+.044,.193,.011)}for(let J=0;J<3;J++)A(J===0?h:o,[[W*.061,.436-.042*J,.255,.026],[W*.153,.487-.035*J,.221,.021],[W*.217,.512-.036*J,.148,.002]],5)}}if(!y){L(r,0,.402,.262,.091,.109,.047,8);for(let W of kn)_(l,W*.036,.415,.315,.029,.024),_(b,W*.036,.416,.329,.016,.009,.006),A(o,[[W*.057,.368,.289,.016],[W*.032,.316,.291,.009],[W*.04,.299,.302,.001]],5);_(c,0,.374,.311,.014,.028)}}if(n==="head")for(let W of kn){if(N||C||S){for(let X=0;X<3;X++){let q=.026+.028*X,O=-.133+.013*X,J=.2-.016*X;L(h,W*q,O,J,.0065)}A(a,[[0,-.039,.238,.007],[W*.08,-.021,.196,.009],[W*.129,-.014,.146,.004]],5);for(let X=0;X<5;X++)L(h,W*.177*Ai(X*.415),.048,-.189*jn(X*.415),.009);for(let X=0;X<5;X++)L(r,W*.165*Ai(X*.415),-.074,-.163*jn(X*.415),.012)}if(!y)if(P){for(let X=0;X<4;X++){let q=W*(.014+.026*X);A(X===1?r:f,[[q,-.075,.228,.018],[q*1.1,-.114,.246,.016],[q*1.29,-.211+.036*X,.232,.001]],6)}A(h,[[W*.178,.109,.095,.023],[W*.196,.18,.084,.013],[W*.124,.33,-.141,.007],[0,.354,-.192,.001]],5);for(let X=0;X<6;X++)L(X%2?o:b,W*.171,.022-.038*X,.156,.01)}else if(C&&(e==="dune"||e==="ice")){let X=r,q=e==="dune"?.31:.385;A(X,[[W*.179,.079,.094,.035],[W*.099,.146,.143,.044],[0,q,.124,.001]],6),A(b,[[W*.167,.093,.13,.007],[W*.089,.152,.181,.009],[0,q-.021,.138,.003]],5),_(h,0,.206,.169,.054,.096,.014),_(b,0,.206,.186,.033,.066,.015)}else C||(A(f,[[W*.126,-.081,.137,.025],[W*.051,-.142,.207,.023],[0,-.139,.209,.018]],5),A(o,[[W*.09,-.138,.182,.029],[W*.121,-.089,.201,.019],[W*.131,-.029,.208,.001]],7));if(I||k||T||P)for(let X=0;X<9;X++){let q=W*(.163-.026*(X/8)**2),O=-.133+.025*X,J=.151+.047*(X/8);G(h,[q,O,J],[q-.012*W,O+.012,J+.007],.003)}}if(n.startsWith("shoulder")){let W=n.endsWith("-1")?-1:1,X=C?1.32:I||k?.74:T?.92:1;for(let q=0;q<4;q++){let O=W*(.117+.022*q)*X,J=-.087+.049*q,nt=.103*X;L(h,O,J,nt,.009*X)}if(!y){let q=.069*W*X,O=.17*X;_(f,q,-.029,O,.084,.106,.017),_(a,q,-.029,O+.018,.062,.083),_(b,q,-.029,O+.032,.029,.062);for(let J=0;J<3;J++){let nt=.047-.042*J;A(o,[[q,nt-.025,O+.027,.012],[q+W*.084,nt+.012,O,.018],[q+W*.129,nt+.069,O-.068,.001]],4)}}}if(n==="weapon"&&!y){if(P)for(let W=0;W<12;W++){let X=(q,O,J)=>[O*Ai(q*er/12),O*jn(q*er/12),J];G(h,X(W,.208,.8),X(W+1,.208,.8),.014),W%2&&A(b,[[...X(W,.208,.8),.021],[...X(W,.245,.821),.019],[...X(W,.267,.904),.001]],4)}else{let W=C?1.195:.875;for(let X of kn)for(let q of kn){let O=X*(C?1:X>0?.79:.52);for(let J=0;J<4;J++){let nt=.129+.043*J,ot=W-.019*J;G(J===0?b:h,[O*nt,q*.063,ot+.031],[O*(nt+.022),q*.067,ot+.061],.007),G(h,[O*nt,q*.063,ot+.031],[O*(nt+.004),q*.064,ot-.052],.006)}if(C){let J=e==="ice"?.295:e==="ember"?.16:.099;if(e==="dune")w(h,[[O*.114,q*.028,W+.044],[O*.267,q*.018,W+.213],[O*.401,0,W+.101],[O*.357,0,W-.021]],.026);else for(let nt=0;nt<3;nt++){let ot=X*(.131+nt*.064);A(nt===1?h:r,[[ot,q*.045,W-.057,.043],[ot*1.26,q*.062,W+.043,.042],[ot*1.36,q*.069,W+.056+J*(1-nt*.25),.001]],5)}}}}for(let W=0;W<8;W++){let X=W*er/8,q=X+er/8;G(d,[.045*Ai(X),.045*jn(X),.198+.036*W],[.045*Ai(q),.045*jn(q),.234+.036*W],.013)}}}function A4(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g,b]=e,{quad:v,tri:m,fin:x,badge:w,horn:_,tube:A,shell:E,egg:M,dye:L,V:F,save:u}=i,y=n==="hero",C=n==="lord",S=n==="raider",P=n==="mage",N=t==="knight"&&y,k=t==="shade",I=t==="ranger",T=t==="arcane";function G(X,q,O,J=.006){A(X,q,O,J,J,4,0)}if(C&&t==="ember"){let X=L(2694699,.58,.41),q=L(16729346,.14,.26,1.98);for(let O=0;O<5;O++){let J=.053+.092*O,nt=.022+.029*O,ot=.385+.123*jn(O*1.173);_(X,[[J,ot-.122,nt,.002],[J+.038,ot,nt,.077],[J+.061,ot+.12,nt+.019,.039],[J+.024,ot+.221,nt-.012,.001]],5),_(q,[[J+.018,ot-.071,nt+.036,.005],[J+.037,ot+.018,nt+.083,.014],[J+.052,ot+.047,nt+.057,.011],[J+.073,ot+.122,nt+.046,.003]],4),M(g,J+.061,ot+.246,nt,.014,.026,.014,5)}u("shards")}let B=L(7423021,.024,.91),W=L(3677728,.03,.87);E(B,[[-.19,.041,.028],[-.17,.071,.047],[-.062,.076,.056],[-.043,.064,.043]],8),E(W,[[-.127,.074,.061,0,0,W,.014],[-.117,.076,.063,0,0,h,.013],[-.054,.078,.061],[-.033,.069,.061]],8);for(let X of kn){G(f,[X*.04,-.05,0],[X*.036,.018,0],.017);for(let q=0;q<5;q++){let O=q*.023;G(l,[X*.047,-.058-O,.047],[X*.05,-.067-O,.047],.0025)}M(l,X*.053,-.106,.045,.009),M(s,X*.054,-.157,.041,.006)}if(w(l,0,-.116,.061,.031,.042,.009),w(o,0,-.117,.073,.019,.027,.008),M(l,0,-.118,.082,.009),u("satchel"),N||k||I||S){let X=N?.89:I?.483:.56;for(let q of kn){let O=q*.05;x(B,[[0,.033,.036],[O,.017,.017],[O*.75,-X*.8,.012],[0,-X,.011]],.02,"z"),x(B,[[0,.033,-.036],[O,.017,-.017],[O*.75,-X*.8,-.012],[0,-X,-.011]],.02,"z"),G(W,[O,.025,0],[O*.69,-X*.87,0],.017),G(l,[O,.025,.017],[O*.73,-X*.87,.013],.006),G(l,[O,.025,-.017],[O*.73,-X*.87,-.013],.006);for(let J=0;J<4;J++)M(l,O*(1-.056*J),-.068-.102*J,.015,.007)}E(l,[[-.034,.058,.044],[-.016,.063,.046],[.004,.064,.04,0,0,a],[.025,.062,.047]],8),E(a,[[-X-.012,.001,.002],[-X+.042,.029,.022,0,0,l],[-X+.119,.044,.038],[-X+.141,.052,.04,0,0,l]],8),w(l,0,-.082,.041,.031,.066),w(g,0,-.083,.055,.014,.036,.004),u("scabbard")}if(I||T||k||P||C){if(I){let X=L(7614753),q=L(12671790);for(let O=0;O<3;O++){let J=(O-1)*.025;_(O===1?q:X,[[J,-.01,0,.027],[J+.026,-.074,.039,.026],[J+.006,-.171,.071,.021],[J-.03,-.264,.098,.014],[J-.073,-.293,.086,2e-4]],6)}for(let O=0;O<3;O++){let J=-.003+O*.006;A(l,[J-.052,-.188-O*.011,.083],[J+.052,-.178-O*.01,.078],.007,.007,4)}}else if(T){let X=L(14999534),q=L(10589101);for(let O=-2;O<3;O++){let J=O*.022,nt=.218-.026*Math.abs(O);_(O%2?X:q,[[J,.025,0,.034],[J*1.13,-.071,.024,.029],[J*.81,-nt*.79,.036,.018],[J*.24,-nt,.054,.001]],5)}E(l,[[-.128,.051,.041,.028],[-.104,.065,.044,.023,0,l]],8)}else{let X=C?.079:k?.084:.052,q=C?.49:P?.34:.32;for(let O of kn){let J=O*X;x(d,[[0,.023,.02],[J,.023,.015],[J*1.4,-q*.54,-.055],[0,-q,-.15]],.023,"z"),G(l,[J,.023,.014],[J*1.39,-q*.54,-.052],.005),G(l,[J*1.39,-q*.54,-.052],[0,-q,-.15],.005)}w(g,0,-q*.55,-.047,.031,.056)}u("tress")}if(I){A(B,[0,0,-.098],[0,0,.114],.031,.03,8),M(h,0,0,-.123,.041,.041,.034);for(let X of kn)x(r,[[0,0,.084],[X*.092,0,.205],[X*.081,0,.356],[0,0,.628]],.03),_(l,[[0,0,.088,.033],[X*.111,0,.136,.021],[X*.178,0,.215,.001]],5),G(g,[0,X*.029,.152],[0,X*.018,.459],.008);M(g,0,0,.121,.046,.039,.069),u("knife")}A(B,[0,0,-.072],[0,0,.596],.012,.011,7);for(let X=0;X<3;X++){let q=er*X/3,O=Ai(q),J=jn(q);x(L(X===0?16614217:15719339),[[0,0,.393],[.049*O,.049*J,.49],[.054*O,.054*J,.583],[0,0,.554]],.006)}for(let X of[.035,.398,.577])A(a,[0,0,X],[0,0,X+.022],.015,.014,5);u("lodged")}function E4(n,t,e,{quad:i,egg:s,tri:r,V:o}){if(!(t.plus>=10))return;let[,,,,,,,,,,a,c]=e,l=t.plus>=15,h=t.plus>=13;for(let f of kn)for(let d=0;d<24;d++){let p=(g,b=0)=>{let v=g/24,m=v*G0*2.7+f*G0*.5,x=(h?.017:.01)*jn(G0*v);if(n==="ranger")return o(.095*Ai(m)+b*x,f*(.139+v*.67),.243-.346*v+.078*jn(m));if(n==="arcane"){let _=(l?.335:.275)+x*b;return o(Ai(m)*_,jn(m)*_,.672+.446*v)}let w=(n==="shade"?.133:.174)*jn(G0*v*.84)+b*x;return o(Ai(m)*w,jn(m)*w,(n==="shade"?.84:1.24)*(.167+.803*v))};if(d<21&&i(p(d,-1),p(d+1,-1),p(d+1,1),p(d,1),a),h&&d%3===0){let g=p(d,2.1),b=l?.017:.011;s(d%2?c:a,g.x,g.y,g.z,b,b,b*1.6,4)}if(t.plus>15&&d>0&&d%4===0&&d<=4*(t.plus-15)){let g=p(d,4),b=t.plus===20?.021:.014;s(a,g.x,g.y,g.z,b,b,b*1.72,5),i(p(d-1,2),p(d,6),p(d+1,2),p(d,3),c)}l&&d%4===0&&r(p(d,-1),p(d,5),p(d+2,1),c)}}function y_(n,t,e,i){let[s,r,o,a,c,l,h,f,d,p,g,b]=e,{quad:v,tri:m,fin:x,badge:w,horn:_,tube:A,shell:E,egg:M,dye:L,V:F}=i,u=n.startsWith("shoulder"),y=n.endsWith("-1")?-1:1,C=(S,P,N,k,I,T,G,B=10)=>{let W=X=>[P+jn(X)*I,N+Ai(X)*T,k+.008*jn(2*X)];for(let X=0;X<B;X++)A(S,W(er*X/B),W(er*(X+1)/B),G,G,5,0)};if(t==="knight"){let S=L(12035741,.07,.87),P=L(5324874,.05,.91),N=L(16047805,.09,.73);if(n==="head"){E(l,[[.061,.193,.196],[.093,.204,.212],[.157,.208,.214,0,0,h],[.182,.215,.219,0,0,l]],16);for(let k=0;k<12;k++){let I=k*er/12,T=[.428,.293,.407,.221,.319,.267,.273,.312,.239,.278,.449,.231][k],G=(W,X,q)=>[jn(W)*X,q,Ai(W)*X],B=[G(I-.254,.216,.167),G(I+.254,.216,.167),G(I+.129,.234,T-.051),G(I-.047,.238,T)];(k===3||k===9||k===11)&&B.push(G(I-.18,.226,T-.018)),x(l,B,.025,Math.abs(Ai(I))>.65?"z":"x"),T>.3&&(A(h,G(I,.236,.195),G(I,.244,T-.048),.028,.002,5),M(g,...G(I,.242,.212),.017,.031,.017)),M(r,...G(I,.212,.123),.016)}for(let k of kn)_(a,[[k*.116,.013,.141,.032],[k*.165,-.146,.116,.048],[k*.175,-.245,.124,.006]],7)}if(n==="torso"){for(let k of kn){let I=T=>[k*(.035+T*.069),.31+.048*T+.006*T*T,.329-.017*T];for(let T=0;T<5;T++)C(T%2?h:l,...I(T),.055,.046,.013),T<4&&A(l,I(T),I(T+1),.012,.012,5);_(d,[[k*.24,.44,-.13,.089],[k*.34,.254,-.16,.124],[k*.398,-.212,-.196,.091],[k*.469,-.468,-.283,.017]],6)}w(l,0,.236,.348,.092,.146,.039),w(a,0,.242,.393,.067,.097,.022),w(g,0,.249,.418,.031,.061,.012)}if(u){let k=y;M(P,k*.089,.089,-.022,.296,.161,.248,10);for(let I=0;I<18;I++){let T=I*2.281,G=.172+.067*jn(I*1.234),B=k*(.088+G*jn(T)),W=G*Ai(T),X=.186+.018*Ai(T*3);_(I%4===0?N:I%3===0?P:S,[[B*.88,X,-.021+.58*W,.072],[B,X-.061,W,.086],[k*.026+1.228*B,X-.164-.064*jn(I),W*1.31,.001]],5)}M(l,k*.111,.101,.243,.069,.069,.036,10),w(d,k*.114,.101,.283,.042,.054,.013)}if(n==="hip")for(let k of kn)x(d,[[0,.047,.227],[k*.161,.036,.146],[k*.198,-.527,.209],[0,-.718,.299]],.022,"z"),_(l,[[k*.148,.03,.165,.016],[k*.196,-.526,.22,.016],[0,-.708,.314,.014]],5)}if(t==="ice"){let k=function(I,T,G,B,W){let X=F(...I),q=F(T,G,B),O=q.clone().sub(X).normalize(),J=F(0,0,1).cross(O).normalize(),nt=O.clone().cross(J),ot=X.clone().lerp(q,.51),vt=gt=>ot.clone().addScaledVector(J,Ai(gt*er/5)*W).addScaledVector(nt,jn(gt*er/5)*W);for(let gt=0;gt<5;gt++)m(X,vt(gt+1),vt(gt),gt===2?N:S),m(q,vt(gt),vt(gt+1),[S,r,P,g,s][gt])},S=L(1337248,.25,.19,.12),P=L(13171455,.3,.22,.47),N=L(1388394,.43,.31);if(u){let I=y;I>0?(k([-.041,.049,-.129],.11,.903,-.267,.128),k([.066,.022,.003],.351,.765,-.148,.109),k([.152,.019,-.079],.533,.582,-.044,.088),k([.189,.009,.041],.572,.322,.09,.091),k([.077,.067,.157],.249,.466,.21,.076)):(k([-.123,.046,-.072],-.521,.211,-.151,.119),k([-.073,.106,-.051],-.339,.319,.009,.069));for(let T=0;T<5;T++)k([I*(.053+.038*T),.052,.193],I*(.073+.057*T),-.156-.124*jn(T*1.65),.229,.045)}if(n==="head")for(let I of kn)_(N,[[.113*I,-.079,.166,.037],[.061*I,-.13,.185,.032],[0,-.334,.209,.002]],6),k([.094*I,-.062,.172],.108*I,-.294,.211,.041);if(n==="torso")for(let I of kn)for(let T=0;T<4;T++){let G=I*(.066+.051*T);k([G,.511,.169],G*.916,.171+.063*T,.293,.041)}if(n==="shin"||n==="fore")for(let I of kn)k([I*.065,-.246,.077],I*.14,.108,.118,.049)}if(t==="dune"){let S=L(758667,.29,.45,.116);if(n==="torso"){let P=(N,k,I=-.296)=>[k*jn(N),.713+k*Ai(N),I];for(let N=0;N<32;N++){let k=N*er/32,I=er/32,T=(G,B,W)=>F(...P(G,B,W));if(v(T(k,.513),T(k,.413),T(k+I,.413),T(k+I,.513),N%2?l:S),A(l,P(k,.514),P(k+I,.514),.016,.016,5,0),A(r,P(k,.407),P(k+I,.407),.011,.011,4,0),M(N%4?l:g,...P(k+I*.5,.462,-.281),.017,.023,.02,6),Ai(k)>-.73){let G=.561+.137*Math.abs(jn(k))+(N%2?.014:.057);x(N%2?h:l,[P(k-I*.46,.518),P(k+I*.46,.518),P(k+I*.36,G-.039),P(k,G)],.024,"z"),A(N%2?S:r,P(k,.527,-.268),P(k,G,-.292),.014,.002,4)}}for(let N of kn){for(let k=0;k<4;k++){let I=.52-.066*k,T=.728-.064*k;x(k%2?S:l,[[N*.146,I,.103],[N*.327,I-.062,.016],[N*T,I+.083,-.16],[N*(T+.15),I+.232,-.227],[N*.446,I+.103,-.021]],.033,"z"),A(l,[N*.332,I-.063,.059],[N*T,I+.071,-.149],.016,.016,4)}for(let k=0;k<5;k++){let I=.444-.043*k;_(k%2?S:l,[[N*.263,I+.064,.181,.027],[N*.174,I,.249,.031],[0,I-.089,.331,.026]],6)}}C(l,0,.406,.348,.108,.105,.017,16),M(S,0,.406,.352,.071,.071,.027,10)}if(u){let P=y;for(let N=0;N<3;N++){let k=-N*.07;x(l,[[P*.025,k,.189],[P*.239,k+.013,.164],[P*.492,k+.224,.063],[P*.242,k+.087,.116],[P*.016,k+.064,.139]],.026,"z"),_(S,[[P*.04,k+.022,.196,.011],[P*.213,k+.039,.171,.011],[P*.481,k+.22,.07,.004]],4)}}if(n==="hip")for(let P of kn){x(S,[[0,.039,.249],[P*.236,.019,.167],[P*.307,-.472,.259],[0,-.57,.412]],.027,"z");for(let N=0;N<5;N++){let k=-.181-N*.065;A(l,[0,k-.035,.372-.15*k],[P*.216,k+.038,.272-.13*k],.008,.012,4)}}}if(t==="ember"){let S=L(2957100,.42,.49),P=L(16729346,.23,.31,1.48);if(n==="head")for(let N of kn){let k=[[N*.124,.047,.033,.126],[N*.286,.053,.01,.111],[N*.423,.171,-.061,.092],[N*.491,.314,-.102,.073],[N*.475,.459,-.014,.046],[N*.366,.571,.091,.001]];_(S,k,9);for(let I=0;I<4;I++){let T=F(...k[I]),G=F(...k[I+1]),B=T.clone().lerp(G,.39).toArray(),W=T.clone().lerp(G,.615).toArray(),X=k[I][3];A(I===0?l:P,B,W,X*1.044,X*.991,9)}_(P,[[N*.219,.124,.054,.022],[N*.376,.185,.036,.026],[N*.483,.298,-.03,.024],[N*.49,.475,.034,.013],[N*.366,.58,.103,.001]],6),_(g,[[N*.165,-.026,.155,.014],[N*.059,-.111,.207,.015],[0,-.256,.191,.003]],5)}if(u){let N=y;for(let k=0;k<3;k++){let I=.126-.087*k,T=.119+.039*k;x(S,[[N*.01,I,.151],[N*T,I-.128,.224],[N*(T+.174),I-.098,.174],[N*(T+.243),I+.158,.072],[N*(T+.104),I+.082,.146]],.052,"z"),_(k%2?g:P,[[N*.059,I+.01,.182,.014],[N*(T+.057),I-.083,.26,.019],[N*(T+.086),I-.012,.258,.011],[N*(T+.151),I-.044,.211,.019],[N*(T+.245),I+.145,.081,.006]],4)}}if(n==="torso"||n==="shin"||n==="fore"){let N=n==="torso";for(let k of kn)N?_(P,[[0,.128,.202,.007],[k*.144,.211,.19,.021],[k*.11,.269,.216,.009],[k*.21,.336,.188,.025],[k*.184,.387,.255,.02],[k*.312,.528,.133,.008]],5):_(g,[[k*.077,-.273,.061,.006],[k*.086,-.213,.072,.012],[k*.024,-.174,.102,.016],[k*.078,-.051,.095,.006]],4)}}}function C4(n,t,e){let[i,s,r,o,a,c,l,h,f,d,p,g]=t,{quad:b,tri:v,fin:m,badge:x,horn:w,tube:_,shell:A,egg:E,dye:M,V:L,save:F}=e,u={knight:[[0,.32],[.175,.372],[.33,.259],[.343,.05],[.28,-.189],[.171,-.308],[0,-.452]],ice:[[0,.43],[.128,.261],[.287,.352],[.342,.029],[.28,-.205],[.137,-.267],[0,-.501]],dune:[[0,.354],[.176,.306],[.304,.178],[.354,0],[.304,-.178],[.176,-.306],[0,-.354]],ember:[[0,.362],[.154,.278],[.338,.438],[.351,.014],[.246,-.198],[.207,-.368],[0,-.446]]}[n],y=(P,N,k=0)=>L(P,N,.155-.29*Math.abs(P)+k);for(let P of[1,-1]){let N=u.map(([B,W])=>[B*P,W]),k=[[.031,-.216],[-.046,-.131],[.023,.018],[-.032,.073],[.022,.186]],I=[...N,...k],T=y(P*.123,-.014,.018);for(let B=0;B<I.length;B++){let W=(B+1)%I.length,X=y(...I[B]),q=y(...I[W]),O=y(...I[B],-.061),J=y(...I[W],-.061);if(P>0?(v(q,X,T,i),v(O,J,T.clone().add(L(0,0,-.1)),h),b(O,X,q,J,l)):(v(X,q,T,i),v(J,O,T.clone().add(L(0,0,-.1)),h),b(J,q,X,O,l)),B<N.length-1){_(c,X.toArray(),q.toArray(),.025,.025,7),E(s,X.x,X.y,X.z+.021,.015);let nt=(ot,vt,gt)=>y(ot*gt,vt*gt,.027).toArray();_(l,nt(...I[B],.81),nt(...I[W],.81),.012,.012,6),_(p,nt(...I[B],.735),nt(...I[W],.735),.006,.006,5),B>0&&_(c,nt(...I[B],.81),nt(...I[B],.96),.01,.017,6)}}for(let B of[-1,1]){let W=B*.135;_(h,[P*.127,W,.094],[P*.071,W*.67,-.041],.028,.028,8)}_(h,[P*.071,-.091,-.041],[P*.071,.091,-.041],.028,.028,8);let G=P*.103;x(c,G,0,.191,.079,.185,.028),x(r,G,.011,.223,.059,.137,.025),x(p,G,.012,.248,.041,.087,.031),x(g,G,.017,.278,.014,.041,.009);for(let B of[-1,1])w(c,[[G,B*.031,.186,.018],[G*1.77,B*.104,.173,.027],[G*2.35,B*.022,.117,.009]],6);F(P>0?"shield":"shieldInner")}let C=M(16752421,.21,.23,1.96),S=[[0,u[6][1]],[.031,-.216],[-.046,-.131],[.023,.018],[-.032,.073],[.022,.186],[0,u[0][1]]];for(let P=1;P<S.length;P++){let N=k=>y(...S[k],.038).toArray();_(C,N(P-1),N(P),.012,.009,5)}for(let P of kn)w(C,[[.022,.186,.189,.009],[P*.131,.15,.197,.013],[P*.134,.181,.177,.009],[P*.233,.124,.147,.002]],5);F("shieldCrack");for(let P of kn)w(C,[[P*.022,.146,.094,.016],[P*.106,.054,.219,.016],[P*.063,.017,.261,.012],[P*.135,-.11,.229,.008],[P*.124,-.193,.168,.002]],5);F("shoulderCrack");for(let P of kn)w(C,[[P*.375,.052,1.058,.01],[P*.248,.094,1.166,.018],[P*.21,.086,1.08,.011],[P*.102,.079,1.211,.002]],5);F("bladeCrack")}var k4=[[1148254,11927498,1131063,16764769,6437918,614985,8050757,2620315,12845032],[5022687,14941439,1656953,13492211,4544391,2385582,9168127,4377343,14548991],[14785081,16773045,489088,16765029,7747349,620416,16761127,1769168,11534328],[4662578,15493942,1906728,16742191,6626837,6492713,15808801,16725514,16756279]],Xs=[-1,1],{PI:jd,sin:kc,cos:R4,abs:ss}=Math;function Jd(n,{dye:t,plate:e}){let[i,s,r,o,a,c,l,h,f]=k4[n.region],d=.45+.21*n.rarity+(n.plus||0)*.1,p=n.variant===1?s:n.variant===2&&n.region!==2?l:o;return[e(i),e(s),e(r),e(1512743),t(592917),e(p),e(a),t(a,.04,.89),t(c),t(l,.24,.45,.06*n.rarity),t([h,16737598,4578815,11140972,7337981,16763735][n.rune||0],.1,.25,d),t([f,16729146,10223589][n.gem||0],.12,.23,d*1.12)]}function P4(n,t,e,i,{tube:s,shell:r,horn:o,fin:a,egg:c,badge:l}){let[h,f,d,,,p,,g,b,v,m,x]=i,{region:w,rarity:_,variant:A=0}=e,E=t==="ranger",M=t==="arcane",L=t==="shade";function F(u,y,C,S,P,N,k=.55,I=.19){let T=S*P*k,G=N*S;w===0?(a(h,[[u-G,y,C],[u+G,y,C],[u+T+.9*G,y+.52*P,C-.4*P*I],[u+T,y+P,C-P*I],[u+T*.39-G,y+.63*P,C-.39*P*I]],N*.54,"z"),o(p,[[u,y,C+N*.4,N*.28],[u+T*.7,y+P*.51,C-P*.41*I+N*.39,N*.18],[u+T,y+P,C-P*I,.002]],5)):w===1?o(f,[[u,y,C,N*.62],[u+T*.45,y+P*.43,C-P*I*.48,N],[u+T*.86,y+P*.78,C-P*I*.83,N*.53,h],[u+T,y+P,C-P*I,.001,m]],5):w===2?(a(p,[[u-G,y,C],[u+G,y,C],[u+T+G,y+P*.69,C-P*.62*I],[u+T,y+P,C-P*I],[u+T-G*.33,y+P*.69,C-P*.63*I]],N*.6,"z"),s(b,[u,y,C+N*.53],[u+T,y+P*.72,C-P*I*.63+N*.34],N*.25,.003,5)):o(d,[[u,y,C,N],[u+T*.88,y+P*.32,C-P*I*.3,N*.9],[u+T*1.08,y+P*.56,C-P*I*.6,N*.59,p],[u+T*.86,y+P*.75,C-P*I*.88,N*.42],[u+T*.58,y+P,C-P*I,.001,m]],6)}if(n==="head"){for(let y of Xs){let C=(M?.179:.159)*y,S=M?.197:.068;for(let P=0;P<=_;P++)F(C+.011*P*y,S-.02*P,-P*.047+.025,y,.192+.046*_-.031*P,.041+.003*_,.39+.11*P+.14*A,.47);o(p,[[0,S+.045,.22,.022],[y*.105,S+.024,.175,.028],[C,S,.053,.019]],6),_>0&&o(f,[[0,S+.068,.198,.016],[C*.69,S+.061,.137,.018],[C*1.21,S+.093,.025,.002]],6)}let u=M?.251:.143;l(p,0,u,.226,.069,.083,.017),l(m,0,u,.248,.054-.011*A,.038+.016*A,.017),_>1&&F(0,u+.033,.21,1,.092+.018*_,.035,0,.64)}if(n==="torso"){r(h,[[.064,.209,.159],[.104,.219,.166,0,0,p,.038],[.219,.225,.188],[.357,.251,.186]],12);for(let u of Xs){a(h,[[0,.346,.265],[u*.177,.384,.2],[u*.265,.486,.142],[u*.144,.518,.178],[0,.466,.239]],.042,"z"),o(p,[[0,.352,.269,.012],[u*.162,.393,.223,.026],[u*.25,.492,.162,.003]],5);for(let y=0;y<2+_;y++){let C=.126+.038*y;o(y%2?f:p,[[0,C,.194,.009],[u*.105,C+.048,.185,.021],[u*.207,C+.082,.086,.011]],5)}_>1&&o(m,[[.041*u,.396,.275,.008],[u*.133,.445,.229,.013],[u*.202,.487,.192,.002]],5)}l(p,0,.384,.268,.095,.134,.023),l(d,0,.384,.294,.069,.114,.021),l(m,0,.384,.316,.054-.009*A,.052+.018*A,.023),_===3&&l(x,0,.384,.341,.015,.037,.005)}if(n.startsWith("shoulder")){let u=n.endsWith("-1")?-1:1,y=(L||E?.87:1)+.022*_;r(h,[[-.117,.164,.153,0,0,d,.04],[-.086,.182,.174,0,0,p,.042],[-.063,.194,.181,0,0,d,.05],[.016,.179,.169],[.101,.105,.129],[.142,.022,.021,0,0,p]],10,u*.076*y),l(f,u*.109,-.052,.171,.062,.079,.018),l(m,u*.109,-.052,.193,.038,.053,.016);for(let C=0;C<1+_;C++)F(u*(.154-.008*C),.063,.088-C*.062,u,.097+.032*_+.026*kc(C),.046,.78+.14*A,.73)}if(n==="fore"){r(h,[[-.294,.078],[-.264,.081,void 0,0,0,p],[-.145,.097],[-.108,.109,void 0,0,0,f],[-.048,.107,void 0,0,0,d]],9);for(let u of Xs)l(p,0,-.157,u*.104,.074,.137,.027*u),l(m,0,-.157,u*.136,.051-.009*A,.046+.032*A,.009*u),_>=1&&F(u*.078,-.162,-.021,u,.109+.028*_,.027,.69,.8),o(p,[[.069*u,-.262,.042,.01],[.092*u,-.091,.058,.014],[.098*u,-.011,.043,.001]],5)}if(n==="hand"){c(h,0,.006,0,.086,.091,.092,7);for(let u of Xs)c(_>1?m:p,.076*u,.013,0,.021,.029,.031,6)}if(n==="shin"){r(h,[[-.398,.091,.094],[-.331,.092,.098,0,0,p],[-.136,.104,.104],[-.085,.116,.112,0,0,p]],10),l(p,0,-.075,.162,.105,.176,.028),l(h,0,-.073,.192,.08,.157,.025),l(m,0,-.039,.222,.048-.009*A,.046+.023*A,.013);for(let u=0;u<1+_;u++){let y=-.341+u*.044;r(u%2?p:f,[[y,.105,.115],[y+.021,.107,.116,0,0,u?p:d,.018]],9)}}if(n==="foot"){r(h,[[-.07,.102,.185,.069],[-.04,.104,.188,.064,0,p],[.014,.098,.133,.037],[.062,.081,.099,.024]],10);for(let u of Xs)o(_>1?m:p,[[.01*u,-.026,.256,.013],[u*.077,.026,.148,.019],[u*.08,.079,.043,.003]],5)}if(n==="shield"){for(let u=0;u<4+_*2;u++){let y=2*jd*u/(4+_*2),C=(S,P)=>[S*kc(y),S*R4(y)+.018,P];o(p,[[...C(.078,.179),.013],[...C(.126,.15),.027],[...C(.204,.088),.002]],5)}c(m,0,.022,.186,.06,.073,.035,6)}if(n==="weapon")if(E)for(let u of Xs){let y=.165+.021*_;a(h,[[0,u*.13,.03],[0,u*.24,y+.051*A],[0,u*.367,y*.76],[0,u*.619,-.064],[0,u*.38,.026]],.035,"x"),o(p,[[0,u*.14,.028,.03],[0,u*.246,y+.049*A,.033],[0,u*.415,y*.58,.011],[0,u*.619,-.064,.001]],6);for(let C of Xs){c(m,C*.037,u*.274,y*.77+.051*A,.024,.042,.031,6);for(let S=0;S<=_;S++){let P=.286+.097*S;o(S%2?m:f,[[0,u*P,.111-.05*S,.024],[C*.049,u*(P+.107),.167-.049*S,.021],[C*.07,u*(P+.19),.196-.04*S,.001]],5)}}if(A===1)o(p,[[0,u*.475,.062,.032],[0,u*.65,.064,.022],[0,u*.746,.019,.018],[0,u*.778,-.074,.003]],6);else if(A===2)for(let C of Xs)a(f,[[C*.019,u*.36,.104],[C*.161,u*.529,.215],[C*.097,u*.555,.089],[0,u*.546,-.005]],.024,"z");o(m,[[0,u*.516,.018,.009],[0,u*.657,-.116,.016],[0,u*.814,-.132,.002]],5)}else if(M){let u=4+A*2,y=.211+.017*_;for(let C=0;C<u;C++){let S=C*2*jd/u,P=(C+1)*2*jd/u,N=(k,I,T)=>[I*R4(k),I*kc(k),T];s(p,N(S,y,.893),N(P,y,.893),.023,.023,6),o(C%2?f:h,[[...N(S,.162,.784),.049],[...N(S,y,.893),.04],[...N(S,y+.054,1.051+.048*(C%2)),.002]],6),_>0&&c(m,...N(S,y,.893),.039,.039,.049,5)}c(m,0,0,.893,.127,.127,.193,6);for(let C=0;C<=_;C++)s(C%2?m:p,[0,0,.315-C*.235],[0,0,.371-C*.235],.06,.049,7)}else{let u=L?.75:1,y=L?.841:1.245;for(let C of Xs){let S=(.122+.016*A)*u,P=.185*u;if(a(h,[[C*.042*u,0,P],[C*S,0,P+.129*u],[C*(.068+A*.011)*u,0,y*.73],[0,0,y]],.024),A===1)for(let k=0;k<3;k++){let I=y*(.42+.121*k);a(f,[[C*.064*u,0,I],[C*.159*u,0,I-.074*u],[C*.078*u,0,I+.126*u]],.023)}else A===2&&(a(f,[[0,0,y*.615],[C*.158*u,0,y*.725],[0,0,y]],.024),o(m,[[C*.067*u,0,y*.63,.014],[C*.165*u,0,y*.728,.012],[0,0,y,.002]],5));for(let k of Xs){let I=y*(.6+.053*A);o(m,[[C*.048*u,k*.027,P,.014],[C*S*.57,k*.025,P+.142*u,.01],[C*.032,k*.022,I,.006],[0,k*.007,y*.916,.001]],5);for(let T=0;T<_;T++){let G=P+(.16+T*.156)*u;o(T%2?x:p,[[0,k*.036,G,.006],[C*.057*u,k*.031,G-.05,.012],[C*.042*u,k*.03,G+.021,.001]],5)}}let N=.31*u;o(p,[[C*.019,0,P,.047],[C*.144*u,0,P-.067,.056],[C*N*.8,0,P-.052,.033],[C*N,0,P+.066+.052*A,.001]],7),c(m,C*.144*u,0,P-.067,.039,.06,.039,6),_>=2&&o(f,[[C*.084*u,0,P,.057],[C*.18*u,0,P+.087,.034],[C*.177*u,0,P+.264,.001]],5),c(m,0,C*.066,P,.052,.043,.072,6)}}}function I4(n,t,e,i,s){let r=n.attributes.color,o=n.attributes.finish;if(!t)r.array.set(s[0]),o.array.set(s[1]);else{let a=t.region,c=t.rarity,l=k4[a],h=b=>[16,8,0].map(v=>Math.pow((b>>v&255)/255,2.2)),f=h(l[5]),d=h(l[t.variant===1?1:t.variant===2?6:3]),p=h(l[7]),g=h(l[6]);for(let b=0;b<=i;b++)for(let v=0;v<=e;v++){let m=v+b*(e+1),x=ss(v-e/2),w=b-9,_=[x===0&&ss(w)<7||ss(w+x-2)===3&&x<=5||x===6-ss(w),ss(w)+x===6||x===ss(w)&&ss(w)<=4||x===0&&ss(w)<=7,ss(x*x+w*w-14)<6||x===0&&ss(w)<=7||!w&&x<7,x===ss(w+1)&&w<3||x===0&&ss(w)<6||ss(w+x-5)<1&&x<=5][a],A=x===e/2||b===i||b===i-2&&c>1||x===e/2-2&&c>0,E=A?d:_?p:c>0&&x===8-ss(w)&&b>6?g:f,M=(A?.98:.78+b/i*.35)*(.85+.21*kc(v*1.09));r.setXYZ(m,E[0]*M,E[1]*M,E[2]*M),o.setXYZ(m,A?.46:.06,A?.45:.88,_?.25+.13*c:0)}}r.needsUpdate=o.needsUpdate=!0}function L4(n,t){let e=ss(t),i=n.rarity;return[.128*(1-e),.127*ss(kc(t*9.425)),.115*(1-ss(kc(t*4.712))),.164*(1-e)**2-.059*ss(kc(t*15.708))][n.region]-.021*i+.062*(n.variant-1)*(1-2*e)}function D4(n,t,e,{horn:i,tube:s,fin:r,egg:o}){let a=t.plus||0;if(a===0)return;let[c,l,h,f,,d,,,,,p,g]=e,b=n==="ranger",v=n==="arcane",m=n==="shade";for(let x of Xs){let w=m?.841:1.245,_=(u,y,C)=>b?[C,x*(.184+.522*u),.249-.304*u+y]:v?[x*y,C,.204+.458*u]:[y,x*C,w*(.236+.656*u)],A=(u,y,C,S=.006)=>s(u,_(...y),_(...C),S,S,4,0);if(v)A(l,[.02,.049,.004],[.96,.041,.004],.007);else if(b)A(l,[.046,-.024,.027],[.943,-.005,.023],.007);else for(let u of Xs)A(l,[.044,.086*u,.019],[.943,.029*u,.009]);if(a<4)continue;let E=v?.014:.047;for(let u of Xs){let y=v?.044:0;A(p,[.029,y+.026*u,E],[.742,y+.013*u,E-.009],.005),A(g,[.742,y+.013*u,E-.009],[.856,y,E-.016],.005)}if(a<7)continue;for(let u=0;u<5;u++){let y=.064+.126*u,C=v?.061:0,S=E+.008;A(g,[y,C,S],[y+.062,C,S],.005);let P=u%2?1:-1;A(p,[y+.064,C,S],[y+.031,C+P*.019,S],.006),A(p,[y+.039,C,S],[y+.016,C-P*.018,S],.006)}if(a<10)continue;for(let u of Xs){let y=_(.069,.057*u,.036),C=_(.427,.101*u,.044),S=_(.739,.071*u,.028);v&&(y=[x*.111,.046*u,.616],C=[x*.248,.117*u,.816],S=[x*.162,.083*u,1.079]),b&&(y=[.044*u,.305*x,.12],C=[.083*u,.557*x,.146],S=[.036*u,.786*x,-.053]),i(p,[[...y,.016],[...C,.009],[...S,.002]],5)}if(a<13)continue;let M=b?[0,x*.608,.055]:v?[x*.189,0,.924]:[0,x*.074,w*.287],L=v?x*.145:0,F=b?x*.088:v?0:x*.024;if(o(d,...M,.051,.043,.063,6),i(g,[[...M,.026],[M[0]+L*.36,M[1]+F*.36,M[2]+.051,.045],[M[0]+L,M[1]+F,M[2]+.193,.001]],5),!(a<15))for(let u of Xs){let y=.181*u;if(v)i(l,[[x*.108,u*.067,.651,.044],[x*.23,u*.149,.842,.041],[x*.17,u*.127,1.01,.026],[x*.056,u*.047,1.203,.001]],6),i(p,[[x*.179,u*.109,.728,.023],[x*.298,u*.152,.909,.019],[x*.22,u*.151,1.061,.001]],5);else if(b)for(let C=0;C<3;C++){let S=.256+.087*C;r(C===1?l:d,[[.031*u,S*x,.126],[y*(.96-.19*C),x*(S+.156),.152],[y*.82,x*(S+.322),.236],[y*.211,x*(S+.159),.193]],.027,"z"),s(p,[.031*u,S*x,.132],[y*.82,x*(S+.322),.241],.017,.002,5)}else{let C=m?.72:1,S=[.113*u*C,.032*x,w*.34],P=[.218*u*C,.063*x,w*(m?.607:.436)],N=[.093*u*C,.011*x,w*(m?.925:.814)];r(l,[S,P,N,[.14*u*C,.042*x,w*.474]],.034),s(p,P,N,.014,.002,5);for(let k=0;k<3;k++){let I=.245+.035*k;i(k===1?d:l,[[.09*u*C,x*.023*k,w*.145,.03],[I*u*C,x*.031*k,w*(.165+.059*k),.027],[(I+.084)*u*C,x*.017*k,w*(.307+.094*k),.001]],5)}}}}}var U4={iron:{value:null},earth:{value:null}},__={},b_=!1;function N4(n,t){return __[n]=t,b_||(U4[n].value=t),U4[n]}function z4(n=globalThis.document,t=globalThis.navigator){let e=!!n?.documentElement?.classList?.contains("touch23"),i=Number(t?.deviceMemory)||0,s=Number(t?.hardwareConcurrency)||0,r=n?.defaultView?.screen,o=r&&Math.min(r.width,r.height)<=440,a=e&&(i>0&&i<=4||s>0&&s<=4||!i&&!!o);return{touch:e,small:a,aa:!a}}var F4=typeof PORTRAITS>"u"?{}:PORTRAITS,jl;function O4(n){return{knight:0,ranger:1,arcane:2,shade:3}[n]??-1}function w_(n,t){return n.touch||n.small||t?"threads70m":"threads70"}function B4(n){if(jl)return jl;let t={value:n},e={value:0};if(jl={texture:t,gain:e},typeof Image>"u")return jl;let i=w_(z4(),new URLSearchParams(globalThis.location?.search||"").get("light")==="1");if(typeof F4[i]!="string")return jl;let s=new Image;return s.decoding="async",s.onload=()=>{let r=i.endsWith("m")?512:2048;if(s.naturalWidth!==r||s.naturalHeight!==r)return;let o=new Ts(s);o.name=i,o.flipY=!1,o.anisotropy=r===512?1:4,o.generateMipmaps=!0,o.minFilter=dr,o.magFilter=ps,o.needsUpdate=!0,t.value=o,e.value=1,s.onload=s.onerror=null},s.onerror=()=>{s.onload=s.onerror=null},s.src=F4[i],jl}var V4=`
 // Keep the 2x2 page borders out of minified samples. Derivatives are
 // computed before folding to prevent false seams at the repeat boundary.
 vec2 cloth70=vec2(vBrush.x+.46*vBrush.z,vBrush.y-.118*vBrush.z)*vec2(4.4,4.12);
 vec2 gradX70=dFdx(cloth70),gradY70=dFdy(cloth70);
 float shown70=threadGain70*worn*(1.-dust)*(1.-smoothstep(.028,.113,max(length(gradX70),length(gradY70))));
 if(shown70>.002&&school70>=0.){
   vec2 atlas70=vec2(mod(school70,2.),floor(school70*.5));
   vec2 loop70=fract(cloth70);
   vec3 graving70=textureGrad(forge70,(atlas70+.024+.952*loop70)*.5,.476*gradX70,.476*gradY70).rgb-.5;
   float mask70=smoothstep(.01,.19,dot(diffuseColor.rgb,vec3(.39,.55,.06)));
   float cut70=shown70*mix(.48,.89,mask70)*mix(1.,.51,hide);
   float thread70=max(.0,graving70.x-.078)*cut70;
   vec3 gold70=mix(vec3(.71,.438,.191),vec3(.944,.736,.412),smoothstep(.43,.87,vFinish.x));
   diffuseColor.rgb*=max(.42,1.+graving70.z*cut70*.78);
   diffuseColor.rgb=mix(diffuseColor.rgb,gold70,thread70*mix(.41,.172,iron));
   roughnessFactor=clamp(roughnessFactor+.42*cut70*graving70.y,.158,.958);
   grain+=graving70.x*cut70*.518;
 }
`;var M_;function S_(){let t=new Uint8Array(589824),e=new Float32Array(384*384),i=233487,s=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,r=(v,m)=>(v+384)%384+(m+384)%384*384,{abs:o,sin:a,cos:c,min:l,max:h,PI:f,floor:d}=Math;for(let v=0;v<400;v++){let m=s()*384,x=s()*384,w=s()*2.2-.5,_=5+s()**3*65,A=s()*.45+.45;for(let E=0;E<_;E++){let M=d(m+a(w)*E),L=d(x+c(w)*E),F=a(f*E/_)*A;e[r(M,L)]-=F,e[r(M+1,L)]+=.41*F}}let p=Array.from({length:3},()=>[]);for(let v=0;v<3;v++){let m=6*2**v;for(let x=0;x<m*m;x++)p[v].push(s()-.5)}function g(v,m,x){let w=6*2**x,_=v*w/384,A=m*w/384,E=d(_),M=d(A);_-=E,A-=M;let L=(F,u)=>p[x][F%w+u%w*w];return(1-A)*(L(E,M)*(1-_)+L(E+1,M)*_)+A*(L(E,M+1)*(1-_)+L(E+1,M+1)*_)}for(let v=0;v<384;v++)for(let m=0;m<384;m++){let x=m+v*384,w=c(m*f*.5),_=c(v*f*.5),A=s()-.5,E=.51*g(m,v,0)+.29*g(m,v,1)+.2*g(m,v,2),M=.43+.42*E+.16*A+.58*e[x]+.044*c((m*66+v)*2*f/384);t[4*x]=h(0,l(255,255*M)),t[4*x+1]=h(0,l(255,132+45*(w+_)+47*c((m-v)*f*.25)+38*A+40*E)),t[4*x+2]=h(0,l(255,122+115*E+128*A+45*e[x]+21*o(_)));let L=(v*27+m*4)*f*2/384+E*14;t[4*x+3]=h(0,l(255,126+66*a(L)+28*a(2*L+E*5)+14*A))}let b=new xc(t,384,384);return b.wrapS=b.wrapT=dc,b.magFilter=ps,b.minFilter=dr,b.generateMipmaps=!0,b.needsUpdate=!0,b}function H4(){return M_??(M_=S_())}function $d(n=16105857,t=null){let e=new Gs({vertexColors:!0,side:Vi});return e.userData.glint39={value:new ze(n)},e.userData.pulse={value:1},e.userData.element28={value:new ze(0)},e.userData.stain26={value:new yt},e.userData.wet={value:0},e.userData.frost={value:0},e.onBeforeCompile=i=>{i.uniforms.glint39=e.userData.glint39,i.uniforms.rainTime73=p4,i.uniforms.detail73=Ch,i.uniforms.pulse=e.userData.pulse,i.uniforms.element28=e.userData.element28,i.uniforms.edge26=e.userData.stain26,i.uniforms.wet=e.userData.wet,i.uniforms.frost=e.userData.frost,i.uniforms.patina=N4("iron",H4());let s=B4(H4());i.uniforms.threadGain70=s.gain,i.uniforms.school70={value:O4(t)},i.uniforms.forge70=s.texture;let r=`varying vec3 vFinish, vBrush, vSlope; varying float vUpward;
`;i.vertexShader=r+`attribute vec3 finish;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vFinish=finish; vBrush=position*1.63; vSlope=normal;
  vUpward=inverseTransformDirection(normalMatrix*objectNormal,viewMatrix).y;
  `),i.fragmentShader=r+`uniform vec3 element28,edge26,glint39;uniform float pulse, wet, frost, rainTime73, detail73;uniform sampler2D patina,forge70;uniform float threadGain70,school70;
`+i.fragmentShader.replace("#include <roughnessmap_fragment>",`
    // Three blended texture reads only where patina is resolvable.
    vec3 bx78=dFdx(vBrush),by78=dFdy(vBrush);
    float craft78=1.-smoothstep(.00055,.0045,dot(bx78,bx78)+dot(by78,by78));
    vec4 fibre40=vec4(.50,.51,.51,.495);
    if(craft78>.001){
     vec3 triplane=abs(vSlope);
     triplane=triplane*triplane;triplane*=triplane;triplane/=max(.001,dot(triplane,vec3(1.0)));
     // Bias half a mip toward the prefiltered scratch map. At glancing
     // angles a moving pauldron otherwise flickers between bright grains.
     bx78*=1.4142;by78*=1.4142;
     vec4 brushed78=textureGrad(patina,vBrush.xy,bx78.xy,by78.xy)*triplane.z+
      textureGrad(patina,vBrush.zy,bx78.zy,by78.zy)*triplane.x+
      textureGrad(patina,vBrush.zx,bx78.zx,by78.zx)*triplane.y;
     fibre40=mix(fibre40,brushed78,craft78);
    }
    vec3 weather=fibre40.rgb;
    float iron=smoothstep(.35,.52,vFinish.x);
    float hide=smoothstep(.81,.87,vFinish.y);
    float grain=mix(mix(weather.g-.51,weather.b-.51,hide),weather.r-.43,iron);
    float worn=1.-smoothstep(.0,.15,vFinish.z);
    float under=clamp(.27-.96*vSlope.y,0.,1.);
    // Mip-filtered, bind-space steel folds and a softer grain under the leather dye.
    grain+=(fibre40.a-.495)*worn*mix(.093*hide,.242,iron);
    // Screen-space normal variance broadens the highlight on tiny
    // rivets, blades and gilded borders before they flash in motion.
    // Use the interpolated view normal, which follows skinned armour.
    vec3 gx62=dFdx(vNormal),gy62=dFdy(vNormal);
    float variance62=min(.094,.16*(dot(gx62,gx62)+dot(gy62,gy62)));
    float roughnessFactor=clamp(vFinish.y-grain*mix(.17,.55,iron)*worn,.11,1.);
    roughnessFactor=sqrt(roughnessFactor*roughnessFactor+variance62*iron*worn);
    diffuseColor.rgb*=max(.15,1.+grain*mix(.27+.25*hide,.87,iron)*worn-.21*under*worn);
    diffuseColor.rgb+=vec3(.39,.5,.56)*max(0.,grain-.128)*iron*worn;
    float dust=frost*smoothstep(.35,.84,vUpward+.68*grain)*worn;
    float soak=wet*worn*(.69+.31*max(0.,vUpward));
    // Mud on low armour and hems. Bound coordinates keep the mud attached during a stride.
    float splatter75=(1.-smoothstep(.045,.58,vBrush.y+.16*(fibre40.b-.45)));
    float clay75=soak*splatter75*smoothstep(.37,.69,fibre40.b+grain*.36)*(1.-dust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.128,.078,.043),.57*clay75);
    roughnessFactor=mix(roughnessFactor,.64,clay75*.57);
    float abrasion=smoothstep(.11,.24,grain)*iron*worn;
    diffuseColor.rgb=mix(diffuseColor.rgb*(1.-soak*(.32-.21*iron)),vec3(.76,.88,1.),.89*dust);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.77,.73,.68),abrasion*.19);
    // Chase a pair of fluted channels into polished steel. Sub-pixel
    // grooves fade instead of flickering at ordinary camera distance.
    vec2 uv28=vec2(vBrush.x+.571*vBrush.z,vBrush.y-.11*vBrush.z);
    float show28=1.-smoothstep(.007,.031,length(fwidth(uv28)));
    vec2 etch28=abs(fract(uv28*vec2(4.,2.8))-.5);
    float ridge28=abs(etch28.x+.63*etch28.y-.377);
    float carving28=show28*iron*worn*(1.-smoothstep(.008,.045,ridge28));
    diffuseColor.rgb*=1.-.22*carving28;
    grain-=.271*carving28;
    // Shallow parallel flutes echo the engraving on polished steel. A
    // rolled edge and the groove cast opposite gradients in the bump map.
    // The existing screen-space filter suppresses these on small weapons.
    float steel47=iron*worn*(1.-dust)*show28;
    float micro73=steel47*detail73;
    if(micro73>.02){
     // Short directional polishing marks and water beads follow the
     // local tangent of a moving piece of armour, including its joints.
     vec2 lane73=uv28*vec2(36.,23.);
     float key73=fract(floor(lane73.x)*.61803);
     float dy73=fract(lane73.y+rainTime73*(.54+.43*key73)+key73*7.)-.5;
     vec2 bead73=vec2(fract(lane73.x)-.27-.44*key73,dy73*.53);
     float droplet73=soak*micro73*(1.-smoothstep(.016,.143,length(bead73)));
     float polish73=abs(dot(uv28,vec2(7.5,-39.))+fibre40.g*.29);
     float score73=micro73*(1.-smoothstep(.006,.078,abs(fract(polish73)-.5)))*smoothstep(.38,.72,weather.r);
     grain+=droplet73*.32-score73*.19;
     diffuseColor.rgb+=vec3(.093,.14,.181)*droplet73*(.63-dy73)-diffuseColor.rgb*score73*.23;
    }
    if(steel47>.004){
     // A burnished roll flanked by recessed channels. Retain the
     // underlying alloy on cold steel and pick out the warm inlays.
     float parcel49=abs(etch28.x-.44*etch28.y-.21);
     float fillet49=(1.-smoothstep(.008,.028,parcel49))*steel47;
     float edge49=(1.-smoothstep(.006,.026,abs(parcel49-.031)))*steel47;
     float bronze49=smoothstep(.04,.31,diffuseColor.r-diffuseColor.b);
     diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.56,.626,.708),vec3(.95,.62,.22),bronze49),.174*fillet49);
     diffuseColor.rgb*=1.-.21*edge49;
     grain+=.12*fillet49-.142*edge49;
     roughnessFactor=mix(roughnessFactor,.177,fillet49);
     float bend47=etch28.x+.63*etch28.y-.426;
     float bevel47=1.-smoothstep(.004,.026,abs(bend47));
     float valley47=1.-smoothstep(.004,.018,abs(bend47+.027));
     float detail47=steel47*(bevel47-valley47);
     diffuseColor.rgb*=1.+.153*detail47;
     roughnessFactor=clamp(roughnessFactor-.113*detail47,.142,.97);
     grain+=.137*detail47;
    }
    // A tapered brass thread follows the inner lip of each chased diamond.
    // The existing screen-space filter removes it as the camera recedes.
    float gold44=smoothstep(.57,.74,vFinish.x)*worn*show28*(1.-dust);
    float line44=abs(etch28.x+.63*etch28.y-.306);
    float wire44=gold44*(1.-smoothstep(.002,.021,line44))*
      smoothstep(.015,.092,etch28.x);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.812,.486,.133),wire44*.44);
    roughnessFactor=mix(roughnessFactor,.204,wire44);
    grain+=wire44*.14;
    // Satin highlights stretch across the finished blade. Grain is
    // mip-filtered and the brushed band fades out at arm's length.
    float nap42=show28*iron*worn;
    if(nap42>.002){
     float band42=abs(fract(uv28.x*5.2+uv28.y*.84+fibre40.a*.131)-.5);
     float line42=nap42*(1.-smoothstep(.014,.081,band42));
     roughnessFactor=mix(roughnessFactor,.146,.62*line42);
     diffuseColor.rgb+=vec3(.069,.083,.101)*line42;
     grain+=.114*line42;
    }
    // A repeat of interlocking brocade leaves on dyed silk. Texture stays
    // in the bind pose and falls away as soon as threads become subpixel.
    float silk=show28*worn*(1.-dust)*(1.-iron)*(1.-hide*.9)*
      smoothstep(.72,.76,vFinish.y)*(1.-smoothstep(.85,.89,vFinish.y));
    if(silk>.015){
     vec2 cell=abs(fract(uv28*vec2(8.5,6.6))-.5);
     float leaf=abs(1.39*cell.x+cell.y*(.54+cell.y)-.456);
     float twist=abs(1.69*cell.x+cell.y-.26);
     float brocade=(1.-smoothstep(.014,.056,min(leaf,twist)))*silk;
     diffuseColor.rgb*=1.+.21*brocade;
     diffuseColor.rgb+=vec3(.014,.008,.003)*brocade;
     roughnessFactor=mix(roughnessFactor,.525,brocade);
     grain+=.093*brocade;
    }
    ${V4}
    // Beaded rain collects on the horizontal ridges of the pauldron.
    vec2 drops28=fract(uv28*vec2(27.,19.)+weather.gb*.119)-.5;
    float bead28=(1.-smoothstep(.073,.21,length(drops28)))*show28*iron*soak;
    grain+=bead28*.642;
    diffuseColor.rgb+=vec3(.11,.18,.24)*bead28;
    roughnessFactor=mix(max(.095,roughnessFactor-.29*soak-.19*bead28),.876,dust);
    // Specular edge tint follows the actual weapon mesh including all
    // forged variants, the staff tip and the upper and lower bow limbs.
    float vein28=smoothstep(.03,.61,max(vBrush.z,abs(vBrush.y)*.882));
    totalEmissiveRadiance+=element28*vein28*(.148+.319*iron+.51*max(0.,vFinish.z)+.24*weather.b);
    
   `).replace("#include <metalnessmap_fragment>",`
    // Stains are in blade coordinates, and only on cutting edges. No
    // extra transparent object at a fixed offset from a curved weapon.
    if(edge26.x+edge26.y+edge26.z>0.001){
     float cut26=smoothstep(.35,1.05,vBrush.z+grain*.23)*iron*worn;
     float clot26=smoothstep(.285,.59,weather.r+.19*weather.g-.07*weather.b);
     float stain26=cut26*edge26.x*clot26;
     diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.195,.006,.013),.921*stain26);
     roughnessFactor=mix(roughnessFactor,.177,stain26);
     totalEmissiveRadiance+=cut26*(vec3(.182,.96,.04)*edge26.y*(.38+weather.g)+vec3(.81,.406,.074)*edge26.z);
    }
    float metalnessFactor=vFinish.x*(1.-.91*dust);
    totalEmissiveRadiance+=diffuseColor.rgb*vFinish.z*pulse;
   `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
    vec3 dx=dFdx(vViewPosition),dy=dFdy(vViewPosition);
    vec3 xt=cross(dy,normal),yt=cross(normal,dx);
    float det=dot(dx,xt);
    vec3 slope=sign(det)*(dFdx(grain)*xt+dFdy(grain)*yt);
    // Transfer unresolved nicks into roughness rather than turning a single
    // pixel into a mirror. Broad polished and rain-wet facets stay legible.
    vec3 tilt78=slope*mix(.00021,.00062,iron)*worn/max(abs(det),1e-8);
    float tilt2_78=dot(tilt78,tilt78);
    normal=normalize(normal+tilt78*inversesqrt(1.+23.*tilt2_78));
    float haze78=.261+.097*(1.-craft78)+min(.131,tilt2_78*2.7)-.072*soak;
    roughnessFactor=max(roughnessFactor,iron*worn*haze78);
   `).replace("#include <opaque_fragment>",`
    // Broad reflected strip on the raised trim, dimmer on the adjacent
    // plates. Smooth the moving lobe at distance so a sword rotating past
    // the camera never emits a single-frame pinprick.
    float trim39=smoothstep(.68,.8,vFinish.x);
    float far39=smoothstep(2.8,8.5,vViewPosition.z);
    float exposed39=worn*(1.-dust);
    float crown39=smoothstep(-.52,.61,vUpward);
    float plane39=dot(normal,vec3(-.42,.51,.75));
    float gleam39=smoothstep(.87-.18*far39,.997,plane39);
    float gem40=smoothstep(.22,.96,vFinish.z);
    float flare40=smoothstep(.823,.986,dot(normal,vec3(.54,.65,.53)));
    outgoingLight+=gem40*(glint39*.32+vec3(.45,.55,.69))*(flare40+.172*crown39);
    // Soft grazing light on the nap of a cloak or rough leather.
    float nap44=hide*(1.-iron)*exposed39*(1.-soak);
    float edge44=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
    outgoingLight+=nap44*edge44*edge44*(.04+totalDiffuse*.28)*(.35+.65*crown39);
    vec3 reflection39=mix(glint39,diffuseColor.rgb,.36+.42*trim39);
    float plate39=iron*(.046+.142*trim39+gleam39*(.188+.195*trim39));
    // Use the armour's own colour in shadow; retain damage, elemental
    // light, stains and frost. No emissive wash on cloth or bare skin.
    outgoingLight+=exposed39*(.52+.48*crown39)*(
      reflection39*plate39+totalDiffuse*(.106*far39+.073*hide));
    // A broad sky reflection rolls over the metal. Its two sides are
    // evaluated in world space, so camera motion never drags a highlight
    // across an unrelated face of the plate. Scale by key-light energy.
    #if NUM_DIR_LIGHTS > 0
    if(iron>.003){
     vec3 reflect47=reflect(-geometryViewDir,normal);
     float up47=inverseTransformDirection(reflect47,viewMatrix).y;
     float haze47=roughnessFactor*.47+.08+.21*far39;
     float band47=smoothstep(-haze47,haze47,up47);
     float energy47=clamp(dot(directionalLights[0].color,vec3(.27,.43,.15)),.0,1.);
     vec3 bounced47=mix(vec3(.194,.089,.056),vec3(.286,.416,.587),band47);
     // A moving band of clear sky above a dark, softened horizon.
     // At distance use just the broad sky response. No environment
     // cubemap, extra sample or additional render pass is required.
     if(far39<.976){
      float slope49=up47-.281;
      float sky49=1.-smoothstep(.017,.124+haze47,abs(slope49));
      float horizon49=1.-smoothstep(.026,.046+haze47,abs(up47+.065));
      float heat49=smoothstep(.023,.18,diffuseColor.r-diffuseColor.b);
      vec3 plate49=mix(vec3(.431,.609,.767),vec3(1.,.693,.333),heat49);
      float sheen49=(1.-far39)*iron*exposed39*energy47*(1.-roughnessFactor);
      // Tint the secondary highlight on burnished trims with the alloy.
      // Broader on brushed steel; wet lacquer catches a tighter band.
      float glaze51=(1.-smoothstep(.008,.047+haze47+.082*roughnessFactor,abs(slope49-.106)));
      vec3 glint51=mix(vec3(.39,.556,.887),vec3(.972,.71,.251),heat49);
      outgoingLight+=glint51*sheen49*glaze51*(.074+.15*gold44+.074*soak);
      // A broken secondary key highlight across curved metal. Its width
      // follows the same roughness that the underlying PBR lobe uses.
      float key60=max(0.,dot(reflect47,directionalLights[0].direction));
      float brush60=smoothstep(.943-.186*roughnessFactor,.998,key60);
      float calm62=1.-4.66*variance62;
      outgoingLight+=brush60*brush60*sheen49*glint51*(.43+.58*gold44)*calm62;
      // The ground-facing side of burnished gold takes a subdued
      // copper reflection. Keep wet steel cool and the bevel legible.
      float warm62=heat49*(1.-band47)*sheen49*(.38+.62*trim39);
      outgoingLight+=warm62*vec3(.244,.119,.047)*(.43+.57*edge44);
      outgoingLight*=1.-.345*sheen49*horizon49;
      outgoingLight+=plate49*sheen49*(.096+.28*sky49+.314*edge44*edge44)*(.164+.969*diffuseColor.rgb);
     }
     float fresnel47=.19+.36*edge44*edge44;
     outgoingLight+=bounced47*energy47*iron*exposed39*(1.-.72*roughnessFactor)*
      fresnel47*(.21+1.53*diffuseColor.rgb);
    }
    #endif
    ${Eh("dx","dy","worn")}
    #include <opaque_fragment>
   `)},e.customProgramCacheKey=()=>"valdor-steel70",e}var Kd={knight:[{name:"\u041F\u0430\u043B\u0430\u0434\u0438\u043D",skill:"\u0421\u043E\u043B\u043D\u0435\u0447\u043D\u0430\u044F \u043F\u0435\u0447\u0430\u0442\u044C",desc:"\u0423\u0434\u0430\u0440 \u0449\u0438\u0442\u043E\u043C \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 4 \u043C. \u041B\u0435\u0447\u0438\u0442 16% \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F \u0438 \u043D\u0430 \u043C\u0433\u043D\u043E\u0432\u0435\u043D\u0438\u0435 \u0437\u0430\u0449\u0438\u0449\u0430\u0435\u0442 \u043E\u0442 \u0443\u0440\u043E\u043D\u0430.",weapon:"\u041A\u043B\u0438\u043D\u043E\u043A \u0440\u0430\u0441\u0441\u0432\u0435\u0442\u0430",color:16768358,cooldown:12,cost:26,duration:1.04,contact:.55,range:4},{name:"\u0411\u0435\u0440\u0441\u0435\u0440\u043A",skill:"\u041A\u0440\u043E\u0432\u0430\u0432\u044B\u0439 \u043A\u0440\u0443\u0433",desc:"\u0414\u0432\u0430 \u043A\u0440\u0443\u0433\u043E\u0432\u044B\u0445 \u0443\u0434\u0430\u0440\u0430 \u043F\u043E \u0432\u0440\u0430\u0433\u0430\u043C \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 3,3 \u043C. \u0412\u0442\u043E\u0440\u043E\u0439 \u0443\u0434\u0430\u0440 \u043B\u043E\u043C\u0430\u0435\u0442 \u0437\u0430\u0449\u0438\u0442\u0443.",weapon:"\u0411\u0430\u0433\u0440\u044F\u043D\u044B\u0439 \u043A\u043B\u044B\u043A",color:16731175,cooldown:9,cost:23,duration:1.12,contact:.326,repeat:[.697],range:3.3}],ranger:[{name:"\u0421\u043D\u0430\u0439\u043F\u0435\u0440",skill:"\u0421\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043D\u0438\u0442\u044C",desc:"\u041F\u0440\u0438\u0446\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0440\u0435\u043B\u0430 \u043F\u0440\u043E\u0448\u0438\u0432\u0430\u0435\u0442 \u0441\u0442\u0440\u043E\u0439 \u043D\u0430 14 \u043C \u0438 \u0441\u0431\u0438\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0438\u0439 \u0431\u043B\u043E\u043A.",weapon:"\u041B\u0443\u043A \u0441\u043E\u043A\u043E\u043B\u0438\u043D\u043E\u0433\u043E \u0433\u043B\u0430\u0437\u0430",color:8646655,cooldown:8,cost:18,duration:.91,contact:.616,range:14},{name:"\u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0437\u0432\u0435\u0440\u0435\u0439",skill:"\u0417\u043E\u0432 \u0441\u0442\u0430\u0438",desc:"\u0417\u0430\u043B\u043F \u0438\u0437 \u0442\u0440\u0451\u0445 \u043E\u0442\u0440\u0430\u0432\u043B\u0435\u043D\u043D\u044B\u0445 \u0441\u0442\u0440\u0435\u043B. \u0421\u0442\u0440\u0435\u043B\u044B \u0432\u044B\u0431\u0438\u0440\u0430\u044E\u0442 \u0440\u0430\u0437\u043D\u044B\u0435 \u0446\u0435\u043B\u0438 \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 10 \u043C \u0438\u043B\u0438 \u043B\u0435\u0442\u044F\u0442 \u0432 \u043E\u0434\u043D\u0443.",weapon:"\u041B\u0443\u043A \u0438\u0437 \u043A\u043B\u044B\u043A\u043E\u0432",color:12255057,cooldown:11,cost:24,duration:.93,contact:.437,range:10}],arcane:[{name:"\u0410\u0440\u0445\u0438\u043C\u0430\u0433",skill:"\u0413\u0440\u043E\u0437\u043E\u0432\u043E\u0439 \u0443\u0437\u0435\u043B",desc:"\u041C\u043E\u043B\u043D\u0438\u044F \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0438\u0442 \u043C\u0435\u0436\u0434\u0443 \u0447\u0435\u0442\u044B\u0440\u044C\u043C\u044F \u0446\u0435\u043B\u044F\u043C\u0438 \u0438 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0438\u0445 \u043D\u0430 2,5 \u0441. \u0414\u0430\u043B\u044C\u043D\u043E\u0441\u0442\u044C 10 \u043C.",weapon:"\u0421\u0444\u0435\u0440\u0430 \u0433\u0440\u043E\u043C\u0430",color:6540031,cooldown:10,cost:23,duration:1.09,contact:.548,range:10},{name:"\u041D\u0435\u043A\u0440\u043E\u043C\u0430\u043D\u0442",skill:"\u0416\u0430\u0442\u0432\u0430 \u0434\u0443\u0448",desc:"\u0412\u044B\u0442\u044F\u0433\u0438\u0432\u0430\u0435\u0442 \u0436\u0438\u0437\u043D\u044C \u0443 \u0432\u0440\u0430\u0433\u043E\u0432 \u0432 \u0440\u0430\u0434\u0438\u0443\u0441\u0435 6 \u043C. \u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u0435\u0442 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0443 \u043D\u0430\u043D\u0435\u0441\u0451\u043D\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u043D\u0430 \u0432 \u0432\u0438\u0434\u0435 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.",weapon:"\u041F\u043E\u0441\u043E\u0445 \u0431\u0435\u0437\u043C\u043E\u043B\u0432\u0438\u044F",color:11403156,cooldown:13,cost:28,duration:1.18,contact:.61,range:6}],shade:[{name:"\u041C\u0430\u0441\u0442\u0435\u0440 \u043A\u043B\u0438\u043D\u043A\u043E\u0432",skill:"\u0422\u0440\u0438 \u0440\u043E\u0441\u0447\u0435\u0440\u043A\u0430",desc:"\u0422\u0440\u0438 \u0431\u044B\u0441\u0442\u0440\u044B\u0445 \u0443\u0434\u0430\u0440\u0430 \u043A\u0438\u043D\u0436\u0430\u043B\u0430\u043C\u0438 \u043F\u043E \u0446\u0435\u043B\u044F\u043C \u043F\u0435\u0440\u0435\u0434 \u0433\u0435\u0440\u043E\u0435\u043C. \u0424\u0438\u043D\u0430\u043B\u044C\u043D\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437 \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432.",weapon:"\u0421\u0430\u0431\u043B\u0438 \u0430\u043B\u043E\u0433\u043E \u0432\u0435\u0442\u0440\u0430",color:16746597,cooldown:8,cost:21,duration:1.01,contact:.234,repeat:[.462,.733],range:3},{name:"\u041F\u0440\u0438\u0437\u0440\u0430\u0447\u043D\u044B\u0439 \u0443\u0431\u0438\u0439\u0446\u0430",skill:"\u0417\u0430 \u0433\u0440\u0430\u043D\u044C\u044E",desc:"\u0427\u0435\u0440\u0435\u0437 \u0442\u0435\u043D\u044C \u043F\u0440\u043E\u0441\u043A\u043E\u043B\u044C\u0437\u043D\u0438 \u0437\u0430 \u0441\u043F\u0438\u043D\u0443 \u0432\u0440\u0430\u0433\u0443 \u0432 \u043F\u0440\u0435\u0434\u0435\u043B\u0430\u0445 6 \u043C. \u041A\u043B\u0438\u043D\u043A\u0438 \u043E\u0431\u0445\u043E\u0434\u044F\u0442 \u0437\u0430\u0449\u0438\u0442\u0443 \u0446\u0435\u043B\u0438.",weapon:"\u041B\u0435\u0437\u0432\u0438\u044F \u0441\u0443\u043C\u0435\u0440\u0435\u043A",color:12030975,cooldown:11,cost:25,duration:.863,contact:.547,range:6}]};var{sin:wt,cos:ae,PI:_e,abs:mn,sqrt:tp,max:me,min:qe,pow:T_}=Math,Vn=2*_e,be=(n,t,e)=>new yt(n,t,e),Ih=be(0,-1,0),Jl=be(0,1,0),je=n=>qe(1,me(0,n)),zt=n=>(n=je(n),n*n*(3-2*n)),K=(n,t,e)=>n+(t-n)*e,qd=new Map,Di=(n,t=.08,e=.79,i=0)=>({c:new ze(n),m:t,r:e,e:i}),nr=n=>Di(n,.63,.305),W0=n=>Di(n,.22,.23,1.35);function G4(n){n.m=.81,n.r=.265}var W4={knight:8833791,ranger:6415290,arcane:12755711,shade:16744549,ice:7723770,dune:16764271,ember:16738106},Ph={ranger:[2315332,12895913,2564638,15643244,1261361,8491859,4378530,12384721],arcane:[6113679,14078696,2168881,15187083,4795511,10387398,11829995,15189759],shade:[4400695,14802155,1512998,16099669,8460593,12273240,15945779,16755797],ice:[3500433,13697023,533309,11919860,1390440,5872383,3997695,12713983],dune:[9724723,16770730,672070,16761693,1201249,15242806,3538926,11534063],ember:[4599346,12816503,1445664,16752435,3609388,15874578,16723462,16759842]};function X4(n,t){let e=n+"-"+t;if(qd.has(e))return qd.get(e);let i=t==="ranger",s=t==="arcane",r=t==="shade",o=Ph[t],a=n==="mage",c=n==="lord",l=n==="raider",h=n==="guide",f=n==="hero",d=c||l||a,p=nr(a?7361666:c?5452617:l?5852504:h?3173480:7505572),g=nr(d?11442593:14280946),b=nr(d?2431533:2702691),v=nr(1645355),m=Di(789017),x=nr(c?16361807:l?14844236:15580529),w=nr(d?7550255:10310688),_=Di(d?4465716:4204573,.025,.885),A=Di(a?6168654:c?7606051:l?9516334:h?554096:2307683),E=Di(c?14230309:l?13582371:h?3788469:3443711),M=W0(d?16725520:h?7995352:5470126),L=W0(d?16755236:13957887);o&&(p=nr(o[0]),g=nr(o[1]),b=nr(o[2]),x=nr(o[3]),A=Di(o[4]),E=Di(o[5]),M=W0(o[6]),L=W0(o[7])),f&&t==="knight"&&(p=Di(4611971,.69,.36),g=Di(12110301,.62,.31),b=Di(1453649,.55,.395),x=Di(16763249,.72,.285)),G4(x);let F=[p,g,b,v,m,x,w,_,A,E,M,L],u=f?new Map(F.map((z,Z)=>[z,Z])):null,y={},C=[],S=[],P=[],N=[],k=[],I=[],T={};function G(){C=[],S=[],P=[],N=[],k=[],I=[]}function B(z){f&&["thigh","shin","foot","hand"].includes(z)&&(G(),n4(z,t,F,ke)),f&&z==="hip"&&e4(t,F,ke);let Z=f&&["torso","shoulder1","shoulder-1","axe18","hammer18","hip","thigh","shin","hand","fore","shield","foot"].includes(z);f&&!Z&&v4(z,t,F,ke),f&&rm(z,t,F,ke),!h&&!Z&&T4(z,n,t,F,ke);let D=new ii;for(let[U,st]of[["position",C],["color",S],["normal",P],["finish",N]])D.setAttribute(U,new rn(st,3));D.setIndex(I),f&&(y[z]=Float32Array.from(k)),T[z]=D,G()}let W=(z,Z,D,U=1)=>{f&&k.push(u.get(Z)??-1,U);let st=C.length/3;return C.push(z.x,z.y,z.z),S.push(Z.c.r*U,Z.c.g*U,Z.c.b*U),P.push(D.x,D.y,D.z),N.push(Z.m,Z.r,Z.e),st},X=(z,Z,D)=>Z.clone().sub(z).cross(D.clone().sub(z)).normalize();function q(z,Z,D,U,st=1){let ct=X(z,Z,D);I.push(W(z,U,ct,st),W(Z,U,ct,st),W(D,U,ct,st))}function O(z,Z,D,U,st,ct=1){let pt=X(z,Z,D),_t=W(z,st,pt,ct);W(Z,st,pt,ct),W(D,st,pt,ct),W(U,st,pt,ct),I.push(_t,_t+1,_t+2,_t,_t+2,_t+3)}function J(z,Z){for(let D=0;D<z.length;D++){let U=(D+1)%z.length;I.push(z[D],z[U],Z[U],z[D],Z[U],Z[D])}}function nt(z,Z,D,U){let st=C.length/3;for(let ct of z)W(ct,D,Z);for(let ct=1;ct<z.length-1;ct++)I.push(st,st+ct+(U?1:0),st+ct+(U?0:1))}function ot(z,Z,D=12,U=0,st=0){let ct=Z.map(([Bt,Nt,Xt=Nt,Yt=0,It=0,Vt=z,Qt=0])=>{let ce=[];for(let jt=0;jt<D;jt++){let we=Vn*jt/D+st;ce.push(be(It+U+wt(we)*Nt,Bt-Qt*me(0,ae(we))**4,Yt+ae(we)*Xt))}return{pts:ce,rim:Vt}}),pt=[];for(let Bt=1;Bt<ct.length;Bt++){let Nt=ct[Bt-1].pts,Xt=ct[Bt].pts;pt.push(Nt.map((Yt,It)=>X(Yt,Nt[(It+1)%D],Xt[It])))}function _t(Bt,Nt){let Xt=pt[Bt],Yt=pt[Bt+(Nt?1:-1)],It=ct[Bt+1].rim;return ct[Bt+(Nt?1:0)].pts.map((Vt,Qt)=>{let ce=(Qt+D-1)%D,jt=Xt[Qt].clone().add(Xt[ce]).normalize();return Yt&&Yt[Qt].dot(Xt[Qt])>.69&&jt.addScaledVector(Yt[Qt],.4).addScaledVector(Yt[ce],.4).normalize(),W(Vt,It,jt,1-.115*mn(wt(Vn*Qt/D))-(Nt?0:.092))})}nt(ct[0].pts,Ih,z,!0);for(let Bt=0;Bt<pt.length;Bt++)J(_t(Bt,!1),_t(Bt,!0));nt(ct.at(-1).pts,Jl,z,!1)}function vt(z,Z,D,U,st,ct=st,pt=st,_t=8){let Bt=me(st,ct,pt)<=.038,Nt=Bt?1:3,Xt=Bt?qe(_t,6):_t,Yt=W(be(Z,D-ct,U),z,Ih,.71),It=W(be(Z,D+ct,U),z,Jl,1.08),Vt;for(let Qt=1;Qt<=Nt;Qt++){let ce=Qt*_e/(Nt+1),jt=-ae(ce),we=[];for(let at=0;at<Xt;at++){let He=Vn*at/Xt,ut=wt(ce)*wt(He),re=wt(ce)*ae(He);we.push(W(be(Z+st*ut,D+ct*jt,U+pt*re),z,be(ut/st,jt/ct,re/pt).normalize(),.94+jt*.11))}Vt&&J(Vt,we);for(let at=0;at<Xt;at++){let He=(at+1)%Xt;Qt===1&&I.push(Yt,we[He],we[at]),Qt===Nt&&I.push(It,we[at],we[He])}Vt=we}}function gt(z,Z,D,U,st=U,ct=7,pt=3){let _t=be(...Z),Bt=be(...D),Nt=Bt.clone().sub(_t),Xt=Nt.length();Nt.normalize();let Yt=Nt.clone().cross(mn(Nt.x)<.7?be(1,0,0):Jl).normalize(),It=Nt.clone().cross(Yt),Vt=[],Qt=[],ce=[],jt=[];for(let we=0;we<ct;we++){let at=Vn*we/ct,He=Yt.clone().multiplyScalar(ae(at)).addScaledVector(It,wt(at)),ut=He.clone().addScaledVector(Nt,(U-st)/me(1e-5,Xt)).normalize();Vt.push(_t.clone().addScaledVector(He,U)),Qt.push(Bt.clone().addScaledVector(He,st)),ce.push(W(Vt[we],z,ut,.88)),jt.push(W(Qt[we],z,ut,1.02))}J(ce,jt),pt&1&&U>.002&&nt(Vt,Nt.clone().negate(),z,!0),pt&2&&st>.002&&nt(Qt,Nt,z,!1)}function Mt(z,Z,D=8){for(let U=1;U<Z.length;U++)gt(Z[U][4]||z,Z[U-1],Z[U],Z[U-1][3],Z[U][3],D,U===Z.length-1?3:1)}function Zt(z,Z,D,U,st,ct,pt=.012){let _t=be(Z-st,D,U),Bt=be(Z+st,D,U),Nt=be(Z,D-ct,U),Xt=be(Z,D+ct,U),Yt=be(Z,D,U+pt);q(_t,Nt,Yt,z,.69),q(Nt,Bt,Yt,z,.84),q(Bt,Xt,Yt,z,1.04),q(Xt,_t,Yt,z,1.14)}function ee(z,Z,D=.016,U="y"){let st=Z.map(pt=>be(...pt)),ct=be();for(let pt of st)ct.add(pt);ct.multiplyScalar(1/st.length);for(let pt of[-1,1]){ct[U]+=D*pt;for(let _t=0;_t<st.length;_t++)q(st[_t],st[(_t+1)%st.length],ct,z,1-.07*(_t%3));ct[U]-=D*pt}}let rt=[-1,1],ke={egg:vt,tri:q,quad:O,fin:ee,badge:Zt,horn:Mt,tube:gt,shell:ot,dye:Di,V:be,save:B};ot(v,[[-.447,.073,.075],[-.3,.091,.092],[-.075,.111,.115],[.022,.088]],10),ot(h?_:p,[[-.383,.084,.093,.003],[-.368,.095,.1,.004,0,x],[-.29,.1,.111,.008],[-.09,.116,.117]],10);for(let z=0;z<2;z++){let Z=-.19+z*.083;ot(h?A:b,[[Z,.123,.145,0,0,b,.044],[Z+.016,.123,.145,0,0,h?E:p,.044],[Z+.11,.108,.125]],10)}B("thigh"),vt(b,0,0,0,.098,.096,.098,10),ot(h?_:p,[[-.42,.075,.077],[-.37,.077,.081],[-.208,.09,.094,-.009],[-.118,.088,.083],[-.102,.1,.091,0,0,x]],10);for(let z of[-.365,-.315])ot(b,[[z,.083,.086],[z+.021,.086,.089]],10);Zt(h?_:g,0,-.013,.079,.102,.127,.065),Zt(x,0,-.03,.132,.046,.069,.021),h||gt(x,[0,-.106,.094],[0,-.352,.083],.012,.003,5),B("shin"),ot(m,[[-.101,.086,.166,.064],[-.084,.099,.176,.064],[-.063,.101,.175,.064,0,w]],10),ot(h?_:b,[[-.067,.099,.175,.064],[-.025,.099,.171,.061],[.012,.09,.13,.033],[.078,.075,.08,.008]],10);for(let z=0;z<3;z++){let Z=.07+z*.051;gt(z===2?x:p,[-.085+.009*z,.033-.012*z,Z],[.085-.009*z,.033-.012*z,Z],.024,.024,7)}B("foot"),ot(A,[[-.196,.257,.191],[-.103,.237,.174,0,0,A],[-.03,.213,.156],[.1,.182,.139]],12),ot(_,[[-.015,.221,.17],[.007,.22,.171,0,0,w],[.076,.204,.156],[.091,.204,.156,0,0,x]]);for(let z of rt){for(let Z=1;Z<=3;Z++){let D=Z*.59;vt(x,z*.211*wt(D),.04,.159*ae(D),.015)}vt(_,z*.211,.008,-.01,.058,.081,.075),vt(x,z*.211,.014,.066,.015)}if(Zt(x,0,.037,.172,.074,.076,.018),Zt(M,0,.037,.194,.036,.043),f){if(r)for(let z of rt){let Z=.208*z;gt(_,[Z,.04,.083],[Z+.065*z,-.199,.045],.049,.037,8),gt(x,[Z,.03,.084],[Z+.006*z,.009,.08],.051,.051,8),gt(p,[Z,.036,.089],[Z-.025*z,.155,.091],.019,.02,6),vt(M,Z-.025*z,.159,.092,.026,.026,.024,6)}if(s){for(let Z of[-.088,.016])gt(_,[.247,-.151,Z],[.247,.073,Z],.05,.05,4),gt(x,[.247,-.157,Z],[.247,-.129,Z],.054,.054,4),gt(x,[.247,.043,Z],[.247,.072,Z],.054,.054,4);for(let Z of[-.13,-.077,-.026,.028])gt(Z===-.077?x:p,[.247,Z,-.113],[.247,Z,.046],.035,.035,6);vt(M,.247+.041,-.077,-.034,.017,.041,.039,6)}if(i)for(let z=0;z<3;z++){let Z=-.138-.035*z,D=.138-.038*z;gt(w,[Z,.03,D],[Z,-.124,D],.029,.026,6),gt(g,[Z,.031,D],[Z,.085,D],.008,.007,5),vt(E,Z,.084,D,.02,.036,.017,5)}if(!o)for(let z of rt)for(let Z=0;Z<3;Z++){let D=(.075+Z*.054)*z,U=.184-Z*.034;gt(x,[D,.005,U],[D,-.163+Z*.029,U+.025],.024,.018,6),gt(b,[D,-.011,U],[D,-.146+Z*.029,U+.029],.025,.018,6)}}if(B("hip"),ot(h?A:b,[[.045,.174,.127],[.233,.19,.139],[.417,.28,.168],[.499,.275,.127],[.55,.128,.093]],12),f)G(),$3(t,F,ke);else if(i||r||s){ot(A,[[.061,.193,.144],[.183,.198,.148],[.367,.279,.191],[.495,.277,.162],[.548,.174,.133]],12);for(let z of rt){Mt(s?x:_,[[z*.212,.517,.11,.041],[z*.121,.329,.181,.039],[z*.033,.265,.182,.032],[z*-.13,.1,.132,.029]],7);for(let Z=0;Z<3;Z++){let D=.124+.046*Z;Mt(s?E:p,[[z*.047,D,.172,.013],[z*.157,D+.046,.137,.022],[z*.219,D+.064,.052,.026]],6)}}if(r)for(let z=0;z<3;z++)gt(g,[.122+.036*z,.29+.034*z,.164-.031*z],[.076+.036*z,.347+.034*z,.201-.031*z],.013,.018)}else if(h){gt(_,[-.195,.471,.073],[.163,.111,.112],.039),gt(_,[.195,.471,.073],[-.163,.111,.112],.031);for(let z of rt)vt(p,.088*z,.373,.108,.097,.098,.071)}else{for(let z=0;z<3;z++){let Z=.13+z*.058;ot(p,[[Z,.197+z*.009,.161+z*.012,.004,0,p,.043],[Z+.014,.202+z*.009,.166+z*.012,.004,0,z===0?x:b,.043],[Z+.106,.188+z*.022,.153+z*.01]],12)}ot(p,[[.314,.234,.178,.017,0,p,.062],[.334,.252,.189,.017,0,x,.062],[.437,.303,.201,.015],[.501,.279,.164],[.552,.171,.123]],12);for(let z of rt)for(let Z=0;Z<3;Z++){let D=.315+Z*.044,U=.157+Z*.039;Mt(Z===2?x:g,[[z*.031,D,.228,.011],[z*U*.7,D+.04,.202-Z*.009,.027],[z*U,D+.088,.15,.004]],5)}}if(!f){gt(m,[0,.494,0],[0,.66,0],.088),ot(h?A:b,[[.492,.217,.168],[.535,.218,.153],[.57,.156,.132],[.581,.158,.138,0,0,x]],12),Zt(x,0,.405,.222,.09,.116,.025),Zt(b,0,.405,.251,.061,.099),Zt(M,0,.405,.265,.039,.079,.028);for(let z of rt)gt(A,[z*.191,.51,.124],[z*.222,.509,-.165],.067),vt(x,z*.205,.508,.139,.05,.05,.029),vt(M,z*.205,.508,.164,.022,.023,.012)}if(h){gt(_,[.116,.11,-.167],[-.239,.604,-.203],.083,.112,10),gt(x,[-.214,.574,-.201],[-.239,.604,-.203],.116,.112,10);for(let z=0;z<5;z++){let Z=-.219+.068*ae(z*1.25),D=-.21+.068*wt(z*1.25),U=.743+.055*wt(z)+(i?.125:0);i&&(gt(E,[Z-.09,U-.076,D],[Z-.15,U+.044,D],.031,.014,5),gt(x,[Z-.15,U+.044,D],[Z-.16,U+.065,D],.008)),gt(w,[Z,.594,D],[Z-.102,U,D],.008),gt(g,[Z-.064,U-.052,D],[Z-.119,U+.025,D],.019,.008,5)}}if(B("torso"),r||s){ot(A,[[-.209,.233,.186,-.018],[-.046,.204,.208],[.099,.19,.178],[.208,.128,.145,-.057],[.242,.077,.098,-.11],[.249,.006,.006,-.206]],12),vt(m,0,-.013,.152,.151,.154,.086,10);for(let z of rt)Mt(r?E:x,[[z*.135,-.181,.138,.016],[z*.162,-.037,.168,.026],[z*.136,.071,.177,.024],[0,.16,.177,.03]]),Mt(L,[[z*.026,-.008,.242,.009],[z*.089,.013,.224,.013],[z*.112,.026,.209,.002]],6),r&&(Mt(b,[[z*.129,-.05,.17,.041],[z*.073,-.1,.206,.041],[0,-.124,.225,.037]],7),Mt(x,[[z*.114,-.042,.186,.009],[0,-.062,.249,.011]],6),Mt(x,[[z*.114,-.078,.188,.009],[0,-.161,.235,.005]],6));if(s){ot(A,[[.074,.146,.155],[.099,.385,.319,-.019,0,b,.013],[.111,.389,.323,-.019,0,x,.014],[.158,.213,.194],[.182,.215,.194,0,0,E],[.23,.196,.178,-.02,0,b],[.247,.193,.174,-.02,0,x],[.341,.143,.134,-.067,.006],[.43,.107,.112,-.126,.04],[.476,.083,.09,-.176,.1],[.471,.059,.06,-.231,.168,E],[.443,.015,.013,-.273,.269,x]],16),gt(x,[.27,.443,-.273],[.27,.328,-.273],.006),vt(M,.27,.316,-.273,.03,.046,.03,6);for(let z of rt)Mt(g,[[z*.114,.251,.116,.016],[z*.133,.324,.063,.021],[z*.246,.372,-.025,.001]],5)}else Mt(x,[[0,.121,.19,.018],[0,.193,.128,.017],[0,.243,.012,.008]]),ot(A,[[-.246,.188,.156],[-.183,.239,.216,0,0,b],[-.131,.19,.218,0,0,A,.039]],12);Zt(x,0,s?.199:.117,.21,.057,.079,.019),Zt(M,0,s?.199:.117,.232,.033,.049,.02)}else if(a){ot(A,[[-.209,.208,.186,-.018],[-.046,.2,.204],[.099,.19,.178],[.223,.128,.145,-.057],[.296,.092,.087,-.106],[.347,.004,.006,-.193]],12),vt(m,0,-.013,.152,.148,.154,.086,10);for(let z of rt)Mt(w,[[z*.122,-.169,.138,.016],[z*.159,-.037,.168,.026],[z*.136,.071,.177,.024],[0,.16,.177,.03]]),Mt(x,[[z*.142,.031,.179,.014],[z*.106,.16,.093,.027],[z*.215,.264,.04,.001]],5),Mt(L,[[z*.027,-.004,.243,.012],[z*.094,.017,.22,.012]],6),Mt(b,[[z*.105,-.069,.183,.034],[z*.065,-.145,.206,.022],[z*.038,-.197,.218,.001]],5);Zt(x,0,.138,.21,.054,.072,.019),Zt(M,0,.138,.232,.033,.045,.02)}else if(h||i){let z=Di(15972240),Z=Di(6696739),D=Di(9845825);vt(Z,0,.023,-.027,.158,.207,.158,11),ot(z,[[-.161,.037,.081,.038],[-.12,.094,.105,.032],[-.04,.13,.128,.023],[.052,.133,.119,.021],[.129,.09,.099,.01]]);for(let U of rt)i||(vt(m,U*.053,.002,.14,.026,.014,.007),vt(M,U*.052,.001,.147,.009,.01,.004),gt(Z,[U*.026,.022,.15],[U*.087,.032,.124],.009,.004)),Mt(Z,[[U*.077,.122,.084,.071],[U*.124,.016,.083,.045],[U*.13,-.111,.079,.033],[U*.095,-.213,.115,.008]]),Mt(A,[[0,.208,.122,.052],[U*.105,.159,.119,.057],[U*.172,.058,.078,.043],[U*.17,-.131,.031,.048],[U*.179,-.198,.099,.024]]),vt(x,U*.132,-.099,.098,.016,.032,.014);if(ot(A,[[-.175,.19,.143,-.052],[.051,.193,.162,-.035],[.157,.161,.141,-.009],[.224,.073,.11,.015],[.241,.023,.086,.034]],12),i)for(let U of rt)Mt(x,[[U*.152,.049,.054,.013],[U*.117,.146,.126,.015],[0,.18,.173,.015]]),Mt(E,[[U*.146,.019,.018,.024],[U*.184,.134,-.041,.039],[U*.218,.254,-.166,.001]],5),Mt(p,[[U*.136,.017,.007,.023],[U*.171,.099,-.078,.03],[U*.215,.166,-.218,.001]],5);i||(gt(D,[-.025,-.091,.145],[.025,-.091,.145],.005),Zt(z,0,-.038,.155,.018,.036,.022)),Zt(x,0,.178,.175,.042,.043)}else{ot(b,[[-.158,.1,.104],[-.106,.161,.166],[-.025,.169,.173],[.056,.174,.175],[.128,.134,.137],[.167,.061,.086]],16),ot(p,[[.039,.181,.196],[.056,.184,.198,0,0,x],[.126,.157,.165],[.174,.103,.112],[.193,.031,.045]],16),ot(m,[[-.035,.166,.201],[.038,.184,.202]],16);for(let z of rt){Mt(M,[[z*.018,.001,.211,.012],[z*.074,.008,.199,.016],[z*.148,.027,.121,.002]],6),Mt(x,[[z*.008,.028,.209,.018],[z*.099,.057,.178,.016],[z*.187,.067,.041,.013]],6),vt(b,z*.168,.001,0,.031,.08,.086),vt(x,z*.191,.001,0,.016,.051,.056);let Z=be(0,-.039,.236),D=be(z*.123,-.015,.144),U=be(z*.13,-.131,.095),st=be(0,-.197,.141);O(Z,D,U,st,p);for(let ct=1;ct<=3;ct++){let pt=ct*.222,_t=Z.clone().lerp(D,pt).lerp(st.clone().lerp(U,pt),.15),Bt=Z.clone().lerp(D,pt).lerp(st.clone().lerp(U,pt),.76);_t.z+=.006,Bt.z+=.006,gt(m,_t.toArray(),Bt.toArray(),.006,.004,5)}if(Mt(x,[[0,-.192,.15,.011],[z*.133,-.13,.098,.008],[z*.168,-.046,.075,.007]],5),f)for(let ct=0;ct<3;ct++)Mt(ct===2?x:g,[[z*.171,-.009,.021,.023],[z*(.203+.012*ct),.063,.012-.024*ct,.022],[z*(.254+.006*ct),.103+.042*ct,-.041-.032*ct,.001]],5);else{let ct=c?1:.64;if(t==="ice")for(let pt=0;pt<3;pt++)Mt(pt===1?M:g,[[z*.153,.056,.03-pt*.06,.048],[z*(.22+pt*.035),.163,-.02-pt*.06,.04],[z*(.23+.065*pt),.478-.081*pt,-.063-pt*.086,.001]],5);else if(t==="dune"){ee(x,[[z*.092,.145,.116],[z*.374,.245,.031],[z*.341,-.159,.019],[z*.175,-.213,.094]],.031);for(let pt=0;pt<5;pt++)gt(pt%2?M:b,[z*.167,.128-pt*.067,.112],[z*.35,.188-pt*.085,.054],.014,.021,5)}else if(!c&&(Mt(b,[[z*.114,.048,.017,.089*ct],[z*(.168+.119*ct),.067,-.007,.078*ct,w],[z*(.169+.179*ct),.05+.174*ct,-.053,.054*ct],[z*(.17+.162*ct),.08+.241*ct,-.063,.036*ct,x],[z*(.133+.121*ct),.103+.333*ct,.028,.001]],8),t==="ember"&&!c))for(let pt=0;pt<2;pt++)Mt(pt?L:M,[[z*.114,.112,-.03,.038],[z*(.199-.041*pt),.305,-.09,.036],[z*(.184-.063*pt),.529-.09*pt,-.177,.001]],6);c&&t==="dune"&&Mt(x,[[z*.107,.119,.107,.041],[z*.129,.249,.09,.027],[z*.111,.337,.108,.001]])}}Mt(x,[[0,-.083,.243,.001],[0,.032,.219,.026],[0,.131,.149,.023],[0,.194,.053,.025],[0,.18,-.082,.021],[0,.089,-.165,.013]],7),Zt(M,0,.085,.202,.019,.042),c&&t==="dune"&&Mt(x,[[0,.123,.16,.031],[0,.234,.149,.032],[0,.375,.132,.001]])}if(d)for(let z of rt)if(a){for(let Z=0;Z<6;Z++)Zt(Z===0?M:x,z*(.064+.016*Z),.138-.036*Z,.194,.013,.018,.009);Mt(g,[[z*.122,.12,.166,.008],[z*.075,.206,.098,.007],[z*.025,.263,.029,.003]],5)}else{for(let Z=0;Z<4;Z++)vt(Z===3?M:x,z*(.088+Z*.022),-.074-Z*.007,.213-Z*.02,.008,.01,.01,6);if(Mt(x,[[z*.021,.035,.223,.009],[z*.072,.048,.207,.013],[z*.168,.092,.111,.008]],6),c)for(let Z=0;Z<3;Z++){let D=z*(.038+Z*.036),U=.167-Z*.016;Mt(Z===0?M:x,[[D,.116,U,.026],[D*1.14,.167,U-.01,.022],[D*1.38,.242-Z*.036,U-.032,.001]],7)}}if(B("head"),d){let z=Di(t==="ember"?5391443:t==="dune"?12428161:t==="ice"?9944531:10459555,.11,.73),Z=Di(t==="ember"?10445648:t==="dune"?15320982:t==="ice"?13234415:14405051,.17,.48);vt(z,0,.043,-.004,.157,.181,.159,16),ot(z,[[-.161,.058,.068,.071],[-.134,.109,.089,.056],[-.031,.127,.123,.036],[.02,.148,.113,.029]],13),vt(m,0,-.061,.132,.068,.058,.032,8),vt(v,0,-.109,.112,.104,.038,.057,9);for(let D of rt){vt(m,.067*D,.002,.131,.057,.044,.035,10),vt(L,.058*D,.002,.161,.026,.014,.013,9),Mt(Z,[[.018*D,.026,.164,.018],[.071*D,.049,.156,.032],[.139*D,.069,.112,.009]],7),Mt(Z,[[.049*D,-.056,.137,.016],[.114*D,-.036,.123,.025],[.13*D,-.061,.079,.012]],7);for(let U=0;U<4;U++)gt(Z,[D*(.011+.021*U),-.079,.159-.005*U],[D*(.011+.021*U),-.127-.012*(U===2),.159-.006*U],.012,.006,5);Mt(z,[[.09*D,.132,.001,.031],[.122*D,.172,-.055,.021],[.129*D,.19,-.122,.001]],7)}Zt(x,0,.114,.146,.039,.061),Zt(M,0,.114,.162,.024,.044),B("skull26")}if(f){gt(w,[0,0,0],[0,-.046,.01],.009,.008,7);for(let z=0;z<4;z++)vt(z===1?g:x,0,-.025*z-.046,.012,.013,.018,.009,6);if(Zt(x,0,-.155,.017,s?.052:.041,r?.08:.059,.016),Zt(b,0,-.155,.036,.034,.045,.009),Zt(L,0,-.155,.047,.018,.035,.01),i||t==="knight")for(let z of rt)Mt(g,[[z*.012,-.163,.041,.009],[z*.049,-.139,.034,.007],[z*.061,-.111,.015,.001]],5);B("seal26")}if(f&&!o){for(let z=-1;z<=1;z++){let Z=z*.027,D=z===0?.025:0;Mt(z===0?E:A,[[Z,.165,0,.026],[Z,.232+D,-.04,.047],[Z,.24+D,-.168,.059],[Z,.17+D,-.277,.037],[Z,-.008+D,-.345,.006]],7)}B("plume")}ot(h?A:b,[[-.318,.067],[-.187,.076],[-.05,.094],[.04,.075]],9);for(let z=0;z<2;z++)ot(h?_:p,[[-.265+z*.069,.079],[-.247+z*.069,.084,void 0,0,0,b],[-.167+z*.069,.081]],9);B("upper");for(let z of rt){let Z=c?1.32:h||i||r?.74:s?.92:1;for(let D=0;D<3;D++){let U=Z*(-.168+D*.069),st=Z*(.134+.018*D),ct=z*Z*(.053-.009*D);ot(h?A:p,[[U,st*.99,st],[U+.017,st*1.028,st*1.04,0,0,D===2?x:w],[U+.077*Z,st*.98,st*.92],[U+.142*Z,st*.642,st*.68],[U+.166*Z,st*.13,st*.2]],10,ct)}for(let D=0;D<3;D++)vt(x,z*(D-.65)*.064*Z,.019,.165*Z-.015*mn(D-1),.012);if(d&&!c)for(let D=0;D<2;D++){let U=z*(.038+D*.032),st=.084-D*.013,ct=.102-D*.071,pt=c?1.05:.56;Mt(x,[[U,st,ct,.076*pt],[U+z*.083*pt,st+.09*pt,ct,.05*pt,b],[U+z*(.135+.023*D)*pt,st+(.247-.015*D)*pt,ct-.01,.001]],6)}if(s)for(let D=0;D<3;D++)Mt(D===1?M:g,[[z*.061,.054,.049-D*.076,.031],[z*.118,.137,.04-D*.072,.04],[z*.167,.249,-.023-D*.071,.003]],5);if(f&&!o)for(let D=0;D<2;D++)Mt(x,[[z*.037,.069,.133-D*.046,.016],[z*.117,.091,.064-D*.025,.026],[z*.221,.176+D*.045,-.015-D*.054,.001]],5);f&&(G(),q3(t,z,F,ke),v3(t,z,F,ke)),B("shoulder"+z)}vt(b,0,0,0,.083,.084,.081),ot(h?_:p,[[-.304,.06],[-.266,.067,void 0,0,0,x],[-.112,.086],[-.064,.095],[-.04,.098,void 0,0,0,x]],10);for(let z=0;z<2;z++)ot(b,[[-.251+z*.046,.073],[-.237+z*.046,.077]],10);if(f){ot(x,[[-.298,.066,.071],[-.278,.071,.074],[-.27,.072,.076,0,0,p]],9);for(let z of rt)vt(g,.058*z,-.182,.065,.016,.018,.012,6);Zt(x,0,-.183,.089,.033,.063,.017),Zt(M,0,-.18,.108,.015,.037,.006)}B("fore"),vt(_,0,0,0,.071,.089,.084);for(let z=0;z<4;z++){let Z=-.05+z*.033;gt(h?_:b,[-.04,.035,Z],[.048,.042,Z],.023,.022,6)}B("hand");let Ht=r?.841:i?.116:s?1.122:f?1.245:h?.78:a?1.01:c?1.36:1.04;if(i){gt(_,[0,-.144,0],[0,.144,0],.025);for(let z=0;z<8;z++)gt(x,[0,z*.029-.116,0],[0,z*.029-.109,0],.028);for(let z of rt){Mt(p,[[0,z*.119,0,.03],[0,z*.216,.051,.041,x],[0,z*.337,.069,.038],[0,z*.511,.031,.029],[0,z*.672,-.155,.018],[0,z*.759,-.189,.011],[0,z*.813,-.131,.001,x]],8),Mt(x,[[0,z*.135,.031,.014],[0,z*.264,.098,.025],[0,z*.37,.133,.001]],6),Mt(E,[[0,z*.312,.104,.01],[0,z*.495,.062,.015],[0,z*.619,-.068,.003]],5);for(let Z of rt)vt(M,Z*.031,z*.242,.068,.017,.043,.018,7)}for(let z of rt)Mt(x,[[z*.008,.021,.012,.008],[z*.049,.022,.021,.009],[z*.059,.054,.029,.006]],5),Mt(g,[[z*.008,.315,.113,.004],[z*.036,.452,.089,.016],[z*.018,.563,.002,.001]],5);B("weapon"),gt(g,[0,0,0],[0,1,0],.0034,.0034,4),B("string"),gt(w,[0,0,0],[0,0,.885],.011,.008,6);for(let z of rt)ee(E,[[0,0,.02],[z*.041,0,.013],[z*.021,0,.126],[0,0,.169]],.004),ee(g,[[0,0,.815],[z*.046,0,.777],[0,0,.97]],.011);gt(M,[0,0,.817],[0,0,.938],.02,.001,5),B("arrow")}else if(s){gt(b,[0,0,-.986],[0,0,.675],.024,.043,10);for(let z of[-.946,-.851,-.196,.128,.407,.544,.613])gt(x,[0,0,z],[0,0,z+.045],.047,.048,8);vt(M,0,0,.854,.083,.083,.141,6);for(let z=0;z<4;z++){let Z=ae(_e*z/2),D=wt(_e*z/2);Mt(z%2?g:x,[[0,0,.615,.049],[Z*.134,D*.134,.712,.039],[Z*.175,D*.175,.864,.031],[Z*.091,D*.091,1.056,.002]],7),Mt(E,[[Z*.082,D*.082,.649,.021],[Z*.226,D*.226,.724,.025],[Z*.243,D*.243,.883,.002]],6),vt(L,Z*.175,D*.175,.864,.029,.029,.04,6)}gt(x,[0,0,-.945],[0,0,-1.071],.041,.001,7);for(let z=0;z<12;z++){let Z=z*Vn/12,D=(z+1)*Vn/12;gt(x,[.134*ae(Z),.134*wt(Z),.846],[.134*ae(D),.134*wt(D),.846],.007,.007,5),z%3&&vt(L,.137*ae(Z),.137*wt(Z),.847,.009,.009,.016,5)}}else if(r){gt(_,[0,0,-.158],[0,0,.137],.029,.026,8),vt(x,0,0,-.161,.049,.045,.059,6);for(let z=0;z<8;z++){let Z=z*Vn/8,D=(z+1)*Vn/8;gt(x,[.041*ae(Z),0,-.239+.041*wt(Z)],[.041*ae(D),0,-.239+.041*wt(D)],.011,.011,5)}vt(M,0,0,-.239,.016,.021,.022,6);for(let z of rt){Mt(x,[[0,0,.121,.033],[z*.104,0,.161,.027],[z*.161,0,.238,.003]],6);let Z=[[.051,.138],[.096,.267],[.061,.363],[.048,.66],[0,.841]];for(let D=1;D<Z.length;D++){let[U,st]=Z[D-1],[ct,pt]=Z[D];for(let _t of rt){let Bt=be(z*U,0,st),Nt=be(z*ct,0,pt),Xt=be(z*.72*ct,_t*.014,pt),Yt=be(z*.72*U,_t*.014,st);O(Bt,Nt,Xt,Yt,g),O(Yt,Xt,be(0,_t*.023,pt),be(0,_t*.023,st),p)}}Mt(M,[[0,z*.026,.157,.01],[0,z*.026,.316,.012],[0,z*.023,.744,.002]],5)}vt(x,0,0,.137,.067,.053,.08),vt(M,0,0,.143,.039,.061,.049)}else if(f){gt(_,[0,0,-.196],[0,0,.156],.025,.027,10);for(let z=0;z<9;z++)gt(x,[0,0,-.16+z*.034],[0,0,-.151+z*.034],.029,.029,9);vt(x,0,0,-.202,.051,.056,.065),vt(M,0,.045,-.202,.023,.019,.024);for(let z of rt){Mt(x,[[0,0,.173,.051],[z*.105,0,.135,.041],[z*.185,0,.141,.029],[z*.262,0,.212,.001]],7),ee(w,[[z*.032,0,.171],[z*.158,0,.143],[z*.118,0,.203],[z*.055,0,.277]],.031);let Z=[[.077,.177],[.095,.291],[.068,.365],[.054,.977],[.003,Ht]];for(let D=1;D<Z.length;D++){let[U,st]=Z[D-1],[ct,pt]=Z[D];for(let _t of rt){let Bt=be(z*U,0,st),Nt=be(z*ct,0,pt),Xt=be(z*.73*U,_t*.012,st),Yt=be(z*.73*ct,_t*.012,pt);O(Bt,Nt,Yt,Xt,g),O(Xt,Yt,be(0,_t*.029,pt),be(0,_t*.029,st),z===_t?p:g)}}for(let D of rt)gt(x,[0,D*.044,.177],[z*.064,D*.032,.293],.017,.01,6),gt(x,[z*.064,D*.032,.293],[0,D*.036,.407],.01,.003,6),gt(M,[0,D*.032,.388],[0,D*.025,1.08],.008,.003,5)}vt(x,0,0,.183,.076,.065,.077);for(let z of rt)vt(M,0,z*.059,.191,.038,.034,.048)}else if(a){gt(_,[0,0,-.791],[0,0,.631],.023,.043,9);for(let z of[-.783,-.703,-.112,.142,.451,.503,.596])gt(x,[0,0,z],[0,0,z+.033],.045,.044,8);vt(M,0,0,.798,.093,.093,.121,10);for(let z of rt)Mt(x,[[0,0,.58,.055],[z*.14,0,.688,.039],[z*.174,0,.817,.029],[z*.101,0,1.01,.001]],7),Mt(b,[[0,z*.044,.562,.028],[.017,z*.102,.697,.023],[0,z*.11,.855,.001]],6),Zt(L,0,.088*z,.796,.029,.03)}else if(d){let z=Ht-.165;gt(b,[0,0,-.26],[0,0,z+.12],.036,.045,10);for(let Z of[-.238,-.104,.126,.184,z-.256,z-.18,z-.113,z+.061])gt(x,[0,0,Z],[0,0,Z+.025],.049,.049,8);vt(p,0,0,z,.116,.099,.149),gt(x,[0,0,z+.072],[0,0,Ht],.077,.002,7);for(let Z of rt){let D=Z*(c?1:Z>0?.79:.52),st=[[.044,-.111],[.176,-.116],[.385,-.337],[.384,-.117],[.342,.035],[.268,.161],[.156,.057],[.044,.067]].map(([ct,pt])=>[ct*D,0,z+pt]);ee(p,st,.067);for(let ct=2;ct<5;ct++)O(be(...st[ct]),be(...st[ct+1]),be(...st[ct+1]).add(be(D*.038,0,.015)),be(...st[ct]).add(be(D*.038,0,.015)),g);for(let ct of rt)Mt(M,[[.115*D,ct*.057,z,.016],[.264*D,ct*.058,z-.077,.012],[.355*D,ct*.021,z-.224,.003]],5),vt(M,0,ct*.089,z,.042,.024,.062)}}else{Mt(w,[[0,-.68,0,.004],[0,-.45,.124,.026],[0,-.21,.17,.031],[0,0,.13,.025],[0,.21,.17,.029],[0,.45,.124,.026],[0,.68,0,.004]]),gt(g,[0,-.68,0],[0,.68,0],.003,.003,4);for(let z of rt)Mt(x,[[0,z*.187,.17,.032],[0,z*.145,.171,.035],[0,z*.098,.227,.002]],6)}if(i||B("weapon"),f&&!o){Fd(1,F,ke),B("axe18"),Fd(2,F,ke),B("hammer18");let z=[[-.225,.202],[0,.283],[.225,.202],[.212,-.069],[.159,-.168],[0,-.319],[-.159,-.168],[-.212,-.069]];for(let Z=0;Z<z.length;Z++){let D=z[Z],U=z[(Z+1)%z.length],st=(ct,pt,_t)=>be(ct[0]*pt,ct[1]*pt,_t-mn(ct[0])*.25);O(st(D,1,.04),st(U,1,.04),st(U,1,.081),st(D,1,.081),w),O(st(D,1,.081),st(U,1,.081),st(U,.88,.097),st(D,.88,.097),x),q(st(D,.88,.097),st(U,.88,.097),be(0,0,.139),A),q(st(D,1,.04),st(U,1,.04),be(0,0,.075),_),vt(g,...st(D,.925,.099).toArray(),.014)}i4(F,ke);for(let Z of rt){Mt(w,[[Z*.132,-.104,.043,.018],[Z*.102,-.043,-.043,.021],[Z*.097,.066,-.057,.018],[Z*.128,.118,.043,.018]],7);for(let D=0;D<3;D++)vt(x,Z*(.064+.026*D),-.133+.039*D,.112,.011,.011,.013,6)}B("shield");for(let Z=0;Z<4;Z++)for(let D of rt){let U=.485+Z*.128;ee(M,[[0,D*.035,U-.033],[-.027,D*.028,U],[0,D*.035,U+.059],[.027,D*.028,U]],.004),Z===0&&Mt(x,[[D*.064,0,.224,.017],[D*.121,0,.235,.023],[D*.152,0,.397,1e-4]],6)}B("tier0");for(let Z of rt)for(let D of rt)Mt(x,[[Z*.035,D*.034+.022,.148,.014],[Z*.123,D*.118+.022,.095,.025],[Z*.165,D*.124+.022,.074,.002]],6),vt(M,Z*.107,D*.102+.023,.122,.016,.018,.012);B("tier1");for(let Z of rt){Mt(x,[[Z*.155,.059,.11,.016],[Z*.116,.138,.133,.029],[Z*.05,.223,.118,.004]],6);for(let D=0;D<3;D++)Mt(D===1?M:x,[[Z*.15,.021,.022-D*.029,.024],[Z*.181,.098,.018-D*.054,.027],[Z*(.226+.018*D),.264-D*.023,-.117-D*.026,.002]],6)}B("tier2")}if(f&&o){for(let z of rt)i&&Mt(x,[[0,z*.432,.096,.018],[0,z*.599,.061,.02],[0,z*.721,-.015,.002]],6),s&&Mt(x,[[0,z*.028,.243,.014],[0,z*.071,.462,.02],[0,z*.104,.561,.002]],6),r&&Mt(x,[[z*.035,0,.117,.012],[z*.117,0,.083,.022],[z*.162,0,.041,.002]],6);B("tier0");for(let z of rt)Mt(M,[[z*.051,.404,.205,.015],[z*.112,.436,.191,.022],[z*.182,.469,.165,.003]],5),Mt(x,[[z*.029,.372,.226,.018],[z*.13,.398,.183,.026],[z*.193,.431,.155,.001]],5);B("tier1");for(let z of rt)Mt(x,[[z*.101,.123,.143,.017],[z*.183,.201,.074,.025],[z*.222,.301,-.004,.003]],6),Mt(M,[[z*.154,.067,.078,.013],[z*.205,.139,.014,.028],[z*.278,.209,-.054,.003]],6);B("tier2")}(i||l||a)&&y3(i?"ranger":n,F,ke),c&&C4(t,F,ke),h||A4(n,t,F,ke),f&&B("aura");function ne(z,Z){let D=T[z],U=y[z],st=Jd(Z,{dye:Di,plate:nr});for(let Yt=0;Yt<st.length;Yt++){let It=st[Yt];It.c.lerp(F[Yt].c,Yt===8?.77:Yt===2?.63:Yt===0?.54:.27),Yt<10?(It.c.multiplyScalar(Yt===5?.73:.64),It.r+=.063):It.e*=.64}if(G4(st[5]),Z.recruit71&&(tm(z,Z,Z.recruit71,st,ke),Q2(z,Z,st,ke))){let Yt=new ii;for(let[It,Vt]of[["position",C],["color",S],["normal",P],["finish",N]])Yt.setAttribute(It,new rn(Vt,3));return Yt.setIndex(I),Yt.userData.arm78=Z.recruit71.id,G(),Yt}if(z==="torso"||z.startsWith("shoulder")||z==="fore"||z==="shin"||z==="hand"||z==="foot"||z==="shield"){let[Yt,It,Vt,Qt,ce,jt,we,at,He,ut,re]=st,Et=Z.rarity,At=Z.variant,oe=Z.region,ie=z==="shin"||z==="fore";if(z==="torso")for(let le of rt){let Ne=.185*le;for(let $e=0;$e<=Et;$e++){let Jt=.475-.034*$e,fn=.129+.013*$e;Mt($e%2?Yt:jt,[[Ne,Jt,fn,.009],[Ne+le*.035,Jt+.021,fn-.019,.015],[Ne+le*.059,Jt+.073+.011*At,fn-.024,.001]]),vt(It,Ne+le*.016,Jt+.015,fn,.009)}vt(jt,Ne,.484,.154,.038,.043,.015,8),Zt(re,Ne,.479,.173,.019+.003*At,.031,.011)}else if(z.startsWith("shoulder")){let le=z==="shoulder1"?1:-1;for(let Ne=0;Ne<=Et;Ne++){let $e=le*(.096+.007*At),Jt=.088-.054*Ne,fn=.174+.01*Ne;Mt(Ne%2?jt:Yt,[[$e,.064,Jt,.033],[$e+le*.055,.12,Jt-.044,.022],[$e+le*(.097+oe*.014),fn,Jt-.103,.001]],8),Mt(re,[[$e,.091,Jt,.009],[$e+le*.055,.142,Jt-.053,.001]],6)}}else if(ie){let le=z==="shin"?-.165:-.093;for(let Ne=0;Ne<=Et;Ne++){let $e=ie&&z==="shin"?.111-.008*Ne:.103-.004*Ne,Jt=le-Ne*.036;ot(Ne%2?jt:Yt,[[Jt,$e+.003,$e+.005,0,0,Yt,.017],[Jt+.013,$e+.005,$e+.01,0,0,jt,.017],[Jt+.014,$e,$e]],16)}Zt(jt,0,le,.122,.047,.067,.009),Zt(re,0,le,.141,.029-.003*At,.044+.003*At,.008)}else if(z==="hand")for(let le=0;le<=Et;le++)vt(le===1?re:jt,-.05,.074,-.052+.035*le,.013,.012,.014);else if(z==="foot")for(let le of rt)Mt(jt,[[le*.069,.013,.048,.009],[le*.035,.001,.155,.007],[le*.013,-.012,.21,.002]]);else for(let le=0;le<8;le++){let Ne=le*_e/4;vt(re,.159*wt(Ne),.204*ae(Ne),.108-.042*mn(wt(Ne)),.009,.009,.011,7)}}else P4(z,t,Z,st,ke);z==="weapon"&&D4(t,Z,st,ke),z==="aura"&&E4(t,Z,st,ke);let ct=new ii;for(let[Yt,It]of[["position",C],["color",S],["normal",P],["finish",N]]){let Vt=D.attributes[Yt].array,Qt=new Float32Array(Vt.length+It.length);Qt.set(Vt),Qt.set(It,Vt.length),ct.setAttribute(Yt,new ni(Qt,3))}let pt=D.index.array,_t=D.attributes.position.count,Bt=new Uint16Array(pt.length+I.length);Bt.set(pt);for(let Yt=0;Yt<I.length;Yt++)Bt[pt.length+Yt]=_t+I[Yt];ct.setIndex(new ni(Bt,1)),G();let Nt=ct.attributes.color.array,Xt=ct.attributes.finish.array;for(let Yt=0,It=0;Yt<U.length;Yt+=2,It+=3){let Vt=st[U[Yt]];if(!Vt)continue;let Qt=U[Yt+1];Nt[It]=Vt.c.r*Qt,Nt[It+1]=Vt.c.g*Qt,Nt[It+2]=Vt.c.b*Qt,Xt[It]=Vt.m,Xt[It+1]=Vt.r,Xt[It+2]=Vt.e}return ct}let bt={parts:T,reach:Ht,outfit:ne};return qd.set(e,bt),bt}function A_(n,t,e){let i=n==="lord"||n==="raider"||n==="mage",s=n==="guide",r=22,o=20,a=(r+1)*(o+1),c=new Float32Array(a*3),l=[],h=[],f=[],d=new ze(Ph[e]?.[4]??(n==="mage"?6691139:i?8459049:s?882288:2242405)),p=new ze(Ph[e]?.[3]??(i?13140032:16498524));for(let q=0;q<=o;q++)for(let O=0;O<=r;O++){let J=O+q*(r+1),nt=mn(O-r/2),ot=O===0||O===r||q===o||nt===0&&q>=4&&q<=15||nt<=4&&q===8||mn(q-8)+nt===4||q===10-nt&&nt<4,vt=ot?p:d,gt=(ot?.98:.67+q/o*.38)*(.85+.21*wt(O*1.09));l.push(vt.r*gt,vt.g*gt,vt.b*gt),h.push(ot?.48:.03,ot?.43:.88,0),O&&q&&f.push(J,J-1,J-r-2,J,J-r-2,J-r-1)}let g=new ii,b=new ni(c,3).setUsage(_c);g.setAttribute("position",b),g.setAttribute("color",new rn(l,3)),g.setAttribute("finish",new rn(h,3)),g.setIndex(f);let v=n==="hero"?[g.attributes.color.array.slice(),g.attributes.finish.array.slice()]:null,m=n==="hero"&&y4(g,t,e,r,o,[d,p,new ze(Ph[e]?.[6]??6479871)],q=>{let O=Jd(q,{dye:Di,plate:nr});return[O[8].c,O[5].c,O[10].c]}),x=null,w=r+1,_=new Float32Array(w),A=[];for(let q=0;q<w;q++){let O=q/r*2-1,J=(n==="raider"?.8:e==="ranger"?.814:e==="arcane"?1.39:e==="shade"?.931:1.18)-.138*O*O-(e==="shade"?.33*(1-mn(O))**3:0)-(i?.086*mn(wt(q*12.23)):0);A.push({u:O,length:J,shoulder:.52-.038*mn(O),depth:-.21+.064*O*O,fold:wt(O*11),crease:ae(O*11),ruffle:wt(O*5),wave:ae(O*5)})}function E(q){x=q;for(let O=0;O<=r;O++)_[O]=q?L4(q,A[O].u):0;I4(g,q,r,o,v),m?.draw(q)}let M=new Cn(g,m?.mat||t);M.name="cape",M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1;let L=new Float32Array(c.length),F=new ni(L,3).setUsage(_c);g.setAttribute("normal",F);function u(){let q=3*w;for(let O=0,J=0;O<=o;O++)for(let nt=0;nt<=r;nt++,J+=3){let ot=nt?J-3:J,vt=nt<r?J+3:J,gt=O?J-q:J,Mt=O<o?J+q:J,Zt=c[vt]-c[ot],ee=c[vt+1]-c[ot+1],rt=c[vt+2]-c[ot+2],ke=c[Mt]-c[gt],Ht=c[Mt+1]-c[gt+1],ne=c[Mt+2]-c[gt+2],bt=ee*ne-rt*Ht,z=rt*ke-Zt*ne,Z=Zt*Ht-ee*ke,D=bt*bt+z*z+Z*Z;if(D<1e-15){L[J]=L[J+1]=0,L[J+2]=-1;continue}let U=1/tp(D);L[J]=bt*U,L[J+1]=z*U,L[J+2]=Z*U}F.needsUpdate=!0}let y=.15,C=0,S=0,P=0,N,k=0,I=0,T=0,G=0,B=be(),W=new Li;function X(q,O,J,nt,ot,vt,gt,Mt,Zt,ee=0,rt=0){B.copy(Jl).applyQuaternion(W.copy(M.parent.quaternion).invert()),(N===void 0||Mt)&&(N=nt,T=G=C=P=k=S=I=0,y=.13+J*.79);let ke=Math.atan2(wt(nt-N),ae(nt-N));N=nt;let Ht=1+Math.floor(O*70),ne=O/Ht,bt=wt(q*3)*.65+.19*wt(q*4.12)*ae(q*1.54),z=Math.exp(-10*ne),Z=Math.exp(-7*ne),D=Math.exp(-9*ne),U=me(-19*O,qe(19*O,ke))*3.3/Ht;for(let Qt=0;Qt<Ht;Qt++)T+=(rt*(1-.46*ee)-T)*(1-z),G+=(T-G)*(1-Z),C+=(.13+(J*.79+ot*.45)*(1-.18*ee)-y)*(72-13*ee)*ne,C*=z,y+=ne*C,P+=(bt-S*46)*ne+U,P*=Z,S+=ne*P,k+=((S-I)*122-16*I)*ne,k*=D,I+=ne*k;let st=0,ct=x?.247+.021*x.rarity:.178,pt=(.012+.036*J+.055*ot)*(1-.67*ee)*(1-vt),_t=me(-.97,qe(.97,P*.329+I-S))*(1-vt)*(1-.42*ee),Bt=wt(q*2.7),Nt=wt(q*4),Xt=ae(q*4),Yt=wt(q*8),It=ae(q*8),Vt=B.y>.25?1/B.y:0;for(let Qt=0;Qt<=o;Qt++){let ce=Qt/o,jt=ce*ce,we=.03+y*(.48+.55*ce)+(.033+J*.071)*(wt(ce*8)*It-ae(ce*8)*Yt),at=ce*wt(we),He=ce*ae(we),ut=ce*.78+Bt*jt,re=wt(ut)*(.026+.025*ce),Et=ae(ut)*(.026+.025*ce),At=jt*(K(S+T,I+G,ce)+wt(q*3-ce*5)*.045),oe=.21+ce*ct;for(let ie=0;ie<=r;ie++){let le=A[ie],Ne=le.length-_[ie],$e=le.fold*Et+le.crease*re,Jt=le.depth-.105*ce-Ne*at+$e,fn=pt*jt*(le.crease*Et*17+le.fold*re*17);Jt+=fn*.623;let Ui=jt*_t*le.u;Jt-=.099*mn(Ui)+.083*Ui;let ir=le.shoulder-Ne*He+.016*jt*(Nt*le.wave+Xt*le.ruffle)+fn+.126*me(0,Ui),Ys=le.u*oe+At;Jt=K(Jt,-.158+.029*$e+ce*.049,vt);let Jn=Zt?.188-.13*ce:Vt?(gt-B.x*Ys-B.z*Jt)*Vt:gt;c[st++]=Ys,c[st++]=me(ir,Jn),c[st++]=Jt}}b.needsUpdate=!0,u()}return{mesh:M,update:X,equip:E}}var Qd=new Map;function E_(n,t){let e=n+t;if(Qd.has(e))return Qd.get(e);let i=[],s=[],r=[],o=W0(Kd[n][t].color),a=nr(t?11570545:16373878),c=nr(t?5589857:12774644);function l(p,g,b,v){let{c:m,m:x,r:w,e:_}=v;for(let A of[p,g,b])i.push(...A),s.push(m.r,m.g,m.b),r.push(x,w,_)}function h(p,g,b,v=o,m=.31){let x=be(...p),w=be(...g),_=w.clone().sub(x).normalize(),A=be().crossVectors(_,mn(_.y)<.8?Jl:be(0,0,1)).normalize(),E=be().crossVectors(_,A),M=[];for(let L=0;L<6;L++){let F=L*Vn/6;M.push(x.clone().lerp(w,m).addScaledVector(A,b*ae(F)).addScaledVector(E,b*wt(F)).toArray())}for(let L=0;L<6;L++){let F=M[L],u=M[(L+1)%6];l(p,u,F,L%2?c:a),l(g,F,u,L===4&&v===a?c:v)}}function f(p,g,b=0,v=0,m=!1){let x=_=>m?[b+ae(_)*p,v,g+wt(_)*p]:[b+ae(_)*p,v+wt(_)*p,g],w=_=>m?[b+ae(_)*(p-.015),v,g+wt(_)*(p-.015)]:[b+ae(_)*(p-.015),v+wt(_)*(p-.015),g];for(let _=0;_<20;_++){let A=_*Vn/20,E=(_+1)*Vn/20,M=_%5?a:o;l(x(A),w(A),w(E),M),l(x(A),w(E),x(E),M)}}if(n==="knight")if(t)for(let p of[-1,1])for(let g=0;g<4;g++){let b=.206+.159*g;h([p*.041,0,b],[p*(.251-.026*g),0,b+.221],.068-g*.008,c),h([p*.059,0,b+.021],[p*(.172-.017*g),0,b+.17],.035,o)}else{f(.208,.333,0,0,!0);for(let p of[-1,1]){h([0,p*.044,.243],[0,p*.038,1.173],.033,o,.115);for(let g=0;g<3;g++)h([p*(.075+.054*g),0,.136],[p*(.218+.075*g),0,.504-.076*g],.052-g*.008,g===1?o:a)}}else if(n==="ranger")if(t)for(let p of[-1,1]){h([0,p*.73,-.17],[0,p*.842,.063],.038,a);for(let g=0;g<3;g++){let b=.29+.085*g;h([0,p*b,.051],[0,p*(b+.16),.246-.045*g],.045,g===1?o:a)}}else{f(.091,.133,0,.208),h([0,.185,.134],[0,.232,.134],.019);for(let p of[-1,1])h([0,p*.29,.064],[0,p*.684,.014],.04,c),h([0,p*.352,.082],[0,p*.679,.027],.018)}else if(n==="arcane")if(t){for(let p of[-1,1]){h([0,0,.551],[p*.322,0,.892],.078,c,.641),h([p*.29,0,.85],[p*.168,0,1.162],.046,a),h([p*.282,0,.868],[p*.17,0,1.051],.028);for(let g of[1,2,3])h([0,0,.288+g*.059],[p*g*.068,0,.434+g*.093],.029,a)}h([0,0,.639],[0,0,1.146],.139,o,.47)}else{f(.292,.851),f(.26,.851,0,0,!0);for(let p=0;p<6;p++){let g=ae(Vn*p/6),b=wt(Vn*p/6);h([.23*g,.23*b,.851],[.365*g,.365*b,.851],.043,o,.47)}}else for(let p of[-1,1])if(!t)h([p*.032,0,.125],[p*.188,0,.342],.055,a),h([p*.159,0,.295],[p*.107,0,.656],.031),h([0,p*.021,.176],[0,p*.024,.701],.018);else{h([p*.022,0,.096],[p*.195,0,.304],.043,c);for(let g=0;g<4;g++){let b=.235+g*.105;h([p*.053,0,b],[p*(.184-.033*g),0,b+.105],.032-g*.004)}}let d=new ii;for(let[p,g]of[["position",i],["color",s],["finish",r]])d.setAttribute(p,new rn(g,3));return d.computeVertexNormals(),Qd.set(e,d),d}function Y4(n,t,e){let i=Kd[n][t],s=i.contact,o=ks(n,n==="knight"?t?"spin":"heavy":n==="shade"?t?"thrust":"slash":n==="ranger"?t?"spin":"thrust":t?"heavy":"spin",e,s,!t&&n==="knight"),a=zt((e-s+.225)/.382),c=wt(a*_e),l=wt(_e*zt((e-.09)/.73));if(n==="knight"&&!t)o.left=[-.48,1.24+.55*l,.274,1.13+.42*l,-.74,.17],o.right[1]+=.205*(1-a)-.074*a,o.sink+=.047*a,o.bank=-.161*l,o.step=.277;else if(n==="knight"){let h=zt((e-.068)/.786);o.pivot=Vn*h,o.turn=-.65+.78*a,o.sink=.16-.053*l,o.bend=.205+.094*c,o.left=[-.547,1.018+.381*l,.587,.021+.127*l,-.693-.327*l,.162],o.right=[.577,1.36,-.091,.12,1.61,.12],o.step=.233,o.bank=.251*ae(Vn*h)}else if(n==="ranger"&&!t)o.left[5]=.129,o.left[1]+=.067,o.bend=.227-.27*o.kick,o.bank=-.068,o.sink=.283,o.step=.348,o.shift=.085-.147*o.kick,o.pull*=1.08;else if(n==="ranger")o.left[5]=-.937,o.left[3]=-.179+.29*o.kick,o.lift=.212*l,o.bank=.19-.23*a,o.turn=.925-.249*o.kick,o.step=.185,o.x=-.106*l;else if(n==="arcane"&&!t)o.pivot=0,o.lift=.163*l,o.bend=-.091+.267*c,o.turn=.47*c,o.step=.194,o.sink=.121-.08*l,o.left=[-.438,1.65-.336*a,.412+.237*a,1.56-.782*a,-.614+.485*a,.18],o.right=[.389-.315*c,1.34+.222*c,.871*c,.12,-.37,.78];else if(n==="arcane")o.lift=0,o.turn=-.461*c,o.step=.249,o.left=[-.42,1.113+.184*l,.462,1.43,.123,.27],o.right=[.261,1.022+.468*l,.806-.57*a,.78*a,-.23,-.241],o.bank=.066*l,o.bend=.308-.451*a,o.sink=.188-.14*a;else if(n==="shade"&&!t){let[h,f]=i.repeat,d=m=>wt(_e*zt((e-m+.142)/.284))**2,p=d(s),g=d(h),b=d(f),v=p-g;o.lead=1,o.step=.27,o.sink=.173+.096*b,o.bank=-.18*v,o.turn=.72*v,o.bend=.268+.23*b,o.left=[-.48+.387*p+.349*b,1.18+.235*p,.144+.813*(p+b),-.121,-1.47+1.53*(p+b),.29],o.right=[.48-.387*g-.349*b,1.18+.235*g,.144+.813*(g+b),-.121,1.47-1.53*(g+b),-.29],o.weight=zt(e/.151)*zt((1-e)/.149)}else o.turn=.671*a,o.step=.36,o.lift=.209*wt(_e*zt((e-.063)/.44)),o.shift=-.179+.404*a,o.bank=.24-.386*a,o.left=[-.58+.45*c,1.037+.221*c,.122+.855*c,.158,-1.821+1.984*c,1.15],o.right=[.533-.401*c,1.263+.095*c,.157+.811*c,-.11,1.816-1.981*c,-.66];return o}var ui=be(),rs=be(),Pc=be(),kh=be(),C_=be(),R_=be();function Z4(n,t,e,i,s){Pc.subVectors(ui,e);let r=me(1e-5,Pc.length());Pc.multiplyScalar(1/r);let o=qe(i+s-1e-5,me(mn(i-s)+1e-4,r));rs.addScaledVector(Pc,-rs.dot(Pc)).normalize();let a=.5*(o+(i*i-s*s)/o);kh.copy(e).addScaledVector(Pc,a).addScaledVector(rs,tp(me(0,i*i-a*a))),r!==o&&ui.copy(e).addScaledVector(Pc,o),n.position.copy(e),n.quaternion.setFromUnitVectors(Ih,C_.subVectors(kh,e).normalize()),t.position.copy(kh),t.quaternion.setFromUnitVectors(Ih,R_.subVectors(ui,kh).normalize())}var k_=0;function j4(n="hero",t="knight",e=!1,i=null){n==="hero"&&["ranger","arcane","shade"].includes(t)||n==="lord"&&["ice","dune","ember"].includes(t)||(t="knight");let s=t==="shade",r=t==="ranger",o=t==="arcane",a=t==="knight"&&n==="hero",c=n==="mage",l=n==="hero",h=n==="guide",f=n==="lord",d=n==="raider",p=f?1.38:h?.933:d?.962:1,g=l?W4[t]:h?16768152:c?15048447:f&&t!=="knight"?W4[t]:16749414,{parts:b,reach:v,outfit:m}=X4(n,t),x=new ms,w=new ms,_=$d(g,l?t:null),A=null,E,M,L=-1,F=0,u=0,y=l?p3(t):null,C=l?u3(t):null,S=sm(l?t:n),P=nm(l?t:n),N=zm(l?t:n),k=l&&Fm(t),I=a3(l?t:n),T=K2(),G=0;function B($){if($){M||(M=new Cn(bt.geometry,bt.material),M.castShadow=M.receiveShadow=!0,M.name="paired34",w.add(M));let Ae=Jt[1].hand;M.geometry=bt.geometry,M.material=bt.material,M.position.copy(Ae.position),M.quaternion.copy(Ae.quaternion),M.scale.set(.73,.73,.96),z.visible=!1}M&&(M.visible=!!$)}let W=l&&i?{champion:ch(i.id,t)}:null;W&&(W.face={...W.champion?.face||V0(t),helmet:i.helmet?1:0});let X=()=>W?W.champion:Ca(t),q=(W?(i.index||0)+1:++k_)*2.345;x.add(w),w.scale.setScalar(p),x.name="valley-"+n;function O($,Ae=w){let Le=new Cn(b[$],_);return Le.name=$,Le.castShadow=!0,Le.receiveShadow=!0,Ae.add(Le),Le}let J=O("hip"),nt=O("torso"),ot=O("head",nt),vt=a&&O("plume",ot),gt=A_(n,_,t);nt.add(gt.mesh),ot.position.set(0,.725,.018);let Mt=(f||c||d)&&O("skull26",nt),Zt=l&&O("seal26",J);Zt&&Zt.position.set(s?.133:-.126,-.019,.175),Mt&&(Mt.visible=!1);let ee=(d||c)&&O("shield38"),rt=(d||c)&&O("spear38"),ke=r&&O("quiver38",nt),Ht=r&&be();ke&&ke.position.set(-.153,.117,-.193),ee&&(ee.visible=rt.visible=!1);let ne=new Hs,bt=O("weapon"),z=(a||f)&&O("shield"),Z=l?[bt,z||nt,ot].map(($,Ae)=>O("tier"+Ae,$)):[];ne.position.set(0,0,v),bt.add(ne);let D=s&&O("weapon"),U=r&&[O("string"),O("string")],st=r&&O("arrow"),ct=bt,pt=D||null,_t=D?new Hs:null;D&&(D.name="twin",Z.push(O("tier0",D)),_t.position.copy(ne.position),D.add(_t));let Bt=null;if(l||f||d||c){let $=$d(g,l?t:null);$.userData.wet=_.userData.wet,$.userData.frost=_.userData.frost,$.userData.pulse=_.userData.pulse,$.color=_.color,$.emissive=_.emissive,bt.material=$,D&&(D.material=$),Bt=$.userData.stain26}let Nt=null,Xt=0,Yt=0;if(r){let $=bt.material,Ae=$.onBeforeCompile,Le=$.customProgramCacheKey();Nt=$.userData.curve38={value:0},$.onBeforeCompile=function(Xn,pi){Ae.call(this,Xn,pi),Xn.uniforms.curve38=Nt,Xn.vertexShader=`uniform float curve38;
`+Xn.vertexShader.replace("#include <project_vertex>",`
    float arm38=clamp((abs(position.y)-.154)/.605,0.,1.);
    float bend38=curve38*arm38*arm38;
    transformed.z-=bend38*.127;
    transformed.y-=sign(position.y)*bend38*.037;
    #include <project_vertex>
   `)},$.customProgramCacheKey=()=>Le+"-draw38"}let It=!h&&O("satchel",J),Vt=b.scabbard&&O("scabbard",J),Qt=b.tress?[O("tress",ot),...r?[O("tress",ot)]:[]]:[],ce=l&&K3(t,w,_),jt=l&&s4(nt,_),we=!e&&(l||h)&&x4(h?"guide":t,ot,_,[vt,...Qt],q,W),at=r&&O("knife");at&&(at.visible=!1);let He=l?D?[O("aura",bt),O("aura",D)]:[O("aura",bt)]:[];for(let $ of He)$.visible=$.castShadow=$.receiveShadow=!1;It&&It.position.set((o||s?-1:1)*.223,.049,.044),Vt&&Vt.position.set((s?1:-1)*.242,.043,-.055);for(let[$,Ae]of Qt.entries())Ae.position.set(r?$?.112:-.112:0,r?-.102:o?-.145:.045,r?.077:o?.204:-.168);let ut=[],re=f?new WeakSet:null,Et=be(),At=be(),oe=be(),ie=be(),le=[],Ne=-1;function $e($){if(Ne===$)return;if(Ne=$,$<0){for(let Le of le)Le.visible=!1;return}let Ae=E_(t,$);if(!le.length)for(let Le of D?[bt,D]:[bt]){let Xn=new Cn(Ae,_);Xn.name="relic",Le.add(Xn),le.push(Xn)}for(let Le of le)Le.visible=!0,Le.geometry=Ae,Le.rotation.z=0}let Jt=[-1,1].map($=>({side:$,lastWrist:be(),lastRotation:new Li,shoulder:O("shoulder"+$),upper:O("upper"),fore:O("fore"),hand:O("hand"),thigh:O("thigh"),shin:O("shin"),foot:O("foot")}));if(b.shards)for(let $ of Jt)$.stones=O("shards",$.shoulder),$.stones.scale.x=$.side;let fn=f?[z,Jt[0].shoulder,bt]:null,Ui=f&&O("shieldInner",z),ir=f&&[O("shieldCrack",z),O("shoulderCrack",Jt[0].shoulder),O("bladeCrack",bt)],Ys=0,Jn=0,os=l?{weapon:[bt,D,st,...U||[],Z[0],Z[3],at,...He],helm:[ot,vt,Z[2]],chest:[J,nt,z,Z[1],It,Vt,...Jt.flatMap($=>[$.upper,$.shoulder,$.thigh])],gloves:Jt.flatMap($=>[$.fore,$.hand]),boots:Jt.flatMap($=>[$.shin,$.foot]),cape:[]}:null,sr=new Map,Eo=-1,gr=0;function Co($){if($===gr)return;gr=$;let Ae=X4(n,["knight","ice","dune","ember"][$]).parts;w.traverse(Le=>{Le.isMesh&&Ae[Le.name]&&(Le.geometry=Ae[Le.name])})}let Pn=null,Or={};function oa($={}){if(!l)return;Or=$,Pn=X();let Ae=Pn?.gem??g;_.userData.glint39.value.setHex(Ae),bt.material.userData.glint39.value.setHex(Ae),G=0;for(let Le of["chest","helm","gloves","weapon","boots","cape"]){let Xn=$?.[Le];Xn&&(!Xn.role||Xn.role===t)&&(G+={weapon:.041,helm:.022,gloves:.016,chest:.056,boots:.019,cape:.014}[Le]+.013*je((Xn.rarity||0)/5))}for(let[Le,Xn]of Object.entries(os)){let pi=$?.[Le],In=pi&&(!pi.role||t===pi.role)&&(!pi.slot||Le===pi.slot)&&Number.isInteger(pi.region)&&pi.region>=0&&pi.region<=3?{region:pi.region,rarity:qe(3,me(0,pi.rarity|0)),variant:qe(2,me(0,pi.variant|0)),rank:qe(5,me(0,pi.rarity|0)),plus:qe(20,me(0,pi.plus|0)),rune:qe(5,me(0,pi.rune|0)),gem:qe(2,me(0,pi.gem|0))}:null;Pn&&(In??(In={region:Pn.region,variant:Pn.variant,rank:1,rarity:1,plus:0,rune:0,gem:0,house71:!0}),In.recruit71=Pn);let ko=In?[In.region,In.rank,In.variant,In.plus,In.rune,In.gem,In.recruit71?.id,In.house71].join("-"):null,Ni=sr.get(Le);if((Ni?.signature??null)===ko)continue;let zi=new Map;if(Le==="weapon"&&(Eo=-1),Le==="weapon")for(let Ci of He)Ci.visible=Pn?Pn.id==="mirra":!!(In&&In.plus>=10);if(Le==="cape")gt.equip(In);else for(let Ci of Xn){if(!Ci)continue;let Yi=Ci===D?"weapon":Ci.name;if(Pn&&(Yi==="tier0"||Yi==="aura"&&Pn.id!=="mirra")){Ci.geometry=b[Yi];continue}In&&!zi.has(Yi)&&zi.set(Yi,m(Yi,In)),Ci.geometry=In?zi.get(Yi):b[Yi]}if(Le==="weapon"&&a&&In&&!Pn)for(let Ci of["axe18","hammer18"])zi.set(Ci,m(Ci,In));if(Ni)for(let Ci of Ni.changed.values())Ci.dispose();In?sr.set(Le,{signature:ko,changed:zi}):sr.delete(Le)}}let Ei=be(),Zs=be(),Ic=new Vs,R=l&&E3(),H=l&&M3();for(let $ of Jt)$.goal36=be(),$.pivot36=be(),$.angle36=$.twist36=0,$.fixed36=!1,$.rock42=0;let j=a?.97:s?.946:r?1.028:1.04,Y=0,V=0,Q=0,et=0,ht=0,mt=0,Ct=0,ft=0,Rt=0,Lt=0,Ft=1,ge=0,$t,Ot,kt,se=0,Kt="",We=0,on=!1,Xe=0,di=0,Ge=0,En=0,oi=0;function Hn($,Ae,Le,Xn,pi,In,ko,Ni,zi,Ci,Yi,vr,Be,wi){let an=$.time||0;if(Le&&(Xe=di=Ge=En=0),!It)return;let Kn=Math.ceil(Ae*120),xe=Ae/me(1,Kn),gn=ko*.33+Xn*In*.083;for(let Ue=0;Ue<Kn;Ue++)di+=xe*(158*(gn-Xe)-14*di),Xe+=di*xe,En+=xe*(97*(Xe-.072*Xn-Ge)-10*En),Ge+=xe*En;let ro=Xn*(.17+.112*pi)+Ni*.34+vr*.12+.047*wt(an*2.6+q)+(y?.carry||0)*.405+(y?.saddle||0)*.117,ye=qe(1,(Yi?.87:0)+Ci+.29*zi);if(It.rotation.set(.11+ro+.29*Xe,o||s?-1.03:.96,(o||s?-1:1)*(.28+.7*ye)+.38*Xe),Zt){let Ue=Ge*.85+Xe*.63;Zt.rotation.set(-.23-.43*ro-.072*wt(an*3.1+q)-.33*ye,.087+qe(.3,me(-.3,Ue)),qe(.78,me(-.78,Ue+.222*Xn*In+.11*wt(2*an+q))),"ZXY"),Zt.visible=!Yi&&Qe<3}if(Vt){let Ue=s?1:-1;Vt.rotation.set(.55+.35*ro+ye*.61+Ge*.24,Ue*.15,Ue*(.181+.28*ye)+Xe*.35,"YXZ"),Vt.visible=!Yi&&Qe<3}for(let Ue=0;Ue<Qt.length;Ue++){let Un=Ue?1:-1;Qt[Ue].rotation.set((r||o?-.16:.01)+ro*(o?-.38:.6)+Ge*.29+ye*.45+(1+.14*Un)*Be.trail,.129*(1-.63*wi)*wt(an*2.5+q+Ue)+Ge+Be.sway*.57,(r?.33*Un:0)+Ge*.71+Xe*.24+Be.sway*(.64+.16*Un))}for(let Ue of He)Ue.visible&&(r?Ue.position.x=.029*wt(an*6):Ue.rotation.z=an*(o?1.13:2.17),Ue.scale.setScalar(1+.035*wt(4*an)));let Je=$.embedded||[];for(let Ue=0;Ue<Math.max(ut.length,Math.min(3,Je.length));Ue++){let Un=Je[Ue],Ri=ut[Ue]??(ut[Ue]=O("lodged",nt));if(Ri.visible=!!Un,!Un)continue;f&&($.plates?.length===4?$.plates[0]>0:!$.shattered)&&ae(Un.dir+_e)>.15&&re.add(Un);let cn=(Un.slot??Ue)-1,or=z&&(Un.shield||re?.has(Un)),as=Un.shield?"torso":Un.zone,qn=Jt[wt(Un.dir+_e)>0?1:0],Dc=or?z:as==="head"?ot:as==="leg"?qn.shin:as==="arm"?qn.upper:nt;if(Ri.userData.receipt=Ue,Ri.parent!==Dc&&Dc.add(Ri),or)Ri.position.set(.103*cn,.037-.134*cn,f?.196:.109),Ri.rotation.set(-.087+.107*cn,.123*cn,-.571*cn,"YXZ");else if(Dc!==nt){let ai=Un.dir+_e,ar=as==="head"?.139:.084,oo=(as==="head"?.045:as==="leg"?-.063:-.167)+cn*.04;Ri.position.set(ar*wt(ai),oo,ar*ae(ai)),Ri.rotation.set(Un.rise32??-.101,ai-.094*cn,.27*cn,"YXZ")}else{let ai=Un.dir+_e;Ri.position.set(.221*wt(ai)+.069*cn,me(.099,qe(.502,(Un.height||1.23)/p-.849+.078*cn)),.217*ae(ai)),Ri.rotation.set(Un.rise32??-.108+.048*cn,ai-.167*cn,.327*cn,"YXZ")}}}let Gn=null,yn=!h&&!W&&j3(w,t,_,n),$n=J3(w,Jt),Xi=l&&U3(t),Ps=bt.material.userData.element28,xr=La(gt.mesh.geometry,"cape"),io=l&&La(w.getObjectByName("coat18").geometry,"coat"),Qe=-1,so=Zm(l?t:n),Ro=Vm(l?t:n),za=be(),X0=new Li,$l=new Li;for(let $ of Jt)$.lastFoot=be(),$.lastAnkle=new Li,$.planted=!1;function Lc($={},Ae=1/60){if(Ae=me(0,qe(.08,Ae)),Number.isFinite(x.rotation.y)||(x.rotation.y=$t??0),Ae===0&&!$.resetMotion)return;let{time:Le=0,tier:Xn=0,phase:pi=1,flash:In=0}=$,ko=Wl($,$.resetMotion?-1:Qe);ko!==Qe&&(x.userData.detail28=Qe=ko,xr(Qe),io&&io(Qe),It&&(It.visible=Qe<3),Vt&&(Vt.visible=Qe<3)),l&&($.watchGift24&&!Gn&&(Gn=H3(),x.add(Gn.gem)),Gn&&(Gn.gem.visible=!!($.watchGift24&&$.act!=="die"&&!$.hidden&&!$.veil),Gn.gem.visible&&Gn.animate(Le,$.mounted)));let Ni=a?Math.max(0,Math.min(2,($.weapon18||$.stroke?.weapon18||0)|0)):0;if(l){Pn!==X()&&oa(Or);let it=W?0:Wd(t);if(L!==it){L=it;let tt=W?.face||Pn?.face||Xd(t);(!A||A.sex!==tt.sex||A.height!==tt.height||A.build!==tt.build||A.muscle!==tt.muscle||A.shoulder!==tt.shoulder||A.helmet!==tt.helmet||A.skin!==tt.skin)&&(A=Q3(t,tt),jt(A),t4(A,t,w,J,nt,ot,Jt,z,bt,D))}if(a&&Ni!==Eo){Eo=Ni;let tt=Pn?"weapon":["weapon","axe18","hammer18"][Ni];bt.geometry=sr.get("weapon")?.changed.get(tt)||b[tt]}}else h||(ot.scale.setScalar(c?.92:f?1.03:.904),d&&(nt.scale.x=$.huntRole==="shield"?1.1:$.huntRole==="rogue"?.814:.932),c&&(nt.scale.x=.824));let zi=me(je($.rain||0),je($.wet18||0)),Ci=me(je($.snow||0),$.frozen>0?.89:0);_.userData.wet.value=zi,_.userData.frost.value=Ci;let Yi=gt.mesh.material;Yi!==_&&(Yi.color.setRGB(1-.38*zi,1-.346*zi,1-.284*zi),Yi.roughness=.79-.438*zi),(d||c)&&Co(me(0,qe(3,$.region|0)));let vr=f&&$.shattered||0,Be=f&&$.plates?.length===4?$.plates:null,wi=Be?Be[0]===0:vr>0,an=f&&$.special&&$.zones?.[0]?.motion,Kn=d&&$.rider34&&$.hp!==0&&$.act!=="die",xe=l&&!!$.mounted||!!Kn,gn=l&&xe&&!$.cavalry20;Kn&&!E&&(E=k3(1),x.add(E.root),E.root.scale.setScalar(.966)),E&&(E.root.visible=!!Kn);let ro=!l&&$.act==="idle"&&$.legionU32,ye=gn?"idle":$.act==="order75"?c||$.huntRole==="bow"?"cast":"heavy":$.act==="order73"?f?"heavy":c||$.huntRole==="bow"?"cast":"thrust":ro?c||$.huntRole==="bow"?"cast":"slash":$.act??"idle",Je=gn?0:ro||$.u||0,Ue=Number.isFinite($.x)&&Number.isFinite($.z),Un=$.x,Ri=$.z,cn=x.rotation.y,or=Ue&&Ot!==void 0?Un-Ot:0,as=Ue&&kt!==void 0?Ri-kt:0,qn=$.resetMotion||xe!==on||Ue&&(Ot===void 0||or*or+as*as>1.44);if(qn){or=as=mt=Ct=ft=Rt=Lt=ge=se=We=0,$t=cn,Ft=1,Kt="",Y=V=Q=et=0;for(let it of Jt)it.planted=it.fixed36=!1,it.twist36=it.rock42=0}Ot=Ue?Un:void 0,kt=Ue?Ri:void 0,on=xe;let Dc=cn-($t??cn),ai=Math.atan2(wt(Dc),ae(Dc));$t=cn;let ar=p*me(.001,x.scale.x),oo=tp(or*or+as*as),Kl=me(1e-4,Ae),Uh=$.speed??(Ue?8:ye==="run"?4.7:0),Nh=xe?0:Ue?qe(oo/Kl,Uh>0?Uh+.18:0,7.5):me(0,Uh),zh=l&&($.specIndex===0||$.specIndex===1)?$.specIndex:-1,j0=Pn?.id,yr=j0==="oryn";$e(Pn?-1:zh);let Fh=l&&ye==="ultimate73"&&$.ultimate73,Uc=!!Fh||ye==="master"&&zh>=0,Po=l&&!gn?$.art:null,Nc=Po==="knife",zc=Po==="throw",tg=$.charging||$.stroke?.mode==="charged",J0=a&&(tg||zc),Zi=l&&!gn&&$.tech26&&ye!=="die"&&ye!=="hit"&&ye!=="break"?$.tech26:null,cs=je(Zi?Zi.age/me(.01,Zi.duration):Je),he=Zi?F3(Zi):Fh?S4(t,Fh,cs,Y4):Uc?Y4(t,zh,cs):l&&!gn?M4(t,$,ye,cs):f&&$.special&&!an?w4(t,cs,$.contact,$.variant):null,ve=he?.weight||0;he&&$.finish26&&ye==="finish"&&O3(he,$.finish26,cs,t),he&&l&&$.stroke?.accent75&&!Zi&&!gn&&!xe&&!$.art&&$2(he,$.stroke.accent75,cs,ye);let aa=$.contact??.49,eg=Je<aa?Je*.49/aa:.49+(Je-aa)*.51/(1-aa),Qn=ye==="idle"||ye==="run",Te=je(!he&&["slash","backhand","heavy","cast","roar"].includes(ye)?eg:cs),gi=l&&Xi($,Ae,qn),ql=gi&&!xe&&!Uc&&ye!=="die"&&!$.grabbed&&($.strafe28||!Zi&&(ye==="cast"||ye==="slash"||ye==="backhand"||ye==="thrust")),ao=Qn||ye==="block"||ye==="guard"||ql,Oh=a&&Zi?.id===4,ls=Oh&&oo>1e-4?qe(6.7,oo/(Kl*ar)):ao&&Nh>.032?Nh/ar:0,Bh=(or*ae(cn)-as*wt(cn))/ar,Vh=(or*wt(cn)+as*ae(cn))/ar,ip=1-Math.exp(-Ae*21),$0=!l&&Qe<2&&!$.lean28&&(!$.touch28||$.distance28<4.8),K0=$.ground54==="mud"?1:$.ground54==="snow"?.65:0,Io=(l||$0)&&Ue&&!xe&&typeof $.ground28=="function"?$.ground28:null,q0=Io?Io(Un,Ri):0;if(l){H.tick(Ae,$.vy||0,qn,Ue&&!xe&&ye!=="die"&&!$.grabbed),R.tick(or,as,Ae,cn,Ue&&(ao||xe),qn,Io,Un,Ri,q0,xe);let it=Ue&&!xe&&ao&&ls<.28&&mn(ai)>.011;it&&(Y=(Y+mn(ai)/2.16)%1),V=K(V,it?je(mn(ai)/(Kl*4)):0,1-Math.exp(-Ae*(it?33:28))),V<.001&&(V=0),!ao||xe||ls>.32?Q=0:!Q&&Rt>.75&&ft>.52&&(Q=.154),Q=me(0,Q-Ae)}else if($0){let it=Ue&&!xe&&ao&&ls<.28&&mn(ai)>.011;it&&(Y=(Y+mn(ai)/2.16)%1),V=K(V,it?je(mn(ai)/(Kl*4)):0,1-Math.exp(-Ae*(it?33:28))),V<.001&&(V=0)}else V=0;if(f){let it=vr===0||qn?1:1-Math.exp(-Ae*13);Ys=K(Ys,Be?+(Be[1]===0):vr>=2?1:0,it),Jn=K(Jn,Be?+(Be[2]===0):vr>=3?1:0,it)}let ng=me(-1,qe(1,ai/(Kl*8)));if(Lt=K(Lt,ng,1-Math.exp(-Ae*13)),ls&&oo>1e-6){let it=ft<.03?1:1-Math.exp(-Ae*26);ge=K(ge,Bh*ar/oo,it),Ft=K(Ft,Vh*ar/oo,it)}if(Kt!==ye){if(!((Kt==="idle"||Kt==="run")&&Qn)){We=Kt?1:0,za.copy(J.position),$l.copy(J.quaternion),X0.copy(nt.quaternion);for(let tt of Jt)tt.lastWrist.copy(tt.hand.position),tt.lastRotation.copy(tt.hand.quaternion),tt.lastFoot.copy(tt.foot.position),tt.lastAnkle.copy(tt.foot.quaternion)}Kt=ye}let Ql=zt(We)*(Qn||ye==="block"?1:1-zt(Te/.225)),_r=Ue&&!xe?Ql:0;We=me(0,We-Ae/.099);let Hh=he&&$.beat>0&&$.beat<5?K(ve,1,.524*zt((Te-.582)/.143)):ve,sp=Rt,ig=ft,sg=je(ls/4.75),rp=ls?ip:1-Math.exp(-Ae*(ao?27:34));Ct=K(Ct,sg,rp),ft=K(ft,zt(ls/(l?.32:.68)),rp),!ls&&ft<.002&&(ft=Ct=0),Rt=K(Rt,ls,ip);let pe=Ct,Fa=$.wound26,js=Fa?.side===1?1:-1,op=!!$.surrender30&&ye==="die",co=ye==="guard"&&$.tactic30?.order,hs=co?zt(Te/.31)*zt((1-Te)/.24):0,Fi=s&&ye==="dash"&&$.vault30?wt(_e*zt((Te-.03)/.91)):0,ca=l&&!gn&&$.combat34,Is=ca?.i,Oa=l&&!gn&&($.raid32||ca),Ye=ca?zt(Je/.15)*zt((1-Je)/.159):0,Ba=wt(Is===1&&s?(Je-.053)*_e*5.31:(Je-.12)*_e*3.92),br=zt(Is===1&&s?(Je-.63)/.16:(Je-.56)/.21),Va=zt((Je-.343)/.236)-zt((Je-.765)/.213),Lo=r&&ca&&!Is&&!xe?wt(Je*_e):0,Br=ca?wt(_e*zt((Je-.09)/.792)):0,ci=Oa?zt(Je/.195)*zt((1-Je)/.264):0,Ha=$.contact??.49,wr=Oa?zt((Je-.053)/me(.08,Ha-.15)):0,li=Oa?zt((Je-Ha+.147)/.185):0,Do=Oa?wt(_e*zt((Je-Ha+.028)/.224)):0,Q0=xe&&!gn?zt(($.gallop32||0)/1.44):0,t0=$.contact32,Ga=t0?wt(_e*je(t0.age/.317))*t0.depth:0,la=$.max>0&&$.hp>0?zt((.43-$.hp/$.max)/.4):0,rg=$.reaction21?.braced?je(($.reaction21.life-$.reaction21.age)*2):0,ap=ye==="die"?0:me(.8*pe,ye==="dash"?1:0,ve*.7,rg);oi=qn?0:K(oi,ap,1-Math.exp(-Ae*(ap>oi?3.6:.62)));let Vr=(xe||ye==="die"?0:1)*zt((Fa?.t||0)/.34),Hr=xe||ye==="die"?0:me(zt(($.limp||0)/.39),Fa?.zone===4?Vr:0),og=wt(Le*4.74+q),On=ye==="die"?0:((.82*wt(Le*2.68+q)+.18*wt(Le*1.93+q))*(1-.64*la)+(1.55*la+.76*oi)*og)*(1-ve);if(l){let it=(.009+.01*oi+.009*la)*On;nt.scale.x=A.chest*(1+.43*it),nt.scale.z=A.depth*(1+it);let tt=ot.scale.y*w.scale.y;ot.scale.x=tt/nt.scale.x,ot.scale.z=tt/nt.scale.z}let ki=wt(Le*1.35+q)*(1-ve),Gr=(wt(Le*.99+q*.8)*.72+.28*wt(Le*.71+q))*(1-ve),Fc=je((Rt*.68+ls*.32)/4.75),Oc=mn(ge),Gh=.583-.224*Fc,Wh=me(ls*.708,Rt),ag=l?(.36+.77*zt(Wh/2.08)+1.085*zt((Wh-1.42)/3.52)+qe(.34,me(0,Wh-5)*.136))*j:.674+1.452*Fc,Bc=zt((Fc-.48)/.43),Xh=ag*(A?.stride||1),cg=l?K(Xh,qe(Xh,1.952+.068*Fc),Bc):Xh,cp=l&&Ue&&!xe&&Qn?qe(1,mn(R.slope)*9.4):0,lp=cg*(1-.38*Oc)*(1-(.137+.031*Bc)*cp);mt=(mt+ls*Ae/lp)%1;let ti=mt*Vn,vs=wt(ti),e0=-ae(ti*2),Uo=T(Ae,qn,Le,Rt,Lt,zi,G,e0,je(In)),hp=pe*Ft,Re=ye==="dash"?wt(_e*Te):0,ji=X3($,cn),Ls=ye==="hit"?wt(_e*T_(Te,.68))*(1-.76*(ji?.fade||0)):0,Yh=je(me($.down||0,($.fall28||0)/.95)),lg=zt((1-Yh)/.289)*zt(Yh/.387),Oi=ye==="break"&&!Yh?zt(Te*5.7)*zt((1-Te)*3.25):0,fp=Po==="rollshot",Ds=fp?zt(Te/.161)*zt((.579-Te)/.184):0,Wa=$.veil>0&&Qn?1:0,up=je($.bounce||0),Xa=4*up*(1-up),Bi=je(($.grabbed||0)*6),Vc=$.frozen>0,hg=$.mirror>0&&a&&Qn,dp=je($.recoil||0),Ya=me(-1,qe(1,$.side??0)),Za=ye==="guard"?zt(Te*5.3)*zt((1-Te)*6.13):0,lo=f?me(0,qe(2,pi-1)):0;se=ye==="block"?zt(Te*2.35):Qn?se*Math.exp(-Ae*22):0;let Me=me(se,Za,hg?.968:0),te=op?0:ye==="die"?K(je($.dieStart||0),1,zt(Te*1.46)):lg,pn=$.hit42,ha=sa(pn)*(1-.69*ve)*(1-.73*te),fa=sa(pn,.157)*(1-.72*ve)*(1-.74*te),ua=a&&ye==="block"?Xa*(1-te):0,ja=$.kick38,ys=Ed(ja)*(1-te),n0=ja?.side===-1?-1:1,Ja=te?"":$.intent38,$a=je($.combo38||0),cr=Ja==="feint"?zt($a/.45)-zt(($a-.48)/.39):0,No=Ja==="cover"?zt($a/.28):0,zo=Ja==="spear"?zt(($a-.76)/.19):0,Mr=Ja==="spear"?zt($a/.31):0,Hc=Ja==="rally"||Ja==="rescue"?wt(_e*$a):0,fg=je(($.tilt28||0)/.95)*(1-te)*(1-Me),Ji=wt(_e*fg),ho=ye==="guard"&&$.reach28!=null?zt($.reach28/.692)*zt((1-$.reach28)/.26):0,Wr=an==="grab28"?zt(Te/.371)*zt((1-Te)/.168):0,i0=Wr*zt((Te-.44)/.28),Fo=an==="flank"||an==="hook",fo=an==="fist"||an==="rush"||Fo,_n=!he&&!Fo&&ye==="roar"?wt(_e*Te):0,xi=!he&&ye==="cast"?zt(Te*4)*zt((1-Te)*3.3):0,Yn=ye==="backhand"?-1:1,s0=!he&&(ye==="slash"||ye==="backhand"),_s=!he&&!fo&&ye==="heavy",ln=s0||_s?zt(Te/.255)*zt((1-Te)/.324):0,da=zt((Te-.334)/.312),Us=zt((Te-.344)/.29),Sr=wt(da*_e),uo=(da*2-1)*Yn,ug=(_s?.34*wt(_e*da):uo*.815)*ln,Zh=r&&ye==="roar",r0=Zh&&Te>.59?.49+(Te-.81)*2.22:Te,Mi=Zh?zt(Te*3.8)*zt((1-Te)*6.5):ln||xi||_n,jh=zt((r0-.487)*9),Ka=Mi*zt(r0*2.7)*(1-jh),dg=a&&ye==="roar"?zt((Te-.076)/.447):0,Ns=fo?zt((Te-.266)/.22)*zt((.755-Te)/.23):0,lr=fo?zt(Te/.225)*zt((.461-Te)/.18):0,t1=$.cycle%2===0?-1:1,qa=Fo?Vn*zt((Te-.39)/.534)-.93*lr+.11*Ns:he?he.pivot:s&&ye==="roar"?Vn*zt((Te-.083)/.818):dg*Vn,bn=ln*(-.08+.235*Us),Fe=.085*pe+.074*Re+.048*Me+.105*Ls+ln*(.051+.143*(_s?Us:Sr*.38)),Pe=-.16+.048*ki+.162*pe*vs+ug+.32*Me-.46*xi-.25*Ls,Ee=.031+.19*pe+.59*Re+.12*Me-.43*Ls-.24*_n+ln*(_s?-.25+.692*Us:-.093+.29*Us),Ze=-.05*pe*vs+ln*(_s?-.15*Sr:-.27*uo)+.156*Ls+.07*Re;if(r||o){let it=Mi*wt(_e*jh);Pe=r?.15+.112*vs*pe+.61*Mi+.16*Ka-.19*it+.31*Me:-.17+.116*vs*pe+Yn*Mi*(.49*Us-.34)+.41*Me,Ee=.055+.21*pe+.56*Re+.13*Me-.35*Ls+Mi*(o?.23*Sr-.16:.05-.105*it)-_n*.15,Ze=.031*vs*pe+.12*Ls+(o?.155*Yn*Mi:.089*Ka*Yn),bn=o?Sr*Mi*.1:-it*.031,Fe=.081*pe+.115*Re+.12*Me+.086*Ls+.081*Mi*(_s?1:.4)}else s&&(Pe=.13+.255*pe*vs+.815*uo*ln+.144*Me+.72*xi*(2*Us-1),Ee+=.173+.3*Re-.19*Me-.063*_s*Us,Fe+=.084+.044*ln+.073*Me,bn+=.102*ln*Sr);let Si=.032*pe*vs+.048*ln*uo,fs=0;he&&(Pe=K(Pe,he.turn,ve),Ee=K(Ee,he.bend,ve),Ze=K(Ze,he.bank,ve),Si=K(Si,he.x,ve),bn=K(bn,he.shift,ve),Fe=K(Fe,he.sink,ve),fs=he.lift);let po=he?.kneel26??(a&&ye==="finish"&&!$.variant&&!xe?zt((Te-.522)/.111)*(1-zt((Te-.768)/.203)):0);po&&(bn=K(bn,.11,po),Fe=K(Fe,.393,po),Ee=K(Ee,.474,po),fs*=1-po),f&&!te&&(Qn&&(Pe+=Ys*.224-Jn*.328,Ze+=Ys*.109,Fe+=Jn*.108,Ee+=Jn*.113,Si+=Jn*.052),fo&&(Pe=K(Pe,(an==="fist"?t1:-1)*(lr*.58-Ns*.78),me(lr,Ns)),Ee=K(Ee,.108-.224*lr+.342*Ns,me(lr,Ns)),Fe+=lr*.063,bn+=Ns*.164-lr*.038,Fo&&(Ee+=.26*Ns,Fe+=.127*Ns))),a&&_n&&(Ee+=_n*.38,Pe+=_n*.655,Fe+=_n*.074),Re&&(Pe+=Re*(a?-.684:r?1.147:o?.628:-.714),Ze+=Re*(a?-.114:r?.613:o?-.241:.274),Ee+=Re*(a?-.194:r?-.214:o?-.69:.16),Si+=Re*(r?.141:s?-.105:-.042),Fe+=Re*(s?.261:r?.029:a?.149:.043),fs+=Re*(o?.189:r?.134:0));let Tr=(1-te)*(xe?.58:1)*(1-.66*Re),us=(ji?dp*.112:dp)*(1-.83*te),pp=ji?me(us,ji.plant*Tr):us;if(ji){let{x:it,z:tt,bend:Ke,compression:Ve,pitch:Nn,roll:zn,yaw:Pi}=ji;Fe+=Tr*Ve*.112,bn+=Tr*tt*Ke*.128,Si+=Tr*it*Ke*.126,Ee+=Tr*Nn,Ze+=Tr*zn,Pe+=Tr*Pi}Fe+=.334*Oi+.071*us+.057*Me+.024*lo*(Qn?1:0),bn-=.171*us+.062*Oi,Si+=.109*us*Ya-.062*Oi,Ee+=Oi*(.778+.154*wt(Te*_e*2))-.264*us+.075*lo*(Qn?1:0),Pe+=us*Ya*.437-Oi*.412,Ze+=us*Ya*.314+Oi*.193;let e1=(1-ft)*(1-ve)*(1-te)*(1-Me)*(1-Re);if(Si+=.018*Gr*e1-.021*ae(ti)*ft+.034*Lt*pe,Ee+=.014*On*e1-.175*(pe-hp),Pe+=.044*Gr*e1+.076*Lt*ft,Ze-=.014*Gr*e1+.102*pe*ge,Hr||Vr||la){let it=(1-ve*.82)*(1-te)*(1-Me*.77),tt=Hr*it*(.34+.66*ft*(.5-.5*js*ae(ti)));Ee+=it*(.136*la+.073*la*On+(Fa?.zone===2?.231*Vr:0)),Fe+=it*(.054*la+.089*tt),Si-=js*tt*.088,Ze+=js*(.16*tt+.09*it*Vr),Fa?.zone===3&&(Pe-=js*Vr*it*.214)}if(gn&&(Pe=.044*ki,Ee=.11+.023*On,Ze=-.12*Lt,Si=.009*Gr,bn=0,Fe=.004),Wa&&(Fe+=.18,Ee+=.226,Pe+=.22),s&&Re&&!Fi&&(Fe+=.113*Re,Ee+=.517*Re,Pe-=.225*Re),Ds&&(Fe+=.196*Ds,Ee+=.664*Ds,Pe-=.38*Ds,bn-=Ds*.174),Bi&&(Ee-=.31*Bi,Ze-=.161*Bi,Fe-=.046*Bi),te){let it=wt(te*_e);Ee=K(Ee,.045,te),Pe=K(Pe,.039,te),Ze=K(Ze,0,te),Fe=K(Fe,.044,te)+.105*it,Si*=1-te,bn*=1-te}if(l&&!xe){let it=(1-ve)*(1-Me)*(1-Re)*(1-te)*(1-Ls);Pe+=it*A.torsion*(1-pe),Ee+=it*(A.lean+.024*On+A.leanRun*pe),Si+=it*(.008*Gr+A.hipSet)*(1-pe),Ze+=it*(-.022*Gr+A.bank)*(1-pe),s&&(Fe+=it*.036)}let Ti=gi&&Qn&&!xe?(1-ve)*(1-Me)*(1-te)*(1-Bi)*(1-Wa)*(1-.93*ft):0,ds=Ti&&!$.charging&&!$.gazeX&&Qe<3?wt(_e*je(((Le+q)%9.86-6.144)/1.467))**2*Ti:0;if(C){let it=!!($.charging||$.twoHand||$.strafe28||$.veil||$.reaction21?.life>0&&$.reaction21.age<.25||$.kick38?.left>0||$.raid32||$.combat34||!Qn||he||Me>.1);C.tick($,Ae,qn,Ue&&!xe,Qn,pe,ft,ti,Le,q,it)}let Ar=(C?.rest||0)*(1-te)*(1-Me)*(1-Bi)*(1-Vr)*(1-Wa);if(Ti&&(Pe=K(Pe,gi[0]+ki*.052,Ti),Ee=K(Ee,gi[1]+On*.039,Ti),Ze=K(Ze,gi[2]+Gr*.027,Ti),Fe+=gi[3]*Ti,Si+=Ti*(.026*wt(Le*(s?2.16:1.55)+q)-.038*gi.catch28),Pe+=ds*(a?.185:r?-.169:o?.216:-.214),Ee+=ds*(s?.133:.041)),Ar){let it=C.drift*(1-ft),tt=C.phase*Ft;Pe=K(Pe,(a?-.073:o?-.071:s?.081:.057)+.069*it+.032*On+(.083+.081*pe)*tt,Ar),Ee=K(Ee,.028+(s?.074:.007)+.013*On+pe*(s?.212:.149),Ar),Ze=K(Ze,.025*it+.018*On-.03*tt,Ar),Fe=K(Fe,.012+.061*pe+(s?.019:0),Ar),Si+=.013*it*Ar}if(l&&!xe){let it=ft*(1-te)*(1-Re)*(1-ve*.64),tt=it*(.5+.5*ae(ti*2-.38))**3;Fe+=(a?.028:s?.012:o?-.008:-.016)*tt,Ze+=it*vs*(a?.047:r?.033:s?.066:.018),ql&&(Pe+=ge*.156*ft*(1-ve))}let Xr=l&&ao&&!$.charging?(1-te)*(1-ve)*(1-Bi)*(1-.66*Me):0,Qa=Q?wt(_e*Q/.154)**2:0,pg=vs*ft*(1-.35*Oc);if(Xr){let it=Xr*(xe?.48:1),tt=R.pitch,Ke=R.brake,Ve=R.bank,Nn=Ve*.106+ge*.075*pe;Ee+=it*((s?.212:a?.156:o?.124:.177)*tt+R.slope*.58-.166*pe*(1-Ft)),Pe+=it*(.153*Lt+.078*pg*Ft),Ze-=it*Nn,bn+=it*(.054*tt-.033*Ke+.027*pe*Ft),Fe+=it*(.066*Ke+.037*mn(Ve)+.035*Qa+.017*V),Si+=it*(.034*Ve+.021*ge*ft-.021*ae(ti)*ft)}Ji&&(Fe+=.172*Ji,Ee+=.381*Ji,Si+=js*.126*Ji,Ze-=.237*js*Ji),ho&&(Fe+=.38*ho,Ee+=.81*ho,Pe+=.41*ho,bn+=.088*ho),Wr&&(Fe+=.226*(Wr-i0),Ee+=.428*Wr-.595*i0,Pe-=.511*Wr,bn+=.22*Wr-.216*i0);let $i=op?zt(Te/.524):0;if($i?(Fe=K(Fe,.416,$i),Ee=K(Ee,.174,$i),Ze=K(Ze,-.064,$i),Pe=K(Pe,.042,$i)):hs?(Pe+=hs*(co==="horn"?.422:co==="heal"?-.416:.357),Ee-=hs*(co==="horn"?.25:co==="heal"?.096:.168),Fe+=hs*(co==="heal"?.145:-.027)):Fi&&(Ee=K(Ee,.81,Fi),Ze-=.65*Fi,Pe-=.56*Fi,Fe+=.115*Fi),ci){let it=li-.4*Do;Ee=K(Ee,a?.23+.221*it:r?-.228+.089*Do:o?-.16+.35*it:.42-.31*li,ci),Pe=K(Pe,a?.217-.82*li:r?.82-.192*Do:o?-.83+1.25*li:-.79+1.416*li,ci),Ze=K(Ze,a?.132-.17*it:r?.161:o?.28*ae(Je*Vn):-.23+.454*li,ci),Fe=K(Fe,(xe?.26:1)*(a?.17-.076*it:r?.036:o?.121*li:.227-.141*it),ci),bn=K(bn,a?-.062+.221*it:s?.108-.23*li:-.062*wr,ci)}Ye&&(a?Is?Is===1?(Pe=K(Pe,-.87*Br+1.54*br,Ye),Fe+=.114*Br*Ye,bn+=.18*Ba*Ye):(Ee+=.144*Va*Ye,Pe-=.15*wr*Ye):(Pe=K(Pe,.73*Ba,Ye),Ee+=.171*br*Ye,Ze+=.13*Ba*Ye):r?(Ze+=Lo*.46-.27*Ye*br,Ee+=Lo*.44+(.16-.18*wr)*Ye,Pe+=Ye*(Is===2?-.83*br:.24*Va)):o?(Pe=K(Pe,Is===2?.52-.98*br:Is===1?.83*Ba:-.47+.93*br,Ye),Ee+=Ye*(Is===2?-.287*Br+.5*br:.18*Va)):(Pe=K(Pe,Is===1?.82*Ba:Is===2?-.12+.61*Va:.45-.9*br,Ye),Fe+=.192*Br*Ye,Ee+=.16*Va*Ye,Ze+=Ye*(Is===1?.176*Ba:.26*Va))),y&&(y.tick($,Ae,qn,xe,cn,pe,R.brake,R.bank,G),_.userData.frost.value=me($.resetMotion&&$.snow38==null?Ci:y.wave,Vc?.89:0));let un=y?.swim||0,Er=y?.stroke||0,Js=(y?.wall||0)*(1-te)*(1-ve)*(1-Re),n1=(y?.carry||0)*(1-ve)*(1-te);if(Js&&(bn+=.095*Js*y.wallBack,Ee+=.176*Js*y.wallBack,Ze-=.257*Js*y.wallSide,Pe+=.304*Js*(y.wallSide||.48),Fe+=.08*Js),l&&!xe&&(Ee+=.133*n1,bn+=.046*n1,Fe+=.046*n1,Ze-=.041*y.bank*(1-te)*(1-ve),$.strafe28&&ft>.18&&!te)){let it=zt((ft-.18)/.57)*ge;Ze+=.036*it*ae(ti),Pe-=.101*it*(1-.76*ve)}if(xe&&l){let it=y.move*(1-ve)*(1-te);Fe+=.044*(1-ae(($.stride||0)*5.08+.3))*it,Ee+=.084*y.saddle*(1-ve),Ze+=.127*Lt*it,bn+=.036*y.saddle,Pe-=.069*y.saddle*(1-ve)}if(ys){let it=ja.zone==="arm",tt=ja.zone==="leg",Ke=ja.zone==="body";Ee+=(Ke?.197:tt?.104:-.063)*ys,Pe-=n0*ys*(it?.291:.114),Ze+=n0*ys*(tt?.129:.076),Fe+=ys*(tt?.127:.041),bn-=ys*.043}if((cr||No||Mr||Hc)&&(Pe+=.51*cr+.411*No+.19*Mr-.54*zo,Ee+=.178*cr+.129*No+.22*zo-.116*Mr,bn+=.129*cr+.191*zo-.079*Mr,Fe+=.086*cr+.184*No+.097*Mr+.057*zo-.023*Hc,Ze-=.084*cr+.11*zo),Kn&&(Ee+=$.lance34?.271:.14),Q0){let it=($.stride||0)*2.54;Ee+=Q0*(.195+.067*wt(it)),Fe+=Q0*.034*ae(it+.28),Ze+=Q0*Lt*.104}if(Ga&&!te){let it=t0.dir-cn;Si+=.064*Ga*wt(it),Ze-=.118*Ga*wt(it),Ee+=.192*Ga*ae(it),Fe+=.059*Ga}let mo=l&&!un&&Ue&&!xe&&Qn&&!fs&&!te&&!Bi&&!_r&&!he,o0=mo?H.landing:0,Gc=Ue&&!xe&&!un&&Qn&&!fs&&!te&&!Bi&&!he,mg=l?1-(C?.rest||0):$.aggro?.72:0,Yr=Gc?(1-_r)*(1-Me)*(1-Wa)*(1-Vr)*(1-Hr)*(1-Ji)*(1-Js)*(1-je(mn(ys)))*(1-(.52-.26*ft)*mg)*(1-Mr)*(1-No)*(1-cr)*(1-Hc):0;if(l){if(!mo||V||$.charging||ls>Rt+.04||Hr||$.strafe28||et&&ls>.45&&et<.172)et=0;else if(!et&&sp>1.2&&ls<qe(2.55,.72*sp)&&ig>.65){et=.237,ht=Jt[0].clearance36>Jt[1].clearance36?-1:1;for(let it of Jt){let tt=it.foot.position;it.brakeX=tt.x,it.brakeZ=tt.z,it.brakeY=it.clearance36||0,it.brakeYaw=it.angle36,it.brakePitch=it.walk36||0}}et=me(0,et-Ae)}if(mo){let it=(1-ve)*ft,tt=ae(ti-.18)*it,Ke=.5+.5*ae(ti*2-.31),Ve=1-.7*pe;Si-=.029*tt*Ve,Ze+=.043*tt*Ve,Pe+=.069*wt(ti-.36)*it*Ft,Fe+=o0+.019*it*Ke*Ke,Ee+=o0*1.14,bn-=.24*o0}un&&(Ee=K(Ee,.741+.233*y.move+.047*ae(2*Er),un),Ze=K(Ze,.231*wt(Er),un),Pe=K(Pe,.116*ae(Er),un),bn=K(bn,.224,un),Si=K(Si,.058*wt(Er),un));let Oo=Ue&&!xe&&!te&&!Bi&&!un&&!fs&&!Js&&!Vc&&Qe<3,go=Oo&&Qn&&!he?1-Me:0,i1=Oo&&!Ls&&!Zi&&!Po&&!Uc&&!ci&&!Ye&&ye!=="spin"&&($.stroke||s0||_s||xi||fo)&&!J0&&!zc,s1=go&&oo>1e-6?qe(Nh,5.9)/oo:0,Ln=so(Ae,qn||!Oo,or*s1,as*s1,cn,go,i1?ye==="heavy"||f?1.23:1:0,Yn,cs,aa,Oo?pn:null),Jh=go*ft*(1-.79*pe)*(1-Hr)*(1-Ji)*(1-Wa),a0=Jh*ae(ti-.28),r1=Jh*wt(ti-.44)*Ft,vi=Ro($,Ae,qn||!Oo,or*s1,as*s1,cn,go&&!et?go:0,i1,Yn,cs,aa,Oo?pn:null),Ki=N($,ti,go*ft*(1-Hr)*(1-Ji)*(1-Wa),pe,Ft,ge,i1,Yn,cs,aa,Oo?pn:null),mp=go&&!et&&!$.charging&&!$.twoHand&&!$.showcase52?go*ft*(1-Hr)*(1-Ji)*(1-Wa):0,Bo=S(Ae,qn,ti,mp,pe,Ft,ge,Lt);bn+=Ln.shift+vi.shift,Si+=Ln.sway-.009*a0+vi.bank,Fe+=vi.seat;let gp=.94+On*(1-te)*(xe?.003:.008)-Fe+(.037*pe-.008*ft)*e0-.067*_n;if(w.position.set(0,fs*p+(l?.101*(1-A.stature):0),0),w.rotation.set(0,qa,0),un){let it=Number.isFinite($.waterLevel38)?$.waterLevel38-($.y||0):1.18,tt=.725*nt.scale.y*ae(Ee)*ae(Ze)-.018*wt(Ee);w.position.y=K(w.position.y,it+.206+.041*wt(2*Er)-(gp+tt)*w.scale.y,un)}if(Kn&&(w.position.y+=.31+(E.update(Le,Ae,$.speed||0)||0)),te){let it=($.fallDir??cn+_e)-cn,tt=ae(it)>=0?1:-1,Ke=Math.atan2(wt(it)*tt,ae(it)*tt),Ve=me(-.54,qe(.54,$.fallSlope||0)),Nn=(_e*.5-Ve)*te,zn=zt(te/.892),Pi=.034*Math.sin(_e*zt((te-.885)/.115)),yi=(tt>0?.307:.223)+(f?.041:0);w.rotation.set(tt*Nn,Ke*zt(te/.718),.049*wt(te*_e),"YXZ");let Ho=$.impact34,xt=Ho?Ho.spin*Ho.depth*wt(te*_e)*.21:0;w.rotation.z+=xt+Nm($.collapse52,te);let ws=.69*wt(Nn);w.position.set(-wt(it)*ws*p,(fs+zn*(yi-.69*wt(Ve))+Pi+.076*wt(te*_e))*p,-ae(it)*ws*p)}else if(s&&ye==="dash"&&!$.vault30){let it=zt((Je-.044)/.874),tt=Vn*it,Ke=wt(it*_e);w.rotation.set(tt,.43*Ke,-.41*Ke,"YZX");let Ve=.662;w.position.set(-.164*Ke,Ve*(1-ae(tt))+.085*Ke+.069*wt(_e*je((Je-.067)/.26))**2,-Ve*wt(tt))}else if(fp){let it=-Vn*zt((Te-.065)/.457);w.rotation.x=it,w.position.set(0,(fs+.716*(1-ae(it))+.127*Ds)*p,-.716*wt(it)*p)}$n.begin($,cn,Ae,qn,te),Ei.set(Si,gp,bn+Re*.13-.085*Ls),J.position.copy(Ei),J.rotation.set(.012+.117*ve*Ee,-.24*pe*vs+Pe*.42,-.038*pe*vs+Ze*.128*ve,"YXZ"),Xr&&(J.rotation.y+=Xr*(.21*ge*ft-.11*Lt),J.rotation.z+=Xr*(.054*ae(ti)*ft-.055*R.bank)),J.rotation.y+=Ln.hip-.027*r1,J.rotation.z-=.022*a0,nt.position.copy(Ei),nt.rotation.set(Ee,Pe,Ze-.12*Lt*(1-ve)*(xe?.15:1),"YXZ");let c0=Ue&&!xe&&!Bi&&!te&&!un&&!fs&&!Ls&&!Js&&Qe<3,o1=c0&&Qn&&!he?ft*(1-Me):0,a1=c0&&Qn?On*(1-Me)*(1-ve):0,Vo=c0&&Qn&&!$.talk&&!$.gazeX&&C?.inspect44||0,gg=c0&&(he||s0||_s||xi||fo)&&!zc&&!J0,Wc=qe(.9,me(.1,Zi?.contact??aa)),$h=gg?cs-Wc:0,Xc=$h<-.059?wt(_e*je(cs/(Wc-.059)))**2:0,Yc=$h>.061?wt(_e*je(($h-.061)/(.939-Wc)))**2:0,xp=(Yc-Xc)*Yn*(r?.046:o?.063:s?.108:f?.098:.082),c1=c0&&!Vc&&ye!=="spin"&&!Zi&&!Po&&!Uc&&($.stroke||!l&&(s0||_s||xi||fo)),zs=P($,Oo,!!i1,Yn,cs,Wc,pn);nt.rotation.y+=zs.yaw,nt.rotation.z+=zs.roll,nt.rotation.x+=zs.pitch;let Fs=c1?qm(cs,Wc):0,bs=c1?Qm(cs,Wc):0,xg=ye==="heavy"||$.twoHand||Ni===2||f,vg=($.stroke?.perfect46?1.18:1)*(xg?1.17:1),Cr=(Fs-bs*.81)*vg,Kh=Cr*(o||c?.089:r?.051:s?.108:.122),tc=pn?.ring46&&Qe<3?pn.ring46*wt(pn.t*(pn.hard46?79:37))*Math.exp(-pn.t*(pn.hard46?17:11))*(1-te):0,l1=!l&&!h&&Qe<3?Km($):0,qh=l&&c1&&!!$.stroke?.follow60,l0=l&&c1&&(qh||$.stroke?.perfect46),qi=l0?(qh?1:.76)*Fs:0,Rr=l0?(qh?1:.76)*bs:0,xo=!l&&!h&&Qn&&!Vc&&!te&&Qe<3&&$.shift60?.amount||0,h1=pn?.axis60!=null&&Qe<3?(1-te)*pn.weight:0,h0=h1?h1*(pn.confirm60?1.32:.67)*wt(_e*je(pn.t/.171))**2:0,vo=h1?h1*wt(_e*je((pn.t-.084)/.221))**2:0;if(l0){let it=qi-.71*Rr;nt.rotation.x+=a?.16*qi-.07*Rr:s?.21*qi-.14*Rr:o?-.16*qi+.14*Rr:-.084*it,nt.rotation.y+=it*(s?.23:o?-.214:a?-.16:.119),nt.rotation.z+=it*(s?-.184:o?.146:a?.102:-.163),J.rotation.y+=it*(s?-.12:o?.082:.056)}if(xo&&(nt.rotation.z+=xo*.16,nt.rotation.y-=xo*.18),h0||vo){let it=pn.axis60;nt.rotation.x+=.081*h0-.039*vo,nt.rotation.z+=it*(.142*h0-.07*vo)}nt.rotation.x-=Kh*(s?-.58:o?.29:.56),nt.rotation.y-=Kh*Yn,nt.rotation.z-=.04*Cr*Yn,tc&&(nt.rotation.x-=.044*tc,nt.rotation.z+=.038*pn.side*tc);let vp=xp+o1*.038*wt(ti-.56)*Ft+Vo*(a?.079:-.069),yp=o1*.023*wt(2*ti-.54)+.009*a1+Vo*.031+Yc*(o?.021:.062)-Xc*(_s?.097:.043);if(nt.rotation.x+=yp+Ln.pitch+vi.pitch,nt.rotation.y+=vi.turn,nt.rotation.z+=vi.roll,nt.rotation.y+=Ln.yaw+.026*r1,nt.rotation.z+=Ln.roll+.016*a0,nt.rotation.y+=vp+Ki.turn,nt.rotation.x+=Ki.pitch,nt.rotation.z+=Ki.roll+Bo.roll,nt.rotation.y+=Bo.turn,nt.rotation.x+=Bo.pitch,nt.rotation.z+=.021*o1*ae(ti-.36)-.36*xp+.022*Vo,ha&&(nt.rotation.x+=ha*pn.pitch,nt.rotation.y+=ha*pn.yaw,nt.rotation.z-=.36*ha*pn.yaw),ua&&(nt.rotation.y+=.084*ua),_r&&(Ei.lerp(za,_r),J.position.copy(Ei),nt.position.copy(Ei),J.quaternion.slerp($l,_r),nt.quaternion.slerp(X0,_r)),ot.rotation.set(-Ee*.75+.026*On-.18*_n+.146*te+.591*Oi-.169*us,-Pe*(.78+.18*ve)+ki*.105*(1-pe)*(1-ve)+.139*us*Ya+.104*Lt*(1-ve),-.54*Ze+.212*us*Ya,"YXZ"),ji){let{x:it,z:tt,tip:Ke,torque:Ve}=ji;ot.rotation.x+=Tr*Ke*tt*.301,ot.rotation.z-=Tr*Ke*it*.273,ot.rotation.y+=Tr*Ve*.176}if(Fa?.zone===1&&(ot.rotation.z+=.221*js*Vr,ot.rotation.x+=.145*Vr*(1-ve)),ot.rotation.x+=.093*la*(1-ve)*(1-te),l0&&(ot.rotation.x+=(o?.114:-.109)*qi+.056*Rr,ot.rotation.y+=(s?-.145:.074)*qi),(h0||vo)&&(ot.rotation.x-=.113*h0-.1*vo,ot.rotation.y+=.141*vo*pn.axis60),xo&&(ot.rotation.y+=.22*xo),$.impact34){let it=$.impact34,tt=it.age,Ke=it.depth*Math.exp(-tt*7)*wt(21*tt);ot.rotation.y+=it.spin*Ke*.43,ot.rotation.x+=Ke*.29*ae(it.angle),ot.rotation.z-=.36*Ke*wt(it.angle)}let _p=qn||!Ue?1:1-Math.exp(-Ae*11.3);if(F+=_p*(me(-1,qe(1,$.gazeX||0))-F),u+=_p*(me(-1,qe(1,$.gazeY||0))-u),!l&&Ue&&(ot.rotation.y+=F*(h?.342:.21)*(1-ve)*(1-te)),l&&!xe){let it=je(1-ve)*(1-te)*(1-Re)*(1-se);if(ot.rotation.y+=F*.262*it,ot.rotation.y+=Xr*.218*Lt,ot.rotation.x-=Xr*.096*R.slope,Ar&&!$.gazeX){let tt=C.glance*Ar*(1-.67*pe);ot.rotation.y+=.243*tt,ot.rotation.x+=.041*tt}ot.rotation.x+=.139*ds*(1-Ar),ot.rotation.y+=ds*(1-Ar)*(a||o?.287:-.307)}hs&&(ot.rotation.x-=hs*(co==="horn"?.331:.133)),$i&&(ot.rotation.x+=.38*$i),Fi&&(ot.rotation.z+=Fi*.43),te||(ot.rotation.y-=Pe*ci*.53,ot.rotation.x-=u*.31+ci*(r?.24*wr:a?.182:o?.176-.31*li:.14),$.guide32&&(ot.rotation.y+=.21*wt(($.dir||0)-Math.atan2($.vx,$.vz))),Ga&&(ot.rotation.x-=.206*Ga*ae(t0.dir-cn))),ot.rotation.x+=.115*Vo-.79*yp,ot.rotation.y+=Vo*(a||o?.237:-.215)-.77*vp,ot.rotation.z-=.048*Vo,ot.rotation.y+=.57*Kh*Yn,ot.rotation.x+=.028*Cr+Ln.neck-.52*vi.pitch+.063*vi.tilt,ot.rotation.z+=.119*vi.snap-.61*vi.roll,ot.rotation.y-=.53*vi.turn,ot.rotation.y+=Ln.head-.61*Ln.yaw-.022*r1,ot.rotation.z-=.71*Ln.roll+.014*a0+.73*Ki.roll,ot.rotation.y+=Ki.neck+Bo.neck+zs.neck,ot.rotation.x+=zs.tilt,ot.rotation.x+=Bo.tilt-.62*Ki.pitch,ot.rotation.z-=.86*Bo.roll,!te&&!xe&&ye==="idle"&&(ot.rotation.x+=.029*Uo.drop+.018*Uo.breath,ot.rotation.z+=.044*Uo.sway),tc&&(ot.rotation.y-=tc*pn.side*.06),(ha||fa)&&(ot.rotation.x+=(fa*1.41-.75*ha)*pn.pitch,ot.rotation.y+=(fa*1.11-.72*ha)*pn.yaw,ot.rotation.z+=(.24*ha-.47*fa)*pn.yaw),ys&&ja.zone==="head"&&(ot.rotation.x-=.257*ys,ot.rotation.y-=.318*ys*n0,ot.rotation.z+=.141*ys*n0),un&&(ot.rotation.x=K(ot.rotation.x,-Ee+.117+.087*ae(Er),un),ot.rotation.y+=.334*wt(Er)*un,ot.rotation.z-=.127*un*wt(Er)),Mt&&(Mt.visible=!!Be&&Be[3]===0||$.armor38?.helm===0,ot.visible=!Mt.visible,Mt.visible&&(Mt.position.copy(ot.position),Mt.rotation.copy(ot.rotation),Mt.scale.copy(ot.scale))),vt&&vt.rotation.set(.025*wt(Le*4)+.09*pe*e0+.097*Re+te*.85-.131*us+.163*Ee*ve,.104*ki+.17*ln*uo+.136*Pe*ve,0);let Qh=0;for(let it of Jt){let tt=it.side,Ke=(mt+(tt===1?.5:0))%1,Ve=je((Ke-.5*Gh)/(1-Gh)),Nn=wt(Ve*_e)**2,zn=lp*(zt(Ve)-Ke),Pi=tt<0?1:0,yi=Nn*ft,Ho=tt*(r?-.129:o?.144:.127-.082*te)*(1-.29*Yr),xt=K(Ho,zn*Ft-.05*Nn*Ft,ft);r||o?xt+=Mi*(r?-tt*.167:tt*.121)*(ql?1-ft:1):xt+=ln*(Pi?.38*Us:-.208*(1-Us))+.147*Re*tt;let ws=(l?K(A.stance,.178,me(ft,ve)):.178)-.028*Yr*ft*(1-pe)*(1-Oc)+.05*Me+.07*Re+.019*ln-.071*pe+.053*te,St=tt*(ws+Oc*ft*.127)+zn*ge*ft,dt=.101+yi*(.096+Fc*(.208-.121*Ve))+ln*Pi*.099*Sr+.114*te*(tt>0?1:.32);if(l&&!xe){let qt=yi*(1-te)*(1-ve)*(1-Re);if(St+=tt*qt*(.035+.067*Oc),xt-=qt*Ft*(.053+.066*pe)*(1-Ve),xt+=Yr*Ft*Bc*.043*wt(_e*qe(1,Ve*2))**2,dt+=qt*(a?.014:s?.055:o?.003:.039)*pe,V){let De=wt(Vn*Y),Bn=me(0,tt*De)*V;dt+=.115*Bn,St+=tt*.048*Bn,xt-=.117*Lt*Bn*tt}Qa&&(tt>0?vs<0:vs>=0)&&(dt+=.084*Qa,xt-=.087*Qa*Ft)}if(go&&yi>0&&!et){let qt=yi*wt(_e*Ve);St+=qt*(.054*vi.pivot-.042*vi.cross),xt+=qt*(.068*vi.brake-.033*tt*vi.cross),dt+=qt*.022*mn(vi.cross);let De=Ln.bank+.64*Ln.turn;St+=yi*(De*.052+.014*tt*mn(Ln.drive)+.019*tt*Jh*(1-Ve)),xt+=yi*(.043*Ln.drive-.062*tt*Ln.turn),dt+=yi*(.021*mn(De)+.018*mn(Ln.drive))}if(Yr&&Ve>0&&Ve<1){let qt=wt(_e*qe(1,(Ve>.5?1-Ve:Ve)*3.9))**2;xt+=Yr*Ft*ft*(Ve>.5?-.031-.048*Bc:.027+.015*Bc)*qt,dt+=Yr*ft*(Ve>.5?.011+.015*Bc:.014)*qt}let Tt=yi*((.37+.65*Fc)*(1-zt((Ve-.26)/.53))-.128)*Ft,Ut=0;if(Yr&&ft&&mn(Ft)>.28&&!et){let qt=c3(Ke,Ve,Gh,Ft,pe)*Yr*ft;Tt+=qt,Ut=(qt>=0?l?.196:.23:l?-.084:-.098)*(1-ae(qt))+.101*wt(qt)}let Dt=0,fe=0;if(Hr&&tt===js&&!te&&!he){let qt=Hr*(1-Re);xt+=qt*(.085*(1-ft)-.18*Nn*xt),dt+=qt*(.031+.038*Nn),Dt+=qt*(.125+.154*Nn)}if(ji&&!xe&&!ji.braced&&!ao&&!he){let qt=Math.abs(ji.x)>.36?Math.sign(ji.x):Math.sign(ji.z);if(tt===qt){let De=ji.plant*Tr;St+=ji.x*De*.158,xt+=ji.z*De*.225,dt+=.095*De,Dt+=.177*De}}if(fo){let De=tt===(an==="fist"?t1:-1);if(!Fo)xt+=De?.216*Ns:-.145*lr,dt+=De?.059*wt(_e*Ns):.034*wt(_e*lr);else{let Bn=zt((Te-.302)/.631);dt+=.148*wt(_e*je(Bn*2-(De?0:1)))**2,fe+=.29*wt(_e*Bn)}}if(he){let qt=tt===he.lead,De=zt(qt?(Te/he.hit-.42)/.56:Te/(.42*he.hit)),Bn=zt(qt?(1-Te-.151)/.198:(1-Te)/.151),Os=De*Bn*(ql||Oh?1-ft:1),kr=wt(_e*Os)*(ql||Oh?1-ft:1),pa=fs*(qt?.631:.329),Wo=qt?he.step:-.205;xt=K(xt,Wo,Os)+fs*(qt?.145:-.257),St+=tt*he.foot*Os,dt+=kr*(qt?.118:.049)+pa,Dt=(qt?-.084:.147)*kr+fs*(qt?.207:1.04),fe=qt?-.071*ve:.342*Os}if(Re){let qt=s?tt===1:tt<0;if(xt=K(xt,qt?.392:-.478,Re),dt+=Re*(qt?r?.289:.083:o?.191:.103),Dt+=Re*(qt?-.169:.511),s){xt=K(xt,qt?.196:-.135,Re),dt+=Re*(qt?.119:.206),Dt+=Re*.274;let De=zt((Je-.04)/.102)*(1-zt((Je-.87)/.088));dt=K(.101,dt,De),Dt*=De}}if(po){let qt=tt>0;St=K(St,tt*.165,po),xt=K(xt,qt?-.352:.542,po),dt=K(dt,qt?.248:.101,po),Dt=K(Dt,qt?1.18:0,po),qt&&(dt=me(dt,.101*ae(Dt)+.239*wt(Dt)))}if(Ti&&(St+=tt*gi[4]*Ti,xt+=tt*gi[5]*Ti,dt+=.065*gi.catch28*Ti*(tt>0?1:.42),fe+=.127*Ti),he?.tuck28){let qt=he.tuck28;dt+=qt*(tt>0?.36:.16),xt+=tt*.171*qt,Dt+=qt*(tt>0?.81:.261)}if(Ji&&tt===js&&(xt+=.322*Ji,St+=.14*tt*Ji,dt+=.084*wt(_e*Ji)),Ds&&(dt+=.331*Ds,xt+=.197*Ds,Dt+=.73*Ds),Bi&&(xt+=tt*.224*Bi,dt+=Bi*(tt<0?.194:.051),Dt+=.683*Bi),te&&(xt=K(xt,.016+tt*.044,te),dt+=.111*wt(te*_e)*(tt<0?1:.52)),Oi&&(xt+=tt*Oi*.21,St+=tt*Oi*.033,Dt+=tt<0?.69*Oi:0,dt+=tt<0?.147*Oi:0),$i&&(St=K(St,tt*.193,$i),xt=K(xt,tt>0?-.423:.412,$i),dt=K(dt,tt>0?.191:.101,$i),Dt+=tt>0?1.06*$i:0),Fi&&(St=K(St,tt*.23-.28,Fi),xt=K(xt,.263+.31*tt,Fi),dt=K(dt,.609+.159*tt,Fi),Dt+=.481*Fi),ci&&!xe){let qt=a||s?1:-1,De=a?.143+.222*li:s?.193-.403*li:r?.217:.113+.124*li,Bn=tt===qt?wt(_e*li):.53*wt(_e*wr);St=K(St,tt*(s?.26:.209),ci),xt=K(xt,tt*qt*De,ci),dt=K(dt,.106+(a||s?.169:.062)*Bn,ci),Dt=K(Dt,.32*Bn,ci)}if(Lo&&(dt+=Lo*(tt<0?.298:.189),xt+=tt*Lo*.36,Dt+=.63*Lo),xe){let qt=(y?.saddle||0)*tt;St=.393*tt+.018*Lt,xt=.066-.044*qt,dt=.296+.034*qt,Dt=.135-.097*qt}if(un){let qt=tt*wt(3*Er);St=K(St,tt*(.168+.061*wt(2*Er)),un),xt=K(xt,-.459+.121*qt,un),dt=K(dt,.617-.165*qt,un),Dt=K(Dt,.854+.12*qt,un)}xt+=Ut;let Go=V?me(0,tt*wt(Vn*Y)):0,hi=Dm(it,ai,V,Go,Ae,qn||!Gc||ls>.27);if(hi){let qt=St,De=xt;St=qt*ae(hi)+De*wt(hi),xt=De*ae(hi)-qt*wt(hi)}$0&&V&&Gc&&(dt+=.095*Go*V),K0&&Gc&&yi&&!et&&(dt+=K0*.068*yi,xt-=.047*K0*yi*Ft,Dt+=K0*.17*yi*(1-Ve));let ec=!un&&ao&&ls>0&&ft>.71&&(Ve===0||Ve===1);if(ec&&it.planted&&!_r){let qt=it.foot.position,De=ae(ai)*qt.x-wt(ai)*qt.z-Bh,Bn=wt(ai)*qt.x+ae(ai)*qt.z-Vh+Ut-it.rock42,Os=(De-St)**2+(Bn-xt)**2,kr=mo?1-zt((Os-.0081)*12):1-zt((Os-.0036)*15);St=K(St,De,kr),xt=K(xt,Bn,kr)}if(it.planted=ec,it.rock42=Ut,!un&&ao&&ft&&(Tt>0?dt=me(dt,.101*ae(Tt)+(l?.201:.235)*wt(Tt)):Ut&&(dt=me(dt,.101*ae(Tt)-(l?.084:.098)*wt(Tt))),St=tt*me(mo?.076:.099,tt*St)),et){let qt=je((.237-et-(tt===ht?0:.118))/.119),De=zt(qt),Bn=ae(ai),Os=wt(ai),kr=it.brakeX,pa=it.brakeZ;it.brakeX=Bn*kr-Os*pa-Bh,it.brakeZ=Os*kr+Bn*pa-Vh,it.brakeYaw-=ai,St=tt*me(.075,tt*K(it.brakeX,tt*(A.stance+(gi?.[4]||0)),De)),xt=K(it.brakeZ,Ho+tt*(gi?.[5]||0),De);let Wo=tt===ht?De:zt((.237-et)/.044);dt=.101+it.brakeY*(1-Wo)+.077*wt(_e*qt)**2,it.brakeBlend=De,it.brakeRelease=Wo}if(zs.plant&&!un){let qt=tt<0?zs.left:zs.right;xt+=(tt*.089-.021)*zs.plant,dt+=.095*qt,Dt+=.211*qt,it.planted=!1}let jc=it.pivot36;jc.set((l?A.hip:.108)*tt,0,0).applyQuaternion(J.quaternion).add(Ei);let lt=tt*(.168+.23*Me-.126*pe+fe)+.15*ge*ft,Pt=mo||$0&&Gc&&!_r,ue=Pt&&ec&&!V&&!Qa;Pt&&ft>0?T3(it,lt,ai,ue,Ve):(it.angle36=lt,it.fixed36=!1,it.twist36=it.rock42=0),it.angle36+=hi,et&&(it.angle36=K(it.brakeYaw,tt*(.168+(gi?.127:0)),it.brakeBlend)),it.pitch36=et?it.brakePitch*(1-it.brakeRelease):Dt+Tt-.107*ln*Pi*Sr+.18*te,it.walk36=it.pitch36,it.clearance36=dt-.101,it.roll36=tt*.36*te,it.goal36.set(St,dt,xt);let wn=0,Qi=0;if(Pt&&Io)A3(it,Io,Un,Ri,cn+qa,ar,w.scale.y,q0,et?1:1-.48*yi,Qe<3),Qe<3&&yi>0&&!et&&(l||!$.touch28)&&m3(it,Io,Un,Ri,cn+qa,ar,w.scale.y,Ve,yi,Ft,ge);else if(!un&&(l||Qe<2&&!$.lean28)&&Ue&&typeof $.ground28=="function"&&!xe&&!te&&!fs&&!Re&&!he?.tuck28){let qt=$.ground28,De=cn+qa,Bn=ae(De)*w.scale.x,Os=wt(De)*w.scale.x,kr=Un+Bn*St+Os*xt,pa=Ri+Bn*xt-Os*St,Wo=qt(kr,pa),bp=Io?q0:qt(Un,Ri),ef=(1-yi)*(1-.6*ve);if(Number.isFinite(Wo+bp)&&(it.goal36.y+=me(-.132,qe(.186,(Wo-bp)/w.scale.y))*ef,Qe<3)){let _g=qt(kr+.154*Os,pa+.154*Bn),bg=qt(kr+.091*Bn,pa-.091*Os);wn=me(-.39,qe(.39,Math.atan2(Wo-_g,.154)))*ef||0,Qi=me(-.38,qe(.38,Math.atan2(bg-Wo,.091)))*ef||0}}it.pitch36+=wn,it.roll36+=Qi,mo&&(Qh=me(Qh,S3(jc,it.goal36)))}let yg=l?.66*R.brake+.31*mn(R.bank)+.56*Qa+.24*V:mn(Lt)*.36,f0=I(Jt,Ei.y,Ae,qn,Gc,Yr,ti,pe,ft,yg,o0,On,G,cp)-Ei.y;if(f0){Ei.y+=f0,J.position.y+=f0,nt.position.y+=f0;for(let it of Jt)it.pivot36.y+=f0}let Zc=l&&H.lower(Qh*(1-Yr),Ae,qn||!mo);if(mo&&Zc){J.position.y-=Zc,nt.position.y-=Zc,Ei.y-=Zc;for(let it of Jt)it.pivot36.y-=Zc}Hn($,Ae,qn,pe,e0,vs,Pe+1.45*Lt+(fa?1.27*fa*pn.yaw:0)-Ki.cape*.57,pp+.19*ua,Re,te,xe,ve,Uo,zi),ke&&(ke.visible=Qe<3,ke.rotation.set(.052*e0*pe-.094*Ge+.37*Uo.trail,.112*Xe+.23*Uo.sway,.047*pe*vs+.098*Ge,"ZXY"));let tf=l&&$.showcase52&&Number.isFinite($.draw52)&&!te&&!xe&&!zc&&!J0&&!$.twoHand&&!he&&$.draw52<1;tf&&Vt&&(Vt.rotation.x+=(s?.11:.32)*(1-zt(($.draw52-.56)/.44))),gt.update(Le+q,Ae,xe?.62:pe,cn+Pe+qa,Re+_n*(s||a?1:0)+ve*.366+fs*1.52,te,-Ei.y+.039-fs,qn,xe,me(zi,.93*un),Ki.cape+Uo.sway*.37+Uo.trail*.55);for(let it of Jt){let tt=it.side;Zs.copy(it.pivot36),ui.copy(it.goal36);let Ke=Yr*(1-.5*Oc);rs.set((xe?.952:K(.34,.097,Ke))*tt+.69*it.angle36*Ke,0,1),l&&Xr&&!xe&&(rs.x+=Xr*(ge*.25*ft+.141*Lt+.131*R.bank)),rs.x+=.112*Ln.bank+.133*Ln.turn+.36*Ln.hip,_r&&ui.lerp(it.lastFoot,_r),$n.solve(it,!0,Zs,ui,rs),Z4(it.thigh,it.shin,Zs,.447,.443),it.foot.position.copy(ui),it.foot.rotation.set(it.pitch36,it.angle36,it.roll36,"YXZ"),$n.relax(it.foot,!0),_r&&it.foot.quaternion.slerp(it.lastAnkle,_r);let Ve=tt<0?1:s?.86:r?.82:o?.72:.49,Nn=(tt<0?1:-1)*Ve,zn=-tt*o1*wt(ti-.22)*Ft,Pi=me(0,tt*vi.impact),yi=.007*Uo.breath*(1-te)+.027*Pi+Ve*Ln.lift+.009*zn+.005*a1+Ve*(.024*Xc-.013*Yc)+.008*Vo,Ho=-tt*Bo.scapula-.039*Pi-.025*Ve*vi.hand-Nn*Ln.lift+tt*.36*Ln.lag+.019*zn+.006*a1+Nn*(.036*Yc-.029*Xc);if(Zs.set(tt*(h?.24:f?.357:l?A.span:.31),.451+.012*On+yi,.002+Ho).applyQuaternion(nt.quaternion).add(Ei),it.shoulder.position.copy(Zs),it.shoulder.rotation.copy(nt.rotation),it.shoulder.rotation.z+=tt*(.071+.18*ln+.17*ve+.31*_n+.19*Oi),it.stones){let lt=2.86*Le+tt*1.21;it.stones.position.set(tt*.034*wt(lt),.012+.033*wt(lt+.86)+.044*lo,.028*ae(lt)),it.stones.rotation.y=tt*(.166+.23*wt(lt*.61)),it.stones.rotation.z=tt*(-.11+.095*ae(lt))}let xt=tt===-1,ws=-tt*(.246*hp+.063*ft*Ft)*wt(ti+.31),St=tt*(.388+.018*ki+.035*pe),dt=1.016+.015*On+.055*pe+.084*mn(ws),Tt=(xt?.224:.352)+ws+.022*ki,Ut=h?0:xt?f?.51:d?.39:.35:-.01,Dt=tt*(xt?.64:.52)+ki*.052,fe=xt?f?1.13:d?1.04:.1:0;if(xt){if(Ut-=pe*(.259+.32*wt(ti+.31)),Dt-=.181*pe,s0&&(St=K(St,-.308+.427*uo,ln),dt=K(dt,1.367-.304*uo,ln),Tt=K(Tt,.341+.264*Sr,ln),Ut=K(Ut,-.122-.374*uo,ln),Dt=K(Dt,uo*1.54,ln),fe=K(fe,-Yn*.29,ln)),_s&&(St=K(St,-.172,ln),dt=K(dt,1.942-1.159*Us,ln),Tt=K(Tt,.114+.54*Sr+.286*Us,ln),Ut=K(Ut,1.83-(f?2.16:2.23)*zt((Te-.28)/.31),ln),Dt=K(Dt,.104,ln),fe=K(fe,1.54,ln)),St=K(St,-.231,Me),dt=K(dt,1.371,Me),Tt=K(Tt,.458,Me),Dt=K(Dt,1.29,Me),Ut=K(Ut,.367,Me),St=K(St,-.516,xi),dt=K(dt,1.62,xi),Tt=K(Tt,-.014,xi),Dt=K(Dt,-.428,xi),Ut=K(Ut,1.226,xi),St-=.12*_n,dt+=.718*_n,Tt-=.3*_n,Dt-=.61*_n,Ut+=.774*_n,Dt-=1.52*Re,Ut-=.15*Re,Dt-=.642*Ls,Ut-=.28*Ls,c){let lt=xi*zt((Te-.28)*5);Ut=K(1.31-.145*pe,.077,lt),Dt=-.48+.715*lt,St=-.41+.193*lt,dt=1.135+.12*xi,Tt=.262+.184*lt}}else St=K(St,.434+.126*uo,ln),dt=K(dt,1.215+.218*Sr,ln),Tt=K(Tt,.125-.15*Us,ln),St=K(St,.01,Me),dt=K(dt,1.382,Me),Tt=K(Tt,.537,Me),Dt=K(Dt,-.113,Me),Ut+=.22*Me,St=K(St,.072,xi),dt=K(dt,1.493+.12*wt(_e*Te),xi),Tt=K(Tt,.672,xi),St+=.23*_n,dt+=.603*_n,Tt-=.18*_n,Dt+=.356*ln+.52*_n,Ut+=.186*ln;if(f&&!te&&(!xt&&Qn&&(wi?(St=.468+.064*Ys,dt+=.105*Ys,Tt-=.134):(St=.385+pe*.038,dt=1.203+.026*On+.23*ws,Tt=.455+ws*.44,Dt=.4+.12*vs*pe,Ut=.11)),Qn&&Jn&&(St=K(St,tt*(.337+.036*ki),Jn),dt=K(dt,1.298+.048*On+.19*ws,Jn),Tt=K(Tt,(xt?.472:.347)+.22*ws,Jn),fe=K(fe,-tt*1.42,Jn)),fo)){let lt=an==="fist",Pt=lt?tt===t1:xt,ue=me(lr,Ns);if(Pt){let wn=lt&&t1>0;St=K(St,tt*(.44*lr+(Fo?.459:.045)*Ns)+(wn?.286*wt(Te*Vn):0),ue),dt=K(dt,1.253+(Fo?-.27:.092)*Ns+.144*lr,ue),Tt=K(Tt,.04+.886*Ns-.117*lr,ue),Dt=K(Dt,Fo?-.893:0,ue),Ut=K(Ut,Fo?-.18:.027,ue),fe=K(fe,lt?-tt*1.5:1.04,ue)}else St=K(St,tt*.396,ue),dt=K(dt,1.286,ue),Tt=K(Tt,.41-.238*Ns,ue)}if(r){let lt=wt(jh*_e)*Mi,Pt=_n*.29+_s*.057*Ka;xt?(St=K(-.411,-.166-.047*lt,Mi),dt=K(1.043+.07*pe+.016*On,1.43+.037*Ka+.1*lt+Pt,Mi),Tt=K(.248+ws,.58+.17*Ka-.035*lt,Mi),fe=K(.179+.204*pe,-.132*Yn+.071*lt,Mi)+.933*Me,Dt=-.48*(1-Mi)-.29*pe,Ut=-Pt*.9,St=K(St,-.098,Me),dt+=.269*Me,Tt+=.29*Me):(At.set(.053,.046,-.189).applyQuaternion(bt.quaternion).add(bt.position),St=K(.379,At.x+.027*Ka+.203*lt,Mi),dt=K(1.018+.056*pe+.014*On,At.y-.014-Pt-.092*lt,Mi),Tt=K(.236+ws,At.z-.527*Ka-.228*lt,Mi),St-=.141*Me,dt+=.341*Me,Tt+=.25*Me,Ut=.029,fe=.067,Dt=-.062)}else if(o){let lt=Mi*zt(Te*4),Pt=lt*zt((Te-.22)*4.6)*(1-.66*zt((Te-.53)*3.25)),ue=_n*_n;xt?(St=-.451+.185*Pt-.096*ue+.205*Me,dt=1.118+.027*On+.102*pe+.251*lt+.416*ue+.093*Me,Tt=.255+.34*Pt+.144*Me+.81*ws-.227*ue,Ut=1.399-.315*pe-.079*ki-1.13*Pt+.949*ue-.063*Me,Dt=-.865+.885*Pt+.31*lt*Yn+.79*Me,fe=.31*ki+.449*Pt):(St=.362+.04*ki-.302*Pt-.315*Me+.081*ue,dt=1.238+.023*On+.102*lt+.342*Pt+.192*Me+.251*ue-.146*pe,Tt=.412+.24*Pt+.262*Me+ws,Ut=.466+.83*ue-.42*Pt,Dt=-.17,fe=.582)}else if(s){let lt=_s||tt===-Yn,Pt=da*2-1,ue=lt?ln:ln*.23,wn=xt?xi:0;St=tt*(.432+.042*pe)+tt*ue*(.088-.599*da),dt=1.012+.014*On+.093*pe+ue*(_s?.689-.537*da:.203+.126*Sr),Tt=.284+ws+.377*Sr*ue-.139*(ln-ue),Dt=tt*((xt?.631:.995)+.514*pe)+tt*ue*(.699-2.615*da),Ut=.106-(xt?.094:.36)+ue*(_s?1.26-1.39*da:.121+.177*Pt),fe=tt*.257,St=K(St,.173*tt,Me),dt=K(dt,1.18+.07*tt,Me),Tt=K(Tt,.529+.061*tt,Me),Dt=K(Dt,-tt*1.35,Me),Ut=K(Ut,.813,Me),St=K(St,-.258,wn),dt=K(dt,1.721-.348*Us,wn),Tt=K(Tt,-.202+.851*Us,wn),Ut=K(Ut,1.71-1.65*Us,wn),Dt=K(Dt,.15,wn),St=K(St,.836*tt,_n),dt=K(dt,1.268+.178*tt,_n),Tt=K(Tt,.136,_n),Dt=K(Dt,1.315*tt,_n)+tt*1.95*Re,Ut=K(Ut,-.152*tt,_n)}if(a&&_n){let lt=_n*_n;St=K(St,xt?-.447:.561,lt),dt=K(dt,xt?1.166:1.458,lt),Tt=K(Tt,xt?.655:.117,lt),Ut=K(Ut,xt?-.029:.084,lt),Dt=K(Dt,xt?-.092:1.29,lt)}if(l&&!xe&&!fo){let lt=(1-ln)*(1-xi)*(1-Me)*(1-Re)*(1-te)*(1-_n)*(1-pe)*(1-ve),Pt=xt?A.left:A.right;St=K(St,Pt[0]+ki*.011*tt,lt),dt=K(dt,Pt[1]+On*.017,lt),Tt=K(Tt,Pt[2]+Gr*.017,lt),Ut=K(Ut,Pt[3]+ki*.013,lt),Dt=K(Dt,Pt[4]+Gr*.03,lt),fe=K(fe,Pt[5],lt),Ni&&xt&&(Ut=K(Ut,(Ni===2?.86:.67)+.104*ki,lt),Dt=K(Dt,-.346+.05*ki,lt),dt+=.249*lt,St-=.064*lt,Tt+=.098*lt),o&&!xt&&Me&&(St=K(St,.136,Me),dt=K(dt,1.342,Me),Tt=K(Tt,.618,Me),fe=K(fe,1.56,Me))}if(Ti){let lt=xt?6:12,Pt=gi.catch28;St=K(St,gi[lt]+tt*.013*ki,Ti),dt=K(dt,gi[lt+1]+.018*On+.098*Pt-Fe,Ti),Tt=K(Tt,gi[lt+2]+.016*Gr+.093*Pt,Ti),Ut=K(Ut,gi[lt+3]+.025*ki+.278*Pt,Ti),Dt=K(Dt,gi[lt+4]+.036*Gr-tt*.243*Pt,Ti),fe=K(fe,gi[lt+5]+tt*.415*Pt,Ti),ds&&(a&&!xt&&(dt+=.152*ds,St-=.139*ds,Ut+=.391*ds),r&&(dt+=.216*ds,St-=tt*.069*ds,fe+=.49*ds),o&&!xt&&(dt+=.334*ds,Tt-=.131*ds,Ut+=.38*ds),s&&xt&&(dt+=.21*ds,Dt+=.69*ds,fe-=1.371*ds))}if(Xr&&!xe&&Qn){let lt=Xr,Pt=a&&!xt?.38:o&&xt?.36:s?1.13:.83,ue=-tt*Pt*wt(ti+.47)*ft;Tt+=lt*(ue*(.072+.064*pe)*Ft-.034*R.pitch),St+=lt*(tt*mn(ue)*.046-.064*R.bank-.053*Lt),dt+=lt*(.066*mn(ue)*pe+.041*Qa+.023*R.brake),Ut+=lt*(.107*ue*Ft-.108*R.pitch),fe-=lt*.164*R.bank}if(ho&&(St=K(St,xt?-.289:.524,ho),dt=K(dt,xt?.084:1.122,ho),Tt=K(Tt,xt?.441:-.025,ho),Ut=K(Ut,xt?-.4:.359,ho)),Wr&&(St=K(St,xt?-.57:.013,Wr),dt=K(dt,xt?1.18:.984+.864*i0,Wr),Tt=K(Tt,xt?-.121:.836-.297*i0,Wr),fe+=Wr*1.117*tt),Ji&&(St+=tt*.212*Ji,dt+=.199*Ji,Tt-=.146*Ji),he){let lt=xt?he.left:he.right;if(r&&!xt&&!Nc&&Po!=="trap"&&!he.free26&&(At.set(.044,.045,-.189-he.pull).applyQuaternion(bt.quaternion).add(bt.position),lt=[At.x+.231*he.kick,At.y+Fe-.079*he.kick,At.z-bn-.283*he.kick,.018,-.226,.219],he.reach)){let Pt=he.reach,ue=wt(Pt*_e);Ht.set(.352*1.29,.51*1.29,-.09*1.29).applyQuaternion(ke.quaternion).add(ke.position).multiply(nt.scale).applyQuaternion(nt.quaternion).add(nt.position),lt[0]=K(lt[0],Ht.x+.173*ue,Pt),lt[1]=K(lt[1],Ht.y+Fe+.147*ue,Pt),lt[2]=K(lt[2],Ht.z-bn,Pt)}St=K(St,lt[0],Hh),dt=K(dt,lt[1]-Fe,Hh),Tt=K(Tt,lt[2],Hh),Ut=K(Ut,lt[3],ve),Dt=K(Dt,lt[4],ve),fe=K(fe,lt[5],ve)}if(St=K(St,tt*.573,te),dt=K(dt,.927,te),Tt=K(Tt,.051,te),Dt=K(Dt,tt*1.593,te),Ut=K(Ut,-.171,te),Tt-=Ls*.27+Re*.235,dt-=Ls*.11+Re*.229,Re){let lt=xt?-1:1,Pt=a&&!xt;St=K(St,Pt?.019:lt*(o?.449:.489),Re),dt=K(dt,Pt?1.129:r?1.228:o?1.225:.769,Re),Tt=K(Tt,Pt?.619:r&&xt?.615:o&&!xt?.546:-.19,Re),Ut=K(Ut,a&&xt?.149:o?1.022:-.078,Re),Dt=K(Dt,Pt?.021:!xt&&!s?.419:r?-.202:o?-1.293:lt*2.345,Re),fe=K(fe,r?1.277:Pt?-.28:.16,Re)}if(s&&Re&&(St=K(St,tt*.28,Re),dt=K(dt,1.08+Re*.188,Re),Tt=K(Tt,.248,Re),Dt=K(Dt,tt*1.41,Re),Ut=K(Ut,.28,Re)),Za&&(St=K(St,xt?-.287:.163,Za),dt=K(dt,xt?1.184:1.422,Za),Tt=K(Tt,xt?.551:.439,Za),Dt=K(Dt,1.421,Za),Ut=K(Ut,c?1.064:.659,Za)),Oi&&(St=K(St,tt*.437,Oi),dt=K(dt,xt?.497:f&&!wi?.577:.311,Oi),Tt=K(Tt,xt?.298:.411,Oi),Ut=K(Ut,c?.241:f?-.088:-.156,Oi),Dt=K(Dt,-1.288,Oi)),St+=Ya*.133*us,dt+=.103*us*tt,Tt-=.198*us,Ut+=.326*us,Dt+=.304*us*Ya,ji&&!gn){let{x:lt,z:Pt,lag:ue,drive:wn,torque:Qi,braced:qt,side:De}=ji,Bn=Tr*(tt===De?1:.73)*(qt&&!xt?1.32:1);St+=Bn*(lt*ue*.188+Qi*.095),dt-=Bn*(ue*.119+Qi*.05*tt),Tt+=Bn*(Pt*ue*.19-Qi*.134*tt),Ut-=Bn*Pt*wn*.462,fe+=Bn*(Qi*.38-lt*wn*.21)}if(l&&ve&&he&&!Zi&&$.stroke&&!te&&!gn&&!$.twoHand&&!xt){let lt=ve*wt(_e*je(Te/me(.01,he.hit-.126)))**2,Pt=ve*wt(_e*je((Te-he.hit-.104)/me(.01,.896-he.hit)))**2;a&&(dt+=.077*lt,Tt+=.089*lt-.053*Pt,fe-=.211*lt),o&&(St+=.123*lt-.09*Pt,dt+=.126*Pt,Ut+=.35*Pt,fe-=.29*lt),s&&(St-=.159*Pt,Tt+=.097*Pt,Dt+=.35*Pt)}if(l0&&!gn&&!$.twoHand){let lt=qi-.77*Rr;if(s)St-=tt*.224*lt,dt+=(xt?.132:-.079)*qi+.072*Rr,Tt+=(xt?.067:.146)*qi,fe+=tt*.51*lt,Dt-=tt*.42*qi;else if(a){let Pt=!xt&&!Ni;dt+=(Pt?.156:.131)*qi-.087*Rr,Tt+=(Pt?.124:-.116)*qi+(Pt?-.067:.073)*Rr,fe+=(Pt?.37:-.33)*lt,Ut+=xt?.39*qi:-.18*qi}else o?(St+=tt*.137*lt,dt+=(xt?.224:-.146)*qi+.186*Rr,Tt+=xt?-.152*qi:.134*Rr,Ut+=xt?-.38*lt:.253*qi,fe+=tt*.48*lt):r&&xt&&(dt+=.084*qi-.117*Rr,fe+=.224*lt)}if(xo){let lt=tt*xo>0?1:.38;dt+=.169*lt*mn(xo),Tt+=.123*lt*mn(xo),Ut-=.24*lt*mn(xo)}vo&&!he&&!gn&&(dt-=vo*.061,Tt-=vo*.103,Ut+=.21*vo);let Go=$.grip50;if(Go?.glance54&&(xt||s)){let lt=wt(_e*je((Go.t-.019)/Go.life))**2*Go.glance54;St+=lt*.08*Go.side,fe+=lt*Go.side*.257,dt-=.05*lt}if(Xa&&(xt||s)){let lt=ye==="backhand"?-1:1;Tt-=Xa*.311,dt+=.132*Xa,Ut+=.643*Xa,Dt-=.53*Xa*lt,fe+=.182*Xa*lt}if(Ds&&(St=K(St,tt*.359,Ds),dt=K(dt,1.065,Ds),Tt=K(Tt,.403,Ds),fe=K(fe,1.414,Ds)),Bi&&(St+=tt*.261*Bi,dt+=.296*Bi,Dt+=tt*1.376*Bi),lo&&Qn&&xt&&(dt+=.094*lo,Ut+=.239*lo,Dt-=.181*lo),Hr&&!gn){let lt=Hr*(1-ve)*(1-Me)*(1-Re)*(1-te)*(.5-.5*js*ae(ti));dt-=.059*lt,St-=js*lt*.084,fe+=js*.119*lt}if(Fa?.zone===3&&tt===js&&Vr){let lt=Vr*(1-ve*.86)*(1-Me*.68)*(1-te);dt-=.253*lt,Tt-=.111*lt,Ut-=.38*lt,fe+=.13*js*lt}if(hs){let lt=co==="horn",Pt=co==="heal",ue=wt(_e*zt((Te-.244)/.536));St=K(St,lt?xt?-.441:.063:Pt?tt*(.349-.228*ue):xt?-.369:.252,hs),dt=K(dt,lt?xt?1.027:1.591:Pt?1.22+.215*ue:xt?1.654+.18*ue:1.43,hs),Tt=K(Tt,lt?xt?.164:.212:Pt?.428+.176*ue:xt?.446+.175*ue:.593,hs),Ut=K(Ut,lt?-.491:Pt?1.39:1.64-1.42*ue,hs),Dt=K(Dt,xt?-.248:.153,hs)}if($i&&(St=K(St,tt*.468,$i),dt=K(dt,1.477,$i),Tt=K(Tt,.273,$i),fe=K(fe,tt*1.46,$i)),Fi&&(St=K(St,xt?-.583:.527,Fi),dt=K(dt,xt?1.391:.627,Fi),Tt=K(Tt,.388-.442*zt((Je-.24)/.53),Fi),Dt=K(Dt,tt*1.817,Fi),Ut=K(Ut,xt?.45:-.193,Fi)),ci){let lt,Pt,ue,wn,Qi,qt;if(a)lt=xt?-.379-.111*wr:.27-.24*li,Pt=xt?1.26-.185*li:1.291+.115*li,ue=xt?.203-.326*li:.162+.449*li-.117*Do,wn=xt?1.02-.512*li:.129,Qi=xt?-.35-.73*li:.076,qt=xt?-.394:.127;else if(r){let De=wr*(1-zt((Je-Ha)/.136));lt=xt?-.233:.019+.166*De+.094*Do,Pt=xt?1.58+.235*wr:1.325+.112*wr,ue=xt?.462:.326-.291*De-.399*Do,wn=.54+.168*wr-.118*Do,Qi=.043,qt=xt?-.129:.279}else if(o){let De=Je*Vn;lt=xt?-.36+.213*ae(De):.335+.264*wt(De),Pt=xt?1.793-.564*li:1.506-.262*ae(De),ue=xt?.218+.333*li:.317+.212*wt(De),wn=xt?1.416-.958*li:.17,Qi=xt?-.41+.54*li:.35,qt=.19*wt(De)}else{let De=zt((Je-Ha+.166+.032*tt)/.202);lt=tt*(-.132+.52*De),Pt=1.415+.16*tt-.132*De,ue=.191+.379*De-.145*Do,wn=.63-.68*De,Qi=tt*(-1.34+1.846*De),qt=tt*.95}St=K(St,lt,ci),dt=K(dt,Pt,ci),Tt=K(Tt,ue,ci),Dt=K(Dt,Qi,ci),Ut=K(Ut,wn,ci),fe=K(fe,qt,ci)}if(Ye){let lt=Is;if(a&&!lt||s&&lt===1){let Pt=tt*Ba,ue=zt((Je-(s?.627:.586))/.179),wn=(1-ue)*(1+Pt)*.5+ue;St=K(St,tt*(.536-.489*wn),Ye),dt=K(dt,1.161+.263*Pt+.215*ue,Ye),Tt=K(Tt,.075+.551*wn,Ye),Ut=K(Ut,.364+.548*Pt-.319*ue,Ye),Dt=K(Dt,tt*(1.094-1.833*wn+.593*ue),Ye),fe=K(fe,.776*tt,Ye)}else if(a&&lt===1)St=K(St,tt*.241+.424*Br-.664*br,Ye),dt=K(dt,1.26-.279*Br+.39*br,Ye),Tt=K(Tt,.095+.471*Br,Ye),Dt+=1.289*Ye,Ut+=.668*Ye;else if(r){let Pt=lt===2?br:0;dt-=Ye*(Lo*.24+.086+Pt*.29),St+=Ye*Pt*.25*tt,fe+=.51*Lo-.38*Pt*Ye,Ut-=Ye*(Lo*.49+.126+.19*Pt)}else if(o){let Pt=zt((Je-.29)/.22),ue=lt===0?Br:lt===2?Br-.672*br:0;St=K(St,tt*(.26+.214*Br),Ye),dt=K(dt,1.23+.527*ue+.13*wr,Ye),Tt=K(Tt,.11+.513*Pt-.258*ue,Ye),Ut=K(Ut,1.23+.284*ue-.646*Pt,Ye),fe+=.176*wt(Je*Vn)*Ye}else if(s){let Pt=lt===2?Va:1-Br;St=K(St,tt*(.141+.347*(1-Pt)),Ye),dt=K(dt,1.47-.43*Pt+tt*.145,Ye),Tt=K(Tt,.62*Pt,Ye),Ut=K(Ut,.5-1.03*Pt,Ye),Dt=K(Dt,-tt*.35,Ye)}}Kn&&(xt?(dt+=.19,Tt+=$.lance34?.166:0,Ut=K(Ut,$.lance34?.051:.71,.63)):(dt=1.03,St=.18,Tt=.471)),gn&&(St=tt*.122,dt=1.122+.009*On,Tt=.54,Ut=.194,Dt=-.226*tt,fe=.18*tt),mo&&(dt-=Zc+.68*o0);let hi=Ar*(1-Js)*(1-un)*(1-Ji);if(hi>0&&(C.solve(tt,Zs,Ft,ge,R.bank,Lt,On,n1,Ni),St=K(St,C.x,hi),dt=K(dt,C.y,hi),Tt=K(Tt,C.z-bn,hi),Ut=K(Ut,C.pitch,hi),Dt=K(Dt,C.yaw,hi),fe=K(fe,C.roll,hi)),go){let lt=xt&&a?.64:1;Tt+=lt*(tt*Ln.lag-Ln.wrist-.026*tt*r1*(1-hi)),St-=lt*(.042*Ln.bank+.41*Ln.lag),Ut-=lt*(.88*Ln.wrist+.035*tt*a0*Ft),Dt-=lt*1.34*Ln.lag}if(zs.hand&&!$.twoHand&&!gn&&(!r||xt)){let lt=zs.hand*(xt?1:.71);zs.exit&&(dt+=(a&&!xt?.144:s?-.113:.104)*lt,St+=tt*(s?.107:.063)*lt,Tt+=(a&&!xt?.152:-.073)*lt,fe+=tt*.27*lt),Ut+=(o||c?-.213:a?.24:s?-.156:.148)*lt,Dt+=tt*.116*lt}if(zs.recoil&&!he&&!gn&&!$.twoHand&&(!r||xt)){let lt=zs.recoil*(zs.sign===tt?1:.32);St+=tt*.055*lt,dt-=.093*lt,Ut+=.214*lt}if(Ln.recoil&&!he){let lt=Ln.recoil*(pn.side===tt?1:.48);St+=tt*.086*lt,dt-=.066*lt,Tt-=.065*lt,fe+=tt*.175*lt}if(fa){let lt=fa*(pn.side===tt?1:.42);St+=.37*lt*pn.yaw,Tt-=.49*tt*lt*pn.yaw,dt+=.28*lt*pn.pitch,Dt+=.69*lt*pn.yaw,fe-=.49*lt*pn.yaw}if(ua&&tt>0&&(Tt-=.113*ua,dt+=.028*ua,Ut-=.082*ua,Dt+=.112*ua),ys&&ja.zone==="arm"&&n0===tt&&(St+=tt*.176*ys,dt-=.135*ys,Tt-=.236*ys,fe+=.358*tt*ys),xt&&cr&&(St=K(St,-.484,cr),dt=K(dt,1.837,cr),Tt=K(Tt,.341,cr),Ut=K(Ut,1.24,cr),Dt=K(Dt,.49,cr)),!xt&&No&&(St=K(St,.136,No),dt=K(dt,1.283-.43*zt($a/.93),No),Tt=K(Tt,.504,No)),xt&&Mr&&(St=K(St,-.283+.119*zo,Mr),dt=K(dt,1.171+.163*zo,Mr),Tt=K(Tt,-.273+.87*zo,Mr),Ut=K(Ut,.266-.301*zo,Mr),Dt=K(Dt,.11,Mr)),xt&&Hc&&(dt=K(dt,Ja==="rally"?1.945:.91,Hc),Tt=K(Tt,.502,Hc)),Js){let lt=Js*je(.79-tt*y.wallSide);St=K(St,tt*.283-y.wallSide*.414,lt),Tt=K(Tt,.293-.121*y.wallBack,lt),dt=K(dt,1.323,lt),Ut=K(Ut,1.337,lt),Dt=K(Dt,tt*1.022,lt)}if(un){let lt=tt*ae(Er),Pt=tt*wt(Er);St=K(St,tt*(.377+.249*me(0,-Pt)),un),dt=K(dt,1.198+.401*Pt+.184*lt,un),Tt=K(Tt,.314+.584*lt,un),Ut=K(Ut,-.79*Pt,un),Dt=K(Dt,-tt*(.22+.42*lt),un)}if(Fs||bs)if(r)xt?(fe-=.073*Fs+.119*bs,Ut+=.071*bs,dt-=.027*Fs+.035*bs):(St+=.057*bs,dt-=.045*bs,Tt-=.083*bs);else if(o||c)xt?(Dt-=.138*Cr,Ut+=.134*Fs-.074*bs,St-=.038*Fs,dt+=.06*Fs,Tt-=.063*Cr):(St+=.057*Fs,dt+=.068*bs,Tt+=.066*bs-.035*Fs,fe+=.196*bs);else if(s){let lt=tt===Yn?Fs:bs;St+=tt*(.071*Fs+.056*bs),dt+=tt*Yn*.056*Cr,Tt-=.078*lt,fe+=tt*.238*lt,Dt-=.127*Cr*Yn}else xt?(Tt-=.108*Fs+.04*bs,dt+=.066*Cr,St-=.034*Yn*Fs,Dt-=.159*Cr*Yn,Ut+=.092*Cr):$.twoHand||(Tt+=.092*Cr,dt+=.049*Fs,fe-=.127*Cr);if(Oo&&(vi.hand||vi.coil)){let lt=vi.hand,Pt=vi.coil;if(r)xt?(fe+=.061*lt,Tt-=.016*lt):(St+=.061*lt,dt+=.028*lt,Tt-=.132*lt);else if(o||c)xt?(Tt-=.073*lt,Ut+=.129*lt):(St+=.082*lt,dt+=.043*lt,Tt-=.102*lt);else if(s){let ue=tt===-Yn?1:-.57;Tt-=.107*ue*lt,St+=tt*.052*Pt,fe-=tt*.195*lt}else xt?(Tt-=.073*lt+.043*Pt,dt+=.036*Pt-.035*lt,Ut+=.114*lt-.075*Pt,Dt-=.138*Yn*lt):$.twoHand||(St+=.048*Pt,Tt+=.031*lt)}if(!xe&&!te&&!$.twoHand&&!Zi&&!Po){let lt=Ki.pre,Pt=Ki.post;if(St+=tt*(.011*Ki.step*(1-hi)+.024*Ki.lag),dt+=.009*Ki.pulse*(1-hi)-.019*tt*Ki.lag,Tt-=tt*.021*Ki.swing*(1-hi),xt&&(fe+=.118*Ki.shear+.053*Ki.swing,Dt-=.073*Ki.shear),a||f||d)xt?(Ut+=.127*lt-.092*Pt,St-=.047*Pt*Yn):(Tt+=.065*lt,dt+=.057*lt-.029*Pt,fe-=.16*lt);else if(s){let ue=(xt?Yn:-Yn)>0;dt+=(ue?.041:-.075)*lt+.05*Pt,St+=tt*(.057*lt+.071*Pt),fe+=tt*(ue?.271:-.239)*(lt-Pt)}else r?xt?(Ut+=.105*Pt,dt-=.039*Pt):(Tt-=.089*Pt,St+=.091*Pt,dt+=.035*lt,fe-=.27*Pt):(o||c)&&(xt?(Dt+=.167*lt-.14*Pt,Ut+=.124*Pt):(St+=.092*Pt,dt+=.105*lt,fe+=.393*(lt-Pt)))}if(mp&&(Tt+=tt*Bo.carry*(xt&&o?.42:1),Ut+=tt*1.72*Bo.carry),tc&&!xe){let lt=tc*(pn.side===tt?1:.31);Tt-=.023*lt,Ut+=.092*lt,fe-=.114*tt*lt}if(j0&&(xt||s)&&!xe&&!gn&&!tf&&!$.twoHand&&!$.grabbed){let Pt=(Qn?1:he?1-ve:0)*(1-.57*pe)*(1-un)*(1-Js)*(1-te)*(1-Me)*(1-Re);if(Pt>0){let ue=j0==="taren",wn=j0==="mirra",Qi=a?1.27:o?wn?1.33:1.272:s?ue?.79:.54:yr?.55:.135,qt=a?-.453:o?-.374:s?tt*(ue?.625:.545):yr?-.684:-.79,De=a?-.12:o?-.116:s?ue?xt?.71:2.43:tt*.48:yr?.358:.385;St=K(St,tt*(a?.45:s?.421:yr?.318:.448),Pt*.86),dt=K(dt,(a?.941:s?.94:wn?1.147:1.084)+.014*On,Pt*.83),Tt=K(Tt,(yr?.411:s?.203:.303)+.013*ki,Pt*.81),Ut=K(Ut,Qi+.028*On,Pt),Dt=K(Dt,qt+.022*ki,Pt),fe=K(fe,De,Pt)}}if(ui.set(St,dt,Tt+bn),Ql&&ui.lerp(it.lastWrist,Ql),rs.set(tt*.64,-.948,-.881),hi>0&&(rs.x=K(rs.x,tt*.339,hi),rs.y=K(rs.y,-.241,hi),rs.z=K(rs.z,-1,hi)),a&&$.twoHand&&!gn&&!zc&&(!Zi||Zi.id===3)&&(xt?(ui.x*=.6,ui.z=K(ui.z,.39,.39)):(ui.set(0,0,-.174).applyQuaternion(bt.quaternion).add(bt.position),Ut=-Jt[0].hand.rotation.x,Dt=Jt[0].hand.rotation.y,fe=-.82)),!xt&&he?.grip28&&!gn){let lt=he.grip28;At.set(0,0,-.139).applyQuaternion(bt.quaternion).add(bt.position),ui.lerp(At,lt),Ut=K(Ut,-Jt[0].hand.rotation.x,lt),Dt=K(Dt,Jt[0].hand.rotation.y,lt),fe=K(fe,-.92,lt)}yr&&!xt&&he&&!he.free26&&!gn&&!Nc&&Po!=="trap"&&(At.set(.069,-.021,-.177).applyQuaternion(bt.quaternion).add(bt.position),ui.lerp(At,ve*(1-(he.reach||0)))),r&&!xt&&he&&rs.set(.87,-.912+ve*.989,-1.23),he&&xt&&dt>1.463&&(rs.y+=.854*(dt-1.463));let ec=tf&&(xt||s)&&(r||o||Vt);ec&&k.aim($.draw52,tt,Zs,ui,rs,J,nt,Vt),$n.solve(it,!1,Zs,ui,rs),Z4(it.upper,it.fore,Zs,.315,.323);let jc=Ve*(Xc*(s?.41:.284)-Yc*(o?.351:.223))+zn*.101+Vo*(s?.367:.217)+.028*a1;if((jc||yi)&&(it.fore.rotateY(tt*jc),it.upper.rotateY(tt*jc*.31),it.shoulder.rotation.z+=tt*yi*3.1,it.shoulder.rotation.y-=tt*Ho*2.7),l){let lt=1-Math.abs(it.upper.quaternion.dot(it.fore.quaternion)),Pt=A.fore*(1+qe(.069,lt*.081+.019*me(Me,ve))*(1-te));it.upper.scale.set(.964*Pt,1,Pt);let ue=1-Math.abs(it.thigh.quaternion.dot(it.shin.quaternion)),wn=A.thigh*(1+qe(.047,ue*.091)*(1-te));it.thigh.scale.set(wn,1,wn)}if(it.hand.position.copy(ui),xt&&o&&hi>.85&&Io&&Qe<2){let lt=1.071*ae(Ut),Pt=ui.x-lt*wt(Dt),ue=ui.z-lt*ae(Dt),wn=ae(cn+qa)*ar,Qi=wt(cn+qa)*ar,qt=Io(Un+Pt*wn+ue*Qi,Ri+ue*wn-Pt*Qi)-q0;if(qt>0&&qt<.46){let De=Math.asin(je((ui.y-.046-qt/w.scale.y)/1.071));Ut=K(Ut,qe(Ut,De),zt((hi-.85)/.15))}}Ic.set(-Ut,Dt,fe,"YXZ"),it.hand.rotation.copy(Ic),Ql&&it.hand.quaternion.slerp(it.lastRotation,Ql),$n.relax(it.hand,!1),ec&&k.wrist(it.hand),xt&&(bt.position.copy(ui),bt.quaternion.copy(it.hand.quaternion)),!xt&&s&&(D.position.copy(ui),D.quaternion.copy(it.hand.quaternion)),ec&&k.prop(xt?bt:D),!xt&&z&&(z.position.copy(ui),z.position.z+=.061,z.quaternion.copy(it.hand.quaternion),xi&&(z.rotation.y+=.71*xi))}if(r){let it=Oa?ci*wr*(1-zt((Je-Ha)/.088)):he?he.notch:zt(r0*4.8)*(1-zt((r0-.488)*19))*Mi,tt=it*je((he?.pull??.45)/.42);(qn||un||gn)&&(Xt=0,Yt=0);let Ke=me(1,Math.ceil(Ae*120)),Ve=Ae/Ke;for(let zn=0;zn<Ke;zn++){let Pi=tt>.08;Yt+=((tt-Xt)*(Pi?714:1670)-Yt*(Pi?43:32))*Ve,Xt+=Yt*Ve}let Nn=qe(1,me(-.19,Xt));Nt.value=yr?0:Nn,yr?Et.set(0,.1,.152-.409*Nn).applyQuaternion(bt.quaternion).add(bt.position):Et.set(.018,.04,-.189-.127*Nn).applyQuaternion(bt.quaternion).add(bt.position).lerp(Jt[1].hand.position,it);for(let zn=0;zn<2;zn++){let Pi=U[zn];yr?oe.set((zn?1:-1)*.46,.1,.17).applyQuaternion(bt.quaternion).add(bt.position):oe.set(0,(zn?1:-1)*(.759-.037*Nn),-.189-.127*Nn).applyQuaternion(bt.quaternion).add(bt.position),Pi.position.copy(Et),ie.subVectors(oe,Et),Pi.scale.y=ie.length(),Pi.quaternion.setFromUnitVectors(Jl,ie.normalize())}if(st.visible=Oa?ci>.118&&Je<Ha:Nc||Po==="trap"||he?.free26?!1:he?ve>.161&&(he.arrow26??Te<he.hit):Mi>.12&&r0<.49&&(!Zh||Te<.49||Te>.619),st.visible){st.scale.z=yr?.64:1,yr?At.set(0,.1,.55).applyQuaternion(bt.quaternion).add(bt.position):At.set(.034,.042,0).applyQuaternion(bt.quaternion).add(bt.position);let zn=Oa||yr?0:he?.reach||0;if(zn>0?(Te<he.hit*.187&&(st.visible=!1),st.position.copy(Jt[1].hand.position)):st.position.copy(Et),oe.subVectors(At,st.position).normalize(),zn>0){let Pi=wt(zn*_e);ie.set(-.352,-.51,.09).applyQuaternion(ke.quaternion).applyQuaternion(nt.quaternion),ie.x+=Pi*.85,ie.z+=Pi*.64,oe.lerp(ie.normalize(),zn).normalize()}st.quaternion.setFromUnitVectors(ie.set(0,0,1),oe)}}if(bt.visible=!gn&&!(s&&xi&&Te>.49&&Te<.736),o&&Ne===0&&(le[0].rotation.z=.76*Le+(Uc?Vn*zt(Je):0)),z&&(z.visible=!gn&&(!$.twoHand||Zi&&a&&Zi.id!==3)),l&&!$.skipFace&&ce(J,Jt,Le,pe,Lt,fs,te,xe,A.waist),a&&(bt.scale.set(.756,.769,$.twoHand&&!ca?1.19:1),ca&&Is===2&&(z.visible=!0),B(ca&&Is===0)),a&&(Ni||Pn))for(let it of He)it.visible=!1;else a&&(He[0].visible=(sr.get("weapon")?.signature?.split("-")[3]|0)>=10);if(!l&&($.disarmed>0||$i>.151)&&(bt.visible=!1),f)for(let it=0;it<3;it++)fn[it].visible=(Be?Be[it]>0:vr<=it)&&!(it===2&&$.disarmed>0),ir[it].visible=(Be?Be[it]>0:vr===it)&&$.plates?.[it]<.56;if(J0){let it=Jt[1];z.position.copy(it.fore.position).lerp(it.hand.position,.24),z.position.x+=.109,z.quaternion.copy(nt.quaternion),z.rotateY(1.34),z.rotateZ(.22)}if(he?.grip28&&z){let it=he.grip28,tt=Jt[1];At.copy(tt.fore.position).lerp(tt.hand.position,.37),At.x+=.151,z.position.lerp(At,it),z.quaternion.slerp(nt.quaternion,it),z.rotateY(1.33*it)}zc&&(bt.visible=!1),at&&(at.visible=Nc,Nc&&(at.position.copy(bt.position),at.quaternion.copy(bt.quaternion),bt.visible=!1)),D&&(D.visible=!gn),U&&(U[0].visible=U[1].visible=!gn&&!Nc);for(let it=0;it<Z.length;it++)Z[it].visible=(it===3?0:it)<Xn&&!(Ni&&it===0)&&!(a&&it===1)&&!(Pn&&(it===0||it===3));if(un>.22)for(let it of[bt,z,D,st,at,M,...U||[]])it&&(it.visible=!1);if(we&&!$.skipFace&&(we($,Ae,qn,pe,Lt,pp,te),Z[2]&&!ot.castShadow&&(Z[2].visible=!1)),ee){let it=$.armor38,tt=$.intent38;if(ee.visible=it?.shield>0&&!$.broken18&&$.huntRole!=="shield",ee.visible){let Ke=Jt[1].hand;ee.position.copy(Ke.position),ee.position.z+=.049,ee.rotation.set(.111+.67*te,-.29+nt.rotation.y*.56,.117+nt.rotation.z,"YXZ"),ee.scale.setScalar(.93+.141*(it.shield/it.cap||0))}rt.visible=tt==="spear"&&bt.visible,rt.visible&&(rt.position.copy(bt.position),rt.quaternion.copy(bt.quaternion),bt.visible=!1),Jt[1].shoulder.visible=it?.shoulder!==0}if(yn&&yn.tick($,Ae,qn,ve,te,Ar*(1-un)*(1-Js),Vo,Xc,Yc),l&&yn&&Qe<2&&he&&$.stroke&&ve&&!Zi&&!te&&!gn)for(let{b:it,num:tt,s:Ke}of Z0){let Ve=Te-he.hit-.014*tt,Nn=ve*wt(_e*je((Ve+.027)/.218))**2,zn=ve*wt(_e*je((Ve+.236)/.236))**2;o&&Ke>0?(it.rotation.y+=.078*(tt-2)*Nn,it.rotation.z+=.225*Nn-.192*zn):r&&Ke>0?(it.rotation.z+=tt<=2?.317*Nn-.219*zn:-.15*Nn,it.rotation.y+=.052*Nn*(tt-2)):a?it.rotation.z-=.131*zn+.076*Nn:s&&(it.rotation.z-=.149*(Ke<0?zn:Nn))}if(d&&bt.scale.set($.loot28?1.29:1,$.loot28?1.28:1,$.loot28?1.19:1),Ps){let it=Ps.value;if(gi?(it.setHex(D3[t][$.stance28]),it.multiplyScalar((.213+.125*Ti+.389*gi.catch28+1.23*ve+.439*ln+.271*Me)*(1-te))):d&&$.loot28?it.setRGB(.833,.191,.056):it.setRGB(0,0,0),l1){let tt=ye==="cast"||ye==="roar";it.r+=l1*(tt?.7:2.33),it.g+=l1*(tt?.85:.56),it.b+=l1*(tt?2.36:.077)}else if(l&&$.stroke?.perfect46){let tt=zt(je(cs/.123))*zt(je((1-cs)/.38));it.r+=.5*tt,it.g+=1.38*tt,it.b+=1.28*tt}}_.userData.pulse.value=(.93+.18*wt(Le*3+q))*(1+1.31*lo+(Uc?.99:.19)*ve)*(1+qe(Xn,3)*.295+xi*.8+ci*(.54+Do)),_.emissive.setRGB(In*1.64+.108*lo,In*.43+.019*lo,In*.239),_.color.setHex(Vc?8638207:$.veil>0?6703752:16777215),Vc&&_.emissive.addScalar(.083),$.veil>0&&(_.emissive.b+=.106),$.mirror>0&&(_.emissive.g+=.054,_.emissive.b+=.093),hs&&(co==="heal"?(_.emissive.g+=.212*hs,_.emissive.b+=.118*hs):(_.emissive.r+=.212*hs,_.emissive.g+=.092*hs))}Lc({time:0},1/60);let Y0=w.getObjectByName("ValdorSkin20")?.skeleton?.bones||[],Z0=Y0.filter($=>$.name.startsWith("VD_Digit")).map($=>({b:$,num:+$.name.at(-1),s:$.name.at(-2)==="L"?-1:1})),rr=[w,J,nt,ot,bt,D,z,Vt,It,...Qt,...Jt.flatMap($=>[$.upper,$.fore,$.thigh,$.shin,$.hand,$.foot,$.shoulder]),...Y0.filter($=>!$.name.startsWith("VD_Digit"))].filter(Boolean);return{root:x,parts74:b,update:Lc,joints52:rr,tip:ne,grip:ct,freeHand28:Jt[1].hand,tip2:_t,grip2:pt,arrow:st,equip:oa,detachable:fn,inner:Ui,helmet26:f?ot:null,stain26:Bt}}var ep=new Uint32Array(1001);for(let n=1;n<1e3;n++){let t=Math.max(0,n-99);ep[n+1]=ep[n]+100+6*t+Math.floor(t*t/36)}var gM=ep[1e3];var P_=["knight","ranger","arcane","shade"],J4=["\u0420\u044D\u0439\u0432\u0435\u043D","\u041B\u0438\u043E\u0440","\u0421\u0430\u0439\u0440\u0435\u043D","\u041A\u0430\u044D\u043B\u044C","\u0410\u0441\u0442\u0430","\u041E\u0440\u0438\u043D","\u041C\u0438\u0440\u0440\u0430","\u0422\u0430\u0440\u0435\u043D","\u0411\u0440\u0430\u043D\u043D","\u0412\u0435\u044F","\u042D\u043B\u0438\u043E\u043D","\u041D\u0438\u0440\u0430"];var $4=["weapon","helm","chest","gloves","boots","cape"];var K4=(n,t)=>{let e=ch(t,n);return e?4+e.index:Math.max(0,P_.indexOf(n))};var q4=n=>n>=8?"guild78":n>=4?"guild71":"roster60";var Lh=["#ffcc6d","#bbdffc","#ef9d71"],Dh=[.5,.191,.809],np=n=>typeof matchMedia=="function"&&matchMedia(n).matches,I_=`
.podium77{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:size;background:linear-gradient(180deg,#071924,#132f39 68%,#08151d)}
.podium77>*{box-sizing:border-box;position:absolute;inset:0;pointer-events:none}
.podium77.solo79{height:110%;width:210%;left:-55%}
.podium77.solo79 .p77-wrap[data-free],.podium77.solo79 .p77-wrap .p77-name{display:none}
.podium77.solo79 .p77-wrap .p77-pick{pointer-events:none}
.podium77 .p77-back{width:100%;height:100%;pointer-events:none;display:block}
.podium77 .p77-wrap{inset:auto;top:0;bottom:0;width:30%;transform:translateX(-50%);z-index:2;display:grid;place-items:center;pointer-events:none}
#hall71 .podium77 .p77-wrap button.p77-pick:hover{background:none;filter:none}
#hall71 .podium77 .p77-wrap button.p77-pick,.podium77 .p77-wrap .p77-pick{font:700 clamp(10px,1.58cqw,17px)/1.2 var(--serif,Georgia),serif;text-shadow:0 2px 3px #010102;text-align:center;letter-spacing:normal;color:var(--tone);position:absolute;display:flex;align-items:center;justify-content:center;bottom:0;left:0;top:0;right:0;width:100%;height:100%;padding:0;border:0;background:none;min-height:0;min-width:0;box-shadow:none;outline-offset:-3px;pointer-events:auto;cursor:pointer;touch-action:manipulation}
.podium77 .p77-pick:focus-visible{outline:2px solid var(--tone)}
.podium77 .p77-wrap .p77-name{display:flex;align-items:center;justify-content:center;gap:clamp(4px,.9cqw,12px);box-sizing:border-box;min-width:0;position:absolute;bottom:3%;height:15.5%;left:0;right:0;white-space:nowrap;line-height:1.04;background:linear-gradient(90deg,transparent,#06121cf8 14% 86%,transparent);transition:filter .25s,transform .25s}
.podium77 .p77-name:before,.podium77 .p77-name:after{content:'';position:absolute;inset:0 0 auto;height:1px;background:linear-gradient(90deg,transparent,var(--tone),transparent);opacity:.69}
.podium77 .p77-name:after{inset:auto 0 0;opacity:.36}
.podium77 .p77-wrap .p77-name b{display:block;color:#ffefcf;min-width:0;max-width:71%;overflow:hidden;text-overflow:ellipsis;font:inherit}
.podium77 .p77-wrap .p77-name svg{display:block;position:static;flex:0 0 auto;width:auto;height:81%;max-width:20%;color:var(--tone);filter:drop-shadow(0 1px 5px #0009)}
.podium77 .p77-pick:is(:hover,:focus-visible) .p77-name{filter:brightness(1.25);transform:translateY(-2px)}
.podium77 .p77-wrap .p77-ghost{top:36%;position:absolute;color:var(--tone);font:500 clamp(20px,12cqh,39px)/1 Georgia,serif;opacity:.72}
.podium77 .p77-wrap[data-free] .p77-pick{cursor:default;pointer-events:none}
.podium77 .p77-wrap[data-free] .p77-name b{color:#c7cfcd;font-weight:400}
.podium77 .p77-portrait{display:block;position:absolute;top:12%;height:55%;aspect-ratio:.86;max-width:85%;background-size:407% auto;background-repeat:no-repeat;box-shadow:0 0 0 4px #08121bb0,0 0 0 5px var(--tone),0 0 35px #0f202af0;border:1px solid var(--tone);border-radius:52% 52% 8px 8px;opacity:1;transition:opacity .32s}
.podium77 .p77-stage{pointer-events:none;position:absolute;inset:0;width:100%;height:100%;display:block;transition:opacity .38s;opacity:0}
.podium77[data-live] .p77-stage{opacity:1}
.podium77[data-live] .p77-portrait{opacity:0}
@media(prefers-reduced-motion:reduce){.podium77 *{transition:none!important}}
`;function L_(n){return'<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M22 1 36 7 39 22 32 34 22 42 12 34 5 22 8 7Z" stroke="currentColor" fill="#15242a"/><path d="M22 4 34 9 36 21 30 32 22 38 14 32 8 21 10 9Z" stroke="currentColor" opacity=".5" fill="none"/><path d="m3 16 6 9-5-3 7 8-7-2 12 10M41 16l-6 9 5-3-7 8 7-2-12 10" fill="currentColor"/><text x="22" y="29" font-family="Georgia,serif" text-anchor="middle" fill="currentColor" font-size="24">'+n+"</text></svg>"}function D_(n,t,e,i){let s=n.getContext("2d");if(!s)return;let r=Math.min(2,Math.max(1,window.devicePixelRatio||1),Math.sqrt(77e4/(t*e)));n.width=Math.round(t*r),n.height=Math.round(e*r),s.setTransform(n.width/t,0,0,n.height/e,0,0);let o=Math.PI;function a(d,p,g=!1,b=1){s.beginPath(),d.forEach(([v,m])=>s.lineTo(v,m)),g?(s.fillStyle=p,s.fill()):(s.strokeStyle=p,s.lineWidth=b,s.stroke())}function c(d,p,g,b){let v=s.createRadialGradient(d,p,0,d,p,g);v.addColorStop(0,b),v.addColorStop(1,b.slice(0,7)+"00"),s.fillStyle=v,s.fillRect(d-g,p-g,g*2,g*2)}let l=127,h=()=>(l=Math.imul(l,1664525)+1013904223>>>0)/4294967296;for(let d=0;d<3;d++){let p=Dh[d]*t,g=(d?.41:.304)*e,b=Lh[d],v=d===0?"#a56d29":d===1?"#5086ae":"#a44f35",m=Math.min(.13*t,e*.38);s.save(),s.translate(p,0);let x=s.createLinearGradient(-m,0,m,0);["#15232b","#20383b","#0c1a21","#274049","#16242c"].forEach((_,A)=>x.addColorStop(A/4,_));let w=Math.min(.074*t,e*.175);a([[-w,0],[-w,.546*e],[0,.663*e],[w,.546*e],[w,0]],x,!0);for(let _ of[-1,1])a([[_*w*.87,0],[_*w*.87,.53*e],[0,.627*e]],b+"50"),a([[_*w,0],[_*w,.546*e],[0,.663*e]],b+"9a");s.globalAlpha=i[d]?1:.34,c(0,g,m*1.52,v+"dd"),c(0,g,m,b+"7a");for(let _ of[1,.93,.82])s.beginPath(),s.arc(0,g,m*_,0,o*2),s.strokeStyle=b+(_===.93?"aa":"60"),s.lineWidth=_===.93?1.4:.75,s.stroke();for(let _=0;_<64;_++){let A=_*o/32,E=Math.cos(A),M=Math.sin(A),L=_%8===0?1.23:_%4===0?1.09:1;a([[E*.87*m,g+M*.87*m],[E*L*m,g+M*L*m]],b+"80",!1,_%4===0?1.3:.85),_%8===0&&(s.save(),s.translate(0,g),s.rotate(A),a([[m*.82,0],[m,.019*e],[m*1.2,0],[m,-.019*e]],b+"c0",!0),s.restore())}s.restore()}for(let d=0;d<4;d++){let p=(.036+.309*d)*t,g=Math.min(.038*t,.098*e);s.save(),s.translate(p,0);for(let v of[-1,1]){let m=p+v*.153*t;s.beginPath(),s.moveTo(v*g*.64,e*.28),s.quadraticCurveTo(v*g*.64,e*.084,m-p,-e*.23),s.strokeStyle="#0a161de8",s.lineWidth=.065*e,s.stroke(),s.strokeStyle="#e7b87455",s.lineWidth=1,s.stroke()}let b=s.createLinearGradient(-g,0,g,0);["#09151b","#765e3e","#273438","#0d1920","#2b3c3e","#15242b","#765e3e","#09151b"].forEach((v,m)=>b.addColorStop(m/7,v));for(let[v,m,x]of[[0,.1,.79],[.095,.045,1],[.14,.033,.85],[.166,.032,.79],[.198,.45,.69],[.63,.036,.78],[.66,.15,.96]])s.fillStyle=b,s.fillRect(-g*x,e*v,g*x*2,e*m),s.fillStyle="#ddab6766",s.fillRect(-g*x,e*v,g*x*2,1.1);for(let v of[-1,1])a([[v*g*.49,e*.24],[v*g*.49,e*.603]],"#dee3bd38");s.restore()}let f=s.createLinearGradient(0,.61*e,0,e);f.addColorStop(0,"#0c182200"),f.addColorStop(.38,"#0d202add"),f.addColorStop(1,"#040c12"),s.fillStyle=f,s.fillRect(0,e*.61,t,e*.4);for(let d=0;d<32;d++)a([[t/2+(d-16)*t*.024,e*.763],[t/2+(d-16)*t*.12,e]],"#b2d8e819");for(let d=0;d<3;d++){let p=t*Dh[d];c(p,.65*e,e*.42,Lh[d]+"36"),s.save(),s.translate(p,e*.85),s.scale(1,.125),c(0,0,.184*t,"#000000dd"),s.restore()}for(let d=0;d<175;d++){let p=h()*t,g=h()*e*.88,b=h()**3*e*.004+.18;s.fillStyle=h()<.66?"#ffe4a3aa":"#d7efff77",s.beginPath(),s.arc(p,g,b,0,o*2),s.fill(),d%9===0&&c(p,g,e*.018,"#ffb04566")}}function Q4(n){return new Ur({side:Vi,vertexShader:`
    attribute vec3 color;
    attribute vec3 finish;
    varying vec3 pigment;
    void main(){
     vec3 n=normalize(normalMatrix*normal);
     vec3 key=normalize(vec3(-.57,.82,.59));
     vec3 sky=vec3(.69,.86,1.)*max(0.,dot(n,normalize(vec3(.64,.74,-.55))));
     float spec=pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),26.);
     float rim=pow(clamp(1.-abs(n.z),0.,1.),2.7);
     vec3 shade=vec3(.37,.43,.55)+.23*n.y+1.12*sky
        +vec3(1.48,1.26,.99)*max(0.,dot(n,key))+.18*max(0.,n.z);
     float steel=clamp(finish.x,0.,1.);
     pigment=color*shade+spec*(.036+steel)*vec3(1.35,1.25,1.12)
        +(.17+steel*.54)*rim*mix(vec3(1.,.55,.23),vec3(.56,.82,1.),smoothstep(-.4,.4,n.x));
     ${n?"pigment+=color*.1;":"pigment+=min(finish.z,1.6)*color;"}
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    varying vec3 pigment;
    void main(){
     gl_FragColor=vec4(pigment/(.96+.36*pigment),1.);
     #include <colorspace_fragment>
    }`})}function U_(n){let t={};for(let e=0;e<6;e++){let i=n.profile73?.gear?.[e];if(!Array.isArray(i))continue;let[s,r,o,a,c,l,h]=i,f=$4[e];t[f]={slot:f,role:n.role,region:s,rarity:r,variant:o,level:a,plus:c,unique43:l,seal30:h}}return t}function N_(n,t,e){let i=new ze(Lh[t]),s=new ze(4481396),r=new ze(1386549),o=[[.05,1],[.05,1.04],[.103,1.04],[.117,.99],[.145,.98],[.15,.948],[.192,.935],[.198,.944],[.219,.944],[.222,.899],[.233,.899],[.234,.756],[.234,.739],[.235,.01]],a=[r,s,i,r,s,r,i,s,i,r,s,i,r],c=[],l=[],h=[];function f(g,b,v,m){c.push(g*.79,b-.235,v*.79),l.push(m.r,m.g,m.b),h.push(m===i?.88:.082,.64,0)}function d(g,b,v){f(Math.sin(g)*b[1],b[0],Math.cos(g)*b[1],v)}for(let g=0;g<48;g++){let b=g*Math.PI/24,v=b+Math.PI/24;for(let m=0;m<a.length;m++){let x=a[m],w=o[m],_=o[m+1];d(b,w,x),d(v,w,x),d(v,_,x),d(v,_,x),d(b,_,x),d(b,w,x)}if(g%2===0){let m=.965*Math.cos(b),x=.965*Math.sin(b),w=.024*Math.cos(b),_=.024*Math.sin(b);f(x-w,.17,m+_,i),f(x+w,.17,m-_,i),f(x,.192,m,i),f(x+w,.17,m-_,i),f(x-w,.17,m+_,i),f(x,.145,m,i)}}let p=new ii;for(let[g,b]of[["position",c],["color",l],["finish",h]])p.setAttribute(g,new rn(b,3));p.computeVertexNormals(),n.add(new Cn(p,e))}function z_(){let n=document.createElement("canvas");n.width=n.height=96;let t=n.getContext("2d"),e=t.createRadialGradient(48,48,3,48,48,48);return e.addColorStop(0,"#000000fc"),e.addColorStop(.6,"#010510aa"),e.addColorStop(1,"#00000000"),t.fillStyle=e,t.fillRect(0,0,96,96),new Dr({transparent:!0,map:new Sl(n),depthWrite:!1})}function F_(n,t,e){let i=new nh({canvas:n,alpha:!0,antialias:!0,powerPreference:"low-power"}),s=new ih,r=new w0(-4,4,2,-2,.1,30),o=Q4(!1),a=Q4(!0),c=z_(),l=[],h=[],f=[],d=new Set,p=new Set([o,a,c]),g=new Map;function b(E){let M=g.get(E);if(!M){M=new ii,M.setIndex(E.index);for(let[L,F]of Object.entries(E.attributes))M.setAttribute(L,F);g.set(E,M)}return M}let v=np("(pointer:coarse)");r.position.set(0,2.1,10),r.lookAt(0,0,0);for(let E=0;E<3;E++){let M=new ms;if(s.add(M),l.push(M),N_(M,E,o),!t[E])continue;let L=new Cn(new bl(1.18,.87),c);L.rotation.x=-Math.PI*.5,L.position.y=.006,M.add(L)}let m=[.66,.745,.745];function x(E,M){let L=Math.min(Math.max(1.32,window.devicePixelRatio||1),2,Math.sqrt((v?34e4:71e4)/(E*M)));i.setSize(Math.round(E*L),Math.round(M*L),!1);let F=E/M,u=3.19,y=F*u;r.left=-y/2,r.right=y/2,r.top=u/2,r.bottom=-u/2,r.updateProjectionMatrix();for(let C=0;C<3;C++){let S=l[C];S.position.set((Dh[C]-.5)*y,(.5-m[C])*u,0),S.children[0].scale.x=Math.min(1.68,F*.491),S.children[0].scale.z=.82,S.children[0].scale.y=C?1:3.66,h[C]&&h[C].rig.root.scale.setScalar(h[C].base*Math.min(1,F/1.94))}}function w(E){let M=t[E];if(!M)return;let L=U_(M),F=j4("hero",M.role,!1,{id:M.champion,index:E,helmet:!!L.helm});F.equip(L);let u=F.root;l[E].add(u);let y={act:"idle",time:E*2.7,distance28:v?9:5,tier:0,speed:0,x:0,z:0};F.update(y,1/40),Object.values(F.parts74).forEach(S=>d.add(S)),u.traverse(S=>{if(!(!S.isMesh||!S.material.visible)&&(p.add(S.material),S.geometry.attributes.finish&&S.geometry.attributes.color)){let P=["portrait","eyelids-lips"].includes(S.name),N=S.geometry;f.push([S,S.material,P?a:o,N,d.has(N)?b(N):N])}});let C=(E?.918:.95)*(M.role==="arcane"?.94:M.role==="shade"?L.helm?1.03:1.09:1);h[E]={rig:F,base:C,state:y,phase:E*2.7,angle:E===1?.36:E===2?-.35:M.role==="knight"?.16:-.12}}function _(E,M,L){for(let F=0;F<h.length;F++){let u=h[F];if(!u)continue;let y=u.rig.root,C=u.phase+E;u.state.time=C,u.point=(u.point||0)+((L===F?1:0)-(u.point||0))*(1-Math.exp(-7*M)),y.rotation.y=e?u.angle+.48*C:u.angle*(1-u.point*.8)+.052*Math.sin(C*.8)+u.point*.35*Math.sin(E*1.52),u.rig.update(u.state,M)}for(let[F,,u,,y]of f)F.material=u,F.geometry=y;try{i.render(s,r)}finally{for(let[F,u,,y]of f)F.material=u,F.geometry=y}}function A(){let E=new Set(g.values());s.traverse(M=>{M.geometry&&!d.has(M.geometry)&&E.add(M.geometry)});for(let M of E)M.dispose();for(let M of p)M.map?.dispose(),M.dispose();s.clear(),i.dispose(),i.forceContextLoss()}return{actor:w,resize:x,draw:_,dispose:A}}function EM(n,t,e,i=!1){let s=t.slice(0,3),r=document.createElement("div");r.className=i?"podium77 solo79":"podium77",r.innerHTML="<style>"+I_+'</style><canvas class="p77-back" aria-hidden="true"></canvas><canvas class="p77-stage" aria-hidden="true"></canvas>';let[o,a]=r.querySelectorAll("canvas"),c=-1;for(let u of[1,0,2]){let y=s[u],C=document.createElement("div");C.className="p77-wrap",C.style.left=Dh[u]*100+"%",C.style.setProperty("--tone",Lh[u]),y||(C.dataset.free="");let S=document.createElement(y?"button":"div");if(S.className="p77-pick",y){let N=K4(y.role,y.champion);S.type="button",S.title=(i?"":u+1+" \u043C\u0435\u0441\u0442\u043E \xB7 ")+y.name+" \xB7 "+J4[N]+" \xB7 \u0423\u0440. "+y.level,S.setAttribute("aria-label",S.title);let k=document.createElement("span");k.className="p77-portrait",k.style.backgroundImage="var(--"+q4(N)+")",k.style.backgroundPosition=N%4*100/3+"% 27%",S.append(k),i?(S.disabled=!0,S.style.opacity=1):S.onclick=()=>e?.(y),S.onpointerenter=S.onfocus=()=>c=u,S.onpointerleave=S.onblur=()=>c=-1}else{let N=document.createElement("span");N.className="p77-ghost",N.ariaHidden="true",N.textContent=["I","II","III"][u],S.append(N)}let P=document.createElement("div");P.className="p77-name",P.innerHTML=L_(u+1)+"<b></b>",P.lastElementChild.textContent=y?y.name:"\u0421\u0432\u043E\u0431\u043E\u0434\u043D\u043E",S.append(P),C.append(S),r.append(C)}n.replaceChildren(r);let l=np("(prefers-reduced-motion: reduce)"),h=1e3/(np("(pointer:coarse)")?14:24),f=null,d=0,p=0,g=0,b=!0,v=!0,m=!1,x=0,w=()=>{!m&&!d&&b&&!document.hidden&&(d=requestAnimationFrame(M))};function _(){m=!0,cancelAnimationFrame(d),d=0,F?.disconnect(),L?.disconnect(),window.removeEventListener("resize",E),document.removeEventListener("visibilitychange",w),a.removeEventListener("webglcontextlost",A),f?.dispose(),f=null}function A(){delete r.dataset.live,_()}function E(){v=!0,w()}function M(u){if(d=0,!b||document.hidden||m)return;if(!n.contains(r)){_();return}let y=r.clientWidth,C=r.clientHeight;if(!(!y||!C))try{if(v&&(D_(o,y,C,s),v=!1,f?.resize(y,C)),!s.length)return;if(!f){if(!a.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power"}))return;f=F_(a,s,i)}if(x<3){f.actor(x++),x===s.length&&(x=3,f.resize(y,C)),w();return}if(!p||u-p>=h-1||l){let S=p?Math.min(.075,(u-p)/1e3):.025;p=u,g+=S,f.draw(g,S,c),r.hasAttribute("data-live")||(r.dataset.live="")}l||w()}catch(S){console.warn("\u0417\u0430\u043B \u0441\u043B\u0430\u0432\u044B \xB7 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u044B \u043F\u043E\u0440\u0442\u0440\u0435\u0442\u044B",S),A()}}let L=typeof ResizeObserver=="function"?new ResizeObserver(E):null,F=typeof IntersectionObserver=="function"?new IntersectionObserver(u=>{b=!!u[u.length-1]?.isIntersecting,b&&(p=0,w())}):null;return a.addEventListener("webglcontextlost",A),document.addEventListener("visibilitychange",w),window.addEventListener("resize",E),L?.observe(r),F?.observe(r),w(),()=>{_(),r.remove()}}export{EM as mountPodium77};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
