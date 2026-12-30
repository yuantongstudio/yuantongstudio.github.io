(()=>{var Mu=Object.defineProperty;var Su=(i,t)=>{for(var e in t)Mu(i,e,{get:t[e],enumerable:!0})};var C={};Su(C,{BoxGeometry:()=>ns,BufferAttribute:()=>An,BufferGeometry:()=>cn,CanvasTexture:()=>Oa,CatmullRomCurve3:()=>br,CircleGeometry:()=>Wa,Color:()=>Te,CurvePath:()=>Dr,CustomBlending:()=>Pl,CylinderGeometry:()=>Xa,DirectionalLight:()=>Qa,Euler:()=>On,ExtrudeGeometry:()=>qa,Float32BufferAttribute:()=>Re,FrontSide:()=>ei,Group:()=>Ci,LatheGeometry:()=>Ga,LineCurve3:()=>Pr,LinearFilter:()=>Ln,Matrix3:()=>ge,Mesh:()=>yn,MeshBasicMaterial:()=>Ns,MeshPhysicalMaterial:()=>Ws,MeshStandardMaterial:()=>ss,NeutralToneMapping:()=>Tl,OneFactor:()=>Dl,OneMinusSrcAlphaFactor:()=>vr,PCFShadowMap:()=>eo,PMREMGenerator:()=>ks,Path:()=>Vs,PerspectiveCamera:()=>xn,PlaneGeometry:()=>zs,Quaternion:()=>ni,Raycaster:()=>to,RepeatWrapping:()=>_r,SRGBColorSpace:()=>Dn,Scene:()=>La,ShaderChunk:()=>be,ShaderMaterial:()=>Un,ShadowMaterial:()=>Ja,Shape:()=>Gs,ShapeGeometry:()=>Ya,SphereGeometry:()=>ja,TorusGeometry:()=>Za,TubeGeometry:()=>$a,Vector2:()=>Ct,Vector3:()=>W,Vector4:()=>je,WebGLRenderTarget:()=>Zn,WebGLRenderer:()=>Ia});var bl="170";var bu=0,Ql=1,Pu=2;var eo=1,Du=2,di=3,ei=0,Tn=1,Ai=2,Bi=0,Es=1,th=2,eh=3,nh=4,Pl=5,Zi=100,Tu=101,Eu=102,Hu=103,Cu=104,Bu=200,Dl=201,Ru=202,Iu=203,ac=204,vr=205,Lu=206,Ou=207,Uu=208,Nu=209,Fu=210,zu=211,ku=212,Vu=213,Gu=214,oc=0,cc=1,lc=2,Rs=3,hc=4,fc=5,uc=6,dc=7,cf=0,Wu=1,Xu=2,Ri=0,qu=1,Yu=2,ju=3,Zu=4,$u=5,Ju=6,Tl=7;var lf=300,Is=301,Ls=302,pc=303,Ac=304,no=306,_r=1e3,Ki=1001,mc=1002,jn=1003,Ku=1004;var qr=1005;var Ln=1006,Po=1007;var Qi=1008;var _i=1009,hf=1010,ff=1011,wr=1012,El=1013,ts=1014,mi=1015,Cr=1016,Hl=1017,Cl=1018,Os=1020,uf=35902,df=1021,pf=1022,Yn=1023,Af=1024,mf=1025,Hs=1026,Us=1027,gf=1028,Bl=1029,vf=1030,Rl=1031;var Il=1033,ga=33776,va=33777,_a=33778,wa=33779,gc=35840,vc=35841,_c=35842,wc=35843,xc=36196,yc=37492,Mc=37496,Sc=37808,bc=37809,Pc=37810,Dc=37811,Tc=37812,Ec=37813,Hc=37814,Cc=37815,Bc=37816,Rc=37817,Ic=37818,Lc=37819,Oc=37820,Uc=37821,xa=36492,Nc=36494,Fc=36495,_f=36283,zc=36284,kc=36285,Vc=36286;var ya=2300,Gc=2301,Do=2302,ih=2400,sh=2401,rh=2402;var Qu=3200,td=3201;var wf=0,ed=1,Hi="",Dn="srgb",qs="srgb-linear",io="linear",Ge="srgb";var ds=7680;var ah=519,nd=512,id=513,sd=514,xf=515,rd=516,ad=517,od=518,cd=519,oh=35044;var ch="300 es",gi=2e3,Ma=2001,Li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var To=Math.PI/180,Wc=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function dn(i,t,e){return Math.max(t,Math.min(e,i))}function ld(i,t){return(i%t+t)%t}function Eo(i,t,e){return(1-e)*i+e*t}function cr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ct=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ge=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],d=n[5],A=n[8],g=s[0],m=s[3],p=s[6],x=s[1],_=s[4],v=s[7],N=s[2],D=s[5],B=s[8];return r[0]=a*g+o*x+c*N,r[3]=a*m+o*_+c*D,r[6]=a*p+o*v+c*B,r[1]=l*g+h*x+f*N,r[4]=l*m+h*_+f*D,r[7]=l*p+h*v+f*B,r[2]=u*g+d*x+A*N,r[5]=u*m+d*_+A*D,r[8]=u*p+d*v+A*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=h*a-o*l,u=o*c-h*r,d=l*r-a*c,A=e*f+n*u+s*d;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/A;return t[0]=f*g,t[1]=(s*l-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*c)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ho.makeScale(t,e)),this}rotate(t){return this.premultiply(Ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ho=new ge;function yf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hd(){let i=Sa("canvas");return i.style.display="block",i}var lh={};function dr(i){i in lh||(lh[i]=!0,console.warn(i))}function fd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ud(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function dd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Le={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ge&&(i.r=vi(i.r),i.g=vi(i.g),i.b=vi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ge&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?io:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],fh=[.2126,.7152,.0722],uh=[.3127,.329],dh=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Le.define({[qs]:{primaries:hh,whitePoint:uh,transfer:io,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:fh,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:hh,whitePoint:uh,transfer:Ge,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:fh,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}});var ps,Xc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=Sa("canvas")),ps.width=t.width,ps.height=t.height;let n=ps.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Sa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(vi(e[n]/255)*255):e[n]=vi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,ba=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Co(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ad=0,Bn=class i extends Li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ki,s=Ki,r=Ln,a=Qi,o=Yn,c=_i,l=i.DEFAULT_ANISOTROPY,h=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ys(),this.name="",this.source=new ba(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ct(0,0),this.repeat=new Ct(1,1),this.center=new Ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _r:t.x=t.x-Math.floor(t.x);break;case Ki:t.x=t.x<0?0:1;break;case mc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _r:t.y=t.y-Math.floor(t.y);break;case Ki:t.y=t.y<0?0:1;break;case mc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=lf;Bn.DEFAULT_ANISOTROPY=1;var je=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],f=c[8],u=c[1],d=c[5],A=c[9],g=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(A-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(A+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(l+1)/2,v=(d+1)/2,N=(p+1)/2,D=(h+u)/4,B=(f+g)/4,F=(A+m)/4;return _>v&&_>N?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=D/n,r=B/n):v>N?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=D/s,r=F/s):N<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(N),n=B/r,s=F/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-A)*(m-A)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-A)/x,this.y=(f-g)/x,this.z=(u-h)/x,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},qc=class extends Li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ba(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends qc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pa=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yc=class extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=jn,this.minFilter=jn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],A=r[a+2],g=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=A,t[e+3]=g;return}if(f!==g||c!==u||l!==d||h!==A){let m=1-o,p=c*u+l*d+h*A+f*g,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let N=Math.sqrt(_),D=Math.atan2(N,p*x);m=Math.sin(m*D)/N,o=Math.sin(o*D)/N}let v=o*x;if(c=c*m+u*v,l=l*m+d*v,h=h*m+A*v,f=f*m+g*v,m===1-o){let N=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=N,l*=N,h*=N,f*=N}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],A=r[a+3];return t[e]=o*A+h*f+c*d-l*u,t[e+1]=c*A+h*u+l*f-o*d,t[e+2]=l*A+h*d+o*u-c*f,t[e+3]=h*A-o*f-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),d=c(s/2),A=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*d*A,this._y=l*d*f-u*h*A,this._z=l*h*A+u*d*f,this._w=l*h*f-u*d*A;break;case"YXZ":this._x=u*h*f+l*d*A,this._y=l*d*f-u*h*A,this._z=l*h*A-u*d*f,this._w=l*h*f+u*d*A;break;case"ZXY":this._x=u*h*f-l*d*A,this._y=l*d*f+u*h*A,this._z=l*h*A+u*d*f,this._w=l*h*f-u*d*A;break;case"ZYX":this._x=u*h*f-l*d*A,this._y=l*d*f+u*h*A,this._z=l*h*A-u*d*f,this._w=l*h*f+u*d*A;break;case"YZX":this._x=u*h*f+l*d*A,this._y=l*d*f+u*h*A,this._z=l*h*A-u*d*f,this._w=l*h*f-u*d*A;break;case"XZY":this._x=u*h*f-l*d*A,this._y=l*d*f-u*h*A,this._z=l*h*A+u*d*f,this._w=l*h*f+u*d*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),f=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ah.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ah.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bo=new W,Ah=new ni,es=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yr.copy(n.boundingBox)),Yr.applyMatrix4(t.matrixWorld),this.union(Yr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(lr),jr.subVectors(this.max,lr),As.subVectors(t.a,lr),ms.subVectors(t.b,lr),gs.subVectors(t.c,lr),Si.subVectors(ms,As),bi.subVectors(gs,ms),Vi.subVectors(As,gs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-Vi.z,Vi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,Vi.z,0,-Vi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-Vi.y,Vi.x,0];return!Ro(e,As,ms,gs,jr)||(e=[1,0,0,0,1,0,0,0,1],!Ro(e,As,ms,gs,jr))?!1:(Zr.crossVectors(Si,bi),e=[Zr.x,Zr.y,Zr.z],Ro(e,As,ms,gs,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new W,new W,new W,new W,new W,new W,new W,new W],Wn=new W,Yr=new es,As=new W,ms=new W,gs=new W,Si=new W,bi=new W,Vi=new W,lr=new W,jr=new W,Zr=new W,Gi=new W;function Ro(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Gi.fromArray(i,r);let o=s.x*Math.abs(Gi.x)+s.y*Math.abs(Gi.y)+s.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),h=n.dot(Gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var md=new es,hr=new W,Io=new W,xr=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Io.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(Io)),this.expandByPoint(hr.copy(t.center).sub(Io))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new W,Lo=new W,$r=new W,Pi=new W,Oo=new W,Jr=new W,Uo=new W,Da=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lo.copy(t).add(e).multiplyScalar(.5),$r.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Lo);let r=t.distanceTo(e)*.5,a=-this.direction.dot($r),o=Pi.dot(this.direction),c=-Pi.dot($r),l=Pi.lengthSq(),h=Math.abs(1-a*a),f,u,d,A;if(h>0)if(f=a*c-o,u=a*o-c,A=r*h,f>=0)if(u>=-A)if(u<=A){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;else u<=-A?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l):u<=A?(f=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),d=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lo).addScaledVector($r,u),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,c=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,c=(t.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Oo.subVectors(e,t),Jr.subVectors(n,t),Uo.crossVectors(Oo,Jr);let a=this.direction.dot(Uo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Pi.subVectors(this.origin,t);let c=o*this.direction.dot(Jr.crossVectors(Pi,Jr));if(c<0)return null;let l=o*this.direction.dot(Oo.cross(Pi));if(l<0||c+l>a)return null;let h=-o*Pi.dot(Uo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class i{constructor(t,e,n,s,r,a,o,c,l,h,f,u,d,A,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,f,u,d,A,g,m)}set(t,e,n,s,r,a,o,c,l,h,f,u,d,A,g,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=d,p[7]=A,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),a=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,A=o*h,g=o*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=d+A*l,e[5]=u-g*l,e[9]=-o*c,e[2]=g-u*l,e[6]=A+d*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,d=c*f,A=l*h,g=l*f;e[0]=u+g*o,e[4]=A*o-d,e[8]=a*l,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-A,e[6]=g+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,d=c*f,A=l*h,g=l*f;e[0]=u-g*o,e[4]=-a*f,e[8]=A+d*o,e[1]=d+A*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,d=a*f,A=o*h,g=o*f;e[0]=c*h,e[4]=A*l-d,e[8]=u*l+g,e[1]=c*f,e[5]=g*l+u,e[9]=d*l-A,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,d=a*l,A=o*c,g=o*l;e[0]=c*h,e[4]=g-u*f,e[8]=A*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*f+A,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*c,d=a*l,A=o*c,g=o*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-A,e[2]=A*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,vd)}lookAt(t,e,n){let s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Di.crossVectors(n,Hn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Di.crossVectors(n,Hn)),Di.normalize(),Kr.crossVectors(Hn,Di),s[0]=Di.x,s[4]=Kr.x,s[8]=Hn.x,s[1]=Di.y,s[5]=Kr.y,s[9]=Hn.y,s[2]=Di.z,s[6]=Kr.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],d=n[13],A=n[2],g=n[6],m=n[10],p=n[14],x=n[3],_=n[7],v=n[11],N=n[15],D=s[0],B=s[4],F=s[8],S=s[12],y=s[1],T=s[5],J=s[9],V=s[13],$=s[2],it=s[6],G=s[10],st=s[14],O=s[3],Q=s[7],_t=s[11],Pt=s[15];return r[0]=a*D+o*y+c*$+l*O,r[4]=a*B+o*T+c*it+l*Q,r[8]=a*F+o*J+c*G+l*_t,r[12]=a*S+o*V+c*st+l*Pt,r[1]=h*D+f*y+u*$+d*O,r[5]=h*B+f*T+u*it+d*Q,r[9]=h*F+f*J+u*G+d*_t,r[13]=h*S+f*V+u*st+d*Pt,r[2]=A*D+g*y+m*$+p*O,r[6]=A*B+g*T+m*it+p*Q,r[10]=A*F+g*J+m*G+p*_t,r[14]=A*S+g*V+m*st+p*Pt,r[3]=x*D+_*y+v*$+N*O,r[7]=x*B+_*T+v*it+N*Q,r[11]=x*F+_*J+v*G+N*_t,r[15]=x*S+_*V+v*st+N*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],f=t[6],u=t[10],d=t[14],A=t[3],g=t[7],m=t[11],p=t[15];return A*(+r*c*f-s*l*f-r*o*u+n*l*u+s*o*d-n*c*d)+g*(+e*c*d-e*l*u+r*a*u-s*a*d+s*l*h-r*c*h)+m*(+e*l*f-e*o*d-r*a*f+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*f+e*o*u+s*a*f-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],f=t[9],u=t[10],d=t[11],A=t[12],g=t[13],m=t[14],p=t[15],x=f*m*l-g*u*l+g*c*d-o*m*d-f*c*p+o*u*p,_=A*u*l-h*m*l-A*c*d+a*m*d+h*c*p-a*u*p,v=h*g*l-A*f*l+A*o*d-a*g*d-h*o*p+a*f*p,N=A*f*c-h*g*c-A*o*u+a*g*u+h*o*m-a*f*m,D=e*x+n*_+s*v+r*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/D;return t[0]=x*B,t[1]=(g*u*r-f*m*r-g*s*d+n*m*d+f*s*p-n*u*p)*B,t[2]=(o*m*r-g*c*r+g*s*l-n*m*l-o*s*p+n*c*p)*B,t[3]=(f*c*r-o*u*r-f*s*l+n*u*l+o*s*d-n*c*d)*B,t[4]=_*B,t[5]=(h*m*r-A*u*r+A*s*d-e*m*d-h*s*p+e*u*p)*B,t[6]=(A*c*r-a*m*r-A*s*l+e*m*l+a*s*p-e*c*p)*B,t[7]=(a*u*r-h*c*r+h*s*l-e*u*l-a*s*d+e*c*d)*B,t[8]=v*B,t[9]=(A*f*r-h*g*r-A*n*d+e*g*d+h*n*p-e*f*p)*B,t[10]=(a*g*r-A*o*r+A*n*l-e*g*l-a*n*p+e*o*p)*B,t[11]=(h*o*r-a*f*r-h*n*l+e*f*l+a*n*d-e*o*d)*B,t[12]=N*B,t[13]=(h*g*s-A*f*s+A*n*u-e*g*u-h*n*m+e*f*m)*B,t[14]=(A*o*s-a*g*s-A*n*c+e*g*c+a*n*m-e*o*m)*B,t[15]=(a*f*s-h*o*s+h*n*c-e*f*c-a*n*u+e*o*u)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,f=o+o,u=r*l,d=r*h,A=r*f,g=a*h,m=a*f,p=o*f,x=c*l,_=c*h,v=c*f,N=n.x,D=n.y,B=n.z;return s[0]=(1-(g+p))*N,s[1]=(d+v)*N,s[2]=(A-_)*N,s[3]=0,s[4]=(d-v)*D,s[5]=(1-(u+p))*D,s[6]=(m+x)*D,s[7]=0,s[8]=(A+_)*B,s[9]=(m-x)*B,s[10]=(1-(u+g))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vs.set(s[0],s[1],s[2]).length(),a=vs.set(s[4],s[5],s[6]).length(),o=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);let l=1/r,h=1/a,f=1/o;return Xn.elements[0]*=l,Xn.elements[1]*=l,Xn.elements[2]*=l,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=gi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,A;if(o===gi)d=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Ma)d=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=gi){let c=this.elements,l=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*l,d=(n+s)*h,A,g;if(o===gi)A=(a+r)*f,g=-2*f;else if(o===Ma)A=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=g,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vs=new W,Xn=new Je,gd=new W(0,0,0),vd=new W(1,1,1),Di=new W,Kr=new W,Hn=new W,mh=new Je,gh=new ni,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gh.setFromEuler(this),this.setFromQuaternion(gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_d=0,vh=new W,_s=new ni,hi=new Je,Qr=new W,fr=new W,wd=new W,xd=new ni,_h=new W(1,0,0),wh=new W(0,1,0),xh=new W(0,0,1),yh={type:"added"},yd={type:"removed"},ws={type:"childadded",child:null},No={type:"childremoved",child:null},En=class i extends Li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new On,n=new ni,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ge}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.multiply(_s),this}rotateOnWorldAxis(t,e){return _s.setFromAxisAngle(t,e),this.quaternion.premultiply(_s),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(wh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(wh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qr.copy(t):Qr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(fr,Qr,this.up):hi.lookAt(Qr,fr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),_s.setFromRotationMatrix(hi),this.quaternion.premultiply(_s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),ws.child=t,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yd),No.child=t,this.dispatchEvent(No),No.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,xd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};En.DEFAULT_UP=new W(0,1,0);En.DEFAULT_MATRIX_AUTO_UPDATE=!0;En.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var qn=new W,fi=new W,Fo=new W,ui=new W,xs=new W,ys=new W,Mh=new W,zo=new W,ko=new W,Vo=new W,Go=new je,Wo=new je,Xo=new je,$i=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),fi.subVectors(n,e),Fo.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(fi),c=qn.dot(Fo),l=fi.dot(fi),h=fi.dot(Fo),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(l*c-o*h)*u,A=(a*h-o*c)*u;return r.set(1-d-A,A,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ui.x),c.addScaledVector(a,ui.y),c.addScaledVector(o,ui.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,n),Xo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Wo,r.y),a.addScaledVector(Xo,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),fi.subVectors(t,e),qn.cross(fi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),qn.cross(fi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;xs.subVectors(s,n),ys.subVectors(r,n),zo.subVectors(t,n);let c=xs.dot(zo),l=ys.dot(zo);if(c<=0&&l<=0)return e.copy(n);ko.subVectors(t,s);let h=xs.dot(ko),f=ys.dot(ko);if(h>=0&&f<=h)return e.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(xs,a);Vo.subVectors(t,r);let d=xs.dot(Vo),A=ys.dot(Vo);if(A>=0&&d<=A)return e.copy(r);let g=d*l-c*A;if(g<=0&&l>=0&&A<=0)return o=l/(l-A),e.copy(n).addScaledVector(ys,o);let m=h*A-d*f;if(m<=0&&f-h>=0&&d-A>=0)return Mh.subVectors(r,s),o=(f-h)/(f-h+(d-A)),e.copy(s).addScaledVector(Mh,o);let p=1/(m+g+u);return a=g*p,o=u*p,e.copy(n).addScaledVector(xs,a).addScaledVector(ys,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},ta={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Te=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=ld(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qo(a,r,t+1/3),this.g=qo(a,r,t),this.b=qo(a,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=Mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vi(t.r),this.g=vi(t.g),this.b=vi(t.b),this}copyLinearToSRGB(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Le.fromWorkingColorSpace(vn.copy(this),t),Math.round(dn(vn.r*255,0,255))*65536+Math.round(dn(vn.g*255,0,255))*256+Math.round(dn(vn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=Dn){Le.fromWorkingColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(ta);let n=Eo(Ti.h,ta.h,e),s=Eo(Ti.s,ta.s,e),r=Eo(Ti.l,ta.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Te;Te.NAMES=Mf;var Md=0,Oi=class extends Li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=Ys(),this.name="",this.blending=Es,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=vr,this.blendEquation=Zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ds,this.stencilZFail=ds,this.stencilZPass=ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ac&&(n.blendSrc=this.blendSrc),this.blendDst!==vr&&(n.blendDst=this.blendDst),this.blendEquation!==Zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ns=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=cf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var sn=new W,ea=new Ct,An=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ea.fromBufferAttribute(this,e),ea.applyMatrix3(t),this.setXY(e,ea.x,ea.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pn(e,this.array),n=Pn(n,this.array),s=Pn(s,this.array),r=Pn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==oh&&(t.usage=this.usage),t}};var Ta=class extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ea=class extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sd=0,In=new Je,Yo=new En,Ms=new W,Cn=new es,ur=new es,un=new W,cn=class i extends Li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yf(t)?Ea:Ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ms).negate(),this.translate(Ms.x,Ms.y,Ms.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(un.addVectors(Cn.min,ur.min),Cn.expandByPoint(un),un.addVectors(Cn.max,ur.max),Cn.expandByPoint(un)):(Cn.expandByPoint(ur.min),Cn.expandByPoint(ur.max))}Cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)un.fromBufferAttribute(o,l),c&&(Ms.fromBufferAttribute(t,l),un.add(Ms)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let F=0;F<n.count;F++)o[F]=new W,c[F]=new W;let l=new W,h=new W,f=new W,u=new Ct,d=new Ct,A=new Ct,g=new W,m=new W;function p(F,S,y){l.fromBufferAttribute(n,F),h.fromBufferAttribute(n,S),f.fromBufferAttribute(n,y),u.fromBufferAttribute(r,F),d.fromBufferAttribute(r,S),A.fromBufferAttribute(r,y),h.sub(l),f.sub(l),d.sub(u),A.sub(u);let T=1/(d.x*A.y-A.x*d.y);isFinite(T)&&(g.copy(h).multiplyScalar(A.y).addScaledVector(f,-d.y).multiplyScalar(T),m.copy(f).multiplyScalar(d.x).addScaledVector(h,-A.x).multiplyScalar(T),o[F].add(g),o[S].add(g),o[y].add(g),c[F].add(m),c[S].add(m),c[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let F=0,S=x.length;F<S;++F){let y=x[F],T=y.start,J=y.count;for(let V=T,$=T+J;V<$;V+=3)p(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new W,v=new W,N=new W,D=new W;function B(F){N.fromBufferAttribute(s,F),D.copy(N);let S=o[F];_.copy(S),_.sub(N.multiplyScalar(N.dot(S))).normalize(),v.crossVectors(D,S);let T=v.dot(c[F])<0?-1:1;a.setXYZW(F,_.x,_.y,_.z,T)}for(let F=0,S=x.length;F<S;++F){let y=x[F],T=y.start,J=y.count;for(let V=T,$=T+J;V<$;V+=3)B(t.getX(V+0)),B(t.getX(V+1)),B(t.getX(V+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,c=new W,l=new W,h=new W,f=new W;if(t)for(let u=0,d=t.count;u<d;u+=3){let A=t.getX(u+0),g=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),d=0,A=0;for(let g=0,m=c.length;g<m;g++){o.isInterleavedBufferAttribute?d=c[g]*o.data.stride+o.offset:d=c[g]*h;for(let p=0;p<h;p++)u[A++]=l[d++]}return new An(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let d=l[f];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sh=new Je,Wi=new Da,na=new xr,bh=new W,ia=new W,sa=new W,ra=new W,jo=new W,aa=new W,Ph=new W,oa=new W,yn=class extends En{constructor(t=new cn,e=new Ns){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){aa.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],f=r[c];h!==0&&(jo.fromBufferAttribute(f,t),a?aa.addScaledVector(jo,h):aa.addScaledVector(jo.sub(e),h))}e.add(aa)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),Wi.copy(t.ray).recast(t.near),!(na.containsPoint(Wi.origin)===!1&&(Wi.intersectSphere(na,bh)===null||Wi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Wi.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Wi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,g=u.length;A<g;A++){let m=u[A],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,N=_;v<N;v+=3){let D=o.getX(v),B=o.getX(v+1),F=o.getX(v+2);s=ca(this,p,t,n,l,h,f,D,B,F),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let A=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=ca(this,a,t,n,l,h,f,x,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let A=0,g=u.length;A<g;A++){let m=u[A],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=x,N=_;v<N;v+=3){let D=v,B=v+1,F=v+2;s=ca(this,p,t,n,l,h,f,D,B,F),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let A=Math.max(0,d.start),g=Math.min(c.count,d.start+d.count);for(let m=A,p=g;m<p;m+=3){let x=m,_=m+1,v=m+2;s=ca(this,a,t,n,l,h,f,x,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function bd(i,t,e,n,s,r,a,o){let c;if(t.side===Tn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ei,o),c===null)return null;oa.copy(o),oa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(oa);return l<e.near||l>e.far?null:{distance:l,point:oa.clone(),object:i}}function ca(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,ia),i.getVertexPosition(c,sa),i.getVertexPosition(l,ra);let h=bd(i,t,e,n,ia,sa,ra,Ph);if(h){let f=new W;$i.getBarycoord(Ph,ia,sa,ra,f),s&&(h.uv=$i.getInterpolatedAttribute(s,o,c,l,f,new Ct)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,c,l,f,new Ct)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,c,l,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new W,materialIndex:0};$i.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=f}return h}var ns=class i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,d=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Re(l,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(f,2));function A(g,m,p,x,_,v,N,D,B,F,S){let y=v/B,T=N/F,J=v/2,V=N/2,$=D/2,it=B+1,G=F+1,st=0,O=0,Q=new W;for(let _t=0;_t<G;_t++){let Pt=_t*T-V;for(let Kt=0;Kt<it;Kt++){let Jt=Kt*y-J;Q[g]=Jt*x,Q[m]=Pt*_,Q[p]=$,l.push(Q.x,Q.y,Q.z),Q[g]=0,Q[m]=0,Q[p]=D>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Kt/B),f.push(1-_t/F),st+=1}}for(let _t=0;_t<F;_t++)for(let Pt=0;Pt<B;Pt++){let Kt=u+Pt+it*_t,Jt=u+Pt+it*(_t+1),K=u+(Pt+1)+it*(_t+1),ut=u+(Pt+1)+it*_t;c.push(Kt,Jt,ut),c.push(Jt,K,ut),O+=6}o.addGroup(d,O,S),d+=O,u+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Fs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wn(i){let t={};for(let e=0;e<i.length;e++){let n=Fs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Dd={clone:Fs,merge:wn},Td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Td,this.fragmentShader=Ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ha=class extends En{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ei=new W,Dh=new Ct,Th=new Ct,xn=class extends Ha{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Wc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(To*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Wc*2*Math.atan(Math.tan(To*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Dh,Th),e.subVectors(Th,Dh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(To*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=-90,bs=1,jc=class extends En{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Ss,bs,t,e);s.layers=this.layers,this.add(s);let r=new xn(Ss,bs,t,e);r.layers=this.layers,this.add(r);let a=new xn(Ss,bs,t,e);a.layers=this.layers,this.add(a);let o=new xn(Ss,bs,t,e);o.layers=this.layers,this.add(o);let c=new xn(Ss,bs,t,e);c.layers=this.layers,this.add(c);let l=new xn(Ss,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},Ca=class extends Bn{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zc=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Bi});r.uniforms.tEquirect.value=e;let a=new yn(s,r),o=e.minFilter;return e.minFilter===Qi&&(e.minFilter=Ln),new jc(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zo=new W,Hd=new W,Cd=new ge,pi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zo.subVectors(n,e).cross(Hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Cd.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Xi=new xr,la=new W,Mr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],f=s[6],u=s[7],d=s[8],A=s[9],g=s[10],m=s[11],p=s[12],x=s[13],_=s[14],v=s[15];if(n[0].setComponents(c-r,u-l,m-d,v-p).normalize(),n[1].setComponents(c+r,u+l,m+d,v+p).normalize(),n[2].setComponents(c+a,u+h,m+A,v+x).normalize(),n[3].setComponents(c-a,u-h,m-A,v-x).normalize(),n[4].setComponents(c-o,u-f,m-g,v-_).normalize(),e===gi)n[5].setComponents(c+o,u+f,m+g,v+_).normalize();else if(e===Ma)n[5].setComponents(o,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xi)}intersectsSprite(t){return Xi.center.set(0,0,0),Xi.radius=.7071067811865476,Xi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(la.x=s.normal.x>0?t.max.x:t.min.x,la.y=s.normal.y>0?t.max.y:t.min.y,la.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(la)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Bd(i){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,f=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,l){let h=c.array,f=c.updateRanges;if(i.bindBuffer(l,o),f.length===0)i.bufferSubData(l,0,h);else{f.sort((d,A)=>d.start-A.start);let u=0;for(let d=1;d<f.length;d++){let A=f[u],g=f[d];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,A=f.length;d<A;d++){let g=f[d];i.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var zs=class i extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=t/o,u=e/c,d=[],A=[],g=[],m=[];for(let p=0;p<h;p++){let x=p*u-a;for(let _=0;_<l;_++){let v=_*f-r;A.push(v,-x,0),g.push(0,0,1),m.push(_/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){let _=x+l*p,v=x+l*(p+1),N=x+1+l*(p+1),D=x+1+l*p;d.push(_,v,D),d.push(v,N,D)}this.setIndex(d),this.setAttribute("position",new Re(A,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Rd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Id=`#ifdef USE_ALPHAHASH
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
#endif`,Ld=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Od=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kd=`#ifdef USE_BATCHING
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
#endif`,Vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sp=`vec3 transformedNormal = objectNormal;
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
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,op=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fp=`#ifdef USE_ENVMAP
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
#endif`,up=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_p=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,xp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sp=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Cp=`struct PhysicalMaterial {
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
}`,Bp=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ip=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Op=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Up=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vp=`#if defined( USE_POINTS_UV )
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
#endif`,Gp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eA=`#ifdef USE_NORMALMAP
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
#endif`,nA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cA=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gA=`float getShadowMask() {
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
}`,vA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_A=`#ifdef USE_SKINNING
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
#endif`,wA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xA=`#ifdef USE_SKINNING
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
#endif`,yA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,SA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,PA=`#ifdef USE_TRANSMISSION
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
#endif`,DA=`#ifdef USE_TRANSMISSION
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
#endif`,TA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,BA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RA=`uniform sampler2D t2D;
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
}`,IA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,OA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NA=`#include <common>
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
}`,FA=`#if DEPTH_PACKING == 3200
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
}`,zA=`#define DISTANCE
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
}`,kA=`#define DISTANCE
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
}`,VA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WA=`uniform float scale;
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
}`,XA=`uniform vec3 diffuse;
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
}`,qA=`#include <common>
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
}`,YA=`uniform vec3 diffuse;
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
}`,jA=`#define LAMBERT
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
}`,ZA=`#define LAMBERT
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
}`,$A=`#define MATCAP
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
}`,JA=`#define MATCAP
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
}`,KA=`#define NORMAL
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
}`,QA=`#define NORMAL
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
}`,tm=`#define PHONG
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
}`,em=`#define PHONG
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
}`,nm=`#define STANDARD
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
}`,im=`#define STANDARD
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
}`,sm=`#define TOON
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
}`,rm=`#define TOON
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
}`,am=`uniform float size;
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
}`,om=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,lm=`uniform vec3 color;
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
}`,hm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,be={alphahash_fragment:Rd,alphahash_pars_fragment:Id,alphamap_fragment:Ld,alphamap_pars_fragment:Od,alphatest_fragment:Ud,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:zd,batching_pars_vertex:kd,batching_vertex:Vd,begin_vertex:Gd,beginnormal_vertex:Wd,bsdfs:Xd,iridescence_fragment:qd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:jd,clipping_planes_pars_fragment:Zd,clipping_planes_pars_vertex:$d,clipping_planes_vertex:Jd,color_fragment:Kd,color_pars_fragment:Qd,color_pars_vertex:tp,color_vertex:ep,common:np,cube_uv_reflection_fragment:ip,defaultnormal_vertex:sp,displacementmap_pars_vertex:rp,displacementmap_vertex:ap,emissivemap_fragment:op,emissivemap_pars_fragment:cp,colorspace_fragment:lp,colorspace_pars_fragment:hp,envmap_fragment:fp,envmap_common_pars_fragment:up,envmap_pars_fragment:dp,envmap_pars_vertex:pp,envmap_physical_pars_fragment:bp,envmap_vertex:Ap,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:vp,fog_pars_fragment:_p,gradientmap_pars_fragment:wp,lightmap_pars_fragment:xp,lights_lambert_fragment:yp,lights_lambert_pars_fragment:Mp,lights_pars_begin:Sp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Dp,lights_phong_fragment:Tp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Hp,lights_physical_pars_fragment:Cp,lights_fragment_begin:Bp,lights_fragment_maps:Rp,lights_fragment_end:Ip,logdepthbuf_fragment:Lp,logdepthbuf_pars_fragment:Op,logdepthbuf_pars_vertex:Up,logdepthbuf_vertex:Np,map_fragment:Fp,map_pars_fragment:zp,map_particle_fragment:kp,map_particle_pars_fragment:Vp,metalnessmap_fragment:Gp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:Yp,morphtarget_pars_vertex:jp,morphtarget_vertex:Zp,normal_fragment_begin:$p,normal_fragment_maps:Jp,normal_pars_fragment:Kp,normal_pars_vertex:Qp,normal_vertex:tA,normalmap_pars_fragment:eA,clearcoat_normal_fragment_begin:nA,clearcoat_normal_fragment_maps:iA,clearcoat_pars_fragment:sA,iridescence_pars_fragment:rA,opaque_fragment:aA,packing:oA,premultiplied_alpha_fragment:cA,project_vertex:lA,dithering_fragment:hA,dithering_pars_fragment:fA,roughnessmap_fragment:uA,roughnessmap_pars_fragment:dA,shadowmap_pars_fragment:pA,shadowmap_pars_vertex:AA,shadowmap_vertex:mA,shadowmask_pars_fragment:gA,skinbase_vertex:vA,skinning_pars_vertex:_A,skinning_vertex:wA,skinnormal_vertex:xA,specularmap_fragment:yA,specularmap_pars_fragment:MA,tonemapping_fragment:SA,tonemapping_pars_fragment:bA,transmission_fragment:PA,transmission_pars_fragment:DA,uv_pars_fragment:TA,uv_pars_vertex:EA,uv_vertex:HA,worldpos_vertex:CA,background_vert:BA,background_frag:RA,backgroundCube_vert:IA,backgroundCube_frag:LA,cube_vert:OA,cube_frag:UA,depth_vert:NA,depth_frag:FA,distanceRGBA_vert:zA,distanceRGBA_frag:kA,equirect_vert:VA,equirect_frag:GA,linedashed_vert:WA,linedashed_frag:XA,meshbasic_vert:qA,meshbasic_frag:YA,meshlambert_vert:jA,meshlambert_frag:ZA,meshmatcap_vert:$A,meshmatcap_frag:JA,meshnormal_vert:KA,meshnormal_frag:QA,meshphong_vert:tm,meshphong_frag:em,meshphysical_vert:nm,meshphysical_frag:im,meshtoon_vert:sm,meshtoon_frag:rm,points_vert:am,points_frag:om,shadow_vert:cm,shadow_frag:lm,sprite_vert:hm,sprite_frag:fm},Vt={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new Ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ti={basic:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:be.meshbasic_vert,fragmentShader:be.meshbasic_frag},lambert:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Te(0)}}]),vertexShader:be.meshlambert_vert,fragmentShader:be.meshlambert_frag},phong:{uniforms:wn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30}}]),vertexShader:be.meshphong_vert,fragmentShader:be.meshphong_frag},standard:{uniforms:wn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag},toon:{uniforms:wn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Te(0)}}]),vertexShader:be.meshtoon_vert,fragmentShader:be.meshtoon_frag},matcap:{uniforms:wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:be.meshmatcap_vert,fragmentShader:be.meshmatcap_frag},points:{uniforms:wn([Vt.points,Vt.fog]),vertexShader:be.points_vert,fragmentShader:be.points_frag},dashed:{uniforms:wn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:be.linedashed_vert,fragmentShader:be.linedashed_frag},depth:{uniforms:wn([Vt.common,Vt.displacementmap]),vertexShader:be.depth_vert,fragmentShader:be.depth_frag},normal:{uniforms:wn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:be.meshnormal_vert,fragmentShader:be.meshnormal_frag},sprite:{uniforms:wn([Vt.sprite,Vt.fog]),vertexShader:be.sprite_vert,fragmentShader:be.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:be.background_vert,fragmentShader:be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:be.backgroundCube_vert,fragmentShader:be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:be.cube_vert,fragmentShader:be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:be.equirect_vert,fragmentShader:be.equirect_frag},distanceRGBA:{uniforms:wn([Vt.common,Vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:be.distanceRGBA_vert,fragmentShader:be.distanceRGBA_frag},shadow:{uniforms:wn([Vt.lights,Vt.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:be.shadow_vert,fragmentShader:be.shadow_frag}};ti.physical={uniforms:wn([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:be.meshphysical_vert,fragmentShader:be.meshphysical_frag};var ha={r:0,b:0,g:0},qi=new On,um=new Je;function dm(i,t,e,n,s,r,a){let o=new Te(0),c=r===!0?0:1,l,h,f=null,u=0,d=null;function A(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function g(x){let _=!1,v=A(x);v===null?p(o,c):v&&v.isColor&&(p(v,1),_=!0);let N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,a):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let v=A(_);v&&(v.isCubeTexture||v.mapping===no)?(h===void 0&&(h=new yn(new ns(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:Fs(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(N,D,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),qi.copy(_.backgroundRotation),qi.x*=-1,qi.y*=-1,qi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(qi.y*=-1,qi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(um.makeRotationFromEuler(qi)),h.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,(f!==v||u!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new yn(new zs(2,2),new Un({name:"BackgroundMaterial",uniforms:Fs(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Le.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||u!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,u=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,_){x.getRGB(ha,Sf(i)),n.buffers.color.setClear(ha.r,ha.g,ha.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:g,addToRenderList:m}}function pm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(y,T,J,V,$){let it=!1,G=f(V,J,T);r!==G&&(r=G,l(r.object)),it=d(y,V,J,$),it&&A(y,V,J,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,v(y,T,J,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function f(y,T,J){let V=J.wireframe===!0,$=n[y.id];$===void 0&&($={},n[y.id]=$);let it=$[T.id];it===void 0&&(it={},$[T.id]=it);let G=it[V];return G===void 0&&(G=u(c()),it[V]=G),G}function u(y){let T=[],J=[],V=[];for(let $=0;$<e;$++)T[$]=0,J[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:J,attributeDivisors:V,object:y,attributes:{},index:null}}function d(y,T,J,V){let $=r.attributes,it=T.attributes,G=0,st=J.getAttributes();for(let O in st)if(st[O].location>=0){let _t=$[O],Pt=it[O];if(Pt===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Pt=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Pt=y.instanceColor)),_t===void 0||_t.attribute!==Pt||Pt&&_t.data!==Pt.data)return!0;G++}return r.attributesNum!==G||r.index!==V}function A(y,T,J,V){let $={},it=T.attributes,G=0,st=J.getAttributes();for(let O in st)if(st[O].location>=0){let _t=it[O];_t===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(_t=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(_t=y.instanceColor));let Pt={};Pt.attribute=_t,_t&&_t.data&&(Pt.data=_t.data),$[O]=Pt,G++}r.attributes=$,r.attributesNum=G,r.index=V}function g(){let y=r.newAttributes;for(let T=0,J=y.length;T<J;T++)y[T]=0}function m(y){p(y,0)}function p(y,T){let J=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;J[y]=1,V[y]===0&&(i.enableVertexAttribArray(y),V[y]=1),$[y]!==T&&(i.vertexAttribDivisor(y,T),$[y]=T)}function x(){let y=r.newAttributes,T=r.enabledAttributes;for(let J=0,V=T.length;J<V;J++)T[J]!==y[J]&&(i.disableVertexAttribArray(J),T[J]=0)}function _(y,T,J,V,$,it,G){G===!0?i.vertexAttribIPointer(y,T,J,$,it):i.vertexAttribPointer(y,T,J,V,$,it)}function v(y,T,J,V){g();let $=V.attributes,it=J.getAttributes(),G=T.defaultAttributeValues;for(let st in it){let O=it[st];if(O.location>=0){let Q=$[st];if(Q===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor)),Q!==void 0){let _t=Q.normalized,Pt=Q.itemSize,Kt=t.get(Q);if(Kt===void 0)continue;let Jt=Kt.buffer,K=Kt.type,ut=Kt.bytesPerElement,jt=K===i.INT||K===i.UNSIGNED_INT||Q.gpuType===El;if(Q.isInterleavedBufferAttribute){let bt=Q.data,Ft=bt.stride,ce=Q.offset;if(bt.isInstancedInterleavedBuffer){for(let re=0;re<O.locationSize;re++)p(O.location+re,bt.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let re=0;re<O.locationSize;re++)m(O.location+re);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let re=0;re<O.locationSize;re++)_(O.location+re,Pt/O.locationSize,K,_t,Ft*ut,(ce+Pt/O.locationSize*re)*ut,jt)}else{if(Q.isInstancedBufferAttribute){for(let bt=0;bt<O.locationSize;bt++)p(O.location+bt,Q.meshPerAttribute);y.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let bt=0;bt<O.locationSize;bt++)m(O.location+bt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let bt=0;bt<O.locationSize;bt++)_(O.location+bt,Pt/O.locationSize,K,_t,Pt*ut,Pt/O.locationSize*bt*ut,jt)}}else if(G!==void 0){let _t=G[st];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(O.location,_t);break;case 3:i.vertexAttrib3fv(O.location,_t);break;case 4:i.vertexAttrib4fv(O.location,_t);break;default:i.vertexAttrib1fv(O.location,_t)}}}}x()}function N(){F();for(let y in n){let T=n[y];for(let J in T){let V=T[J];for(let $ in V)h(V[$].object),delete V[$];delete T[J]}delete n[y]}}function D(y){if(n[y.id]===void 0)return;let T=n[y.id];for(let J in T){let V=T[J];for(let $ in V)h(V[$].object),delete V[$];delete T[J]}delete n[y.id]}function B(y){for(let T in n){let J=n[T];if(J[y.id]===void 0)continue;let V=J[y.id];for(let $ in V)h(V[$].object),delete V[$];delete J[y.id]}}function F(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:S,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function Am(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,f){f!==0&&(i.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let d=0;for(let A=0;A<f;A++)d+=h[A];e.update(d,n,1)}function c(l,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let A=0;A<l.length;A++)a(l[A],h[A],u[A]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,f);let A=0;for(let g=0;g<f;g++)A+=h[g]*u[g];e.update(A,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function mm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(B){return!(B!==Yn&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(B){let F=B===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==_i&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==mi&&!F)}function c(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=A>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:N,maxSamples:D}}function gm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new pi,o=new ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let A=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||A===null||A.length===0||r&&!m)r?h(null):l();else{let x=r?0:n,_=x*4,v=p.clippingState||null;c.value=v,v=h(A,u,_,d);for(let N=0;N!==_;++N)v[N]=e[N];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,A){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=c.value,A!==!0||m===null){let p=d+g*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=d;_!==g;++_,v+=4)a.copy(f[_]).applyMatrix4(x,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function vm(i){let t=new WeakMap;function e(a,o){return o===pc?a.mapping=Is:o===Ac&&(a.mapping=Ls),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===pc||o===Ac)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Zc(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ba=class extends Ha{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ds=4,Eh=[.125,.215,.35,.446,.526,.582],Ji=20,$o=new Ba,Hh=new Te,Jo=null,Ko=0,Qo=0,tc=!1,ji=(1+Math.sqrt(5))/2,Ps=1/ji,Ch=[new W(-ji,Ps,0),new W(ji,Ps,0),new W(-Ps,0,ji),new W(Ps,0,ji),new W(0,ji,-Ps),new W(0,ji,Ps),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],ks=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ih(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jo,Ko,Qo),this._renderer.xr.enabled=tc,t.scissorTest=!1,fa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ls?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),tc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:Cr,format:Yn,colorSpace:qs,depthBuffer:!1},s=Bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_m(r)),this._blurMaterial=wm(r,t,e)}return s}_compileMaterial(t){let e=new yn(this._lodPlanes[0],t);this._renderer.compile(e,$o)}_sceneToCubeUV(t,e,n,s){let o=new xn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(Hh),h.toneMapping=Ri,h.autoClear=!1;let d=new Ns({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),A=new yn(new ns,d),g=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,g=!0):(d.color.copy(Hh),g=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let _=this._cubeSize;fa(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(A,o),h.render(t,o)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===Ls;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ih()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new yn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;fa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,$o)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ch[(s-r-1)%Ch.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new yn(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ji-1),g=r/A,m=isFinite(r)?1+Math.floor(h*g):Ji;m>Ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ji}`);let p=[],x=0;for(let B=0;B<Ji;++B){let F=B/g,S=Math.exp(-F*F/2);p.push(S),B===0?x+=S:B<m&&(x+=2*S)}for(let B=0;B<p.length;B++)p[B]=p[B]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=A,u.mipInt.value=_-n;let v=this._sizeLods[s],N=3*v*(s>_-Ds?s-_+Ds:0),D=4*(this._cubeSize-v);fa(e,N,D,3*v,2*v),c.setRenderTarget(e),c.render(f,$o)}};function _m(i){let t=[],e=[],n=[],s=i,r=i-Ds+1+Eh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ds?c=Eh[a-i+Ds-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,f=1+l,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,A=6,g=3,m=2,p=1,x=new Float32Array(g*A*d),_=new Float32Array(m*A*d),v=new Float32Array(p*A*d);for(let D=0;D<d;D++){let B=D%3*2/3-1,F=D>2?0:-1,S=[B,F,0,B+2/3,F,0,B+2/3,F+1,0,B,F,0,B+2/3,F+1,0,B,F+1,0];x.set(S,g*A*D),_.set(u,m*A*D);let y=[D,D,D,D,D,D];v.set(y,p*A*D)}let N=new cn;N.setAttribute("position",new An(x,g)),N.setAttribute("uv",new An(_,m)),N.setAttribute("faceIndex",new An(v,p)),t.push(N),s>Ds&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bh(i,t,e){let n=new Zn(i,t,e);return n.texture.mapping=no,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wm(i,t,e){let n=new Float32Array(Ji),s=new W(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:Ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Rh(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ll(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ih(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ll(){return`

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
	`}function xm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===pc||c===Ac,h=c===Is||c===Ls;if(l||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new ks(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ks(i)),f=l?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&dr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Mm(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let A in u.attributes)t.remove(u.attributes[A]);for(let A in u.morphAttributes){let g=u.morphAttributes[A];for(let m=0,p=g.length;m<p;m++)t.remove(g[m])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function c(f){let u=f.attributes;for(let A in u)t.update(u[A],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let A in d){let g=d[A];for(let m=0,p=g.length;m<p;m++)t.update(g[m],i.ARRAY_BUFFER)}}function l(f){let u=[],d=f.index,A=f.attributes.position,g=0;if(d!==null){let x=d.array;g=d.version;for(let _=0,v=x.length;_<v;_+=3){let N=x[_+0],D=x[_+1],B=x[_+2];u.push(N,D,D,B,B,N)}}else if(A!==void 0){let x=A.array;g=A.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let N=_+0,D=_+1,B=_+2;u.push(N,D,D,B,B,N)}}else return;let m=new(yf(u)?Ea:Ta)(u,1);m.version=g;let p=r.get(f);p&&t.remove(p),r.set(f,m)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:h}}function Sm(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function l(u,d,A){A!==0&&(i.drawElementsInstanced(n,d,r,u*a,A),e.update(d,n,A))}function h(u,d,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,A);let m=0;for(let p=0;p<A;p++)m+=d[p];e.update(m,n,1)}function f(u,d,A,g){if(A===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/a,d[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,A);let p=0;for(let x=0;x<A;x++)p+=d[x]*g[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function bm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){let n=new WeakMap,s=new je;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let S=function(){B.dispose(),n.delete(o),o.removeEventListener("dispose",S)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),A===!0&&(_=2),g===!0&&(_=3);let v=o.attributes.position.count*_,N=1;v>t.maxTextureSize&&(N=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let D=new Float32Array(v*N*4*f),B=new Pa(D,v,N,f);B.type=mi,B.needsUpdate=!0;let F=_*4;for(let y=0;y<f;y++){let T=m[y],J=p[y],V=x[y],$=v*N*4*y;for(let it=0;it<T.count;it++){let G=it*F;d===!0&&(s.fromBufferAttribute(T,it),D[$+G+0]=s.x,D[$+G+1]=s.y,D[$+G+2]=s.z,D[$+G+3]=0),A===!0&&(s.fromBufferAttribute(J,it),D[$+G+4]=s.x,D[$+G+5]=s.y,D[$+G+6]=s.z,D[$+G+7]=0),g===!0&&(s.fromBufferAttribute(V,it),D[$+G+8]=s.x,D[$+G+9]=s.y,D[$+G+10]=s.z,D[$+G+11]=V.itemSize===4?s.w:1)}}u={count:f,texture:B,size:new Ct(v,N)},n.set(o,u),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<l.length;g++)d+=l[g];let A=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",A),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Dm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,f=t.get(c,h);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return f}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var Ra=class extends Bn{constructor(t,e,n,s,r,a,o,c,l,h=Hs){if(h!==Hs&&h!==Us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Hs&&(n=ts),n===void 0&&h===Us&&(n=Os),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:jn,this.minFilter=c!==void 0?c:jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Pf=new Bn,Lh=new Ra(1,1),Df=new Pa,Tf=new Yc,Ef=new Ca,Oh=[],Uh=[],Nh=new Float32Array(16),Fh=new Float32Array(9),zh=new Float32Array(4);function js(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Oh[s];if(r===void 0&&(r=new Float32Array(s),Oh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ln(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function so(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2fv(this.addr,t),hn(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;i.uniform3fv(this.addr,t),hn(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4fv(this.addr,t),hn(e,t)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),hn(e,n)}}function Rm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Fh.set(n),i.uniformMatrix3fv(this.addr,!1,Fh),hn(e,n)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ln(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),hn(e,n)}}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2iv(this.addr,t),hn(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3iv(this.addr,t),hn(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4iv(this.addr,t),hn(e,t)}}function Fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;i.uniform2uiv(this.addr,t),hn(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;i.uniform3uiv(this.addr,t),hn(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;i.uniform4uiv(this.addr,t),hn(e,t)}}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=xf,r=Lh):r=Pf,e.setTexture2D(t||r,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Tf,s)}function Xm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ef,s)}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function Ym(i){switch(i){case 5126:return Tm;case 35664:return Em;case 35665:return Hm;case 35666:return Cm;case 35674:return Bm;case 35675:return Rm;case 35676:return Im;case 5124:case 35670:return Lm;case 35667:case 35671:return Om;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return zm;case 36295:return km;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}function jm(i,t){i.uniform1fv(this.addr,t)}function Zm(i,t){let e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function $m(i,t){let e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function Jm(i,t){let e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function Km(i,t){let e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qm(i,t){let e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tg(i,t){let e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function eg(i,t){i.uniform1iv(this.addr,t)}function ng(i,t){i.uniform2iv(this.addr,t)}function ig(i,t){i.uniform3iv(this.addr,t)}function sg(i,t){i.uniform4iv(this.addr,t)}function rg(i,t){i.uniform1uiv(this.addr,t)}function ag(i,t){i.uniform2uiv(this.addr,t)}function og(i,t){i.uniform3uiv(this.addr,t)}function cg(i,t){i.uniform4uiv(this.addr,t)}function lg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Pf,r[a])}function hg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Tf,r[a])}function fg(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ef,r[a])}function ug(i,t,e){let n=this.cache,s=t.length,r=so(e,s);ln(n,r)||(i.uniform1iv(this.addr,r),hn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Df,r[a])}function dg(i){switch(i){case 5126:return jm;case 35664:return Zm;case 35665:return $m;case 35666:return Jm;case 35674:return Km;case 35675:return Qm;case 35676:return tg;case 5124:case 35670:return eg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return ug}}var $c=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ym(e.type)}},Jc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dg(e.type)}},Kc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ec=/(\w+)(\])?(\[|\.)?/g;function kh(i,t){i.seq.push(t),i.map[t.id]=t}function pg(i,t,e){let n=i.name,s=n.length;for(ec.lastIndex=0;;){let r=ec.exec(n),a=ec.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kh(e,l===void 0?new $c(o,i,t):new Jc(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Kc(o),kh(e,f)),e=f}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);pg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Vh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ag=37297,mg=0;function gg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gh=new ge;function vg(i){Le._getMatrix(Gh,Le.workingColorSpace,i);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+gg(i.getShaderSource(t),a)}else return s}function _g(i,t){let e=vg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function wg(i,t){let e;switch(t){case qu:e="Linear";break;case Yu:e="Reinhard";break;case ju:e="Cineon";break;case Zu:e="ACESFilmic";break;case Ju:e="AgX";break;case Tl:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ua=new W;function xg(){Le.getLuminanceCoefficients(ua);let i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pr).join(`
`)}function Mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function pr(i){return i!==""}function Xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qc(i){return i.replace(bg,Dg)}var Pg=new Map;function Dg(i,t){let e=be[t];if(e===void 0){let n=Pg.get(t);if(n!==void 0)e=be[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qc(e)}var Tg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(Tg,Eg)}function Eg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===eo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Du?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function Cg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ls:t="ENVMAP_TYPE_CUBE";break;case no:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ls:t="ENVMAP_MODE_REFRACTION";break}return t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cf:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case Xu:t="ENVMAP_BLENDING_ADD";break}return t}function Ig(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Lg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Hg(e),l=Cg(e),h=Bg(e),f=Rg(e),u=Ig(e),d=yg(e),A=Mg(r),g=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(pr).join(`
`),p.length>0&&(p+=`
`)):(m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pr).join(`
`),p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?be.tonemapping_pars_fragment:"",e.toneMapping!==Ri?wg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",be.colorspace_pars_fragment,_g("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pr).join(`
`)),a=Qc(a),a=Xh(a,e),a=qh(a,e),o=Qc(o),o=Xh(o,e),o=qh(o,e),a=Yh(a),o=Yh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,v=x+p+o,N=Vh(s,s.VERTEX_SHADER,_),D=Vh(s,s.FRAGMENT_SHADER,v);s.attachShader(g,N),s.attachShader(g,D),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(T){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(g).trim(),V=s.getShaderInfoLog(N).trim(),$=s.getShaderInfoLog(D).trim(),it=!0,G=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,N,D);else{let st=Wh(s,N,"vertex"),O=Wh(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+J+`
`+st+`
`+O)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(V===""||$==="")&&(G=!1);G&&(T.diagnostics={runnable:it,programLog:J,vertexShader:{log:V,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(N),s.deleteShader(D),F=new Bs(s,g),S=Sg(s,g)}let F;this.getUniforms=function(){return F===void 0&&B(this),F};let S;this.getAttributes=function(){return S===void 0&&B(this),S};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(g,Ag)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=N,this.fragmentShader=D,this}var Og=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=Og++,this.code=t,this.usedTimes=0}};function Ug(i,t,e,n,s,r,a){let o=new yr,c=new tl,l=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,y,T,J,V){let $=J.fog,it=V.geometry,G=S.isMeshStandardMaterial?J.environment:null,st=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),O=st&&st.mapping===no?st.image.height:null,Q=A[S.type];S.precision!==null&&(d=s.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let _t=it.morphAttributes.position||it.morphAttributes.normal||it.morphAttributes.color,Pt=_t!==void 0?_t.length:0,Kt=0;it.morphAttributes.position!==void 0&&(Kt=1),it.morphAttributes.normal!==void 0&&(Kt=2),it.morphAttributes.color!==void 0&&(Kt=3);let Jt,K,ut,jt;if(Q){let Ie=ti[Q];Jt=Ie.vertexShader,K=Ie.fragmentShader}else Jt=S.vertexShader,K=S.fragmentShader,c.update(S),ut=c.getVertexShaderID(S),jt=c.getFragmentShaderID(S);let bt=i.getRenderTarget(),Ft=i.state.buffers.depth.getReversed(),ce=V.isInstancedMesh===!0,re=V.isBatchedMesh===!0,Me=!!S.map,at=!!S.matcap,yt=!!st,E=!!S.aoMap,ee=!!S.lightMap,gt=!!S.bumpMap,Nt=!!S.normalMap,Ht=!!S.displacementMap,oe=!!S.emissiveMap,Lt=!!S.metalnessMap,b=!!S.roughnessMap,w=S.anisotropy>0,Z=S.clearcoat>0,ct=S.dispersion>0,pt=S.iridescence>0,ft=S.sheen>0,ne=S.transmission>0,Ot=w&&!!S.anisotropyMap,Wt=Z&&!!S.clearcoatMap,Se=Z&&!!S.clearcoatNormalMap,wt=Z&&!!S.clearcoatRoughnessMap,Zt=pt&&!!S.iridescenceMap,le=pt&&!!S.iridescenceThicknessMap,fe=ft&&!!S.sheenColorMap,Qt=ft&&!!S.sheenRoughnessMap,Ce=!!S.specularMap,ve=!!S.specularColorMap,Oe=!!S.specularIntensityMap,R=ne&&!!S.transmissionMap,Gt=ne&&!!S.thicknessMap,ot=!!S.gradientMap,At=!!S.alphaMap,zt=S.alphaTest>0,Rt=!!S.alphaHash,_e=!!S.extensions,qe=Ri;S.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(qe=i.toneMapping);let rn={shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:Jt,fragmentShader:K,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:jt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:re,batchingColor:re&&V._colorsTexture!==null,instancing:ce,instancingColor:ce&&V.instanceColor!==null,instancingMorph:ce&&V.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:Me,matcap:at,envMap:yt,envMapMode:yt&&st.mapping,envMapCubeUVHeight:O,aoMap:E,lightMap:ee,bumpMap:gt,normalMap:Nt,displacementMap:u&&Ht,emissiveMap:oe,normalMapObjectSpace:Nt&&S.normalMapType===ed,normalMapTangentSpace:Nt&&S.normalMapType===wf,metalnessMap:Lt,roughnessMap:b,anisotropy:w,anisotropyMap:Ot,clearcoat:Z,clearcoatMap:Wt,clearcoatNormalMap:Se,clearcoatRoughnessMap:wt,dispersion:ct,iridescence:pt,iridescenceMap:Zt,iridescenceThicknessMap:le,sheen:ft,sheenColorMap:fe,sheenRoughnessMap:Qt,specularMap:Ce,specularColorMap:ve,specularIntensityMap:Oe,transmission:ne,transmissionMap:R,thicknessMap:Gt,gradientMap:ot,opaque:S.transparent===!1&&S.blending===Es&&S.alphaToCoverage===!1,alphaMap:At,alphaTest:zt,alphaHash:Rt,combine:S.combine,mapUv:Me&&g(S.map.channel),aoMapUv:E&&g(S.aoMap.channel),lightMapUv:ee&&g(S.lightMap.channel),bumpMapUv:gt&&g(S.bumpMap.channel),normalMapUv:Nt&&g(S.normalMap.channel),displacementMapUv:Ht&&g(S.displacementMap.channel),emissiveMapUv:oe&&g(S.emissiveMap.channel),metalnessMapUv:Lt&&g(S.metalnessMap.channel),roughnessMapUv:b&&g(S.roughnessMap.channel),anisotropyMapUv:Ot&&g(S.anisotropyMap.channel),clearcoatMapUv:Wt&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Se&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Zt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:le&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Qt&&g(S.sheenRoughnessMap.channel),specularMapUv:Ce&&g(S.specularMap.channel),specularColorMapUv:ve&&g(S.specularColorMap.channel),specularIntensityMapUv:Oe&&g(S.specularIntensityMap.channel),transmissionMapUv:R&&g(S.transmissionMap.channel),thicknessMapUv:Gt&&g(S.thicknessMap.channel),alphaMapUv:At&&g(S.alphaMap.channel),vertexTangents:!!it.attributes.tangent&&(Nt||w),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!it.attributes.color&&it.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!it.attributes.uv&&(Me||At),fog:!!$,useFog:S.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ft,skinning:V.isSkinnedMesh===!0,morphTargets:it.morphAttributes.position!==void 0,morphNormals:it.morphAttributes.normal!==void 0,morphColors:it.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:Kt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:Me&&S.map.isVideoTexture===!0&&Le.getTransfer(S.map.colorSpace)===Ge,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&Le.getTransfer(S.emissiveMap.colorSpace)===Ge,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ai,flipSided:S.side===Tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:_e&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&S.extensions.multiDraw===!0||re)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return rn.vertexUv1s=l.has(1),rn.vertexUv2s=l.has(2),rn.vertexUv3s=l.has(3),l.clear(),rn}function p(S){let y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(let T in S.defines)y.push(T),y.push(S.defines[T]);return S.isRawShaderMaterial===!1&&(x(y,S),_(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function _(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let y=A[S.type],T;if(y){let J=ti[y];T=Dd.clone(J.uniforms)}else T=S.uniforms;return T}function N(S,y){let T;for(let J=0,V=h.length;J<V;J++){let $=h[J];if($.cacheKey===y){T=$,++T.usedTimes;break}}return T===void 0&&(T=new Lg(i,y,S,r),h.push(T)),T}function D(S){if(--S.usedTimes===0){let y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function B(S){c.remove(S)}function F(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:N,releaseProgram:D,releaseShaderCache:B,programs:h,dispose:F}}function Ng(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Fg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,A,g,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:A,renderOrder:f.renderOrder,z:g,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=A,p.renderOrder=f.renderOrder,p.z=g,p.group=m),t++,p}function o(f,u,d,A,g,m){let p=a(f,u,d,A,g,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(f,u,d,A,g,m){let p=a(f,u,d,A,g,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(f,u){e.length>1&&e.sort(f||Fg),n.length>1&&n.sort(u||Zh),s.length>1&&s.sort(u||Zh)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function zg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function kg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Te};break;case"SpotLight":e={position:new W,direction:new W,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Te,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":e={color:new Te,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Vg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Gg=0;function Wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xg(i){let t=new kg,e=Vg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);let s=new W,r=new Je,a=new Je;function o(l){let h=0,f=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,A=0,g=0,m=0,p=0,x=0,_=0,v=0,N=0,D=0,B=0;l.sort(Wg);for(let S=0,y=l.length;S<y;S++){let T=l[S],J=T.color,V=T.intensity,$=T.distance,it=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=J.r*V,f+=J.g*V,u+=J.b*V;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],V);B++}else if(T.isDirectionalLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let st=T.shadow,O=e.get(T);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=it,n.directionalShadowMatrix[d]=T.shadow.matrix,x++}n.directional[d]=G,d++}else if(T.isSpotLight){let G=t.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(J).multiplyScalar(V),G.distance=$,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[g]=G;let st=T.shadow;if(T.map&&(n.spotLightMap[N]=T.map,N++,st.updateMatrices(T),T.castShadow&&D++),n.spotLightMatrix[g]=st.matrix,T.castShadow){let O=e.get(T);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,n.spotShadow[g]=O,n.spotShadowMap[g]=it,v++}g++}else if(T.isRectAreaLight){let G=t.get(T);G.color.copy(J).multiplyScalar(V),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=G,m++}else if(T.isPointLight){let G=t.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){let st=T.shadow,O=e.get(T);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,O.shadowCameraNear=st.camera.near,O.shadowCameraFar=st.camera.far,n.pointShadow[A]=O,n.pointShadowMap[A]=it,n.pointShadowMatrix[A]=T.shadow.matrix,_++}n.point[A]=G,A++}else if(T.isHemisphereLight){let G=t.get(T);G.skyColor.copy(T.color).multiplyScalar(V),G.groundColor.copy(T.groundColor).multiplyScalar(V),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let F=n.hash;(F.directionalLength!==d||F.pointLength!==A||F.spotLength!==g||F.rectAreaLength!==m||F.hemiLength!==p||F.numDirectionalShadows!==x||F.numPointShadows!==_||F.numSpotShadows!==v||F.numSpotMaps!==N||F.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=A,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=B,F.directionalLength=d,F.pointLength=A,F.spotLength=g,F.rectAreaLength=m,F.hemiLength=p,F.numDirectionalShadows=x,F.numPointShadows=_,F.numSpotShadows=v,F.numSpotMaps=N,F.numLightProbes=B,n.version=Gg++)}function c(l,h){let f=0,u=0,d=0,A=0,g=0,m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let v=n.rectArea[A];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),A++}else if(_.isPointLight){let v=n.point[u];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),u++}else if(_.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Jh(i){let t=new Xg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function qg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Jh(i),t.set(s,[o])):r>=a.length?(o=new Jh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nl=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jg=`uniform sampler2D shadow_pass;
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
}`;function Zg(i,t,e){let n=new Mr,s=new Ct,r=new Ct,a=new je,o=new nl({depthPacking:td}),c=new il,l={},h=e.maxTextureSize,f={[ei]:Tn,[Tn]:ei,[Ai]:Ai},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ct},radius:{value:4}},vertexShader:Yg,fragmentShader:jg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let A=new cn;A.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new yn(A,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let p=this.type;this.render=function(D,B,F){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;let S=i.getRenderTarget(),y=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Bi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let V=p!==di&&this.type===di,$=p===di&&this.type!==di;for(let it=0,G=D.length;it<G;it++){let st=D[it],O=st.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Q=O.getFrameExtents();if(s.multiply(Q),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,O.mapSize.y=r.y)),O.map===null||V===!0||$===!0){let Pt=this.type!==di?{minFilter:jn,magFilter:jn}:{};O.map!==null&&O.map.dispose(),O.map=new Zn(s.x,s.y,Pt),O.map.texture.name=st.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let _t=O.getViewportCount();for(let Pt=0;Pt<_t;Pt++){let Kt=O.getViewport(Pt);a.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),J.viewport(a),O.updateMatrices(st,Pt),n=O.getFrustum(),v(B,F,O.camera,st,this.type)}O.isPointLightShadow!==!0&&this.type===di&&x(O,F),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(S,y,T)};function x(D,B){let F=t.update(g);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Zn(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(B,null,F,u,g,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(B,null,F,d,g,null)}function _(D,B,F,S){let y=null,T=F.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(T!==void 0)y=T;else if(y=F.isPointLight===!0?c:o,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){let J=y.uuid,V=B.uuid,$=l[J];$===void 0&&($={},l[J]=$);let it=$[V];it===void 0&&(it=y.clone(),$[V]=it,B.addEventListener("dispose",N)),y=it}if(y.visible=B.visible,y.wireframe=B.wireframe,S===di?y.side=B.shadowSide!==null?B.shadowSide:B.side:y.side=B.shadowSide!==null?B.shadowSide:f[B.side],y.alphaMap=B.alphaMap,y.alphaTest=B.alphaTest,y.map=B.map,y.clipShadows=B.clipShadows,y.clippingPlanes=B.clippingPlanes,y.clipIntersection=B.clipIntersection,y.displacementMap=B.displacementMap,y.displacementScale=B.displacementScale,y.displacementBias=B.displacementBias,y.wireframeLinewidth=B.wireframeLinewidth,y.linewidth=B.linewidth,F.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let J=i.properties.get(y);J.light=F}return y}function v(D,B,F,S,y){if(D.visible===!1)return;if(D.layers.test(B.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&y===di)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,D.matrixWorld);let V=t.update(D),$=D.material;if(Array.isArray($)){let it=V.groups;for(let G=0,st=it.length;G<st;G++){let O=it[G],Q=$[O.materialIndex];if(Q&&Q.visible){let _t=_(D,Q,S,y);D.onBeforeShadow(i,D,B,F,V,_t,O),i.renderBufferDirect(F,null,V,_t,D,O),D.onAfterShadow(i,D,B,F,V,_t,O)}}}else if($.visible){let it=_(D,$,S,y);D.onBeforeShadow(i,D,B,F,V,it,null),i.renderBufferDirect(F,null,V,it,D,null),D.onAfterShadow(i,D,B,F,V,it,null)}}let J=D.children;for(let V=0,$=J.length;V<$;V++)v(J[V],B,F,S,y)}function N(D){D.target.removeEventListener("dispose",N);for(let F in l){let S=l[F],y=D.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}var $g={[oc]:cc,[lc]:uc,[hc]:dc,[Rs]:fc,[cc]:oc,[uc]:lc,[dc]:hc,[fc]:Rs};function Jg(i,t){function e(){let R=!1,Gt=new je,ot=null,At=new je(0,0,0,0);return{setMask:function(zt){ot!==zt&&!R&&(i.colorMask(zt,zt,zt,zt),ot=zt)},setLocked:function(zt){R=zt},setClear:function(zt,Rt,_e,qe,rn){rn===!0&&(zt*=qe,Rt*=qe,_e*=qe),Gt.set(zt,Rt,_e,qe),At.equals(Gt)===!1&&(i.clearColor(zt,Rt,_e,qe),At.copy(Gt))},reset:function(){R=!1,ot=null,At.set(-1,0,0,0)}}}function n(){let R=!1,Gt=!1,ot=null,At=null,zt=null;return{setReversed:function(Rt){if(Gt!==Rt){let _e=t.get("EXT_clip_control");Gt?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT);let qe=zt;zt=null,this.setClear(qe)}Gt=Rt},getReversed:function(){return Gt},setTest:function(Rt){Rt?bt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(Rt){ot!==Rt&&!R&&(i.depthMask(Rt),ot=Rt)},setFunc:function(Rt){if(Gt&&(Rt=$g[Rt]),At!==Rt){switch(Rt){case oc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case fc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=Rt}},setLocked:function(Rt){R=Rt},setClear:function(Rt){zt!==Rt&&(Gt&&(Rt=1-Rt),i.clearDepth(Rt),zt=Rt)},reset:function(){R=!1,ot=null,At=null,zt=null,Gt=!1}}}function s(){let R=!1,Gt=null,ot=null,At=null,zt=null,Rt=null,_e=null,qe=null,rn=null;return{setTest:function(Ie){R||(Ie?bt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Ie){Gt!==Ie&&!R&&(i.stencilMask(Ie),Gt=Ie)},setFunc:function(Ie,Sn,Rn){(ot!==Ie||At!==Sn||zt!==Rn)&&(i.stencilFunc(Ie,Sn,Rn),ot=Ie,At=Sn,zt=Rn)},setOp:function(Ie,Sn,Rn){(Rt!==Ie||_e!==Sn||qe!==Rn)&&(i.stencilOp(Ie,Sn,Rn),Rt=Ie,_e=Sn,qe=Rn)},setLocked:function(Ie){R=Ie},setClear:function(Ie){rn!==Ie&&(i.clearStencil(Ie),rn=Ie)},reset:function(){R=!1,Gt=null,ot=null,At=null,zt=null,Rt=null,_e=null,qe=null,rn=null}}}let r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap,h={},f={},u=new WeakMap,d=[],A=null,g=!1,m=null,p=null,x=null,_=null,v=null,N=null,D=null,B=new Te(0,0,0),F=0,S=!1,y=null,T=null,J=null,V=null,$=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,st=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=st>=1):O.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=st>=2);let Q=null,_t={},Pt=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),Jt=new je().fromArray(Pt),K=new je().fromArray(Kt);function ut(R,Gt,ot,At){let zt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(R,Rt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<ot;_e++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(Gt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Gt+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Rt}let jt={};jt[i.TEXTURE_2D]=ut(i.TEXTURE_2D,i.TEXTURE_2D,1),jt[i.TEXTURE_CUBE_MAP]=ut(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),jt[i.TEXTURE_2D_ARRAY]=ut(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),jt[i.TEXTURE_3D]=ut(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),bt(i.DEPTH_TEST),a.setFunc(Rs),gt(!1),Nt(Ql),bt(i.CULL_FACE),E(Bi);function bt(R){h[R]!==!0&&(i.enable(R),h[R]=!0)}function Ft(R){h[R]!==!1&&(i.disable(R),h[R]=!1)}function ce(R,Gt){return f[R]!==Gt?(i.bindFramebuffer(R,Gt),f[R]=Gt,R===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Gt),R===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Gt),!0):!1}function re(R,Gt){let ot=d,At=!1;if(R){ot=u.get(Gt),ot===void 0&&(ot=[],u.set(Gt,ot));let zt=R.textures;if(ot.length!==zt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,_e=zt.length;Rt<_e;Rt++)ot[Rt]=i.COLOR_ATTACHMENT0+Rt;ot.length=zt.length,At=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,At=!0);At&&i.drawBuffers(ot)}function Me(R){return A!==R?(i.useProgram(R),A=R,!0):!1}let at={[Zi]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};at[Hu]=i.MIN,at[Cu]=i.MAX;let yt={[Bu]:i.ZERO,[Dl]:i.ONE,[Ru]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[Fu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Lu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[vr]:i.ONE_MINUS_SRC_ALPHA,[Nu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[zu]:i.CONSTANT_COLOR,[ku]:i.ONE_MINUS_CONSTANT_COLOR,[Vu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(R,Gt,ot,At,zt,Rt,_e,qe,rn,Ie){if(R===Bi){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(bt(i.BLEND),g=!0),R!==Pl){if(R!==m||Ie!==S){if((p!==Zi||v!==Zi)&&(i.blendEquation(i.FUNC_ADD),p=Zi,v=Zi),Ie)switch(R){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.ONE,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case th:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}x=null,_=null,N=null,D=null,B.set(0,0,0),F=0,m=R,S=Ie}return}zt=zt||Gt,Rt=Rt||ot,_e=_e||At,(Gt!==p||zt!==v)&&(i.blendEquationSeparate(at[Gt],at[zt]),p=Gt,v=zt),(ot!==x||At!==_||Rt!==N||_e!==D)&&(i.blendFuncSeparate(yt[ot],yt[At],yt[Rt],yt[_e]),x=ot,_=At,N=Rt,D=_e),(qe.equals(B)===!1||rn!==F)&&(i.blendColor(qe.r,qe.g,qe.b,rn),B.copy(qe),F=rn),m=R,S=!1}function ee(R,Gt){R.side===Ai?Ft(i.CULL_FACE):bt(i.CULL_FACE);let ot=R.side===Tn;Gt&&(ot=!ot),gt(ot),R.blending===Es&&R.transparent===!1?E(Bi):E(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let At=R.stencilWrite;o.setTest(At),At&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),oe(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?bt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(R){y!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),y=R)}function Nt(R){R!==bu?(bt(i.CULL_FACE),R!==T&&(R===Ql?i.cullFace(i.BACK):R===Pu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),T=R}function Ht(R){R!==J&&(G&&i.lineWidth(R),J=R)}function oe(R,Gt,ot){R?(bt(i.POLYGON_OFFSET_FILL),(V!==Gt||$!==ot)&&(i.polygonOffset(Gt,ot),V=Gt,$=ot)):Ft(i.POLYGON_OFFSET_FILL)}function Lt(R){R?bt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function b(R){R===void 0&&(R=i.TEXTURE0+it-1),Q!==R&&(i.activeTexture(R),Q=R)}function w(R,Gt,ot){ot===void 0&&(Q===null?ot=i.TEXTURE0+it-1:ot=Q);let At=_t[ot];At===void 0&&(At={type:void 0,texture:void 0},_t[ot]=At),(At.type!==R||At.texture!==Gt)&&(Q!==ot&&(i.activeTexture(ot),Q=ot),i.bindTexture(R,Gt||jt[R]),At.type=R,At.texture=Gt)}function Z(){let R=_t[Q];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ft(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ne(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Se(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function wt(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Zt(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function le(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function fe(R){Jt.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Jt.copy(R))}function Qt(R){K.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),K.copy(R))}function Ce(R,Gt){let ot=l.get(Gt);ot===void 0&&(ot=new WeakMap,l.set(Gt,ot));let At=ot.get(R);At===void 0&&(At=i.getUniformBlockIndex(Gt,R.name),ot.set(R,At))}function ve(R,Gt){let At=l.get(Gt).get(R);c.get(Gt)!==At&&(i.uniformBlockBinding(Gt,At,R.__bindingPointIndex),c.set(Gt,At))}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,_t={},f={},u=new WeakMap,d=[],A=null,g=!1,m=null,p=null,x=null,_=null,v=null,N=null,D=null,B=new Te(0,0,0),F=0,S=!1,y=null,T=null,J=null,V=null,$=null,Jt.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:bt,disable:Ft,bindFramebuffer:ce,drawBuffers:re,useProgram:Me,setBlending:E,setMaterial:ee,setFlipSided:gt,setCullFace:Nt,setLineWidth:Ht,setPolygonOffset:oe,setScissorTest:Lt,activeTexture:b,bindTexture:w,unbindTexture:Z,compressedTexImage2D:ct,compressedTexImage3D:pt,texImage2D:Zt,texImage3D:le,updateUBOMapping:Ce,uniformBlockBinding:ve,texStorage2D:Se,texStorage3D:wt,texSubImage2D:ft,texSubImage3D:ne,compressedTexSubImage2D:Ot,compressedTexSubImage3D:Wt,scissor:fe,viewport:Qt,reset:Oe}}function Kh(i,t,e,n){let s=Kg(n);switch(e){case df:return i*t;case Af:return i*t;case mf:return i*t*2;case gf:return i*t/s.components*s.byteLength;case Bl:return i*t/s.components*s.byteLength;case vf:return i*t*2/s.components*s.byteLength;case Rl:return i*t*2/s.components*s.byteLength;case pf:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case ga:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case _a:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case wc:return Math.max(i,16)*Math.max(t,8)/4;case gc:case _c:return Math.max(i,8)*Math.max(t,8)/2;case xc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xa:case Nc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case _f:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case kc:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kg(i){switch(i){case _i:case hf:return{byteLength:1,components:1};case wr:case ff:case Cr:return{byteLength:2,components:1};case Hl:case Cl:return{byteLength:2,components:4};case ts:case El:case mi:return{byteLength:4,components:1};case uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ct,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(b,w){return d?new OffscreenCanvas(b,w):Sa("canvas")}function g(b,w,Z){let ct=1,pt=Lt(b);if((pt.width>Z||pt.height>Z)&&(ct=Z/Math.max(pt.width,pt.height)),ct<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ft=Math.floor(ct*pt.width),ne=Math.floor(ct*pt.height);f===void 0&&(f=A(ft,ne));let Ot=w?A(ft,ne):f;return Ot.width=ft,Ot.height=ne,Ot.getContext("2d").drawImage(b,0,0,ft,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ft+"x"+ne+")."),Ot}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),b;return b}function m(b){return b.generateMipmaps}function p(b){i.generateMipmap(b)}function x(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(b,w,Z,ct,pt=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ft=w;if(w===i.RED&&(Z===i.FLOAT&&(ft=i.R32F),Z===i.HALF_FLOAT&&(ft=i.R16F),Z===i.UNSIGNED_BYTE&&(ft=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.R8UI),Z===i.UNSIGNED_SHORT&&(ft=i.R16UI),Z===i.UNSIGNED_INT&&(ft=i.R32UI),Z===i.BYTE&&(ft=i.R8I),Z===i.SHORT&&(ft=i.R16I),Z===i.INT&&(ft=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ft=i.RG32F),Z===i.HALF_FLOAT&&(ft=i.RG16F),Z===i.UNSIGNED_BYTE&&(ft=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RG16UI),Z===i.UNSIGNED_INT&&(ft=i.RG32UI),Z===i.BYTE&&(ft=i.RG8I),Z===i.SHORT&&(ft=i.RG16I),Z===i.INT&&(ft=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGB16UI),Z===i.UNSIGNED_INT&&(ft=i.RGB32UI),Z===i.BYTE&&(ft=i.RGB8I),Z===i.SHORT&&(ft=i.RGB16I),Z===i.INT&&(ft=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ft=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ft=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ft=i.RGBA32UI),Z===i.BYTE&&(ft=i.RGBA8I),Z===i.SHORT&&(ft=i.RGBA16I),Z===i.INT&&(ft=i.RGBA32I)),w===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ft=i.RGB9_E5),w===i.RGBA){let ne=pt?io:Le.getTransfer(ct);Z===i.FLOAT&&(ft=i.RGBA32F),Z===i.HALF_FLOAT&&(ft=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ft=ne===Ge?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ft=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ft=i.RGB5_A1)}return(ft===i.R16F||ft===i.R32F||ft===i.RG16F||ft===i.RG32F||ft===i.RGBA16F||ft===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ft}function v(b,w){let Z;return b?w===null||w===ts||w===Os?Z=i.DEPTH24_STENCIL8:w===mi?Z=i.DEPTH32F_STENCIL8:w===wr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ts||w===Os?Z=i.DEPTH_COMPONENT24:w===mi?Z=i.DEPTH_COMPONENT32F:w===wr&&(Z=i.DEPTH_COMPONENT16),Z}function N(b,w){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==jn&&b.minFilter!==Ln?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function D(b){let w=b.target;w.removeEventListener("dispose",D),F(w),w.isVideoTexture&&h.delete(w)}function B(b){let w=b.target;w.removeEventListener("dispose",B),y(w)}function F(b){let w=n.get(b);if(w.__webglInit===void 0)return;let Z=b.source,ct=u.get(Z);if(ct){let pt=ct[w.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&S(b),Object.keys(ct).length===0&&u.delete(Z)}n.remove(b)}function S(b){let w=n.get(b);i.deleteTexture(w.__webglTexture);let Z=b.source,ct=u.get(Z);delete ct[w.__cacheKey],a.memory.textures--}function y(b){let w=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(w.__webglFramebuffer[ct]))for(let pt=0;pt<w.__webglFramebuffer[ct].length;pt++)i.deleteFramebuffer(w.__webglFramebuffer[ct][pt]);else i.deleteFramebuffer(w.__webglFramebuffer[ct]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ct])}else{if(Array.isArray(w.__webglFramebuffer))for(let ct=0;ct<w.__webglFramebuffer.length;ct++)i.deleteFramebuffer(w.__webglFramebuffer[ct]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ct=0;ct<w.__webglColorRenderbuffer.length;ct++)w.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ct]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=b.textures;for(let ct=0,pt=Z.length;ct<pt;ct++){let ft=n.get(Z[ct]);ft.__webglTexture&&(i.deleteTexture(ft.__webglTexture),a.memory.textures--),n.remove(Z[ct])}n.remove(b)}let T=0;function J(){T=0}function V(){let b=T;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),T+=1,b}function $(b){let w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function it(b,w){let Z=n.get(b);if(b.isVideoTexture&&Ht(b),b.isRenderTargetTexture===!1&&b.version>0&&Z.__version!==b.version){let ct=b.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Z,b,w);return}}e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function G(b,w){let Z=n.get(b);if(b.version>0&&Z.__version!==b.version){K(Z,b,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function st(b,w){let Z=n.get(b);if(b.version>0&&Z.__version!==b.version){K(Z,b,w);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function O(b,w){let Z=n.get(b);if(b.version>0&&Z.__version!==b.version){ut(Z,b,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let Q={[_r]:i.REPEAT,[Ki]:i.CLAMP_TO_EDGE,[mc]:i.MIRRORED_REPEAT},_t={[jn]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Qi]:i.LINEAR_MIPMAP_LINEAR},Pt={[nd]:i.NEVER,[cd]:i.ALWAYS,[id]:i.LESS,[xf]:i.LEQUAL,[sd]:i.EQUAL,[od]:i.GEQUAL,[rd]:i.GREATER,[ad]:i.NOTEQUAL};function Kt(b,w){if(w.type===mi&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ln||w.magFilter===Po||w.magFilter===qr||w.magFilter===Qi||w.minFilter===Ln||w.minFilter===Po||w.minFilter===qr||w.minFilter===Qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Q[w.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,_t[w.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Pt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===jn||w.minFilter!==qr&&w.minFilter!==Qi||w.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Jt(b,w){let Z=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",D));let ct=w.source,pt=u.get(ct);pt===void 0&&(pt={},u.set(ct,pt));let ft=$(w);if(ft!==b.__cacheKey){pt[ft]===void 0&&(pt[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),pt[ft].usedTimes++;let ne=pt[b.__cacheKey];ne!==void 0&&(pt[b.__cacheKey].usedTimes--,ne.usedTimes===0&&S(w)),b.__cacheKey=ft,b.__webglTexture=pt[ft].texture}return Z}function K(b,w,Z){let ct=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ct=i.TEXTURE_3D);let pt=Jt(b,w),ft=w.source;e.bindTexture(ct,b.__webglTexture,i.TEXTURE0+Z);let ne=n.get(ft);if(ft.version!==ne.__version||pt===!0){e.activeTexture(i.TEXTURE0+Z);let Ot=Le.getPrimaries(Le.workingColorSpace),Wt=w.colorSpace===Hi?null:Le.getPrimaries(w.colorSpace),Se=w.colorSpace===Hi||Ot===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let wt=g(w.image,!1,s.maxTextureSize);wt=oe(w,wt);let Zt=r.convert(w.format,w.colorSpace),le=r.convert(w.type),fe=_(w.internalFormat,Zt,le,w.colorSpace,w.isVideoTexture);Kt(ct,w);let Qt,Ce=w.mipmaps,ve=w.isVideoTexture!==!0,Oe=ne.__version===void 0||pt===!0,R=ft.dataReady,Gt=N(w,wt);if(w.isDepthTexture)fe=v(w.format===Us,w.type),Oe&&(ve?e.texStorage2D(i.TEXTURE_2D,1,fe,wt.width,wt.height):e.texImage2D(i.TEXTURE_2D,0,fe,wt.width,wt.height,0,Zt,le,null));else if(w.isDataTexture)if(Ce.length>0){ve&&Oe&&e.texStorage2D(i.TEXTURE_2D,Gt,fe,Ce[0].width,Ce[0].height);for(let ot=0,At=Ce.length;ot<At;ot++)Qt=Ce[ot],ve?R&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Qt.width,Qt.height,Zt,le,Qt.data):e.texImage2D(i.TEXTURE_2D,ot,fe,Qt.width,Qt.height,0,Zt,le,Qt.data);w.generateMipmaps=!1}else ve?(Oe&&e.texStorage2D(i.TEXTURE_2D,Gt,fe,wt.width,wt.height),R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt.width,wt.height,Zt,le,wt.data)):e.texImage2D(i.TEXTURE_2D,0,fe,wt.width,wt.height,0,Zt,le,wt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&Oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,fe,Ce[0].width,Ce[0].height,wt.depth);for(let ot=0,At=Ce.length;ot<At;ot++)if(Qt=Ce[ot],w.format!==Yn)if(Zt!==null)if(ve){if(R)if(w.layerUpdates.size>0){let zt=Kh(Qt.width,Qt.height,w.format,w.type);for(let Rt of w.layerUpdates){let _e=Qt.data.subarray(Rt*zt/Qt.data.BYTES_PER_ELEMENT,(Rt+1)*zt/Qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,Rt,Qt.width,Qt.height,1,Zt,_e)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Qt.width,Qt.height,wt.depth,Zt,Qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ot,fe,Qt.width,Qt.height,wt.depth,0,Qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?R&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ot,0,0,0,Qt.width,Qt.height,wt.depth,Zt,le,Qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ot,fe,Qt.width,Qt.height,wt.depth,0,Zt,le,Qt.data)}else{ve&&Oe&&e.texStorage2D(i.TEXTURE_2D,Gt,fe,Ce[0].width,Ce[0].height);for(let ot=0,At=Ce.length;ot<At;ot++)Qt=Ce[ot],w.format!==Yn?Zt!==null?ve?R&&e.compressedTexSubImage2D(i.TEXTURE_2D,ot,0,0,Qt.width,Qt.height,Zt,Qt.data):e.compressedTexImage2D(i.TEXTURE_2D,ot,fe,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?R&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Qt.width,Qt.height,Zt,le,Qt.data):e.texImage2D(i.TEXTURE_2D,ot,fe,Qt.width,Qt.height,0,Zt,le,Qt.data)}else if(w.isDataArrayTexture)if(ve){if(Oe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,fe,wt.width,wt.height,wt.depth),R)if(w.layerUpdates.size>0){let ot=Kh(wt.width,wt.height,w.format,w.type);for(let At of w.layerUpdates){let zt=wt.data.subarray(At*ot/wt.data.BYTES_PER_ELEMENT,(At+1)*ot/wt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,At,wt.width,wt.height,1,Zt,le,zt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Zt,le,wt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,fe,wt.width,wt.height,wt.depth,0,Zt,le,wt.data);else if(w.isData3DTexture)ve?(Oe&&e.texStorage3D(i.TEXTURE_3D,Gt,fe,wt.width,wt.height,wt.depth),R&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Zt,le,wt.data)):e.texImage3D(i.TEXTURE_3D,0,fe,wt.width,wt.height,wt.depth,0,Zt,le,wt.data);else if(w.isFramebufferTexture){if(Oe)if(ve)e.texStorage2D(i.TEXTURE_2D,Gt,fe,wt.width,wt.height);else{let ot=wt.width,At=wt.height;for(let zt=0;zt<Gt;zt++)e.texImage2D(i.TEXTURE_2D,zt,fe,ot,At,0,Zt,le,null),ot>>=1,At>>=1}}else if(Ce.length>0){if(ve&&Oe){let ot=Lt(Ce[0]);e.texStorage2D(i.TEXTURE_2D,Gt,fe,ot.width,ot.height)}for(let ot=0,At=Ce.length;ot<At;ot++)Qt=Ce[ot],ve?R&&e.texSubImage2D(i.TEXTURE_2D,ot,0,0,Zt,le,Qt):e.texImage2D(i.TEXTURE_2D,ot,fe,Zt,le,Qt);w.generateMipmaps=!1}else if(ve){if(Oe){let ot=Lt(wt);e.texStorage2D(i.TEXTURE_2D,Gt,fe,ot.width,ot.height)}R&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Zt,le,wt)}else e.texImage2D(i.TEXTURE_2D,0,fe,Zt,le,wt);m(w)&&p(ct),ne.__version=ft.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ut(b,w,Z){if(w.image.length!==6)return;let ct=Jt(b,w),pt=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+Z);let ft=n.get(pt);if(pt.version!==ft.__version||ct===!0){e.activeTexture(i.TEXTURE0+Z);let ne=Le.getPrimaries(Le.workingColorSpace),Ot=w.colorSpace===Hi?null:Le.getPrimaries(w.colorSpace),Wt=w.colorSpace===Hi||ne===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Se=w.isCompressedTexture||w.image[0].isCompressedTexture,wt=w.image[0]&&w.image[0].isDataTexture,Zt=[];for(let At=0;At<6;At++)!Se&&!wt?Zt[At]=g(w.image[At],!0,s.maxCubemapSize):Zt[At]=wt?w.image[At].image:w.image[At],Zt[At]=oe(w,Zt[At]);let le=Zt[0],fe=r.convert(w.format,w.colorSpace),Qt=r.convert(w.type),Ce=_(w.internalFormat,fe,Qt,w.colorSpace),ve=w.isVideoTexture!==!0,Oe=ft.__version===void 0||ct===!0,R=pt.dataReady,Gt=N(w,le);Kt(i.TEXTURE_CUBE_MAP,w);let ot;if(Se){ve&&Oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Ce,le.width,le.height);for(let At=0;At<6;At++){ot=Zt[At].mipmaps;for(let zt=0;zt<ot.length;zt++){let Rt=ot[zt];w.format!==Yn?fe!==null?ve?R&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt,0,0,Rt.width,Rt.height,fe,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt,Ce,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt,0,0,Rt.width,Rt.height,fe,Qt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt,Ce,Rt.width,Rt.height,0,fe,Qt,Rt.data)}}}else{if(ot=w.mipmaps,ve&&Oe){ot.length>0&&Gt++;let At=Lt(Zt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,Ce,At.width,At.height)}for(let At=0;At<6;At++)if(wt){ve?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Zt[At].width,Zt[At].height,fe,Qt,Zt[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ce,Zt[At].width,Zt[At].height,0,fe,Qt,Zt[At].data);for(let zt=0;zt<ot.length;zt++){let _e=ot[zt].image[At].image;ve?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt+1,0,0,_e.width,_e.height,fe,Qt,_e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt+1,Ce,_e.width,_e.height,0,fe,Qt,_e.data)}}else{ve?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,fe,Qt,Zt[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Ce,fe,Qt,Zt[At]);for(let zt=0;zt<ot.length;zt++){let Rt=ot[zt];ve?R&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt+1,0,0,fe,Qt,Rt.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt+1,Ce,fe,Qt,Rt.image[At])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),ft.__version=pt.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function jt(b,w,Z,ct,pt,ft){let ne=r.convert(Z.format,Z.colorSpace),Ot=r.convert(Z.type),Wt=_(Z.internalFormat,ne,Ot,Z.colorSpace),Se=n.get(w),wt=n.get(Z);if(wt.__renderTarget=w,!Se.__hasExternalTextures){let Zt=Math.max(1,w.width>>ft),le=Math.max(1,w.height>>ft);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ft,Wt,Zt,le,w.depth,0,ne,Ot,null):e.texImage2D(pt,ft,Wt,Zt,le,0,ne,Ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,pt,wt.__webglTexture,0,gt(w)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,pt,wt.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(b,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,b),w.depthBuffer){let ct=w.depthTexture,pt=ct&&ct.isDepthTexture?ct.type:null,ft=v(w.stencilBuffer,pt),ne=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=gt(w);Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,ft,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,ft,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ft,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,b)}else{let ct=w.textures;for(let pt=0;pt<ct.length;pt++){let ft=ct[pt],ne=r.convert(ft.format,ft.colorSpace),Ot=r.convert(ft.type),Wt=_(ft.internalFormat,ne,Ot,ft.colorSpace),Se=gt(w);Z&&Nt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Wt,w.width,w.height):Nt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,Wt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Wt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(b,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(w.depthTexture);ct.__renderTarget=w,(!ct.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),it(w.depthTexture,0);let pt=ct.__webglTexture,ft=gt(w);if(w.depthTexture.format===Hs)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(w.depthTexture.format===Us)Nt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function ce(b){let w=n.get(b),Z=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){let ct=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ct){let pt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ct.removeEventListener("dispose",pt)};ct.addEventListener("dispose",pt),w.__depthDisposeCallback=pt}w.__boundDepthTexture=ct}if(b.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ft(w.__webglFramebuffer,b)}else if(Z){w.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ct]),w.__webglDepthbuffer[ct]===void 0)w.__webglDepthbuffer[ct]=i.createRenderbuffer(),bt(w.__webglDepthbuffer[ct],b,!1);else{let pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ft)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),bt(w.__webglDepthbuffer,b,!1);else{let ct=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(b,w,Z){let ct=n.get(b);w!==void 0&&jt(ct.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&ce(b)}function Me(b){let w=b.texture,Z=n.get(b),ct=n.get(w);b.addEventListener("dispose",B);let pt=b.textures,ft=b.isWebGLCubeRenderTarget===!0,ne=pt.length>1;if(ne||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=w.version,a.memory.textures++),ft){Z.__webglFramebuffer=[];for(let Ot=0;Ot<6;Ot++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[Ot]=[];for(let Wt=0;Wt<w.mipmaps.length;Wt++)Z.__webglFramebuffer[Ot][Wt]=i.createFramebuffer()}else Z.__webglFramebuffer[Ot]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ot=0;Ot<w.mipmaps.length;Ot++)Z.__webglFramebuffer[Ot]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(ne)for(let Ot=0,Wt=pt.length;Ot<Wt;Ot++){let Se=n.get(pt[Ot]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&Nt(b)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ot=0;Ot<pt.length;Ot++){let Wt=pt[Ot];Z.__webglColorRenderbuffer[Ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ot]);let Se=r.convert(Wt.format,Wt.colorSpace),wt=r.convert(Wt.type),Zt=_(Wt.internalFormat,Se,wt,Wt.colorSpace,b.isXRRenderTarget===!0),le=gt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Zt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),bt(Z.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,w);for(let Ot=0;Ot<6;Ot++)if(w.mipmaps&&w.mipmaps.length>0)for(let Wt=0;Wt<w.mipmaps.length;Wt++)jt(Z.__webglFramebuffer[Ot][Wt],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,Wt);else jt(Z.__webglFramebuffer[Ot],b,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ne){for(let Ot=0,Wt=pt.length;Ot<Wt;Ot++){let Se=pt[Ot],wt=n.get(Se);e.bindTexture(i.TEXTURE_2D,wt.__webglTexture),Kt(i.TEXTURE_2D,Se),jt(Z.__webglFramebuffer,b,Se,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,0),m(Se)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Ot=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Ot=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ot,ct.__webglTexture),Kt(Ot,w),w.mipmaps&&w.mipmaps.length>0)for(let Wt=0;Wt<w.mipmaps.length;Wt++)jt(Z.__webglFramebuffer[Wt],b,w,i.COLOR_ATTACHMENT0,Ot,Wt);else jt(Z.__webglFramebuffer,b,w,i.COLOR_ATTACHMENT0,Ot,0);m(w)&&p(Ot),e.unbindTexture()}b.depthBuffer&&ce(b)}function at(b){let w=b.textures;for(let Z=0,ct=w.length;Z<ct;Z++){let pt=w[Z];if(m(pt)){let ft=x(b),ne=n.get(pt).__webglTexture;e.bindTexture(ft,ne),p(ft),e.unbindTexture()}}}let yt=[],E=[];function ee(b){if(b.samples>0){if(Nt(b)===!1){let w=b.textures,Z=b.width,ct=b.height,pt=i.COLOR_BUFFER_BIT,ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(b),Ot=w.length>1;if(Ot)for(let Wt=0;Wt<w.length;Wt++)e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let Wt=0;Wt<w.length;Wt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);let Se=n.get(w[Wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Se,0)}i.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,pt,i.NEAREST),c===!0&&(yt.length=0,E.length=0,yt.push(i.COLOR_ATTACHMENT0+Wt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(yt.push(ft),E.push(ft),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ot)for(let Wt=0;Wt<w.length;Wt++){e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);let Se=n.get(w[Wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Wt,i.TEXTURE_2D,Se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let w=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function gt(b){return Math.min(s.maxSamples,b.samples)}function Nt(b){let w=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ht(b){let w=a.render.frame;h.get(b)!==w&&(h.set(b,w),b.update())}function oe(b,w){let Z=b.colorSpace,ct=b.format,pt=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||Z!==qs&&Z!==Hi&&(Le.getTransfer(Z)===Ge?(ct!==Yn||pt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function Lt(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=V,this.resetTextureUnits=J,this.setTexture2D=it,this.setTexture2DArray=G,this.setTexture3D=st,this.setTextureCube=O,this.rebindTextures=re,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=jt,this.useMultisampledRTT=Nt}function t0(i,t){function e(n,s=Hi){let r,a=Le.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.BYTE;if(n===ff)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===El)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===mi)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===df)return i.ALPHA;if(n===pf)return i.RGB;if(n===Yn)return i.RGBA;if(n===Af)return i.LUMINANCE;if(n===mf)return i.LUMINANCE_ALPHA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Us)return i.DEPTH_STENCIL;if(n===gf)return i.RED;if(n===Bl)return i.RED_INTEGER;if(n===vf)return i.RG;if(n===Rl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===ga||n===va||n===_a||n===wa)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gc||n===vc||n===_c||n===wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===gc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xc||n===yc)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===bc||n===Pc||n===Dc||n===Tc||n===Ec||n===Hc||n===Cc||n===Bc||n===Rc||n===Ic||n===Lc||n===Oc||n===Uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===Nc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===zc||n===kc||n===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sl=class extends xn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ci=class extends En{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),p=this._getHandJoint(l,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,A=.005;l.inputState.pinching&&u>d+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},n0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,i0=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Un({vertexShader:n0,fragmentShader:i0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new yn(new zs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends Li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,d=null,A=null,g=new rl,m=e.getContextAttributes(),p=null,x=null,_=[],v=[],N=new Ct,D=null,B=new xn;B.viewport=new je;let F=new xn;F.viewport=new je;let S=[B,F],y=new sl,T=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ut=_[K];return ut===void 0&&(ut=new Ar,_[K]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(K){let ut=_[K];return ut===void 0&&(ut=new Ar,_[K]=ut),ut.getGripSpace()},this.getHand=function(K){let ut=_[K];return ut===void 0&&(ut=new Ar,_[K]=ut),ut.getHandSpace()};function V(K){let ut=v.indexOf(K.inputSource);if(ut===-1)return;let jt=_[ut];jt!==void 0&&(jt.update(K.inputSource,K.frame,l||a),jt.dispatchEvent({type:K.type,data:K.inputSource}))}function $(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",it);for(let K=0;K<_.length;K++){let ut=v[K];ut!==null&&(v[K]=null,_[K].disconnect(ut))}T=null,J=null,g.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,x=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",$),s.addEventListener("inputsourceschange",it),m.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){let ut={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Zn(d.framebufferWidth,d.framebufferHeight,{format:Yn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let ut=null,jt=null,bt=null;m.depth&&(bt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=m.stencil?Us:Hs,jt=m.stencil?Os:ts);let Ft={colorFormat:e.RGBA8,depthFormat:bt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Ft),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Zn(u.textureWidth,u.textureHeight,{format:Yn,type:_i,depthTexture:new Ra(u.textureWidth,u.textureHeight,jt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(K){for(let ut=0;ut<K.removed.length;ut++){let jt=K.removed[ut],bt=v.indexOf(jt);bt>=0&&(v[bt]=null,_[bt].disconnect(jt))}for(let ut=0;ut<K.added.length;ut++){let jt=K.added[ut],bt=v.indexOf(jt);if(bt===-1){for(let ce=0;ce<_.length;ce++)if(ce>=v.length){v.push(jt),bt=ce;break}else if(v[ce]===null){v[ce]=jt,bt=ce;break}if(bt===-1)break}let Ft=_[bt];Ft&&Ft.connect(jt)}}let G=new W,st=new W;function O(K,ut,jt){G.setFromMatrixPosition(ut.matrixWorld),st.setFromMatrixPosition(jt.matrixWorld);let bt=G.distanceTo(st),Ft=ut.projectionMatrix.elements,ce=jt.projectionMatrix.elements,re=Ft[14]/(Ft[10]-1),Me=Ft[14]/(Ft[10]+1),at=(Ft[9]+1)/Ft[5],yt=(Ft[9]-1)/Ft[5],E=(Ft[8]-1)/Ft[0],ee=(ce[8]+1)/ce[0],gt=re*E,Nt=re*ee,Ht=bt/(-E+ee),oe=Ht*-E;if(ut.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(oe),K.translateZ(Ht),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ft[10]===-1)K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse);else{let Lt=re+Ht,b=Me+Ht,w=gt-oe,Z=Nt+(bt-oe),ct=at*Me/b*Lt,pt=yt*Me/b*Lt;K.projectionMatrix.makePerspective(w,Z,ct,pt,Lt,b),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function Q(K,ut){ut===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ut.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ut=K.near,jt=K.far;g.texture!==null&&(g.depthNear>0&&(ut=g.depthNear),g.depthFar>0&&(jt=g.depthFar)),y.near=F.near=B.near=ut,y.far=F.far=B.far=jt,(T!==y.near||J!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,J=y.far),B.layers.mask=K.layers.mask|2,F.layers.mask=K.layers.mask|4,y.layers.mask=B.layers.mask|F.layers.mask;let bt=K.parent,Ft=y.cameras;Q(y,bt);for(let ce=0;ce<Ft.length;ce++)Q(Ft[ce],bt);Ft.length===2?O(y,B,F):y.projectionMatrix.copy(B.projectionMatrix),_t(K,y,bt)};function _t(K,ut,jt){jt===null?K.matrix.copy(ut.matrixWorld):(K.matrix.copy(jt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ut.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ut.projectionMatrix),K.projectionMatrixInverse.copy(ut.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Wc*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Pt=null;function Kt(K,ut){if(h=ut.getViewerPose(l||a),A=ut,h!==null){let jt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let bt=!1;jt.length!==y.cameras.length&&(y.cameras.length=0,bt=!0);for(let ce=0;ce<jt.length;ce++){let re=jt[ce],Me=null;if(d!==null)Me=d.getViewport(re);else{let yt=f.getViewSubImage(u,re);Me=yt.viewport,ce===0&&(t.setRenderTargetTextures(x,yt.colorTexture,u.ignoreDepthValues?void 0:yt.depthStencilTexture),t.setRenderTarget(x))}let at=S[ce];at===void 0&&(at=new xn,at.layers.enable(ce),at.viewport=new je,S[ce]=at),at.matrix.fromArray(re.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(re.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Me.x,Me.y,Me.width,Me.height),ce===0&&(y.matrix.copy(at.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),bt===!0&&y.cameras.push(at)}let Ft=s.enabledFeatures;if(Ft&&Ft.includes("depth-sensing")){let ce=f.getDepthInformation(jt[0]);ce&&ce.isValid&&ce.texture&&g.init(t,ce,s.renderState)}}for(let jt=0;jt<_.length;jt++){let bt=v[jt],Ft=_[jt];bt!==null&&Ft!==void 0&&Ft.update(bt,ut,l||a)}Pt&&Pt(K,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),A=null}let Jt=new bf;Jt.setAnimationLoop(Kt),this.setAnimationLoop=function(K){Pt=K},this.dispose=function(){}}},Yi=new On,s0=new Je;function r0(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Sf(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),A(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,x,_):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Tn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Tn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,Yi.copy(v),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),m.envMapRotation.value.setFromMatrix4(s0.makeRotationFromEuler(Yi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function A(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,_){let v=_.program;n.uniformBlockBinding(x,v)}function l(x,_){let v=s[x.id];v===void 0&&(A(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));let N=_.program;n.updateUBOMapping(x,N);let D=t.render.frame;r[x.id]!==D&&(u(x),r[x.id]=D)}function h(x){let _=f();x.__bindingPointIndex=_;let v=i.createBuffer(),N=x.__size,D=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function f(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){let _=s[x.id],v=x.uniforms,N=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let D=0,B=v.length;D<B;D++){let F=Array.isArray(v[D])?v[D]:[v[D]];for(let S=0,y=F.length;S<y;S++){let T=F[S];if(d(T,D,S,N)===!0){let J=T.__offset,V=Array.isArray(T.value)?T.value:[T.value],$=0;for(let it=0;it<V.length;it++){let G=V[it],st=g(G);typeof G=="number"||typeof G=="boolean"?(T.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,J+$,T.__data)):G.isMatrix3?(T.__data[0]=G.elements[0],T.__data[1]=G.elements[1],T.__data[2]=G.elements[2],T.__data[3]=0,T.__data[4]=G.elements[3],T.__data[5]=G.elements[4],T.__data[6]=G.elements[5],T.__data[7]=0,T.__data[8]=G.elements[6],T.__data[9]=G.elements[7],T.__data[10]=G.elements[8],T.__data[11]=0):(G.toArray(T.__data,$),$+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,v,N){let D=x.value,B=_+"_"+v;if(N[B]===void 0)return typeof D=="number"||typeof D=="boolean"?N[B]=D:N[B]=D.clone(),!0;{let F=N[B];if(typeof D=="number"||typeof D=="boolean"){if(F!==D)return N[B]=D,!0}else if(F.equals(D)===!1)return F.copy(D),!0}return!1}function A(x){let _=x.uniforms,v=0,N=16;for(let B=0,F=_.length;B<F;B++){let S=Array.isArray(_[B])?_[B]:[_[B]];for(let y=0,T=S.length;y<T;y++){let J=S[y],V=Array.isArray(J.value)?J.value:[J.value];for(let $=0,it=V.length;$<it;$++){let G=V[$],st=g(G),O=v%N,Q=O%st.boundary,_t=O+Q;v+=Q,_t!==0&&N-_t<st.storage&&(v+=N-_t),J.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=v,v+=st.storage}}}let D=v%N;return D>0&&(v+=N-D),x.__size=v,x.__cache={},this}function g(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ia=class{constructor(t={}){let{canvas:e=hd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let A=new Uint32Array(4),g=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dn,this.toneMapping=Ri,this.toneMappingExposure=1;let v=this,N=!1,D=0,B=0,F=null,S=-1,y=null,T=new je,J=new je,V=null,$=new Te(0),it=0,G=e.width,st=e.height,O=1,Q=null,_t=null,Pt=new je(0,0,G,st),Kt=new je(0,0,G,st),Jt=!1,K=new Mr,ut=!1,jt=!1,bt=new Je,Ft=new Je,ce=new W,re=new je,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function yt(){return F===null?O:1}let E=n;function ee(M,X){return e.getContext(M,X)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bl}`),e.addEventListener("webglcontextlost",At,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),E===null){let X="webgl2";if(E=ee(X,M),E===null)throw ee(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let gt,Nt,Ht,oe,Lt,b,w,Z,ct,pt,ft,ne,Ot,Wt,Se,wt,Zt,le,fe,Qt,Ce,ve,Oe,R;function Gt(){gt=new ym(E),gt.init(),ve=new t0(E,gt),Nt=new mm(E,gt,t,ve),Ht=new Jg(E,gt),Nt.reverseDepthBuffer&&u&&Ht.buffers.depth.setReversed(!0),oe=new bm(E),Lt=new Ng,b=new Qg(E,gt,Ht,Lt,Nt,ve,oe),w=new vm(v),Z=new xm(v),ct=new Bd(E),Oe=new pm(E,ct),pt=new Mm(E,ct,oe,Oe),ft=new Dm(E,pt,ct,oe),fe=new Pm(E,Nt,b),wt=new gm(Lt),ne=new Ug(v,w,Z,gt,Nt,Oe,wt),Ot=new r0(v,Lt),Wt=new zg,Se=new qg(gt),le=new dm(v,w,Z,Ht,ft,d,c),Zt=new Zg(v,ft,Nt),R=new a0(E,oe,Nt,Ht),Qt=new Am(E,gt,oe),Ce=new Sm(E,gt,oe),oe.programs=ne.programs,v.capabilities=Nt,v.extensions=gt,v.properties=Lt,v.renderLists=Wt,v.shadowMap=Zt,v.state=Ht,v.info=oe}Gt();let ot=new al(v,E);this.xr=ot,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let M=gt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=gt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(M){M!==void 0&&(O=M,this.setSize(G,st,!1))},this.getSize=function(M){return M.set(G,st)},this.setSize=function(M,X,tt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=M,st=X,e.width=Math.floor(M*O),e.height=Math.floor(X*O),tt===!0&&(e.style.width=M+"px",e.style.height=X+"px"),this.setViewport(0,0,M,X)},this.getDrawingBufferSize=function(M){return M.set(G*O,st*O).floor()},this.setDrawingBufferSize=function(M,X,tt){G=M,st=X,O=tt,e.width=Math.floor(M*tt),e.height=Math.floor(X*tt),this.setViewport(0,0,M,X)},this.getCurrentViewport=function(M){return M.copy(T)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,X,tt,et){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,X,tt,et),Ht.viewport(T.copy(Pt).multiplyScalar(O).round())},this.getScissor=function(M){return M.copy(Kt)},this.setScissor=function(M,X,tt,et){M.isVector4?Kt.set(M.x,M.y,M.z,M.w):Kt.set(M,X,tt,et),Ht.scissor(J.copy(Kt).multiplyScalar(O).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(M){Ht.setScissorTest(Jt=M)},this.setOpaqueSort=function(M){Q=M},this.setTransparentSort=function(M){_t=M},this.getClearColor=function(M){return M.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor.apply(le,arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha.apply(le,arguments)},this.clear=function(M=!0,X=!0,tt=!0){let et=0;if(M){let j=!1;if(F!==null){let Tt=F.texture.format;j=Tt===Il||Tt===Rl||Tt===Bl}if(j){let Tt=F.texture.type,qt=Tt===_i||Tt===ts||Tt===wr||Tt===Os||Tt===Hl||Tt===Cl,P=le.getClearColor(),H=le.getClearAlpha(),I=P.r,q=P.g,U=P.b;qt?(A[0]=I,A[1]=q,A[2]=U,A[3]=H,E.clearBufferuiv(E.COLOR,0,A)):(g[0]=I,g[1]=q,g[2]=U,g[3]=H,E.clearBufferiv(E.COLOR,0,g))}else et|=E.COLOR_BUFFER_BIT}X&&(et|=E.DEPTH_BUFFER_BIT),tt&&(et|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",At,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Wt.dispose(),Se.dispose(),Lt.dispose(),w.dispose(),Z.dispose(),ft.dispose(),Oe.dispose(),R.dispose(),ne.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",sr),ot.removeEventListener("sessionend",us),ai.stop()};function At(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),N=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),N=!1;let M=oe.autoReset,X=Zt.enabled,tt=Zt.autoUpdate,et=Zt.needsUpdate,j=Zt.type;Gt(),oe.autoReset=M,Zt.enabled=X,Zt.autoUpdate=tt,Zt.needsUpdate=et,Zt.type=j}function Rt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _e(M){let X=M.target;X.removeEventListener("dispose",_e),qe(X)}function qe(M){rn(M),Lt.remove(M)}function rn(M){let X=Lt.get(M).programs;X!==void 0&&(X.forEach(function(tt){ne.releaseProgram(tt)}),M.isShaderMaterial&&ne.releaseShaderCache(M))}this.renderBufferDirect=function(M,X,tt,et,j,Tt){X===null&&(X=Me);let qt=j.isMesh&&j.matrixWorld.determinant()<0,P=oi(M,X,tt,et,j);Ht.setMaterial(et,qt);let H=tt.index,I=1;if(et.wireframe===!0){if(H=pt.getWireframeAttribute(tt),H===void 0)return;I=2}let q=tt.drawRange,U=tt.attributes.position,k=q.start*I,L=(q.start+q.count)*I;Tt!==null&&(k=Math.max(k,Tt.start*I),L=Math.min(L,(Tt.start+Tt.count)*I)),H!==null?(k=Math.max(k,0),L=Math.min(L,H.count)):U!=null&&(k=Math.max(k,0),L=Math.min(L,U.count));let nt=L-k;if(nt<0||nt===1/0)return;Oe.setup(j,et,P,tt,H);let rt,z=Qt;if(H!==null&&(rt=ct.get(H),z=Ce,z.setIndex(rt)),j.isMesh)et.wireframe===!0?(Ht.setLineWidth(et.wireframeLinewidth*yt()),z.setMode(E.LINES)):z.setMode(E.TRIANGLES);else if(j.isLine){let Y=et.linewidth;Y===void 0&&(Y=1),Ht.setLineWidth(Y*yt()),j.isLineSegments?z.setMode(E.LINES):j.isLineLoop?z.setMode(E.LINE_LOOP):z.setMode(E.LINE_STRIP)}else j.isPoints?z.setMode(E.POINTS):j.isSprite&&z.setMode(E.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)z.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))z.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Y=j._multiDrawStarts,Dt=j._multiDrawCounts,lt=j._multiDrawCount,St=H?ct.get(H).bytesPerElement:1,Bt=Lt.get(et).currentProgram.getUniforms();for(let Xt=0;Xt<lt;Xt++)Bt.setValue(E,"_gl_DrawID",Xt),z.render(Y[Xt]/St,Dt[Xt])}else if(j.isInstancedMesh)z.renderInstances(k,nt,j.count);else if(tt.isInstancedBufferGeometry){let Y=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Dt=Math.min(tt.instanceCount,Y);z.renderInstances(k,nt,Dt)}else z.render(k,nt)};function Ie(M,X,tt){M.transparent===!0&&M.side===Ai&&M.forceSinglePass===!1?(M.side=Tn,M.needsUpdate=!0,ki(M,X,tt),M.side=ei,M.needsUpdate=!0,ki(M,X,tt),M.side=Ai):ki(M,X,tt)}this.compile=function(M,X,tt=null){tt===null&&(tt=M),p=Se.get(tt),p.init(X),_.push(p),tt.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),M!==tt&&M.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let et=new Set;return M.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let qt=0;qt<Tt.length;qt++){let P=Tt[qt];Ie(P,tt,j),et.add(P)}else Ie(Tt,tt,j),et.add(Tt)}),_.pop(),p=null,et},this.compileAsync=function(M,X,tt=null){let et=this.compile(M,X,tt);return new Promise(j=>{function Tt(){if(et.forEach(function(qt){Lt.get(qt).currentProgram.isReady()&&et.delete(qt)}),et.size===0){j(M);return}setTimeout(Tt,10)}gt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Sn=null;function Rn(M){Sn&&Sn(M)}function sr(){ai.stop()}function us(){ai.start()}let ai=new bf;ai.setAnimationLoop(Rn),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(M){Sn=M,ot.setAnimationLoop(M),M===null?ai.stop():ai.start()},ot.addEventListener("sessionstart",sr),ot.addEventListener("sessionend",us),this.render=function(M,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(X),X=ot.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,X,F),p=Se.get(M,_.length),p.init(X),_.push(p),Ft.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),K.setFromProjectionMatrix(Ft),jt=this.localClippingEnabled,ut=wt.init(this.clippingPlanes,jt),m=Wt.get(M,x.length),m.init(),x.push(m),ot.enabled===!0&&ot.isPresenting===!0){let Tt=v.xr.getDepthSensingMesh();Tt!==null&&Gn(Tt,X,-1/0,v.sortObjects)}Gn(M,X,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Q,_t),at=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,at&&le.addToRenderList(m,M),this.info.render.frame++,ut===!0&&wt.beginShadows();let tt=p.state.shadowsArray;Zt.render(tt,M,X),ut===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,j=m.transmissive;if(p.setupLights(),X.isArrayCamera){let Tt=X.cameras;if(j.length>0)for(let qt=0,P=Tt.length;qt<P;qt++){let H=Tt[qt];Kn(et,j,M,H)}at&&le.render(M);for(let qt=0,P=Tt.length;qt<P;qt++){let H=Tt[qt];zi(m,M,H,H.viewport)}}else j.length>0&&Kn(et,j,M,X),at&&le.render(M),zi(m,M,X);F!==null&&(b.updateMultisampleRenderTarget(F),b.updateRenderTargetMipmap(F)),M.isScene===!0&&M.onAfterRender(v,M,X),Oe.resetDefaultState(),S=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],ut===!0&&wt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Gn(M,X,tt,et){if(M.visible===!1)return;if(M.layers.test(X.layers)){if(M.isGroup)tt=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(X);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||K.intersectsSprite(M)){et&&re.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ft);let qt=ft.update(M),P=M.material;P.visible&&m.push(M,qt,P,tt,re.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||K.intersectsObject(M))){let qt=ft.update(M),P=M.material;if(et&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),re.copy(M.boundingSphere.center)):(qt.boundingSphere===null&&qt.computeBoundingSphere(),re.copy(qt.boundingSphere.center)),re.applyMatrix4(M.matrixWorld).applyMatrix4(Ft)),Array.isArray(P)){let H=qt.groups;for(let I=0,q=H.length;I<q;I++){let U=H[I],k=P[U.materialIndex];k&&k.visible&&m.push(M,qt,k,tt,re.z,U)}}else P.visible&&m.push(M,qt,P,tt,re.z,null)}}let Tt=M.children;for(let qt=0,P=Tt.length;qt<P;qt++)Gn(Tt[qt],X,tt,et)}function zi(M,X,tt,et){let j=M.opaque,Tt=M.transmissive,qt=M.transparent;p.setupLightsView(tt),ut===!0&&wt.setGlobalState(v.clippingPlanes,tt),et&&Ht.viewport(T.copy(et)),j.length>0&&Qn(j,X,tt),Tt.length>0&&Qn(Tt,X,tt),qt.length>0&&Qn(qt,X,tt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Kn(M,X,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new Zn(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Cr:_i,minFilter:Qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));let Tt=p.state.transmissionRenderTarget[et.id],qt=et.viewport||T;Tt.setSize(qt.z,qt.w);let P=v.getRenderTarget();v.setRenderTarget(Tt),v.getClearColor($),it=v.getClearAlpha(),it<1&&v.setClearColor(16777215,.5),v.clear(),at&&le.render(tt);let H=v.toneMapping;v.toneMapping=Ri;let I=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),ut===!0&&wt.setGlobalState(v.clippingPlanes,et),Qn(M,tt,et),b.updateMultisampleRenderTarget(Tt),b.updateRenderTargetMipmap(Tt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let U=0,k=X.length;U<k;U++){let L=X[U],nt=L.object,rt=L.geometry,z=L.material,Y=L.group;if(z.side===Ai&&nt.layers.test(et.layers)){let Dt=z.side;z.side=Tn,z.needsUpdate=!0,rr(nt,tt,et,rt,z,Y),z.side=Dt,z.needsUpdate=!0,q=!0}}q===!0&&(b.updateMultisampleRenderTarget(Tt),b.updateRenderTargetMipmap(Tt))}v.setRenderTarget(P),v.setClearColor($,it),I!==void 0&&(et.viewport=I),v.toneMapping=H}function Qn(M,X,tt){let et=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Tt=M.length;j<Tt;j++){let qt=M[j],P=qt.object,H=qt.geometry,I=et===null?qt.material:et,q=qt.group;P.layers.test(tt.layers)&&rr(P,X,tt,H,I,q)}}function rr(M,X,tt,et,j,Tt){M.onBeforeRender(v,X,tt,et,j,Tt),M.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),j.onBeforeRender(v,X,tt,et,M,Tt),j.transparent===!0&&j.side===Ai&&j.forceSinglePass===!1?(j.side=Tn,j.needsUpdate=!0,v.renderBufferDirect(tt,X,et,j,M,Tt),j.side=ei,j.needsUpdate=!0,v.renderBufferDirect(tt,X,et,j,M,Tt),j.side=Ai):v.renderBufferDirect(tt,X,et,j,M,Tt),M.onAfterRender(v,X,tt,et,j,Tt)}function ki(M,X,tt){X.isScene!==!0&&(X=Me);let et=Lt.get(M),j=p.state.lights,Tt=p.state.shadowsArray,qt=j.state.version,P=ne.getParameters(M,j.state,Tt,X,tt),H=ne.getProgramCacheKey(P),I=et.programs;et.environment=M.isMeshStandardMaterial?X.environment:null,et.fog=X.fog,et.envMap=(M.isMeshStandardMaterial?Z:w).get(M.envMap||et.environment),et.envMapRotation=et.environment!==null&&M.envMap===null?X.environmentRotation:M.envMapRotation,I===void 0&&(M.addEventListener("dispose",_e),I=new Map,et.programs=I);let q=I.get(H);if(q!==void 0){if(et.currentProgram===q&&et.lightsStateVersion===qt)return Gr(M,P),q}else P.uniforms=ne.getUniforms(M),M.onBeforeCompile(P,v),q=ne.acquireProgram(P,H),I.set(H,q),et.uniforms=P.uniforms;let U=et.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(U.clippingPlanes=wt.uniform),Gr(M,P),et.needsLights=bn(M),et.lightsStateVersion=qt,et.needsLights&&(U.ambientLightColor.value=j.state.ambient,U.lightProbe.value=j.state.probe,U.directionalLights.value=j.state.directional,U.directionalLightShadows.value=j.state.directionalShadow,U.spotLights.value=j.state.spot,U.spotLightShadows.value=j.state.spotShadow,U.rectAreaLights.value=j.state.rectArea,U.ltc_1.value=j.state.rectAreaLTC1,U.ltc_2.value=j.state.rectAreaLTC2,U.pointLights.value=j.state.point,U.pointLightShadows.value=j.state.pointShadow,U.hemisphereLights.value=j.state.hemi,U.directionalShadowMap.value=j.state.directionalShadowMap,U.directionalShadowMatrix.value=j.state.directionalShadowMatrix,U.spotShadowMap.value=j.state.spotShadowMap,U.spotLightMatrix.value=j.state.spotLightMatrix,U.spotLightMap.value=j.state.spotLightMap,U.pointShadowMap.value=j.state.pointShadowMap,U.pointShadowMatrix.value=j.state.pointShadowMatrix),et.currentProgram=q,et.uniformsList=null,q}function Vr(M){if(M.uniformsList===null){let X=M.currentProgram.getUniforms();M.uniformsList=Bs.seqWithValue(X.seq,M.uniforms)}return M.uniformsList}function Gr(M,X){let tt=Lt.get(M);tt.outputColorSpace=X.outputColorSpace,tt.batching=X.batching,tt.batchingColor=X.batchingColor,tt.instancing=X.instancing,tt.instancingColor=X.instancingColor,tt.instancingMorph=X.instancingMorph,tt.skinning=X.skinning,tt.morphTargets=X.morphTargets,tt.morphNormals=X.morphNormals,tt.morphColors=X.morphColors,tt.morphTargetsCount=X.morphTargetsCount,tt.numClippingPlanes=X.numClippingPlanes,tt.numIntersection=X.numClipIntersection,tt.vertexAlphas=X.vertexAlphas,tt.vertexTangents=X.vertexTangents,tt.toneMapping=X.toneMapping}function oi(M,X,tt,et,j){X.isScene!==!0&&(X=Me),b.resetTextureUnits();let Tt=X.fog,qt=et.isMeshStandardMaterial?X.environment:null,P=F===null?v.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:qs,H=(et.isMeshStandardMaterial?Z:w).get(et.envMap||qt),I=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,q=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),U=!!tt.morphAttributes.position,k=!!tt.morphAttributes.normal,L=!!tt.morphAttributes.color,nt=Ri;et.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(nt=v.toneMapping);let rt=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,z=rt!==void 0?rt.length:0,Y=Lt.get(et),Dt=p.state.lights;if(ut===!0&&(jt===!0||M!==y)){let xt=M===y&&et.id===S;wt.setState(et,M,xt)}let lt=!1;et.version===Y.__version?(Y.needsLights&&Y.lightsStateVersion!==Dt.state.version||Y.outputColorSpace!==P||j.isBatchedMesh&&Y.batching===!1||!j.isBatchedMesh&&Y.batching===!0||j.isBatchedMesh&&Y.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Y.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Y.instancing===!1||!j.isInstancedMesh&&Y.instancing===!0||j.isSkinnedMesh&&Y.skinning===!1||!j.isSkinnedMesh&&Y.skinning===!0||j.isInstancedMesh&&Y.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Y.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Y.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Y.instancingMorph===!1&&j.morphTexture!==null||Y.envMap!==H||et.fog===!0&&Y.fog!==Tt||Y.numClippingPlanes!==void 0&&(Y.numClippingPlanes!==wt.numPlanes||Y.numIntersection!==wt.numIntersection)||Y.vertexAlphas!==I||Y.vertexTangents!==q||Y.morphTargets!==U||Y.morphNormals!==k||Y.morphColors!==L||Y.toneMapping!==nt||Y.morphTargetsCount!==z)&&(lt=!0):(lt=!0,Y.__version=et.version);let St=Y.currentProgram;lt===!0&&(St=ki(et,X,j));let Bt=!1,Xt=!1,Yt=!1,Ut=St.getUniforms(),me=Y.uniforms;if(Ht.useProgram(St.program)&&(Bt=!0,Xt=!0,Yt=!0),et.id!==S&&(S=et.id,Xt=!0),Bt||y!==M){Ht.buffers.depth.getReversed()?(bt.copy(M.projectionMatrix),ud(bt),dd(bt),Ut.setValue(E,"projectionMatrix",bt)):Ut.setValue(E,"projectionMatrix",M.projectionMatrix),Ut.setValue(E,"viewMatrix",M.matrixWorldInverse);let It=Ut.map.cameraPosition;It!==void 0&&It.setValue(E,ce.setFromMatrixPosition(M.matrixWorld)),Nt.logarithmicDepthBuffer&&Ut.setValue(E,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&Ut.setValue(E,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,Xt=!0,Yt=!0)}if(j.isSkinnedMesh){Ut.setOptional(E,j,"bindMatrix"),Ut.setOptional(E,j,"bindMatrixInverse");let xt=j.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),Ut.setValue(E,"boneTexture",xt.boneTexture,b))}j.isBatchedMesh&&(Ut.setOptional(E,j,"batchingTexture"),Ut.setValue(E,"batchingTexture",j._matricesTexture,b),Ut.setOptional(E,j,"batchingIdTexture"),Ut.setValue(E,"batchingIdTexture",j._indirectTexture,b),Ut.setOptional(E,j,"batchingColorTexture"),j._colorsTexture!==null&&Ut.setValue(E,"batchingColorTexture",j._colorsTexture,b));let ae=tt.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0)&&fe.update(j,tt,St),(Xt||Y.receiveShadow!==j.receiveShadow)&&(Y.receiveShadow=j.receiveShadow,Ut.setValue(E,"receiveShadow",j.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(me.envMap.value=H,me.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&X.environment!==null&&(me.envMapIntensity.value=X.environmentIntensity),Xt&&(Ut.setValue(E,"toneMappingExposure",v.toneMappingExposure),Y.needsLights&&Mi(me,Yt),Tt&&et.fog===!0&&Ot.refreshFogUniforms(me,Tt),Ot.refreshMaterialUniforms(me,et,O,st,p.state.transmissionRenderTarget[M.id]),Bs.upload(E,Vr(Y),me,b)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Bs.upload(E,Vr(Y),me,b),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&Ut.setValue(E,"center",j.center),Ut.setValue(E,"modelViewMatrix",j.modelViewMatrix),Ut.setValue(E,"normalMatrix",j.normalMatrix),Ut.setValue(E,"modelMatrix",j.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let xt=et.uniformsGroups;for(let It=0,de=xt.length;It<de;It++){let ue=xt[It];R.update(ue,St),R.bind(ue,St)}}return St}function Mi(M,X){M.ambientLightColor.needsUpdate=X,M.lightProbe.needsUpdate=X,M.directionalLights.needsUpdate=X,M.directionalLightShadows.needsUpdate=X,M.pointLights.needsUpdate=X,M.pointLightShadows.needsUpdate=X,M.spotLights.needsUpdate=X,M.spotLightShadows.needsUpdate=X,M.rectAreaLights.needsUpdate=X,M.hemisphereLights.needsUpdate=X}function bn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(M,X,tt){Lt.get(M.texture).__webglTexture=X,Lt.get(M.depthTexture).__webglTexture=tt;let et=Lt.get(M);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||gt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,X){let tt=Lt.get(M);tt.__webglFramebuffer=X,tt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(M,X=0,tt=0){F=M,D=X,B=tt;let et=!0,j=null,Tt=!1,qt=!1;if(M){let H=Lt.get(M);if(H.__useDefaultFramebuffer!==void 0)Ht.bindFramebuffer(E.FRAMEBUFFER,null),et=!1;else if(H.__webglFramebuffer===void 0)b.setupRenderTarget(M);else if(H.__hasExternalTextures)b.rebindTextures(M,Lt.get(M.texture).__webglTexture,Lt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let U=M.depthTexture;if(H.__boundDepthTexture!==U){if(U!==null&&Lt.has(U)&&(M.width!==U.image.width||M.height!==U.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(M)}}let I=M.texture;(I.isData3DTexture||I.isDataArrayTexture||I.isCompressedArrayTexture)&&(qt=!0);let q=Lt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(q[X])?j=q[X][tt]:j=q[X],Tt=!0):M.samples>0&&b.useMultisampledRTT(M)===!1?j=Lt.get(M).__webglMultisampledFramebuffer:Array.isArray(q)?j=q[tt]:j=q,T.copy(M.viewport),J.copy(M.scissor),V=M.scissorTest}else T.copy(Pt).multiplyScalar(O).floor(),J.copy(Kt).multiplyScalar(O).floor(),V=Jt;if(Ht.bindFramebuffer(E.FRAMEBUFFER,j)&&et&&Ht.drawBuffers(M,j),Ht.viewport(T),Ht.scissor(J),Ht.setScissorTest(V),Tt){let H=Lt.get(M.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+X,H.__webglTexture,tt)}else if(qt){let H=Lt.get(M.texture),I=X||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,H.__webglTexture,tt||0,I)}S=-1},this.readRenderTargetPixels=function(M,X,tt,et,j,Tt,qt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qt!==void 0&&(P=P[qt]),P){Ht.bindFramebuffer(E.FRAMEBUFFER,P);try{let H=M.texture,I=H.format,q=H.type;if(!Nt.textureFormatReadable(I)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=M.width-et&&tt>=0&&tt<=M.height-j&&E.readPixels(X,tt,et,j,ve.convert(I),ve.convert(q),Tt)}finally{let H=F!==null?Lt.get(F).__webglFramebuffer:null;Ht.bindFramebuffer(E.FRAMEBUFFER,H)}}},this.readRenderTargetPixelsAsync=async function(M,X,tt,et,j,Tt,qt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P=Lt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&qt!==void 0&&(P=P[qt]),P){let H=M.texture,I=H.format,q=H.type;if(!Nt.textureFormatReadable(I))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=M.width-et&&tt>=0&&tt<=M.height-j){Ht.bindFramebuffer(E.FRAMEBUFFER,P);let U=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,U),E.bufferData(E.PIXEL_PACK_BUFFER,Tt.byteLength,E.STREAM_READ),E.readPixels(X,tt,et,j,ve.convert(I),ve.convert(q),0);let k=F!==null?Lt.get(F).__webglFramebuffer:null;Ht.bindFramebuffer(E.FRAMEBUFFER,k);let L=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await fd(E,L,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,U),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Tt),E.deleteBuffer(U),E.deleteSync(L),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,X=null,tt=0){M.isTexture!==!0&&(dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,M=arguments[1]);let et=Math.pow(2,-tt),j=Math.floor(M.image.width*et),Tt=Math.floor(M.image.height*et),qt=X!==null?X.x:0,P=X!==null?X.y:0;b.setTexture2D(M,0),E.copyTexSubImage2D(E.TEXTURE_2D,tt,0,0,qt,P,j,Tt),Ht.unbindTexture()},this.copyTextureToTexture=function(M,X,tt=null,et=null,j=0){M.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,M=arguments[1],X=arguments[2],j=arguments[3]||0,tt=null);let Tt,qt,P,H,I,q,U,k,L,nt=M.isCompressedTexture?M.mipmaps[j]:M.image;tt!==null?(Tt=tt.max.x-tt.min.x,qt=tt.max.y-tt.min.y,P=tt.isBox3?tt.max.z-tt.min.z:1,H=tt.min.x,I=tt.min.y,q=tt.isBox3?tt.min.z:0):(Tt=nt.width,qt=nt.height,P=nt.depth||1,H=0,I=0,q=0),et!==null?(U=et.x,k=et.y,L=et.z):(U=0,k=0,L=0);let rt=ve.convert(X.format),z=ve.convert(X.type),Y;X.isData3DTexture?(b.setTexture3D(X,0),Y=E.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(b.setTexture2DArray(X,0),Y=E.TEXTURE_2D_ARRAY):(b.setTexture2D(X,0),Y=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,X.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,X.unpackAlignment);let Dt=E.getParameter(E.UNPACK_ROW_LENGTH),lt=E.getParameter(E.UNPACK_IMAGE_HEIGHT),St=E.getParameter(E.UNPACK_SKIP_PIXELS),Bt=E.getParameter(E.UNPACK_SKIP_ROWS),Xt=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,nt.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,nt.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,H),E.pixelStorei(E.UNPACK_SKIP_ROWS,I),E.pixelStorei(E.UNPACK_SKIP_IMAGES,q);let Yt=M.isDataArrayTexture||M.isData3DTexture,Ut=X.isDataArrayTexture||X.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let me=Lt.get(M),ae=Lt.get(X),xt=Lt.get(me.__renderTarget),It=Lt.get(ae.__renderTarget);Ht.bindFramebuffer(E.READ_FRAMEBUFFER,xt.__webglFramebuffer),Ht.bindFramebuffer(E.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let de=0;de<P;de++)Yt&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Lt.get(M).__webglTexture,j,q+de),M.isDepthTexture?(Ut&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,Lt.get(X).__webglTexture,j,L+de),E.blitFramebuffer(H,I,Tt,qt,U,k,Tt,qt,E.DEPTH_BUFFER_BIT,E.NEAREST)):Ut?E.copyTexSubImage3D(Y,j,U,k,L+de,H,I,Tt,qt):E.copyTexSubImage2D(Y,j,U,k,L+de,H,I,Tt,qt);Ht.bindFramebuffer(E.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Ut?M.isDataTexture||M.isData3DTexture?E.texSubImage3D(Y,j,U,k,L,Tt,qt,P,rt,z,nt.data):X.isCompressedArrayTexture?E.compressedTexSubImage3D(Y,j,U,k,L,Tt,qt,P,rt,nt.data):E.texSubImage3D(Y,j,U,k,L,Tt,qt,P,rt,z,nt):M.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,j,U,k,Tt,qt,rt,z,nt.data):M.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,j,U,k,nt.width,nt.height,rt,nt.data):E.texSubImage2D(E.TEXTURE_2D,j,U,k,Tt,qt,rt,z,nt);E.pixelStorei(E.UNPACK_ROW_LENGTH,Dt),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,lt),E.pixelStorei(E.UNPACK_SKIP_PIXELS,St),E.pixelStorei(E.UNPACK_SKIP_ROWS,Bt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Xt),j===0&&X.generateMipmaps&&E.generateMipmap(Y),Ht.unbindTexture()},this.copyTextureToTexture3D=function(M,X,tt=null,et=null,j=0){return M.isTexture!==!0&&(dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,M=arguments[2],X=arguments[3],j=arguments[4]||0),dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,X,tt,et,j)},this.initRenderTarget=function(M){Lt.get(M).__webglFramebuffer===void 0&&b.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),Ht.unbindTexture()},this.resetState=function(){D=0,B=0,F=null,Ht.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var La=class extends En{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Oa=class extends Bn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ct:new W);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new W,s=[],r=[],a=[],o=new W,c=new Je;for(let d=0;d<=t;d++){let A=d/t;s[d]=this.getTangentAt(A,new W)}r[0]=new W,a[0]=new W;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(dn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,A))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(dn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(s[A],d*A)),a[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Sr=class extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*f+this.aX,l=u*f+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ol=class extends Sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ol(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,d*=h,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var da=new W,nc=new Ol,ic=new Ol,sc=new Ol,br=class extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(da.subVectors(s[0],s[1]).add(s[0]),l=da);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(da.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=da),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,A=Math.pow(l.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);g<1e-4&&(g=1),A<1e-4&&(A=g),m<1e-4&&(m=g),nc.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,A,g,m),ic.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,A,g,m),sc.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,A,g,m)}else this.curveType==="catmullrom"&&(nc.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),ic.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),sc.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(nc.calc(c),ic.calc(c),sc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function o0(i,t){let e=1-i;return e*e*t}function c0(i,t){return 2*(1-i)*i*t}function l0(i,t){return i*i*t}function mr(i,t,e,n){return o0(i,t)+c0(i,e)+l0(i,n)}function h0(i,t){let e=1-i;return e*e*e*t}function f0(i,t){let e=1-i;return 3*e*e*i*t}function u0(i,t){return 3*(1-i)*i*i*t}function d0(i,t){return i*i*i*t}function gr(i,t,e,n,s){return h0(i,t)+f0(i,e)+u0(i,n)+d0(i,s)}var Ua=class extends Nn{constructor(t=new Ct,e=new Ct,n=new Ct,s=new Ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends Nn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(gr(t,s.x,r.x,a.x,o.x),gr(t,s.y,r.y,a.y,o.y),gr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Nn{constructor(t=new Ct,e=new Ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends Nn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Nn{constructor(t=new Ct,e=new Ct,n=new Ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},za=class extends Nn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(mr(t,s.x,r.x,a.x),mr(t,s.y,r.y,a.y),mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ka=class extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Qh(o,c.x,l.x,h.x,f.x),Qh(o,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ct().fromArray(s))}return this}},Va=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:br,CubicBezierCurve:Ua,CubicBezierCurve3:cl,EllipseCurve:Sr,LineCurve:Na,LineCurve3:Pr,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:za,SplineCurve:ka}),Dr=class extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Va[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Va[s.type]().fromJSON(s))}return this}},Vs=class extends Dr{constructor(t){super(),this.type="Path",this.currentPoint=new Ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Na(this.currentPoint.clone(),new Ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Fa(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ua(this.currentPoint.clone(),new Ct(t,e),new Ct(n,s),new Ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Sr(t,e,n,s,r,a,o,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ga=class i extends cn{constructor(t=[new Ct(0,-.5),new Ct(.5,0),new Ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=dn(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,f=new W,u=new Ct,d=new W,A=new W,g=new W,m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,d.x=p*1,d.y=-m,d.z=p*0,A.copy(d),d.x+=g.x,d.y+=g.y,d.z+=g.z,d.normalize(),c.push(d.x,d.y,d.z),g.copy(A)}for(let x=0;x<=e;x++){let _=n+x*h*s,v=Math.sin(_),N=Math.cos(_);for(let D=0;D<=t.length-1;D++){f.x=t[D].x*v,f.y=t[D].y,f.z=t[D].x*N,a.push(f.x,f.y,f.z),u.x=x/e,u.y=D/(t.length-1),o.push(u.x,u.y);let B=c[3*D+0]*v,F=c[3*D+1],S=c[3*D+0]*N;l.push(B,F,S)}}for(let x=0;x<e;x++)for(let _=0;_<t.length-1;_++){let v=_+x*t.length,N=v,D=v+t.length,B=v+t.length+1,F=v+1;r.push(N,D,F),r.push(B,F,D)}this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("uv",new Re(o,2)),this.setAttribute("normal",new Re(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Wa=class i extends cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new W,h=new Ct;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Re(a,3)),this.setAttribute("normal",new Re(o,3)),this.setAttribute("uv",new Re(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xa=class i extends cn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],A=0,g=[],m=n/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(d,2));function x(){let v=new W,N=new W,D=0,B=(e-t)/n;for(let F=0;F<=r;F++){let S=[],y=F/r,T=y*(e-t)+t;for(let J=0;J<=s;J++){let V=J/s,$=V*c+o,it=Math.sin($),G=Math.cos($);N.x=T*it,N.y=-y*n+m,N.z=T*G,f.push(N.x,N.y,N.z),v.set(it,B,G).normalize(),u.push(v.x,v.y,v.z),d.push(V,1-y),S.push(A++)}g.push(S)}for(let F=0;F<s;F++)for(let S=0;S<r;S++){let y=g[S][F],T=g[S+1][F],J=g[S+1][F+1],V=g[S][F+1];(t>0||S!==0)&&(h.push(y,T,V),D+=3),(e>0||S!==r-1)&&(h.push(T,J,V),D+=3)}l.addGroup(p,D,0),p+=D}function _(v){let N=A,D=new Ct,B=new W,F=0,S=v===!0?t:e,y=v===!0?1:-1;for(let J=1;J<=s;J++)f.push(0,m*y,0),u.push(0,y,0),d.push(.5,.5),A++;let T=A;for(let J=0;J<=s;J++){let $=J/s*c+o,it=Math.cos($),G=Math.sin($);B.x=S*G,B.y=m*y,B.z=S*it,f.push(B.x,B.y,B.z),u.push(0,y,0),D.x=it*.5+.5,D.y=G*.5*y+.5,d.push(D.x,D.y),A++}for(let J=0;J<s;J++){let V=N+J,$=T+J;v===!0?h.push($,$+1,V):h.push($+1,$,V),F+=3}l.addGroup(p,F,v===!0?1:2),p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gs=class extends Vs{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Vs().fromJSON(s))}return this}},p0={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Hf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,f,u,d;if(n&&(r=_0(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let A=e;A<s;A+=e)f=i[A],u=i[A+1],f<o&&(o=f),u<c&&(c=u),f>l&&(l=f),u>h&&(h=u);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Tr(r,a,e,o,c,d,0),a}};function Hf(i,t,e,n,s){let r,a;if(s===H0(i,t,e,n)>0)for(r=t;r<e;r+=n)a=tf(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=tf(r,i[r],i[r+1],a);return a&&ro(a,a.next)&&(Hr(a),a=a.next),a}function is(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ro(e,e.next)||$e(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Tr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&S0(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?m0(i,n,s,r):A0(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Hr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=g0(is(i),t,e),Tr(i,t,e,n,s,r,2)):a===2&&v0(i,t,e,n,s,r):Tr(is(i),t,e,n,s,r,1);break}}}function A0(i){let t=i.prev,e=i,n=i.next;if($e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,f=o<c?o<l?o:l:c<l?c:l,u=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=u&&A.y>=f&&A.y<=d&&Ts(s,o,r,c,a,l,A.x,A.y)&&$e(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function m0(i,t,e,n){let s=i.prev,r=i,a=i.next;if($e(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,f=r.y,u=a.y,d=o<c?o<l?o:l:c<l?c:l,A=h<f?h<u?h:u:f<u?f:u,g=o>c?o>l?o:l:c>l?c:l,m=h>f?h>u?h:u:f>u?f:u,p=ll(d,A,t,e,n),x=ll(g,m,t,e,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=x;){if(_.x>=d&&_.x<=g&&_.y>=A&&_.y<=m&&_!==s&&_!==a&&Ts(o,h,c,f,l,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=g&&v.y>=A&&v.y<=m&&v!==s&&v!==a&&Ts(o,h,c,f,l,u,v.x,v.y)&&$e(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=A&&_.y<=m&&_!==s&&_!==a&&Ts(o,h,c,f,l,u,_.x,_.y)&&$e(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=x;){if(v.x>=d&&v.x<=g&&v.y>=A&&v.y<=m&&v!==s&&v!==a&&Ts(o,h,c,f,l,u,v.x,v.y)&&$e(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function g0(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!ro(s,r)&&Cf(s,n,n.next,r)&&Er(s,r)&&Er(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Hr(n),Hr(n.next),n=i=r),n=n.next}while(n!==i);return is(n)}function v0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&D0(a,o)){let c=Bf(a,o);a=is(a,a.next),c=is(c,c.next),Tr(a,t,e,n,s,r,0),Tr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _0(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=Hf(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(P0(l));for(s.sort(w0),r=0;r<s.length;r++)e=x0(s[r],e);return e}function w0(i,t){return i.x-t.x}function x0(i,t){let e=y0(i,t);if(!e)return t;let n=Bf(e,i);return is(n,n.next),is(e,e.next)}function y0(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let u=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,f;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ts(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(f=Math.abs(a-e.y)/(r-e.x),Er(e,i)&&(f<h||f===h&&(e.x>s.x||e.x===s.x&&M0(s,e)))&&(s=e,h=f)),e=e.next;while(e!==o);return s}function M0(i,t){return $e(i.prev,i,t.prev)<0&&$e(t.next,i,i.next)<0}function S0(i,t,e,n){let s=i;do s.z===0&&(s.z=ll(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,b0(s)}function b0(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function ll(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function P0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ts(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function D0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!T0(i,t)&&(Er(i,t)&&Er(t,i)&&E0(i,t)&&($e(i.prev,i,t.prev)||$e(i,t.prev,t))||ro(i,t)&&$e(i.prev,i,i.next)>0&&$e(t.prev,t,t.next)>0)}function $e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ro(i,t){return i.x===t.x&&i.y===t.y}function Cf(i,t,e,n){let s=Aa($e(i,t,e)),r=Aa($e(i,t,n)),a=Aa($e(e,n,i)),o=Aa($e(e,n,t));return!!(s!==r&&a!==o||s===0&&pa(i,e,t)||r===0&&pa(i,n,t)||a===0&&pa(e,i,n)||o===0&&pa(e,t,n))}function pa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Aa(i){return i>0?1:i<0?-1:0}function T0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Er(i,t){return $e(i.prev,i,i.next)<0?$e(i,t,i.next)>=0&&$e(i,i.prev,t)>=0:$e(i,t,i.prev)<0||$e(i,i.next,t)<0}function E0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bf(i,t){let e=new hl(i.i,i.x,i.y),n=new hl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function tf(i,t,e,n){let s=new hl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Hr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function hl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function H0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ef(t),nf(n,t);let a=t.length;e.forEach(ef);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,nf(n,e[c]);let o=p0.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function ef(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function nf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var qa=class i extends cn{constructor(t=new Gs([new Ct(.5,.5),new Ct(-.5,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new Re(s,3)),this.setAttribute("uv",new Re(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:C0,_,v=!1,N,D,B,F;p&&(_=p.getSpacedPoints(h),v=!0,u=!1,N=p.computeFrenetFrames(h,!1),D=new W,B=new W,F=new W),u||(m=0,d=0,A=0,g=0);let S=o.extractPoints(l),y=S.shape,T=S.holes;if(!Ii.isClockWise(y)){y=y.reverse();for(let at=0,yt=T.length;at<yt;at++){let E=T[at];Ii.isClockWise(E)&&(T[at]=E.reverse())}}let V=Ii.triangulateShape(y,T),$=y;for(let at=0,yt=T.length;at<yt;at++){let E=T[at];y=y.concat(E)}function it(at,yt,E){return yt||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(yt,E)}let G=y.length,st=V.length;function O(at,yt,E){let ee,gt,Nt,Ht=at.x-yt.x,oe=at.y-yt.y,Lt=E.x-at.x,b=E.y-at.y,w=Ht*Ht+oe*oe,Z=Ht*b-oe*Lt;if(Math.abs(Z)>Number.EPSILON){let ct=Math.sqrt(w),pt=Math.sqrt(Lt*Lt+b*b),ft=yt.x-oe/ct,ne=yt.y+Ht/ct,Ot=E.x-b/pt,Wt=E.y+Lt/pt,Se=((Ot-ft)*b-(Wt-ne)*Lt)/(Ht*b-oe*Lt);ee=ft+Ht*Se-at.x,gt=ne+oe*Se-at.y;let wt=ee*ee+gt*gt;if(wt<=2)return new Ct(ee,gt);Nt=Math.sqrt(wt/2)}else{let ct=!1;Ht>Number.EPSILON?Lt>Number.EPSILON&&(ct=!0):Ht<-Number.EPSILON?Lt<-Number.EPSILON&&(ct=!0):Math.sign(oe)===Math.sign(b)&&(ct=!0),ct?(ee=-oe,gt=Ht,Nt=Math.sqrt(w)):(ee=Ht,gt=oe,Nt=Math.sqrt(w/2))}return new Ct(ee/Nt,gt/Nt)}let Q=[];for(let at=0,yt=$.length,E=yt-1,ee=at+1;at<yt;at++,E++,ee++)E===yt&&(E=0),ee===yt&&(ee=0),Q[at]=O($[at],$[E],$[ee]);let _t=[],Pt,Kt=Q.concat();for(let at=0,yt=T.length;at<yt;at++){let E=T[at];Pt=[];for(let ee=0,gt=E.length,Nt=gt-1,Ht=ee+1;ee<gt;ee++,Nt++,Ht++)Nt===gt&&(Nt=0),Ht===gt&&(Ht=0),Pt[ee]=O(E[ee],E[Nt],E[Ht]);_t.push(Pt),Kt=Kt.concat(Pt)}for(let at=0;at<m;at++){let yt=at/m,E=d*Math.cos(yt*Math.PI/2),ee=A*Math.sin(yt*Math.PI/2)+g;for(let gt=0,Nt=$.length;gt<Nt;gt++){let Ht=it($[gt],Q[gt],ee);bt(Ht.x,Ht.y,-E)}for(let gt=0,Nt=T.length;gt<Nt;gt++){let Ht=T[gt];Pt=_t[gt];for(let oe=0,Lt=Ht.length;oe<Lt;oe++){let b=it(Ht[oe],Pt[oe],ee);bt(b.x,b.y,-E)}}}let Jt=A+g;for(let at=0;at<G;at++){let yt=u?it(y[at],Kt[at],Jt):y[at];v?(B.copy(N.normals[0]).multiplyScalar(yt.x),D.copy(N.binormals[0]).multiplyScalar(yt.y),F.copy(_[0]).add(B).add(D),bt(F.x,F.y,F.z)):bt(yt.x,yt.y,0)}for(let at=1;at<=h;at++)for(let yt=0;yt<G;yt++){let E=u?it(y[yt],Kt[yt],Jt):y[yt];v?(B.copy(N.normals[at]).multiplyScalar(E.x),D.copy(N.binormals[at]).multiplyScalar(E.y),F.copy(_[at]).add(B).add(D),bt(F.x,F.y,F.z)):bt(E.x,E.y,f/h*at)}for(let at=m-1;at>=0;at--){let yt=at/m,E=d*Math.cos(yt*Math.PI/2),ee=A*Math.sin(yt*Math.PI/2)+g;for(let gt=0,Nt=$.length;gt<Nt;gt++){let Ht=it($[gt],Q[gt],ee);bt(Ht.x,Ht.y,f+E)}for(let gt=0,Nt=T.length;gt<Nt;gt++){let Ht=T[gt];Pt=_t[gt];for(let oe=0,Lt=Ht.length;oe<Lt;oe++){let b=it(Ht[oe],Pt[oe],ee);v?bt(b.x,b.y+_[h-1].y,_[h-1].x+E):bt(b.x,b.y,f+E)}}}K(),ut();function K(){let at=s.length/3;if(u){let yt=0,E=G*yt;for(let ee=0;ee<st;ee++){let gt=V[ee];Ft(gt[2]+E,gt[1]+E,gt[0]+E)}yt=h+m*2,E=G*yt;for(let ee=0;ee<st;ee++){let gt=V[ee];Ft(gt[0]+E,gt[1]+E,gt[2]+E)}}else{for(let yt=0;yt<st;yt++){let E=V[yt];Ft(E[2],E[1],E[0])}for(let yt=0;yt<st;yt++){let E=V[yt];Ft(E[0]+G*h,E[1]+G*h,E[2]+G*h)}}n.addGroup(at,s.length/3-at,0)}function ut(){let at=s.length/3,yt=0;jt($,yt),yt+=$.length;for(let E=0,ee=T.length;E<ee;E++){let gt=T[E];jt(gt,yt),yt+=gt.length}n.addGroup(at,s.length/3-at,1)}function jt(at,yt){let E=at.length;for(;--E>=0;){let ee=E,gt=E-1;gt<0&&(gt=at.length-1);for(let Nt=0,Ht=h+m*2;Nt<Ht;Nt++){let oe=G*Nt,Lt=G*(Nt+1),b=yt+ee+oe,w=yt+gt+oe,Z=yt+gt+Lt,ct=yt+ee+Lt;ce(b,w,Z,ct)}}}function bt(at,yt,E){c.push(at),c.push(yt),c.push(E)}function Ft(at,yt,E){re(at),re(yt),re(E);let ee=s.length/3,gt=x.generateTopUV(n,s,ee-3,ee-2,ee-1);Me(gt[0]),Me(gt[1]),Me(gt[2])}function ce(at,yt,E,ee){re(at),re(yt),re(ee),re(yt),re(E),re(ee);let gt=s.length/3,Nt=x.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);Me(Nt[0]),Me(Nt[1]),Me(Nt[3]),Me(Nt[1]),Me(Nt[2]),Me(Nt[3])}function re(at){s.push(c[at*3+0]),s.push(c[at*3+1]),s.push(c[at*3+2])}function Me(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return B0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Va[s.type]().fromJSON(s)),new i(n,t.options)}},C0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ct(r,a),new Ct(o,c),new Ct(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],A=t[s*3+2],g=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ct(a,1-c),new Ct(l,1-f),new Ct(u,1-A),new Ct(g,1-p)]:[new Ct(o,1-c),new Ct(h,1-f),new Ct(d,1-A),new Ct(m,1-p)]}};function B0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ya=class i extends cn{constructor(t=new Gs([new Ct(0,.5),new Ct(-.5,-.5),new Ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function l(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,A=u.holes;Ii.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=A.length;m<p;m++){let x=A[m];Ii.isClockWise(x)===!0&&(A[m]=x.reverse())}let g=Ii.triangulateShape(d,A);for(let m=0,p=A.length;m<p;m++){let x=A[m];d=d.concat(x)}for(let m=0,p=d.length;m<p;m++){let x=d[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,p=g.length;m<p;m++){let x=g[m],_=x[0]+f,v=x[1]+f,N=x[2]+f;n.push(_,v,N),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return R0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function R0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ja=class i extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new W,u=new W,d=[],A=[],g=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let N=0;N<=e;N++){let D=N/e;f.x=-t*Math.cos(s+D*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(s+D*r)*Math.sin(a+_*o),A.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),m.push(D+v,1-_),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=h[p][x+1],v=h[p][x],N=h[p+1][x],D=h[p+1][x+1];(p!==0||a>0)&&d.push(_,v,D),(p!==n-1||c<Math.PI)&&d.push(v,N,D)}this.setIndex(d),this.setAttribute("position",new Re(A,3)),this.setAttribute("normal",new Re(g,3)),this.setAttribute("uv",new Re(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Za=class i extends cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new W,f=new W,u=new W;for(let d=0;d<=n;d++)for(let A=0;A<=s;A++){let g=A/s*r,m=d/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(g),f.y=(t+e*Math.cos(m))*Math.sin(g),f.z=e*Math.sin(m),o.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),u.subVectors(f,h).normalize(),c.push(u.x,u.y,u.z),l.push(A/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let A=1;A<=s;A++){let g=(s+1)*d+A-1,m=(s+1)*(d-1)+A-1,p=(s+1)*(d-1)+A,x=(s+1)*d+A;a.push(g,m,x),a.push(m,p,x)}this.setIndex(a),this.setAttribute("position",new Re(o,3)),this.setAttribute("normal",new Re(c,3)),this.setAttribute("uv",new Re(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var $a=class i extends cn{constructor(t=new za(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,c=new W,l=new Ct,h=new W,f=[],u=[],d=[],A=[];g(),this.setIndex(A),this.setAttribute("position",new Re(f,3)),this.setAttribute("normal",new Re(u,3)),this.setAttribute("uv",new Re(d,2));function g(){for(let _=0;_<e;_++)m(_);m(r===!1?e:0),x(),p()}function m(_){h=t.getPointAt(_/e,h);let v=a.normals[_],N=a.binormals[_];for(let D=0;D<=s;D++){let B=D/s*Math.PI*2,F=Math.sin(B),S=-Math.cos(B);c.x=S*v.x+F*N.x,c.y=S*v.y+F*N.y,c.z=S*v.z+F*N.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,f.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let v=1;v<=s;v++){let N=(s+1)*(_-1)+(v-1),D=(s+1)*_+(v-1),B=(s+1)*_+v,F=(s+1)*(_-1)+v;A.push(N,D,F),A.push(D,B,F)}}function x(){for(let _=0;_<=e;_++)for(let v=0;v<=s;v++)l.x=_/e,l.y=v/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Va[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Ja=class extends Oi{static get type(){return"ShadowMaterial"}constructor(t){super(),this.isShadowMaterial=!0,this.color=new Te(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};var ss=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new Ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ws=class extends ss{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function ma(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function I0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,c=2*n-e;break;case rh:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,A=(n-e)/(s-e),g=A*A,m=g*A,p=-u*m+2*u*g-u*A,x=(1+u)*m+(-1.5-2*u)*g+(-.5+u)*A+1,_=(-1-d)*m+(1.5+d)*g+.5*A,v=d*m-d*g;for(let N=0;N!==o;++N)r[N]=p*a[h+N]+x*a[l+N]+_*a[c+N]+v*a[f+N];return r}},ul=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},dl=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ma(e,this.TimeBufferType),this.values=ma(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ma(t.times,Array),values:ma(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ya:e=this.InterpolantFactoryMethodDiscrete;break;case Gc:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ya;case this.InterpolantFactoryMethodLinear:return Gc;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&I0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let f=o*n,u=f-n,d=f+n;for(let A=0;A!==n;++A){let g=e[f+A];if(g!==e[u+A]||g!==e[d+A]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Gc;var rs=class extends $n{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=ya;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends $n{};pl.prototype.ValueTypeName="color";var Al=class extends $n{};Al.prototype.ValueTypeName="number";var ml=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ka=class extends $n{InterpolantFactoryMethodLinear(t){return new ml(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends $n{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=ya;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends $n{};gl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let d=l[f],A=l[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return A}return null}}},L0=new vl,_l=class{constructor(t){this.manager=t!==void 0?t:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_l.DEFAULT_MATERIAL_NAME="__DEFAULT";var wl=class extends En{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}};var rc=new Je,sf=new W,rf=new W,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new Ct(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;sf.setFromMatrixPosition(t.matrixWorld),e.position.copy(sf),rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rf),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yl=class extends xl{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qa=class extends wl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(En.DEFAULT_UP),this.updateMatrix(),this.target=new En,this.shadow=new yl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ul="\\[\\]\\.:\\/",O0=new RegExp("["+Ul+"]","g"),Nl="[^"+Ul+"]",U0="[^"+Ul.replace("\\.","")+"]",N0=/((?:WC+[\/:])*)/.source.replace("WC",Nl),F0=/(WCOD+)?/.source.replace("WCOD",U0),z0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),k0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),V0=new RegExp("^"+N0+F0+z0+k0+"$"),G0=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(O0,"")}static parseTrackName(t){let e=V0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);G0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=Ml;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vv=new Float32Array(1);var af=new Je,to=class{constructor(t,e,n=0,s=1/0){this.ray=new Da(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return af.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(af),this}intersectObject(t,e=!0,n=[]){return Sl(t,this,n,e),n.sort(of),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sl(t[s],this,n,e);return n.sort(of),n}};function of(i,t){return i.distance-t.distance}function Sl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sl(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bl);var Fl=matchMedia("(prefers-reduced-motion:reduce)").matches,Zs=(i,t=0,e=1)=>Math.min(e,Math.max(t,i));var en=matchMedia("(max-width:759px),(max-height:480px)").matches,Br=en?.5:1,ke=i=>en?Math.max(1,Math.round(i*(i>6?.5:.4))):i,X0=/^(clearcoat|iridescence|transmission|thickness|ior|attenuation|specular|bump)/,ii=i=>en?new ss(Object.fromEntries(Object.entries(i).filter(([t])=>!X0.test(t)))):new Ws(i),If=(i,t)=>{let e=i.index?i.toNonIndexed():i,n=e.attributes.position.array,s=n.length/3,r=Math.cos(t),a=new Float32Array(s),o=new Float32Array(s*3),c=new Int32Array(s);for(let d=0;d<s;d+=3){let A=d*3,g=n[A+6]-n[A+3],m=n[A+7]-n[A+4],p=n[A+8]-n[A+5],x=n[A]-n[A+3],_=n[A+1]-n[A+4],v=n[A+2]-n[A+5],N=m*v-p*_,D=p*x-g*v,B=g*_-m*x,F=Math.hypot(N,D,B)||1;a[d]=N/F,a[d+1]=D/F,a[d+2]=B/F}let l=1<<Math.ceil(Math.log2(s*2+1)),h=new Int32Array(l).fill(-1),f=new Int32Array(s*3),u=new Int32Array(s).fill(-1);for(let d=0;d<s;d++){let A=f[d*3]=Math.round(n[d*3]*1e4),g=f[d*3+1]=Math.round(n[d*3+1]*1e4),m=f[d*3+2]=Math.round(n[d*3+2]*1e4),p=(Math.imul(A,73856093)^Math.imul(g,19349663)^Math.imul(m,83492791))&l-1;for(;;){let x=h[p];if(x<0){h[p]=d,c[d]=d;break}if(f[x*3]===A&&f[x*3+1]===g&&f[x*3+2]===m){c[d]=x,u[d]=u[x],u[x]=d;break}p=p+1&l-1}}for(let d=0;d<s;d++){let A=d-d%3,g=a[A],m=a[A+1],p=a[A+2],x=0,_=0,v=0;for(let D=c[d];D>=0;D=u[D]){let B=D-D%3;g*a[B]+m*a[B+1]+p*a[B+2]>r&&(x+=a[B],_+=a[B+1],v+=a[B+2])}let N=Math.hypot(x,_,v)||1;o[d*3]=x/N,o[d*3+1]=_/N,o[d*3+2]=v/N}return e.setAttribute("normal",new An(o,3)),e},Rf=i=>[i.type,i.clearcoat,i.clearcoatRoughness,i.map?.uuid,i.bumpMap?.uuid,i.bumpScale,i.emissive?.getHexString(),i.transparent,i.opacity,i.side,i.toneMapped,i.depthWrite,i.customProgramCacheKey()].join(),ao=i=>[i.color?.r,i.color?.g,i.color?.b,i.roughness,i.metalness].join(),q0=i=>{let t=i.clone(),e=i.onBeforeCompile,n=i.customProgramCacheKey();return t.color.set(1,1,1),t.vertexColors=!0,t.isMeshStandardMaterial&&(t.onBeforeCompile=s=>{e(s),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aRM;varying vec2 vRM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRM=aRM;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vRM;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor=vRM.y;")},t.customProgramCacheKey=()=>n+"+rm"),t},Lf=(i,t,e,n=[])=>{let s=new Set(t),r=new Set([...t,...n]),a=new Map,o=new Map,c=new ge,l=(h,f)=>{for(;h&&!f.has(h);)h=h.parent;return h};i.updateMatrixWorld(!0),i.traverse(h=>{if(!h.isMesh||h.children.length||e.has(h)||e.has(h.material)||s.has(h))return;let f=l(h,s);if(!f)return;let u=h.material,d=h.geometry.attributes,A=[h.castShadow,h.receiveShadow,h.renderOrder].join("|"),g=e.keep?.has(u),m=[f.uuid,g?u.uuid:Rf(u)+(u.transparent||u.map?ao(u):""),!!d.aS,A].join("|");if(a.has(m)?a.get(m).L.push(h):a.set(m,{p:f,keep:g,L:[h]}),u.bumpMap&&!u.map){let p=[l(h,r).uuid,Rf(u),ao(u),A].join("|");h.userData.own=p,o.set(p,(o.get(p)||0)+1)}});for(let{p:h,keep:f,L:u}of a.values()){if(u.length<2)continue;let d=u[0].material,A=!f&&!d.transparent&&!d.map&&u.some(G=>ao(G.material)!==ao(d)),g=A&&d.isMeshStandardMaterial,m=!!(d.map||d.bumpMap),p=!!u[0].geometry.attributes.aS,x=u.map(G=>G.geometry.index?G.geometry.toNonIndexed():G.geometry),_=x.reduce((G,st)=>G+st.attributes.position.count,0),v=G=>new Float32Array(_*G),N=v(3),D=v(3),B=m&&v(2),F=p&&v(1),S=A&&v(3),y=g&&v(2),T=h.matrixWorld.clone().invert(),J=0;u.forEach((G,st)=>{let O=x[st].attributes,Q=G.material,_t=T.clone().multiply(G.matrixWorld),Pt=_t.determinant()<0,Kt=m&&O.uv&&!(o.get(G.userData.own)>1),Jt=O.position.count,K=_t.elements,ut=c.getNormalMatrix(_t).elements,jt=O.position.array,bt=O.normal.array,{r:Ft,g:ce,b:re}=Q.color??{},Me=Q.roughness,at=Q.metalness;for(let yt=0;yt<Jt;yt++){let E=Pt?yt-yt%3+(3-yt%3)%3:yt,ee=J+yt,gt=E*3,Nt=ee*3,Ht=jt[gt],oe=jt[gt+1],Lt=jt[gt+2],b=bt[gt],w=bt[gt+1],Z=bt[gt+2],ct=ut[0]*b+ut[3]*w+ut[6]*Z,pt=ut[1]*b+ut[4]*w+ut[7]*Z,ft=ut[2]*b+ut[5]*w+ut[8]*Z,ne=1/(Math.sqrt(ct*ct+pt*pt+ft*ft)||1);N[Nt]=K[0]*Ht+K[4]*oe+K[8]*Lt+K[12],N[Nt+1]=K[1]*Ht+K[5]*oe+K[9]*Lt+K[13],N[Nt+2]=K[2]*Ht+K[6]*oe+K[10]*Lt+K[14],D[Nt]=ct*ne,D[Nt+1]=pt*ne,D[Nt+2]=ft*ne,p&&(F[ee]=O.aS.array[E]),Kt&&(B[ee*2]=O.uv.array[E*2],B[ee*2+1]=O.uv.array[E*2+1]),A&&(S[Nt]=Ft,S[Nt+1]=ce,S[Nt+2]=re),g&&(y[ee*2]=Me,y[ee*2+1]=at)}J+=Jt,G.removeFromParent()});let V=new cn,$=(G,st,O)=>st&&V.setAttribute(G,new An(st,O));$("position",N,3),$("normal",D,3),$("aS",F,1),$("uv",B,2),$("color",S,3),$("aRM",y,2);let it=new yn(V,A?q0(d):d);it.castShadow=u[0].castShadow,it.receiveShadow=u[0].receiveShadow,it.renderOrder=u[0].renderOrder,h.add(it)}};var wi=i=>If(i,.7),De=(...i)=>new C.Vector3(...i),Mt=Math.PI,we=(i,t={})=>ii({color:i,roughness:.5,...t}),Pe=(i,t)=>{let e=new C.Mesh(i,t);return e.castShadow=e.receiveShadow=!0,e},nn=(i,t,e,n=1,s=Br)=>{let r=document.createElement("canvas"),a=r.getContext("2d");r.width=Math.round(i*s),r.height=Math.round(t*s),a.scale(s,s),e(a,i,t);let o=new C.CanvasTexture(r);return n&&(o.colorSpace=C.SRGBColorSpace),o.anisotropy=en?4:8,o},pn="Geist,Helvetica,Arial,sans-serif",fn="#17171a",Ui="#f1ecdf",Of="#dd3b20",Y0="#1c45c9",oo="#f3b81f",_n=(i,t,e,n,s,r,a="left",o=0)=>{i.font=s,i.fillStyle=r,i.textAlign=a,i.letterSpacing=o+"px",i.fillText(t,e,n),i.letterSpacing="0px"},Uf={motion:"吴先生的家居艺术",product:"陆羊说家居",cg:"职场教练 Echo",writing:"创作手记",code:"AI 创作工具",brand:"影像实验室"},j0="#f2a7b5",zl=["motion","product","cg","writing","code","brand"],co={motion:[Of,Ui],product:[Y0,Ui],cg:[j0,fn],writing:[Ui,fn],code:[fn,oo],brand:[oo,fn]};function Nf(i,t,e,n){let[s,r]=co[n],a=Math.min(t,e);i.save(),i.beginPath(),i.rect(0,0,t,e),i.clip(),i.fillStyle=s,i.fillRect(0,0,t,e),i.fillStyle=i.strokeStyle=r;let o=(c,l,h)=>{i.beginPath(),i.arc(c,l,h,0,7),i.fill()};if(n==="motion"){for(let l=0;l<9;l++){let h=l/8,f=h<.5?4*h*h*h:1-Math.pow(-2*h+2,3)/2,u=a*.26+(t-a*.52)*(t>e?f:.5+Math.sin(h*Mt)*0),d=a*.26+(e-a*.52)*(t>e?.5:f);i.globalAlpha=.16+.84*(l===8?1:h*.55),o(u,d,a*.2)}i.globalAlpha=1}else if(n==="product"){let c=t>e?4:2,l=a*.07,h=(t-l*(c+1))/c,f=Math.max(1,Math.floor((e-l)/(h+l))),u=(e-f*h)/(f+1);for(let d=0;d<f;d++)for(let A=0;A<c;A++)i.beginPath(),i.roundRect(l+A*(h+l),u+d*(h+u),h,h,(A*3+d)%4===0?h/2:h*.16),(A+d*2)%5===3?(i.lineWidth=h*.07,i.stroke()):i.fill()}else if(n==="cg"){let c=Math.round(15*t/a),l=t/c;for(let h=0;h<e/l;h++)for(let f=0;f<c;f++){let u=(f+.5)*l,d=(h+.5)*l,A=(u-t/2)/(a*.42),g=(d-e/2)/(a*.42),m=A*A+g*g,p=.12;if(m<1){let x=Math.sqrt(1-m);p=1-Math.max(0,A*-.5+g*-.6+x*.62)}o(u,d,l*.52*Math.sqrt(Zs(p,.03,1)))}}else if(n==="writing"){let c=a*.085,l=Math.floor((e-a*.3)/(c*1.75));for(let h=0;h<l;h++){let f=h%5===4?.42:.82-h*7%4*.035;i.fillRect(t*.09,a*.17+h*c*1.75,t*f,c*.72)}i.fillStyle=Of,i.fillRect(t*.09,a*.17+2*c*1.75,t*.34,c*.72)}else if(n==="code"){let c=Math.max(4,Math.round(6*t/a)),l=t/c;for(let h=0;h<e/l;h++)for(let f=0;f<c;f++)(f*f+h*3+f*h)%4<2&&(i.beginPath(),i.moveTo(f*l,h*l),(f+h)%2?(i.lineTo(f*l+l,h*l),i.lineTo(f*l,h*l+l)):(i.lineTo(f*l+l,h*l+l),i.lineTo(f*l,h*l+l)),i.fill())}else{let c=Math.min(e*1.12,t*.98);i.font=`600 ${c}px ${pn}`,i.textAlign="center",i.letterSpacing=-c*.05+"px",i.textBaseline="alphabetic",e>t*1.4?(i.fillText("0",t/2,e*.5-c*.03),i.fillText("7",t/2,e*.5+c*.76)):i.fillText("07",t/2-c*.02,e/2+c*.36),i.letterSpacing="0px"}i.restore()}var Rr=(i,t,e,n)=>Pe(new C.BoxGeometry(i,t,e),n),te=(i,t,e,n,s=0,r=0,a=0)=>(i.position.set(t,e,n),i.rotation.set(s,r,a),i),Z0=(i,t,e)=>{let n=[],s=i.length;return i.forEach((r,a)=>{let o=i[(a-1+s)%s],c=i[(a+1)%s];if(!e&&(a===0||a===s-1)){n.push(r.clone());return}let l=o.clone().sub(r),h=c.clone().sub(r),f=Math.min(t,l.length()*.48,h.length()*.48),u=r.clone().add(l.setLength(f)),d=r.clone().add(h.setLength(f));for(let A=0;A<=8;A++){let g=A/8;n.push(u.clone().multiplyScalar((1-g)**2).add(r.clone().multiplyScalar(2*g*(1-g))).add(d.clone().multiplyScalar(g*g)))}}),n},Ir=(i,t,e,n,s)=>{let r=Z0(i,t,s),a=[];return r.forEach((o,c)=>{let l=r[c+1]||(s?r[0]:null);if(a.push(o),l){let h=o.distanceTo(l),f=Math.floor(h/.25);for(let u=1;u<f;u++)a.push(o.clone().lerp(l,u/f))}}),Pe(new C.TubeGeometry(new C.CatmullRomCurve3(a,!!s,"centripetal"),ke(Math.max(200,a.length*4)),e,ke(16),!!s),n)},kl=(i,t,e,n,s,r=.03)=>{let a=new C.Shape,o=i/2,c=t/2;a.moveTo(-o+n,-c),a.lineTo(o-n,-c),a.quadraticCurveTo(o,-c,o,-c+n),a.lineTo(o,c-n),a.quadraticCurveTo(o,c,o-n,c),a.lineTo(-o+n,c),a.quadraticCurveTo(-o,c,-o,c-n),a.lineTo(-o,-c+n),a.quadraticCurveTo(-o,-c,-o+n,-c);let l=new C.ExtrudeGeometry(a,{depth:e,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelSegments:ke(4),curveSegments:ke(16)});return l.translate(0,0,-e/2),Pe(wi(l),s)};var Ff=(i={})=>we("#dfe1e4",{metalness:1,roughness:.13,...i});var zf="M47.781 0.659A4 4 0 0 1 52.219 0.659L79.827 19.064A4 4 0 0 1 80.936 20.173L99.341 47.781A4 4 0 0 1 99.341 52.219L80.936 79.827A4 4 0 0 1 79.827 80.936L52.219 99.341A4 4 0 0 1 47.781 99.341L20.173 80.936A4 4 0 0 1 19.064 79.827L0.659 52.219A4 4 0 0 1 0.659 47.781L19.064 20.173A4 4 0 0 1 20.173 19.064ZM12.5 50C12.5 39.6 27.2 32.1 39 30.25C39.7 30.13 40.3 29.55 40.6 28.8L49.023 8.651C49.349 7.88 50.651 7.88 50.977 8.651L59.4 28.8C59.7 29.55 60.3 30.13 61 30.25C72.3 31.6 83.1 35.8 85.4 42.4C86.65 46 83.2 47.45 79 47.45C72.8 47.45 67 45.95 62.8 44.75C58.51 43.52 55.775 40.925 54.75 37.1L50.55 21.413C50.33 20.87 49.67 20.87 49.45 21.413L45.25 37.1C44.111 41.35 41.35 44.111 37.1 45.25L21.413 49.45C20.98 49.604 20.87 49.78 20.87 50C20.87 50.22 20.98 50.396 21.413 50.55L37.1 54.75C41.35 55.889 44.111 58.65 45.25 62.9L49.45 78.588C49.67 79.13 50.33 79.13 50.55 78.588L54.75 62.9C55.775 59.075 58.51 56.48 62.8 55.25C67 54.05 72.8 52.55 79 52.55C83.2 52.55 86.65 54 85.4 57.6C83.1 64.2 72.3 68.4 61 69.75C60.3 69.87 59.7 70.45 59.4 71.2L50.977 91.349C50.651 92.12 49.349 92.12 49.023 91.349L40.6 71.2C40.3 70.45 39.7 69.87 39 69.75C27.2 67.9 12.5 60.4 12.5 50Z",kf="M0.229 37.241L18.695 1.471C18.906 1.062 19.434 0.740 19.894 0.740L30.010 0.740C30.470 0.740 30.998 1.062 31.209 1.471L49.675 37.241C50.245 38.344 49.717 39.210 48.476 39.210L40.548 39.210C40.080 39.210 39.548 38.881 39.339 38.462L36.365 32.488C36.156 32.069 35.624 31.740 35.156 31.740L15.088 31.740C14.620 31.740 14.088 32.069 13.879 32.488L10.905 38.462C10.696 38.881 10.164 39.210 9.696 39.210L1.428 39.210C0.187 39.210 -0.341 38.344 0.229 37.241ZM20.307 23.600L29.869 23.600C31.092 23.600 31.623 22.741 31.077 21.647L25.816 11.110C25.394 10.264 24.733 10.265 24.313 11.112L19.097 21.651C18.556 22.742 19.089 23.600 20.307 23.600ZM48.652 0.740L85.952 0.740C86.708 0.740 87.302 1.334 87.302 2.090L87.302 7.690C87.302 8.446 86.708 9.040 85.952 9.040L74.102 9.040C73.346 9.040 72.752 9.634 72.752 10.390L72.752 37.860C72.752 38.616 72.158 39.210 71.402 39.210L63.202 39.210C62.446 39.210 61.852 38.616 61.852 37.860L61.852 10.390C61.852 9.634 61.258 9.040 60.502 9.040L48.652 9.040C47.896 9.040 47.302 8.446 47.302 7.690L47.302 2.090C47.302 1.334 47.896 0.740 48.652 0.740ZM112.982 0.000C130.902 0.000 134.562 5.470 134.562 20.000C134.562 34.530 130.902 40.000 112.982 40.000C95.062 40.000 91.402 34.530 91.402 20.000C91.402 5.470 95.062 0.000 112.982 0.000ZM112.982 8.400C103.602 8.400 102.202 11.400 102.202 20.000C102.202 28.600 103.602 31.600 112.982 31.600C122.362 31.600 123.762 28.600 123.762 20.000C123.762 11.400 122.362 8.400 112.982 8.400ZM142.912 0.740L155.282 0.740C155.775 0.740 156.318 1.094 156.517 1.545L167.681 26.856C168.062 27.721 168.662 27.721 169.043 26.856L180.207 1.545C180.406 1.094 180.949 0.740 181.442 0.740L193.812 0.740C194.568 0.740 195.162 1.334 195.162 2.090L195.162 37.860C195.162 38.616 194.568 39.210 193.812 39.210L185.812 39.210C185.056 39.210 184.462 38.616 184.462 37.860L184.462 16.230C184.462 15.877 184.185 15.600 183.832 15.600L183.592 15.600C183.239 15.600 182.861 15.858 182.733 16.187L174.097 38.350C173.909 38.832 173.356 39.210 172.839 39.210L163.885 39.210C163.368 39.210 162.815 38.832 162.627 38.350L153.991 16.187C153.863 15.858 153.485 15.600 153.132 15.600L152.892 15.600C152.539 15.600 152.262 15.877 152.262 16.230L152.262 37.860C152.262 38.616 151.668 39.210 150.912 39.210L142.912 39.210C142.156 39.210 141.562 38.616 141.562 37.860L141.562 2.090C141.562 1.334 142.156 0.740 142.912 0.740ZM240.222 2.090L240.222 7.590C240.222 8.346 239.628 8.940 238.872 8.940L220.192 8.940C215.802 8.940 213.417 10.433 212.619 14.509C212.553 14.896 212.810 15.200 213.203 15.200L230.012 15.200C239.162 15.200 243.442 19.400 243.442 26.750C243.442 34.050 239.222 39.210 227.682 39.210L220.132 39.210C207.322 39.210 202.162 35.950 202.162 20.100C202.162 4.050 207.482 0.740 220.132 0.740L238.872 0.740C239.628 0.740 240.222 1.334 240.222 2.090ZM212.297 22.835C212.737 29.501 215.119 31.100 220.192 31.100L228.622 31.100C231.732 31.100 232.862 29.500 232.862 26.600C232.862 23.700 231.662 22.200 229.012 22.200L212.898 22.200C212.542 22.200 212.278 22.479 212.297 22.835ZM271.202 0.740C279.692 0.740 286.182 2.580 286.182 11.200C286.182 15.300 284.842 17.840 282.682 19.370C285.292 20.790 286.952 23.370 286.952 28.000C286.952 37.300 280.352 39.210 271.202 39.210L250.192 39.210C249.436 39.210 248.842 38.616 248.842 37.860L248.842 32.300C248.842 31.544 249.436 30.950 250.192 30.950L271.142 30.950C274.442 30.950 276.442 29.900 276.442 27.300C276.442 24.900 274.742 23.950 271.642 23.650C265.048 22.991 258.631 22.331 252.058 21.672C251.377 21.604 250.842 21.012 250.842 20.328L250.842 18.772C250.842 18.088 251.377 17.496 252.058 17.428C258.631 16.769 265.048 16.109 271.642 15.450C274.642 15.150 276.142 14.400 276.142 12.300C276.142 9.800 274.242 8.940 271.142 8.940L250.192 8.940C249.436 8.940 248.842 8.346 248.842 7.590L248.842 2.090C248.842 1.334 249.436 0.740 250.192 0.740L271.202 0.740Z";var Gl=1.5,si=.96,Fi=nn(512,512,(i,t,e)=>{let n=i.createImageData(t,e);for(let s=0;s<t*e;s++){let r=112+Math.random()*32;n.data.set([r,r,r,255],s*4)}i.putImageData(n,0,0)},0,1);Fi.wrapS=Fi.wrapT=C.RepeatWrapping;Fi.repeat.set(2.2,2.2);var Qe=(i,t,e,n=C.Shape)=>{let s=new n,r=i/2,a=t/2;return s.moveTo(-r+e,-a),s.lineTo(r-e,-a),s.quadraticCurveTo(r,-a,r,-a+e),s.lineTo(r,a-e),s.quadraticCurveTo(r,a,r-e,a),s.lineTo(-r+e,a),s.quadraticCurveTo(-r,a,-r,a-e),s.lineTo(-r,-a+e),s.quadraticCurveTo(-r,-a,-r+e,-a),s},$0=(i,t)=>{let e=[];return i=i.filter((n,s)=>s===0||n.distanceTo(i[0])>1e-6),i.forEach((n,s)=>{let r=i.length,a=i[(s-1+r)%r].clone().sub(n).setLength(t).add(n),o=i[(s+1)%r].clone().sub(n).setLength(t).add(n);for(let c=0;c<=5;c++){let l=c/5;e.push(new C.Vector2((1-l)**2*a.x+2*l*(1-l)*n.x+l*l*o.x,(1-l)**2*a.y+2*l*(1-l)*n.y+l*l*o.y))}}),e},J0=(i,t,e)=>new C.Mesh(new C.PlaneGeometry(i,t),new C.MeshBasicMaterial({transparent:!0,depthWrite:!1,map:nn(Math.round(i*1e3),Math.round(t*1e3),e)})),Ni=.2085,Ur=.0195,Lr=Ur,Vf=1.262,Gf=.57,Wf=.104,Wl=[[-.672,.4],[.672,.4],[-.672,-.4],[.672,-.4],[0,-.3]],Xf=[[-.2586,-.366,.022],[.2586,-.366,.022],[-.1165,-.366,.014],[.1165,-.366,.014]],Or=(i,t,e,n)=>{let s=new C.Path;s.absarc(t,e,n,0,Mt*2,!0),i.holes.push(s)},qf=(i,t,e,n,s)=>{let r=Qe(i,t,e,C.Path);return new C.Path(r.getPoints(ke(14)).map(o=>o.set(o.x+n,o.y+s)))},lo=(i,t,e,n=10)=>{let s=new C.ExtrudeGeometry(i,{depth:t-2*e,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelOffset:-e,bevelSegments:en?3:5,curveSegments:en?Math.max(7,Math.round(n*.7)):n*2});s.translate(0,0,e);let r=wi(s),a=r.attributes.position,o=r.attributes.normal;for(let c=0;c<a.count;c++){let l=a.getZ(c);Math.abs(l)<1e-5?o.setXYZ(c,0,0,-1):Math.abs(l-t)<1e-5&&o.setXYZ(c,0,0,1)}return r},K0,Q0=()=>K0??=nn(1024,656,(i,t,e)=>{let n=t/Gl,s=c=>t/2+c*n,r=c=>e/2-c*n;i.fillStyle="#000",i.fillRect(0,0,t,e),i.globalCompositeOperation="lighter";let a=(c,l,h)=>{i.save(),i.filter=`blur(${l}px)`,i.fillStyle=i.strokeStyle=c,h(),i.restore()},o=(c,l,h)=>{i.beginPath(),i.arc(s(c),r(l),h*n,0,7)};a("#0c0",5,()=>{o(-Ni,Ur,.3),i.fill(),o(Ni,Ur,.205),i.fill()}),a("#0f0",3,()=>{for(let c of[-1,1])o(c*.63,-.35,.052),i.fill();i.lineWidth=.014*n,i.beginPath(),i.moveTo(s(-.49),r(.02)),i.lineTo(s(-.68),r(-.35)),i.lineTo(s(-.63),r(-.405)),i.lineTo(s(.63),r(-.405)),i.lineTo(s(.68),r(-.35)),i.lineTo(s(.405),r(.02)),i.stroke()}),a("#c00",1.6,()=>{i.lineWidth=.011*n,i.beginPath(),i.roundRect(s(-.715),r(.445),1.43*n,.89*n,.05*n),i.stroke();for(let[c,l]of Wl)o(c,l,.05),i.stroke();for(let c=-6;c<=6;c++)i.beginPath(),i.moveTo(s(c*.1),r(-.215)),i.lineTo(s(c*.1),r(-.445)),i.stroke();i.beginPath(),i.moveTo(s(-.62),r(-.215)),i.lineTo(s(.62),r(-.215)),i.stroke()})},0,en?.6:1),tv=i=>{i.uniforms.inT={value:Q0()},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vEo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vEo=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz-position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vEo;uniform sampler2D inT;`).replace(`#include <metalnessmap_fragment>
`,`#include <metalnessmap_fragment>
{vec3 e=normalize(vEo),n=normalize(vWn);float f=smoothstep(.6,.95,abs(n.z));vec2 k=e.xy/max(.35,abs(e.z))/1.45,q=vWp.xy;
#define IN(d) texture2D(inT,(q-k*d)/vec2(1.5,.961)+.5)
float a=IN(.022).r,b=IN(.075).g,c=IN(.05).g;vec2 r=abs(q)-vec2(.75,.48);float rim=smoothstep(-.05,-.004,max(r.x,r.y));
vec3 C=diffuseColor.rgb,deep=C*C*.42+C*.07;C=mix(C,deep,f*min(1.,.3+.72*b+.2*c));C=mix(C,min(vec3(1.),diffuseColor.rgb*1.3+.05),f*a*.7);
// light collects where the plastic ends
C+=(diffuseColor.rgb*.7+.05)*(rim*f*.8+(1.-f)*.5);diffuseColor.rgb=min(C,vec3(1.));}
`)},ev,nv=()=>ev??=nn(512,512,(i,t)=>{i.fillStyle="#2b1c16",i.fillRect(0,0,t,t);for(let n=60;n<256;n+=1.5){let s=Math.random();i.strokeStyle=`rgba(${s>.5?"255,205,170":"0,0,0"},${.05+.16*Math.random()*(s>.93?2.2:1)})`,i.lineWidth=.8+Math.random(),i.beginPath(),i.arc(256,256,n,0,7),i.stroke()}let e=i.createConicGradient(.6,256,256);[0,.5].forEach(n=>{e.addColorStop(n,"rgba(255,220,195,0)"),e.addColorStop(n+.12,"rgba(255,220,195,.34)"),e.addColorStop(n+.24,"rgba(255,220,195,0)")}),e.addColorStop(1,"rgba(255,220,195,0)"),i.fillStyle=e,i.fillRect(0,0,t,t)},1,en?.5:1),iv,Yf=()=>iv??=(()=>{let i=nn(512,512,(t,e)=>{t.fillStyle="#808080",t.fillRect(0,0,e,e);for(let n=0;n<5200;n++){let s=Math.random()<.5?0:255;t.strokeStyle=`rgba(${s},${s},${s},.13)`;let r=Math.random()*6.3,a=Math.random()*e,o=Math.random()*e,c=3+Math.random()*9;t.beginPath(),t.moveTo(a,o),t.lineTo(a+Math.cos(r)*c,o+Math.sin(r)*c),t.stroke()}},0,1);return i.wrapS=i.wrapT=C.RepeatWrapping,i.repeat.set(2.4,1.1),i})(),Xl=7,We=()=>(Xl=Xl*16807%2147483647)/2147483647,Jf=(i,t,e,n=0)=>{Xl=977+n*7919;for(let h=0;h<5;h++)We();let s=Math.min(t,e*3)/1e3,r=t/1e3,a=(h,f,u,d,A,g)=>{i.save(),i.translate(h,f),i.rotate(We()*3),i.scale(u,d);let m=i.createRadialGradient(0,0,0,0,0,1);m.addColorStop(0,`rgba(${A},${g})`),m.addColorStop(.7,`rgba(${A},${g*.6})`),m.addColorStop(1,`rgba(${A},0)`),i.fillStyle=m,i.fillRect(-1,-1,2,2),i.restore()};for(let h=0;h<34;h++){let f=h%4,u=We();a(f===0?0:f===1?t:u*t,f===2?0:f===3?e:u*e,(30+We()*90)*s,(16+We()*40)*s,"84,62,36",.12+We()*.2)}for(let h=0;h<4;h++)a(We()*t,We()*e,(50+We()*70)*s,(40+We()*40)*s,"60,46,30",.1+We()*.12);if(n===3){i.strokeStyle="rgba(112,72,30,.34)";for(let[h,f]of[[0,9],[7,3],[-6,2]])i.lineWidth=f*s,i.beginPath(),i.arc(t*.83,e*.86,(150+h)*s,We()*.6,5.4+We()*.6),i.stroke()}i.lineCap="round";for(let h=0;h<26;h++){let f=We()*t,u=We()*e,d=(We()-.5)*1.4,A=(14+We()*We()*260)*r;i.strokeStyle=`rgba(244,240,230,${.3+We()*.6})`,i.lineWidth=(.7+We()*We()*1.8)*r,i.beginPath(),i.moveTo(f,u),i.quadraticCurveTo(f+Math.cos(d)*A*.5,u+Math.sin(d)*A*.5+(We()-.5)*14*s,f+Math.cos(d)*A,u+Math.sin(d)*A),i.stroke()}for(let h=0;h<420;h++)i.fillStyle=`rgba(50,38,24,${We()*.42})`,i.beginPath(),i.arc(We()*t,We()*e,(.5+We()*We()*2.2)*r,0,7),i.fill();let o=(60+We()*60)*s,c=n%2?t:0,l=n%2?-1:1;i.strokeStyle="rgba(255,255,255,.7)",i.lineWidth=2.4*s,i.beginPath(),i.moveTo(c+l*o*1.3,e),i.lineTo(c,e-o),i.stroke(),i.strokeStyle="rgba(40,28,16,.4)",i.lineWidth=3*s,i.beginPath(),i.moveTo(c+l*(o*1.3+4*s),e),i.lineTo(c,e-o-4*s),i.stroke()},sv=()=>{let i=new C.Shape;i.absarc(0,0,.086,0,Mt*2);let t=new C.Path,e=[];for(let n=0;n<6;n++){let s=n*Mt/3,r=(a,o)=>e.push(new C.Vector2(Math.cos(o)*a,Math.sin(o)*a));for(let a=0;a<=4;a++)r(.06,s+.17+a*(Mt/3-.34)/4);r(.034,s+Mt/3-.12),r(.034,s+Mt/3+.12)}return t.setFromPoints(e.reverse()),i.holes.push(t),i},rv={},ho=(i,t)=>rv[i]??=t(),Kf=(i,t,e,n,s)=>{i.letterSpacing=s+"px";do i.font=`600 ${e}px ${pn}`,e-=4;while(e>40&&i.measureText(t).width>n);return i.letterSpacing="0px",e+4},Vl=(i,t,e,n)=>(s,r,a)=>{s.fillStyle=Ui,s.fillRect(0,0,r,a),s.save(),s.beginPath(),s.roundRect(24,166,r-48,a-190,16),s.clip(),Nf(s,r,a,i),s.restore(),_n(s,e,40,124,`600 ${Kf(s,e,112,r-290,-4)}px ${pn}`,fn,"left",-4),_n(s,n,r-42,124,`500 60px ${pn}`,fn,"right"),Jf(s,r,a,t)},jf=(i,t,e,n,s)=>(r,a,o)=>{let c=i==="motion"||i==="product"?Ui:i==="code"?oo:fn;r.fillStyle=Ui,r.fillRect(0,0,a,o),r.fillStyle=e,r.beginPath(),r.roundRect(9,9,a-18,o-18,10),r.fill(),_n(r,n,38,130,`600 ${Kf(r,n,122,a-330,-4)}px ${pn}`,c,"left",-4),_n(r,s,a-38,126,`500 92px ${pn}`,c,"right",-1),Jf(r,a,o,t)},Zf=i=>i==="writing"?"#e2dccd":i==="code"?"#26262b":co[i][0],$f=(i,t,e,n)=>{let s=i.image,r=s.getContext("2d");r.setTransform(s.width/t,0,0,s.height/e,0,0),n(r,t,e),i.needsUpdate=!0},fo=(i,t,e,n=Uf[i])=>{let s=String(t+1).padStart(2,"0"),r=[],[a]=co[i],o=new C.Group,c=Zf(i),l=new C.Color(c).multiplyScalar(i==="code"?.35:.42),h=new C.MeshPhysicalMaterial({color:c,roughness:.3,clearcoat:.85,clearcoatRoughness:.12,...en?{}:{bumpMap:Fi,bumpScale:.05}});h.hook=tv,h.hookKey="tint";let f=Qe(Gl,si,.075);f.holes.push(qf(.71,.208,.103,0,Lr));for(let[O,Q]of Wl)Or(f,O,Q,.027);for(let[O,Q,_t]of Xf)Or(f,O,Q,_t);let u=ho("half",()=>lo(f,.097,.014,14));for(let O of[1,-1]){let Q=Pe(u,h);Q.position.z=O*.004,Q.rotation.y=O>0?0:Mt,o.add(Q)}o.add(te(kl(Gl-.02,si-.02,.02,.07,we(l,{roughness:.8}),.002),0,0,0));let d=O=>{let Q=new C.Shape;Q.moveTo(-.5,-.105),Q.lineTo(.5,-.105),Q.lineTo(.455,.1),Q.lineTo(-.455,.1),Q.closePath();let _t=new C.Shape($0(Q.getPoints(),.028));for(let[Pt,Kt,Jt]of Xf)Or(_t,Pt,Kt+si/2-.14,Jt);return Or(_t,0,-.3+si/2-.14,.027),lo(_t,O,.012,8)},A=ho("lug",()=>d(.026).translate(0,-si/2+.14,0));for(let O of[1,-1]){let Q=Pe(A,h);Q.position.set(0,0,O*.0955),Q.rotation.y=O>0?0:Mt,o.add(Q)}let g=1386,m=626,p=nn(g,m,Vl(i,t,n,s),1,en?.7:1),x=Qe(Vf,Gf,.034);x.holes.push(qf(.742,.24,.119,0,Lr-Wf));let _=ho("label",()=>{let O=lo(x,.005,.0012,12),Q=O.attributes.position,_t=O.attributes.uv;for(let Pt=0;Pt<Q.count;Pt++)_t.setXY(Pt,Q.getX(Pt)/Vf+.5,Q.getY(Pt)/Gf+.5);return O}),v=ii({map:p,roughness:.82,bumpMap:Yf(),bumpScale:.22}),N=[];for(let O of[1,-1]){let Q=Pe(_,v);Q.position.set(0,Wf,O*.0995),Q.rotation.y=O>0?0:Mt,o.add(Q),O<0&&N.push(Q)}for(let O of[1,-1]){let Q=new C.Mesh(new C.PlaneGeometry(.74,.24),we("#0c0c0e",{roughness:.4}));Q.position.set(0,Lr,O*.03),Q.rotation.y=O>0?0:Mt,o.add(Q)}let D=[],B=ii({map:nv(),roughness:.34,metalness:.25});for(let[O,Q]of[[-Ni,.19],[Ni,.125]])for(let _t of[1,-1]){let Pt=new C.Mesh(new C.CircleGeometry(Q,ke(48)),B);if(Pt.receiveShadow=!0,Pt.position.set(O*_t,Ur,_t*.05),Pt.rotation.y=_t>0?0:Mt,_t>0){let Kt=new C.Group;Kt.position.copy(Pt.position),Pt.position.set(0,0,0),Kt.add(Pt),Kt.userData.r=Q,D.push(Kt),o.add(Kt)}else o.add(Pt)}Object.defineProperty(o,"packs",{value:D}),o.wound=O=>{D[0].scale.setScalar(Math.sqrt(.0361+(.015625-.0361)*O)/.19),D[1].scale.setScalar(Math.sqrt(.015625+(.0361-.015625)*O)/.125)};let F=Qe(.7,.198,.098);for(let O of[-Ni,Ni])Or(F,O,0,.073);let S=new C.ShapeGeometry(F,ke(20));for(let O of[1,-1]){let Q=new C.Mesh(S,ii({color:"#eef3f6",transparent:!0,opacity:.13,roughness:.06,clearcoat:1,depthWrite:!1}));Q.position.set(0,Lr,O*.09),Q.rotation.y=O>0?0:Mt,o.add(Q);let _t=J0(.13,.05,Pt=>{Pt.fillStyle="rgba(255,255,255,.8)";for(let Kt=0;Kt<6;Kt++)Pt.fillRect(8+Kt*22,Kt%5?22:8,3,Kt%5?20:34)});_t.position.set(0,Lr-.06,O*.0905),_t.rotation.y=O>0?0:Mt,o.add(_t)}let y=Ff({color:"#9b9da1",roughness:.3}),T=we("#0d0d0f",{roughness:.9});for(let[O,Q]of Wl)for(let _t of[1,-1]){let Pt=Q===-.3?.083:.078,Kt=Pe(new C.CylinderGeometry(.0235,.0235,.012,ke(24)),y);Kt.castShadow=!1,o.add(te(Kt,O*_t,Q,_t*Pt,Mt/2));for(let Jt of[.5+O,.5+O+Mt/2]){let K=Rr(.03,.0065,.002,T);K.castShadow=!1,o.add(te(K,O*_t,Q,_t*(Pt+.0062),0,0,Jt))}}let J=we("#efebe0",{roughness:.42}),V=ho("hub",()=>lo(sv(),.07,.006,30).translate(0,0,-.035)),$=[-Ni,Ni].map(O=>{let Q=new C.Group;return Q.add(Pe(V,J)),te(Q,O,Ur,.047)});$.forEach(O=>o.add(O)),Object.defineProperty(o,"hubs",{value:$}),o.add(te(Rr(.86,.003,.05,we("#2c1d17",{roughness:.35,metalness:.2})),0,-si/2-5e-4,0),te(Rr(.1,.004,.042,we("#b98a5a",{roughness:.9})),0,-si/2-.001,0));let it=kl(1.12,.006,.128,.004,ii({color:Ui,roughness:.7}),.002);o.add(te(it,0,si/2-5e-4,0));let G=nn(1536,173,jf(i,t,c,n,s)),st=Pe(new C.PlaneGeometry(1.11,.125),ii({map:G,roughness:.78,bumpMap:Yf(),bumpScale:.15}));st.castShadow=!1,st.rotation.x=-Mt/2,st.position.set(0,si/2+.0052,0),o.add(st);for(let O of[-.645,.645]){let Q=Rr(.06,.004,.06,we(new C.Color(c).multiplyScalar(.16),{roughness:.95}));Q.castShadow=!1,o.add(te(Q,O,si/2+5e-4,0))}return o.sideB=()=>{if(o.b2)return;o.b2=1;let O=N[0].material=N[0].material.clone();O.map=nn(g,m,Vl(i,t,"Side B",s),1,en?.7:1)},o.print=(O,Q)=>{let _t=Zf(O);h.color.set(_t),$f(p,g,m,Vl(O,t,Q,s)),$f(G,1536,173,jf(O,t,_t,Q,s))},o};var Qf="AD/8AD/+AAP//AAAAAH//////gAAAAAAA//AAf/gAD//wAAAAA///////AAAAAAA//4AH/4AB//wAAD////4AAAAAAH//////+AA/+AAf/4AAH////8AAAAAAH///////wAH/wAH/+AAD////+AAAAAAB///////4AB/+AA//gAB///+AAAAAf//////8AAAAAP/gAP/wAA//+AAAAAf/////+AAAAAAAD/8AD/+AAf/+AAAAAP/////+AAAAAAAAf/gAf/gAH//AAAAAf///8AAAAAAAAAAH/4AD/4AB//gAAH////8AAAAAAAf//////AA//AAf/4AAP////8AAAAAAH///////4AH/wAH/8AAP////4AAAAA/////////+AA/+AB//AAH//+AAAAAf//////+AAAAAAH/wAP/wAB//4AAAAAf//////gAAAAAAB/8AD/8AAf/8AAAAAf////wAAAAAAAAAP/gAf/gAP/+AAAAAf//wAAAAAAAH///B/8AD/4AB//AAB/////wAAAAAAAP////f/gAf/AAf/wAB/////8AAAAAA////////8AD/4AH/8AAf//n/8AAB///////wAAA/gAf+AB//AAP/+AA4AAD///////8AAAA8AD/wAP/wAD//AAAAAAf///////AAAAAAAf+AB/8AA//wAA8AAD/+AAAAAAAf///AD/wAP/gAP/4AAf8AD/4AAAAAAAA////Af+AD/4AD/+AAP/wB//wAAAAAAAAP///D/4AP/AAf/gAH/+AP//gAH////8AAAAff/AB/4AH/8AB//gA//8P///////8AAAA/4AP/AB//AAf/wAH/4AH////////wAAA/AB/4AP/wAD/8AB/8AAAH/////////gA8AP/AB/8AA//AAP/AAAAAAAAAAAP////gA/8AP/gAP/wAD/4AAAAAAAAAAAAP///AH/gB/4AD/+AA//AAP//AAAAAAAAAAf/Af8AP/AA//gAP/wAH/////////gAAAAAD/wA/4AH/8AD/8AB///////////+AAAAP+AH/gB//AAf/gAf/8AAf////////4AA/4Af8AP/wAD/4AH/8AAAAAAAB////////AD/gB/8AA/+AA//AAAAAAAAAAAH////8AP+AP/AAH/wAP/wAAAAAAAAAAAAAH//gB/wA/4AB/+AB/8AAf////+AAAAAAAAAAH/AH/AB//wAf/AAP/////////wAAAAAAf8Af8AP/+AD/4AD////////////8AAAB/gB/gB//wAf+AA//4AAAA//////////P+AP+AP+AAD/wAP/4AAAAAAAAP///////4A/wB/wAAP+AD/+AAAAAAAAAAAAP////gD/AH+AAB/wAf/gAAf//AAAAAAAAAAA8Af8Af4A4H/AD/4AA//////8AAAAAAAAwB/wD/AH4f4Af+AAf/////////8AAAAAAH+AP8Afg/gD/wAP//4AH///////////Af4A/wD+B+AP+AD//gAAAAA/////////B/gD/AP4D4B/wAf/wAAAAAAAAD//////H+Af4A/gPgH+AD/4AAAAAAAAAAAAAAAAf4B/gD+A/Af4Af+AAH////AAAAAAAAAA/gH+Af4D8B/gD/wAD///////gAAAAAAA+Af4B/gP4H8Af+AB//////////4AP/8A4B/gH+A/gfwB/wAf/8AAAD//////////AH+Af4D+A/AP+AD/+AAAAAAH////////Af4B/gH4D8A/wA//AAAAAAAAAD//wAD/B/gH8AfwP4D/AH/wAAf/+AAAAAAPAAAAH+AfwB/AfgP8Af+AAf////8AAAAAIAAAf4B/AP8B+A/gD/gAP///////4AAAf/gA/gH8A/wH4D+AP8AD//wAD/////gAH///+AfwD/AfwH4B/wAf/wAAAAP////gA///4B/AP8A/AfgH+AH/4AAAAAAA///8AAf/gH8A/wD8B/Af4A//AAA4AAAAAH//gAAAAfwD+AP4H8B/AH/wAH///8AAAAD/+AAAB/AP4A/gPwH8Af+AA//////gAAAH/+AAD8A/gB+A/AfwD/gAP///////8AAAf//8P4D8AH8B+B/AP+AD/4AAAP////AAB////gPwB/wH4D8A/wAf/gAAAAB////AAD//+A/gP/gPwPwD/AD/+AAAAAAAP//8AAAf4D+A/eA/A/gP4Af/gH//+AAAAD//4AAAwH4D4cB+B+A/gD/4AP////gAAAD//wAAAfgPw4H4H4D+AP+AAAH////4AAAH//4AB/A/B4PwPwP4B/wAAAAAD////AAAP///D8B8DwfA/AfgH+AAfAAAAB////gAAf//P4H4Hg+B+B/Af4AP//wAAAA////gAAf/fgfgfB8D4D8B/gD/////gAAAB//+AAAA+A/A+D4PwPwH+AP//////wAAAA//8AAA8D8D4PgfgfgfwB/8AAP///wAAAB//8AAwH4HwfA+B+A/gH/AAAAA///+AAAD//+Agfgfg+B8D4D+Af4AAAAAA////8AAH///A/A+B8H4PwP4B/gAD4AAAA////4AAP//D8D8HwPgfgfgH8AH///4AAA////wAAH/H4HwPgfA+B+AfwB/////4AAAAH//gAAAfgfgfA+B8D8B/AH//////4AAAAP//AAA/A/B8D8H4PwH8A/+AAAP//gAAAAf/+AA8B8D4HwPgfAf4D/gAAAAP/+A/wAB///A4H4PwfgfA+B/gP8AAAAAAf/wP/gAD///gPgfA/A+B8H/AfwAP/+AAB/8B/+AAH//A/A+B8B8HwP8B/AH////AAH/AP/4AAD/B+D8H4D4Pg+ED8A/////+AA/gA//gAAAD4HwPgPwfB8MH4D/8AB//4AH8AD//AAAPwPg/Afg+DwYPgP8AAAB//AB/gAP//AAfg/B8D/B8Hg4fA/gAAAAD/8Af+AA///g+B8D4P+D4PBw+B+AAA8AAf/AD/wAD///8D4HweeHweDh8H4B/z/8AB/4Af/AAD//4HwfB4cHg8HB4PwH/8P/wAP/AD/8AAB/gfg+Dw4PB4PDwfAf/8A/+AB/4Af/wAAAA+B8Hh4eDweHg+B8B/AH/4AP+AB//AAAB8D4PBw8Hg8PB8DwAPwAf/AB/wAP//gAD4PgeDg8Ph4eD4PgAD+AD/4AP/AA///4HwfB8Hh4fDw8HgfH4A/wAP/AB/4AD///fg+D4PDweHg8PAeP/AP8AB/4AP/AAA//+B8HweHg8Hh4eAcAf4D/wAP/AB/4AAAP8D4Pg8Hh4PDw8A8AD+A//AB/4AP/AAAA4HwfB4PD4eDh444GA/gH/8AP/AB/8AAAwPg8DweDw+HhwwwDgP4B//AB/4AP//+Ag+B4Pg8Hg8PDxxwRwD+AA/4AP/AD////B8HwfB8PB4OHhhgQ+A/AAH/AB/4Afwf/D4Pg+B4fDweHjjiY/gPwIB/4AP+AD4B/HwfB8DweHw8PDjmYZ4H4PAP/AB/wA8ABPg+D4Hw8Hg8PHjmMceB8HwD/4Af+AfgAfB8HgPh4PB4eHDGMMPA/D8Af/AD/gP8A+D4PA/B4fB4eHHGOOHwPg/AB/4Af4D/w8HweDvDw+Dw8HHHGHD4HwfwAH/AH+Af/4Pg8HODh4Dw8HHHHDg+D4H8AA/wB/gH/gfB4OOHhwDh4PHHDjwfA+B/AAP+Af4AfA+DwcOHDwDhwPHHjh4PgfAf3wB/gD+AAB4Hg8cPHjHjgOHDjw8D4PwPz+Af4A/wADwPB4ceHDHDiOHDhw+B8D4Dw/gD/AP+AHg+Dw4ePHHHGOHDx4fA/B+B4P4A/wD/wPB8Hh4cOGHHGOHBw4PwPgfA8D/AP8Af/+D4Phw4eOOHGOHB48P8HwPwfAfwD/AD/8HwPDx4cOOOGOHA4eH+B8H4HwH8A/4Af4PgeDhw8cOOOOHAcODPg+B8D8B/AH+ABwfA+Hjw4ceOOOHEcPDDwfA/B+Af4B/wAg+D8PDh48cOOOHEOHDh4HwPgfgH+Af+AB8H4OHhw4ceOOHGOHhw+D4H4H4B/gD/wDwf4eHDw4ccOOHGHDh4fB+B8B+Af4A//Hg8wcPDh48cOOHHHDw8PgfA/A/gD/AH/PB4w8OHhw4ceOHHHh4eHwPwPwP8A/wA/eDxw4eHDw4cePHHDh4PB8H4H4D/AP+AD+Hhh4cPDh4cePHDjw8Pg+B+B+A/wD/gA8PDhw8PHh48cPHjhweHwfA/AfgP8Af8A4eHDw4eHh48cPDjx4fB4PwPwP4D/AH/gw+HDh4ePBw4cPDhw4Pg8D4H4D+Af4A/8g8OHhw8PDw4cHDhw8HwfB+B+A/gH+AH/B4ePDw8ODw4cHjx4eH4Pg/AfgP4B/gB/Dw8OHg4eBw4cDhw4eD8HwPwP4D+Af8AHHg4eHh4cNw4cDhw8OAeD4H4D8A/gD/gAPB4cPBw8Yw48Bx4cPAPB8B+A/Af4A/4AfDw8PDw4Yw44Rw4eHCHg/AfgfwH+AH/A+Hh4eDw44w44xw8eHjD4PgP4H8A/wB/48PBw8Hh44w44448PDhh8H4D8B/AP8AP/4PDw8Phw4w4444cPDxw+D+A/AfwD/gB/weHh4fhwww4444eHhw4fB/gPwH8A/4APg8PDw/hxxw4448eHh48Pg/4H4D/AH/ABB4PDxzjxxw444cPDw4eHwP+B+A/wA/4AD4eHhzjhxw44ccPB48PD4AfAfgP+AP/ADw8HDjjhxw44cePh4eHB4APwP4D/gB/4Hg8PDjDjxw48ceHg8OHg8GD4D8Af8AP/PB4eHHDjxw4ccOHwcPDweHB+B/AH/AD/eDweHHHjhw4ccOH4eHh4PDwfgfwA/4Af+Hg8OHHDhw4cOPHcPDw8Hh4PwH8AH/AD8Ph4OPHDhw4cOPGOHDweHg8D8B/AA/4A4PD4eOHDhw4eOHHPHh4PDwfB+A/8AP+AweDwcOHDjw8eOHDHDw8Ph4PgfgP/gB/wg8Hw8ePHjw8OPHDDh4eHw8HwP4D/8AP+B4Pg4cPHjw8OHDjjx4PD4eB8D8A//gD/DwfB4cOHjg8PHDjhw8Ph4Pg+B/AAf4AfHw8B48eHjh+HHjhx4eHg8HwfgfgAD/ADPh4Bw4eHDhOHDhxw8PDweD4HwH4GA/4APDwjw4eHDjHHDhw4cPB4Ph8D8D8HgH+AeHhjx48HDjHHjx44eHg8HwfB+A+D4B/w8HDjhw8HDjnDhw4cPDweD4PgfgfB+AP+4PHDhw4Hjjjjhw4ePB4PB8HwPwPgfwD/weHHDx4Hjjjjx48OHg8Hg+D8D8D4H8Afg8OHDhxHjjjhw4cPDw+DwfA+B+B8B/ADB4ePHhzDjjjx48eHB4fB8HwfgfA/Af4AD4cOHjjjjjhw4cOHh4Pg+D4PwPwPwH+ADw8OHDjjjhxw4ePDw8HwfB8D4D4H8B/wHh4ePDjjjhx48OHhweD4Pg+B+B+B/AP+PB4cOHjjjhw4cPHh4PB8HwPgfAfAfwD/eDw8OHDjjxw4eHDw8Pg+D4HwPwPwH8Af8Hh4eHDjhx48OHhw8HwPA+D8D4D8B/AD4PB4cPDjhx4cPDh4eD4HwfA+B+B+Af4AwfDw8PDjhw4eHDw8PB+D4PgfAfAfgH+Ag+Dw4PDjxw4eHhw8Pg/B8H4PwPwH4B/wB8Hh4fDhxw8PDh4eHgPg+B8D4D8D+AP+D4Ph4fDhx48PDw8ODwDwPg+B+B+A/gD/HwfBw7jhw4cHhw8PD4B8HwfgfAfgP8AfPg/Dxzjxw4eHh4eHh4A+D4HwPwP4D/ADfB/Dhxjxw4eDw8OHg84fB8D4D8D+A/4A+DmHhxhx48eB4cPDw8cHgfB+B+A/gH+A8PGHjhhw48OA4eHh4ceD4PgfAfgP4B/wweGHDjxw4cOA8OHh4OPB8HwPwP4D+Af8g8OPDhx44cOYcPDw8OHg+D8D4D8A/gD/B8cOHhx48eOMOHh4eHDwfA+B+A/AP4AfD4cOHBw4cOOOPDh4eHh8HgfAfgfwD/AHHw4eHBw4cOGOHDw8PDw+D4PwPwH8A/wAPB4cPB48eOHHHh4eHh4fB8D4D8B/AP+A+Dw8PA4cePHHDx4eDw8Pg+B+B/AfwB/g8Hh4OA4cOHDjhw8PDweDwfgfAfgH8Af84PB4eI8ePHjhx4eHh4PB4HwPwH4B/gD/geDweMceHDhxw4eDw8Hg+D8D8D+Af4A/A8HgeMcOHDhw4cPDweDwfB+B+A/gH+AHD4PAeMePHhw48eHh4PB4PgfAfgP4B/wAHwfAcMOHDhw8cOHg8Hg8HwPwP4D+AP8Afg+HeOOHDw4cOPDweHweB8D8D+A/gD/g+B8GeOPHhw8OGHB4fD4PA+B+A/AP8Af84D4OOOHDh4cPGHh8Ph8HwfgfgPwD/AH/gPweOPHjw4eHiDw+Hw+D4HwPwH8A/wA/AfA8OHDhw8PDwDweD4fB8D8D8B/AH+AHB+B4OHDh4eHh4B4PB8Pg/B+B/AfwB/gAH8DwPHjw8OHg+B8Hg+DwPgfgfwH+Af8A/wHgHDhw8PDwfg+DwfB4HwPwH8B/gD/g/AfAHjx4eHh4PwfB4Pg+D8D8B+Af4A/84A+AHhw4OHg8H4Pg8HwfA+B+A/gD/AH/gD+ADw48PDweD8HweD4PgfgfgP8A/wA/AP//hw4eHh4PB+D4PB8H4PwH4D/AP+AHB///x4ceHg8PgfB8Hg+B8D8D+A/wB/gAP/Af88EPDweHwPg+DwPA+B+A/gP8Af8A/wAAc+APh4fD4HwfB4HwfgfgP4B/AD/g/AAAAfgHg8PB8D4Pg+D4HwP4D+Af4A/84AAAAH4DweHg+B8HwfB8D8D8A/gH+AH/gH/8AD8B4eDwfA+D4Pg/B+A/Af4B/wA/A///wB/B8PB4HwfB8HwPgfgfwH+AP8AHA////Afg+Hg8D4Pg+D4HwPwH8A/gD/gAAAAH/wPwPDweB8HwfA+D8D8B/AP8Af8AAAAAP4D4Hh4PA+D4HwfA+B/AfwD/AH/g+AAAB+B+Dx8HwfB+D4PgfgfgH8A/4A/8///gAfA/Bw8D4PgfB8H4PwH4B/AH+AH/////AHwPg4eB8HwPg+B8D8D+AfwB/wA/A///8D4H4AfA+D8HwPg+B+A/gH+Af8AHAAA//B8B8APgfA+D8HwfgfgP4B/gD/gAAAAA/w/A/AH4PgfA+D4HwP4D+Af4Af8AAAAAD8fgP4D8H4PgfB8D8D8A/gH/AH/g//8AAIP4D+A+D8H4PgfB+A/AP4A/wA/8///8AAD8A/gfA+B8D4PgfgfwD/AP+AH/////4AB/APwPgfA+B8HwPwH8A/wB/wA/AAD//gAfwH4HwPwfg+D4D8B/AP8Af8AHAAAD/+AH8B+D8D4HwPg+B/AfwD/gD/gAAAAAP/4B/A/A+B8D8HwfAfgH8Af4A/8A//gAA/+AfwPgfA/A+B4PwP4B/AH/AH/g///wAD/gH4HwPwPgfg8H4D+Af4B/wA/8////gAf4B+B8H4H4HweB+A/gH+AP+AH/AAf/8AH+AfA+B8B8D8PA/gP4B/gD/gA/AAAf/wA/gPwfA/A/A/PgPwD+AP8Af8AHAAAA/+AP4D4PgPgPwP/wH8A/gD/AD/gA/8AAH/gD+A8H4H4H4B/8B/AP8A/4A/8A//+AAf8A/gOD8D8B+AD+AfwD/AH+AH/g///8AD/AP4HA/A/AfgA/gH8A/wB/wA/8AD//wA/4B+DAfgPwP4AP4B/AP8Af8AH/AAD/+AH+AfzgH4H4D/AD+AfwB/gD/gA/AAAH/wB/gH/4D8B+A/4A/gH8Af4Af8AH/AAAf+AP4A/+A/A/gP+AP4B/gH/AH/gA//wAD/gD/AD/AfgP4B/gH+Af4A/wA/8A///gAf8A/wAfwH4D+Af4B/gH+AP+AH/gH//+AD/AP8AH8B+A/gH+Af4B/gD/gB/8AAf/wA/wB/gB+A/AP4A/gD+AP8Af8AP/AAA/+AH+Af8A/gPwH+AP4A/gD/AH/gA/AAAD/wB/gH/AP4D8B/gD/AP8A/4A/4AH/+AAf+Af4A/wD8B/AP4A/wD/AH+AH/AA//8AD/gD+AP8A/AfwD/AP8A/wB/wB/4A///wAf4A/wB/APwH8A/wD/AP8Af8AP/AAA//AD/AP8AfwH8B/AP8A/wB/gD/gB//AAH/4A/wD/AH8B+AfwD/AH8Af4A/4AP////////////////+AAB/+AB/8AH/AA//////////////////4AAP/wAP/AA/4AH/AAAAAAAAAAAAAAB//8AA//AA/8AH/AAfAAAAAAAAAAAAAAAD//wAD/4AH/gB/4AAAAAAAAAAAAAAAAAAH//AAf/AA/4AP/AAAAAAAAAAAAAAAAAAAP/8AB/8AH/AB/8A///////////////AAAf/wAP/gB/4AP/g////////////////AAB//AB/8AP/AB/+/////////////////AAH/4AH/gB/4AP/AAAAAAAAAAAAAAH//+AAf/AA/8AP/AB/AAAAAAAAAAAAAAAB//4AD/8AH/AB/4AHAAAAAAAAAAAAAAAAD//gAP/gB/4AP/AAAAAAAAAf/////gAAAH/+AB/8AP/AD/4A///////////////gAAP/wAP/gB/4Af+A////////////////gAA//AB/8AP+AD/4//////////4P/////gAD/4AP/AB/wAf//4AAAAAAAAAAAAB//+AAf/AB/4Af+AD/AAAAAAAAAAAAAAAA//8AB/8AP/AD/wA/AAAAAAAAAAAAAAAAB//gAP/gB/4Af8ADAAAAAAf//////+AAAD/+AB/8AP+AH/gA///////////////wAAP/4AP/AB/wA/8A////////////////wAA//AB/4Af8AP/A////////AAAAAf///wAD/4AP/AD/gB/4//wAAAAAAAAAAAA///AAP/AB/4A/8AP/AAAAAAAAAAAAAAAAf/8AB/8AP+AH/AD/AAAAAAAAAAAAAAAAA//wAP/AB/wB/4AfAAAAAH////////wAAB//AB/4Af8AP+AD///////////////8AAH/4AP/AD/gD/gA////////////////8AAf/AB/4A/4Af8A///////gAAAAAB///wAD/4AP+AH/AH/A//wAAAAAAAAAAAAP//gAP/AB/wB/wA/4AAAAAAAAAAAAAAAAP/+AB/4Af8AP8AP+AAAAAAAAAB//4AAAAf/wAP/AD/gD/gD/AAAAB/////////+AAB//AB/4Af4Af4Af///////////////+AAH/4AP/AH/AH+AH////////////////+AAf/AB/wA/wB/wA//////gAAAAAAAH//4AD/4AP+AP8Af8A/+AAAAAAAAAAAAAD//gAP/AD/gD/gD/AAAAAAAAAAAAAAAAAH/+AB/4Af8Af4A/wAAAAAAAAB////8AAAP/wAP/AH/AH+AP8AAAB///////////gAA//AB/wA/wB/gD/////////////////gAH/4AP+AP+Af4A///////////wAA////AAf/AB/wB/gD/AH////4AAAAAAAAAA//8AD/4Af8Af4A/wB+AAAAAAAAAAAAAAA//gAf/AD/AH+AP8AAAAAAAAAAAAAAAAAB/+AB/4A/4B/wD/AAAAAAAAAD/////wAAH/wAP+AH+AP8A/wAAB////////////8AA/+AB/wB/gD/AP8////////////////4AH/wAf8Af8A/wD//////////+AAAAf//gA//AD/gD/AP8A////gAAAAAAAAAAAH/8AD/4Af4A/wD/APAAAAAAAAAAAAAAAAH/gAf/AH+AP8A/wDAAAAAAAAAAAAAAAAA/8AD/wA/wD/AP8AAAAA//wAB//////gAD/gAP+AP8AfwD+AAB////gH////////gA/8AB/gD/AH8A/g/////wB//////////AP/wAf8A/wB/AP4////AAH//8AAAAA//4B//AD/AP+AfwD+//wAAAf/gAAAAAAAP+AP/4A/wD/gH8B/AAAAAH/wAAAAAAAAAfAB//AH8Af4B/AfAAAAP/8AAAB///4AAAAAB/4B/AH/AfwHAAA///gAA///////gA4AAH+AfwA/wH4BAf///4AA/////////z/AAA/gP4AH4D+A////4AAf///4AAf////wHAP4D+AB+A/g///wAAH//4AAAAAA///8HwD+A/OAfgPw/8AAAD//wAAAAAAAAB/+B+A/AfnwP4H8AAAAB//4AAAAAAAAAAB/A/gPwPj8D8B/AAAD//8AAAP////4AAAfwP4H8Dw+A/AfAAH//+AAA////////AAH8D8B+BwfgfgP/////AAA//////////AB+A/AfA8H4H4D////AAA///+AAAAf//8AfgPwPgeD8D+A//8AAAf//4AAAAAAD//gH4H4H4PA/A/A/gAAAP//wAAAAAAAAD/4D+B+B8HwfgPwAAAAP//wAAAH//wAAAP+A/A/A+D4H4H4AAAP//wAAAf////+AAB/gPwPgfB+D8B+AA///4AAA////////gAf4H4H4PgfA/A/////4AAB///+AAP//+AD8B+B8D4PgfgP///4AAD///4AAAB///wB/A/A+B8H4H4H//wAAB///4AAAAAAD/+AfwPwfA+B8D8B8AAAB///wAAAf/wAAH/gH4H4HwfA/A/AAAAA//+AAAA///gAAAf4B+B8D4PwPgfgAAB//+AAAA///wAAAAH+A/A/B8D4H4HwAD///AAAAf//wAB//AA/gPwPg+B+B8D8////gAAP///wAAP//8APwH4HwfA/A+B+///gAAf///wAAD////gH8B+D4PgPwfgf//AAAP///4AAB//gB/8B+A/B8H4H4HwPAAAAH//B+AAB//wAAH/AfAPg+D8B8D4HAAAD//gBwAD//8AAAA/gPwHwfB+AfB+BAAD//4AHAA///AAAAAP4H4B4Pg/wPgfAAP//8AA+AP//gAD//gD8D/A8Hwf8HwPg///+AAP8B/+AAA///8A/B5weD4OeB4Hw//+AAD/wH/gAAH/+H/Afg44PB8OPg+D4/8AAA/+Af8AAA/+AAfwHw8cHg8HDwfB+AAAAP/wB/gA+H/gAAH8D4cODweHh4PgfAAAH/+AH+AP8P8AA+B/B4OHB4PDw8HwPAAf//wA/wB/wfwA//Afg8PHg8HhweD4HA///8AD/AH+A/AH/4AHweHDweHg4PA8D////AAf8A/4D8A/8AAB4OHh4fDw8HgfB//gAAD/gD/APwD/AACA8PDw8PB4eD4Pg/gAAA/8AP8A/AP4ABgIeHhweHg8PB8HwAAAAH/wB/gD+A/gAHAMPDh4eDweHg+D4AAHA/+AH+AP4D+A8OKOHDw8PB4eDwfB8AH/3/wA/4B/gP4D48SODh4cHh8PB4Pg+D/+P+AH/AH+A/gPh4yMDw4eHg8Hg8Hwf//wPwAf8AfwD+A/DxiMBw8PDweDweD4P/8AfAD/gD/AP4B8HjiMR4cHB4PB4PB8H+AB8Af+AP8A/gH4PDGMY4eHh4Hg8Pg+DAAP4B/wB/wD+AfgeHGMY8eDw8Dw+HwfBAB/gH+AH+AP4D/A8OGOccPDw8B4eD4PgAP+Af4A/4A/gP8B4eOOccPh4eA8PB8HwH/4B/AD/gH+A/wHw8OOccPh4eA8Hg+D4//AH8Af8Af4D+APh4eOMeHw8OYeHwPB8/4A/wB/wB/gPwAfDwcOMOP4cOMPD4Hg++AD/AP+AH+A/AA+Dg8MMOM4cOOHh8DwfAAf8A/wA/4D+Bh8Hh8cOOOceHHHg+B4PAB/gD/AD/AP4Hh4PD8cOOOcOHHDw/g8HAf+Af8Af8A/gfDweHccOOOOPHDhwfweDD/wB/gD/wD+A+Hg8OccOOOOHDjh4c4PB//AH+AP+AH8D4PB4eYceOOPHDhw8McHg/4Af4B/wA/wPweDwcYceOHHHjx48OODw+AD/AH+AD/Afg8Hw448eOHHDhw4eOPB4gAf8A/wAP8B+B4Ph444eOHHjx48OHHg8AB/wD/AB/wH8HwfDw44ePHDhw4cPHDw+AP+AP8A//APwPg+Dxw4ePHDhw4eHDh4fD/4A/gD/+A/AfB8Hhx4ePHDx48OHjw8P//AH+Af74D+B8DwPDhw+PHjw4cPDhw8H/4Af4B/BgH4D4PgfDhw+HHhw4eHDx4eD/AD/gH8DAfgPwfAeHjh+HHh48OHhw8PB4AP8AfwPB/Afg+A+HDhmHHh4cPDh4cHhAB/wD/AeD8B+B8H8PHjmHHg4cPDw4eHgAP/AP8B8H4H8Dwc4OHDmHHg8eHhw8PDwA/4A/wHwfgPwPg84ePHGHHg8OHh4eHB4P/gD+Afg+A/gfB448OHGHHAcODw8eHh8/8Af4B+B8D+A+Dxw8eHGHHEePDw8PDw8/gB/gH4H4H4B8Hhx4eOGHHGOPD4eHDwe8AH+AfwPgfgH4PDh48OOHHGOHB8OHh4fAA/4B/A/B+APweHjw8eOOHGOHAcPDw8PAH/AH8B8D8B/g8PDh4cOOHGPHCOHDw8HAf8AfwH4PwP/B4OHh4cOOHHHHCOHh4eDD/wD/AfgfA/+DwcPDw8eOHHHHDHDg4PDf+AP8B+B+B8cHg8ODg8cOPHHHjHDw8PB/wA/wH8D4Hw4PB4eHh4cOOHHDjDh4eHg/AD/AfwPwPhweDw8PB4ceOHHDjjh4eDw4Af8B/AfA+Dw8Hg4OD4ceOHHDjjw8PDwAB/gH8B+B8Hh4PB4eHw8cOHHjjhw8Hh4AP+Af4H4H4PDwfDw8Pw4cOHHjhx4eHg8B/4B/gPwPgeHg+Hh4ew4cOHDjhx4fDw8H/AH+A/A/B8Ph8PB4cw48eHDjxw4PB4e/8Af4D8B8D4fD4fDw4x48eHDjxw4Hh4P/gB/gP4H4Pg+HweHhxxw4cHDhx48Dw8P8AP+A/gPgfB4Pg8HDxxw4cPDhw48B4eHgA/wD+A/A+DwfB4PDhhx48PDhw4cA4eDAH/AP4D8D4Hg+DweHjjxw4Pjhw4cY8PDAf8A/wH4HwfB8Hg8HDjhw4bjxw8cMeHBD/wD/Afgfg+D4fB8PHDhx4zjx48eMOHgf+AP8B+A+B8Hg+D4eHHjxwxhx4cOOPDw/4A/wH8D8D4PB8HwcPHDhxxhx4cOOHDw/AD/AfwHwPg+D4Pg8OHHjxxhx4eOHHh44Af8B/AfgfB8HwfB4eOHDhxhx4ePHDw8AB/gD8B+B+D4Pg+B48OHDjhhx4OHHjw8AH+AP4D8D4HweD8Dw4ePHjjhx4OHDh4eA/4A/gPwPwfA8HwHh4cOHDjhx4PHjx4eH/gH+A/gfA+D4PgHhw8eHDjhxwHDhw8Pf8Af4D+B+B8HweAPDw4cPHjhxwHDh4cH/wB/gH4D8H4Pg8EODh48OHDjxxjjw4eH+AH+AfgPwPgfB4ceHhw4eHDjxxjhw8PDwAf4B/AfgfA8Hw8cPDx4cPDjhxjh48PBAD/gH8B+B+D4Ph48OHhw8PHjhxhx4eHhAP8AfwH4D4HwfDw4eHDw4OHDhxxw4eHgB/wB/AfwPwPg+Hh48PDh4eHDjxxw8PDwH/AH8A/AfA+B4PDw8OHhw+HDjxxw8HB4/4AfwD+B+B8DweDh4eHDw8HDjhx4+Hh4/gD/AP4D4H4Pg8HDw8PHh8PHjhx4eDw88AP8A/gPwPwfB4PDw4eHDwPHDhw4fDwewA/wD+A/AfA+DweHh4cPDgOHDhw4fh4eAH/AP4B+B+B8Hg8PDw8OHGOHDhw4fw8PAf8A/wH4D4HwPB4eHh4ePGOHHhw4Zw8HD/gD/AfwPwPg+DweHhw8OOOPHhw4Y4eDP+AP8B/AfA/B8Hg8PDw4eMOOHDw8c8PD/4A/wH8B+B8D4PB4eHh4cccOHDw8ccPB/AD/APwH4D4HweDw8PDw4ccOPD48ceHg8Af8A/gPwPwfg8Hh8PDh44ceOH4ccODwgB/gD+A/AfA+B4PB4eHhw48cOHYcOPB4AH+AP4D+B+B8HweDw8PDx44cOOYcOHh8A/4A/gH4D4H4Pg8Hh4OHhw48cOccODw+D/gD+AfgPwPgfB4PB4eHDxw4cMccPDwff8Af4B/A/AfA+DweDw8PDhw48cccPB4P/wB/gH8B+B+D4Hg8Hh4eHjx44cccPg8H+AH+AfwH4D4HwfB4PDwcPDhw4cccPweB4Af4B/AfwPwPg+DweDw8OHjx44YcH4PAAD/gH8A/Afg/B8Hg8Hh4eHDhw44cH8HgAP+Af4D8B+B8D4PB4PDw8PHjx44cMeD4B/wB/gP4D8D4HweDweDw4eHDhw48MPB8H/AH+A/gPwPwfg8Hg8Hh4cPDhx44ePg//8Af4D+A/AfA+B4PB4PDw8OHjxw4aHwf/gD/gP8B+B+B8HweDweHh4eHDhw4ZD4H8AP8AfwH4D8D4Pg8Hg8Hh4cPHjx45h8BgA/wB/AfwPwPwfB4Ph4PDw8eHDhw5g/AAH/AP8B/AfgfA+DwfDweHh4cPHhw5wfgAf8A/wD8B+B+B8Hg+Hw8Hhw8OHDx44H4D/gD/APwH8D8HwPB8Ph4PDw4eHDhw8D+f+AP8A/gPwPwPg+DwfD4eHh4cOHjx+A//4A/wD+A/AfgfB8Hg+Hw8HDw8eHDgHAH/AD/AP4D+B+B+D4PB8Ph8PDh4cPDAAAA4Af8A/gP4D8D4HweD4fD4eHhw8OGAA4AAB/gD+AfgPwHwPg8Hw+Dw8PDw4eAAH/AAP+AP4B/Afgfg+D4PB8Hg8OHh48AD//8A/4A/gH8B+A+B8HweD4PB4cPBx4A////H/AH+AfwH8D8D4Pg8HweDw8ODhwH/+A//8Af4B/AfwH4HwfD4Pg8Hg4eHjgf+AAA/gB/gH8A/Afgfg8HwfB4Phw8PjA/wAAA8AP+AfwD8B/A+B4Pg8DwfDh4fAD+AAAAgA/4B/AP4D8D8DweD4Pg+Djg+AH4Af//AH/AH8A/gPwH4Hg8HwfB8H/B8AfgH///Af8AfwD+A/gfgfB4Pg+D4P8D4B/Af//gD/gD/AP4B+A/A+DgfB8HwfgHwH8B/wAAf+AP8A/gH4D8B8HB8D4Pg/AfgfwH8AAA/wA/wD+AfwH4H4GD4PgfB+A/A/gPgAAA/AH/AP4B/AfgPwMPgfA+D8D8D+A+AD//wAf8A/gH8B/A/Ac/A+D8HwH4H4B8B///AD/gD+AfwH8B+A/8D4HwPgfgfwH4P///AP+AP4B/APwH8D/wHwPgfA/A/Afw/+AAB/wB/gH8A/gPwH+Afg/B+B8D8B/j/AAAP/AH+AfwD+A/Af4B+B8D8H4H4D+DgAAA/4Af4B/AP4D+A/gH8D4HwPwPgP4AAAH//AD/gH8A/gP4D+AfwPwPgfA/A/gAAP//4AP8AfwD+AfgP4B/AfA/A+B8D+AAP///AB/wB/AP4B/AfwH8B+B8D8D4H4AP///wAH/AP8A/gH8B/Af4H4H4H4PgfgD//4AAA/4A/wD+AfwH8A/gPwPwPgfB+AP/4AAAH/gD/AP4B/APwD+A/A/A/A+D8B/8AAAA/8Af8A/gH8A/gP4D+B+B+B8HwH/AAAf//gB/gD+AfwD+A/gP4H4H4H4fAf4AA///8AP+AP4B/AP4D+AfgPwPwPwcB/gAf///AA/4B/gH8A/gP4B/A/A/AfgAH8AH//8AAH/AH+AfwD+AfwH8B+B+B+AA/wB//wAAA/8Af4B/AP4B/AfwH4H4D8AH+AP/wAAAH/gD/gH8A/gH8B/AfgPwPwD/4A/8AAAA/+AP8AfwD+AfwH8B/A/AfgP/AH/gAA///wA/wD/AP4B/AP4D8B+B+A/4Af8AB///+AH/AP8A/gH8A/gPwH4D8B/gD/gAf///gA/4A/wD+AfwD+A/gfwPwH8AP8AH//4AAD/gD/AP4B/AP4D+A/A/AfwB/wA//gAAAf8Af4A/gH8A/gP4D8B+B/AH+AH/wAAAD/wB/gH+AfwD+AfgP4H4D8A/4A/8AAAA/+AH+Af4B/AP4B/AfgPwP4D/AH/gAB///wA/4B/gH8A/gH8B+A/A/gP8Af8AB///+AD/AH+AfwD+AfwH8D8B+A/wD/gAf///gAf8AfwB/AP4B/AfwH4H4D/AP8AH//gAAD/gD/AP8A/gH8B/AfgPwP4A/wA//AAAAf+AP8A/wD+AfwD8B+A/AfgH+AH/wAAAD/wA/wD/AP4B/APwH8D8B+Af4A/8AAAH/+AH+AP8A/gH8A/gPwH4H8B/gD/gAH///4Af4A/gD+AfwD+A/AfgPwH+Af8AD///+AD/gH+Af4B/AP4D8B+A/AfwB/gAf///AAP8Af4B/gH8A/gP4D4D8B/AH+AH/4AAAB/wB/gH+AfwD+AfgPwHwH8A/wA/+AAA/gA/8AH/gAD///gAAAH///wAA/+AD/wA4AH/gA/8AA///4AAAAAf///AAH/wAf/AAA/8AH/gAf/8AAAAAAAAAP/+AAf+AD/8AH/gA/8AH/+AAAH///gAAAf/4AD/wAf/A/8AH/gA//gAAB/////AAAB//gAf+AD/H/gA/8AH/4AAH///////4AAD/8AD/wAf/+AH/gA/+AAP///AAD///8AAP/wAf+AB/wA/8AH/gAH//+AAAAB///4AA/+AD/wA+AD/gA/8AB//+AAAAAAAf//wAH/wAf+AgAf+AH/gAf/8AAAAAAAAAP//AA/+AD/wAD/wA/8AD/+AAAD///gAAAf/8AH/wA/+Af+AH/gA//gAAP/////4AAA//gA/+AH/D/wAf8AH/4AAf///////+AAD/8AH/gA/f+AD/wA/+AAP///8AP///+AAP/gA/8AH/wAf+AH/wAH//8AAAAAf//8AA/+AH/gA/AD/wA/+AB//8AAAAAAAH//wAH/gA/8A4Af+AD/wAf/8AAAAAAAAAH//AA/8AH/AAD/wAf+AD/+AAAD///wAAAP/8AH/gB/4AP+AD/wAf/gAAf/////+AAAf/gA/8AP/B/4Af+AD/4AAf////////AAB/8AH/gB/P/AD/wAf/AAP///4AH////AAH/gA/4Af/4Af/AD/wAD//8AAAAAH//+AA/8AP/AD/AD/4Af+AA//4AAAAAAAD//4AH/gB/4A8AP/AB/wAP/8AAAAAAAAAD//gA/8AP+AgB/4AP/AB//AAAH///8AAAH/8AH/AB/wAP/AB/4AP/gAAf//////gAAP/gB/4Af8A/4AH/AB/8AAf////////gAA/8AP/AD/H/AB/8AP/AAH///gAAf///gAH/gB/wA/f4AP/gB/4AD//8AAAAAD///AA/4Af+AH/gD/+AH/AA//8AAAAAAAB//8AH/AD/wB8Af/wA/8AH/+AAAAAAAAAB//gB/4Af8AwB/gAD/gA//AAAP////AAAB/8AP+AD/gAP8AAP+AH/wAAf//////gAAH/gD/gAf4A/wAA/wA/+AAP////////gAA/8Af8AH+D+AcD/AH/gAH//+AAAH///wAH/AH/gA/P4B8H8Af8AB//4AAAAAB///gA/wB/+AP/gHwfwD/gAf/8AAAAAAAD//+AP+AP/wD+Afg/AP+AD/+AAAAfwAAAD//wB/gD/8A4B+B8A/wAf/gAAf////gAAAf8Af4AB/AgH4H4D/AD/4AAf//////AAAD/gH+AAP4AfgPgP8Af/AAP///////+AYAf4B/AYD8B/A/AfwD/wAD//8AAAD//gfgH+AfweA/H8D8B/AP+AA//4AAAAAD/4P4A/gH4PgPfwH4H8A/wAP/8AAAAAAAP+D/AP4B8HwH/AfgPwD/AD//AAAP//AAB/A/wD+A+B8B8B+A/AP4Af/wAA/////gAfwH8A/gfg/A4D8D+A/gD/+AAf/////+AH8B/AP4HwPwgPwH4D+Af/AAH///AP//4B/AfwD8D4H4A/AfgP4B/wAA//wAAAB/+AfwH8B/A+B+B+B/A/gH+AAP/4AAAAAD/gH8B/AfgfAfH4D8B+AfwAB/+AAAAAAAf8B/AfwH4PwPfwPwH8B/AHv/wAA///gAD/AfwH4D8D4D/A/gfwH8A//+AA/////gA/gH4B+A+B+A8B+A/AfwD8PwAP/////+AP4B+A/gfgfg4H4D8A/APwfAD//wAB//wD+A/gPwHwPwgPwP4D+A/A8Af/wAAAB/8A/gP4D8D8D8A/A/gP4D8B4B/4AAAAAH/gP4D8B/A+B+B+B+AfgPwHwH/AAAAAAA/4D+A/AfgfgfH4H4B/Afgfgf4AB///4AH+A/AfwH4HwPPwPwH8B+B+B/gA/////gB/gPwH4D8D8DfA/Af4D8D8D+AP/////8AP4H8D+A/B+B+B8B/gPwPwP4B//AAAf/gD8B+A/gfgfA8H4H+AfgfgfgH/wAAAA/8A/AfgP4HwPwwPwfgB+B+B+Af8AAAAAH/AfwPwH8D8D4gfA+AD8D8D4B/gAD/4AA/wH4D8B/A+B8A+D8EH4PwPwH8AD///4AP8B+B+APwfA+D8HwcPgfgfAfwA/////gB/A/A/AD4HwfHwPg4PA+B+B/AH//g//8AfgPgfgB8D4HPgfB4eB8D4D8A//AAAP/gH4H4HxgfB8DfB8Hw8D4PwPwD/wAAAA/4D8D8Dx4Pg+B+D4Ph4PwfgfgP+AAAAAH+A/A+B48HwPg8HweDwfA+B+A/wAP/8AA/gfgfB4fB8Hw4Pg8Hg+B8D8D/AD///4AP4H4Pg8Pg+D4wfB4PB8D4PwH8Af////gD8D8HweDwfB8A+DweD4PwfgfwD/8AP/8A/A+D4PB4Pg+B8Hg8HwfA+B/AP+AAAf/AfgfB8Hg8HwfD4PB4Pg+B8D8A/wAAAD/wHwPg+DweD4PHweDwfB8D4P4D/AAAAAD8D8HwfB4Pg8HPg8Hg+D4PgfgP4AP/4AA/A+D4Pg8HweBfB4PB8HwfA+AfgD///AAPgfA8HweD4PA+DweD4Pg+D8B/AP///wcHwPgeD4PB8Hg8Hg8HgfB8HwD8B/4AP4eB8HwPB8Hg+Dw4PB4PB+B4PgH4H+AAD8Pg+D8Hg+DwfB4weDweD8DwfBnwP4AAA+HwfA+DwfB4Pg8g8Hw8HwHg8HHg/gA/AfB4PgfB4Pg+HweB8Ph4PgPh4OPB+Af/4Hg8HwPh8HwfD4PD4fD4eAPD4eOD4B//8DweD4Hw+D4Ph8HDweHw8IeDw8eHwP/A/B4PB8D4eD8Hw+DHg8Hh4YeHh4cPg/wAPg8Hg/B4PB+D4fDPB4PDw48PDw4PB/AAHweHw/g8Hg/h8PBfDweHhw4ODh4eD4A+B4PDwfweHgzw8HgeHw8Hhx4eHhw8PgAfg8Hh4c4PDwx4eDw8Hh4PDhw8PDx4eACDweHg4McPBw48PB44PB4eHjw8OHh4cOMB4PDw8MOHh4YeHg84eDw8PDh4eHDw4cYA8Hh4cOPDw4cODw+w+Hg8OHhw8PDh44QAODg4eHHhw8ePB4eg8PB4eHDw8OHhw4wAHDw8OHDh4cOHh4Ph4PDw8PDh4eHDhxkQDh4cPHjw4eHDw8HD4eHg8OHhwcPHjhmZjw4eHDhw8OHh4eHDw8Hh4eHDw8OHDjmYx48OHjx4ePDh4PDHh4PB4cPDg4eHHjGY44cPDhw8eHDw8PBHh4eDw8OHh4cPHHGc48eHDx48PHh4eHgPDw8Hw4eHB48OHHGMccOHhw4ePDx4eDweHg8Hh4cPDw8ePHGMcePDhw8eHjw8PB4eHh4Phw8ODw4cOHGOMOHDx4cPHh4cHh48PDwfDw4eDw4cOOGOOPHjw4cPDx4eDw84ODg/Dx4cHx4cOOGOOHDhw8eHjw8PDwe4eHhnDhw8Hx48eOGOOHDh48OHh48PB4ew8PDHHhw4Tx48eOGGHHjx4cPDh4cHg8Pw8OHHHjx4xxw4cOHHHHjw4cPDw4eHwcHh4eOOHDhwxhw4cOHHHDhw4ePBw8OD4eHh4cOOHDhxxhw4cOHHHDhw8eHB4cPD8PDDw8cOPHjxxhw4cOHHHjx48OHg4ePD+HBDw4ceOHDhjhw4cOHHDjx4cOHg8OHDOHhHh48cOHDjjhw4cPHHDjw4cOHAcOHDHDwHhw4ceHDjjhx48PHHDhw4cOHAePHjHjwPDx48ePHjjhx48PHHDhw4cOHGOHDjjh4PDhw4cPHDjhw48PHHDhw4ePHGPHDjjw4OHjx4cOHDjhw4cPHDDhw4ePHHHHjhxw8eHDhw8OHDjhw4cPDjDhw4ePHHHDjxx4ccPDhw8OHDjhw4cPDjDhw4ePHHHDhxw4e8OHjw4eHHjhw4cHDjDhw4ePHDDjxw48e8OHDh4ePHjx48eHjjHhw4ePHDjhx44cO4ePHh4ePHjx48eHhjHjw4ePHjjhw44cP4cOHD4ePHjw4cODhnHDw4cPHjjhw4ceHw8OHD4ePHhw4cPDwmHDx4cPHjjx44cOHw8ePH4ePHhw4eHB42PDh4cPHjhx48ePHw4cOHMePDhw8OHg8UOHh48PHjhw4cOPDh4cOOMePDh48PDweAeHhw8PHjhw4cOHDhw8eOMcPDx4cPB4Pw8PDw4eHjxw8eOHjhw4cOccPDw4eHh8Dh8PDx4eDjxw8ePHhDw4ccccPBw8OHw+AD4eHh4eDjx48OHDhDh48cccOB48PDwfgHweHhw8Djx4cOHDxDhw4cccOB4cHB4P4fg8PDw4Djx4ePHjwHhw4cccOA4eHg8D/+B4PDh5Djx4ePHhwHjx48ccOY8ODw+A/8D4eHhxjjx4eHDhwHDh48ccMYcPDwfAHgHw+HjxjjxwOHDh4PDhw4ccMceHB4PwAAfg8PDjjjhwPHjx4PHhw4ccMceHg8D8AA/B4PHjjjhwHHjx4OHjw4ccMcODw+B/gH8DweHDjjhxHDhw4OHDw4ccMOPDwfA///4Hw8PHDjhxjDhw4ePDw4ccOOHB4PgP//gPg8OHHDhxjjhw4cPHg4ccOOHg8H4B/8A/B4eHHDjhjjx48cOHg4ccOPDw+D8AAAB+DwcPHDjjjhx48cOHA4ceOHDwfB/AAAH4Hg8OHHjjjhw4c8ePA4ceOHB4PgfwAAfwPh4ePHDjjhw4c4cOA4cOOHg8HwP/AD/gfB4cOHDjjxw4c4cOY4cOPDw+D4D///+A+Dw8OHDjjxw4c4ccY8cOHDwfB+Af//4D8Hg8ePHjhx48c48cY8cOHD4Pg/AD/+AH4PB4cPHDhx48ew4cY8ePHB8HwfwAAAAfgfDwcOHDhx48ew4cYcePHh+D4H8AAAB/A+Dw8OHDhw4cOw444cOHDgPB8D/gAAP8B8Hg4ePDhw4cOw444cOHDhHg+A/8AB/4H4PB4cPHhw4cOx444cOHDhDwfAP////gPwfB48OHhw4ePxw44cPHjxh4PwB///8AfA+Dw8OHhw4eHhw44cPDhxx8H8AP//gB+B8Hw4eHBw4eHhx44cHDhxw+B/AAPgAH8DwPh4cPBw4eHhx44cHjxw4fA/wAAAAfwPgPh48PBw4fDjxw4cHhw48PgP+AAAD/AfA/Dw8eBw4fDjxw48Dhw4cHwD/4AA/+A+D/Dw4cBw4fDDhw48Dx48eD8Af////wD8H+Hh4cBw4fhDhw44hw4cPB/AH////AHwPOHh48Rw4ZhDhw44x48eHg/wAf//4AfgeMPDw45w45wDhx44w4cOHwf+AA/8AB/B8cPDw45w45wHjx4444ePDwB/gAAAAP8D4YeHh4xw45wHjx4448OHh4AP8AAAA/wHw4eHhwxw444Hjx44YcPDg8AD/wAAP/AfBw8PBxxw444HDx48ceHDw+GA/////8A+Dx4PDxxw444HDh4ccOHh4fHgH////wD8Hh4eDhxw444HDh4cePDg8PD4Af//8AP4PDw+Hhxx444HDh4cOHDw8Hh+AA//AA/geHh8Hjxx444HDh4cOHh4eDw/gAAAAD+B8PB4HDhxw48HDh4ePDg4PB4P8AAAAf8D4eDwHDjxw48PHh8OHDw8Hg8D/wAAD/wHweHgPDjxw48PHj8OHh4eDweA//8H//Afg8PCPHjhw48PHjuPDh4PD4PgH////4A+B4eGOHDhw4cPHDGHDw8Ph8H4Af///AD8Hw8OOHDhw4cPHDHHDweHw+D+AA//gAPwPh4cOPHhw4cPHDHHh4PDwfA/gAAAAB/gfDwccOHjw4cPHDHDh8PB4PwP8AAAAH+B+Hw4cOHDw4cOHHHDw+Hg8D4D/4AAB/4D4Phw4ePDw4cOHHDjweDwfB+A//4B//gPwfDw4cPHg4cOHHDhwPB4Pg/AH////+Afg+Hhw8OHg8cOHHjh4Hg8HwPwAf///gB+B4PDw8eHA8cOHHjh4Dw+D4H+AA//4AH8HweHh4ePAccOHDjx4B4fB+B/gAAAAAfwPg8HB4cOMccOHDhw5g8PgfAf+AAAAD/AfB4PDw8OMceOHDhw5w+HwPwD/4AAAf8B8DweHw8eMcOOHDh444fD4H8A//8AP/wD4Hg8Pg4cMcOOHDw4YcPg+B/AD/////APwfB4PB4cccOOPDw4ceHwfAfwAP///4A/A+DweBw8cOOOPDw8cPD4PwP+AAP/+AD8D8Hg8Dw4cOPePD4cOHB8H4B/wAAAAAP4HwfB4Dw4cOHcPD4ePHg+B+Af/AAAAA/gfg+DwDh4cOHcOH8OHDwfA/gH/+AAAD+B+B8HgHhwcOHcOHcPHh4PwP4Af//AA/8D8HwfDHDw8OH8eHOHDw8D4D+AB/////wPwPg+HHDg8OH4eHOHhweB8B/wAB////gfA/B8OPHg8PH4eHHDh4Pg/AP+AAAf/8A4B8D4eOHBcPH4cHHjw8HwPwD/4AAH/AAAP4Hg8ePDePDw8HDh4eD4H8A//4AAAAAA/gfB4cOGOPDw8Hjw8PB8B/AD///wAAAP+A+Dw4eOOPDg4Hhw8Hg/A/wAP//gAB//4D8Hh4cOOHDh4Dh4eDwPgP+AAH4AAf//APwPBw8cOHDBwDw8PB4H4D/wAAAAf//wA/g+Dx4ceHDDwB4eHg+D+Af/AAAH//4AD+B8Hhw8eHjDhg4eDwfA/AH//AD//8AAP4D4PDw4cHjHhg8PB4PgPwA/////+AAB/gPweHh48HhPDgeHg8H4H+AB///+AAAf+A/A8PDw8DheHAODweD8B/gAB/8AAAP/4B+D4ODh4DheHEPB8PA/Af8AAAAAAH//AH4HweHhwDw8PGHg+PgPwH/wAAAAH//4AfwPg8PDgDw4eGDwPHwH8B//wAAP//8AD/A/B4eHhBwweHB8Dn8B+AP///////AAP8B8Dw8PDB4g8Hg+AD/AfgA//////AAB/wH4Hh4PDg4B4AAfgA/wH4AA///+AAAf/AfgfhweHw8DwAAP4AP+D+AAAAAAAAH/4B/A/Dg8OwePgAAD/AB/j/4AAAAAAD//gD8D8AD4O4efAAAB/4AP5//4AAAAH//4APwH4AHwc8P8A/+AP/AAAH//+AB///+AA/AfgAfg8cH4H//gD/4AAAf///////AAH+B/AP+B4eDgf//4Af/AAAA//////AAA/4H8A/8BgPBA/wA8AD/+AAAAP//4AAAP/wfgD/gAADAD8AAPgAP//4AAAAAAAAD//A+Af+AGABgPwAAf8AB///4AAAAAAD//4AAB/wA///wfAD///wAD///8AAAAP//+AAAP+AD///48A////+AAA//////////AAAB/4Af///+gH//gf/4AAA////////AAAf//AB/4AB/A/8AAA//gAAAf////+AAAP//4AP/AAAPD+AAAAD//gAAAAHwAAAAH//+AB/4AAABPwAAAAAP//wAAAAAAAAD//+AAf/gD/wAcAA//8AA///4AAAAAAH//+AAD/4AP//AAA////wAB////AAAA////AAAf/AAf//4AP////+AAA//////////AAAH/wAAAAf/D//gAB/wAAAf///////AAAD/+AAeAAA/f/AAAAH/gAAAD////4AAAD//wAP/wAAD/AAAAAD//wAAAAAAAAAAD//8AD///+AAgAAD//v///8AAAAAAAAH///AA/////+AAAf////////+AAAAAAP///gAH/8AP//4Af////4AB/////gA/////AAA/+AAAB//P//+AAAAAAP/////////AAAD/AAAAAB///wAAAAAAAAH//////8AAAB/4AAAAAAA/gAAAAAAAAAAAf///AAAAB//gA///wAAAAAAD////8AAAAAAAAAAH///A/////8AAAD////////AAAAAAAAP///8f//////8AH//////////gAAAAAf///wAP/wAA///H////AAAAP//////////+AAAAAAAAAH///+AAAAAAAB////////8AAAAAAAAAAAA/8AAAAAAAAAB//////8AAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAD////////AAAAAf//////8AAAAAAAAA////////////AAf////////gAAAAAAAf////////////AP/////////+AAAAAAP///////4AA//////AAAAAAAA////////+AAAAAAAAAAAA//wAAAAAAAAf///////wAAAAAAAAAAAA/////////gAAAA///////////wAAAAAA////////8AAAAB///////////8AAAAAAAAAAAAAAAAH///8AAAAAAAAAH///////AAAAAAAAAH////AAAAAAAAAAAP//////AAAAAAAAB////4AAAAAAAAAAAA//////AAAAAA/////wAAAAAAAAAAAAAAAAAAAA/////////8AAAAD/////////8AAAAAAA////////+AAAAD///////////8AAAAAA//////+AAAAAP//////////////4AAAAAAAAAAAAAAH////gAAAAAAAAf///////AAAAAAAAAf///+AAAAAAAAAAAH//////AAAAAAAB////4AAAAAAAAAAAAAAf///////////////AAAAAH//////gAAAAAAAA/////////4AAAAH//////////AAAAAAA////////AAAAAf////////////4AAAAAAD///8AAAAAD//////4AAAD//////4AAAAAAAAAAAAf///+AAAAAAAAAD///////AAAAAAAAD////wAAAAAAAAAAAAf/////AAAAAAA/////AAAAAAAAAAAAAAAAP/////////////4AAAAD////////AAAAAAAA/////////AAAAA///////////4AAAAAA///////4AAAAH//////////////gAAAAAB///AAAAAAf////wAAAAAAB////////AAAAAAAAAD////gAAAAAAAAAAP//////AAAAAAAAP///+AAAAAAAAAAAAAB//////AAAAAH////wAAAAAAAAAf/wAAAAAAAA/wAD//////AAAAA/////////8AAAAAAAAP//////8AAAAP///////B////gAAAAAAf/////AAAAA/////////AAf///+AAAAH///8AAAAAD////wAAAP/gAAH/////////wAAAAAAP///8AAAAAAH+AAAB///////wAAAAAB////gAAAAAAAB/+AAAAf////AAAAAAf///+AAAAAAAAAAP//AAAAAAAAAAAD/////8AAAAP////8AA///gAAAAAAAA//////wAAAB///////wAB///4AAAAA//////+AAAAH/////////AAB////AAf/////gAAAAAf///8AAAAf/8AAA/////////wAAAAAA////AAAAAAAf/4AAAf/////AAAAAAAB///8AAAAAAAAB//4AAAH//gAAAAAAAP///4AAAAD//AAAH//4AAAAAAAAAA//////wAAAD/////4AAP//8AAAAAAAP//////gAAAf///////wAAf//+AAAP/////+P/gAAA//////////gAAP///AAf////wAAAAAB////AAAAA//+AAAH///gD//8AAAAAAD///4AAAAAAA//8AAAH//8AAAAAAB4AB///gAAAAAAAAB//8AAAH//gAAAAD/4A///AAAAA///gAAD///AAAH/8AAAP//gP//AAAAf/////4AAP///gAAP//////4A//gAAD////////wAAP///AAA/////8AD/wAAH/////5////gAAA///AAA///4AAf8AAH///8AAAAA//+AAAA//+AAAAAAAD/gAD///AAAAAAAA//8AAAB//8AAAAAB/8AB//8AAAAAAAAAB//wEAAD//8AAAA//gAf/8AAAAB///AAAH///8AAH///AP//8AD/+AAAA//////wAAf/v/4AAH//////AA//gAA/////////wAB/A//wAAH////AAH/4AA///////////AAPgD//gAAA/+AAB/+AAf///+AAAAB//8AD4AP//AAAAAAAf/gAH/+AAAAAAAAB//wB/AAf//AAAAAP/8AB//gAAAAAAAAAD/8Af4AA////AAP//AAf/wAAAAAf/+AAAP/gH/gAB///////wAD/+AA/wB/////gAA/4A/+AAB/////4AA//gAP/gf//////gAH/AH/4AAAA//8AAP/4AD/8B///////+AB/wA//wAAA/AAAD/+AAf/AH/4AAAD//4AP8AH//wAAAAAA//gAH/4Af8AAAAAD//AD/gAP//+AAAA//wAA/+AB/gAAAAAAH/4Af8AAf///AA//+AAH/wAf8AAAPAAAAf/AH/gAAf//////gAP/+AD/wAH///+AAB/4A/+AAAH////wAD//wAf+AD//////AAP+AH/+AAAA//wAA///AD/wAf//////+AB/wA//+AAAAAAAP/g4Af+AD//gAAf//4AP8AH///AAAAAD/8AAB/wAf/gAAAAP//AD/gAB////AAB//gDAP+AD/4AAAAAAH/4Af4AAB///AD//4AfA/4Af+AAAAAAAAP/AH/AAAD/////+AB+D/AD/wAB///wAAA/4B/wEAAAD///gAP4H8Af+AA/////wAAP+AP8H4AAA//gAB/gfwB/wAf///////gB/gD+D/wAAAAAAf+A/AP+AD//+AP///8AP8A/g//4AAAAD/wD8A/wAf/wAAAD/x/gD/APwD///AAB/+AP4D/AD/4AAAAAPwP8A/wD8AP//AD//wA/gP8Af+AAAAAAD4D/AP8B/AAf////+AD+A/gD/wAAf/4AA+Af4B/AfwAAA///gAf4D+AP+AAf///4APgH+AfwH/AAA//gAD/gP4B/wAP/////gH8A/gH8B/+AAAAAAf+A/gH/AD//////4B/AP4B/AP//AAAAH/wB+Af4Af/4AAA//AfwD+A/wB///AAB/+AH8B/gD/8AAAAB/wH8A/gP8AH//AH//wA/wH8Af/AAAAAAP8B/AP4D/AAD////+AD/AfwB/wAAH+AAD/AfwD+A/4AAA///gAP8B/AP+AAf///gAfwH8A/gH/gAA//AAB/wD8A/4AP////+AH8B/AP4B//AAAAAAf/AP4D/AB//////wB/AfwH+AP///AAAD/4A/gP8Af/8AAD/+AfwH8B/gA///AAB//AD+A/gB/8AAAAH/gH8B/Af4AB//Af//4AP4D+AP/AAAAAA/4B/AfwH/AAA/////AA/gH4A/4AAAAAAH/AfwH4B/8AAA///wAH/AfgH/AAf//+AA/wH8B+Af/wAA/8AAB/8B/Af4AH////8AP8B+A/gD//wAAAAAP/wH8B/gB//////gB/AfgP4AH///AAAB//gPwH+AP/8AAH/8AfwH4D+AAf//AAAP+GA/AfwB/8AAAAP/AH4D+A/gAA//////wMB+A/AH/AAAAAA/4B+A/AfwAAAH////AcH4D+A/4AAAAAAP+A/gPwH8/AAA/+P8B4PwP4D/AAP//8AB/gP4H8D+f8AAAAPgHwfAfgP8AH////4AP4D8B+A+D/4AAAOAPg+B+A/wB//////AD+A/AfgfA///AB8A/B8D8B/AP/8AAP/4A/gPwPwHgH//D/wD8HwPwH8A/+AAAAf/AP4H4D8D4AP///gPwPgfgfwD/gAAAAB/wD8B+B+B+AAA/8A/gfA+A/Af8AAAAAAP8A/A/AfgfwAA8AD+B+D8D8B/gAP//8AD/AfwPwPwH+AAAAP4D4HwPwH+AH////wAfwH4D4D8B/+AAB/gPwfgfgP4A//////AH8B+B+B+Af//A/+A/A/A+A/gH/8AAP/wB/A/AfgfgD////wD+B8D8D+Af+AAAAf+AfgPwPwH4AH//+AP4H4HwH4D/gAAAAD/gH4H4D8D/AAA/gA/gPgfgfgP8AAHwAAf4D+B+B+A/wAAAAD/A/A+A/AfwAf//8AD+A/A/AfgP/AAAAf8B+B8D8B/AH////wA/gPwPwP4B/+AAH/gH4H4H4H8A/////+AP4H4H4D8Af////+AfwPgfgfwD/4AAP/wD+B+B+B/AD////wB/A/A/A/AP+AAAA/8A/A/A/Af4AH//8AH8B8D8D8A/wAAAAD/APwPwPwH+AAAAAAf4H4H4H4D+AAf8AA/wH4H4H4B/wAAAAD/gPwPgfgP4Af//8AH8B+B8D+Af/AAAA/+A/A/A/A/gD////wB/A/A/A/AD/+AA//wD+B8B8B+Af////8AfwPwfgf4Af/////AH4H4H4H4B/wAAP/gH4H4HwH/AD////wAfgPwPgPwP+AAAA/4B+B8D8D/wAH//gAB/A/A/A/AfwAAAAH+A/A/B+A/+AAAAAAP8B+B+B+B/AB/+AA/gPwPgfAA/wAAAAB/wH4D4H4H8A///8AP4H4HwPgAP/AAAA//APwPwPwPwH////gD+B8D4H4MB/+A///8A/AfA/A/Af/gH/8A/A/B+D8PAf/////wD+B+B+B+B/gAAH/APwPgfA+HgD////+AP4D4D4H4H8AAAA/4H4HwPgfD4AH/AAAA/gPwPwPwPwAAAAH8B+D8HwPg/AAAAAAB/AfgfAfAfAH//gB/AfA+D8HwfwAAAAAH8B+B+B+B8B///+AfwPgfA+D4H/AA//AfwH8D8D8D4P////gH8H4PgfB8B/+A/+B/APwPwPwPw/8AA/8B+B8HwPgfAf///wH8A/Afgfgfh+AAAD/AfA+D8HwPwD//AAfwD+B+A+A/DwAAAAfwPwfA+D8H4AP/AB/AP4D8D8D8AAAf4AH8D4PgfA+B/AAAAP8A/gPwHwH4AAf//wB+B8D4PgfAfwAA//wD/AfgfgfgAH///+AfgfB8HwPwP+AA//AP8B+A+A/AH//8f/gH4Pg+D8D4B/8A/wA/wH8D8D8A//wAAP4D8HwfA+B+Af//AAD/APwH4H4D/4AAAB+A+D4PgfA/gD//AAf8A/AfgfgP+AAAAAfgPh8HwPwP4AP/AD/wD+A/A/A/wAD//wP4Hw+D8D4D+AAAB/+AP4D8D8B/AB///+H+B4fA+B+A/wAA//wA/gP4H4H8AP////B/A4PgfA/AP+AA/+AD+AfgfgPwB//AAAAfwMHwPwPwD/8A/AAf4B+A/A/AP/gAAAAH8ED8H4H8A///AAD/gH8D8B+A/4AAAAAA/GA+B8B/AH//AAf+AfwH4H4D/AAD/gcAP/AfA/AfwAP/AH/4B/AfgPgP4AH////gD/wPwPwP8AAA///AH8A/A/A/gB/////8A/4H4H4D/gAA//4Af4D8B8B+AP//5///AH8B8B+Af+AA/+AB/gP4H4H4B/+AAAB/wB/A/A/gH/8A8AAP+A/gPgPwH/AAAAAP8AfgfgP4A///AAB/wB+A/A/Af4AAAAAB/gH4H4D+AH//AAP/AH4D8B+B/AAf//AAf4D8D8B/gAP/AH/8AfwH4H4H8AP///+AH+B+A/Af8AAA///gB/AfgPwPwD/////4B/AfgfwH/gAA//4AP8B/A/A/Af/4AD/+AfwPwH8A/8AA/+AA/wD8B+B8B/4AAAD/gH4D8B+AP/8AAAAH/APwH4H4H+AAAAAf4B+B/A/wB///AAA/8A/gPwPwfwAAAAAD+A/AfgP8AH//AAP/gD+A/AfB+AA///gA/gPwH4D/AAP/AH/+AP4D+B+D4Af///+AP4H8D+A/4AAA///wA/gH4D8HgH/////wD8B+A/AH/AAA//8AD+AfgPwGA//gAB/8A/AfgPwB/+AA/+AAf4B/A/gMH/wAAAD/gfwPwH8AP//AAAAD/gH8B+A8f8AAAAAf4H4D8B/gB///AAAf+AfwH4B//gAA/AAD8D+B/Af4AH//AAH/4B/AfwH/4AD///wA/A/AfwH/AAH/AD//AH+A/Af/AA/////APgPwH8A/4AAA///4Af4D8A/wAP/////4H4H8B+AP/gAA//+AB/gP4D+AB/+AAA/+B8B+A/wB//AA//AAP+A/gP4AP/AAAAB/g/A/gP8AP///4AAB/4B+A/gB/4AAAAAP4fgP4D/AB///AAAP/AH8B+AP/AAf/4AA4P4D+A/4AD//AAD/8AfwH4A/4AP///4AAD8A/gH/AAA/AB//gB/AfwH/AD/////gAB/AP4B/4AAA///8AH8B/Af8Af/4Af/+AAfwH+AP/wAA///gA/wD8B/gB/wAAAP/+AH8B/gB//wA//wAD/APwH+AP+AAAAAf/wB/Af4AP////AAAf8A/gf4A/wAAAAAB/+AfwD/AA///AAAD/wD+A/AH/AD///AAH/gH8A/4AA//AAA/+AP4D8Af8A////+AA/4B/AP/AAAAAA//4A/gPwD/gH/////4AH+A/wB/8AAA////AD/A/AP+AP4AAB//gB/gP8AP/4AA///wAP8B+A/wA8AAAAD/8Af4B/AB///A//4AB/wH4D/AD4AAAAAP/gD+Af4AH////gAAP/APgP4AfwD//wAB/4A/gH/AAP//AAAB/8A/A/gD//////wAP/AP4B/4AAH/AAAf/gB+D8Af///////AB/wD+AP/gAAAAAf/8AH4PwB/8HwAAf/4AP8A/gB/+AAA////gA/weAP/AAAAAAf/AD/AP4AP//AA///4AD/gAB/4AAAAAAB/4AfwD/AB//////8AAf+AAH/AAAA/4AAP/AH8A/4AD////4AAD/wAA/4AD////+AB/4B/AP/AAD//AAAA//AAP/AB//////4AP+AfwB/4AAAAAAAP/4AH/4AP///////AB/wH8Af/gAAAAAP//AA//AD//gAAAB/4AP8B/AD//gAA////4AH/4Af/gAAAAAH/AD/Af4AP//4A///8AA/+AD/4AAAAAAA/4AfwH+AA//////+AAH/wAf+AAB///8AP/AH8B/wAB////4AAA/+AD/wAD/////wD/4A+Af+AAAf/AAAAP/wAP+AB//////8Af/APgD/4AAAAAAAH/+AB/wAf//AAAA+AD/wHwAf/wAAAAAH//wAP+AH/+AAAAAAAAP+D8AD//4AA////8AB/4A//AAAAAAA4AB/z/gAP///////+AAP/AH/wAAB/////wAP//8AAf//////AAB/8Af8AAP///////AAYf/gAAf///4AAAf/gD/gAP////////4AAD/+AAAA/AAAAH/8AP8AH///AAAAB//gAAP/8AAAAAAAD//gA/gB//4AAAAAAD/+AAB//4AAAAAH//4AD+AP/4AAAAAAAAP/+AAH//+AA////+AAf4D/8AAAAP/wAAA//8AAP////////AAD/wf+AAA//////gAD//wAAP//////AAA//B/gAB////////AAH//AAAH///wAAAP/8AwAA/////////8AAP/+AAAAAAAAAD//AAAAf//gAAAAB//wAA//8AAAAAAAD//4AAAP//AAAAAAAB//AAD//+AAAAAH//8AAAP//AAAAAAAAAH/8AAH///wA/////AAB///gAAB////wAAf/4AAP////////AAA///wAAH//////wAD//gAAP//////AAAP//4AAP////////gAP//AAAD///gAAAH//wAAH///AAAAf/8AAf/+AAAAAAAAAD//4AAD//8AAAAAAP/wAB//+AAAAAAAD//8AAB//4AAAAAAAA//AAD///AAAAAP//+AAB//8AAAB//8AAH/8AAH///8A/////AAA//+AAAf/////AA//wAAH////////AAAf//AAA///////8AH//gAAH/////+AAAP//gAA////gAH//gAP//AAAA//8AAAAH//wAAf//wAAAAAf4AA///AAAAAAAAAD//4AAP//gAAAAAAB/AAB///AAAAAAAD//8AAH//gAAAAAAAA/8AAD///gAAAAP//+AAD//wAAB/////g//4AAD///+A/////AAA//4AAD//////////wAAD////////AAAf/8AAH////////A///gAAB/////+AAAP//AAD///AAAAAAAA///gAAAf/8AAAAH//gAB//+AAAAAAAAAA///AAAAAAAAAH//wAA//8AAAAAAAAAAAB///gAAAAAAP//8AAP/8AAAP//////wAAB///4AAAAH//+AAD//AAAP////////wAAD///4A////8AAB//gAAf//////////wAAB///////4AAA//4AA///gAAAAAA///wAAAP////+AAAP/+AAP//4AAAAAAAB///gAAA///8AAAH//gAD//8AAAAAAAAAB///AAAADAAAB///AAD/+AAAf/////8AAAH///gAAAAAf//4AAf/wAAB///////wAAA///8AA";var Fr={value:.45},go={value:0},av=0,os=.62,ov=.36,eu=`vec2 wTurn(float k,vec2 u){float a=fract(sin(k*12.9898)*43758.547)*6.2832,z=.95+.1*fract(sin(k*78.233)*12543.31);return mat2(cos(a),-sin(a),sin(a),cos(a))*u*z+vec2(fract(sin(k*39.425)*7643.27),fract(sin(k*94.673)*9241.83))*5.;}
`,cv=i=>{let t=new C.BufferGeometry;for(let e in i.attributes)t.setAttribute(e,i.attributes[e]);return i.index&&t.setIndex(i.index),t.type=i.type,t.parameters=i.parameters,t.setAttribute("aS",new C.BufferAttribute(new Float32Array(i.attributes.position.count).fill(++av%977),1)),t},mo=63,mt=()=>(mo=mo*16807%2147483647)/2147483647,cs=(i,t,e,n,s,r,a,o)=>{i.save(),i.translate(t,e),i.rotate(r),i.scale(n,s);let c=i.createRadialGradient(0,0,0,0,0,1);c.addColorStop(0,`rgba(${a},${o})`),c.addColorStop(1,`rgba(${a},0)`),i.fillStyle=c,i.fillRect(-1,-1,2,2),i.restore()},lv,hv=()=>lv??=(()=>{let i=atob(Qf),t=192*256;return[0,1,2,3].map(e=>{let n=document.createElement("canvas"),s=n.getContext("2d");n.width=192,n.height=256;let r=s.createImageData(192,256);for(let a=0;a<t;a++){let o=e*t+a;r.data[a*4]=r.data[a*4+1]=r.data[a*4+2]=255,r.data[a*4+3]=i.charCodeAt(o>>3)>>7-(o&7)&1?255:0}return s.putImageData(r,0,0),n})})(),Fn=320,fv=i=>{let t=document.createElement("canvas"),e=t.getContext("2d");t.width=t.height=Fn;let n=document.createElement("canvas"),s=n.getContext("2d");n.width=n.height=Fn,e.globalAlpha=.85;for(let g of[0,.5])e.drawImage(hv()[i],(Fn-192)/2+g,(Fn-256)/2+g);e.globalAlpha=1;let[r,a,o,c,l]=[[160,166,84,112,.1],[166,132,74,74,-.25],[156,160,86,104,.05],[136,170,50,112,.16]][i],h="255,255,255",f=(g,m)=>{let p=Math.cos(m)*o*g,x=Math.sin(m)*c*g;return[r+p*Math.cos(l)-x*Math.sin(l),a+p*Math.sin(l)+x*Math.cos(l)]};cs(s,r,a,o*1.12,c*1.12,l,h,1);for(let g=0;g<26;g++){let[m,p]=f(.35+mt()*.42,mt()*6.3);cs(s,m,p,24+mt()*30,20+mt()*26,mt()*3,h,.35+mt()*.5)}s.globalCompositeOperation="destination-out";for(let g=0;g<15;g++){let[m,p]=f(.25+mt()*.85,mt()*6.3);cs(s,m,p,12+mt()*40,8+mt()*24,mt()*3,h,.4+mt()*.6)}for(let g=0;g<260;g++)s.globalAlpha=.3+mt()*.6,s.beginPath(),s.arc(mt()*Fn,mt()*Fn,.5+mt()*1.1,0,7),s.fill();s.lineCap="round";for(let g=0;g<4;g++){let[m,p]=f(mt()*.7,mt()*6.3),x=mt()*3,_=20+mt()*50;s.globalAlpha=.7,s.lineWidth=1+mt()*1.4,s.beginPath(),s.moveTo(m,p),s.quadraticCurveTo(m+Math.cos(x)*_*.5+6,p+Math.sin(x)*_*.5,m+Math.cos(x)*_,p+Math.sin(x)*_),s.stroke()}e.globalCompositeOperation="destination-in",e.drawImage(n,0,0);let u=document.createElement("canvas"),d=u.getContext("2d");u.width=u.height=Fn;let A=i===1?[1.7,2.6]:i===3?[2.4,-.5]:0;if(A){for(let g=22;g>0;g--)d.globalAlpha=.035*(1-g/24),d.drawImage(t,A[0]*g,A[1]*g);d.globalAlpha=.95}d.drawImage(t,0,0),d.globalAlpha=1,cs(d,r,a,o*1.2,c*1.15,l,h,.13);for(let g=0;g<9;g++){let[m,p]=f(mt()*.7,mt()*6.3);cs(d,m,p,20+mt()*36,16+mt()*30,mt()*3,h,.03+mt()*.1)}return u},uv,tu=()=>uv??=[0,1,2,3].map(fv),Ve=1024,Js=(i,t)=>{let e=mo;for(let n of[-Ve,0,Ve])for(let s of[-Ve,0,Ve])mo=e,i.save(),i.translate(n,s),t(),i.restore()},Nr,dv=()=>nn(Ve,Ve,i=>{i.fillStyle="#000",i.fillRect(0,0,Ve,Ve),i.globalCompositeOperation="lighter",i.lineCap="round";let t=(e,n,s,r,a,o)=>{i.strokeStyle=`rgba(255,0,0,${o})`;let c=7,l=(mt()-.5)*.35,h=e,f=n;for(let u=0;u<c;u++){let d=s+l*u/c,A=h+Math.cos(d)*r/c,g=f+Math.sin(d)*r/c;i.lineWidth=Math.max(.45,a*Math.sin((u+.7)/c*Math.PI)*(.6+mt()*.7)),i.beginPath(),i.moveTo(h,f),i.lineTo(A,g),i.stroke(),h=A,f=g}};Js(i,()=>{for(let e=0;e<44;e++)t(mt()*Ve,mt()*Ve,(mt()-.5)*2.2+(mt()<.3?1.5:0),40+mt()*mt()*300,.9+mt()*mt()*2,.55+mt()*.45);for(let e=0;e<13;e++){let n=mt()*Ve,s=mt()*Ve,r=(mt()-.5)*1.6,a=14+mt()*34,o=16+mt()*30;for(let c=0;c<o;c++)t(n+(mt()-.5)*a*2.4,s+(mt()-.5)*a,r+(mt()-.5)*.22,10+mt()*a*1.3,.6+mt()*.75,.3+mt()*.6)}}),Js(i,()=>{for(let e=0;e<20;e++){let n=mt()*Ve,s=mt()*Ve,r=60+mt()*160;for(let a=0;a<16;a++){let o=mt()*7,c=mt()*r;cs(i,n+Math.cos(o)*c,s+Math.sin(o)*c*.7,12+mt()*r*.5,10+mt()*r*.35,mt()*3,"0,255,0",.05+mt()*.13)}}for(let e=0;e<620;e++){i.fillStyle=`rgba(0,255,0,${.3+mt()*.7})`;let n=.5+mt()*mt()*2.6;i.beginPath(),i.ellipse(mt()*Ve,mt()*Ve,n,n*(.5+mt()*.5),mt()*3,0,7),i.fill()}}),Js(i,()=>{for(let e=0;e<7;e++){let n=mt()*Ve,s=mt()*Ve,r=170+mt()*260,a=mt()*6.3,o=.5+mt()*.6;for(let c=0;c<30;c++)i.strokeStyle=`rgba(0,0,255,${.05+mt()*mt()*.42})`,i.lineWidth=1+mt()*5,i.beginPath(),i.arc(n,s,r+c*3.1,a+mt()*.12,a+o-mt()*.25),i.stroke()}})},0,1),$s,nu,iu=()=>{$s||(Nr=dv(),Nr.wrapS=Nr.wrapT=C.RepeatWrapping,$s=nn(Ve,Ve,i=>{i.fillStyle="#000",i.fillRect(0,0,Ve,Ve),i.globalCompositeOperation="lighter",Js(i,()=>{for(let n=0;n<150;n++)cs(i,mt()*Ve,mt()*Ve,20+mt()*96,20+mt()*96,0,"0,255,0",.18+mt()*.5)}),Js(i,()=>{for(let n=0;n<260;n++){let s=mt()*Ve,r=mt()*Ve,a=(mt()-.5)*1.5+(mt()<.25?1.57:0),o=14+mt()*mt()*mt()*420,c=.14+mt()*mt()*.86;i.strokeStyle=`rgba(255,0,0,${c})`,i.lineWidth=.6+mt()*mt()*.9,i.beginPath(),i.moveTo(s,r),i.quadraticCurveTo(s+Math.cos(a)*o*.5,r+Math.sin(a)*o*.5+(mt()-.5)*22,s+Math.cos(a)*o,r+Math.sin(a)*o),i.stroke()}});let t=tu().map(n=>{let s=document.createElement("canvas"),r=s.getContext("2d");return s.width=s.height=Fn,r.drawImage(n,0,0),r.globalCompositeOperation="source-in",r.fillStyle="#00f",r.fillRect(0,0,Fn,Fn),s}),e=ov*os*Ve;Js(i,()=>{for(let n=0;n<5;n++)i.save(),i.translate(mt()*Ve,mt()*Ve),i.rotate(mt()*1.6-.8),i.drawImage(t[n%4],-e/2,-e/2,e,e),i.restore()})},0,1),$s.wrapS=$s.wrapT=C.RepeatWrapping,nu=nn(640,640,i=>{i.fillStyle="#000",i.fillRect(0,0,640,640),tu().forEach((t,e)=>i.drawImage(t,e%2*Fn,(e>>1)*Fn))},0,1))},pv=i=>i.replace("#include <common>",`#include <common>
attribute float aS;varying vec3 vWp,vWn;varying float vS;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vS=aS;vWp=position;vWn=normal;`),Av=`#include <common>
varying vec3 vWp,vWn;uniform float wear;uniform sampler2D wT,gT;uniform float wSd;varying float vS;
`+eu+`const vec3 TIE=vec3(1.,.97,1.03);vec2 wUv(){vec3 a=abs(normalize(vWn))*TIE;return a.z>=a.x&&a.z>=a.y?vWp.xy:a.x>=a.y?vWp.zy:vWp.xz;}
`,mv=`vec2 wu=wTurn(floor(vS+.5)*.731+wSd,wUv());vec3 w1=texture2D(wT,wu*SC).rgb,w2=texture2D(wT,wu.yx*SC+.37).rgb;float wc=length(fwidth(normalize(vWn)))/max(length(fwidth(vWp)),1e-5);float wp=w1.g*.6+w2.g*.55,we=smoothstep(16.,44.,wc)*smoothstep(.62-wear*.42,.82-wear*.3,wp+.12)*min(1.,wear*1.7);float wk=wear*(.5+1.1*wear),ws=(w1.r*.8+w2.r*.45)*wk,wf=w1.b*wk;vec3 gr=texture2D(gT,wu*SC+.13).rgb;float gg=gr.r*min(1.,wear*1.9),gd=gr.g*min(1.,wear*1.7),gs=gr.b*min(1.,wear*1.7);
`,gv={coat:"we*=mix(.24,1.,smoothstep(60.,100.,wc));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.56,.57),max(we,gg*.4));metalnessFactor=mix(metalnessFactor,.9,max(we,gg*.35));roughnessFactor=mix(roughnessFactor,.34,max(we,gg*.5));diffuseColor.rgb+=ws*.08+wf*.02+vec3(.04,.037,.032)*gd+gs*.018;roughnessFactor=clamp(roughnessFactor+ws*.2-wf*.2+(w2.g-.4)*.16*wear,.08,1.);",metal:"diffuseColor.rgb*=1.-(.02*w1.g*wear+.09*wf);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.74,min(1.,ws*.4));diffuseColor.rgb*=1.-.28*gg;diffuseColor.rgb*=mix(vec3(1.),vec3(.42,.37,.3),min(1.,gd*.4));diffuseColor.rgb*=1.-.12*gs;roughnessFactor=clamp(mix(roughnessFactor+(w2.g-.4)*.1*wear+ws*.25+wf*.22,.14,we*.7),.08,1.);",dark:"diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.11,.112,.118),we*.8);diffuseColor.rgb+=ws*.1+wf*.02+gg*.17+vec3(.075,.069,.06)*gd+gs*.04;roughnessFactor=clamp(mix(roughnessFactor,.2,we)-w2.g*.18*wear-wf*.14,.1,1.);",rubber:"diffuseColor.rgb+=vec3(.05,.048,.045)*(w1.g*.5+we)*wear+vec3(.09,.085,.075)*gd+gg*.1;",plastic:"diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.93,.91,.88),.62),we*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9),min(.42,ws*.36));diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.9,.87,.82),.75),gg*.8);diffuseColor.rgb*=mix(vec3(1.),vec3(.56,.5,.43),gd*.8)*(1.-.13*gs);diffuseColor.rgb*=1.-.07*w1.g*wear;roughnessFactor=clamp(roughnessFactor+ws*.2+(w2.g-.4)*.28*wear-wf*.2,.1,1.);"},vv=i=>{let t=i.color,e=t.r*.3+t.g*.6+t.b*.1,n=Math.max(t.r,t.g,t.b)-Math.min(t.r,t.g,t.b)<.03;return i.map?"plastic":i.metalness>.5?e<.06?"coat":"metal":n&&e<.06?i.roughness>.8?"rubber":"dark":"plastic"},uo=new Map,_v=i=>{if(uo.has(i))return uo.get(i);iu();let t=vv(i),e=gv[t],n=i.clone();if(n.onBeforeCompile=s=>{s.uniforms.wear=Fr,s.uniforms.wT={value:$s},s.uniforms.gT={value:Nr},s.uniforms.wSd=go,s.vertexShader=pv(s.vertexShader),s.fragmentShader=s.fragmentShader.replace("#include <common>",Av).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
{`+mv.replaceAll("SC",os)+e+"}")},i.hook){let s=n.onBeforeCompile;n.onBeforeCompile=r=>{s(r),i.hook(r)}}return n.customProgramCacheKey=()=>"wear-"+t+(i.hookKey||""),uo.set(i,n),uo.set(n,n),n},ql=i=>i.traverse(t=>{let e=t.material;!t.isMesh||!e?.isMeshStandardMaterial||e.transparent||e.transmission>0||e.emissive.r+e.emissive.g+e.emissive.b>0||(t.material=_v(e),t.geometry=cv(t.geometry))}),su=(i,t=[],e=0)=>{iu(),i.uniforms.wSd=go,i.uniforms.wK={value:e*3.17+1.3};let n=[...t];for(;n.length<4;)n.push([0,0,0,0]);i.uniforms.wear=Fr,i.uniforms.wT={value:$s},i.uniforms.gT={value:Nr},i.uniforms.wP={value:nu},i.uniforms.wS={value:n.map(s=>new C.Vector4(...s))}},vo={head:eu+`uniform float wear,wK,wSd;uniform sampler2D wT,wP,gT;uniform vec4 wS[4];vec3 wG=vec3(0.);float wPr=0.,wSc=0.,wEd=0.,wCv=0.;
`,rough:`{vec3 a=abs(normalize(vLn))*vec3(1.,.97,1.03);vec2 u=a.z>=a.x&&a.z>=a.y?vLp.xy:a.x>=a.y?vLp.zy:vLp.xz;float wk=wK+wSd;vec2 ua=wTurn(wk+dot(step(.6,a),vec3(3.,7.,0.)),u),ub=wTurn(wk+21.7,u);float mm=smoothstep(.4,.6,vn(u*1.1+wk));vec3 t=mix(texture2D(wT,ua*${os}).rgb,texture2D(wT,ub*${os}).rgb,mm),t2=texture2D(wT,ub.yx*${os}+.37).rgb;wG=mix(texture2D(gT,ua*${os}).rgb,texture2D(gT,ub*${os}).rgb,mm)*min(1.,wear*1.8);float ft=.45+.55*smoothstep(.3,.62,vn(u*3.7+wk));t.r*=ft;wG.r*=ft;if(vLn.z>.6)for(int i=0;i<4;i++){vec4 p=wS[i];if(p.z>0.){float fi=float(i),h=wSd*.37+fi*2.1+wK;vec2 q=vLp.xy-p.xy-step(.001,wSd)*vec2(sin(h*3.1),cos(h*4.7))*.1;float w1=p.w+step(.001,wSd)*sin(h*5.3)*.8,c=cos(w1),n=sin(w1);p.z*=.96+.08*fract(sin(h*17.)*91.7);vec2 id=vec2(mod(fi+floor(wK+wSd),2.),mod(floor((fi+floor(wK+wSd))*.5),2.));q=vec2(c*q.x+n*q.y,c*q.y-n*q.x)/p.z+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.)wPr=max(wPr,textureGrad(wP,(q+id)*.5,dFdx(vLp.xy)/p.z*.5,dFdy(vLp.xy)/p.z*.5).r);}}
 float cv=length(fwidth(normalize(vLn)))/max(length(fwidth(vLp)),1e-5);wCv=smoothstep(4.,15.,cv);wPr*=min(1.,wear*1.5);wSc=(t.r*.75+t2.r*.25)*wear*(.5+1.1*wear);wEd=smoothstep(5.,14.,cv)*smoothstep(.45-wear*.2,.8,t.g*.6+t2.g*.6)*wear;roughnessFactor=clamp(roughnessFactor-wPr*.26+wSc*.18+wEd*.25+wG.r*.3+wG.g*.25,.05,1.);}`,out:`float wc2=min(.6,wSc*.62+wEd*.4);outgoingLight=mix(outgoingLight,mix(vec3(.42)*up,tint*up,clamp(rim,0.,1.)),min(.85,wc2+wG.r*.8));outgoingLight=mix(outgoingLight,vec3(.5,.505,.51)*up,min(.62,wPr*1.05+wG.b*.3));outgoingLight=mix(outgoingLight,vec3(.3,.28,.25)*up,wG.g*.42);
`},ru=(i,t,e,n,s,r)=>{let a=i.image,o=a.width/Br,c=a.height/Br;return nn(o,c,l=>{l.drawImage(a,0,0,o,c),l.scale(s,s),l.translate(n+t/2,n+e/2),l.beginPath(),r(l),l.clip(),l.strokeStyle="#efece4",l.lineJoin="round";for(let[h,f,u]of[[.009,.09,.09],[.024,.03,.2],[.055,.012,.42]])l.setLineDash([...Array(48)].map((d,A)=>(A%2?u:f)*(.12+mt()*mt()*mt()*7))),l.lineDashOffset=mt(),l.lineWidth=h,l.beginPath(),r(l),l.stroke();l.setLineDash([]);for(let h=0;h<20;h++){let f=(mt()-.5)*t,u=(mt()-.5)*e,d=mt()*1.2-.6,A=.03+mt()*mt()*.3;l.strokeStyle=`rgba(239,236,228,${.35+mt()*.5})`,l.lineWidth=.0015+mt()*mt()*.004,l.beginPath(),l.moveTo(f,u),l.lineTo(f+Math.cos(d)*A,u+Math.sin(d)*A),l.stroke()}for(let h=0;h<70;h++)l.fillStyle=`rgba(40,32,24,${mt()*.4})`,l.beginPath(),l.arc((mt()-.5)*t,(mt()-.5)*e,.002+mt()*.005,0,7),l.fill()})},au=(i,t)=>(i.onBeforeCompile=e=>{e.uniforms.wear=Fr,e.uniforms.map2={value:t},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float wear;uniform sampler2D map2;`).replace("#include <map_fragment>","diffuseColor*=mix(texture2D(map,vMapUv),texture2D(map2,vMapUv),min(1.,wear*2.3));")},i);var zn=Uint8Array,Ks=Uint16Array,wv=Int32Array,ou=new zn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),cu=new zn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),xv=new zn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),lu=function(i,t){for(var e=new Ks(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new wv(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},hu=lu(ou,2),fu=hu.b,yv=hu.r;fu[28]=258,yv[258]=28;var uu=lu(cu,0),Mv=uu.b,a_=uu.r,Zl=new Ks(32768);for(Fe=0;Fe<32768;++Fe)xi=(Fe&43690)>>1|(Fe&21845)<<1,xi=(xi&52428)>>2|(xi&13107)<<2,xi=(xi&61680)>>4|(xi&3855)<<4,Zl[Fe]=((xi&65280)>>8|(xi&255)<<8)>>1;var xi,Fe,zr=function(i,t,e){for(var n=i.length,s=0,r=new Ks(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new Ks(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new Ks(1<<t);var c=15-t;for(s=0;s<n;++s)if(i[s])for(var l=s<<4|i[s],h=t-i[s],f=a[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)o[Zl[f]>>c]=l}else for(o=new Ks(n),s=0;s<n;++s)i[s]&&(o[s]=Zl[a[i[s]-1]++]>>15-i[s]);return o},kr=new zn(288);for(Fe=0;Fe<144;++Fe)kr[Fe]=8;var Fe;for(Fe=144;Fe<256;++Fe)kr[Fe]=9;var Fe;for(Fe=256;Fe<280;++Fe)kr[Fe]=7;var Fe;for(Fe=280;Fe<288;++Fe)kr[Fe]=8;var Fe,du=new zn(32);for(Fe=0;Fe<32;++Fe)du[Fe]=5;var Fe;var Sv=zr(kr,9,1);var bv=zr(du,5,1),Yl=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Jn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},jl=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Pv=function(i){return(i+7)/8|0},Dv=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new zn(i.subarray(t,e))};var Tv=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],yi=function(i,t,e){var n=new Error(t||Tv[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,yi),!e)throw n;return n},Ev=function(i,t,e,n){var s=i.length,r=n?n.length:0;if(!s||t.f&&!t.l)return e||new zn(0);var a=!e,o=a||t.i!=2,c=t.i;a&&(e=new zn(s*3));var l=function(Me){var at=e.length;if(Me>at){var yt=new zn(Math.max(at*2,Me));yt.set(e),e=yt}},h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,A=t.d,g=t.m,m=t.n,p=s*8;do{if(!d){h=Jn(i,f,1);var x=Jn(i,f+1,3);if(f+=3,x)if(x==1)d=Sv,A=bv,g=9,m=5;else if(x==2){var D=Jn(i,f,31)+257,B=Jn(i,f+10,15)+4,F=D+Jn(i,f+5,31)+1;f+=14;for(var S=new zn(F),y=new zn(19),T=0;T<B;++T)y[xv[T]]=Jn(i,f+T*3,7);f+=B*3;for(var J=Yl(y),V=(1<<J)-1,$=zr(y,J,1),T=0;T<F;){var it=$[Jn(i,f,V)];f+=it&15;var _=it>>4;if(_<16)S[T++]=_;else{var G=0,st=0;for(_==16?(st=3+Jn(i,f,3),f+=2,G=S[T-1]):_==17?(st=3+Jn(i,f,7),f+=3):_==18&&(st=11+Jn(i,f,127),f+=7);st--;)S[T++]=G}}var O=S.subarray(0,D),Q=S.subarray(D);g=Yl(O),m=Yl(Q),d=zr(O,g,1),A=zr(Q,m,1)}else yi(1);else{var _=Pv(f)+4,v=i[_-4]|i[_-3]<<8,N=_+v;if(N>s){c&&yi(0);break}o&&l(u+v),e.set(i.subarray(_,N),u),t.b=u+=v,t.p=f=N*8,t.f=h;continue}if(f>p){c&&yi(0);break}}o&&l(u+131072);for(var _t=(1<<g)-1,Pt=(1<<m)-1,Kt=f;;Kt=f){var G=d[jl(i,f)&_t],Jt=G>>4;if(f+=G&15,f>p){c&&yi(0);break}if(G||yi(2),Jt<256)e[u++]=Jt;else if(Jt==256){Kt=f,d=null;break}else{var K=Jt-254;if(Jt>264){var T=Jt-257,ut=ou[T];K=Jn(i,f,(1<<ut)-1)+fu[T],f+=ut}var jt=A[jl(i,f)&Pt],bt=jt>>4;jt||yi(3),f+=jt&15;var Q=Mv[bt];if(bt>3){var ut=cu[bt];Q+=jl(i,f)&(1<<ut)-1,f+=ut}if(f>p){c&&yi(0);break}o&&l(u+131072);var Ft=u+K;if(u<Q){var ce=r-Q,re=Math.min(Q,Ft);for(ce+u<0&&yi(3);u<re;++u)e[u]=n[ce+u]}for(;u<Ft;++u)e[u]=e[u-Q]}}t.l=d,t.p=Kt,t.b=u,t.f=h,d&&(h=1,t.m=g,t.d=A,t.n=m)}while(!h);return u!=e.length&&a?Dv(e,0,u):e.subarray(0,u)};var Hv=new zn(0);function pu(i,t){return Ev(i,{i:2},t&&t.out,t&&t.dictionary)}var Cv=typeof TextDecoder<"u"&&new TextDecoder,Bv=0;try{Cv.decode(Hv,{stream:!0}),Bv=1}catch{}var tr=pu(Uint8Array.from(atob(window.SHELLS),i=>i.charCodeAt(0))),$l=new DataView(tr.buffer,tr.byteOffset),Rv=250,ri=0,Qs=i=>{let t=new Int16Array(i),e=0;for(let n=0;n<i;n++)t[n]=e+=tr[ri+n]|tr[ri+i+n]<<8;return ri+=2*i,t},Jl=null,ls=()=>{let i=$l.getUint32(ri,!0),t=$l.getUint32(ri+4,!0),e=$l.getFloat32(ri+8,!0);ri+=12;let n=[Qs(i),Qs(i),Qs(i),Qs(i),Qs(i),Qs(i)],s=new Float32Array(t*3),r=new Float32Array(t*3),a=0;for(let c=0;c<t;c++){let l=tr[ri+c]|tr[ri+t+c]<<8,h=a-l;l||a++;for(let f=0;f<3;f++)s[c*3+f]=n[f][h]*e,r[c*3+f]=n[f+3][h]/Rv}ri+=2*t;let o=new C.BufferGeometry;return o.setAttribute("position",new C.BufferAttribute(s,3)),o.setAttribute("normal",new C.BufferAttribute(r,3)),o};var Iv={light:["#77797d",[["#fffaf4",9,13,8,-3,13,5],["#ffffff",6,1.5,14,-13,4,-2],["#f3f6ff",8,1.3,14,13,4,-4],["#ffffff",1.55,11,13,-9,0,15],["#ffffff",2.4,2,12,9,2,14],["#d6d5d2",1,30,30,0,-9,0]]],dark:["#08090b",[["#fff6ea",7,12,4.5,-2,13,1],["#fff1e2",15,1.1,15,-13,4,-5],["#dfe9ff",20,1.2,15,13,4,-6],["#f4f6fa",.85,10,12,-9,1,15],["#ffffff",1.5,.8,13,10,3,12],["#2a2c30",1,30,30,0,-9,0]]]},Lv=(i,[t,e])=>{let n=new C.Scene;n.add(new C.Mesh(new C.SphereGeometry(30,32,16),new C.MeshBasicMaterial({color:t,side:1})));for(let[s,r,a,o,c,l,h]of e){let f=new C.Mesh(new C.PlaneGeometry(a,o),new C.MeshBasicMaterial({color:new C.Color(s).multiplyScalar(r),side:2}));f.position.set(c,l,h),f.lookAt(0,0,0),n.add(f)}return i.fromScene(n,.008).texture},Mn="#ff4d12",er=(i,t={})=>we(i,{roughness:.55,bumpMap:Fi,bumpScale:.16,...t}),hs=(i="#cfd0cf",t={})=>we(i,{metalness:.55,roughness:.46,bumpMap:Fi,bumpScale:.3,...t}),Kl=(i,t=1)=>new C.MeshBasicMaterial({color:new C.Color(i).multiplyScalar(t),toneMapped:!1}),wo=(i,t,e,n=256)=>new C.Mesh(new C.PlaneGeometry(i,t),new C.MeshBasicMaterial({transparent:!0,depthWrite:!1,toneMapped:!1,map:nn(Math.round(i*n),Math.round(t*n),r=>{r.scale(n/100,n/100),e(r,i*100,t*100)})})),kn=(i,t=11,e=fn,n="left",s=1.6)=>wo(s,.2,(r,a)=>_n(r,i,n==="left"?1:n==="right"?a-1:a/2,14,`500 ${t}px ${pn}`,e,n),320),nr=(i,t,e,n=.012)=>{let s=new C.Shape;s.absarc(0,0,i,0,Mt*2),n=Math.min(n,t*.45);let r=new C.ExtrudeGeometry(s,{depth:t-2*n,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelOffset:-n,bevelSegments:ke(5),curveSegments:ke(40)});return r.translate(0,0,n),Pe(wi(r),e)},ir=(i,t,e,n,s)=>{let r=Math.min(i,t,e),a=n.color;if(s??=a&&a.r+a.g+a.b<.08?Math.min(.02,r*.28):Math.min(.012,r*.22),r<(en?.035:.0155))return Pe(new C.BoxGeometry(i,t,e),n);let o=[],c=[],l=[i/2,t/2,e/2],h=(A,g)=>{let m=[0,1,2].map(x=>A[x]*(x===g?l[x]:l[x]-s)),p=[0,0,0];return p[g]=A[g],[m,p]},f=(A,g,m)=>{let p=De(...g[0]).sub(De(...A[0])).cross(De(...m[0]).sub(De(...A[0]))),x=p.dot(De(...A[0]).add(De(...g[0])).add(De(...m[0])))>0;for(let _ of x?[A,g,m]:[A,m,g])o.push(..._[0]),c.push(..._[1])},u=(A,g,m,p)=>{f(A,g,m),f(A,m,p)};for(let A=0;A<3;A++){let g=(A+1)%3,m=(A+2)%3,p=(x,_,v)=>{let N=[];return N[A]=x,N[g]=_,N[m]=v,N};for(let x of[-1,1]){u(...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([_,v])=>h(p(x,_,v),A)));for(let _ of[-1,1])u(h(p(x,_,-1),A),h(p(x,_,1),A),h(p(x,_,1),g),h(p(x,_,-1),g))}}for(let A of[-1,1])for(let g of[-1,1])for(let m of[-1,1])f(h([A,g,m],0),h([A,g,m],1),h([A,g,m],2));let d=new C.BufferGeometry;return d.setAttribute("position",new C.Float32BufferAttribute(o,3)),d.setAttribute("normal",new C.Float32BufferAttribute(c,3)),Pe(d,n)},_o=(i,t,e)=>{let n=[],s=[],r=([o,c,l,h],f)=>{let u=typeof o=="function"?o(f):o,d=Math.cos(f),A=Math.sin(f);return[[d*u,A*u,c],[d*l,A*l,h]]};for(let[o,c]of i)for(let l=0;l<e;l++){let h=l/e*Mt*2,f=(l+1)/e*Mt*2,u=r(o,h),d=r(o,f),A=r(c,f),g=r(c,h),m=!o[0]||!c[0],p=De(...A[0]).sub(De(...u[0])).cross(De(...g[0]).sub(De(...d[0]))),x=[u,d,A,g].reduce((_,v)=>_+p.dot(De(...v[1])),0);for(let _ of m?o[0]?x>0?[u,d,A]:[u,A,d]:x>0?[u,A,g]:[u,g,A]:x>0?[u,d,A,u,A,g]:[u,A,d,u,g,A])n.push(..._[0]),s.push(..._[1])}let a=new C.BufferGeometry;return a.setAttribute("position",new C.Float32BufferAttribute(n,3)),a.setAttribute("normal",new C.Float32BufferAttribute(s,3)),Pe(a,t)},Ov=i=>ke(i<.035?16:i<.07?28:i<.12?40:56),Vn=(i,t,e,n="x")=>{let s=Math.min(.012,i*.24,t*.24),r=t/2,a=_o([[[0,-r,0,-1],[i-s,-r,0,-1]],[[i-s,-r,0,-1],[i,s-r,1,0]],[[i,s-r,1,0],[i,r-s,1,0]],[[i,r-s,1,0],[i-s,r,0,1]],[[i-s,r,0,1],[0,r,0,1]]],e,Ov(i)).geometry;return n==="x"?a.rotateY(Mt/2):n==="y"&&a.rotateX(-Mt/2),Pe(a,e)},fs=(i,t,e,n,s,r=.012)=>{let a=new C.ExtrudeGeometry(Qe(i,t,n),{depth:e-2*r,bevelEnabled:!0,bevelSize:r,bevelThickness:r,bevelOffset:-r,bevelSegments:ke(5),curveSegments:ke(24)});return a.translate(0,0,r),Pe(wi(a),s)},Uv=(i,t,e,n={})=>{let s={},r=l=>s[l]??=(()=>{let h=nn(256,Math.round(256*t/i),(f,u,d)=>{f.fillStyle="#000",f.fillRect(0,0,u,d);let A=l.split(`
`),g=Math.max(...A.map(p=>p.length)),m=A[1]?g>2?.3:.385:n.f||.6;A.forEach((p,x)=>_n(f,p,u/2-u*.01,d/2+u*(m*.36+(A[1]?(x-.5)*m*1.02:0)),`600 ${u*m}px ${pn}`,"#fff","center",-u*.03))},0);return h.minFilter=C.LinearFilter,h})(),a={A:{value:r("07")},B:{value:r("07")},k:{value:1},l:{value:0},t:{value:0},C:{value:null},q:{value:-1},m:{value:0},span:{value:1}};a.C.value=a.A.value;let o=new C.Mesh(new C.PlaneGeometry(i,t),new C.ShaderMaterial({transparent:!0,toneMapped:!1,uniforms:{...a,q0:a.q,n:{value:new C.Vector2(e,Math.round(e*t/i))},R:{value:new C.Vector4(n.r0??.17,n.r1??.42,n.round?1:0,n.light?1:0)}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D A,B,C;uniform float k,l,t,q0,m,span;uniform vec2 n;uniform vec4 R;void main(){vec2 c=(floor(v*n)+.5)/n,q=fract(v*n)-.5;if(R.z>.5&&length(c-.5)*2.>.975)discard;float d0=length(c-.5)*2.,s0=smoothstep(d0*.7,d0*.7+.3,k),g=mix(smoothstep(.25,.75,texture2D(A,c).r),smoothstep(.25,.75,texture2D(B,c).r),s0),sx=c.x+q0;g=mix(g,sx>0.&&sx<span?smoothstep(.25,.75,texture2D(C,vec2(sx/span,(c.y-.5)*2.+.5)).r)*step(abs(c.y-.5),.25)*step(d0,.8):0.,m);float r=mix(R.x,R.y,g)*(1.+.3*sin(s0*3.1416))+l*(.05*g+.1*(1.-g)*(.5+.5*sin(d0*13.-t*9.))),e=length(q),w=fwidth(q.x)+fwidth(q.y);w=length(vec2(dFdx(q.x),dFdy(q.y)));w=min(w,.3);float a=1.-smoothstep(r-w,r+w*.4,e);
  if(R.w>.5){float z=e/max(r,.01),sp=1.-smoothstep(.0,.55,length(q/max(r,.01)-vec2(-.3,.36)));vec3 on=mix(vec3(1.),vec3(.80,.84,.90),smoothstep(.35,1.,z)),off=mix(vec3(.15,.155,.16),vec3(.46,.47,.48),sp);float halo=g*.42*(1.-smoothstep(r,.62,e));gl_FragColor=vec4(mix(mix(off,on,g),vec3(.62,.70,.82),1.-a),max(a*mix(.92,1.,g),halo));if(gl_FragColor.a<.01)discard;
#include <colorspace_fragment>
return;}
  float side=dot(q/max(e,.001),normalize(vec2(.55,-.83)));float wall=smoothstep(r*.62,r*.98,e)*smoothstep(.05,.9,side);vec3 col=mix(vec3(.007),vec3(.26,.26,.255),wall*.85);float lip=(1.-smoothstep(r+w*.6,r+.055+w,e))*(1.-a);float al=max(a,lip*(side>0.?.5*side:-.24*side));col=mix(side>0.?vec3(1.):vec3(.1),col,a/max(al,.001));if(al<.01)discard;gl_FragColor=vec4(col,al);
#include <colorspace_fragment>
}`}));o.uni=a,o.set=l=>{let h=r(l);if(a.B.value!==h&&(a.A.value=a.B.value,a.B.value=h,a.k.value=0,/^\d+\n/.test(l)&&(c.push(l),c.length>3))){let f=c.shift();!c.includes(f)&&s[f]!==a.A.value&&s[f]!==h&&(s[f].dispose(),delete s[f])}};let c=[];return o.strip=l=>{let h=`600 104px ${pn}`,f=document.createElement("canvas").getContext("2d");f.font=h;let u=Math.min(3800,Math.ceil(f.measureText(l).width)+16),d=nn(u,128,(A,g,m)=>{A.fillStyle="#000",A.fillRect(0,0,g,m),_n(A,l,8,m/2+37,h,"#fff","left",-1)},0);d.minFilter=C.LinearFilter,d.generateMipmaps=!1,a.C.value!==a.A.value&&a.C.value.userData.strip&&a.C.value.dispose(),d.userData.strip=1,a.C.value=d,a.span.value=u/256},o},Nv={play:i=>{i.moveTo(40,30),i.lineTo(74,50),i.lineTo(40,70)},prev:i=>{i.moveTo(66,30),i.lineTo(34,50),i.lineTo(66,70)},next:i=>{i.moveTo(34,30),i.lineTo(66,50),i.lineTo(34,70)},eject:i=>{i.moveTo(50,30),i.lineTo(72,56),i.lineTo(28,56),i.rect(28,64,44,6)}},Au=(i,t,e=.3)=>wo(e,e,(n,s)=>{n.scale(s/100,s/100),n.fillStyle=t,n.beginPath(),Nv[i](n),n.fill()},700),Fv={light:{env:.92,key:2.1,fill:.35,back:.6,shade:.17,pool:0,rim:.1},dark:{env:.95,key:1.15,fill:.1,back:1.5,shade:.6,pool:.11,rim:.9}},gu={value:0},vu=(i,t,e,n="light")=>{let s=new C.PMREMGenerator(i),r={},a=x=>r[x]??=Lv(s,Iv[x]),o=new C.DirectionalLight("#fffaf3",1);o.position.set(-5,12.5,9),o.target.position.set(0,1.6,0),o.castShadow=!0,o.shadow.mapSize.setScalar(en?1536:e?2048:4096),Object.assign(o.shadow.camera,{left:-6.5,right:6.5,top:5.6,bottom:-5.6,near:4,far:28}),o.shadow.normalBias=.014,o.shadow.bias=-4e-4,o.shadow.radius=3;let c=new C.DirectionalLight("#eaf0ff",1),l=new C.DirectionalLight("#dbe6ff",1);c.position.set(6,3,7),l.position.set(8,6,-8),t.add(o,o.target,c,l);let h=new C.Group,f=(x,_,v,N,D)=>{let B=new C.Mesh(new C.PlaneGeometry(x,_),v);return B.rotation.x=-Mt/2,B.position.z=N,B.renderOrder=D,h.add(B),B};t.add(h);let u=f(17,11,new C.MeshBasicMaterial({transparent:!0,depthWrite:!1,toneMapped:!1,map:nn(256,256,x=>{let _=x.createRadialGradient(128,128,0,128,128,128);for(let v=0;v<=8;v++){let N=v/8;_.addColorStop(N,`rgba(255,250,244,${(1-N*N)**2})`)}x.fillStyle=_,x.fillRect(0,0,256,256)})}),.6,-3);u.position.y=-.002;let d=f(60,40,new C.ShadowMaterial({opacity:.15}),-3,-2);d.receiveShadow=!0;let A=n,g=n,m=1,p=()=>{let x=Fv[g],_=m*m*(3-2*m);t.environment=a(g),t.environmentIntensity=x.env*_,o.intensity=x.key*_,c.intensity=x.fill*_,l.intensity=x.back*_,d.material.opacity=x.shade*(g==="dark"?_:1),u.material.opacity=x.pool*_,u.visible=x.pool>0&&!e,gu.value=x.rim*_};return p(),{reset(){s=new C.PMREMGenerator(i),r={},p()},get mood(){return A},set(x,_){A=x,_&&(g=x,m=1,p())},step(x){return g!==A?(m=Math.max(.12,m-x/.16),m<=.12&&(g=A),p(),1):m<1?(m=Math.min(1,m+x/.7),p(),1):0}}},mu={g:new C.PlaneGeometry(.62,.5),m:new C.MeshBasicMaterial({transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.42,map:nn(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);for(let e=0;e<=6;e++){let n=e/6;t.addColorStop(n,`rgba(10,11,14,${(1-n*n)**2})`)}i.fillStyle=t,i.fillRect(0,0,64,64)})})},zv=new C.MeshBasicMaterial({colorWrite:!1,transparent:!0});function*_u(){let i={value:.55},t={value:new C.Color("#eef2f4")},e=[],n=(P={},H,I=0)=>{let q=e.length,U=we("#ffffff",{transmission:1,roughness:.12,thickness:.4,ior:1.46,attenuationColor:new C.Color("#8f9aa1"),attenuationDistance:.8,specularIntensity:1,side:C.FrontSide,...en?{transparent:!0,blending:C.CustomBlending,blendSrc:C.OneFactor,blendDst:C.OneMinusSrcAlphaFactor}:{},...P});return U.onBeforeCompile=k=>{Object.assign(k.uniforms,{milk:i,tint:t,rim:gu,thin:{value:I}}),su(k,H,q),k.vertexShader=`varying vec3 vLp,vLn;
`+k.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vLp=position;vLn=normal;`),k.fragmentShader=(vo.head+`uniform float milk,rim,thin;uniform vec3 tint;varying vec3 vLp,vLn;float hz=0.;float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
`+k.fragmentShader).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float face=smoothstep(.8,.97,abs(normalize(vLn).z));hz=smoothstep(.42,.78,vn(vLp.xy*1.7+3.)*.65+vn(vLp.xy*5.3)*.35);roughnessFactor=mix(min(.05,roughness),roughness*mix(.45,2.1,hz),face);`+vo.rough).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec2 q=vLp.xy*62.;float px=length(fwidth(q));vec2 e=vec2(.35,0.);float c0=vn(q);vec2 gd=vec2(vn(q+e.xy)-c0,vn(q+e.yx)-c0);normal=normalize(normal+(vec3(gd,0.)*min(.34,roughness*.55)*(.25+hz)*face*(1.-smoothstep(.5,1.6,px))));}`).replace("#include <transmission_fragment>",C.ShaderChunk.transmission_fragment.replace("material.thickness = thickness;","material.thickness = thickness*(1.+5.*pow(1.-abs(dot(normalize(vNormal),normalize(vViewPosition))),2.)+2.5*wCv);")).replace("#include <opaque_fragment>",`float nv=max(0.,dot(normalize(vNormal),normalize(vViewPosition))*(gl_FrontFacing?1.:-1.));float nw=max(0.,nv-thin*min(.6,fwidth(nv)));float fz=pow(1.-nv,2.2);float up=.55+.45*clamp(dot(normalize(vNormal),normalize(vec3(-.3,.8,.5))),0.,1.);float band=1.-.5*smoothstep(.93,.6,nv)*smoothstep(.12,.42,nv),cov=milk*(.1+.3*hz)*face*(1.-.6*rim)+.8*smoothstep(.36,.1,nw)*(1.-.35*rim);${en?"outgoingLight=reflectedLight.directSpecular+reflectedLight.indirectSpecular;":"outgoingLight*=band;"}outgoingLight=mix(outgoingLight,tint*up,cov);outgoingLight+=vec3(.86,.93,1.)*rim*smoothstep(.34,.06,nv)*(.35+.65*smoothstep(-.2,.7,normalize(vNormal).x))*.8+vec3(.95,.97,1.)*rim*wCv*(.12+.88*smoothstep(.15,.8,abs(dot(normalize(vNormal),normalize(vec3(.75,.65,.1))))))*(.75+.25*hz)*.8;
${vo.out}${en?"diffuseColor.a=1.-.86*band*(1.-cov)*(1.-wc2)*(1.-wPr*.34);":""}
#include <opaque_fragment>`)},e.push(U),U},s=.68,r=.05,a=.2,o=.05,c=er("#f1f1ef",{roughness:.45}),l=er(Mn,{roughness:.42}),h=we("#e6e8ea",{metalness:1,roughness:.16}),f=we("#d9a441",{metalness:1,roughness:.25}),u=new C.Group,d={},A=.085,g=.02,m=.055,p=(P,H,I,q,U,k=[0,0,0,0])=>{let L=[],nt=[];for(let rt=0;rt<4;rt++){let z=rt*Mt/2,Y=rt%2?H/2:P/2;if(L.push({a:z,h:Y,k:I,n:12}),k[rt]){let Dt=rt===0||rt===3?1:-1,lt=rt<2?1:-1;L.push({a:z+Mt/4,h:(P/2+H/2-k[rt])/Math.SQRT2,cut:1})}}return L.forEach((rt,z)=>{let Y=L[(z+1)%L.length],Dt=Math.max((rt.cut||Y.cut?.12:I)-q,.02),lt=rt.h-q-Dt,St=Y.h-q-Dt,Bt=rt.a,Xt=Y.a+(z===L.length-1?Mt*2:0),Yt=Math.sin(Xt-Bt),Ut=(lt*Math.sin(Xt)-St*Math.sin(Bt))/Yt,me=(St*Math.cos(Bt)-lt*Math.cos(Xt))/Yt,ae=rt.cut||Y.cut?6:12;for(let xt=0;xt<=ae;xt++){let It=Bt+(Xt-Bt)*xt/ae;nt.push([Ut+Math.cos(It)*Dt,me+Math.sin(It)*Dt,U])}}),nt},x=(P,H,I,q,U)=>{let k=[],L=q.map(([Dt,lt])=>p(P,H,I,Dt,lt,U)),nt=L[0].length,rt=(...Dt)=>Dt.forEach(lt=>k.push(...lt)),z=(Dt,lt,St)=>{for(let Bt=0;Bt<nt;Bt++){let Xt=Dt[Bt],Yt=Dt[(Bt+1)%nt];St?rt([0,0,lt],Xt,Yt):rt([0,0,lt],Yt,Xt)}};z(L[0],q[0][1],!0);for(let Dt=0;Dt<L.length-1;Dt++)for(let lt=0;lt<nt;lt++){let St=L[Dt],Bt=L[Dt+1],Xt=(lt+1)%nt;rt(St[lt],Bt[lt],Bt[Xt]),rt(St[lt],Bt[Xt],St[Xt])}z(L.at(-1),q.at(-1)[1],!1);let Y=new C.BufferGeometry;return Y.setAttribute("position",new C.Float32BufferAttribute(k,3)),Y},_=P=>{let H=new C.BufferGeometry,I=P.index?P.toNonIndexed():P;return H.setAttribute("position",I.attributes.position),H.setAttribute("normal",I.attributes.normal),H},v=(P,H,I,q,U,k,L,nt)=>{let rt=Math.hypot(H[0].x-P[0].x,H[0].y-P[0].y),z=.001,Y=[],Dt=[],lt=P.length,St=P.map((ae,xt)=>{let It=Math.hypot(H[xt].x-ae.x,H[xt].y-ae.y)||1;return[(H[xt].x-ae.x)/It,(H[xt].y-ae.y)/It]}),Bt=[];Bt.push(...L===void 0?[[P,U,0]]:[[H,U,0],[H,L-z,0,1],[P,L+rt,0]],...nt===void 0?[[P,k,0]]:[[P,nt-rt,0],[H,nt+z,0,-1],[H,k,0]]);let Xt=(ae,xt,It)=>{Y.push(ae.x+I,ae.y+q,xt),Dt.push(...It)},Yt=(...ae)=>{let[xt,It,de]=ae.map(ue=>De(ue[0].x,ue[0].y,ue[1]));if(It.sub(xt).cross(de.sub(xt)).length()>1e-10)for(let ue of ae)Xt(...ue)},Ut={x:0,y:0};for(let ae=0;ae<lt;ae++){let xt=(ae+1)%lt,It=de=>[...St[de],0];Yt([Ut,U,[0,0,-1]],[Bt[0][0][xt],U,[0,0,-1]],[Bt[0][0][ae],U,[0,0,-1]]),Yt([Ut,k,[0,0,1]],[Bt.at(-1)[0][ae],k,[0,0,1]],[Bt.at(-1)[0][xt],k,[0,0,1]]);for(let de=0;de<Bt.length-1;de++){let[ue,dt,,ht]=Bt[de],[vt,Et,,ie]=Bt[de+1],se=ue!==vt,pe=Xe=>se&&ht?[0,0,ht]:It(Xe),Ze=Xe=>se&&ie?[0,0,ie]:It(Xe);Yt([ue[ae],dt,pe(ae)],[ue[xt],dt,pe(xt)],[vt[xt],Et,Ze(xt)]),Yt([ue[ae],dt,pe(ae)],[vt[xt],Et,Ze(xt)],[vt[ae],Et,Ze(ae)])}}let me=new C.BufferGeometry;return me.setAttribute("position",new C.Float32BufferAttribute(Y,3)),me.setAttribute("normal",new C.Float32BufferAttribute(Dt,3)),me},N=(P,H)=>[...Array(H)].map((I,q)=>({x:Math.cos(q/H*Mt*2)*P,y:Math.sin(q/H*Mt*2)*P})),D=(P,H,I,q,U,k,L)=>v(N(I,ke(28)),N(I+Math.min(.014,I*.3),ke(28)),P,H,q,U,k,L),B=(P,H,I,q,U,k,L,nt)=>{let z=St=>Qe(P+St*2,H+St*2,I+St).getPoints(ke(10)),Y=z(0),Dt=z(.014),lt=Y.map((St,Bt)=>Bt).filter(St=>St===0||Y[St].distanceTo(Y[St-1])>1e-5&&Y[St].distanceTo(Y[0])>1e-5);return v(lt.map(St=>Y[St]),lt.map(St=>Dt[St]),0,q,U,k,L,nt)},F=(P,H,I,q,U,k,L)=>_(D(-q,I,U,P,H,k,L).rotateY(Mt/2)),S=(P,H,I,q,U,k)=>{let L=Y=>Qe(H-P+Y*2,q-I+Y*2,.012+Y).getPoints(3),nt=L(0),rt=L(.008),z=nt.map((Y,Dt)=>Dt).filter(Y=>Y===0||nt[Y].distanceTo(nt[Y-1])>1e-5&&nt[Y].distanceTo(nt[0])>1e-5);return v(z.map(Y=>nt[Y]),z.map(Y=>rt[Y]),(P+H)/2,(I+q)/2,U,k+.1,void 0,k)},y=(P,H,I)=>{let q=P.attributes.position.array,U=P.attributes.normal.array;for(let k=0;k<q.length;k+=9){let L=[q[k+2],q[k+5],q[k+8]],nt=Math.min(...L),rt=Math.max(...L),z=Math.abs(U[k+2]);if(!(rt-nt<1e-5||z<.3||z>.95))for(let Y=k;Y<k+9;Y+=3){let Dt=q[Y+2],lt=Dt<H+1e-5?-1:Dt>I-1e-5?1:0,St=lt?0:1/(Math.hypot(U[Y],U[Y+1])||1);U[Y]*=St,U[Y+1]*=St,U[Y+2]=lt}}return P},T=(P,H,I,q,U=.006,k=ke(22))=>{U=Math.min(U,(I-H)*.4);let L=new C.ExtrudeGeometry(P,{depth:I-H-2*U,bevelEnabled:U>0,bevelSize:U,bevelThickness:U,bevelOffset:-U,bevelSegments:1,curveSegments:k});return L.translate(0,0,H+U),Pe(y(wi(L),H,I),q)},J=(P,H,I=new C.Shape)=>(P.forEach((q,U)=>{let k=P[(U+P.length-1)%P.length],L=P[(U+1)%P.length],nt=(Y,Dt)=>{let lt=Math.hypot(Dt[0]-Y[0],Dt[1]-Y[1]),St=Math.min(q[2]??H,lt*.45);return[Y[0]+(Dt[0]-Y[0])/lt*St,Y[1]+(Dt[1]-Y[1])/lt*St]},rt=nt(q,k),z=nt(q,L);U?I.lineTo(...rt):I.moveTo(...rt),I.quadraticCurveTo(q[0],q[1],...z)}),I.closePath(),I),V=(P,H=0,I=0,q=C.Path)=>{let U=new q;return U.absarc(H,I,P,0,Mt*2),U},$=(P,H,I,q,U,k,L=[],nt)=>{let rt=Qe(P,H,I);return rt.holes.push(...L),T(rt,q,U,k,nt)},it=(P,H,I,q,U,k=0,L=0,nt)=>{let rt=V(P,0,0,C.Shape);rt.holes.push(V(H));let z=T(rt,I,q,U,Math.max(nt??.004,Math.min(.01,(P-H)*.3,(q-I)*.3)));return z.position.set(k,L,0),z},G=(P,H,I,q,U=0,k=0)=>te(Vn(P,I-H,q,"z"),U,k,(H+I)/2),st=(P,H,I,q,U,k,L)=>te(ir(H-P,q-I,k-U,L),(P+H)/2,(I+q)/2,(U+k)/2),O=(P,H,I,q,U=.045,k=.024,L=Jt)=>{let nt=new C.Group,rt=U*.62,z=U*.2,Y=lt=>St=>lt*Math.cos(Mt/6)/Math.cos((St+Mt/6)%(Mt/3)-Mt/6);nt.add(_o([[[U,0,1,0],[U,rt-z,1,0]],[[U,rt-z,1,0],[U-z,rt,0,1]],[[U-z,rt,0,1],[Y(U*.62),rt,0,1]],[[Y(U*.62),rt,0,1],[Y(U*.5),rt-U*.13,-1,0]],[[Y(U*.5),rt-U*.13,-1,0],[Y(U*.5),U*.2,-1,0]]],L,U>.035?24:12),G(k,-q,0,L));let Dt=new C.Mesh(new C.CircleGeometry(U*.5,6),new C.MeshBasicMaterial({color:"#1b1c1e"}));return Dt.position.z=U*.2,nt.add(Dt),te(nt,P,H,I)},Q=.06,_t=(P,H,I,q)=>te(_o([[[.0675,3e-4,0,1],[.052,-.0125,-1,0]],[[.052,-.0125,-1,0],[.052,-.027,-1,0]],[[.052,-.027,0,1],[.02,-.027,0,1]]],q,32),P,H,I),Pt=(P,H,I,q,U)=>_o([[[H,0,1,0],[H-.004,-.006,.5,-.87]],[[H-.004,-.006,.5,-.87],[(H+P)/2,-.0095,0,-1]],[[(H+P)/2,-.0095,0,-1],[P+.004,-.005,-.6,-.8]],[[P+.004,-.005,-.6,-.8],[P,.006,-1,0]],[[P,.006,-1,0],[P,I,-1,0]]],q,U),Kt=we("#d4d6d9",{metalness:.9,roughness:.32}),Jt=we("#c9ccd0",{metalness:1,roughness:.3}),K=we("#b9bdc2",{metalness:1,roughness:.42,bumpMap:Fi,bumpScale:.2}),ut=we("#b9c0c4",{roughness:.22}),jt=new C.MeshBasicMaterial({color:"#7f8a91"}),bt=we("#2b2e32",{roughness:.45}),Ft=er("#17181b",{roughness:.42}),ce=we("#b86b35",{metalness:.9,roughness:.35}),re=er("#15171a",{roughness:.42}),Me=we("#26282c",{roughness:.35}),at=we("#1a1b1d",{roughness:.85}),yt=we("#2a2b2e",{roughness:.38}),E=we("#26272a",{roughness:.9}),ee=we("#3a3b3f",{roughness:.62}),gt=P=>{let H=new Map;for(let I of P){I.updateMatrix();let q=_(I.geometry).applyMatrix4(I.matrix);H.has(I.material)?H.get(I.material).push(q):H.set(I.material,[q])}return[...H].map(([I,q])=>{let U=q.reduce((z,Y)=>z+Y.attributes.position.count,0),k=new Float32Array(U*3),L=new Float32Array(U*3),nt=0;for(let z of q)k.set(z.attributes.position.array,nt),L.set(z.attributes.normal.array,nt),nt+=z.attributes.position.array.length;let rt=new C.BufferGeometry;return rt.setAttribute("position",new C.BufferAttribute(k,3)),rt.setAttribute("normal",new C.BufferAttribute(L,3)),Pe(rt,I)})},Nt=(...P)=>{let H=new C.BufferGeometry;for(let I of["position","normal"]){let q=P.map(L=>L.attributes[I].array),U=new Float32Array(q.reduce((L,nt)=>L+nt.length,0)),k=0;for(let L of q)U.set(L,k),k+=L.length;H.setAttribute(I,new C.BufferAttribute(U,3))}return H},Ht=(P,H,I)=>{let q=new C.Shape;return q.moveTo(-H/2,0),q.lineTo(H/2,0),q.lineTo(I/2,P),q.lineTo(-I/2,P),q.closePath(),q},oe=(P,H,I)=>{let U=(()=>{let rt=.067+P/2,z=.093+P/2,Y=lt=>z+(rt-z)*(lt+.1)/.12,Dt=new C.Shape;return[[[-z,-.1],[z,-.1],[Y(-.008),-.008],[Y(-.008)+.008,.001],[Y(-.008)+.008,.02],[-Y(-.008)-.008,.02],[-Y(-.008)-.008,.001],[-Y(-.008),-.008]].forEach(([lt,St],Bt)=>Bt?Dt.lineTo(lt,St):Dt.moveTo(lt,St)),Dt][1]})();U.closePath();let k=_(new C.ExtrudeGeometry(U,{depth:I-H,bevelEnabled:!1}).translate(0,0,H)),L=k.attributes.position.array,nt=k.attributes.normal.array;for(let rt=0;rt<L.length;rt+=9){let z=[L[rt+1],L[rt+4],L[rt+7]];if(!(Math.abs(nt[rt+2])>.5||Math.min(...z)<-.008-1e-5||Math.max(...z)>.0011))for(let Y=rt;Y<rt+9;Y+=3){let Dt=L[Y+1]>-.004;nt[Y]=Dt?0:Math.sign(L[Y]),nt[Y+1]=Dt?-1:0}}return k},Lt=(P,H,I,q,U)=>(P.rotateZ(H==="l"?Mt/2:H==="r"?-Mt/2:H==="b"?Mt:0),P.translate(H==="l"?-I/2:H==="r"?I/2:U,H==="t"?q/2:H==="b"?-q/2:U,0),P),b={speaker:[[-1.28,.95,.36,.35],[-1.05,1.2,.36,.55],[-1.3,.42,.36,.2],[.62,1.36,.36,.9]],deck:[[-.3,.71,.36,-.12],[.66,.7,.36,.5],[-.06,.75,.36,.05],[-.93,-.45,.36,.2]],dial:[[.24,.17,.36,.4]],keys:[[.2,.24,.36,-.3]],timeline:[[.16,-.5,.36,.3]]},w=(P,H)=>(I,q,...U)=>{let k=new C.Group;return U.flat(4).forEach(L=>k.add(L)),k.userData={key:I,old:q},P.add(k),H.push(k),k},Z=[],ct=(P,H,I,q,U,k,L={})=>{let nt=new C.Group,rt=q*s-r,z=U*s-r,Y=2.89-(H+q/2)*s,Dt=a+(I+U/2)*s,lt=L.R||.14,St=.075,Bt=o-k,Xt=Bt+.28,Yt=.165,Ut=n({},b[P]),me=L.ch||[0,0,0,0],ae=L.dz||0,xt=(kt,$t)=>me[kt>0?$t>0?0:3:$t>0?1:2],It=(kt,$t,he,ye)=>{let Ee=ye;return Ee?Math.min(he-A,rt/2+z/2-Ee-Math.abs(kt)-A*1.42):he-A},de=(kt,$t)=>[...Array(9)].map((he,ye)=>{let Ee=ye/8*Mt/2;return[St-St*Math.sin(Ee),kt-$t*(St-St*Math.cos(Ee))]}),ue=.03,dt=(kt,$t)=>[...Array(5)].map((he,ye)=>{let Ee=ye/4*Mt/2;return[A+ue-ue*Math.cos(Ee),kt-$t*(ue-ue*Math.sin(Ee))]}),ht=L.cor||[[-1,-1],[1,-1],[1,1],[-1,1]].map(([kt,$t])=>{let he=xt(kt,$t);return[kt*(rt/2-Yt-he),$t*(z/2-Yt-0)]}),vt=[...de(o,1),[0,Xt],[A*.5,Xt],[A*.5,Xt-.05],[A,Xt-.05],...dt(o-A,1)],Et=[...de(Bt,-1),[0,Xt-.012],[A*.45,Xt-.012],[A*.45,Xt-.062],[A,Xt-.062],...dt(Bt+A,-1)],ie=(kt,$t=-.2)=>(L.slots||[]).map(([he,ye])=>Lt(oe(kt,Bt-.2,$t),he,rt,z,ye)),se=ls(()=>Jl(x(rt,z,lt,vt,me)),()=>[...L.front||[],...L.sides||[],...ie(0),...ie(.05,Xt+.001)]),pe=ls(()=>Jl(x(rt,z,lt,Et,me)),()=>[...ht.map(([kt,$t])=>D(kt,$t,.08,Bt-.1,Bt+.1,Bt)),...L.back||[],...ie(.013)]),Ze=[],Xe=w(nt,Ze),xe=(kt,...$t)=>Ze.find(he=>he.userData.key===kt).add(...$t.flat(4)),Ue=o-A+.002,ze=(kt,$t,he=()=>0)=>{let ye=[],Ee=L.gy!==void 0?s/4:s/2,Ne=.028;he=(He=>(an,on)=>He(an,on)||L.gy!==void 0&&(an==="t"||an!=="b"&&on>L.gy))(he);for(let He=Ee/2;He<z/2-.2;He+=Ee)for(let an of[-He,He])for(let on of[-1,1])Math.abs(an)<z/2-xt(on,an)-.08&&!he(on<0?"l":"r",an)&&ye.push(st(on<0?-rt/2+A-.004:rt/2-A-Ne,on<0?-rt/2+A+Ne:rt/2-A+.004,an-g/2,an+g/2,kt,$t,ut));for(let He=Ee/2;He<rt/2-.2;He+=Ee)for(let an of[-He,He])for(let on of[-1,1])Math.abs(an)<rt/2-xt(an,on)-.08&&!he(on<0?"b":"t",an)&&ye.push(st(an-g/2,an+g/2,on<0?-z/2+A-.004:z/2-A-Ne,on<0?-z/2+A+Ne:z/2-A+.004,kt,$t,ut));return ye.length?gt(ye):[]},mn=kt=>($t,he)=>(L.slots||[]).some(([ye,Ee])=>ye===$t&&Math.abs(Ee-he)<.18)||kt&&kt($t,he),Ae=Pe(L.rim?Nt(se,L.rim):se,Ut),Be=Pe(pe,n()),tn=(kt,$t,he=.007)=>{let ye=p(rt,z,lt,kt,$t,me).map(He=>De(...He)),Ee=new C.CurvePath;ye.forEach((He,an)=>{let on=ye[(an+1)%ye.length];He.distanceTo(on)>1e-4&&Ee.add(new C.LineCurve3(He,on))});let Ne=Pe(new C.TubeGeometry(Ee,220,he,6,!0),jt);return Ne.castShadow=!1,Ne};Xe("screws",0,ht.map(([kt,$t])=>{let he=O(kt,$t,0,Xt+.32-Bt-.1,.066,.03);return he.rotation.x=Mt,he.position.z=Bt+.098,he})),Xe("back",0,Be,tn(A+.012,Bt+A+.012,.01),ht.map(([kt,$t])=>[te(Pt(.0785,.098,.16,Kt,ke(48)),kt,$t,Bt-5e-4),it(.1,.08,Bt+A-.002,Bt+.1,ut,kt,$t,.001),it(.1,.036,Bt+.1,Xt-.056,ut,kt,$t,.002)]),Ke());function Ke(){let kt=[],$t=L.gy!==void 0?s/4:s/2,he=.03,ye=[...ht.map(([Ne,He])=>[Ne,He,.09]),...L.keep||[]];if(L.flat)return kt;let Ee=(Ne,He,an,on)=>{let xo=[[He,an]];for(let[ar,or,wu]of ye){let yo=(on?ar:or)-Ne,Wr=on?or:ar,Mo=wu+g/2;if(Math.abs(yo)>=Mo)continue;let Xr=Math.sqrt(Mo*Mo-yo*yo);xo=xo.flatMap(([So,bo])=>bo<=Wr-Xr||So>=Wr+Xr?[[So,bo]]:[[So,Wr-Xr],[Wr+Xr,bo]].filter(([xu,yu])=>yu-xu>.02))}for(let[ar,or]of xo)kt.push(on?st(Ne-g/2,Ne+g/2,ar,or,Bt+A-.002,Bt+A+he,ut):st(ar,or,Ne-g/2,Ne+g/2,Bt+A-.002,Bt+A+he-.001,ut))};for(let Ne=$t/2;Ne<rt/2-A-.03;Ne+=$t)for(let He of[-Ne,Ne])Ee(He,.005-It(He,0,z/2,xt(He,-1)),L.gy??It(He,0,z/2,xt(He,1))-.005,1);for(let Ne=$t/2;Ne<z/2-A-.03;Ne+=$t)for(let He of[-Ne,Ne])He<(L.gy??9)&&Ee(He,.005-It(He,0,rt/2,xt(-1,He)),It(He,0,rt/2,xt(1,He))-.005,0);return gt(kt)}Xe("front",1,Ae,L.nt?[]:tn(A+.012,o-A-.012,.01),tn(A+.004,Xt+.012,.006),ht.map(([kt,$t])=>{let he=L.bo||m,ye=Math.sign(kt),Ee=Math.sign($t);return[it(he,.034,Xt+.004,Ue,ut,kt,$t,.002),st(Math.min(kt+ye*he*.9,ye*It($t,0,rt/2,xt(ye,Ee))),Math.max(kt+ye*he*.9,ye*It($t,0,rt/2,xt(ye,Ee))),$t-g/2,$t+g/2,Xt+.06,Ue,ut),st(kt-g/2,kt+g/2,Math.min($t+Ee*he*.9,Ee*It(kt,0,z/2,xt(ye,Ee))),Math.max($t+Ee*he*.9,Ee*It(kt,0,z/2,xt(ye,Ee))),Xt+.06,Ue,ut)]}),ze(Xt+.08,Ue,mn(L.skip)));for(let[kt,$t]of L.slots||[]){let he=-.2-Xt-.012,ye=J([[-.13,0],[.13,0],[.13,.045],[-.13,.045]],.01),Ee=(Ne,He)=>Pe(Lt(T(ye,Ne,He,at,.008,3).geometry.translate(0,-A-.0455,0),kt,rt,z,$t),at);xe("front",Ee(Xt+.006,-.17)),xe("back",Ee(Bt+A+.04,Xt-.07))}for(let[kt,$t]of L.rails||[]){let he=Math.max(Xt+.03,-.75),ye=Pe(Lt(T(J([[-.05,0,.001],[.05,0,.001],[.073,.098],[-.073,.098]],.013),he,L.rz??-.225,K,.009,3).geometry.translate(0,.001,0),kt,rt,z,$t),K);xe("front",ye)}for(let[kt,$t]of L.pins||[])for(let he=-1;he<=1;he++){let ye=Vn(.022,.04,f,"y").geometry.translate(0,.021,0);ye.translate(he*(L.ps||.09),0,(L.pz??-.36)-ae),xe("front",Pe(Lt(ye,kt,rt,z,$t),f))}for(let[kt,$t]of L.pads||[]){let he=T(Qe(L.pl||.3,.09,.014),0,.0055,f,.0018,4).geometry.rotateX(-Mt/2).translate(0,0,(L.pz??-.36)-ae);xe("front",Pe(Lt(he,kt,rt,z,$t),f))}if(L.feet)for(let kt of L.feet)for(let $t of[-.14,Xt+.12]){xe("front",te(Vn(.09,.2,er("#6f7277"),"y"),kt,-z/2-.104,$t));let he=new C.Mesh(mu.g,mu.m);he.rotation.x=-Mt/2,he.position.set(kt+.03,-z/2-.2035,$t),he.renderOrder=-1,he.userData.solo=1,xe("front",he)}return nt.position.set(Y,Dt,ae),nt.userData={id:P,x:Y,y:Dt,z:ae,W:rt,H:z,d:k,parts:Ze},u.add(nt),Z.push(nt),{g:nt,W:rt,H:z,x:Y,y:Dt,zb:Bt,zp:Xt,zf:Ue,part:Xe,put:(kt,...$t)=>typeof kt=="string"?xe(kt,...$t):xe("front",kt,...$t)}},pt=(P,H,I=1)=>H.map(([q,U,k,L,nt=.03,rt=Me])=>st(q-k/2,q+k/2,U-L/2,U+L/2,I>0?P+.001:P-nt-.001,I>0?P+nt:P-.001,rt)),ft=(P,H,I,q="#f1f2f2")=>te(kn(P,7.5,q,"left",.3),H+.15,I,o+.003),ne={},Ot=(P,H,I,q,U,k,L,nt={})=>{let Y=nn(Math.round((P+.08)*900),Math.round((H+.08)*900),Yt=>{Yt.scale(900,900),Yt.translate(.04+P/2,.04+H/2);let Ut=nt.path||(me=>me.roundRect(-P/2,-H/2,P,H,nt.k??.02));Yt.save(),Yt.shadowColor="rgba(20,22,26,.38)",Yt.shadowBlur=18,Yt.shadowOffsetX=3.6,Yt.shadowOffsetY=7.2,Yt.fillStyle=nt.bg||"#fff",Yt.beginPath(),Ut(Yt),Yt.fill(),Yt.restore(),Yt.save(),Yt.beginPath(),Ut(Yt),Yt.clip(),L(Yt,P,H),Yt.restore()}),Dt=new C.PlaneGeometry(P+.04*2,H+.04*2,20,20),lt=Dt.attributes.position,[St,Bt]=nt.lift||[1,1];for(let Yt=0;Yt<lt.count;Yt++){let Ut=Math.max(0,lt.getX(Yt)/P*St+lt.getY(Yt)/H*Bt-(nt.from??.62));lt.setZ(Yt,Ut*Ut*(nt.up??.9)*Math.min(P,H))}Dt.computeVertexNormals();let Xt=new C.Mesh(Dt,au(ii({map:Y,transparent:!0,depthWrite:!1,roughness:.42,clearcoat:.35,clearcoatRoughness:.3,...nt.holo?{metalness:.12,roughness:.2,clearcoat:1,iridescence:1,iridescenceIOR:1.7,iridescenceThicknessRange:[380,380]}:{}}),ru(Y,P,H,.04,900,nt.path||(Yt=>Yt.roundRect(-P/2,-H/2,P,H,nt.k??.02)))));return Xt.position.set(I,q,U),Xt.rotation.z=k,Xt.renderOrder=2,nt.id&&(Xt.userData.box=[P,H],ne[nt.id]=Xt),Xt},Wt=(P,H,I,q,U,k,L="center",nt=600)=>{P.save(),P.scale(.01,.01),_n(P,H,I*100,q*100,`${nt} ${U*100}px ${pn}`,k,L,-U*2),P.restore()},Se=(P,H,I,q,U=fn,k=.9)=>te(kn(P,3.6,U,"left",k),H+k/2,I,q),wt=.6*s,Zt=4.8,le=(P,H)=>a+(P+H/2)*wt,fe=[-.35,.35],Qt=-1.04,Ce=a+1.3*s;yield;{let Xt=function(dt,ht,vt,Et){return T(V(dt,0,0,C.Shape),ht,vt,Et,.012)},P=4.4*s-r,H=()=>fe.map(dt=>F(-P/2-.2,-P/2+.3,Ce+dt-a-Zt/2*s,Qt-.14,.07,-P/2,-P/2+A)),I=ct("speaker",0,0,4.4,Zt,1.6,{ch:[.86,0,0,0],dz:.14,gy:-.55,rz:-.5,sides:H(),front:[[-1.3,-1.43],[-1.3,-.8],[.06,-1.41],[1.3,-1.43],[1.3,-.72],[1.3,.6],[.53,1.4]].map(([dt,ht])=>D(dt,ht,.026,o-A-.1,o+.1,o-A,o)),back:[D(.8,.5,.17,-1.8,-1.2,o-1.6,o-1.6+A)],rails:[...[...Array(8)].map((dt,ht)=>["l",le(ht,1)-a-Zt/2*s]),["t",-.954],["t",-.114]],pins:[...Array(8)].map((dt,ht)=>["l",le(ht,1)-a-Zt/2*s]),pz:-.17,ps:.05,skip:dt=>dt==="l",feet:[-1.1,1.05],keep:[[.8,.5,.205],...[[-.55,-.86],[.55,-.86],[-.55,-.38],[.55,-.38]].map(dt=>[...dt,.05])]});I.put(te(d.face=Uv(2.3,2.3,31,{round:1,light:1,f:.64,r0:.1,r1:.41}),0,0,o+.003));let q=[45,135,225,315].map(dt=>[Math.cos(dt*Mt/180),Math.sin(dt*Mt/180)]);I.put(q.map(([dt,ht])=>it(.052,.022,-.262,I.zf,ut,dt*1,ht*1,.002)));let U=[],k=2.3/31,L=we("#8a8e94",{roughness:.3}),nt=.905;for(let dt=-11;dt<=11;dt++){let ht=dt*k,vt=Math.sqrt(nt*nt-ht*ht)+.012;U.push(st(-vt,vt,ht-.007,ht+.007,-.075,-.06,K));let Et=Math.floor(vt/k);for(let ie=-Et;ie<=Et;ie++)Math.abs(ie)<11&&U.push(st(ie*k-.014,ie*k+.014,ht-.014,ht+.014,-.059,-.047,L))}I.part("led",1,...gt(U),it(.94,.9,-.084,-.05,at),[0,90,180,270].map(dt=>{let ht=Math.cos(dt*Mt/180),vt=Math.sin(dt*Mt/180);return st(ht*.98-.05,ht*.98+.05,vt*.98-.05,vt*.98+.05,-.084,-.05,at)})),I.put([0,90,180,270].map(dt=>G(.03,-.048,I.zf,ut,Math.cos(dt*Mt/180)*.98,Math.sin(dt*Mt/180)*.98)));let rt=(dt,ht)=>Pe(wi(new C.LatheGeometry(dt.map(([vt,Et])=>new C.Vector2(vt,Et)),72).rotateX(Mt/2)),ht),z=V(1.06,0,0,C.Shape);z.holes.push(V(.93),...q.map(([dt,ht])=>V(.032,dt,ht))),I.part("gasket",1,T(z,-.284,-.265,ee,.003));let Y=V(1.06,0,0,C.Shape);Y.holes.push(V(.9),...q.map(([dt,ht])=>V(.03,dt,ht)));let Dt=[...Array(6)].map((dt,ht)=>{let vt=(ht+.5)*Mt/3,Et=new C.LineCurve3(De(Math.cos(vt)*.9,Math.sin(vt)*.9,-.33),De(Math.cos(vt)*.46,Math.sin(vt)*.46,-.7));return Pe(new C.TubeGeometry(Et,2,.05,8),K)}),lt=rt([[.17,-.52],[.3,-.475],[.5,-.405],[.7,-.335],[.765,-.312],[.765,-.324],[.7,-.348],[.5,-.418],[.3,-.49],[.17,-.535],[.17,-.52]],E),St=Pe(new C.TorusGeometry(.832,.062,14,72),at);St.position.z=-.32,St.scale.z=.7;let Bt=Pe(new C.SphereGeometry(.2,40,16,0,Mt*2,0,Mt/2).rotateX(Mt/2),we("#1d1e21",{roughness:.3}));Bt.scale.z=.45,Bt.position.z=-.51,I.part("driver",0,T(Y,-.322,-.287,K),lt,St,Bt,...Dt,it(.5,.2,-.74,-.69,K),Xt(.46,-.94,-.745,at),Xt(.4,-.985,-.945,K),it(.2,.17,-.69,-.53,we("#c07a3c",{roughness:.4,metalness:.6})),Ir([De(.2,-.6,-.6),De(.42,-.86,-.78),De(.3,-.62,-.985)],.1,.014,we("#d8401f")),Ir([De(.27,-.6,-.6),De(.49,-.86,-.78),De(.37,-.62,-.985)],.1,.014,at)),I.part("dscrews",0,q.map(([dt,ht])=>{let vt=O(dt,ht,-.3235,.2,.045,.019);return vt.rotation.x=Mt,vt}));let Yt=-.62,Ut=[[-.55,-.24],[.55,-.24],[-.55,.24],[.55,.24]];I.part("amp",0,$(1.26,.62,.04,-1.13,-1.106,re,Ut.map(([dt,ht])=>V(.03,dt,ht))).translateY(Yt),...pt(-1.106,[[-.2,Yt,.24,.24],[.12,Yt+.12,.12,.12],[-.45,Yt-.02,.1,.2,.055,we("#a9adb2",{metalness:.8,roughness:.4})],[.44,Yt-.02,.14,.24,.075,c],[.1,Yt-.18,.3,.05,.02],[-.2,Yt+.24,.3,.04,.02,f]]),...Ut.map(([dt,ht])=>O(dt,Yt+ht,-1.105,.1,.04,.018))),I.put("back",Ut.map(([dt,ht])=>it(.045,.022,I.zb+A-.002,-1.132,ut,dt,Yt+ht,.002)),it(.2,.168,I.zb+.01,-.74,bt,.8,.5,.014),te(Pt(.166,.205,.6,yt,ke(72)),.8,.5,I.zb-5e-4));let me=Pe(new C.TorusGeometry(.085,.036,14,40),ce);me.position.set(-.42,Yt+.12,-1.06),I.put("amp",me,[[.3,Yt-.02],[.3,Yt+.13],[.3,Yt-.17]].map(([dt,ht])=>[G(.055,-1.105,-1.01,Ft,dt,ht),G(.05,-1.01,-1.006,Jt,dt,ht)]));let ae=(dt,ht,vt=.016)=>{let Et=new C.CatmullRomCurve3(dt.map(([ie,se,pe])=>De(-ie,se,pe)),!1,"centripetal");return Pe(new C.TubeGeometry(Et,90,vt,8),ht)},xt=[];[Ft,Ft,at,Ft,we("#c8321a",{roughness:.5})].forEach((dt,ht)=>{let vt=ht*.034,Et=ht%2*.03;xt.push(ae([[-.5+vt,-.99,-.99],[-.86,-.94+vt,-.93-Et],[-1.08+vt*.5,-.5,-.86-Et],[-1.1+vt*.5,0,-.8],[-1.08+vt*.6,.3+vt*.4,-.7-Et]],dt),ae([[.72,-.7+vt,-.98],[.95+Et,-.62+vt,-.9],[1.1-vt*.3,-.42,-.78+vt*.6],[1.13-vt*.3,-.12,-.6+vt*.6],[1.15-Et*.5,-.03+vt,-.44]],dt))});{let vt=[[-1.23,1.16],[-.81,1.16]],Et=V(.27,-1.02,1.16,C.Shape);Et.holes.push(V(.15,-1.02,1.16),...vt.map(([xe,Ue])=>V(.022,xe,Ue))),I.put(vt.map(([xe,Ue])=>it(.036,.017,-.128,I.zf,ut,xe,Ue,.002)));for(let[xe,Ue]of[[6,.055],[12,.11]])for(let ze=0;ze<xe;ze++){let mn=ze/xe*Mt*2,Ae=new C.Mesh(new C.CircleGeometry(.014,14),new C.MeshBasicMaterial({color:fn}));I.put(te(Ae,-1.02+Math.cos(mn)*Ue,1.16+Math.sin(mn)*Ue,o+.003))}let ie=Pe(new C.SphereGeometry(.125,32,14,0,Mt*2,0,Mt/2).rotateX(Mt/2),l);ie.scale.z=.5,ie.position.set(-1.02,1.16,-.17),I.part("tweet",1,T(Et,-.155,-.13,Ft,.004),ie,T(V(.2,-1.02,1.16,C.Shape),-.33,-.171,K,.01),T(V(.16,-1.02,1.16,C.Shape),-.4,-.331,at,.01),vt.map(([xe,Ue])=>{let ze=O(xe,Ue,-.156,.1,.034,.014);return ze.rotation.x=Mt,ze}));let se=-.13,pe=1.29,Ze=[[se-.41,pe],[se+.41,pe]],Xe=(xe,Ue)=>{let ze=Pe(new C.TorusGeometry(Ue,Ue*.42,14,40),ce);return ze.position.set(xe,pe,-.7),ze};I.put("back",Ze.map(([xe,Ue])=>it(.045,.02,I.zb+A-.002,-.772,ut,xe,Ue,.002))),I.part("xover",0,$(.94,.27,.03,-.77,-.746,re,Ze.map(([xe,Ue])=>V(.024,xe-se,Ue-pe))).translateX(se).translateY(pe),Xe(se-.24,.075),Xe(se+.27,.06),te(Vn(.062,.3,l),se+.02,pe+.055,-.682),te(Vn(.045,.24,c),se+.02,pe-.07,-.7),Ze.map(([xe,Ue])=>O(xe,Ue,-.745,.1,.036,.017)))}{let vt=wo(2,1.08,(Et,ie,se)=>{Et.fillStyle=Mn,Et.beginPath(),Et.roundRect(1,1,ie-2,se-2,5),Et.fill(),_n(Et,"07",9,48,`600 50px ${pn}`,"#ffffff","left",-3),_n(Et,"Yuantong Zhang",10,64,`600 10px ${pn}`,"#ffffff","left",-.25),_n(Et,"Short Film Director",10,98,`500 6.4px ${pn}`,"#ffffff"),[["2026","AI Tools"],["2025","Interiors"],["2024","Career"]].forEach(([pe,Ze],Xe)=>{let xe=22+Xe*13;Et.fillStyle="rgba(255,255,255,.5)",Et.fillRect(96,xe-9.4,94,.5),_n(Et,pe,96,xe,`500 7px ${pn}`,"#ffffff"),_n(Et,Ze,190,xe,`500 7px ${pn}`,"#ffffff","right")}),_n(Et,"ZYT007 / 01",190,98,`500 6.4px ${pn}`,"#ffffff","right")},700);vt.position.set(0,-.42,I.zb-.0245),vt.rotation.y=Mt,I.put("back",vt,te(fs(2,1.08,.022,.05,Object.assign(we(Mn,{roughness:.5}),{transparent:!0}),.007),0,-.42,I.zb-.002,0,Mt,0))}let It=o+.012,de=.034,ue=It+de;{let dt=[[-1.3,-1.43],[-1.3,-.8],[.06,-1.41],[1.3,-1.43],[1.3,-.72],[1.3,.6],[.53,1.4]],ht=hs("#e4e5e6",{metalness:.9,roughness:.36,bumpScale:.32}),vt=1.175,Et=[];for(let Ae=0;Ae<=60;Ae++){let Be=(69-Ae/60*211)*Mt/180;Et.push([Math.cos(Be)*vt,Math.sin(Be)*vt])}let ie=[[-1.38,-1.515],[1.38,-1.515],[1.38,-.62],[1.49,-.62],[1.49,.42],[1.38,.42],[1.38,.71],[.575,1.515],[.42,1.515],...Et,[-1.38,-.72]],se=new C.Shape;ie.forEach((Ae,Be)=>{let tn=ie[(Be+ie.length-1)%ie.length],Ke=ie[(Be+1)%ie.length],kt=(ye,Ee)=>{let Ne=Math.hypot(Ee[0]-ye[0],Ee[1]-ye[1]),He=Math.min(.06,Ne*.45);return[ye[0]+(Ee[0]-ye[0])/Ne*He,ye[1]+(Ee[1]-ye[1])/Ne*He]},$t=kt(Ae,tn),he=kt(Ae,Ke);Be?se.lineTo(...$t):se.moveTo(...$t),se.quadraticCurveTo(...Ae,...he)}),se.closePath(),se.holes.push(...dt.map(([Ae,Be])=>V(Q,Ae,Be)));{let Ae=new C.Path,Be=(Ke,kt)=>[.94+(Ke-kt)*Math.SQRT1_2*-1,.94+(Ke+kt)*Math.SQRT1_2],tn=[];for(let Ke=0;Ke<=20;Ke++){let kt=Ke/20*Mt-Mt/2,$t=.046;tn.push([.25+Math.cos(kt)*$t,Math.sin(kt)*$t])}for(let Ke=0;Ke<=20;Ke++){let kt=Ke/20*Mt+Mt/2,$t=.046;tn.push([-.25+Math.cos(kt)*$t,Math.sin(kt)*$t])}tn.forEach((Ke,kt)=>kt?Ae.lineTo(...Be(Ke[0],Ke[1])):Ae.moveTo(...Be(Ke[0],Ke[1]))),Ae.closePath(),se.holes.push(Ae)}let pe=new C.Shape;pe.moveTo(1.485,It),pe.absarc(1.485,It+de-.05,.05,Mt/2,0,!0),pe.lineTo(1.535,It-.03),pe.lineTo(1.501,It-.03),pe.lineTo(1.501,It-.012),pe.quadraticCurveTo(1.501,It,1.485,It);let Ze=T(pe,0,.92,ht,.007,ke(12)).geometry;Ze.rotateX(Mt/2),Ze.translate(0,.36,0);let Xe=_(Ze),xe=Xe.attributes.position,Ue=Xe.attributes.normal;for(let Ae=0;Ae<xe.count;Ae++)xe.setZ(Ae,-xe.getZ(Ae)),Ue.setZ(Ae,-Ue.getZ(Ae));for(let Ae=0;Ae<xe.count;Ae+=3)for(let Be of[xe,Ue])for(let tn=0;tn<3;tn++){let Ke=(Ae+1)*3+tn,kt=(Ae+2)*3+tn,$t=Be.array[Ke];Be.array[Ke]=Be.array[kt],Be.array[kt]=$t}let ze=Qe(.62,.92,.07);ze.holes.push(new C.Path(Qe(.12,.5,.059,C.Path).getPoints(10).map(Ae=>new C.Vector2(Ae.x-.12,Ae.y))));for(let Ae=0;Ae<4;Ae++){let Be=new C.Path,tn=.08+Ae*.05;Be.moveTo(tn,-.2),Be.lineTo(tn+.016,-.2),Be.lineTo(tn+.016,.2),Be.lineTo(tn,.2),Be.closePath(),ze.holes.push(Be)}let mn=T(ze,0,.034,ht,.006);mn.rotation.y=Mt/2,mn.position.set(1.501,-.1,It-.33),I.part("plate",1,T(se,It,ue,ht,.007),Pe(Xe,ht),mn,dt.map(([Ae,Be])=>[O(Ae,Be,ue-.027,.075,.036,.019),_t(Ae,Be,ue,ht),it(.046,.027,o+.001,It-.001,at,Ae,Be,.001)]),te(kn("01",7.5,fn,"left",.3),1.27,-1.18,ue+.002),Se("DRIVER 5.5 IN",.02,-1.235,ue+.002),Se("07 / BLASTED ALUMINIUM",.02,-1.18,ue+.002))}I.put("plate",Ot(.56,.56,-1.03,-1.05,ue+.003,.22,dt=>{let ht=dt.createLinearGradient(-.28,-.2,.28,.24);["#cfe9f5","#d9d2f4","#f6cfe0","#f7e6c4","#cdeedd","#c9def6","#e6d3f3"].forEach((vt,Et)=>ht.addColorStop(Et/6,vt)),dt.fillStyle=ht,dt.fillRect(-.3,-.3,.6,.6),dt.strokeStyle="#17181a",dt.lineWidth=.016,dt.beginPath(),dt.roundRect(-.15,-.075,.3,.15,.03),dt.stroke();for(let vt of[-.075,.075])dt.beginPath(),dt.arc(vt,0,.032,0,7),dt.stroke();Wt(dt,"ZYT007",0,.16,.065,"#17181a")},{bg:"#dfe6ea",id:"music",holo:1,from:.7,path:dt=>{for(let ht=0;ht<=32;ht++){let vt=ht/32*Math.PI*2,Et=ht%2?.235:.28;ht?dt.lineTo(Math.cos(vt)*Et,Math.sin(vt)*Et):dt.moveTo(Et,0)}dt.closePath()}}),Ot(.98,.17,-.62,-1.405,ue+.006,.05,(dt,ht,vt)=>{dt.fillStyle="#17181a",dt.fillRect(-ht/2,-vt/2,ht,vt),Wt(dt,"film",-.45,.034,.1,"#ffffff","left"),Wt(dt,"edit",.043,.034,.1,"#f2a7b5","center"),Wt(dt,"AI",.45,.034,.1,Mn,"right")},{bg:"#17181a",id:"films",lift:[1,1],from:.7,up:1.6}),Ot(.5,.2,.5,-1.395,ue+.003,-.04,(dt,ht,vt)=>{dt.fillStyle="#17181a";let Et=-.22,ie=0;for(let se of[2,1,1,3,1,2,1,1,2,3,1,1,2,1,3,1,1,2])ie++%2||dt.fillRect(Et,-.075,se*.0045,.1),Et+=se*.0045;Wt(dt,"SIDE A",.225,-.012,.07,"#17181a","right"),Wt(dt,"ZYT007 / 01",-.22,.077,.04,"#17181a","left",500)},{bg:"#f7f6f1",id:"facts",lift:[-1,1],from:.72})),I.put(Ot(.44,.44,-1.06,.735,o+.007,-.18,dt=>{dt.fillStyle=Mn,dt.beginPath(),dt.arc(0,0,.2,0,7),dt.fill(),dt.scale(.003,.003),dt.translate(-50,-50),dt.fillStyle="#ffffff",dt.fill(new Path2D(zf),"evenodd")},{path:dt=>dt.arc(0,0,.22,0,7),id:"name",lift:[1,-1],from:.52}));{let dt=new C.Shape,ht=new C.Path;dt.moveTo(-.1,.031),dt.lineTo(-.075,.2),dt.quadraticCurveTo(-.06,.28,0,.28),dt.quadraticCurveTo(.06,.28,.075,.2),dt.lineTo(.1,.031),dt.closePath(),ht.moveTo(-.07,.05),ht.lineTo(-.052,.195),ht.quadraticCurveTo(-.04,.255,0,.255),ht.quadraticCurveTo(.04,.255,.052,.195),ht.lineTo(.07,.05),ht.closePath(),dt.holes.push(ht);let vt=new C.Group,Et=(ie,se)=>{let pe=O(0,0,0,.02,.032,.014);return pe.rotation.x=-Mt/2,pe.position.set(ie,.0305,se),pe};vt.add(T(dt,-.46,-.3,we(Mn,{roughness:.85}),.006),st(-.17,.17,.002,.03,-.5,-.26,Ft),Et(-.135,-.38),Et(.135,-.38)),vt.position.set(1.16,1.066,0),vt.rotation.z=-Mt/4,I.put(vt)}I.part("loom",0,xt)}yield;{let P=ct("timeline",4.4,3,1.15,1.8,.95,{R:.08,bo:.05,cor:[[-.216,-.437],[-.216,.437]],dz:-.06,pl:.16,pz:-.17,slots:[-1,0,1].map(k=>["r",k*wt]),pads:[-1,0,1].map(k=>["r",k*wt]),skip:()=>1,flat:1});P.put(ft("02",-.3,.52));for(let k=0;k<=31;k++){let L=k===31,nt=L?.32:(k/30-.5)*.74,rt=k%6===0;P.put(d.needle=te(new C.Mesh(new C.PlaneGeometry(L?.2:rt?.13:.07,L?.014:.007),new C.MeshBasicMaterial({color:L?Mn:fn,toneMapped:!1})),-(L?.1:rt?.065:.035),nt,o+(L?.004:.003)))}["'21","'26"].forEach((k,L)=>P.put(te(kn(k,6,"#ffffff","left",.3),.115,L?.37:-.37,o+.003)));let H=-.055,I=[[H,-.43],[H,.43]],q=new C.MeshBasicMaterial({color:"#ffffff"}),U=[];for(let k=0;k<=30;k++)U.push(st(H-.045,H+.045,(k/30-.5)*.74-.005,(k/30-.5)*.74+.005,-.131,-.118,q));P.put(I.map(([k,L])=>it(.036,.018,-.13,P.zf,ut,k,L,.002))),P.part("bar",1,$(.2,.96,.03,-.156,-.132,re,I.map(([k,L])=>V(.021,0,L))).translateX(H),...gt(U),...pt(-.156,[[-.055,.2,.12,.16],[-.055,-.12,.1,.1],[-.07,-.28,.06,.12,.05,c]],-1),I.map(([k,L])=>{let nt=O(k,L,-.157,.1,.032,.014);return nt.rotation.x=Mt,nt})),P.part("cells",0,[-.365,-.64].flatMap((k,L)=>[te(Vn(.112,.88,L?l:Ft,"y"),0,0,k),te(Vn(.05,.03,Jt,"y"),0,.455,k)])),P.put("back",[-.25,.25].map(k=>st(-.12,.12,k-.02,k+.02,P.zb+A-.002,-.773,ut)))}let ve=we("#dd3b20",{roughness:.5,emissive:new C.Color("#dd3b20"),emissiveIntensity:.5}),Oe;yield;let R={r:.85,b:-.47,t:.59,z:-.3,k:.1,kb:.07},Gt=()=>{let P=R.t-R.b,H=(R.t+R.b)/2,I=(q,U,k,L)=>new C.ExtrudeGeometry(Qe(q,P,U),{depth:k,bevelEnabled:!1,curveSegments:ke(16)}).translate(L,H,0);return[_(I(2.6,R.k,.4,R.r-1.3).translate(0,0,o-A-.1)),_(I(.9,R.kb,.7,.45-R.z-.9).rotateY(Mt/2).translate(-1.5,0,0))]},ot=()=>{let I=.095-A/2,q=R.r+1.063-.095,U=I*Mt/2,k=o-.095-R.z,L=q+U+k,nt=Ut=>Ut<=q?{p:[R.r-Ut,o-A/2],n:[0,1],t:[-1,0],q:0}:Ut<q+U?(me=>({p:[-1.063+.095-Math.sin(me)*I,o-.095+Math.cos(me)*I],n:[-Math.sin(me),Math.cos(me)],t:[-Math.cos(me),-Math.sin(me)],q:Math.sin(2*me)}))((Ut-q)/I):{p:[-1.063+A/2,o-.095-(Ut-q-U)],n:[-1,0],t:[0,-1],q:0},rt=[],z=(Ut,me,ae,xt)=>{let It=ke(12);for(let de=0;de<=It;de++){let ue=xt+de/It*Mt/2;rt.push([Ut+Math.cos(ue)*ae,me+Math.sin(ue)*ae,-Math.cos(ue),-Math.sin(ue)])}},Y=(Ut,me)=>{let ae=ke(12);for(let xt=0;xt<=ae;xt++)rt.push([q+(me>0?xt/ae:1-xt/ae)*U,Ut,0,Ut>0?-1:1])};z(L-R.kb,R.t-R.kb,R.kb,0),Y(R.t,-1),z(R.k,R.t-R.k,R.k,Mt/2),z(R.k,R.b+R.k,R.k,Mt),Y(R.b,1),z(L-R.kb,R.b+R.kb,R.kb,Mt*1.5);let Dt=ke(12),lt=.018,St=rt.map(([Ut,me,ae,xt])=>{let It=nt(Ut),de=A/2+4e-4+It.q*.0085,ue=[It.t[0]*ae,xt,It.t[1]*ae],dt=[];for(let ht=-1;ht<=Dt+1;ht++){let vt=Zs(ht/Dt)*Mt,Et=ht<0||ht>Dt?.0045+It.q*.0085:0,ie=Math.cos(vt),se=ht<0||ht>Dt?-.006/lt:Math.sin(vt),pe=Math.hypot(ie/de,Math.max(0,se)/lt),Ze=ie/de/pe,Xe=Math.max(0,se)/lt/pe;dt.push([[It.p[0]+It.n[0]*ie*(de-Et)+ue[0]*se*lt,me+ue[1]*se*lt,It.p[1]+It.n[1]*ie*(de-Et)+ue[2]*se*lt],[It.n[0]*Ze+ue[0]*Xe,ue[1]*Xe,It.n[1]*Ze+ue[2]*Xe]])}return dt}),Bt=[],Xt=[];St.forEach((Ut,me)=>{let ae=St[(me+1)%St.length];for(let xt=0;xt<Ut.length-1;xt++)for(let It of[[Ut[xt],ae[xt],ae[xt+1]],[Ut[xt],ae[xt+1],Ut[xt+1]]]){let[de,ue,dt]=It.map(vt=>De(...vt[0])),ht=ue.clone().sub(de).cross(dt.clone().sub(de));if(!(ht.length()<1e-9))for(let vt of ht.dot(De(...It[0][1]).add(De(...It[1][1])).add(De(...It[2][1])))>0?It:[It[0],It[2],It[1]])Bt.push(...vt[0]),Xt.push(...vt[1])}});let Yt=new C.BufferGeometry;return Yt.setAttribute("position",new C.Float32BufferAttribute(Bt,3)),Yt.setAttribute("normal",new C.Float32BufferAttribute(Xt,3)),Yt};{let P=[[-.74,-.6],[.27,-.73]],H=()=>fe.map(z=>F(.83,1.263,z,Qt,.07,1.063-A,1.063)),I=Oe=ct("deck",5.55,0,3.2,2.6,1.5,{nt:1,rim:ot(),sides:H(),skip:(z,Y)=>z==="r"||z==="l"&&Y>-.6&&Y<.7,front:[...P.map(([z,Y])=>D(z,Y,.03,o-A-.1,o+.1,o-A,o)),...Gt()],rails:[["t",-.45],["t",.45]],feet:[-.8,.8],keep:[[-.5,.1,.05],[.5,.1,.05],[-.5,.62,.05],[.5,.62,.05]]});{let z=new C.Shape;[[-.68,-.8],[.52,-.8],[.25,-.53],[-.95,-.53]].forEach(([lt,St],Bt)=>Bt?z.lineTo(lt,St):z.moveTo(lt,St)),z.closePath(),z.holes.push(...P.map(([lt,St])=>V(Q,lt,St)));for(let lt=0;lt<9;lt++){let St=new C.Path,Bt=-.213-lt*.036;St.moveTo(Bt,-.74),St.lineTo(Bt+.013,-.74),St.lineTo(Bt-.137,-.59),St.lineTo(Bt-.15,-.59),St.closePath(),z.holes.push(St)}let Y=te(wo(1.6,.2,lt=>{lt.fillStyle=fn,lt.font="800 8.6px Geist,sans-serif",lt.fillText("ZYT 07",1,16.8)},320),.64,-.655,o+.0385);I.put(ft("03",.72,-.72));let Dt=hs("#e4e5e6",{metalness:.9,roughness:.36,bumpScale:.32});I.part("plate",1,T(z,o+.002,o+.037,Dt,.006),Y,P.map(([lt,St])=>[O(lt,St,o+.01,.075,.036,.02),_t(lt,St,o+.037,Dt)]))}let q=J([[-.9,.71,.12],[-.9,.59,.02],[.85,.59,.06],[.85,-.47,.03],[.42,-.47,.03],[.42,-.65,.03],[-.42,-.65,.03],[-.42,-.47,.03],[-.9,-.47,.02],[-.9,-.71,.12],[.9,-.71,.12],[.9,.71,.12]].reverse(),.03),U=J([[-.9,.64],[-.9,.59],[.85,.59,.08],[.85,-.47,.08],[-.9,-.47],[-.9,-.52],[.9,-.52,.1],[.9,.64,.1]].reverse(),.02),k=[[-.62,-.57],[.62,-.57],[-.62,.65],[.62,.65]];I.part("frame",1,T(q,-.29,-.045,bt,.014),T(U,-.044,-.037,ve,.002)),I.put([[-.62,-.57],[.62,-.57]].map(([z,Y])=>G(.03,-.043,I.zf,ut,z,Y)));let L=Qe(1.66,1.46,.06);L.holes.push(V(.05,-.2085,.0795),V(.05,.2085,.0795),V(.03,.33,-.5),...k.map(([z,Y])=>V(.022,z,Y)),new C.Path(Qe(.34,.24,.04,C.Path).getPoints(8).map(z=>new C.Vector2(z.x-.55,z.y+.38))),new C.Path(Qe(.34,.24,.04,C.Path).getPoints(8).map(z=>new C.Vector2(z.x+.55,z.y+.38))));let nt=z=>[G(.026,-.44,-0,c,z,.0795),it(.15,.04,-.345,-.325,c,z,.0795,.003),...[0,1,2].map(Y=>{let Dt=Y*Mt*2/3+.5;return te(ir(.012,.009,.13,c),z+Math.cos(Dt)*.026,.0795+Math.sin(Dt)*.026,-.2,0,0,Dt)})];I.part("mech",0,T(L,-.395,-.365,K,.004),...nt(-.2085),...nt(.2085),k.map(([z,Y])=>O(z,Y,-.396,-.09,.04,.018)).map(z=>(z.rotation.x=Mt,z)),st(-.13,.13,-.63,-.5,-.36,-.11,Jt),st(-.09,.09,-.5,-.475,-.2,-.13,we("#8f9398",{metalness:1,roughness:.18})),st(-.32,-.2,-.62,-.5,-.36,-.13,Me),G(.014,-.56,-.09,Jt,.33,-.5),G(.055,-.21,-.12,at,.33,-.575+0),G(.014,-.364,-.1,Jt,.33,-.575),T(V(.245,.33,-.5,C.Shape),-.5,-.43,f,.01),G(.17,-.74,-.45,Jt,-.5,-.42),G(.045,-.45,-.4,f,-.5,-.42),Ir([De(-.5,-.375,-.475),De(.33,-.249,-.475),De(.575,-.48,-.475),De(.33,-.751,-.475),De(-.5,-.465,-.475)],.18,.009,at,!0),G(.13,-.46,-.42,c,-.2085,.0795),G(.13,-.46,-.42,c,.2085,.0795),G(.075,-.455,-.425,l,0,0));let rt=[[-.5,.1],[.5,.1],[-.5,.62],[.5,.62]];I.part("board",0,$(1.2,.66,.04,-.99,-.966,re,rt.map(([z,Y])=>V(.026,z,Y-.36))).translateY(.36),...pt(-.966,[[0,.38,.22,.22],[-.3,.3,.12,.12],[.3,.5,.16,.1],[.32,.2,.2,.06,.05,c],[-.3,.52,.1,.14,.07,we("#a9adb2",{metalness:.8,roughness:.4})]]),rt.map(([z,Y])=>O(z,Y,-.965,.08,.038,.018))),I.put("back",rt.map(([z,Y])=>it(.045,.022,I.zb+A-.002,-.992,ut,z,Y,.002)))}yield;{let P=ct("dial",4.4,1.8,1.15,1.2,.9,{R:.08,cor:[[-.216,-.233],[-.216,.233]],dz:-.1,pl:.16,pz:-.17,front:[D(0,0,.07,o-A-.1,o+.1,o-A,o)],slots:[["r",-wt/2],["r",wt/2]],pads:[["r",-wt/2],["r",wt/2]],skip:()=>1,keep:[[0,-.21,.045],[0,.21,.045]]});for(let L=0;L<=10;L++){let nt=(225-L*27)*Mt/180,rt=new C.Mesh(new C.PlaneGeometry(.024,.006),new C.MeshBasicMaterial({color:L===10?Mn:fn}));P.put(te(rt,Math.cos(nt)*.273,Math.sin(nt)*.273,o+.003,0,0,nt))}P.put(ft("04",-.3,.315));let H=new C.Shape,I=44;for(let L=0;L<=I*4;L++){let nt=L/(I*4)*Mt*2,rt=.225+(L%4<2?.011:0);L?H.lineTo(Math.cos(nt)*rt,Math.sin(nt)*rt):H.moveTo(rt,0)}H.holes.push(V(.034));let q=new C.Group;q.add(T(H,.012,.25,Ft,.01),T(V(.2,0,0,C.Shape),.2505,.268,hs("#c4c7ca",{metalness:.9,roughness:.3}),.005),te(fs(.022,.11,.006,.01,we(Mn),.002),0,.125,.2685)),q.rotation.z=-.6,q.position.z=o+.012,P.part("knob",1,q),P.part("nut",1,it(.12,.074,-.075,-.039,Jt,0,0,.004),it(.145,.08,-.091,-.077,K,0,0,.002)),P.part("shaft",0,G(.03,-.56,o+.17,Jt),T(V(.17,0,0,C.Shape),-.4,-.29,f,.012),G(.05,-.29,-.1,Jt));let U=[[0,-.21],[0,.21]],k=Qe(.22,.53,.03);k.holes.push(V(.045),...U.map(([L,nt])=>V(.022,L,nt))),P.part("enc",0,T(k,-.62,-.596,re,.003),it(.1,.04,-.595,-.55,Me),...pt(-.596,[[-.07,.14,.08,.06],[.07,-.14,.09,.05,.05,c]]),U.map(([L,nt])=>O(L,nt,-.595,.09,.032,.014))),P.put("back",U.map(([L,nt])=>it(.038,.018,P.zb+A-.002,-.622,ut,L,nt,.002)))}yield;{let P=[-.14,0,.14],H=ct("keys",4.4,.6,1.15,1.2,.85,{R:.08,bo:.05,cor:[[-.216,-.233],[-.216,.233]],dz:-.04,pl:.16,pz:-.17,front:[B(.435,.2,.03,.05,o-A-.1,o+.1,o-A,o),...P.map(k=>D(k,-.14,.052,o-A-.1,o+.1,o-A,o))],slots:[["r",-wt/2],["r",wt/2]],pads:[["r",-wt/2],["r",wt/2]],skip:()=>1});H.put(ft("05",-.3,.315));let I=(k,L)=>{let nt=new C.Group;return nt.add(G(.058,-.066,-.041,Ft),te(nr(.046,.13,Ft,.014),0,0,-.03),G(.02,-.09,-.066,Ft),te(Au(k,"#ffffff",.09),0,0,.1015)),nt.position.set(P[L],-.14,0),nt};H.part("caps",1,te(fs(.46,.224,.025,.03,l,.003),0,.05,-.066),te(fs(.42,.185,.16,.022,l,.016),0,.05,-.03),G(.03,-.09,-.066,Ft,0,.05),te(Au("play","#ffffff",.16),-.12,.05,.1315),te(kn("PLAY",7,"#ffffff","left",.4),.16,.068,.1315),["prev","next","eject"].map(I)),[["REV",-1],["FWD",0],["EJ",1]].forEach(([k,L])=>H.put(te(kn(k,3.4,"#f1f2f2","center",.2),L*.14,-.232,o+.003)));let q=[[0,-.25],[0,.25]],U=new C.Shape;[[-.135,-.288],[.135,-.288],[.135,-.172],[.224,-.172],[.224,.172],[.135,.172],[.135,.288],[-.135,.288],[-.135,.172],[-.224,.172],[-.224,-.172],[-.135,-.172]].forEach(([k,L],nt)=>nt?U.lineTo(k,L):U.moveTo(k,L)),U.closePath(),U.holes.push(...q.map(([k,L])=>V(.02,k,L))),H.part("sw",0,T(U,-.2,-.176,re,.003),[[0,.05],...P.map(k=>[k,-.138])].map(([k,L])=>[st(k-.03,k+.03,L-.03,L+.03,-.175,-.15,Jt),G(.018,-.15,-.093,at,k,L)]),...pt(-.2,[[-.1,.02,.1,.12],[.1,-.05,.14,.06,.05,c]],-1),q.map(([k,L])=>{let nt=O(k,L,-.201,.09,.03,.013);return nt.rotation.x=Mt,nt})),H.put(q.map(([k,L])=>it(.032,.016,-.174,H.zf,ut,k,L,.002)))}yield;{let P=1.15*s-r,H=.6*s-r,I=2.89-(4.4+.575)*s,q=le(0,1),U=new C.Group,k=[],L=w(U,k),nt=hs("#1d1f22",{metalness:.7,roughness:.4}),rt=[Pe(ls(()=>_(ir(P,H,.53,nt).geometry.translate(0,0,-.485)),()=>[Lt(oe(0,-.94,-.24),"r",P,H,0)]),nt)];for(let z=0;z<11;z++){let Y=-P/2+z*.042;rt.push(te(ir(.018,H,.251,nt,.0075),Y+.009,0,-.0955))}L("sink",1,...gt(rt),te(ir(.003,.16,.09,f),P/2+.0016,0,-.07)),L("jack",1,st(.125,P/2,-H/2+.005,H/2-.005,-.218,.02,Ft),te(kn("06",7.5,"#ffffff","left",.3),.295,.035,.0215),te(it(.052,.022,.021,.04,Jt),.245,-.06,0),te(nr(.016,.01,Kl(Mn)),.19,.125,.021),te(nr(.016,.01,Kl("#ffffff",.9)),.25,.125,.021),te(nr(.016,.01,we("#3a3c40")),.31,.125,.021));{let z=.03-q,Y=new C.CatmullRomCurve3([[.245,-.06,.24],[.25,-.075,.42],...en?[[.28,(z-.1)/2,.5],[.32,z,.34],[.36,z,-.1],[.3,z,-.62],[-.1,z,-1.02],[-.6,z,-1.12],[-1.2,z,-1.15]]:[[.32,(z-.1)/2,.66],[.62,z,.86],[1.3,z,.8],[2.05,z,1.2],[2.55,z,1.95],[2.7,z,3.1],[2.55,z,4.6],[2.7,z,7]]].map(lt=>De(...lt)),!1,"centripetal"),Dt=Pe(new C.TubeGeometry(Y,260,.02,10),Ft);L("cable",1,G(.018,.022,.045,Jt,.245,-.06),G(.045,.045,.23,Ft,.245,-.06),G(.03,.23,.29,at,.245,-.06),Dt)}U.position.set(I,q,-.1),U.userData={id:"sink",x:I,y:q,z:-.1,W:P,H,d:.8,parts:k},u.add(U),Z.push(U)}yield;{let q=a+Zt*s-r/2+.03+.12,U=new C.Group,k=[],L=w(U,k),nt=hs("#1d1f22",{metalness:.7,roughness:.4}),rt=xt=>Lt(oe(0,-1,-.22),"b",1.62,.24,xt),z=(xt,It,de,ue,dt)=>_(S(xt,It,-ue,-de,dt,.24/2).rotateX(-Mt/2)),Y=(xt,It,de,ue,dt)=>{let vt=_(wi(new C.ExtrudeGeometry(J(xt,ue),{depth:de-It-.04,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelOffset:-.02,bevelSegments:Math.max(3,ke(4)),curveSegments:ke(5)}).translate(0,0,It+.02).rotateY(Mt/2))),Et=vt.attributes.position,ie=vt.attributes.normal;for(let se=0;se<Et.count;se++){let pe=Et.getX(se);Math.abs(pe-It)<1e-5?ie.setXYZ(se,-1,0,0):Math.abs(pe-de)<1e-5&&ie.setXYZ(se,1,0,0)}if(dt){for(let se=0;se<Et.count;se++)if(Et.getX(se)>de-.02-1e-4){let pe=De(ie.getX(se),ie.getY(se)+ie.getX(se),ie.getZ(se)).normalize();Et.setX(se,Et.getX(se)-Et.getY(se)-.24/2),ie.setXYZ(se,pe.x,pe.y,pe.z)}}return vt},Dt=-.002,lt=.882,St=.24/2,Bt=[Pe(ls(()=>Y([[Dt,-St],[lt,-St],[lt,St],[Dt,St]],-1.62/2,.12,.024),()=>[rt(-.42),z(-.7,-.3,-.36,.1,-.018),_(S(-.7,-.3,-.018,.3,-.1,0))]),nt),Pe(ls(()=>Y([[Dt,-St],[lt,-St],[lt,St],[.8,St],[.8,-.018,.03],[.066,-.018,.03],[.066,St],[Dt,St]],.12,1.62/2,.024,1),()=>[rt(.42)]),nt)];for(let xt=0;xt<9;xt++){let It=.15+xt*.041;Bt.push(te(ir(.018,St+.03-.004,.72,nt,.0075),It+.009,(St-.004-.03)/2,-.433))}L("case",0,...gt(Bt),te(kn("07",7.5,"#ffffff","left",.3),-.59,-.07,.003),d.vu=[0,1,2,3,4].map(xt=>te(nr(.014,.008,Kl(xt<3?"#ffffff":xt===3?Mn:"#3a3c40",xt<3?.9:1)),-.14+xt*.05,-.02,.001)));let Xt=new C.Shape,Yt=34;for(let xt=0;xt<=Yt*4;xt++){let It=xt/(Yt*4)*Mt*2,de=.135+(xt%4<2?.008:0);xt?Xt.lineTo(Math.cos(It)*de,Math.sin(It)*de):Xt.moveTo(de,0)}let Ut=T(Xt,-.15,.15,we("#c9ccd0",{metalness:.9,roughness:.3}),.012);Ut.rotation.y=Mt/2,Ut.position.set(-.5,.135,-.19),L("roll",1,Ut,te(Vn(.026,.37,Ft),-.5,.135,-.19));let me=[.2,.5],ae=xt=>[it(.04,.02,.002,.016,Jt,xt,-.035),G(.016,.0165,.05,Jt,xt,-.035),G(.033,.05,.15,l,xt,-.035),G(.024,.15,.19,at,xt,-.035)];{let xt=new C.CatmullRomCurve3([[.2,-.035,.185],[.2,-.045,.27],[.22,-.2,.36],[.35,-.36,.39],[.48,-.2,.36],[.5,-.045,.27],[.5,-.035,.185]].map(It=>De(...It)),!1,"centripetal");L("patch",1,me.flatMap(ae),Pe(new C.TubeGeometry(xt,80,.019,10),l))}k[0].add(Se("VOL",-.285,.045,.0135,"#ffffff",.3),Se("OUT",.255,-.03,.0135,"#ffffff",.2),Se("IN",.57,-.03,.0135,"#ffffff",.15)),L("power",1,te(fs(.24,.34,.07,.04,l,.014),-.09,.24/2+.002,-.26,-Mt/2)),U.position.set(.86,q,0),U.userData={id:"top",x:.86,y:q,z:0,W:1.62,H:.24,d:.9,parts:k},u.add(U),Z.push(U)}let At,zt=.262,Rt=.13,_e=a+2.6*s-r/2+.03,qe=P=>_e+Rt+.009+zt*(P+.5),rn=zl.map(()=>new C.MeshBasicMaterial({color:"#3a3c40",toneMapped:!1}));yield;{let H=Oe.x,I=_e,q=zt*6+.03,U=new C.Group,k=[],L=w(U,k),nt=hs("#1d1f22",{metalness:.7,roughness:.4}),rt=hs("#c6c9cc",{metalness:.85,roughness:.34}),z=fs(1.66,Rt,1.06,.03,nt,.012),Y=()=>_(new C.ExtrudeGeometry((()=>{let ht=new C.Shape;return[[-.067,-.02],[.067,-.02],[.093,.1],[-.093,.1]].forEach(([vt,Et],ie)=>ie?ht.lineTo(vt,Et):ht.moveTo(vt,Et)),ht.closePath(),ht})(),{depth:.95,bevelEnabled:!1}).translate(0,0,-1.15));z.geometry=ls(()=>_(z.geometry.translate(0,Rt/2,-1.06)),()=>[Y().translate(-.45,0,0),Y().translate(.45,0,0)]),L("base",0,z,te(kn("08",7.5,"#ffffff","left",.3),-.6,.062,.003));let Dt=1.06,lt=.07,St=()=>{let ht=new C.Shape;J([[0,0],[Dt,0],[Dt,q],[0,q]],.022,ht);let vt=.075;ht.holes.push(J([[lt,lt+vt],[Dt-lt-vt*.7,q-lt],[lt,q-lt]],.014,new C.Path),J([[lt+vt*.7,lt],[Dt-lt,lt],[Dt-lt,q-lt-vt]],.014,new C.Path));let Et=T(ht,0,.05,rt,.01,5);return Et.rotation.y=Mt/2,Et},Bt=[];for(let ht of[-1,1]){let vt=St();vt.position.set(ht>0?.765:-.815,Rt+.001,0),Bt.push(vt);for(let Et=0;Et<6;Et++)Bt.push(st(ht>0?.7:-.766,ht>0?.766:-.7,Rt+zt*Et+.001,Rt+zt*Et+.017,-.94,-.06,Ft));for(let Et=0;Et<6;Et++)ht<0&&Bt.push(te(new C.Mesh(new C.CircleGeometry(.013,16),rn[5-Et]),-.79,Rt+zt*(Et+.5),.003))}for(let ht of[.42,1.18])Bt.push(st(-.766,.766,Rt+ht,Rt+ht+.07,-1.045,-1,rt));L("frame",1,Bt);let Xt=ht=>{let vt=new C.Shape,Et=20;for(let ie=0;ie<=Et*4;ie++){let se=ie/(Et*4)*Mt*2,pe=.04+(ie%4<2?.004:0);ie?vt.lineTo(Math.cos(se)*pe,Math.sin(se)*pe):vt.moveTo(pe,0)}return[te(T(vt,.003,.045,Jt,.004),ht,.065,0),st(ht-.024,ht+.024,.061,.069,.0455,.0475,Ft)]};L("lock",1,Xt(.56),Xt(.7)),Bt.push("ABCDEF".split("").map((ht,vt)=>te(kn(ht,3.6,fn,"center",.05),.79,Rt+zt*(5-vt+.5),.003)));{let ie=new C.Group,se=new C.Shape(Qe(.13,.27,.06).getPoints(10));se.holes.push(new C.Path(Qe(.086,.226,.042,C.Path).getPoints(10)));let pe=er("#f7f6f1",{roughness:.35}),Ze=["#ffffff","#ffffff","#ffffff","#ffffff",Mn,Mn];ie.add(te(T(se,-.014,.014,we(Mn,{metalness:.6,roughness:.3}),.005),0,-.1,0),te(it(.05,.036,-.006,.006,Jt),0,-.265,0,0,Mt/2,0),te(Vn(.007,.98,at,"y"),0,-.77,0),te(Pe(new C.SphereGeometry(.036,20,14),l),0,-.35,0)),[..."ZYT007"].forEach((Xe,xe)=>{let Ue=-.44-xe*.112,ze=new C.Group,mn=xe>3;ze.add(fs(.1,.1,.1,.02,mn?l:pe,.012)),ze.children[0].position.z=-.05;for(let[Ae,Be,tn]of[[0,0,.0515],[Mt/2,.0515,0],[-Mt/2,-.0515,0],[Mt,0,-.0515]])ze.add(te(kn(Xe,8,mn?"#ffffff":fn,"center",.1),Be,.0105,tn,0,Ae,0));ze.position.y=Ue,ze.rotation.y=[.1,-.14,.06,-.08,.16,-.05][xe],ie.add(ze)}),ie.add(te(Pe(new C.SphereGeometry(.03,20,14),we("#f2a7b5",{roughness:.3})),0,-1.095,0)),ie.add(Ir([De(-.02,-.3,.02),De(-.12,-.44,.075),De(-.135,-.6,.085)],.1,.006,Jt),te(nr(.085,.022,we("#c4c7cb",{metalness:.25,roughness:.42}),.006),-.135,-.69,.075),te(kn("07",8,fn,"center",.14),-.135,-.68,.0985)),ie.position.set(-1.04,1.6,-.12),ie.rotation.y=.3,At=ie,L("charm",1,st(-1.04-.03,-.816,1.6-.012,1.6+.012,-.12-.03,-.12+.03,Jt),st(-1.04-.045,-1.04-.03,1.6-.012,1.6+.04,-.12-.03,-.12+.03,Jt),ie)}let Yt=new C.Shape,Ut=Rt+q+.002,me=[[-.815,0],[.815,0],[.815,.06],[.45,.42],[-.815,.42]],ae=[[-.735,.06],[.7,.06],[.418,.34],[-.735,.34]],xt=(ht,vt,Et)=>(vt.forEach((ie,se)=>{let pe=vt[(se+vt.length-1)%vt.length],Ze=vt[(se+1)%vt.length],Xe=(ze,mn)=>{let Ae=Math.hypot(mn[0]-ze[0],mn[1]-ze[1]),Be=Math.min(Et,Ae*.45);return[ze[0]+(mn[0]-ze[0])/Ae*Be,ze[1]+(mn[1]-ze[1])/Ae*Be]},xe=Xe(ie,pe),Ue=Xe(ie,Ze);se?ht.lineTo(...xe):ht.moveTo(...xe),ht.quadraticCurveTo(...ie,...Ue)}),ht.closePath(),ht);xt(Yt,me,.07),Yt.holes.push(xt(new C.Path,ae,.05));let It=T(Yt,-.62,-.44,rt,.014);It.position.y=Ut;let de=new C.Shape,ue=new C.Path;xt(de,[[-.6,.325],[.3,.325],[.3,.435],[-.6,.435]],.025),xt(ue,[[-.62,.339],[.32,.339],[.32,.421],[-.62,.421]],.001);let dt=[st(-.6,.3,Ut+.4205,Ut+.445,-.64,-.42,at),st(-.6,.3,Ut+.315,Ut+.3395,-.64,-.42,at),st(-.6,.3,Ut+.315,Ut+.445,-.4395,-.415,at),st(-.6,.3,Ut+.315,Ut+.445,-.645,-.6205,at),st(.3005,.325,Ut+.4205,Ut+.445,-.64,-.42,l),st(.3005,.325,Ut+.315,Ut+.445,-.4395,-.415,l)];L("handle",1,It,dt),U.position.set(H,I+.9,0),U.userData={id:"rack",x:H,y:I+.9,z:0,W:1.66,H:2.2,d:1.06,parts:k};for(let ht of k)ht.position.y=-.9;u.add(U),Z.push(U)}let Ie=new C.Group,Sn=2.89-5.55*s-r/2-.28,Rn=2.89-4.4*s+r/2+.28;u.add(Ie);{let P=new C.Group;for(let H of fe)P.add(te(Vn(.066,Rn-Sn,h),(Sn+Rn)/2,Ce+H,Qt));Ie.add(P)}let sr=new C.Group;u.add(sr);let us=zl.map(fo),ai={motion:"#e2391a",product:"#1c45c9",cg:"#f59ab0",writing:"#e9dfc4",code:"#26262b",brand:"#f5b50f"};{let P=us[2].clone();P.scale.setScalar(.2),P.rotation.set(0,0,Mt/2),P.position.set(0,-1.285,0),At.add(P)}let Gn=0,zi=0,Kn=0,Qn=0,rr=0,ki=0,Vr=P=>{Fl||(Qn+=P,Kn-=P*.6)},Gr=(P,H)=>{if(Fl)return 0;let I=(H-rr)/P;rr=H;let q=Zs(I-ki,-3,3);return ki=I,Qn+=q*.35-(zi*38+Qn*1.7)*P,Kn-=Math.abs(q)*.18+(Gn*38+Kn*1.7)*P,zi=Zs(zi+Qn*P,-.28,.28),Gn+=Kn*P,Gn>.03&&(Gn=.03,Kn*=-.35),Gn<-.4&&(Gn=-.4,Kn=0),At.rotation.set(zi,.3,Gn),(Math.abs(Qn)+Math.abs(Kn))*P};yield;let oi=1.7,Mi=oi*9/16,bn=-.587,M=.152,X=new C.Group,tt=we("#0d1114",{roughness:.07,envMapIntensity:1.25,transparent:!0,opacity:.2,blending:C.CustomBlending,blendSrc:C.OneFactor,blendDst:C.OneMinusSrcAlphaFactor});{let H=z=>(z.position.y-=bn,z.position.z-=M,z),I=z=>(z.position.y+=.06,z),q=(z,Y,Dt)=>new C.Path(Qe(z,Y,Dt,C.Path).getPoints(10)),U=(z,Y,Dt,lt,St,Bt)=>{let Xt=Qe(z,Y,Dt);return Xt.holes.push(q(lt,St,Bt)),Xt},k=I(T(U(oi+.16,Mi+.16,.12,oi,Mi,.05),.128,.232,n({},void 0,1),.02)),L=I(T(Qe(oi+.01,Mi+.01,.055),.146,.206,tt,.008)),nt=I(T(U(oi+.035,Mi+.035,.065,oi+.002,Mi+.002,.05),.2325,.236,ve,.001));L.castShadow=nt.castShadow=!1,L.renderOrder=2.1;let rt=[[-.886,-.456],[.886,-.456],[-.886,.576],[.886,.576]];X.add(...[k,L,nt,...rt.map(([z,Y])=>O(z,Y,.233,.06,.024,.01)),...[-.56,.56].flatMap(z=>[st(z-.09,z+.09,bn-.004,-.473,M-.012,M+.03,Jt),te(Vn(.033,.18,Jt,"x"),z,bn,M)])].map(H)),X.position.set(0,bn,M),Oe.part("window",1,X,te(Vn(.013,1.5,Jt,"x"),0,bn,M),[-.7,-.42,.42,.7].map(z=>[st(z-.03,z+.03,bn-.03,bn+.03,z<.2?.089:.051,M+.022,K)]),st(-.75,-.37,bn-.045,bn+.045,.088,.1,K),st(.37,.75,bn-.045,bn+.045,.0505,.064,K),[-.56,.56].map(z=>G(.016,.0495,.127,at,z,.609)))}let et=(P,H)=>Z.find(I=>I.userData.id===P).userData.parts.find(I=>I.userData.key===H);for(let P of Z)for(let H of P.userData.parts)(H.userData.old||["sink","top","rack","deck"].includes(P.userData.id))&&ql(H);return us.forEach(ql),en&&u.traverse(P=>{if(!(!P.isMesh||P.userData.pre))if(e.includes(P.material)){P.renderOrder=1.1;let H=new C.Mesh(P.geometry,zv);H.renderOrder=1,H.userData.pre=1,d.pre=(d.pre||[]).concat([[P,H]])}else P.material.transparent&&P.renderOrder<2&&(P.renderOrder=1.9)}),d.pre?.forEach(([P,H])=>P.add(H)),{B:u,door:X,glass:tt,SW:oi,SH:Mi,HY:bn,HZ:M,wear:Fr,shuffle:go,bend:P=>{for(let H of e)H.thickness=P,H.attenuationDistance=Math.max(.02,2*P)},ior:P=>{for(let H of e)H.ior=P},disperse:P=>{for(let H of e)P>0!=H.dispersion>0&&(H.needsUpdate=!0),H.dispersion=P},mods:Z,deck:Oe,pile:sr,tapes:us,tubeG:Ie,charm:At,stickers:ne,frosts:e,milk:i,lampR:rn,deckGlow:ve,GLOW:ai,SLOT:qe,ORG:Mn,part:et,swing:Gr,nudge:Vr,...d}}window.ENGINE={THREE:C,V:De,lights:vu,machineSteps:_u,compact:Lf,makeTape:fo};})();
/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
