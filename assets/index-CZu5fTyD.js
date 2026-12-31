(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pu="170",h2=0,Kd=1,u2=2,Qp=1,d2=2,Di=3,fs=0,yn=1,fn=2,us=0,Mr=1,sn=2,Zd=3,Jd=4,f2=5,Cs=100,p2=101,m2=102,g2=103,_2=104,v2=200,x2=201,y2=202,M2=203,ch=204,hh=205,S2=206,w2=207,b2=208,E2=209,T2=210,A2=211,P2=212,C2=213,R2=214,uh=0,dh=1,fh=2,Cr=3,ph=4,mh=5,gh=6,_h=7,tm=0,L2=1,I2=2,Bi=0,D2=1,F2=2,U2=3,N2=4,k2=5,B2=6,O2=7,em=300,Rr=301,Lr=302,vh=303,xh=304,gl=306,yh=1e3,Ui=1001,Mh=1002,pn=1003,z2=1004,oa=1005,xn=1006,ql=1007,Ni=1008,_i=1009,nm=1010,im=1011,zo=1012,Cu=1013,zs=1014,Qn=1015,jr=1016,Ru=1017,Lu=1018,Ir=1020,sm=35902,rm=1021,om=1022,Ln=1023,am=1024,lm=1025,Sr=1026,Dr=1027,cm=1028,Iu=1029,hm=1030,Du=1031,Fu=1033,Xa=33776,qa=33777,Ya=33778,ja=33779,Sh=35840,wh=35841,bh=35842,Eh=35843,Th=36196,Ah=37492,Ph=37496,Ch=37808,Rh=37809,Lh=37810,Ih=37811,Dh=37812,Fh=37813,Uh=37814,Nh=37815,kh=37816,Bh=37817,Oh=37818,zh=37819,Gh=37820,Vh=37821,$a=36492,Hh=36494,Wh=36495,um=36283,Xh=36284,qh=36285,Yh=36286,G2=3200,V2=3201,H2=0,W2=1,as="",dn="srgb",$r="srgb-linear",_l="linear",pe="srgb",Ks=7680,Qd=519,X2=512,q2=513,Y2=514,dm=515,j2=516,$2=517,K2=518,Z2=519,tf=35044,J2=35048,Ze="300 es",ki=2e3,sl=2001;class Kr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ef=1234567;const Io=Math.PI/180,Go=180/Math.PI;function Zr(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[t&255]+tn[t>>8&255]+"-"+tn[t>>16&15|64]+tn[t>>24&255]+"-"+tn[e&63|128]+tn[e>>8&255]+"-"+tn[e>>16&255]+tn[e>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function Ke(n,t,e){return Math.max(t,Math.min(e,n))}function Uu(n,t){return(n%t+t)%t}function Q2(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function t_(n,t,e){return n!==t?(e-n)/(t-n):0}function Do(n,t,e){return(1-e)*n+e*t}function e_(n,t,e,i){return Do(n,t,1-Math.exp(-e*i))}function n_(n,t=1){return t-Math.abs(Uu(n,t*2)-t)}function i_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function s_(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function r_(n,t){return n+Math.floor(Math.random()*(t-n+1))}function o_(n,t){return n+Math.random()*(t-n)}function a_(n){return n*(.5-Math.random())}function l_(n){n!==void 0&&(ef=n);let t=ef+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function c_(n){return n*Io}function h_(n){return n*Go}function u_(n){return(n&n-1)===0&&n!==0}function d_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function f_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function p_(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),d=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*f,a*c);break;case"YXY":n.set(l*f,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*f,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function cn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const ei={DEG2RAD:Io,RAD2DEG:Go,generateUUID:Zr,clamp:Ke,euclideanModulo:Uu,mapLinear:Q2,inverseLerp:t_,lerp:Do,damp:e_,pingpong:n_,smoothstep:i_,smootherstep:s_,randInt:r_,randFloat:o_,randFloatSpread:a_,seededRandom:l_,degToRad:c_,radToDeg:h_,isPowerOfTwo:u_,ceilPowerOfTwo:d_,floorPowerOfTwo:f_,setQuaternionFromProperEuler:p_,normalize:cn,denormalize:gr};class Qt{constructor(t=0,e=0){Qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,s,r,o,a,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],m=s[0],_=s[3],p=s[6],w=s[1],x=s[4],v=s[7],R=s[2],y=s[5],E=s[8];return r[0]=o*m+a*w+l*R,r[3]=o*_+a*x+l*y,r[6]=o*p+a*v+l*E,r[1]=c*m+h*w+u*R,r[4]=c*_+h*x+u*y,r[7]=c*p+h*v+u*E,r[2]=d*m+f*w+g*R,r[5]=d*_+f*x+g*y,r[8]=d*p+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(s*c-h*i)*m,t[2]=(a*i-s*o)*m,t[3]=d*m,t[4]=(h*e-s*l)*m,t[5]=(s*r-a*e)*m,t[6]=f*m,t[7]=(i*l-c*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Yl.makeScale(t,e)),this}rotate(t){return this.premultiply(Yl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Yl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Yl=new jt;function fm(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function rl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function m_(){const n=rl("canvas");return n.style.display="block",n}const nf={};function Ao(n){n in nf||(nf[n]=!0,console.warn(n))}function g_(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function __(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function v_(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=wr(n.r),n.g=wr(n.g),n.b=wr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===as?_l:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const sf=[.64,.33,.3,.6,.15,.06],rf=[.2126,.7152,.0722],of=[.3127,.329],af=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lf=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[$r]:{primaries:sf,whitePoint:of,transfer:_l,toXYZ:af,fromXYZ:lf,luminanceCoefficients:rf,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:sf,whitePoint:of,transfer:pe,toXYZ:af,fromXYZ:lf,luminanceCoefficients:rf,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});let Zs;class x_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=rl("canvas")),Zs.width=t.width,Zs.height=t.height;const i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=rl("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let y_=0;class pm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=Zr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(jl(s[o].image)):r.push(jl(s[o]))}else r=jl(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function jl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?x_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let M_=0;class $e extends Kr{constructor(t=$e.DEFAULT_IMAGE,e=$e.DEFAULT_MAPPING,i=Ui,s=Ui,r=xn,o=Ni,a=Ln,l=_i,c=$e.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:M_++}),this.uuid=Zr(),this.name="",this.source=new pm(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==em)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yh:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Mh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yh:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Mh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=em;$e.DEFAULT_ANISOTROPY=1;class ye{constructor(t=0,e=0,i=0,s=1){ye.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],m=l[2],_=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-m)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+m)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,R=(p+1)/2,y=(h+d)/4,E=(u+m)/4,b=(g+_)/4;return x>v&&x>R?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=y/i,r=E/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=y/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=E/r,s=b/r),this.set(i,s,r,e),this}let w=Math.sqrt((_-g)*(_-g)+(u-m)*(u-m)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(_-g)/w,this.y=(u-m)/w,this.z=(d-h)/w,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S_ extends Kr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ye(0,0,t,e),this.scissorTest=!1,this.viewport=new ye(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new $e(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new pm(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends S_{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class mm extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class w_ extends $e{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yo{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],m=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=m;return}if(u!==m||l!==d||c!==f||h!==g){let _=1-a;const p=l*d+c*f+h*g+u*m,w=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),y=Math.atan2(R,p*w);_=Math.sin(_*y)/R,a=Math.sin(a*y)/R}const v=a*w;if(l=l*_+d*v,c=c*_+f*v,h=h*_+g*v,u=u*_+m*v,_===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-a*f,t[e+2]=c*g+h*f+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(i>a&&i>u){const f=2*Math.sqrt(1+i-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){const f=2*Math.sqrt(1+a-i-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ke(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cf.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ke(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const $l=new U,cf=new Yo;class jo{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),la.subVectors(this.max,go),Js.subVectors(t.a,go),Qs.subVectors(t.b,go),tr.subVectors(t.c,go),ji.subVectors(Qs,Js),$i.subVectors(tr,Qs),ys.subVectors(Js,tr);let e=[0,-ji.z,ji.y,0,-$i.z,$i.y,0,-ys.z,ys.y,ji.z,0,-ji.x,$i.z,0,-$i.x,ys.z,0,-ys.x,-ji.y,ji.x,0,-$i.y,$i.x,0,-ys.y,ys.x,0];return!Kl(e,Js,Qs,tr,la)||(e=[1,0,0,0,1,0,0,0,1],!Kl(e,Js,Qs,tr,la))?!1:(ca.crossVectors(ji,$i),e=[ca.x,ca.y,ca.z],Kl(e,Js,Qs,tr,la))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ti=[new U,new U,new U,new U,new U,new U,new U,new U],$n=new U,aa=new jo,Js=new U,Qs=new U,tr=new U,ji=new U,$i=new U,ys=new U,go=new U,la=new U,ca=new U,Ms=new U;function Kl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ms.fromArray(n,r);const a=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=t.dot(Ms),c=e.dot(Ms),h=i.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const b_=new jo,_o=new U,Zl=new U;class vl{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):b_.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const e=_o.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(Zl)),this.expandByPoint(_o.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ai=new U,Jl=new U,ha=new U,Ki=new U,Ql=new U,ua=new U,tc=new U;class xl{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jl.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),Ki.copy(this.origin).sub(Jl);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=Ki.dot(this.direction),l=-Ki.dot(ha),c=Ki.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const m=1/h;u*=m,d*=m,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Jl).addScaledVector(ha,d),f}intersectSphere(t,e){Ai.subVectors(t.center,this.origin);const i=Ai.dot(this.direction),s=Ai.dot(Ai)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,i,s,r){Ql.subVectors(e,t),ua.subVectors(i,t),tc.crossVectors(Ql,ua);let o=this.direction.dot(tc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ki.subVectors(this.origin,t);const l=a*this.direction.dot(ua.crossVectors(Ki,ua));if(l<0)return null;const c=a*this.direction.dot(Ql.cross(Ki));if(c<0||l+c>o)return null;const h=-a*Ki.dot(tc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,i,s,r,o,a,l,c,h,u,d,f,g,m,_){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,m,_)}set(t,e,i,s,r,o,a,l,c,h,u,d,f,g,m,_){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=m,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),o=1/er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-m*c,e[9]=-a*l,e[2]=m-d*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,m=c*u;e[0]=d+m*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=m+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,m=c*u;e[0]=d-m*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,m=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+m,e[1]=l*u,e[5]=m*c+d,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,f=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=m-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-m*u}else if(t.order==="XZY"){const d=o*l,f=o*c,g=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+m,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=m*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E_,t,T_)}lookAt(t,e,i){const s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Zi.crossVectors(i,wn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Zi.crossVectors(i,wn)),Zi.normalize(),da.crossVectors(wn,Zi),s[0]=Zi.x,s[4]=da.x,s[8]=wn.x,s[1]=Zi.y,s[5]=da.y,s[9]=wn.y,s[2]=Zi.z,s[6]=da.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],m=i[6],_=i[10],p=i[14],w=i[3],x=i[7],v=i[11],R=i[15],y=s[0],E=s[4],b=s[8],S=s[12],M=s[1],P=s[5],L=s[9],I=s[13],N=s[2],q=s[6],V=s[10],j=s[14],H=s[3],lt=s[7],ct=s[11],F=s[15];return r[0]=o*y+a*M+l*N+c*H,r[4]=o*E+a*P+l*q+c*lt,r[8]=o*b+a*L+l*V+c*ct,r[12]=o*S+a*I+l*j+c*F,r[1]=h*y+u*M+d*N+f*H,r[5]=h*E+u*P+d*q+f*lt,r[9]=h*b+u*L+d*V+f*ct,r[13]=h*S+u*I+d*j+f*F,r[2]=g*y+m*M+_*N+p*H,r[6]=g*E+m*P+_*q+p*lt,r[10]=g*b+m*L+_*V+p*ct,r[14]=g*S+m*I+_*j+p*F,r[3]=w*y+x*M+v*N+R*H,r[7]=w*E+x*P+v*q+R*lt,r[11]=w*b+x*L+v*V+R*ct,r[15]=w*S+x*I+v*j+R*F,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],m=t[7],_=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*a*d+i*c*d+s*a*f-i*l*f)+m*(+e*l*f-e*c*d+r*o*d-s*o*f+s*c*h-r*l*h)+_*(+e*c*u-e*a*f-r*o*u+i*o*f+r*a*h-i*c*h)+p*(-s*a*h-e*l*u+e*a*d+s*o*u-i*o*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],m=t[13],_=t[14],p=t[15],w=u*_*c-m*d*c+m*l*f-a*_*f-u*l*p+a*d*p,x=g*d*c-h*_*c-g*l*f+o*_*f+h*l*p-o*d*p,v=h*m*c-g*u*c+g*a*f-o*m*f-h*a*p+o*u*p,R=g*u*l-h*m*l-g*a*d+o*m*d+h*a*_-o*u*_,y=e*w+i*x+s*v+r*R;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/y;return t[0]=w*E,t[1]=(m*d*r-u*_*r-m*s*f+i*_*f+u*s*p-i*d*p)*E,t[2]=(a*_*r-m*l*r+m*s*c-i*_*c-a*s*p+i*l*p)*E,t[3]=(u*l*r-a*d*r-u*s*c+i*d*c+a*s*f-i*l*f)*E,t[4]=x*E,t[5]=(h*_*r-g*d*r+g*s*f-e*_*f-h*s*p+e*d*p)*E,t[6]=(g*l*r-o*_*r-g*s*c+e*_*c+o*s*p-e*l*p)*E,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*f+e*l*f)*E,t[8]=v*E,t[9]=(g*u*r-h*m*r-g*i*f+e*m*f+h*i*p-e*u*p)*E,t[10]=(o*m*r-g*a*r+g*i*c-e*m*c-o*i*p+e*a*p)*E,t[11]=(h*a*r-o*u*r-h*i*c+e*u*c+o*i*f-e*a*f)*E,t[12]=R*E,t[13]=(h*m*s-g*u*s+g*i*d-e*m*d-h*i*_+e*u*_)*E,t[14]=(g*a*s-o*m*s-g*i*l+e*m*l+o*i*_-e*a*_)*E,t[15]=(o*u*s-h*a*s+h*i*l-e*u*l-o*i*d+e*a*d)*E,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,m=o*h,_=o*u,p=a*u,w=l*c,x=l*h,v=l*u,R=i.x,y=i.y,E=i.z;return s[0]=(1-(m+p))*R,s[1]=(f+v)*R,s[2]=(g-x)*R,s[3]=0,s[4]=(f-v)*y,s[5]=(1-(d+p))*y,s[6]=(_+w)*y,s[7]=0,s[8]=(g+x)*E,s[9]=(_-w)*E,s[10]=(1-(d+m))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=er.set(s[0],s[1],s[2]).length();const o=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const c=1/r,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,e.setFromRotationMatrix(Kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ki){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s);let f,g;if(a===ki)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===sl)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ki){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(o-r),d=(e+t)*c,f=(i+s)*h;let g,m;if(a===ki)g=(o+r)*u,m=-2*u;else if(a===sl)g=r*u,m=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=m,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const er=new U,Kn=new ge,E_=new U(0,0,0),T_=new U(1,1,1),Zi=new U,da=new U,wn=new U,hf=new ge,uf=new Yo;class Gi{constructor(t=0,e=0,i=0,s=Gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uf.setFromEuler(this),this.setFromQuaternion(uf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gi.DEFAULT_ORDER="XYZ";class Nu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let A_=0;const df=new U,nr=new Yo,Pi=new ge,fa=new U,vo=new U,P_=new U,C_=new Yo,ff=new U(1,0,0),pf=new U(0,1,0),mf=new U(0,0,1),gf={type:"added"},R_={type:"removed"},ir={type:"childadded",child:null},ec={type:"childremoved",child:null};class mn extends Kr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=mn.DEFAULT_UP.clone();const t=new U,e=new Gi,i=new Yo,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new jt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=mn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(ff,t)}rotateY(t){return this.rotateOnAxis(pf,t)}rotateZ(t){return this.rotateOnAxis(mf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ff,t)}translateY(t){return this.translateOnAxis(pf,t)}translateZ(t){return this.translateOnAxis(mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fa.copy(t):fa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(vo,fa,this.up):Pi.lookAt(fa,vo,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Pi),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gf),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(R_),ec.child=t,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gf),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,t,P_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,C_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}mn.DEFAULT_UP=new U(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new U,Ci=new U,nc=new U,Ri=new U,sr=new U,rr=new U,_f=new U,ic=new U,sc=new U,rc=new U,oc=new ye,ac=new ye,lc=new ye;class Jn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Zn.subVectors(t,e),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Zn.subVectors(s,e),Ci.subVectors(i,e),nc.subVectors(t,e);const o=Zn.dot(Zn),a=Zn.dot(Ci),l=Zn.dot(nc),c=Ci.dot(Ci),h=Ci.dot(nc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ri.x),l.addScaledVector(o,Ri.y),l.addScaledVector(a,Ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,i),lc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,i,s){return Zn.subVectors(i,e),Ci.subVectors(t,e),Zn.cross(Ci).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zn.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),Zn.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Jn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Jn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Jn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Jn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Jn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;sr.subVectors(s,i),rr.subVectors(r,i),ic.subVectors(t,i);const l=sr.dot(ic),c=rr.dot(ic);if(l<=0&&c<=0)return e.copy(i);sc.subVectors(t,s);const h=sr.dot(sc),u=rr.dot(sc);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(i).addScaledVector(sr,o);rc.subVectors(t,r);const f=sr.dot(rc),g=rr.dot(rc);if(g>=0&&f<=g)return e.copy(r);const m=f*c-l*g;if(m<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(rr,a);const _=h*g-f*u;if(_<=0&&u-h>=0&&f-g>=0)return _f.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(_f,a);const p=1/(_+m+d);return o=m*p,a=d*p,e.copy(i).addScaledVector(sr,o).addScaledVector(rr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},pa={h:0,s:0,l:0};function cc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=Uu(t,1),e=Ke(e,0,1),i=Ke(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=cc(o,r,t+1/3),this.g=cc(o,r,t),this.b=cc(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){const i=gm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return ne.fromWorkingColorSpace(en.copy(this),t),Math.round(Ke(en.r*255,0,255))*65536+Math.round(Ke(en.g*255,0,255))*256+Math.round(Ke(en.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(en.copy(this),e);const i=en.r,s=en.g,r=en.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(en.copy(this),e),t.r=en.r,t.g=en.g,t.b=en.b,t}getStyle(t=dn){ne.fromWorkingColorSpace(en.copy(this),t);const e=en.r,i=en.g,s=en.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(pa);const i=Do(Ji.h,pa.h,e),s=Do(Ji.s,pa.s,e),r=Do(Ji.l,pa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new ie;ie.NAMES=gm;let L_=0;class $o extends Kr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Zr(),this.name="",this.blending=Mr,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==fs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ch&&(i.blendSrc=this.blendSrc),this.blendDst!==hh&&(i.blendDst=this.blendDst),this.blendEquation!==Cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Fo extends $o{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=tm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Fe=new U,ma=new Qt;class Vt{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=tf,this.updateRanges=[],this.gpuType=Qn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=gr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=cn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gr(e,this.array)),e}setX(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gr(e,this.array)),e}setY(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gr(e,this.array)),e}setW(t,e){return this.normalized&&(e=cn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=cn(e,this.array),i=cn(i,this.array),s=cn(s,this.array),r=cn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tf&&(t.usage=this.usage),t}}class _m extends Vt{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class vm extends Vt{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Wt extends Vt{constructor(t,e,i){super(new Float32Array(t),e,i)}}let I_=0;const zn=new ge,hc=new mn,or=new U,bn=new jo,xo=new jo,Xe=new U;class ue extends Kr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I_++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?vm:_m)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zn.makeRotationFromQuaternion(t),this.applyMatrix4(zn),this}rotateX(t){return zn.makeRotationX(t),this.applyMatrix4(zn),this}rotateY(t){return zn.makeRotationY(t),this.applyMatrix4(zn),this}rotateZ(t){return zn.makeRotationZ(t),this.applyMatrix4(zn),this}translate(t,e,i){return zn.makeTranslation(t,e,i),this.applyMatrix4(zn),this}scale(t,e,i){return zn.makeScale(t,e,i),this.applyMatrix4(zn),this}lookAt(t){return hc.lookAt(t),hc.updateMatrix(),this.applyMatrix4(hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(bn.min,xo.min),bn.expandByPoint(Xe),Xe.addVectors(bn.max,xo.max),bn.expandByPoint(Xe)):(bn.expandByPoint(xo.min),bn.expandByPoint(xo.max))}bn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(or.fromBufferAttribute(t,c),Xe.add(or)),s=Math.max(s,i.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let b=0;b<i.count;b++)a[b]=new U,l[b]=new U;const c=new U,h=new U,u=new U,d=new Qt,f=new Qt,g=new Qt,m=new U,_=new U;function p(b,S,M){c.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,M),d.fromBufferAttribute(r,b),f.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(P),_.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[b].add(m),a[S].add(m),a[M].add(m),l[b].add(_),l[S].add(_),l[M].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let b=0,S=w.length;b<S;++b){const M=w[b],P=M.start,L=M.count;for(let I=P,N=P+L;I<N;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const x=new U,v=new U,R=new U,y=new U;function E(b){R.fromBufferAttribute(s,b),y.copy(R);const S=a[b];x.copy(S),x.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(y,S);const P=v.dot(l[b])<0?-1:1;o.setXYZW(b,x.x,x.y,x.z,P)}for(let b=0,S=w.length;b<S;++b){const M=w[b],P=M.start,L=M.count;for(let I=P,N=P+L;I<N;I+=3)E(t.getX(I+0)),E(t.getX(I+1)),E(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Vt(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),m=t.getX(d+1),_=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,_),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let m=0,_=l.length;m<_;m++){a.isInterleavedBufferAttribute?f=l[m]*a.data.stride+a.offset:f=l[m]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ue,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vf=new ge,Ss=new xl,ga=new vl,xf=new U,_a=new U,va=new U,xa=new U,uc=new U,ya=new U,yf=new U,Ma=new U;class Be extends mn{constructor(t=new ue,e=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(uc.fromBufferAttribute(u,t),o?ya.addScaledVector(uc,h):ya.addScaledVector(uc.sub(e),h))}e.add(ya)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Ss.copy(t.ray).recast(t.near),!(ga.containsPoint(Ss.origin)===!1&&(Ss.intersectSphere(ga,xf)===null||Ss.origin.distanceToSquared(xf)>(t.far-t.near)**2))&&(vf.copy(r).invert(),Ss.copy(t.ray).applyMatrix4(vf),!(i.boundingBox!==null&&Ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ss)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){const _=d[g],p=o[_.materialIndex],w=Math.max(_.start,f.start),x=Math.min(a.count,Math.min(_.start+_.count,f.start+f.count));for(let v=w,R=x;v<R;v+=3){const y=a.getX(v),E=a.getX(v+1),b=a.getX(v+2);s=Sa(this,p,t,i,c,h,u,y,E,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),m=Math.min(a.count,f.start+f.count);for(let _=g,p=m;_<p;_+=3){const w=a.getX(_),x=a.getX(_+1),v=a.getX(_+2);s=Sa(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,m=d.length;g<m;g++){const _=d[g],p=o[_.materialIndex],w=Math.max(_.start,f.start),x=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let v=w,R=x;v<R;v+=3){const y=v,E=v+1,b=v+2;s=Sa(this,p,t,i,c,h,u,y,E,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let _=g,p=m;_<p;_+=3){const w=_,x=_+1,v=_+2;s=Sa(this,o,t,i,c,h,u,w,x,v),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}}function D_(n,t,e,i,s,r,o,a){let l;if(t.side===yn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===fs,a),l===null)return null;Ma.copy(a),Ma.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Ma);return c<e.near||c>e.far?null:{distance:c,point:Ma.clone(),object:n}}function Sa(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,_a),n.getVertexPosition(l,va),n.getVertexPosition(c,xa);const h=D_(n,t,e,i,_a,va,xa,yf);if(h){const u=new U;Jn.getBarycoord(yf,_a,va,xa,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,a,l,c,u,new Qt)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,a,l,c,u,new Qt)),o&&(h.normal=Jn.getInterpolatedAttribute(o,a,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new U,materialIndex:0};Jn.getNormal(_a,va,xa,d.normal),h.face=d,h.barycoord=u}return h}class Jr extends ue{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function g(m,_,p,w,x,v,R,y,E,b,S){const M=v/E,P=R/b,L=v/2,I=R/2,N=y/2,q=E+1,V=b+1;let j=0,H=0;const lt=new U;for(let ct=0;ct<V;ct++){const F=ct*P-I;for(let W=0;W<q;W++){const J=W*M-L;lt[m]=J*w,lt[_]=F*x,lt[p]=N,c.push(lt.x,lt.y,lt.z),lt[m]=0,lt[_]=0,lt[p]=y>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(W/E),u.push(1-ct/b),j+=1}}for(let ct=0;ct<b;ct++)for(let F=0;F<E;F++){const W=d+F+q*ct,J=d+F+q*(ct+1),k=d+(F+1)+q*(ct+1),z=d+(F+1)+q*ct;l.push(W,J,z),l.push(J,k,z),H+=6}a.addGroup(f,H,S),f+=H,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function hn(n){const t={};for(let e=0;e<n.length;e++){const i=Fr(n[e]);for(const s in i)t[s]=i[s]}return t}function F_(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xm(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const U_={clone:Fr,merge:hn};var N_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,k_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fe extends $o{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=N_,this.fragmentShader=k_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fr(t.uniforms),this.uniformsGroups=F_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ym extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new U,Mf=new Qt,Sf=new Qt;class Cn extends ym{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Mf,Sf),e.subVectors(Sf,Mf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Io*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,lr=1;class B_ extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Cn(ar,lr,t,e);s.layers=this.layers,this.add(s);const r=new Cn(ar,lr,t,e);r.layers=this.layers,this.add(r);const o=new Cn(ar,lr,t,e);o.layers=this.layers,this.add(o);const a=new Cn(ar,lr,t,e);a.layers=this.layers,this.add(a);const l=new Cn(ar,lr,t,e);l.layers=this.layers,this.add(l);const c=new Cn(ar,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=m,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Mm extends $e{constructor(t,e,i,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Rr,super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class O_ extends ps{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Mm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:Fr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:us});r.uniforms.tEquirect.value=e;const o=new Be(s,r),a=e.minFilter;return e.minFilter===Ni&&(e.minFilter=xn),new B_(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const dc=new U,z_=new U,G_=new jt;class rs{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=dc.subVectors(i,e).cross(z_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(dc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||G_.getNormalMatrix(t),s=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ws=new vl,wa=new U;class Sm{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ki){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],m=s[10],_=s[11],p=s[12],w=s[13],x=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,_-f,v-p).normalize(),i[1].setComponents(l+r,d+c,_+f,v+p).normalize(),i[2].setComponents(l+o,d+h,_+g,v+w).normalize(),i[3].setComponents(l-o,d-h,_-g,v-w).normalize(),i[4].setComponents(l-a,d-u,_-m,v-x).normalize(),e===ki)i[5].setComponents(l+a,d+u,_+m,v+x).normalize();else if(e===sl)i[5].setComponents(a,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function wm(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function V_(n){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,a),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],m=u[f];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++d,u[d]=m)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const m=u[f];n.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class ms extends ue{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,f=[],g=[],m=[],_=[];for(let p=0;p<h;p++){const w=p*d-o;for(let x=0;x<c;x++){const v=x*u-r;g.push(v,-w,0),m.push(0,0,1),_.push(x/a),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<a;w++){const x=w+c*p,v=w+c*(p+1),R=w+1+c*(p+1),y=w+1+c*p;f.push(x,v,y),f.push(v,R,y)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}var H_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W_=`#ifdef USE_ALPHAHASH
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
#endif`,X_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,j_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$_=`#ifdef USE_AOMAP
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
#endif`,K_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,J_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nv=`#ifdef USE_IRIDESCENCE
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
#endif`,iv=`#ifdef USE_BUMPMAP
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dv=`#define PI 3.141592653589793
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
} // validated`,fv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pv=`vec3 transformedNormal = objectNormal;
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
#endif`,mv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",yv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fv=`uniform bool receiveShadow;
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
#endif`,Uv=`#ifdef USE_ENVMAP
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,kv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zv=`PhysicalMaterial material;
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
#endif`,Gv=`struct PhysicalMaterial {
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
}`,Vv=`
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$v=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s3=`#ifdef USE_MORPHTARGETS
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
#endif`,r3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u3=`#ifdef USE_NORMALMAP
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
#endif`,d3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A3=`float getShadowMask() {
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
}`,P3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C3=`#ifdef USE_SKINNING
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
#endif`,R3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,I3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N3=`#ifdef USE_TRANSMISSION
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
#endif`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const V3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H3=`uniform sampler2D t2D;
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
}`,W3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j3=`#include <common>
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
}`,$3=`#if DEPTH_PACKING == 3200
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
}`,K3=`#define DISTANCE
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
}`,Z3=`#define DISTANCE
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
}`,J3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`uniform float scale;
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#include <common>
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
}`,ix=`uniform vec3 diffuse;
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
}`,sx=`#define LAMBERT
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
}`,rx=`#define LAMBERT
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
}`,ox=`#define MATCAP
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
}`,ax=`#define MATCAP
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
}`,lx=`#define NORMAL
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
}`,cx=`#define NORMAL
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
}`,hx=`#define PHONG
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
}`,ux=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,fx=`#define STANDARD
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
}`,px=`#define TOON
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
}`,mx=`#define TOON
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
}`,gx=`uniform float size;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,xx=`uniform vec3 color;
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
}`,yx=`uniform float rotation;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:H_,alphahash_pars_fragment:W_,alphamap_fragment:X_,alphamap_pars_fragment:q_,alphatest_fragment:Y_,alphatest_pars_fragment:j_,aomap_fragment:$_,aomap_pars_fragment:K_,batching_pars_vertex:Z_,batching_vertex:J_,begin_vertex:Q_,beginnormal_vertex:tv,bsdfs:ev,iridescence_fragment:nv,bumpmap_pars_fragment:iv,clipping_planes_fragment:sv,clipping_planes_pars_fragment:rv,clipping_planes_pars_vertex:ov,clipping_planes_vertex:av,color_fragment:lv,color_pars_fragment:cv,color_pars_vertex:hv,color_vertex:uv,common:dv,cube_uv_reflection_fragment:fv,defaultnormal_vertex:pv,displacementmap_pars_vertex:mv,displacementmap_vertex:gv,emissivemap_fragment:_v,emissivemap_pars_fragment:vv,colorspace_fragment:xv,colorspace_pars_fragment:yv,envmap_fragment:Mv,envmap_common_pars_fragment:Sv,envmap_pars_fragment:wv,envmap_pars_vertex:bv,envmap_physical_pars_fragment:Uv,envmap_vertex:Ev,fog_vertex:Tv,fog_pars_vertex:Av,fog_fragment:Pv,fog_pars_fragment:Cv,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Iv,lights_lambert_pars_fragment:Dv,lights_pars_begin:Fv,lights_toon_fragment:Nv,lights_toon_pars_fragment:kv,lights_phong_fragment:Bv,lights_phong_pars_fragment:Ov,lights_physical_fragment:zv,lights_physical_pars_fragment:Gv,lights_fragment_begin:Vv,lights_fragment_maps:Hv,lights_fragment_end:Wv,logdepthbuf_fragment:Xv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Yv,logdepthbuf_vertex:jv,map_fragment:$v,map_pars_fragment:Kv,map_particle_fragment:Zv,map_particle_pars_fragment:Jv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:t3,morphinstance_vertex:e3,morphcolor_vertex:n3,morphnormal_vertex:i3,morphtarget_pars_vertex:s3,morphtarget_vertex:r3,normal_fragment_begin:o3,normal_fragment_maps:a3,normal_pars_fragment:l3,normal_pars_vertex:c3,normal_vertex:h3,normalmap_pars_fragment:u3,clearcoat_normal_fragment_begin:d3,clearcoat_normal_fragment_maps:f3,clearcoat_pars_fragment:p3,iridescence_pars_fragment:m3,opaque_fragment:g3,packing:_3,premultiplied_alpha_fragment:v3,project_vertex:x3,dithering_fragment:y3,dithering_pars_fragment:M3,roughnessmap_fragment:S3,roughnessmap_pars_fragment:w3,shadowmap_pars_fragment:b3,shadowmap_pars_vertex:E3,shadowmap_vertex:T3,shadowmask_pars_fragment:A3,skinbase_vertex:P3,skinning_pars_vertex:C3,skinning_vertex:R3,skinnormal_vertex:L3,specularmap_fragment:I3,specularmap_pars_fragment:D3,tonemapping_fragment:F3,tonemapping_pars_fragment:U3,transmission_fragment:N3,transmission_pars_fragment:k3,uv_pars_fragment:B3,uv_pars_vertex:O3,uv_vertex:z3,worldpos_vertex:G3,background_vert:V3,background_frag:H3,backgroundCube_vert:W3,backgroundCube_frag:X3,cube_vert:q3,cube_frag:Y3,depth_vert:j3,depth_frag:$3,distanceRGBA_vert:K3,distanceRGBA_frag:Z3,equirect_vert:J3,equirect_frag:Q3,linedashed_vert:tx,linedashed_frag:ex,meshbasic_vert:nx,meshbasic_frag:ix,meshlambert_vert:sx,meshlambert_frag:rx,meshmatcap_vert:ox,meshmatcap_frag:ax,meshnormal_vert:lx,meshnormal_frag:cx,meshphong_vert:hx,meshphong_frag:ux,meshphysical_vert:dx,meshphysical_frag:fx,meshtoon_vert:px,meshtoon_frag:mx,points_vert:gx,points_frag:_x,shadow_vert:vx,shadow_frag:xx,sprite_vert:yx,sprite_frag:Mx},yt={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},fi={basic:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:hn([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:hn([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:hn([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:hn([yt.points,yt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:hn([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:hn([yt.common,yt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:hn([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:hn([yt.sprite,yt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:hn([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:hn([yt.lights,yt.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};fi.physical={uniforms:hn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const ba={r:0,b:0,g:0},bs=new Gi,Sx=new ge;function wx(n,t,e,i,s,r,o){const a=new ie(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(w){let x=w.isScene===!0?w.background:null;return x&&x.isTexture&&(x=(w.backgroundBlurriness>0?e:t).get(x)),x}function m(w){let x=!1;const v=g(w);v===null?p(a,l):v&&v.isColor&&(p(v,1),x=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(w,x){const v=g(x);v&&(v.isCubeTexture||v.mapping===gl)?(h===void 0&&(h=new Be(new Jr(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:Fr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,y,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bs.copy(x.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(bs)),h.material.toneMapped=ne.getTransfer(v.colorSpace)!==pe,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Be(new ms(2,2),new fe({name:"BackgroundMaterial",uniforms:Fr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=ne.getTransfer(v.colorSpace)!==pe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,x){w.getRGB(ba,xm(n)),i.buffers.color.setClear(ba.r,ba.g,ba.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(w,x=1){a.set(w),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:m,addToRenderList:_}}function bx(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,o=!1;function a(M,P,L,I,N){let q=!1;const V=u(I,L,P);r!==V&&(r=V,c(r.object)),q=f(M,I,L,N),q&&g(M,I,L,N),N!==null&&t.update(N,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,v(M,P,L,I),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function u(M,P,L){const I=L.wireframe===!0;let N=i[M.id];N===void 0&&(N={},i[M.id]=N);let q=N[P.id];q===void 0&&(q={},N[P.id]=q);let V=q[I];return V===void 0&&(V=d(l()),q[I]=V),V}function d(M){const P=[],L=[],I=[];for(let N=0;N<e;N++)P[N]=0,L[N]=0,I[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:M,attributes:{},index:null}}function f(M,P,L,I){const N=r.attributes,q=P.attributes;let V=0;const j=L.getAttributes();for(const H in j)if(j[H].location>=0){const ct=N[H];let F=q[H];if(F===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),ct===void 0||ct.attribute!==F||F&&ct.data!==F.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function g(M,P,L,I){const N={},q=P.attributes;let V=0;const j=L.getAttributes();for(const H in j)if(j[H].location>=0){let ct=q[H];ct===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ct=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ct=M.instanceColor));const F={};F.attribute=ct,ct&&ct.data&&(F.data=ct.data),N[H]=F,V++}r.attributes=N,r.attributesNum=V,r.index=I}function m(){const M=r.newAttributes;for(let P=0,L=M.length;P<L;P++)M[P]=0}function _(M){p(M,0)}function p(M,P){const L=r.newAttributes,I=r.enabledAttributes,N=r.attributeDivisors;L[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),N[M]!==P&&(n.vertexAttribDivisor(M,P),N[M]=P)}function w(){const M=r.newAttributes,P=r.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==M[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function x(M,P,L,I,N,q,V){V===!0?n.vertexAttribIPointer(M,P,L,N,q):n.vertexAttribPointer(M,P,L,I,N,q)}function v(M,P,L,I){m();const N=I.attributes,q=L.getAttributes(),V=P.defaultAttributeValues;for(const j in q){const H=q[j];if(H.location>=0){let lt=N[j];if(lt===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),lt!==void 0){const ct=lt.normalized,F=lt.itemSize,W=t.get(lt);if(W===void 0)continue;const J=W.buffer,k=W.type,z=W.bytesPerElement,Y=k===n.INT||k===n.UNSIGNED_INT||lt.gpuType===Cu;if(lt.isInterleavedBufferAttribute){const Q=lt.data,nt=Q.stride,Z=lt.offset;if(Q.isInstancedInterleavedBuffer){for(let ot=0;ot<H.locationSize;ot++)p(H.location+ot,Q.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ot=0;ot<H.locationSize;ot++)_(H.location+ot);n.bindBuffer(n.ARRAY_BUFFER,J);for(let ot=0;ot<H.locationSize;ot++)x(H.location+ot,F/H.locationSize,k,ct,nt*z,(Z+F/H.locationSize*ot)*z,Y)}else{if(lt.isInstancedBufferAttribute){for(let Q=0;Q<H.locationSize;Q++)p(H.location+Q,lt.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Q=0;Q<H.locationSize;Q++)_(H.location+Q);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Q=0;Q<H.locationSize;Q++)x(H.location+Q,F/H.locationSize,k,ct,F*z,F/H.locationSize*Q*z,Y)}}else if(V!==void 0){const ct=V[j];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(H.location,ct);break;case 3:n.vertexAttrib3fv(H.location,ct);break;case 4:n.vertexAttrib4fv(H.location,ct);break;default:n.vertexAttrib1fv(H.location,ct)}}}}w()}function R(){b();for(const M in i){const P=i[M];for(const L in P){const I=P[L];for(const N in I)h(I[N].object),delete I[N];delete P[L]}delete i[M]}}function y(M){if(i[M.id]===void 0)return;const P=i[M.id];for(const L in P){const I=P[L];for(const N in I)h(I[N].object),delete I[N];delete P[L]}delete i[M.id]}function E(M){for(const P in i){const L=i[P];if(L[M.id]===void 0)continue;const I=L[M.id];for(const N in I)h(I[N].object),delete I[N];delete L[M.id]}}function b(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:b,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfProgram:E,initAttributes:m,enableAttribute:_,disableUnusedAttributes:w}}function Ex(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function o(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*d[m];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ln&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const b=E===jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==_i&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Qn&&!b)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:w,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:y}}function Ax(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new rs,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,m=u.clipIntersection,_=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!_)r?h(null):c();else{const w=r?0:i,x=w*4;let v=p.clippingState||null;l.value=v,v=h(g,d,x,f);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const m=u!==null?u.length:0;let _=null;if(m!==0){if(_=l.value,g!==!0||_===null){const p=f+m*4,w=d.matrixWorldInverse;a.getNormalMatrix(w),(_===null||_.length<p)&&(_=new Float32Array(p));for(let x=0,v=f;x!==m;++x,v+=4)o.copy(u[x]).applyMatrix4(w,a),o.normal.toArray(_,v),_[v+3]=o.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,_}}function Px(n){let t=new WeakMap;function e(o,a){return a===vh?o.mapping=Rr:a===xh&&(o.mapping=Lr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===vh||a===xh)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new O_(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class bm extends ym{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const xr=4,wf=[.125,.215,.35,.446,.526,.582],Rs=20,fc=new bm,bf=new ie;let pc=null,mc=0,gc=0,_c=!1;const As=(1+Math.sqrt(5))/2,cr=1/As,Ef=[new U(-As,cr,0),new U(As,cr,0),new U(-cr,0,As),new U(cr,0,As),new U(0,As,-cr),new U(0,As,cr),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Tf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(pc,mc,gc),this._renderer.xr.enabled=_c,t.scissorTest=!1,Ea(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Rr||t.mapping===Lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),pc=this._renderer.getRenderTarget(),mc=this._renderer.getActiveCubeFace(),gc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:jr,format:Ln,colorSpace:$r,depthBuffer:!1},s=Af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cx(r)),this._blurMaterial=Rx(r,t,e)}return s}_compileMaterial(t){const e=new Be(this._lodPlanes[0],t);this._renderer.compile(e,fc)}_sceneToCubeUV(t,e,i,s){const a=new Cn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(bf),h.toneMapping=Bi,h.autoClear=!1;const f=new Fo({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),g=new Be(new Jr,f);let m=!1;const _=t.background;_?_.isColor&&(f.color.copy(_),t.background=null,m=!0):(f.color.copy(bf),m=!0);for(let p=0;p<6;p++){const w=p%3;w===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):w===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ea(s,w*x,p>2?x:0,x,x),h.setRenderTarget(s),m&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=_}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Rr||t.mapping===Lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Be(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ea(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,fc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ef[(s-r-1)%Ef.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Be(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Rs-1),m=r/g,_=isFinite(r)?1+Math.floor(h*m):Rs;_>Rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Rs}`);const p=[];let w=0;for(let E=0;E<Rs;++E){const b=E/m,S=Math.exp(-b*b/2);p.push(S),E===0?w+=S:E<_&&(w+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/w;d.envMap.value=t.texture,d.samples.value=_,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-i;const v=this._sizeLods[s],R=3*v*(s>x-xr?s-x+xr:0),y=4*(this._cubeSize-v);Ea(e,R,y,3*v,2*v),l.setRenderTarget(e),l.render(u,fc)}}function Cx(n){const t=[],e=[],i=[];let s=n;const r=n-xr+1+wf.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-xr?l=wf[o-n+xr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,m=3,_=2,p=1,w=new Float32Array(m*g*f),x=new Float32Array(_*g*f),v=new Float32Array(p*g*f);for(let y=0;y<f;y++){const E=y%3*2/3-1,b=y>2?0:-1,S=[E,b,0,E+2/3,b,0,E+2/3,b+1,0,E,b,0,E+2/3,b+1,0,E,b+1,0];w.set(S,m*g*y),x.set(d,_*g*y);const M=[y,y,y,y,y,y];v.set(M,p*g*y)}const R=new ue;R.setAttribute("position",new Vt(w,m)),R.setAttribute("uv",new Vt(x,_)),R.setAttribute("faceIndex",new Vt(v,p)),t.push(R),s>xr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Af(n,t,e){const i=new ps(n,t,e);return i.texture.mapping=gl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ea(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rx(n,t,e){const i=new Float32Array(Rs),s=new U(0,1,0);return new fe({name:"SphericalGaussianBlur",defines:{n:Rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ku(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Pf(){return new fe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ku(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Cf(){return new fe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ku(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function ku(){return`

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
	`}function Lx(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===vh||l===xh,h=l===Rr||l===Lr;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Tf(n)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Tf(n)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Ix(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Ao("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Dx(n,t,e,i){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const m=d.morphAttributes[g];for(let _=0,p=m.length;_<p;_++)t.remove(m[_])}d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const m=f[g];for(let _=0,p=m.length;_<p;_++)t.update(m[_],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let m=0;if(f!==null){const w=f.array;m=f.version;for(let x=0,v=w.length;x<v;x+=3){const R=w[x+0],y=w[x+1],E=w[x+2];d.push(R,y,y,E,E,R)}}else if(g!==void 0){const w=g.array;m=g.version;for(let x=0,v=w.length/3-1;x<v;x+=3){const R=x+0,y=x+1,E=x+2;d.push(R,y,y,E,E,R)}}else return;const _=new(fm(d)?vm:_m)(d,1);_.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,_)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Fx(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*o,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let _=0;for(let p=0;p<g;p++)_+=f[p];e.update(_,i,1)}function u(d,f,g,m){if(g===0)return;const _=t.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],m[p]);else{_.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,m,0,g);let p=0;for(let w=0;w<g;w++)p+=f[w]*m[w];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ux(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Nx(n,t,e){const i=new WeakMap,s=new ye;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==u){let M=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let R=a.attributes.position.count*v,y=1;R>t.maxTextureSize&&(y=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const E=new Float32Array(R*y*4*u),b=new mm(E,R,y,u);b.type=Qn,b.needsUpdate=!0;const S=v*4;for(let P=0;P<u;P++){const L=p[P],I=w[P],N=x[P],q=R*y*4*P;for(let V=0;V<L.count;V++){const j=V*S;g===!0&&(s.fromBufferAttribute(L,V),E[q+j+0]=s.x,E[q+j+1]=s.y,E[q+j+2]=s.z,E[q+j+3]=0),m===!0&&(s.fromBufferAttribute(I,V),E[q+j+4]=s.x,E[q+j+5]=s.y,E[q+j+6]=s.z,E[q+j+7]=0),_===!0&&(s.fromBufferAttribute(N,V),E[q+j+8]=s.x,E[q+j+9]=s.y,E[q+j+10]=s.z,E[q+j+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:b,size:new Qt(R,y)},i.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const m=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function kx(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class Em extends $e{constructor(t,e,i,s,r,o,a,l,c,h=Sr){if(h!==Sr&&h!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Sr&&(i=zs),i===void 0&&h===Dr&&(i=Ir),super(null,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=l!==void 0?l:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Tm=new $e,Rf=new Em(1,1),Am=new mm,Pm=new w_,Cm=new Mm,Lf=[],If=[],Df=new Float32Array(16),Ff=new Float32Array(9),Uf=new Float32Array(4);function Qr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ve(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function He(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yl(n,t){let e=If[t];e===void 0&&(e=new Int32Array(t),If[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Bx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ox(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2fv(this.addr,t),He(e,t)}}function zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;n.uniform3fv(this.addr,t),He(e,t)}}function Gx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4fv(this.addr,t),He(e,t)}}function Vx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),He(e,i)}}function Hx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),He(e,i)}}function Wx(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ve(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(Ve(e,i))return;Df.set(i),n.uniformMatrix4fv(this.addr,!1,Df),He(e,i)}}function Xx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function qx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2iv(this.addr,t),He(e,t)}}function Yx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3iv(this.addr,t),He(e,t)}}function jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4iv(this.addr,t),He(e,t)}}function $x(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Kx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;n.uniform2uiv(this.addr,t),He(e,t)}}function Zx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;n.uniform3uiv(this.addr,t),He(e,t)}}function Jx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;n.uniform4uiv(this.addr,t),He(e,t)}}function Qx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Rf.compareFunction=dm,r=Rf):r=Tm,e.setTexture2D(t||r,s)}function ty(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Pm,s)}function ey(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Cm,s)}function ny(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Am,s)}function iy(n){switch(n){case 5126:return Bx;case 35664:return Ox;case 35665:return zx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return Xx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return jx;case 5125:return $x;case 36294:return Kx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Qx;case 35679:case 36299:case 36307:return ty;case 35680:case 36300:case 36308:case 36293:return ey;case 36289:case 36303:case 36311:case 36292:return ny}}function sy(n,t){n.uniform1fv(this.addr,t)}function ry(n,t){const e=Qr(t,this.size,2);n.uniform2fv(this.addr,e)}function oy(n,t){const e=Qr(t,this.size,3);n.uniform3fv(this.addr,e)}function ay(n,t){const e=Qr(t,this.size,4);n.uniform4fv(this.addr,e)}function ly(n,t){const e=Qr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cy(n,t){const e=Qr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hy(n,t){const e=Qr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function uy(n,t){n.uniform1iv(this.addr,t)}function dy(n,t){n.uniform2iv(this.addr,t)}function fy(n,t){n.uniform3iv(this.addr,t)}function py(n,t){n.uniform4iv(this.addr,t)}function my(n,t){n.uniform1uiv(this.addr,t)}function gy(n,t){n.uniform2uiv(this.addr,t)}function _y(n,t){n.uniform3uiv(this.addr,t)}function vy(n,t){n.uniform4uiv(this.addr,t)}function xy(n,t,e){const i=this.cache,s=t.length,r=yl(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Tm,r[o])}function yy(n,t,e){const i=this.cache,s=t.length,r=yl(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pm,r[o])}function My(n,t,e){const i=this.cache,s=t.length,r=yl(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cm,r[o])}function Sy(n,t,e){const i=this.cache,s=t.length,r=yl(e,s);Ve(i,r)||(n.uniform1iv(this.addr,r),He(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Am,r[o])}function wy(n){switch(n){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return ly;case 35675:return cy;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return _y;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return My;case 36289:case 36303:case 36311:case 36292:return Sy}}class by{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=iy(e.type)}}class Ey{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wy(e.type)}}class Ty{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const vc=/(\w+)(\])?(\[|\.)?/g;function Nf(n,t){n.seq.push(t),n.map[t.id]=t}function Ay(n,t,e){const i=n.name,s=i.length;for(vc.lastIndex=0;;){const r=vc.exec(i),o=vc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Nf(e,c===void 0?new by(a,n,t):new Ey(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Ty(a),Nf(e,u)),e=u}}}class Ka{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ay(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function kf(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Py=37297;let Cy=0;function Ry(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const Bf=new jt;function Ly(n){ne._getMatrix(Bf,ne.workingColorSpace,n);const t=`mat3( ${Bf.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case _l:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Of(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ry(n.getShaderSource(t),o)}else return s}function Iy(n,t){const e=Ly(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Dy(n,t){let e;switch(t){case D2:e="Linear";break;case F2:e="Reinhard";break;case U2:e="Cineon";break;case N2:e="ACESFilmic";break;case B2:e="AgX";break;case O2:e="Neutral";break;case k2:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ta=new U;function Fy(){ne.getLuminanceCoefficients(Ta);const n=Ta.x.toFixed(4),t=Ta.y.toFixed(4),e=Ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function Ny(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ky(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Po(n){return n!==""}function zf(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const By=/^[ \t]*#include +<([\w\d./]+)>/gm;function jh(n){return n.replace(By,zy)}const Oy=new Map;function zy(n,t){let e=Zt[t];if(e===void 0){const i=Oy.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jh(e)}const Gy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vf(n){return n.replace(Gy,Vy)}function Vy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Hy(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qp?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===d2?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Di&&(t="SHADOWMAP_TYPE_VSM"),t}function Wy(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Rr:case Lr:t="ENVMAP_TYPE_CUBE";break;case gl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xy(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Lr:t="ENVMAP_MODE_REFRACTION";break}return t}function qy(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case tm:t="ENVMAP_BLENDING_MULTIPLY";break;case L2:t="ENVMAP_BLENDING_MIX";break;case I2:t="ENVMAP_BLENDING_ADD";break}return t}function Yy(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function jy(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Hy(e),c=Wy(e),h=Xy(e),u=qy(e),d=Yy(e),f=Uy(e),g=Ny(r),m=s.createProgram();let _,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Po).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(_=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[Hf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Bi?Dy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Iy("linearToOutputTexel",e.outputColorSpace),Fy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),o=jh(o),o=zf(o,e),o=Gf(o,e),a=jh(a),a=zf(a,e),a=Gf(a,e),o=Vf(o),a=Vf(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Ze?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ze?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=w+_+o,v=w+p+a,R=kf(s,s.VERTEX_SHADER,x),y=kf(s,s.FRAGMENT_SHADER,v);s.attachShader(m,R),s.attachShader(m,y),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(P){if(n.debug.checkShaderErrors){const L=s.getProgramInfoLog(m).trim(),I=s.getShaderInfoLog(R).trim(),N=s.getShaderInfoLog(y).trim();let q=!0,V=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,R,y);else{const j=Of(s,R,"vertex"),H=Of(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+j+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||N==="")&&(V=!1);V&&(P.diagnostics={runnable:q,programLog:L,vertexShader:{log:I,prefix:_},fragmentShader:{log:N,prefix:p}})}s.deleteShader(R),s.deleteShader(y),b=new Ka(s,m),S=ky(s,m)}let b;this.getUniforms=function(){return b===void 0&&E(this),b};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(m,Py)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Cy++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=R,this.fragmentShader=y,this}let $y=0;class Ky{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Zy(t),e.set(t,i)),i}}class Zy{constructor(t){this.id=$y++,this.code=t,this.usedTimes=0}}function Jy(n,t,e,i,s,r,o){const a=new Nu,l=new Ky,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function _(S,M,P,L,I){const N=L.fog,q=I.geometry,V=S.isMeshStandardMaterial?L.environment:null,j=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),H=j&&j.mapping===gl?j.image.height:null,lt=g[S.type];S.precision!==null&&(f=s.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const ct=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,F=ct!==void 0?ct.length:0;let W=0;q.morphAttributes.position!==void 0&&(W=1),q.morphAttributes.normal!==void 0&&(W=2),q.morphAttributes.color!==void 0&&(W=3);let J,k,z,Y;if(lt){const de=fi[lt];J=de.vertexShader,k=de.fragmentShader}else J=S.vertexShader,k=S.fragmentShader,l.update(S),z=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);const Q=n.getRenderTarget(),nt=n.state.buffers.depth.getReversed(),Z=I.isInstancedMesh===!0,ot=I.isBatchedMesh===!0,ht=!!S.map,ut=!!S.matcap,xt=!!j,D=!!S.aoMap,Mt=!!S.lightMap,dt=!!S.bumpMap,gt=!!S.normalMap,pt=!!S.displacementMap,ft=!!S.emissiveMap,it=!!S.metalnessMap,C=!!S.roughnessMap,T=S.anisotropy>0,X=S.clearcoat>0,st=S.dispersion>0,rt=S.iridescence>0,et=S.sheen>0,Ct=S.transmission>0,vt=T&&!!S.anisotropyMap,St=X&&!!S.clearcoatMap,$t=X&&!!S.clearcoatNormalMap,mt=X&&!!S.clearcoatRoughnessMap,At=rt&&!!S.iridescenceMap,zt=rt&&!!S.iridescenceThicknessMap,Gt=et&&!!S.sheenColorMap,Rt=et&&!!S.sheenRoughnessMap,te=!!S.specularMap,Kt=!!S.specularColorMap,ve=!!S.specularIntensityMap,B=Ct&&!!S.transmissionMap,wt=Ct&&!!S.thicknessMap,tt=!!S.gradientMap,at=!!S.alphaMap,Tt=S.alphaTest>0,bt=!!S.alphaHash,qt=!!S.extensions;let Re=Bi;S.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Re=n.toneMapping);const Qe={shaderID:lt,shaderType:S.type,shaderName:S.name,vertexShader:J,fragmentShader:k,defines:S.defines,customVertexShaderID:z,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ot,batchingColor:ot&&I._colorsTexture!==null,instancing:Z,instancingColor:Z&&I.instanceColor!==null,instancingMorph:Z&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Q===null?n.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$r,alphaToCoverage:!!S.alphaToCoverage,map:ht,matcap:ut,envMap:xt,envMapMode:xt&&j.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Mt,bumpMap:dt,normalMap:gt,displacementMap:d&&pt,emissiveMap:ft,normalMapObjectSpace:gt&&S.normalMapType===W2,normalMapTangentSpace:gt&&S.normalMapType===H2,metalnessMap:it,roughnessMap:C,anisotropy:T,anisotropyMap:vt,clearcoat:X,clearcoatMap:St,clearcoatNormalMap:$t,clearcoatRoughnessMap:mt,dispersion:st,iridescence:rt,iridescenceMap:At,iridescenceThicknessMap:zt,sheen:et,sheenColorMap:Gt,sheenRoughnessMap:Rt,specularMap:te,specularColorMap:Kt,specularIntensityMap:ve,transmission:Ct,transmissionMap:B,thicknessMap:wt,gradientMap:tt,opaque:S.transparent===!1&&S.blending===Mr&&S.alphaToCoverage===!1,alphaMap:at,alphaTest:Tt,alphaHash:bt,combine:S.combine,mapUv:ht&&m(S.map.channel),aoMapUv:D&&m(S.aoMap.channel),lightMapUv:Mt&&m(S.lightMap.channel),bumpMapUv:dt&&m(S.bumpMap.channel),normalMapUv:gt&&m(S.normalMap.channel),displacementMapUv:pt&&m(S.displacementMap.channel),emissiveMapUv:ft&&m(S.emissiveMap.channel),metalnessMapUv:it&&m(S.metalnessMap.channel),roughnessMapUv:C&&m(S.roughnessMap.channel),anisotropyMapUv:vt&&m(S.anisotropyMap.channel),clearcoatMapUv:St&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:$t&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&m(S.sheenRoughnessMap.channel),specularMapUv:te&&m(S.specularMap.channel),specularColorMapUv:Kt&&m(S.specularColorMap.channel),specularIntensityMapUv:ve&&m(S.specularIntensityMap.channel),transmissionMapUv:B&&m(S.transmissionMap.channel),thicknessMapUv:wt&&m(S.thicknessMap.channel),alphaMapUv:at&&m(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(gt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!q.attributes.uv&&(ht||at),fog:!!N,useFog:S.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:W,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:ht&&S.map.isVideoTexture===!0&&ne.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:ft&&S.emissiveMap.isVideoTexture===!0&&ne.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fn,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||ot)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Qe.vertexUv1s=c.has(1),Qe.vertexUv2s=c.has(2),Qe.vertexUv3s=c.has(3),c.clear(),Qe}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(w(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function w(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const M=g[S.type];let P;if(M){const L=fi[M];P=U_.clone(L.uniforms)}else P=S.uniforms;return P}function R(S,M){let P;for(let L=0,I=h.length;L<I;L++){const N=h[L];if(N.cacheKey===M){P=N,++P.usedTimes;break}}return P===void 0&&(P=new jy(n,M,S,r),h.push(P)),P}function y(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function E(S){l.remove(S)}function b(){l.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:b}}function Qy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function tM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,d,f,g,m,_){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:m,group:_},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=_),t++,p}function a(u,d,f,g,m,_){const p=o(u,d,f,g,m,_);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,m,_){const p=o(u,d,f,g,m,_);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||tM),i.length>1&&i.sort(d||Wf),s.length>1&&s.sort(d||Wf)}function h(){for(let u=t,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function eM(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function nM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new ie};break;case"SpotLight":e={position:new U,direction:new U,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function iM(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let sM=0;function rM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function oM(n){const t=new nM,e=iM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);const s=new U,r=new ge,o=new ge;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let f=0,g=0,m=0,_=0,p=0,w=0,x=0,v=0,R=0,y=0,E=0;c.sort(rM);for(let S=0,M=c.length;S<M;S++){const P=c[S],L=P.color,I=P.intensity,N=P.distance,q=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=L.r*I,u+=L.g*I,d+=L.b*I;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],I);E++}else if(P.isDirectionalLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const j=P.shadow,H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.directionalShadow[f]=H,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=P.shadow.matrix,w++}i.directional[f]=V,f++}else if(P.isSpotLight){const V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(L).multiplyScalar(I),V.distance=N,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[m]=V;const j=P.shadow;if(P.map&&(i.spotLightMap[R]=P.map,R++,j.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[m]=j.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,i.spotShadow[m]=H,i.spotShadowMap[m]=q,v++}m++}else if(P.isRectAreaLight){const V=t.get(P);V.color.copy(L).multiplyScalar(I),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=V,_++}else if(P.isPointLight){const V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){const j=P.shadow,H=e.get(P);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,i.pointShadow[g]=H,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=P.shadow.matrix,x++}i.point[g]=V,g++}else if(P.isHemisphereLight){const V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(I),V.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[p]=V,p++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const b=i.hash;(b.directionalLength!==f||b.pointLength!==g||b.spotLength!==m||b.rectAreaLength!==_||b.hemiLength!==p||b.numDirectionalShadows!==w||b.numPointShadows!==x||b.numSpotShadows!==v||b.numSpotMaps!==R||b.numLightProbes!==E)&&(i.directional.length=f,i.spot.length=m,i.rectArea.length=_,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+R-y,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=E,b.directionalLength=f,b.pointLength=g,b.spotLength=m,b.rectAreaLength=_,b.hemiLength=p,b.numDirectionalShadows=w,b.numPointShadows=x,b.numSpotShadows=v,b.numSpotMaps=R,b.numLightProbes=E,i.version=sM++)}function l(c,h){let u=0,d=0,f=0,g=0,m=0;const _=h.matrixWorldInverse;for(let p=0,w=c.length;p<w;p++){const x=c[p];if(x.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),u++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),v.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(_),f++}else if(x.isRectAreaLight){const v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),o.identity(),r.copy(x.matrixWorld),r.premultiply(_),o.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(_),d++}else if(x.isHemisphereLight){const v=i.hemi[m];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:i}}function qf(n){const t=new oM(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function aM(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new qf(n),t.set(s,[a])):r>=o.length?(a=new qf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class lM extends $o{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=G2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cM extends $o{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uM=`uniform sampler2D shadow_pass;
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
}`;function dM(n,t,e){let i=new Sm;const s=new Qt,r=new Qt,o=new ye,a=new lM({depthPacking:V2}),l=new cM,c={},h=e.maxTextureSize,u={[fs]:yn,[yn]:fs,[fn]:fn},d=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:hM,fragmentShader:uM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ue;g.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Be(g,d),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qp;let p=this.type;this.render=function(y,E,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;const S=n.getRenderTarget(),M=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(us),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=p!==Di&&this.type===Di,N=p===Di&&this.type!==Di;for(let q=0,V=y.length;q<V;q++){const j=y[q],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const lt=H.getFrameExtents();if(s.multiply(lt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,H.mapSize.y=r.y)),H.map===null||I===!0||N===!0){const F=this.type!==Di?{minFilter:pn,magFilter:pn}:{};H.map!==null&&H.map.dispose(),H.map=new ps(s.x,s.y,F),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();const ct=H.getViewportCount();for(let F=0;F<ct;F++){const W=H.getViewport(F);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(o),H.updateMatrices(j,F),i=H.getFrustum(),v(E,b,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===Di&&w(H,b),H.needsUpdate=!1}p=this.type,_.needsUpdate=!1,n.setRenderTarget(S,M,P)};function w(y,E){const b=t.update(m);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,f.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new ps(s.x,s.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(E,null,b,d,m,null),f.uniforms.shadow_pass.value=y.mapPass.texture,f.uniforms.resolution.value=y.mapSize,f.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(E,null,b,f,m,null)}function x(y,E,b,S){let M=null;const P=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)M=P;else if(M=b.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const L=M.uuid,I=E.uuid;let N=c[L];N===void 0&&(N={},c[L]=N);let q=N[I];q===void 0&&(q=M.clone(),N[I]=q,E.addEventListener("dispose",R)),M=q}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Di?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,b.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=n.properties.get(M);L.light=b}return M}function v(y,E,b,S,M){if(y.visible===!1)return;if(y.layers.test(E.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===Di)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);const I=t.update(y),N=y.material;if(Array.isArray(N)){const q=I.groups;for(let V=0,j=q.length;V<j;V++){const H=q[V],lt=N[H.materialIndex];if(lt&&lt.visible){const ct=x(y,lt,S,M);y.onBeforeShadow(n,y,E,b,I,ct,H),n.renderBufferDirect(b,null,I,ct,y,H),y.onAfterShadow(n,y,E,b,I,ct,H)}}}else if(N.visible){const q=x(y,N,S,M);y.onBeforeShadow(n,y,E,b,I,q,null),n.renderBufferDirect(b,null,I,q,y,null),y.onAfterShadow(n,y,E,b,I,q,null)}}const L=y.children;for(let I=0,N=L.length;I<N;I++)v(L[I],E,b,S,M)}function R(y){y.target.removeEventListener("dispose",R);for(const b in c){const S=c[b],M=y.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const fM={[uh]:dh,[fh]:gh,[ph]:_h,[Cr]:mh,[dh]:uh,[gh]:fh,[_h]:ph,[mh]:Cr};function pM(n,t){function e(){let B=!1;const wt=new ye;let tt=null;const at=new ye(0,0,0,0);return{setMask:function(Tt){tt!==Tt&&!B&&(n.colorMask(Tt,Tt,Tt,Tt),tt=Tt)},setLocked:function(Tt){B=Tt},setClear:function(Tt,bt,qt,Re,Qe){Qe===!0&&(Tt*=Re,bt*=Re,qt*=Re),wt.set(Tt,bt,qt,Re),at.equals(wt)===!1&&(n.clearColor(Tt,bt,qt,Re),at.copy(wt))},reset:function(){B=!1,tt=null,at.set(-1,0,0,0)}}}function i(){let B=!1,wt=!1,tt=null,at=null,Tt=null;return{setReversed:function(bt){if(wt!==bt){const qt=t.get("EXT_clip_control");wt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Re=Tt;Tt=null,this.setClear(Re)}wt=bt},getReversed:function(){return wt},setTest:function(bt){bt?Q(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(bt){tt!==bt&&!B&&(n.depthMask(bt),tt=bt)},setFunc:function(bt){if(wt&&(bt=fM[bt]),at!==bt){switch(bt){case uh:n.depthFunc(n.NEVER);break;case dh:n.depthFunc(n.ALWAYS);break;case fh:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case ph:n.depthFunc(n.EQUAL);break;case mh:n.depthFunc(n.GEQUAL);break;case gh:n.depthFunc(n.GREATER);break;case _h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=bt}},setLocked:function(bt){B=bt},setClear:function(bt){Tt!==bt&&(wt&&(bt=1-bt),n.clearDepth(bt),Tt=bt)},reset:function(){B=!1,tt=null,at=null,Tt=null,wt=!1}}}function s(){let B=!1,wt=null,tt=null,at=null,Tt=null,bt=null,qt=null,Re=null,Qe=null;return{setTest:function(de){B||(de?Q(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(de){wt!==de&&!B&&(n.stencilMask(de),wt=de)},setFunc:function(de,Yn,bi){(tt!==de||at!==Yn||Tt!==bi)&&(n.stencilFunc(de,Yn,bi),tt=de,at=Yn,Tt=bi)},setOp:function(de,Yn,bi){(bt!==de||qt!==Yn||Re!==bi)&&(n.stencilOp(de,Yn,bi),bt=de,qt=Yn,Re=bi)},setLocked:function(de){B=de},setClear:function(de){Qe!==de&&(n.clearStencil(de),Qe=de)},reset:function(){B=!1,wt=null,tt=null,at=null,Tt=null,bt=null,qt=null,Re=null,Qe=null}}}const r=new e,o=new i,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,m=!1,_=null,p=null,w=null,x=null,v=null,R=null,y=null,E=new ie(0,0,0),b=0,S=!1,M=null,P=null,L=null,I=null,N=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,j=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let lt=null,ct={};const F=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),J=new ye().fromArray(F),k=new ye().fromArray(W);function z(B,wt,tt,at){const Tt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(B,bt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<tt;qt++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(wt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(wt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return bt}const Y={};Y[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(n.DEPTH_TEST),o.setFunc(Cr),dt(!1),gt(Kd),Q(n.CULL_FACE),D(us);function Q(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function nt(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function Z(B,wt){return u[B]!==wt?(n.bindFramebuffer(B,wt),u[B]=wt,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=wt),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=wt),!0):!1}function ot(B,wt){let tt=f,at=!1;if(B){tt=d.get(wt),tt===void 0&&(tt=[],d.set(wt,tt));const Tt=B.textures;if(tt.length!==Tt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,qt=Tt.length;bt<qt;bt++)tt[bt]=n.COLOR_ATTACHMENT0+bt;tt.length=Tt.length,at=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,at=!0);at&&n.drawBuffers(tt)}function ht(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const ut={[Cs]:n.FUNC_ADD,[p2]:n.FUNC_SUBTRACT,[m2]:n.FUNC_REVERSE_SUBTRACT};ut[g2]=n.MIN,ut[_2]=n.MAX;const xt={[v2]:n.ZERO,[x2]:n.ONE,[y2]:n.SRC_COLOR,[ch]:n.SRC_ALPHA,[T2]:n.SRC_ALPHA_SATURATE,[b2]:n.DST_COLOR,[S2]:n.DST_ALPHA,[M2]:n.ONE_MINUS_SRC_COLOR,[hh]:n.ONE_MINUS_SRC_ALPHA,[E2]:n.ONE_MINUS_DST_COLOR,[w2]:n.ONE_MINUS_DST_ALPHA,[A2]:n.CONSTANT_COLOR,[P2]:n.ONE_MINUS_CONSTANT_COLOR,[C2]:n.CONSTANT_ALPHA,[R2]:n.ONE_MINUS_CONSTANT_ALPHA};function D(B,wt,tt,at,Tt,bt,qt,Re,Qe,de){if(B===us){m===!0&&(nt(n.BLEND),m=!1);return}if(m===!1&&(Q(n.BLEND),m=!0),B!==f2){if(B!==_||de!==S){if((p!==Cs||v!==Cs)&&(n.blendEquation(n.FUNC_ADD),p=Cs,v=Cs),de)switch(B){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.ONE,n.ONE);break;case Zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case sn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Zd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}w=null,x=null,R=null,y=null,E.set(0,0,0),b=0,_=B,S=de}return}Tt=Tt||wt,bt=bt||tt,qt=qt||at,(wt!==p||Tt!==v)&&(n.blendEquationSeparate(ut[wt],ut[Tt]),p=wt,v=Tt),(tt!==w||at!==x||bt!==R||qt!==y)&&(n.blendFuncSeparate(xt[tt],xt[at],xt[bt],xt[qt]),w=tt,x=at,R=bt,y=qt),(Re.equals(E)===!1||Qe!==b)&&(n.blendColor(Re.r,Re.g,Re.b,Qe),E.copy(Re),b=Qe),_=B,S=!1}function Mt(B,wt){B.side===fn?nt(n.CULL_FACE):Q(n.CULL_FACE);let tt=B.side===yn;wt&&(tt=!tt),dt(tt),B.blending===Mr&&B.transparent===!1?D(us):D(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);const at=B.stencilWrite;a.setTest(at),at&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Q(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function dt(B){M!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),M=B)}function gt(B){B!==h2?(Q(n.CULL_FACE),B!==P&&(B===Kd?n.cullFace(n.BACK):B===u2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),P=B}function pt(B){B!==L&&(V&&n.lineWidth(B),L=B)}function ft(B,wt,tt){B?(Q(n.POLYGON_OFFSET_FILL),(I!==wt||N!==tt)&&(n.polygonOffset(wt,tt),I=wt,N=tt)):nt(n.POLYGON_OFFSET_FILL)}function it(B){B?Q(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function C(B){B===void 0&&(B=n.TEXTURE0+q-1),lt!==B&&(n.activeTexture(B),lt=B)}function T(B,wt,tt){tt===void 0&&(lt===null?tt=n.TEXTURE0+q-1:tt=lt);let at=ct[tt];at===void 0&&(at={type:void 0,texture:void 0},ct[tt]=at),(at.type!==B||at.texture!==wt)&&(lt!==tt&&(n.activeTexture(tt),lt=tt),n.bindTexture(B,wt||Y[B]),at.type=B,at.texture=wt)}function X(){const B=ct[lt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function mt(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Gt(B){J.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),J.copy(B))}function Rt(B){k.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),k.copy(B))}function te(B,wt){let tt=c.get(wt);tt===void 0&&(tt=new WeakMap,c.set(wt,tt));let at=tt.get(B);at===void 0&&(at=n.getUniformBlockIndex(wt,B.name),tt.set(B,at))}function Kt(B,wt){const at=c.get(wt).get(B);l.get(wt)!==at&&(n.uniformBlockBinding(wt,at,B.__bindingPointIndex),l.set(wt,at))}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,ct={},u={},d=new WeakMap,f=[],g=null,m=!1,_=null,p=null,w=null,x=null,v=null,R=null,y=null,E=new ie(0,0,0),b=0,S=!1,M=null,P=null,L=null,I=null,N=null,J.set(0,0,n.canvas.width,n.canvas.height),k.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Q,disable:nt,bindFramebuffer:Z,drawBuffers:ot,useProgram:ht,setBlending:D,setMaterial:Mt,setFlipSided:dt,setCullFace:gt,setLineWidth:pt,setPolygonOffset:ft,setScissorTest:it,activeTexture:C,bindTexture:T,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:rt,texImage2D:At,texImage3D:zt,updateUBOMapping:te,uniformBlockBinding:Kt,texStorage2D:$t,texStorage3D:mt,texSubImage2D:et,texSubImage3D:Ct,compressedTexSubImage2D:vt,compressedTexSubImage3D:St,scissor:Gt,viewport:Rt,reset:ve}}function Yf(n,t,e,i){const s=mM(i);switch(e){case rm:return n*t;case am:return n*t;case lm:return n*t*2;case cm:return n*t/s.components*s.byteLength;case Iu:return n*t/s.components*s.byteLength;case hm:return n*t*2/s.components*s.byteLength;case Du:return n*t*2/s.components*s.byteLength;case om:return n*t*3/s.components*s.byteLength;case Ln:return n*t*4/s.components*s.byteLength;case Fu:return n*t*4/s.components*s.byteLength;case Xa:case qa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ya:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:case Eh:return Math.max(n,16)*Math.max(t,8)/4;case Sh:case bh:return Math.max(n,8)*Math.max(t,8)/2;case Th:case Ah:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ph:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Bh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Vh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $a:case Hh:case Wh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case um:case Xh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case qh:case Yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mM(n){switch(n){case _i:case nm:return{byteLength:1,components:1};case zo:case im:case jr:return{byteLength:2,components:1};case Ru:case Lu:return{byteLength:2,components:4};case zs:case Cu:case Qn:return{byteLength:4,components:1};case sm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function gM(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Qt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,T){return f?new OffscreenCanvas(C,T):rl("canvas")}function m(C,T,X){let st=1;const rt=it(C);if((rt.width>X||rt.height>X)&&(st=X/Math.max(rt.width,rt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const et=Math.floor(st*rt.width),Ct=Math.floor(st*rt.height);u===void 0&&(u=g(et,Ct));const vt=T?g(et,Ct):u;return vt.width=et,vt.height=Ct,vt.getContext("2d").drawImage(C,0,0,et,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Ct+")."),vt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),C;return C}function _(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(C,T,X,st,rt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let et=T;if(T===n.RED&&(X===n.FLOAT&&(et=n.R32F),X===n.HALF_FLOAT&&(et=n.R16F),X===n.UNSIGNED_BYTE&&(et=n.R8)),T===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.R8UI),X===n.UNSIGNED_SHORT&&(et=n.R16UI),X===n.UNSIGNED_INT&&(et=n.R32UI),X===n.BYTE&&(et=n.R8I),X===n.SHORT&&(et=n.R16I),X===n.INT&&(et=n.R32I)),T===n.RG&&(X===n.FLOAT&&(et=n.RG32F),X===n.HALF_FLOAT&&(et=n.RG16F),X===n.UNSIGNED_BYTE&&(et=n.RG8)),T===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RG8UI),X===n.UNSIGNED_SHORT&&(et=n.RG16UI),X===n.UNSIGNED_INT&&(et=n.RG32UI),X===n.BYTE&&(et=n.RG8I),X===n.SHORT&&(et=n.RG16I),X===n.INT&&(et=n.RG32I)),T===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGB8UI),X===n.UNSIGNED_SHORT&&(et=n.RGB16UI),X===n.UNSIGNED_INT&&(et=n.RGB32UI),X===n.BYTE&&(et=n.RGB8I),X===n.SHORT&&(et=n.RGB16I),X===n.INT&&(et=n.RGB32I)),T===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(et=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(et=n.RGBA16UI),X===n.UNSIGNED_INT&&(et=n.RGBA32UI),X===n.BYTE&&(et=n.RGBA8I),X===n.SHORT&&(et=n.RGBA16I),X===n.INT&&(et=n.RGBA32I)),T===n.RGB&&X===n.UNSIGNED_INT_5_9_9_9_REV&&(et=n.RGB9_E5),T===n.RGBA){const Ct=rt?_l:ne.getTransfer(st);X===n.FLOAT&&(et=n.RGBA32F),X===n.HALF_FLOAT&&(et=n.RGBA16F),X===n.UNSIGNED_BYTE&&(et=Ct===pe?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(et=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(et=n.RGB5_A1)}return(et===n.R16F||et===n.R32F||et===n.RG16F||et===n.RG32F||et===n.RGBA16F||et===n.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,T){let X;return C?T===null||T===zs||T===Ir?X=n.DEPTH24_STENCIL8:T===Qn?X=n.DEPTH32F_STENCIL8:T===zo&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===zs||T===Ir?X=n.DEPTH_COMPONENT24:T===Qn?X=n.DEPTH_COMPONENT32F:T===zo&&(X=n.DEPTH_COMPONENT16),X}function R(C,T){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==pn&&C.minFilter!==xn?Math.log2(Math.max(T.width,T.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?T.mipmaps.length:1}function y(C){const T=C.target;T.removeEventListener("dispose",y),b(T),T.isVideoTexture&&h.delete(T)}function E(C){const T=C.target;T.removeEventListener("dispose",E),M(T)}function b(C){const T=i.get(C);if(T.__webglInit===void 0)return;const X=C.source,st=d.get(X);if(st){const rt=st[T.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(C),Object.keys(st).length===0&&d.delete(X)}i.remove(C)}function S(C){const T=i.get(C);n.deleteTexture(T.__webglTexture);const X=C.source,st=d.get(X);delete st[T.__cacheKey],o.memory.textures--}function M(C){const T=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let rt=0;rt<T.__webglFramebuffer[st].length;rt++)n.deleteFramebuffer(T.__webglFramebuffer[st][rt]);else n.deleteFramebuffer(T.__webglFramebuffer[st]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)n.deleteFramebuffer(T.__webglFramebuffer[st]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let st=0;st<T.__webglColorRenderbuffer.length;st++)T.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[st]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const X=C.textures;for(let st=0,rt=X.length;st<rt;st++){const et=i.get(X[st]);et.__webglTexture&&(n.deleteTexture(et.__webglTexture),o.memory.textures--),i.remove(X[st])}i.remove(C)}let P=0;function L(){P=0}function I(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function N(C){const T=[];return T.push(C.wrapS),T.push(C.wrapT),T.push(C.wrapR||0),T.push(C.magFilter),T.push(C.minFilter),T.push(C.anisotropy),T.push(C.internalFormat),T.push(C.format),T.push(C.type),T.push(C.generateMipmaps),T.push(C.premultiplyAlpha),T.push(C.flipY),T.push(C.unpackAlignment),T.push(C.colorSpace),T.join()}function q(C,T){const X=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.version>0&&X.__version!==C.version){const st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(X,C,T);return}}e.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+T)}function V(C,T){const X=i.get(C);if(C.version>0&&X.__version!==C.version){k(X,C,T);return}e.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+T)}function j(C,T){const X=i.get(C);if(C.version>0&&X.__version!==C.version){k(X,C,T);return}e.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+T)}function H(C,T){const X=i.get(C);if(C.version>0&&X.__version!==C.version){z(X,C,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+T)}const lt={[yh]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Mh]:n.MIRRORED_REPEAT},ct={[pn]:n.NEAREST,[z2]:n.NEAREST_MIPMAP_NEAREST,[oa]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[ql]:n.LINEAR_MIPMAP_NEAREST,[Ni]:n.LINEAR_MIPMAP_LINEAR},F={[X2]:n.NEVER,[Z2]:n.ALWAYS,[q2]:n.LESS,[dm]:n.LEQUAL,[Y2]:n.EQUAL,[K2]:n.GEQUAL,[j2]:n.GREATER,[$2]:n.NOTEQUAL};function W(C,T){if(T.type===Qn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===xn||T.magFilter===ql||T.magFilter===oa||T.magFilter===Ni||T.minFilter===xn||T.minFilter===ql||T.minFilter===oa||T.minFilter===Ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,lt[T.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,lt[T.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,lt[T.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ct[T.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ct[T.minFilter]),T.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,F[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===pn||T.minFilter!==oa&&T.minFilter!==Ni||T.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function J(C,T){let X=!1;C.__webglInit===void 0&&(C.__webglInit=!0,T.addEventListener("dispose",y));const st=T.source;let rt=d.get(st);rt===void 0&&(rt={},d.set(st,rt));const et=N(T);if(et!==C.__cacheKey){rt[et]===void 0&&(rt[et]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),rt[et].usedTimes++;const Ct=rt[C.__cacheKey];Ct!==void 0&&(rt[C.__cacheKey].usedTimes--,Ct.usedTimes===0&&S(T)),C.__cacheKey=et,C.__webglTexture=rt[et].texture}return X}function k(C,T,X){let st=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(st=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(st=n.TEXTURE_3D);const rt=J(C,T),et=T.source;e.bindTexture(st,C.__webglTexture,n.TEXTURE0+X);const Ct=i.get(et);if(et.version!==Ct.__version||rt===!0){e.activeTexture(n.TEXTURE0+X);const vt=ne.getPrimaries(ne.workingColorSpace),St=T.colorSpace===as?null:ne.getPrimaries(T.colorSpace),$t=T.colorSpace===as||vt===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let mt=m(T.image,!1,s.maxTextureSize);mt=ft(T,mt);const At=r.convert(T.format,T.colorSpace),zt=r.convert(T.type);let Gt=x(T.internalFormat,At,zt,T.colorSpace,T.isVideoTexture);W(st,T);let Rt;const te=T.mipmaps,Kt=T.isVideoTexture!==!0,ve=Ct.__version===void 0||rt===!0,B=et.dataReady,wt=R(T,mt);if(T.isDepthTexture)Gt=v(T.format===Dr,T.type),ve&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,Gt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,At,zt,null));else if(T.isDataTexture)if(te.length>0){Kt&&ve&&e.texStorage2D(n.TEXTURE_2D,wt,Gt,te[0].width,te[0].height);for(let tt=0,at=te.length;tt<at;tt++)Rt=te[tt],Kt?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(n.TEXTURE_2D,tt,Gt,Rt.width,Rt.height,0,At,zt,Rt.data);T.generateMipmaps=!1}else Kt?(ve&&e.texStorage2D(n.TEXTURE_2D,wt,Gt,mt.width,mt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,At,zt,mt.data)):e.texImage2D(n.TEXTURE_2D,0,Gt,mt.width,mt.height,0,At,zt,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Kt&&ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Gt,te[0].width,te[0].height,mt.depth);for(let tt=0,at=te.length;tt<at;tt++)if(Rt=te[tt],T.format!==Ln)if(At!==null)if(Kt){if(B)if(T.layerUpdates.size>0){const Tt=Yf(Rt.width,Rt.height,T.format,T.type);for(const bt of T.layerUpdates){const qt=Rt.data.subarray(bt*Tt/Rt.data.BYTES_PER_ELEMENT,(bt+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,bt,Rt.width,Rt.height,1,At,qt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,mt.depth,At,Rt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,Gt,Rt.width,Rt.height,mt.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Rt.width,Rt.height,mt.depth,At,zt,Rt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,Gt,Rt.width,Rt.height,mt.depth,0,At,zt,Rt.data)}else{Kt&&ve&&e.texStorage2D(n.TEXTURE_2D,wt,Gt,te[0].width,te[0].height);for(let tt=0,at=te.length;tt<at;tt++)Rt=te[tt],T.format!==Ln?At!==null?Kt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,Gt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Rt.width,Rt.height,At,zt,Rt.data):e.texImage2D(n.TEXTURE_2D,tt,Gt,Rt.width,Rt.height,0,At,zt,Rt.data)}else if(T.isDataArrayTexture)if(Kt){if(ve&&e.texStorage3D(n.TEXTURE_2D_ARRAY,wt,Gt,mt.width,mt.height,mt.depth),B)if(T.layerUpdates.size>0){const tt=Yf(mt.width,mt.height,T.format,T.type);for(const at of T.layerUpdates){const Tt=mt.data.subarray(at*tt/mt.data.BYTES_PER_ELEMENT,(at+1)*tt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,mt.width,mt.height,1,At,zt,Tt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,At,zt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Gt,mt.width,mt.height,mt.depth,0,At,zt,mt.data);else if(T.isData3DTexture)Kt?(ve&&e.texStorage3D(n.TEXTURE_3D,wt,Gt,mt.width,mt.height,mt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,At,zt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,Gt,mt.width,mt.height,mt.depth,0,At,zt,mt.data);else if(T.isFramebufferTexture){if(ve)if(Kt)e.texStorage2D(n.TEXTURE_2D,wt,Gt,mt.width,mt.height);else{let tt=mt.width,at=mt.height;for(let Tt=0;Tt<wt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Gt,tt,at,0,At,zt,null),tt>>=1,at>>=1}}else if(te.length>0){if(Kt&&ve){const tt=it(te[0]);e.texStorage2D(n.TEXTURE_2D,wt,Gt,tt.width,tt.height)}for(let tt=0,at=te.length;tt<at;tt++)Rt=te[tt],Kt?B&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,At,zt,Rt):e.texImage2D(n.TEXTURE_2D,tt,Gt,At,zt,Rt);T.generateMipmaps=!1}else if(Kt){if(ve){const tt=it(mt);e.texStorage2D(n.TEXTURE_2D,wt,Gt,tt.width,tt.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,At,zt,mt)}else e.texImage2D(n.TEXTURE_2D,0,Gt,At,zt,mt);_(T)&&p(st),Ct.__version=et.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function z(C,T,X){if(T.image.length!==6)return;const st=J(C,T),rt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+X);const et=i.get(rt);if(rt.version!==et.__version||st===!0){e.activeTexture(n.TEXTURE0+X);const Ct=ne.getPrimaries(ne.workingColorSpace),vt=T.colorSpace===as?null:ne.getPrimaries(T.colorSpace),St=T.colorSpace===as||Ct===vt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const $t=T.isCompressedTexture||T.image[0].isCompressedTexture,mt=T.image[0]&&T.image[0].isDataTexture,At=[];for(let at=0;at<6;at++)!$t&&!mt?At[at]=m(T.image[at],!0,s.maxCubemapSize):At[at]=mt?T.image[at].image:T.image[at],At[at]=ft(T,At[at]);const zt=At[0],Gt=r.convert(T.format,T.colorSpace),Rt=r.convert(T.type),te=x(T.internalFormat,Gt,Rt,T.colorSpace),Kt=T.isVideoTexture!==!0,ve=et.__version===void 0||st===!0,B=rt.dataReady;let wt=R(T,zt);W(n.TEXTURE_CUBE_MAP,T);let tt;if($t){Kt&&ve&&e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,te,zt.width,zt.height);for(let at=0;at<6;at++){tt=At[at].mipmaps;for(let Tt=0;Tt<tt.length;Tt++){const bt=tt[Tt];T.format!==Ln?Gt!==null?Kt?B&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,bt.width,bt.height,Gt,bt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,te,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,0,0,bt.width,bt.height,Gt,Rt,bt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt,te,bt.width,bt.height,0,Gt,Rt,bt.data)}}}else{if(tt=T.mipmaps,Kt&&ve){tt.length>0&&wt++;const at=it(At[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,wt,te,at.width,at.height)}for(let at=0;at<6;at++)if(mt){Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,At[at].width,At[at].height,Gt,Rt,At[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,te,At[at].width,At[at].height,0,Gt,Rt,At[at].data);for(let Tt=0;Tt<tt.length;Tt++){const qt=tt[Tt].image[at].image;Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,qt.width,qt.height,Gt,Rt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,te,qt.width,qt.height,0,Gt,Rt,qt.data)}}else{Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Gt,Rt,At[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,te,Gt,Rt,At[at]);for(let Tt=0;Tt<tt.length;Tt++){const bt=tt[Tt];Kt?B&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,0,0,Gt,Rt,bt.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,Tt+1,te,Gt,Rt,bt.image[at])}}}_(T)&&p(n.TEXTURE_CUBE_MAP),et.__version=rt.version,T.onUpdate&&T.onUpdate(T)}C.__version=T.version}function Y(C,T,X,st,rt,et){const Ct=r.convert(X.format,X.colorSpace),vt=r.convert(X.type),St=x(X.internalFormat,Ct,vt,X.colorSpace),$t=i.get(T),mt=i.get(X);if(mt.__renderTarget=T,!$t.__hasExternalTextures){const At=Math.max(1,T.width>>et),zt=Math.max(1,T.height>>et);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,St,At,zt,T.depth,0,Ct,vt,null):e.texImage2D(rt,et,St,At,zt,0,Ct,vt,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),gt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,st,rt,mt.__webglTexture,0,dt(T)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,st,rt,mt.__webglTexture,et),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(C,T,X){if(n.bindRenderbuffer(n.RENDERBUFFER,C),T.depthBuffer){const st=T.depthTexture,rt=st&&st.isDepthTexture?st.type:null,et=v(T.stencilBuffer,rt),Ct=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,vt=dt(T);gt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,vt,et,T.width,T.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,vt,et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,et,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,C)}else{const st=T.textures;for(let rt=0;rt<st.length;rt++){const et=st[rt],Ct=r.convert(et.format,et.colorSpace),vt=r.convert(et.type),St=x(et.internalFormat,Ct,vt,et.colorSpace),$t=dt(T);X&&gt(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,St,T.width,T.height):gt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,St,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,St,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function nt(C,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=i.get(T.depthTexture);st.__renderTarget=T,(!st.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),q(T.depthTexture,0);const rt=st.__webglTexture,et=dt(T);if(T.depthTexture.format===Sr)gt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,rt,0);else if(T.depthTexture.format===Dr)gt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0,et):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Z(C){const T=i.get(C),X=C.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==C.depthTexture){const st=C.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),st){const rt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,st.removeEventListener("dispose",rt)};st.addEventListener("dispose",rt),T.__depthDisposeCallback=rt}T.__boundDepthTexture=st}if(C.depthTexture&&!T.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");nt(T.__webglFramebuffer,C)}else if(X){T.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[st]),T.__webglDepthbuffer[st]===void 0)T.__webglDepthbuffer[st]=n.createRenderbuffer(),Q(T.__webglDepthbuffer[st],C,!1);else{const rt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,et=T.__webglDepthbuffer[st];n.bindRenderbuffer(n.RENDERBUFFER,et),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,et)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Q(T.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,rt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,rt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,rt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(C,T,X){const st=i.get(C);T!==void 0&&Y(st.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Z(C)}function ht(C){const T=C.texture,X=i.get(C),st=i.get(T);C.addEventListener("dispose",E);const rt=C.textures,et=C.isWebGLCubeRenderTarget===!0,Ct=rt.length>1;if(Ct||(st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture()),st.__version=T.version,o.memory.textures++),et){X.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer[vt]=[];for(let St=0;St<T.mipmaps.length;St++)X.__webglFramebuffer[vt][St]=n.createFramebuffer()}else X.__webglFramebuffer[vt]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){X.__webglFramebuffer=[];for(let vt=0;vt<T.mipmaps.length;vt++)X.__webglFramebuffer[vt]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let vt=0,St=rt.length;vt<St;vt++){const $t=i.get(rt[vt]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let vt=0;vt<rt.length;vt++){const St=rt[vt];X.__webglColorRenderbuffer[vt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[vt]);const $t=r.convert(St.format,St.colorSpace),mt=r.convert(St.type),At=x(St.internalFormat,$t,mt,St.colorSpace,C.isXRRenderTarget===!0),zt=dt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,zt,At,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+vt,n.RENDERBUFFER,X.__webglColorRenderbuffer[vt])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(X.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(et){e.bindTexture(n.TEXTURE_CUBE_MAP,st.__webglTexture),W(n.TEXTURE_CUBE_MAP,T);for(let vt=0;vt<6;vt++)if(T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)Y(X.__webglFramebuffer[vt][St],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else Y(X.__webglFramebuffer[vt],C,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);_(T)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let vt=0,St=rt.length;vt<St;vt++){const $t=rt[vt],mt=i.get($t);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),W(n.TEXTURE_2D,$t),Y(X.__webglFramebuffer,C,$t,n.COLOR_ATTACHMENT0+vt,n.TEXTURE_2D,0),_($t)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let vt=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(vt=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),W(vt,T),T.mipmaps&&T.mipmaps.length>0)for(let St=0;St<T.mipmaps.length;St++)Y(X.__webglFramebuffer[St],C,T,n.COLOR_ATTACHMENT0,vt,St);else Y(X.__webglFramebuffer,C,T,n.COLOR_ATTACHMENT0,vt,0);_(T)&&p(vt),e.unbindTexture()}C.depthBuffer&&Z(C)}function ut(C){const T=C.textures;for(let X=0,st=T.length;X<st;X++){const rt=T[X];if(_(rt)){const et=w(C),Ct=i.get(rt).__webglTexture;e.bindTexture(et,Ct),p(et),e.unbindTexture()}}}const xt=[],D=[];function Mt(C){if(C.samples>0){if(gt(C)===!1){const T=C.textures,X=C.width,st=C.height;let rt=n.COLOR_BUFFER_BIT;const et=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(C),vt=T.length>1;if(vt)for(let St=0;St<T.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let St=0;St<T.length;St++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),vt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const $t=i.get(T[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,X,st,0,0,X,st,rt,n.NEAREST),l===!0&&(xt.length=0,D.length=0,xt.push(n.COLOR_ATTACHMENT0+St),C.depthBuffer&&C.resolveDepthBuffer===!1&&(xt.push(et),D.push(et),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,xt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),vt)for(let St=0;St<T.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[St]);const $t=i.get(T[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const T=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function dt(C){return Math.min(s.maxSamples,C.samples)}function gt(C){const T=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(C){const T=o.render.frame;h.get(C)!==T&&(h.set(C,T),C.update())}function ft(C,T){const X=C.colorSpace,st=C.format,rt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||X!==$r&&X!==as&&(ne.getTransfer(X)===pe?(st!==Ln||rt!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),T}function it(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=ot,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=ut,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Y,this.useMultisampledRTT=gt}function _M(n,t){function e(i,s=as){let r;const o=ne.getTransfer(s);if(i===_i)return n.UNSIGNED_BYTE;if(i===Ru)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nm)return n.BYTE;if(i===im)return n.SHORT;if(i===zo)return n.UNSIGNED_SHORT;if(i===Cu)return n.INT;if(i===zs)return n.UNSIGNED_INT;if(i===Qn)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===rm)return n.ALPHA;if(i===om)return n.RGB;if(i===Ln)return n.RGBA;if(i===am)return n.LUMINANCE;if(i===lm)return n.LUMINANCE_ALPHA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===cm)return n.RED;if(i===Iu)return n.RED_INTEGER;if(i===hm)return n.RG;if(i===Du)return n.RG_INTEGER;if(i===Fu)return n.RGBA_INTEGER;if(i===Xa||i===qa||i===Ya||i===ja)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===wh||i===bh||i===Eh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Sh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Th||i===Ah||i===Ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Th||i===Ah)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ph)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ch||i===Rh||i===Lh||i===Ih||i===Dh||i===Fh||i===Uh||i===Nh||i===kh||i===Bh||i===Oh||i===zh||i===Gh||i===Vh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ch)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ih)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Dh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Nh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vh)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$a||i===Hh||i===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$a)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===um||i===Xh||i===qh||i===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class vM extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ti extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xM={type:"move"};class xc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const m of t.hand.values()){const _=e.getJointPose(m,i),p=this._getHandJoint(c,m);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ti;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`;class SM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new fe({vertexShader:yM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Be(new ms(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends Kr{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const m=new SM,_=e.getContextAttributes();let p=null,w=null;const x=[],v=[],R=new Qt;let y=null;const E=new Cn;E.viewport=new ye;const b=new Cn;b.viewport=new ye;const S=[E,b],M=new vM;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let z=x[k];return z===void 0&&(z=new xc,x[k]=z),z.getTargetRaySpace()},this.getControllerGrip=function(k){let z=x[k];return z===void 0&&(z=new xc,x[k]=z),z.getGripSpace()},this.getHand=function(k){let z=x[k];return z===void 0&&(z=new xc,x[k]=z),z.getHandSpace()};function I(k){const z=v.indexOf(k.inputSource);if(z===-1)return;const Y=x[z];Y!==void 0&&(Y.update(k.inputSource,k.frame,c||o),Y.dispatchEvent({type:k.type,data:k.inputSource}))}function N(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",q);for(let k=0;k<x.length;k++){const z=v[k];z!==null&&(v[k]=null,x[k].disconnect(z))}P=null,L=null,m.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,w=null,J.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",N),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const z={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,z),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new ps(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let z=null,Y=null,Q=null;_.depth&&(Q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,z=_.stencil?Dr:Sr,Y=_.stencil?Ir:zs);const nt={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),w=new ps(d.textureWidth,d.textureHeight,{format:Ln,type:_i,depthTexture:new Em(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),J.setContext(s),J.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(k){for(let z=0;z<k.removed.length;z++){const Y=k.removed[z],Q=v.indexOf(Y);Q>=0&&(v[Q]=null,x[Q].disconnect(Y))}for(let z=0;z<k.added.length;z++){const Y=k.added[z];let Q=v.indexOf(Y);if(Q===-1){for(let Z=0;Z<x.length;Z++)if(Z>=v.length){v.push(Y),Q=Z;break}else if(v[Z]===null){v[Z]=Y,Q=Z;break}if(Q===-1)break}const nt=x[Q];nt&&nt.connect(Y)}}const V=new U,j=new U;function H(k,z,Y){V.setFromMatrixPosition(z.matrixWorld),j.setFromMatrixPosition(Y.matrixWorld);const Q=V.distanceTo(j),nt=z.projectionMatrix.elements,Z=Y.projectionMatrix.elements,ot=nt[14]/(nt[10]-1),ht=nt[14]/(nt[10]+1),ut=(nt[9]+1)/nt[5],xt=(nt[9]-1)/nt[5],D=(nt[8]-1)/nt[0],Mt=(Z[8]+1)/Z[0],dt=ot*D,gt=ot*Mt,pt=Q/(-D+Mt),ft=pt*-D;if(z.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(ft),k.translateZ(pt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),nt[10]===-1)k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const it=ot+pt,C=ht+pt,T=dt-ft,X=gt+(Q-ft),st=ut*ht/C*it,rt=xt*ht/C*it;k.projectionMatrix.makePerspective(T,X,st,rt,it,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function lt(k,z){z===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(z.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let z=k.near,Y=k.far;m.texture!==null&&(m.depthNear>0&&(z=m.depthNear),m.depthFar>0&&(Y=m.depthFar)),M.near=b.near=E.near=z,M.far=b.far=E.far=Y,(P!==M.near||L!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,L=M.far),E.layers.mask=k.layers.mask|2,b.layers.mask=k.layers.mask|4,M.layers.mask=E.layers.mask|b.layers.mask;const Q=k.parent,nt=M.cameras;lt(M,Q);for(let Z=0;Z<nt.length;Z++)lt(nt[Z],Q);nt.length===2?H(M,E,b):M.projectionMatrix.copy(E.projectionMatrix),ct(k,M,Q)};function ct(k,z,Y){Y===null?k.matrix.copy(z.matrixWorld):(k.matrix.copy(Y.matrixWorld),k.matrix.invert(),k.matrix.multiply(z.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(z.projectionMatrix),k.projectionMatrixInverse.copy(z.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Go*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(k){l=k,d!==null&&(d.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)};let F=null;function W(k,z){if(h=z.getViewerPose(c||o),g=z,h!==null){const Y=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Q=!1;Y.length!==M.cameras.length&&(M.cameras.length=0,Q=!0);for(let Z=0;Z<Y.length;Z++){const ot=Y[Z];let ht=null;if(f!==null)ht=f.getViewport(ot);else{const xt=u.getViewSubImage(d,ot);ht=xt.viewport,Z===0&&(t.setRenderTargetTextures(w,xt.colorTexture,d.ignoreDepthValues?void 0:xt.depthStencilTexture),t.setRenderTarget(w))}let ut=S[Z];ut===void 0&&(ut=new Cn,ut.layers.enable(Z),ut.viewport=new ye,S[Z]=ut),ut.matrix.fromArray(ot.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(ot.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ht.x,ht.y,ht.width,ht.height),Z===0&&(M.matrix.copy(ut.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Q===!0&&M.cameras.push(ut)}const nt=s.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const Z=u.getDepthInformation(Y[0]);Z&&Z.isValid&&Z.texture&&m.init(t,Z,s.renderState)}}for(let Y=0;Y<x.length;Y++){const Q=v[Y],nt=x[Y];Q!==null&&nt!==void 0&&nt.update(Q,z,c||o)}F&&F(k,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),g=null}const J=new wm;J.setAnimationLoop(W),this.setAnimationLoop=function(k){F=k},this.dispose=function(){}}}const Es=new Gi,bM=new ge;function EM(n,t){function e(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,xm(n)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,w,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),u(_,p)):p.isMeshPhongMaterial?(r(_,p),h(_,p)):p.isMeshStandardMaterial?(r(_,p),d(_,p),p.isMeshPhysicalMaterial&&f(_,p,v)):p.isMeshMatcapMaterial?(r(_,p),g(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),m(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&a(_,p)):p.isPointsMaterial?l(_,p,w,x):p.isSpriteMaterial?c(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,e(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===yn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,e(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===yn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,e(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,e(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const w=t.get(p),x=w.envMap,v=w.envMapRotation;x&&(_.envMap.value=x,Es.copy(v),Es.x*=-1,Es.y*=-1,Es.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Es.y*=-1,Es.z*=-1),_.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(Es)),_.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform))}function a(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,w,x){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*w,_.scale.value=x*.5,p.map&&(_.map.value=p.map,e(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,e(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,e(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function u(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function d(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,w){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function m(_,p){const w=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function TM(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,x){const v=x.program;i.uniformBlockBinding(w,v)}function c(w,x){let v=s[w.id];v===void 0&&(g(w),v=h(w),s[w.id]=v,w.addEventListener("dispose",_));const R=x.program;i.updateUBOMapping(w,R);const y=t.render.frame;r[w.id]!==y&&(d(w),r[w.id]=y)}function h(w){const x=u();w.__bindingPointIndex=x;const v=n.createBuffer(),R=w.__size,y=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,R,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function u(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){const x=s[w.id],v=w.uniforms,R=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let y=0,E=v.length;y<E;y++){const b=Array.isArray(v[y])?v[y]:[v[y]];for(let S=0,M=b.length;S<M;S++){const P=b[S];if(f(P,y,S,R)===!0){const L=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let N=0;for(let q=0;q<I.length;q++){const V=I[q],j=m(V);typeof V=="number"||typeof V=="boolean"?(P.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,L+N,P.__data)):V.isMatrix3?(P.__data[0]=V.elements[0],P.__data[1]=V.elements[1],P.__data[2]=V.elements[2],P.__data[3]=0,P.__data[4]=V.elements[3],P.__data[5]=V.elements[4],P.__data[6]=V.elements[5],P.__data[7]=0,P.__data[8]=V.elements[6],P.__data[9]=V.elements[7],P.__data[10]=V.elements[8],P.__data[11]=0):(V.toArray(P.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,x,v,R){const y=w.value,E=x+"_"+v;if(R[E]===void 0)return typeof y=="number"||typeof y=="boolean"?R[E]=y:R[E]=y.clone(),!0;{const b=R[E];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return R[E]=y,!0}else if(b.equals(y)===!1)return b.copy(y),!0}return!1}function g(w){const x=w.uniforms;let v=0;const R=16;for(let E=0,b=x.length;E<b;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,P=S.length;M<P;M++){const L=S[M],I=Array.isArray(L.value)?L.value:[L.value];for(let N=0,q=I.length;N<q;N++){const V=I[N],j=m(V),H=v%R,lt=H%j.boundary,ct=H+lt;v+=lt,ct!==0&&R-ct<j.storage&&(v+=R-ct),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=v,v+=j.storage}}}const y=v%R;return y>0&&(v+=R-y),w.__size=v,w.__cache={},this}function m(w){const x={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(x.boundary=4,x.storage=4):w.isVector2?(x.boundary=8,x.storage=8):w.isVector3||w.isColor?(x.boundary=16,x.storage=12):w.isVector4?(x.boundary=16,x.storage=16):w.isMatrix3?(x.boundary=48,x.storage=48):w.isMatrix4?(x.boundary=64,x.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),x}function _(w){const x=w.target;x.removeEventListener("dispose",_);const v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const w in s)n.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class AM{constructor(t={}){const{canvas:e=m_(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),m=new Int32Array(4);let _=null,p=null;const w=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Bi,this.toneMappingExposure=1;const v=this;let R=!1,y=0,E=0,b=null,S=-1,M=null;const P=new ye,L=new ye;let I=null;const N=new ie(0);let q=0,V=e.width,j=e.height,H=1,lt=null,ct=null;const F=new ye(0,0,V,j),W=new ye(0,0,V,j);let J=!1;const k=new Sm;let z=!1,Y=!1;const Q=new ge,nt=new ge,Z=new U,ot=new ye,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ut=!1;function xt(){return b===null?H:1}let D=i;function Mt(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pu}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){const O="webgl2";if(D=Mt(O,A),D===null)throw Mt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let dt,gt,pt,ft,it,C,T,X,st,rt,et,Ct,vt,St,$t,mt,At,zt,Gt,Rt,te,Kt,ve,B;function wt(){dt=new Ix(D),dt.init(),Kt=new _M(D,dt),gt=new Tx(D,dt,t,Kt),pt=new pM(D,dt),gt.reverseDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),ft=new Ux(D),it=new Qy,C=new gM(D,dt,pt,it,gt,Kt,ft),T=new Px(v),X=new Lx(v),st=new V_(D),ve=new bx(D,st),rt=new Dx(D,st,ft,ve),et=new kx(D,rt,st,ft),Gt=new Nx(D,gt,C),mt=new Ax(it),Ct=new Jy(v,T,X,dt,gt,ve,mt),vt=new EM(v,it),St=new eM,$t=new aM(dt),zt=new wx(v,T,X,pt,et,f,l),At=new dM(v,et,gt),B=new TM(D,ft,gt,pt),Rt=new Ex(D,dt,ft),te=new Fx(D,dt,ft),ft.programs=Ct.programs,v.capabilities=gt,v.extensions=dt,v.properties=it,v.renderLists=St,v.shadowMap=At,v.state=pt,v.info=ft}wt();const tt=new wM(v,D);this.xr=tt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(V,j,!1))},this.getSize=function(A){return A.set(V,j)},this.setSize=function(A,O,$=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,j=O,e.width=Math.floor(A*H),e.height=Math.floor(O*H),$===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(V*H,j*H).floor()},this.setDrawingBufferSize=function(A,O,$){V=A,j=O,H=$,e.width=Math.floor(A*$),e.height=Math.floor(O*$),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(F)},this.setViewport=function(A,O,$,K){A.isVector4?F.set(A.x,A.y,A.z,A.w):F.set(A,O,$,K),pt.viewport(P.copy(F).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(W)},this.setScissor=function(A,O,$,K){A.isVector4?W.set(A.x,A.y,A.z,A.w):W.set(A,O,$,K),pt.scissor(L.copy(W).multiplyScalar(H).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(A){pt.setScissorTest(J=A)},this.setOpaqueSort=function(A){lt=A},this.setTransparentSort=function(A){ct=A},this.getClearColor=function(A){return A.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(A=!0,O=!0,$=!0){let K=0;if(A){let G=!1;if(b!==null){const _t=b.texture.format;G=_t===Fu||_t===Du||_t===Iu}if(G){const _t=b.texture.type,Et=_t===_i||_t===zs||_t===zo||_t===Ir||_t===Ru||_t===Lu,Lt=zt.getClearColor(),It=zt.getClearAlpha(),Ht=Lt.r,Yt=Lt.g,Dt=Lt.b;Et?(g[0]=Ht,g[1]=Yt,g[2]=Dt,g[3]=It,D.clearBufferuiv(D.COLOR,0,g)):(m[0]=Ht,m[1]=Yt,m[2]=Dt,m[3]=It,D.clearBufferiv(D.COLOR,0,m))}else K|=D.COLOR_BUFFER_BIT}O&&(K|=D.DEPTH_BUFFER_BIT),$&&(K|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),St.dispose(),$t.dispose(),it.dispose(),T.dispose(),X.dispose(),et.dispose(),ve.dispose(),B.dispose(),Ct.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Vd),tt.removeEventListener("sessionend",Hd),xs.stop()};function at(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=ft.autoReset,O=At.enabled,$=At.autoUpdate,K=At.needsUpdate,G=At.type;wt(),ft.autoReset=A,At.enabled=O,At.autoUpdate=$,At.needsUpdate=K,At.type=G}function bt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){const O=A.target;O.removeEventListener("dispose",qt),Re(O)}function Re(A){Qe(A),it.remove(A)}function Qe(A){const O=it.get(A).programs;O!==void 0&&(O.forEach(function($){Ct.releaseProgram($)}),A.isShaderMaterial&&Ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,K,G,_t){O===null&&(O=ht);const Et=G.isMesh&&G.matrixWorld.determinant()<0,Lt=a2(A,O,$,K,G);pt.setMaterial(K,Et);let It=$.index,Ht=1;if(K.wireframe===!0){if(It=rt.getWireframeAttribute($),It===void 0)return;Ht=2}const Yt=$.drawRange,Dt=$.attributes.position;let re=Yt.start*Ht,xe=(Yt.start+Yt.count)*Ht;_t!==null&&(re=Math.max(re,_t.start*Ht),xe=Math.min(xe,(_t.start+_t.count)*Ht)),It!==null?(re=Math.max(re,0),xe=Math.min(xe,It.count)):Dt!=null&&(re=Math.max(re,0),xe=Math.min(xe,Dt.count));const Me=xe-re;if(Me<0||Me===1/0)return;ve.setup(G,K,Lt,$,It);let gn,ce=Rt;if(It!==null&&(gn=st.get(It),ce=te,ce.setIndex(gn)),G.isMesh)K.wireframe===!0?(pt.setLineWidth(K.wireframeLinewidth*xt()),ce.setMode(D.LINES)):ce.setMode(D.TRIANGLES);else if(G.isLine){let kt=K.linewidth;kt===void 0&&(kt=1),pt.setLineWidth(kt*xt()),G.isLineSegments?ce.setMode(D.LINES):G.isLineLoop?ce.setMode(D.LINE_LOOP):ce.setMode(D.LINE_STRIP)}else G.isPoints?ce.setMode(D.POINTS):G.isSprite&&ce.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ce.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ce.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const kt=G._multiDrawStarts,Ei=G._multiDrawCounts,he=G._multiDrawCount,jn=It?st.get(It).bytesPerElement:1,$s=it.get(K).currentProgram.getUniforms();for(let Sn=0;Sn<he;Sn++)$s.setValue(D,"_gl_DrawID",Sn),ce.render(kt[Sn]/jn,Ei[Sn])}else if(G.isInstancedMesh)ce.renderInstances(re,Me,G.count);else if($.isInstancedBufferGeometry){const kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ei=Math.min($.instanceCount,kt);ce.renderInstances(re,Me,Ei)}else ce.render(re,Me)};function de(A,O,$){A.transparent===!0&&A.side===fn&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,ra(A,O,$),A.side=fs,A.needsUpdate=!0,ra(A,O,$),A.side=fn):ra(A,O,$)}this.compile=function(A,O,$=null){$===null&&($=A),p=$t.get($),p.init(O),x.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),A!==$&&A.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const K=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const _t=G.material;if(_t)if(Array.isArray(_t))for(let Et=0;Et<_t.length;Et++){const Lt=_t[Et];de(Lt,$,G),K.add(Lt)}else de(_t,$,G),K.add(_t)}),x.pop(),p=null,K},this.compileAsync=function(A,O,$=null){const K=this.compile(A,O,$);return new Promise(G=>{function _t(){if(K.forEach(function(Et){it.get(Et).currentProgram.isReady()&&K.delete(Et)}),K.size===0){G(A);return}setTimeout(_t,10)}dt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Yn=null;function bi(A){Yn&&Yn(A)}function Vd(){xs.stop()}function Hd(){xs.start()}const xs=new wm;xs.setAnimationLoop(bi),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(A){Yn=A,tt.setAnimationLoop(A),A===null?xs.stop():xs.start()},tt.addEventListener("sessionstart",Vd),tt.addEventListener("sessionend",Hd),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(O),O=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,b),p=$t.get(A,x.length),p.init(O),x.push(p),nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),k.setFromProjectionMatrix(nt),Y=this.localClippingEnabled,z=mt.init(this.clippingPlanes,Y),_=St.get(A,w.length),_.init(),w.push(_),tt.enabled===!0&&tt.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&Xl(_t,O,-1/0,v.sortObjects)}Xl(A,O,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(lt,ct),ut=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,ut&&zt.addToRenderList(_,A),this.info.render.frame++,z===!0&&mt.beginShadows();const $=p.state.shadowsArray;At.render($,A,O),z===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=_.opaque,G=_.transmissive;if(p.setupLights(),O.isArrayCamera){const _t=O.cameras;if(G.length>0)for(let Et=0,Lt=_t.length;Et<Lt;Et++){const It=_t[Et];Xd(K,G,A,It)}ut&&zt.render(A);for(let Et=0,Lt=_t.length;Et<Lt;Et++){const It=_t[Et];Wd(_,A,It,It.viewport)}}else G.length>0&&Xd(K,G,A,O),ut&&zt.render(A),Wd(_,A,O);b!==null&&(C.updateMultisampleRenderTarget(b),C.updateRenderTargetMipmap(b)),A.isScene===!0&&A.onAfterRender(v,A,O),ve.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],z===!0&&mt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?_=w[w.length-1]:_=null};function Xl(A,O,$,K){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||k.intersectsSprite(A)){K&&ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(nt);const Et=et.update(A),Lt=A.material;Lt.visible&&_.push(A,Et,Lt,$,ot.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||k.intersectsObject(A))){const Et=et.update(A),Lt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ot.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),ot.copy(Et.boundingSphere.center)),ot.applyMatrix4(A.matrixWorld).applyMatrix4(nt)),Array.isArray(Lt)){const It=Et.groups;for(let Ht=0,Yt=It.length;Ht<Yt;Ht++){const Dt=It[Ht],re=Lt[Dt.materialIndex];re&&re.visible&&_.push(A,Et,re,$,ot.z,Dt)}}else Lt.visible&&_.push(A,Et,Lt,$,ot.z,null)}}const _t=A.children;for(let Et=0,Lt=_t.length;Et<Lt;Et++)Xl(_t[Et],O,$,K)}function Wd(A,O,$,K){const G=A.opaque,_t=A.transmissive,Et=A.transparent;p.setupLightsView($),z===!0&&mt.setGlobalState(v.clippingPlanes,$),K&&pt.viewport(P.copy(K)),G.length>0&&sa(G,O,$),_t.length>0&&sa(_t,O,$),Et.length>0&&sa(Et,O,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Xd(A,O,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new ps(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?jr:_i,minFilter:Ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const _t=p.state.transmissionRenderTarget[K.id],Et=K.viewport||P;_t.setSize(Et.z,Et.w);const Lt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(N),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),ut&&zt.render($);const It=v.toneMapping;v.toneMapping=Bi;const Ht=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),z===!0&&mt.setGlobalState(v.clippingPlanes,K),sa(A,$,K),C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Dt=0,re=O.length;Dt<re;Dt++){const xe=O[Dt],Me=xe.object,gn=xe.geometry,ce=xe.material,kt=xe.group;if(ce.side===fn&&Me.layers.test(K.layers)){const Ei=ce.side;ce.side=yn,ce.needsUpdate=!0,qd(Me,$,K,gn,ce,kt),ce.side=Ei,ce.needsUpdate=!0,Yt=!0}}Yt===!0&&(C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t))}v.setRenderTarget(Lt),v.setClearColor(N,q),Ht!==void 0&&(K.viewport=Ht),v.toneMapping=It}function sa(A,O,$){const K=O.isScene===!0?O.overrideMaterial:null;for(let G=0,_t=A.length;G<_t;G++){const Et=A[G],Lt=Et.object,It=Et.geometry,Ht=K===null?Et.material:K,Yt=Et.group;Lt.layers.test($.layers)&&qd(Lt,O,$,It,Ht,Yt)}}function qd(A,O,$,K,G,_t){A.onBeforeRender(v,O,$,K,G,_t),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(v,O,$,K,A,_t),G.transparent===!0&&G.side===fn&&G.forceSinglePass===!1?(G.side=yn,G.needsUpdate=!0,v.renderBufferDirect($,O,K,G,A,_t),G.side=fs,G.needsUpdate=!0,v.renderBufferDirect($,O,K,G,A,_t),G.side=fn):v.renderBufferDirect($,O,K,G,A,_t),A.onAfterRender(v,O,$,K,G,_t)}function ra(A,O,$){O.isScene!==!0&&(O=ht);const K=it.get(A),G=p.state.lights,_t=p.state.shadowsArray,Et=G.state.version,Lt=Ct.getParameters(A,G.state,_t,O,$),It=Ct.getProgramCacheKey(Lt);let Ht=K.programs;K.environment=A.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(A.isMeshStandardMaterial?X:T).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ht===void 0&&(A.addEventListener("dispose",qt),Ht=new Map,K.programs=Ht);let Yt=Ht.get(It);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===Et)return jd(A,Lt),Yt}else Lt.uniforms=Ct.getUniforms(A),A.onBeforeCompile(Lt,v),Yt=Ct.acquireProgram(Lt,It),Ht.set(It,Yt),K.uniforms=Lt.uniforms;const Dt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=mt.uniform),jd(A,Lt),K.needsLights=c2(A),K.lightsStateVersion=Et,K.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.lightProbe.value=G.state.probe,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.directionalShadowMap.value=G.state.directionalShadowMap,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotShadowMap.value=G.state.spotShadowMap,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMap.value=G.state.pointShadowMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function Yd(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Ka.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function jd(A,O){const $=it.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function a2(A,O,$,K,G){O.isScene!==!0&&(O=ht),C.resetTextureUnits();const _t=O.fog,Et=K.isMeshStandardMaterial?O.environment:null,Lt=b===null?v.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:$r,It=(K.isMeshStandardMaterial?X:T).get(K.envMap||Et),Ht=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Yt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Dt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,xe=!!$.morphAttributes.color;let Me=Bi;K.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Me=v.toneMapping);const gn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ce=gn!==void 0?gn.length:0,kt=it.get(K),Ei=p.state.lights;if(z===!0&&(Y===!0||A!==M)){const On=A===M&&K.id===S;mt.setState(K,A,On)}let he=!1;K.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ei.state.version||kt.outputColorSpace!==Lt||G.isBatchedMesh&&kt.batching===!1||!G.isBatchedMesh&&kt.batching===!0||G.isBatchedMesh&&kt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&kt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&kt.instancing===!1||!G.isInstancedMesh&&kt.instancing===!0||G.isSkinnedMesh&&kt.skinning===!1||!G.isSkinnedMesh&&kt.skinning===!0||G.isInstancedMesh&&kt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&kt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&kt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&kt.instancingMorph===!1&&G.morphTexture!==null||kt.envMap!==It||K.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==mt.numPlanes||kt.numIntersection!==mt.numIntersection)||kt.vertexAlphas!==Ht||kt.vertexTangents!==Yt||kt.morphTargets!==Dt||kt.morphNormals!==re||kt.morphColors!==xe||kt.toneMapping!==Me||kt.morphTargetsCount!==ce)&&(he=!0):(he=!0,kt.__version=K.version);let jn=kt.currentProgram;he===!0&&(jn=ra(K,O,G));let $s=!1,Sn=!1,po=!1;const Se=jn.getUniforms(),oi=kt.uniforms;if(pt.useProgram(jn.program)&&($s=!0,Sn=!0,po=!0),K.id!==S&&(S=K.id,Sn=!0),$s||M!==A){pt.buffers.depth.getReversed()?(Q.copy(A.projectionMatrix),__(Q),v_(Q),Se.setValue(D,"projectionMatrix",Q)):Se.setValue(D,"projectionMatrix",A.projectionMatrix),Se.setValue(D,"viewMatrix",A.matrixWorldInverse);const qi=Se.map.cameraPosition;qi!==void 0&&qi.setValue(D,Z.setFromMatrixPosition(A.matrixWorld)),gt.logarithmicDepthBuffer&&Se.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Se.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,Sn=!0,po=!0)}if(G.isSkinnedMesh){Se.setOptional(D,G,"bindMatrix"),Se.setOptional(D,G,"bindMatrixInverse");const On=G.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Se.setValue(D,"boneTexture",On.boneTexture,C))}G.isBatchedMesh&&(Se.setOptional(D,G,"batchingTexture"),Se.setValue(D,"batchingTexture",G._matricesTexture,C),Se.setOptional(D,G,"batchingIdTexture"),Se.setValue(D,"batchingIdTexture",G._indirectTexture,C),Se.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Se.setValue(D,"batchingColorTexture",G._colorsTexture,C));const mo=$.morphAttributes;if((mo.position!==void 0||mo.normal!==void 0||mo.color!==void 0)&&Gt.update(G,$,jn),(Sn||kt.receiveShadow!==G.receiveShadow)&&(kt.receiveShadow=G.receiveShadow,Se.setValue(D,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(oi.envMap.value=It,oi.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&O.environment!==null&&(oi.envMapIntensity.value=O.environmentIntensity),Sn&&(Se.setValue(D,"toneMappingExposure",v.toneMappingExposure),kt.needsLights&&l2(oi,po),_t&&K.fog===!0&&vt.refreshFogUniforms(oi,_t),vt.refreshMaterialUniforms(oi,K,H,j,p.state.transmissionRenderTarget[A.id]),Ka.upload(D,Yd(kt),oi,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ka.upload(D,Yd(kt),oi,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Se.setValue(D,"center",G.center),Se.setValue(D,"modelViewMatrix",G.modelViewMatrix),Se.setValue(D,"normalMatrix",G.normalMatrix),Se.setValue(D,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const On=K.uniformsGroups;for(let qi=0,Yi=On.length;qi<Yi;qi++){const $d=On[qi];B.update($d,jn),B.bind($d,jn)}}return jn}function l2(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function c2(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(A,O,$){it.get(A.texture).__webglTexture=O,it.get(A.depthTexture).__webglTexture=$;const K=it.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const $=it.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){b=A,y=O,E=$;let K=!0,G=null,_t=!1,Et=!1;if(A){const It=it.get(A);if(It.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(D.FRAMEBUFFER,null),K=!1;else if(It.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(It.__hasExternalTextures)C.rebindTextures(A,it.get(A.texture).__webglTexture,it.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Dt=A.depthTexture;if(It.__boundDepthTexture!==Dt){if(Dt!==null&&it.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const Ht=A.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Et=!0);const Yt=it.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?G=Yt[O][$]:G=Yt[O],_t=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?G=it.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?G=Yt[$]:G=Yt,P.copy(A.viewport),L.copy(A.scissor),I=A.scissorTest}else P.copy(F).multiplyScalar(H).floor(),L.copy(W).multiplyScalar(H).floor(),I=J;if(pt.bindFramebuffer(D.FRAMEBUFFER,G)&&K&&pt.drawBuffers(A,G),pt.viewport(P),pt.scissor(L),pt.setScissorTest(I),_t){const It=it.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,It.__webglTexture,$)}else if(Et){const It=it.get(A.texture),Ht=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,It.__webglTexture,$||0,Ht)}S=-1},this.readRenderTargetPixels=function(A,O,$,K,G,_t,Et){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){pt.bindFramebuffer(D.FRAMEBUFFER,Lt);try{const It=A.texture,Ht=It.format,Yt=It.type;if(!gt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-K&&$>=0&&$<=A.height-G&&D.readPixels(O,$,K,G,Kt.convert(Ht),Kt.convert(Yt),_t)}finally{const It=b!==null?it.get(b).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,K,G,_t,Et){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=it.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Et!==void 0&&(Lt=Lt[Et]),Lt){const It=A.texture,Ht=It.format,Yt=It.type;if(!gt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-K&&$>=0&&$<=A.height-G){pt.bindFramebuffer(D.FRAMEBUFFER,Lt);const Dt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.bufferData(D.PIXEL_PACK_BUFFER,_t.byteLength,D.STREAM_READ),D.readPixels(O,$,K,G,Kt.convert(Ht),Kt.convert(Yt),0);const re=b!==null?it.get(b).__webglFramebuffer:null;pt.bindFramebuffer(D.FRAMEBUFFER,re);const xe=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await g_(D,xe,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Dt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_t),D.deleteBuffer(Dt),D.deleteSync(xe),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,$=0){A.isTexture!==!0&&(Ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const K=Math.pow(2,-$),G=Math.floor(A.image.width*K),_t=Math.floor(A.image.height*K),Et=O!==null?O.x:0,Lt=O!==null?O.y:0;C.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,$,0,0,Et,Lt,G,_t),pt.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,K=null,G=0){A.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,A=arguments[1],O=arguments[2],G=arguments[3]||0,$=null);let _t,Et,Lt,It,Ht,Yt,Dt,re,xe;const Me=A.isCompressedTexture?A.mipmaps[G]:A.image;$!==null?(_t=$.max.x-$.min.x,Et=$.max.y-$.min.y,Lt=$.isBox3?$.max.z-$.min.z:1,It=$.min.x,Ht=$.min.y,Yt=$.isBox3?$.min.z:0):(_t=Me.width,Et=Me.height,Lt=Me.depth||1,It=0,Ht=0,Yt=0),K!==null?(Dt=K.x,re=K.y,xe=K.z):(Dt=0,re=0,xe=0);const gn=Kt.convert(O.format),ce=Kt.convert(O.type);let kt;O.isData3DTexture?(C.setTexture3D(O,0),kt=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(C.setTexture2DArray(O,0),kt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(O,0),kt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);const Ei=D.getParameter(D.UNPACK_ROW_LENGTH),he=D.getParameter(D.UNPACK_IMAGE_HEIGHT),jn=D.getParameter(D.UNPACK_SKIP_PIXELS),$s=D.getParameter(D.UNPACK_SKIP_ROWS),Sn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,It),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ht),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);const po=A.isDataArrayTexture||A.isData3DTexture,Se=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const oi=it.get(A),mo=it.get(O),On=it.get(oi.__renderTarget),qi=it.get(mo.__renderTarget);pt.bindFramebuffer(D.READ_FRAMEBUFFER,On.__webglFramebuffer),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,qi.__webglFramebuffer);for(let Yi=0;Yi<Lt;Yi++)po&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(A).__webglTexture,G,Yt+Yi),A.isDepthTexture?(Se&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,it.get(O).__webglTexture,G,xe+Yi),D.blitFramebuffer(It,Ht,_t,Et,Dt,re,_t,Et,D.DEPTH_BUFFER_BIT,D.NEAREST)):Se?D.copyTexSubImage3D(kt,G,Dt,re,xe+Yi,It,Ht,_t,Et):D.copyTexSubImage2D(kt,G,Dt,re,xe+Yi,It,Ht,_t,Et);pt.bindFramebuffer(D.READ_FRAMEBUFFER,null),pt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Se?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(kt,G,Dt,re,xe,_t,Et,Lt,gn,ce,Me.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(kt,G,Dt,re,xe,_t,Et,Lt,gn,Me.data):D.texSubImage3D(kt,G,Dt,re,xe,_t,Et,Lt,gn,ce,Me):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,G,Dt,re,_t,Et,gn,ce,Me.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,G,Dt,re,Me.width,Me.height,gn,Me.data):D.texSubImage2D(D.TEXTURE_2D,G,Dt,re,_t,Et,gn,ce,Me);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ei),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,he),D.pixelStorei(D.UNPACK_SKIP_PIXELS,jn),D.pixelStorei(D.UNPACK_SKIP_ROWS,$s),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Sn),G===0&&O.generateMipmaps&&D.generateMipmap(kt),pt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,$=null,K=null,G=0){return A.isTexture!==!0&&(Ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,K=arguments[1]||null,A=arguments[2],O=arguments[3],G=arguments[4]||0),Ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,$,K,G)},this.initRenderTarget=function(A){it.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){y=0,E=0,b=null,pt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class Za extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rm extends $e{constructor(t=null,e=1,i=1,s,r,o,a,l,c=pn,h=pn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class PM extends $o{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const jf=new ge,$h=new xl,Aa=new vl,Pa=new U;class pi extends mn{constructor(t=new ue,e=new PM){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;jf.copy(s).invert(),$h.copy(t.ray).applyMatrix4(jf);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,m=f;g<m;g++){const _=c.getX(g);Pa.fromBufferAttribute(u,_),$f(Pa,_,l,s,t,e,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,m=f;g<m;g++)Pa.fromBufferAttribute(u,g),$f(Pa,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $f(n,t,e,i,s,r,o){const a=$h.distanceSqToPoint(n);if(a<e){const l=new U;$h.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class CM extends $e{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class RM{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Qt:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new U,s=[],r=[],o=[],a=new U,l=new ge;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ke(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ke(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Bu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const Ca=new U,yc=new Bu,Mc=new Bu,Sc=new Bu;class Kf extends RM{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ca.subVectors(s[0],s[1]).add(s[0]),c=Ca);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ca.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ca),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(h),f);m<1e-4&&(m=1),g<1e-4&&(g=m),_<1e-4&&(_=m),yc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,m,_),Mc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,m,_),Sc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,m,_)}else this.curveType==="catmullrom"&&(yc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Mc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Sc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(yc.calc(l),Mc.calc(l),Sc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class ol extends ue{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new U,h=new Qt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(a,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ol(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ml extends ue{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const m=[],_=i/2;let p=0;w(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function w(){const v=new U,R=new U;let y=0;const E=(e-t)/i;for(let b=0;b<=r;b++){const S=[],M=b/r,P=M*(e-t)+t;for(let L=0;L<=s;L++){const I=L/s,N=I*l+a,q=Math.sin(N),V=Math.cos(N);R.x=P*q,R.y=-M*i+_,R.z=P*V,u.push(R.x,R.y,R.z),v.set(q,E,V).normalize(),d.push(v.x,v.y,v.z),f.push(I,1-M),S.push(g++)}m.push(S)}for(let b=0;b<s;b++)for(let S=0;S<r;S++){const M=m[S][b],P=m[S+1][b],L=m[S+1][b+1],I=m[S][b+1];(t>0||S!==0)&&(h.push(M,P,I),y+=3),(e>0||S!==r-1)&&(h.push(P,L,I),y+=3)}c.addGroup(p,y,0),p+=y}function x(v){const R=g,y=new Qt,E=new U;let b=0;const S=v===!0?t:e,M=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,_*M,0),d.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let L=0;L<=s;L++){const N=L/s*l+a,q=Math.cos(N),V=Math.sin(N);E.x=S*V,E.y=_*M,E.z=S*q,u.push(E.x,E.y,E.z),d.push(0,M,0),y.x=q*.5+.5,y.y=V*.5*M+.5,f.push(y.x,y.y),g++}for(let L=0;L<s;L++){const I=R+L,N=P+L;v===!0?h.push(N,N+1,I):h.push(N+1,N,I),b+=3}c.addGroup(p,b,v===!0?1:2),p+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ml(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ou extends ue{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new U,d=new U,f=[],g=[],m=[],_=[];for(let p=0;p<=i;p++){const w=[],x=p/i;let v=0;p===0&&o===0?v=.5/e:p===i&&l===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const y=R/e;u.x=-t*Math.cos(s+y*r)*Math.sin(o+x*a),u.y=t*Math.cos(o+x*a),u.z=t*Math.sin(s+y*r)*Math.sin(o+x*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),_.push(y+v,1-x),w.push(c++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<e;w++){const x=h[p][w+1],v=h[p][w],R=h[p+1][w],y=h[p+1][w+1];(p!==0||o>0)&&f.push(x,v,y),(p!==i-1||l<Math.PI)&&f.push(v,R,y)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ou(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zu extends ue{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new U,u=new U,d=new U;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const m=g/s*r,_=f/i*Math.PI*2;u.x=(t+e*Math.cos(_))*Math.cos(m),u.y=(t+e*Math.cos(_))*Math.sin(m),u.z=e*Math.sin(_),a.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const m=(s+1)*f+g-1,_=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,w=(s+1)*f+g;o.push(m,_,w),o.push(_,p,w)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zu(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}const Zf=new ge;class Lm{constructor(t,e,i=0,s=1/0){this.ray=new xl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zf),this}intersectObject(t,e=!0,i=[]){return Kh(t,this,i,e),i.sort(Jf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Kh(t[s],this,i,e);return i.sort(Jf),i}}function Jf(n,t){return n.distance-t.distance}function Kh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,a=r.length;o<a;o++)Kh(r[o],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pu}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pu);const Fs={classicEmerald:{id:"classicEmerald",name:"锦绣赤金",swatch:"linear-gradient(135deg, #ffd87d 0%, #e03a32 100%)",accent:"#ffd479",accentSoft:"rgba(255, 212, 121, 0.25)",palette:[[2.95,2.1,.76],[3.05,.34,.24],[3.42,3.08,2.52],[2.15,.16,.16],[4.05,2.48,.92]],starBody:[3.85,2.55,.92],starCore:[10.4,9.4,7.2],skyBase:[.008,.018,.044],skyGlow:[.022,.044,.095],floorHaze:[.014,.026,.052],ribbonColor:[3.15,2.35,1.12],textColor:"#fff2d2",textShadow:"0 1px 2px #000, 0 0 8px #ffd479, 0 0 22px #c83e2b",sparkColors:[[4.1,2.85,.95],[3.8,1.05,.75],[4.2,3.65,2.45]]},pinkGold:{id:"pinkGold",name:"香槟流金",swatch:"linear-gradient(135deg, #fff1c9 0%, #d98d5c 100%)",accent:"#f9dda0",accentSoft:"rgba(249, 221, 160, 0.24)",palette:[[2.92,2.24,1.02],[2.48,1.38,1.18],[3.38,3.16,2.82],[1.62,.86,.62],[4.05,3.25,1.78]],starBody:[3.75,2.65,1.05],starCore:[10,9.3,7.4],skyBase:[.005,.005,.01],skyGlow:[.016,.01,.009],floorHaze:[.032,.02,.01],ribbonColor:[3.12,2.52,1.65],textColor:"#fff4df",textShadow:"0 1px 2px #000, 0 0 8px #f8dca0, 0 0 20px #c9864c",sparkColors:[[4.1,3.2,1.45],[3.7,2,1.65],[4.3,4,3.4]]},auroraIce:{id:"auroraIce",name:"青岚曙光",swatch:"linear-gradient(135deg, #ffd894 0%, #38baa3 100%)",accent:"#8cf2dc",accentSoft:"rgba(140, 242, 220, 0.24)",palette:[[2.72,2.04,1.02],[.68,2.28,2.02],[2.98,3.32,3.28],[.36,1.18,1.48],[3.75,2.38,1.25]],starBody:[3.25,2.55,1.32],starCore:[9.6,9.8,8.5],skyBase:[.003,.007,.01],skyGlow:[.006,.015,.018],floorHaze:[.012,.025,.028],ribbonColor:[2.75,2.48,1.68],textColor:"#e8fff9",textShadow:"0 1px 2px #000, 0 0 8px #8cf2dc, 0 0 20px #2b9488",sparkColors:[[1.45,3.55,3.25],[3.85,2.65,1.25],[3.95,4.1,4]]},violetNebula:{id:"violetNebula",name:"紫霞烟火",swatch:"linear-gradient(135deg, #ffc288 0%, #c66bff 100%)",accent:"#f0b8ff",accentSoft:"rgba(240, 184, 255, 0.24)",palette:[[2.88,1.92,1.14],[2.26,.92,2.22],[3.22,2.86,3.45],[1.18,.56,1.95],[3.55,2.38,3.65]],starBody:[3.35,2.15,2.85],starCore:[9.8,9,10.2],skyBase:[.007,.004,.011],skyGlow:[.016,.007,.021],floorHaze:[.026,.012,.03],ribbonColor:[2.98,2.1,2.65],textColor:"#f8e9ff",textShadow:"0 1px 2px #000, 0 0 8px #e8a8ff, 0 0 20px #a258ff",sparkColors:[[3.6,2,4.1],[3.95,2.35,1.35],[4.15,3.85,4.4]]}},LM=["classicEmerald","pinkGold","auroraIce","violetNebula"],hr={low:{id:"low",label:"流畅",scaleDesktop:.16,scaleMobile:.12,maxDpr:1,maxDim:1280,sizeBoost:1.24},medium:{id:"medium",label:"标准",scaleDesktop:.4,scaleMobile:.26,maxDpr:1.25,maxDim:1600,sizeBoost:1.12},high:{id:"high",label:"精细",scaleDesktop:.56,scaleMobile:.35,maxDpr:1.5,maxDim:1920,sizeBoost:1.04}},Ls={bridge:{id:"bridge",name:"万家灯火",shortName:"星桥",subtitle:"星桥花树 · 乌篷画舫 · 一望无际万家灯火",starHeight:24.5,starScale:.32,skySpriteMode:0,lanternDensity:1,fireworkPace:1,cartoonPace:0,animCenterA:[0,4.2,0],animCenterB:[0,.2,-6.5],camera:{desktopDist:22,portraitDist:27.6,pitch:.215,targetYDesktop:4.1,targetYPortrait:4.25,yaw:-Math.PI/2},crownBurst:[0,8.2,2]},lanterns:{id:"lanterns",name:"千灯天河",shortName:"天灯",subtitle:"漫天孔明灯海 · 画舫摇橹 · 河灯锦鲤",starHeight:24.5,starScale:.3,skySpriteMode:0,lanternDensity:1.48,fireworkPace:.78,cartoonPace:0,animCenterA:[0,4.2,0],animCenterB:[0,.2,-6.5],camera:{desktopDist:20.6,portraitDist:26.2,pitch:.195,targetYDesktop:4.25,targetYPortrait:4.4,yaw:-Math.PI/2},crownBurst:[0,8.5,2]},gala:{id:"gala",name:"烟火江南",shortName:"烟火",subtitle:"登高瞰水乡 · 漫天盛世烟花 · 跨年压轴",starHeight:25,starScale:.34,skySpriteMode:0,lanternDensity:.88,fireworkPace:1.48,cartoonPace:0,animCenterA:[0,4.2,0],animCenterB:[0,.2,-6.5],camera:{desktopDist:24,portraitDist:29.4,pitch:.265,targetYDesktop:4.25,targetYPortrait:4.4,yaw:-Math.PI/2},crownBurst:[0,9.2,6]}},Ra=["bridge","lanterns","gala"],to="bridge";function zi(n){return n==="disney"||n==="castle"?Ls.bridge:n==="tangled"?Ls.lanterns:n==="carnival"||n==="temple"?Ls.gala:Ls[n]||Ls[to]}const Xt=Math.PI*2,Ur=(n,t,e)=>Math.max(t,Math.min(e,n)),Ye=n=>{const t=Ur(n,0,1);return t*t*(3-2*t)},Jt=(n,t,e)=>n+(t-n)*e;class Vo{constructor(t=2027){this.s=t|0||1}rand(){let t=this.s;return t^=t<<13,t^=t>>>17,t^=t<<5,this.s=t,(t>>>0)/4294967296}between(t,e){return t+(e-t)*this.rand()}int(t){return Math.floor(this.rand()*t)}normal(t=0,e=1){const i=Math.max(1e-7,this.rand()),s=this.rand();return t+e*Math.sqrt(-2*Math.log(i))*Math.cos(Xt*s)}pick(t,e){if(!e)return t[this.int(t.length)];let i=this.rand();for(let s=0;s<t.length;s++)if(i-=e[s],i<=0)return t[s];return t[t.length-1]}}function IM(n,t=2027){const e=new Vo(t),i=new Vo(t+82e5),s=[],r=[],o=[],a=[],l=[],c=[],h=[],u=[],d=[],f=R=>Math.max(1,Math.round(R*n)),g=(R,y,E,b,S)=>{if(b===4||b===5||b===12)return[R,y,E];const M=Math.atan2(E,R)+S.normal(0,.72)+y*.22,P=b===0||b===13||b===14?S.between(7,20.5):S.between(3.8,15.2),L=S.between(-.68,.78),I=5+Math.sin(L)*P*.68+S.normal(0,.45),N=Math.cos(L)*P;return[N*Math.cos(M),I,N*Math.sin(M)]},m=(R,y,E,b,S,M,P,L,I={})=>{const N=I.rGen||e,q=I.speed??0,V=I.rgb,j=V?I.mix??.74:0,H=I.anim;s.push(R,y,E);const[lt,ct,F]=g(R,y,E,L,N);r.push(lt,ct,F),o.push(b,S,M),a.push(V?V[0]:0,V?V[1]:0,V?V[2]:0,j),l.push(H?H[0]:0,H?H[1]:0,H?H[2]:0,H?H[3]:0),c.push(P),h.push(I.phase!==void 0?I.phase:N.between(0,Xt)),u.push(L),d.push(q)};return{rng:e,extra:i,n:f,add:m,addSegment:(R,y,E,b)=>{const S=Math.max(1,E),M=b.jitter??.018;for(let P=0;P<S;P++){const L=(P+e.rand()*.85)/S,I=Jt(R[0],y[0],L)+e.normal(0,M),N=Jt(R[1],y[1],L)+e.normal(0,M),q=Jt(R[2],y[2],L)+e.normal(0,M);m(I,N,q,b.role??0,e.between(b.gainMin??.75,b.gainMax??1.15),b.blend??.2,e.between(b.sizeMin??.044,b.sizeMax??.086),b.kind??2,b)}},addRing:(R,y,E,b,S,M={})=>{const P=Math.max(1,S),L=M.jitterR??.02,I=M.jitterY??.016,N=M.aStart??0,q=M.aSpan??Xt;for(let V=0;V<P;V++){const j=N+q*(V+e.rand()*.7)/P,H=b+e.normal(0,L),lt=y+e.normal(0,I);m(R+H*Math.cos(j),lt,E+H*Math.sin(j),M.role??0,e.between(M.gainMin??.72,M.gainMax??1.15),M.blend??.2,e.between(M.sizeMin??.045,M.sizeMax??.085),M.kind??2,M)}},addHangingLantern:(R,y,E,b,S,M=.08,P=e.between(0,Xt))=>{const L=[8,M,y+.35*b,0];m(R,y,E,1,1.15,.04,1.12*b,16,{rgb:[2.4,.4,.15],mix:.88,anim:L,phase:P,speed:.35});const I=Math.max(4,Math.round(S*.22));for(let N=0;N<I;N++){const q=e.between(0,Xt),V=b*e.between(.05,.28),j=y+e.between(-.55,.35)*b;m(R+V*Math.cos(q),j,E+V*Math.sin(q),0,e.between(.75,1.25),.15,.058,8,{rgb:[3.2,1.55,.42],mix:.78,anim:L,phase:P})}},addFountain:(R,y,E,b,S={})=>{const P=Math.max(8,Math.round(b/5)),L=S.spreadR??4.2,I=S.minVy??5.6,N=S.maxVy??9.2,q=!!S.water,V=S.speedMin??.34,j=S.speedMax??.58,H=S.coneBias??.62;for(let lt=0;lt<P;lt++){const ct=e.between(0,Xt),F=Math.pow(e.rand(),H),W=L*(.2+.8*F)*e.between(.86,1.16),J=Jt(N,I,F*.6)*e.between(.86,1.14),k=e.between(V,j),z=e.between(0,Xt),Y=e.rand()<.34,Q=R+e.normal(0,.12),nt=y+e.between(0,.14),Z=E+e.normal(0,.12);for(let ot=0;ot<5;ot++){const ht=ot/4,ut=(z-ht*.24+Xt)%Xt,xt=q?ot===0?[3.65,4.15,4.45]:e.rand()<.62?[1.45,3.15,4.15]:[3.65,3.05,1.85]:ot===0?[4.65,3.85,2.05]:Y?[4.15,2.65,.82]:[3.85,1.48,.45],D=(ot===0?e.between(1.38,1.85):e.between(.75,1.28))*(1-ht*.52),Mt=(ot===0?e.between(.092,.145):e.between(.052,.095))*(1-ht*.35);m(Q,nt,Z,q?2:4,D,.12,Mt,ot===0&&Y?10:2,{rgb:xt,mix:q?.82:.84,speed:k,phase:ut,anim:[q?10:1,ct,W,J]})}}m(R,y+.24,E,0,q?.58:.92,.1,q?.72:1.08,6,{rgb:q?[2.1,3.2,4]:[4.1,2.6,.88],mix:.78})},addSkyAtmosphere:(R=13500,y=2800,E=60)=>{for(let b=0;b<f(R);b++){const S=e.pick([0,2,1],[.44,.34,.22]);m(e.between(-48,48),e.between(-6,34),e.between(-48,48),S,e.between(.45,1.15),.15,e.between(.09,.21),4)}for(let b=0;b<f(y);b++){const S=e.pick([0,4,2,1],[.42,.26,.18,.14]);m(e.between(-20,20),e.between(-3.5,26),e.between(-20,20),S,e.between(.62,1.22),.2,e.between(.1,.24),5,{speed:e.between(.38,1.02)})}for(let b=0;b<f(E);b++){const S=e.pick([0,4,1],[.46,.3,.24]);m(e.between(-18,18),e.between(-2,20),e.between(-12,12),S,.24,.18,e.between(.48,1.08),12,{speed:e.between(.28,.72)})}},finish(){return{positions:s,scatterPositions:r,colorSpecs:o,customColors:a,anims:l,sizes:c,phases:h,kinds:u,speeds:d}}}}function Pn(n){if(n<=0)return Math.sin(n*.042)*.92*Ye(Math.abs(n)/22);const t=Math.sin((n-1.5)*.046)*2.95*Ye(n/26),e=Math.sin((n-14)*.022)*2.15*Ye((n-12)/48);return t+e}function ts(n){return n<=0?Jt(5.65,6.05,Ye(Math.abs(n)/28)):n<=55?Jt(5.65,3.85,Ye(n/55)):Jt(3.85,3.05,Ye((n-55)/60))}const Im={z:0,halfSpan:7.05,archR:3.3,archCenterY:.14,deckCrownY:4.18,deckEndY:1.72,depth:2.15};function La(n,t=Im){const e=Ur(Math.abs(n)/t.halfSpan,0,1);return t.deckEndY+(t.deckCrownY-t.deckEndY)*Math.pow(Math.cos(e*Math.PI*.5),1.32)}const Qf=[{...Im,id:"hero",isHero:!0},{id:"mid1",isHero:!1,z:27.5,halfSpan:5.75,archR:2.58,archCenterY:.1,deckCrownY:3.36,deckEndY:1.46,depth:1.65},{id:"mid2",isHero:!1,z:55.5,halfSpan:4.85,archR:2.12,archCenterY:.08,deckCrownY:2.82,deckEndY:1.24,depth:1.35},{id:"far3",isHero:!1,z:83.5,halfSpan:4.25,archR:1.78,archCenterY:.06,deckCrownY:2.42,deckEndY:1.1,depth:1.15},{id:"south",isHero:!1,z:-33.5,halfSpan:6.35,archR:2.75,archCenterY:.1,deckCrownY:3.55,deckEndY:1.52,depth:1.7}],DM=[{cx:8.15,cz:1.65,seed:1},{cx:-8.15,cz:1.65,seed:4.2}],t0=[{cx:20.5,baseY:2.15,cz:25.5,tiers:5,scale:1.08,seed:11.2},{cx:-21.2,baseY:2.05,cz:27.5,tiers:5,scale:1.05,seed:17.6},{cx:15.8,baseY:3.55,cz:62.5,tiers:5,scale:1.02,seed:23.4},{cx:-16.8,baseY:3.7,cz:66,tiers:5,scale:1.04,seed:31.8},{cx:34.5,baseY:4.65,cz:49,tiers:4,scale:.92,seed:41},{cx:-35.5,baseY:4.85,cz:52,tiers:4,scale:.92,seed:49.5}],FM=[{side:1,bx:13.45,bz:-1.1},{side:-1,bx:-13.45,bz:-1.1},{side:1,bx:11.4,bz:6.2},{side:-1,bx:-11.4,bz:6.2}];function UM(n){const t=Jt(-8.5,14,n),i=Pn(t)+Math.sin(n*Math.PI*2.2)*2.15*Math.sin(n*Math.PI),s=1.15+Math.sin(n*Math.PI)*5.2+n*2.4;return[i,s,t]}function NM(n,t="bridge"){const i=IM(n,t==="lanterns"?202791:t==="gala"?202792:202790),{rng:s,extra:r,n:o,add:a,addSegment:l,addHangingLantern:c,addSkyAtmosphere:h}=i,u=[3.15,2.15,.72],d=[4.25,3.25,1.38],f=[3.65,1.78,.45],g=[3.95,2.55,.96],m=[1.45,1.72,2.35],_=[1.15,1.55,2.55],p=[3.55,.48,.18],w=[2.85,.58,.98],x=[3.32,1.05,1.48],v=[3.55,1.15,1.62],R=[4.25,2.95,1.32],y=[3.85,1.25,.24],E=[4.25,2.55,.65],b=[2.75,1.65,.52],S=[2.95,.52,.22],M=[.62,1.08,2.15],P=(F,W,J)=>{for(let k=0;k<F.length-1;k++)l(F[k],F[k+1],W,J)},L=F=>{const W=Pn(F.z),J=F.halfSpan,k=F.archR,z=F.archCenterY,Y=F.depth*.5,Q=F.isHero,nt=Q?1:F.z>65?.18:F.z>40?.28:.44,Z=o(Math.round(13500*nt));for(let ot=0;ot<Z;ot++){const ht=s.between(-J,J),ut=s.between(-Y,Y),xt=La(ht,F),D=Math.abs(ht)<k,Mt=D?z+Math.sqrt(Math.max(0,k*k-ht*ht)):.08,dt=s.rand();if(dt<.36){const gt=.72+.42*Math.pow(Math.abs(Math.sin(ht*6.5)),4);a(W+ht,xt+s.normal(0,.018),F.z+ut,0,s.between(.45,.92)*gt,.2,s.between(.042,.082),1,{rgb:u,mix:.78})}else if(dt<.78){const gt=s.rand()<.5?-Y:Y,pt=s.between(Mt,xt),ft=Math.abs(pt-Mt)<.14||Math.abs(pt-xt)<.12;a(W+ht,pt,F.z+gt+s.normal(0,.02),ft?0:2,ft?s.between(1.05,1.48):s.between(.32,.68),.2,ft?s.between(.048,.092):s.between(.038,.072),ft?2:1,{rgb:ft?d:u,mix:.78})}else D&&a(W+ht,Mt+s.normal(0,.02),F.z+ut,0,s.between(.5,.92),.18,s.between(.042,.082),1,{rgb:f,mix:.78})}for(const ot of[-Y,Y]){const ht=F.z+ot,ut=[];for(let ft=0;ft<=28;ft++){const it=ft/28*Math.PI;ut.push([W+k*Math.cos(it),z+k*Math.sin(it),ht])}P(ut,o(Math.round(16*nt)),{rgb:d,mix:.84,gainMin:1.05,gainMax:1.52,sizeMin:.046,sizeMax:.086,jitter:.012});const xt=[],D=[],Mt=[],dt=Q?.56:.4,gt=Q?1.24:.74;for(let ft=0;ft<=24;ft++){const it=Jt(-J,J,ft/24),C=La(it,F);xt.push([W+it,C,ht]),D.push([W+it,C+dt,ht]),Mt.push([W+it,C+gt,ht])}P(xt,o(Math.round(14*nt)),{rgb:u,mix:.8,gainMin:.82,gainMax:1.22,jitter:.012}),P(D,o(Math.round(18*nt)),{rgb:d,mix:.84,gainMin:.98,gainMax:1.42,jitter:.012}),Q&&P(Mt,o(12),{rgb:u,mix:.82,gainMin:.72,gainMax:1.12,jitter:.01});const pt=Q?21:9;for(let ft=0;ft<pt;ft++){const it=Jt(-J+.22,J-.22,ft/(pt-1)),C=La(it,F);l([W+it,C,ht],[W+it,C+dt+.14,ht],o(Math.round(24*nt)),{rgb:d,mix:.82,gainMin:.88,gainMax:1.32,jitter:.012}),a(W+it,C+dt+.18,ht,4,1.3,.18,Q?.11:.08,11,{rgb:d,mix:.82}),Q&&ft%2===0&&l([W+it,C+dt,ht],[W+it,C+gt,ht],o(14),{rgb:u,mix:.78,gainMin:.65,gainMax:1,jitter:.01})}if(Q||ot<0){const ft=Q?25:F.z>65?9:13,it=Q?.56:F.z>65?.34:.42;for(let C=0;C<ft;C++){const T=Jt(-J+.28,J-.28,C/(ft-1)),X=La(T,F)+(Q?1.04:.68);c(W+T,X,ht*(Q?1.02:1),it,o(Q?22:8),.05,C*.55+ht)}}}};for(const F of Qf)L(F);const I=(F,W,J,k,z=1,Y=!1)=>{if(!Y)for(let Z=0;Z<o(2400*z);Z++){const ot=s.between(0,Xt),ht=2.82/Math.cos(ot%(Xt/8)-Xt/16),ut=s.rand()<.55?ht*s.between(.96,1.02):ht*Math.sqrt(s.rand()),xt=W+(s.rand()<.55?s.between(.05,1.05):1.05);a(F+ut*Math.cos(ot),xt,J+ut*Math.sin(ot),0,s.between(.42,.92),.2,s.between(.042,.082),1,{rgb:u,mix:.78})}let nt=W+1;k.forEach((Z,ot)=>{const ht=Z.y0+Z.wallH,xt=ot===k.length-1?.1:Z.wallR*.76,D=ht+Z.roofH;nt=Math.max(nt,D);for(let dt=0;dt<8;dt++){const gt=dt/8*Xt+Math.PI/8,pt=(dt+1)/8*Xt+Math.PI/8,ft=[F+Z.wallR*Math.cos(gt),Z.y0,J+Z.wallR*Math.sin(gt)],it=[F+Z.wallR*Math.cos(pt),Z.y0,J+Z.wallR*Math.sin(pt)];l(ft,[ft[0],ht,ft[2]],o(Math.round(36*z)),{rgb:d,mix:.8,gainMin:.82,gainMax:1.28,jitter:.014}),l([ft[0],Z.y0+.36,ft[2]],[it[0],Z.y0+.36,it[2]],o(Math.round(20*z)),{rgb:u,mix:.78,gainMin:.7,gainMax:1.08}),l([ft[0],ht,ft[2]],[it[0],ht,it[2]],o(Math.round(24*z)),{rgb:d,mix:.82,gainMin:.88,gainMax:1.32});const C=o(Math.round((Y?95:220)*z));for(let T=0;T<C;T++){const X=s.between(.08,.92),st=s.between(.14,.88),rt=Jt(ft[0],it[0],X),et=Jt(ft[2],it[2],X),Ct=Z.y0+st*Z.wallH,vt=Math.abs(Math.sin(X*Math.PI*4))<.16||Math.abs(Math.sin(st*Math.PI*3))<.16;a(rt,Ct,et,vt?0:3,vt?1.15:s.between(.75,1.32),.16,s.between(.044,.088),vt?2:3,{rgb:vt?d:g,mix:.82})}}for(let dt=0;dt<8;dt++){const gt=dt/8*Xt+Math.PI/8,pt=Math.cos(gt),ft=Math.sin(gt),it=o(Math.round((Y?44:95)*z));for(let C=0;C<it;C++){const T=C/Math.max(1,it),X=Jt(xt,Z.eaveR*1.15,T),st=Math.pow(T,.72)*Z.roofH,rt=Math.pow(Math.max(0,T-.52)/.48,2)*Z.lift,et=D-st+rt;a(F+X*pt,et,J+X*ft,0,s.between(1.12,1.62),.2,s.between(.048,.092),2,{rgb:d,mix:.84})}if(!Y||dt%2===0){const C=Z.eaveR*1.1,T=ht+Z.lift*.74-.22;c(F+C*pt,T,J+C*ft,Z.lanternScale,o(Math.round((Y?6:16)*z)),.07,dt*.9+F+ot)}}const Mt=o(Math.round((Y?950:2800)*z));for(let dt=0;dt<Mt;dt++){const gt=s.int(8),pt=gt/8*Xt+Math.PI/8,ft=(gt+1)/8*Xt+Math.PI/8,it=s.rand(),C=Math.pow(s.rand(),.76),T=Math.pow(Math.abs(it*2-1),1.85),X=Jt(xt,Z.eaveR*(.94+.16*T),C),st=Jt(X*Math.cos(pt),X*Math.cos(ft),it),rt=Jt(X*Math.sin(pt),X*Math.sin(ft),it),et=Math.pow(C,.74)*Z.roofH,Ct=Math.pow(Math.max(0,C-.58)/.42,2)*Z.lift*(.28+.72*T),vt=D-et+Ct,St=C>.93,$t=Math.abs(Math.sin(it*Math.PI*10))<.22;a(F+st,vt+s.normal(0,.012),J+rt,St?0:1,St?s.between(1.05,1.48):$t?s.between(.56,.96):s.between(.24,.52),.18,St?s.between(.048,.088):s.between(.036,.068),St?2:1,{rgb:St?d:$t?u:_,mix:.8})}}),l([F,nt-.05,J],[F,nt+1.15,J],o(Math.round(90*z)),{rgb:d,mix:.86,gainMin:1.05,gainMax:1.55,jitter:.015}),a(F,nt+1.22,J,4,1.45,.16,Y?.36:.32,10,{rgb:d,mix:.86})};for(const F of DM)I(F.cx,.12,F.cz,[{y0:1.15,wallH:1.8,wallR:2.02,eaveR:3.16,roofH:1.2,lift:.56,lanternScale:.38},{y0:3.72,wallH:1.54,wallR:1.56,eaveR:2.62,roofH:1.1,lift:.52,lanternScale:.34},{y0:6.02,wallH:1.26,wallR:1.14,eaveR:2.12,roofH:1.42,lift:.48,lanternScale:.3}],1,!1);for(const F of t0){const W=[];let J=F.baseY+.4;for(let k=0;k<F.tiers;k++){const z=k/Math.max(1,F.tiers-1),Y=Jt(1.58,.78,z)*F.scale,Q=Jt(1.58,1.12,z)*F.scale,nt=Jt(.92,1.08,z)*F.scale;W.push({y0:J,wallH:Q,wallR:Y,eaveR:Y*1.58,roofH:nt,lift:Jt(.4,.32,z)*F.scale,lanternScale:.34}),J+=Q+nt*.65}I(F.cx,F.baseY,F.cz,W,F.cz>45?.56:.78,!0)}for(const F of FM){const W=F.side,J=F.bz<2,k=[[F.bx+W*.25,.45,F.bz],[F.bx-W*.22,1.85,F.bz-.1],[F.bx-W*.68,3.15,F.bz-.22],[F.bx-W*1.15,4.25,F.bz-.35]];for(let Y=0;Y<k.length-1;Y++)l(k[Y],k[Y+1],o(J?260:140),{rgb:f,mix:.76,jitter:.14-Y*.03,gainMin:.58,gainMax:.98,sizeMin:.044,sizeMax:.08});const z=J?[{cx:F.bx-W*1.85,cy:3.65,cz:F.bz-.45,rad:1.08},{cx:F.bx-W*1.45,cy:4.85,cz:F.bz+.18,rad:1.18},{cx:F.bx-W*.35,cy:5.25,cz:F.bz-.15,rad:1.14},{cx:F.bx+W*.75,cy:4.55,cz:F.bz-.22,rad:1.02}]:[{cx:F.bx-W*1.15,cy:4.25,cz:F.bz-.25,rad:.98},{cx:F.bx+W*.35,cy:4.85,cz:F.bz+.1,rad:.96}];for(const Y of z){l(k[2],[Y.cx,Y.cy,Y.cz],o(75),{rgb:u,mix:.76,jitter:.04,gainMin:.5,gainMax:.86});const Q=J?34:22;for(let nt=0;nt<Q;nt++){const Z=s.between(0,Xt),ot=Math.acos(s.between(-1,1)),ht=Y.rad*Math.pow(s.rand(),.46),ut=Y.cx+ht*Math.sin(ot)*Math.cos(Z)*1.12,xt=Y.cy+ht*Math.cos(ot)*.66,D=Y.cz+ht*Math.sin(ot)*Math.sin(Z)*.92;a(ut,xt,D,1,s.between(.72,1.08),.08,s.between(.22,.34),15,{rgb:nt%3===0?w:x,mix:.9,anim:[8,.06,Y.cy+1,0]})}for(let nt=0;nt<o(220);nt++){const Z=s.between(0,Xt),ot=Math.acos(s.between(-1,1)),ht=Y.rad*Math.pow(s.rand(),.5),ut=Y.cx+ht*Math.sin(ot)*Math.cos(Z)*1.15,xt=Y.cy+ht*Math.cos(ot)*.68,D=Y.cz+ht*Math.sin(ot)*Math.sin(Z)*.94,Mt=s.rand();a(ut,xt,D,Mt<.86?1:0,s.between(.32,.62),.1,s.between(.038,.072),1,{rgb:Mt<.52?w:Mt<.88?x:d,mix:.88,anim:[8,.06,Y.cy+1,0]})}}c(F.bx-W*1.55,2.95,F.bz-.55,.46,o(14),.09,F.bx)}const N=(F,W,J,k,z,Y,Q={})=>{const{canalSide:nt=0,detail:Z=1,ridgeAlongZ:ot=!0,steppedGable:ht=!0}=Q,ut=k*.5,xt=z*.5,D=Math.min(2.05,(ot?k:z)*.34+.42),Mt=.34,dt=Math.max(6,o(Math.round(32*Z)));if(ot){l([F,W+Y+D,J-xt-.24],[F,W+Y+D,J+xt+.24],dt,{rgb:d,mix:.84,gainMin:1.18,gainMax:1.68,sizeMin:.052,sizeMax:.096,jitter:.015});for(const it of[-1,1])l([F+it*(ut+Mt),W+Y-.04,J-xt-.18],[F+it*(ut+Mt),W+Y-.04,J+xt+.18],dt,{rgb:d,mix:.82,gainMin:.96,gainMax:1.45,sizeMin:.048,sizeMax:.088,jitter:.015})}else{l([F-ut-.24,W+Y+D,J],[F+ut+.24,W+Y+D,J],dt,{rgb:d,mix:.84,gainMin:1.18,gainMax:1.68,sizeMin:.052,sizeMax:.096,jitter:.015});for(const it of[-1,1])l([F-ut-.18,W+Y-.04,J+it*(xt+Mt)],[F+ut+.18,W+Y-.04,J+it*(xt+Mt)],dt,{rgb:d,mix:.82,gainMin:.96,gainMax:1.45,sizeMin:.048,sizeMax:.088,jitter:.015})}if(ht){const it=ot?ut:xt,C=[[-it*1.06,W+Y+D*.22+.3],[-it*.7,W+Y+D*.22+.3],[-it*.7,W+Y+D*.64+.42],[-it*.34,W+Y+D*.64+.42],[-it*.34,W+Y+D+.54],[it*.34,W+Y+D+.54],[it*.34,W+Y+D*.64+.42],[it*.7,W+Y+D*.64+.42],[it*.7,W+Y+D*.22+.3],[it*1.06,W+Y+D*.22+.3]],T=-1,X=C.map(([rt,et])=>ot?[F+rt,et,J+T*xt]:[F+T*ut,et,J+rt]);P(X,Math.max(4,o(Math.round(14*Z))),{rgb:m,mix:.84,gainMin:1.02,gainMax:1.52,sizeMin:.048,sizeMax:.092,jitter:.014});const st=ot?[[F-ut,W,J-xt],[F+ut,W,J-xt]]:[[F-ut,W,J-xt],[F-ut,W,J+xt]];for(const rt of st)l(rt,[rt[0],W+Y,rt[2]],Math.max(4,o(Math.round(14*Z))),{rgb:m,mix:.8,gainMin:.65,gainMax:1.08,jitter:.016})}const gt=o(Math.round(180*Z));for(let it=0;it<gt;it++){const C=s.rand()<.5?-1:1,T=s.rand(),X=s.between(-1,1),st=W+Y+D*(1-T),rt=ot?F+C*T*(ut+Mt):F+X*ut,et=ot?J+X*xt:J+C*T*(xt+Mt);a(rt,st,et,2,s.between(.32,.68),.16,s.between(.042,.078),1,{rgb:_,mix:.8})}const pt=(it,C,T,X,st,rt,et)=>{for(let Ct=0;Ct<et;Ct++){const vt=s.between(-.5,.5),St=s.between(-.5,.5),$t=Math.abs(Math.sin(vt*Math.PI*6))<.15||Math.abs(Math.sin(St*Math.PI*4))<.15,mt=rt?it:it+vt*X,At=rt?T+vt*X:T,zt=C+St*st;a(mt,zt,At,$t?0:3,$t?s.between(1.22,1.68):s.between(.95,1.58),.15,s.between(.052,.105),3,{rgb:$t?d:g,mix:.86})}},ft=Math.max(14,o(Math.round(135*Z)));if(nt!==0){const it=F-nt*(ut+.05);for(const C of[-z*.25,z*.25])pt(it,W+Y*.72,J+C,z*.34,Y*.3,!0,Math.round(ft*.45)),pt(it,W+Y*.28,J+C,z*.32,Y*.28,!0,Math.round(ft*.35))}for(const it of[-k*.23,k*.23])pt(F+it,W+Y*.68,J-xt-.04,k*.32,Y*.3,!1,Math.round(ft*.48)),Z>.34&&pt(F+it,W+Y*.28,J-xt-.04,k*.3,Y*.26,!1,Math.round(ft*.34))};for(const F of[1,-1]){const W=[],J=[];for(let nt=0;nt<=10;nt++){const Z=Jt(-20.5,-2,nt/10),ot=Pn(Z)+F*(ts(Z)+.15);if(W.push([ot,1.48,Z]),J.push([ot-F*.15,3.45,Z]),l([ot,.25,Z],[ot,3.48,Z],o(26),{rgb:u,mix:.78,gainMin:.65,gainMax:1.08,jitter:.015}),nt<10){const ht=Jt(-20.5,-2,(nt+.5)/10),ut=Pn(ht)+F*(ts(ht)-.02);c(ut,2.98,ht,.56,o(20),.06,nt*.75+F*4)}}P(W,o(18),{rgb:d,mix:.8,gainMin:.75,gainMax:1.18}),P(J,o(22),{rgb:d,mix:.82,gainMin:.9,gainMax:1.38}),[-17.5,-13,-8.5,-4.4].forEach((nt,Z)=>{const ot=Pn(nt)+F*(ts(nt)+3.9);N(ot,.85,nt,4.2,4.1,3.45+Z*.25,{canalSide:F,detail:.82,ridgeAlongZ:Z%2===0,steppedGable:!0})});let z=5.4,Y=0;for(;z<96;){const nt=Qf.some(D=>!D.isHero&&Math.abs(z-D.z)<2.2),Z=s.between(3.8,5),ot=ts(z);if(!nt){const D=s.between(3.8,4.8),Mt=s.between(3.4,5),dt=Pn(z)+F*(ot+D*.5+.2),gt=Jt(.74,.24,Ye((z-6)/88));N(dt,.85,z,D,Z,Mt,{canalSide:F,detail:gt,ridgeAlongZ:Y%3!==0,steppedGable:!0})}const ht=Pn(z)+F*(ot+.15),ut=2.68+.28*Math.sin(z*.6),xt=Jt(.46,.28,Ye(z/96));z<56?c(ht,ut,z,xt,o(8),.05,z*.4+F):a(ht,ut,z,1,1.25,.1,.52,16,{rgb:p,mix:.88,anim:[8,.03,ut+.3,0]}),z+=Z*s.between(.88,.98),Y++}[{offMin:6.2,offMax:12.2,baseY:1.05,zMin:0,zMax:102,stepZ:5.2,det:.46},{offMin:13,offMax:24.5,baseY:2.25,zMin:6,zMax:108,stepZ:5.8,det:.34},{offMin:25.5,offMax:42,baseY:3.75,zMin:12,zMax:112,stepZ:6.8,det:.26},{offMin:43,offMax:62,baseY:5.4,zMin:20,zMax:116,stepZ:8.2,det:.2}].forEach((nt,Z)=>{for(let ot=nt.zMin;ot<=nt.zMax;ot+=nt.stepZ){const ht=ot+s.between(-1.1,1.1),ut=s.between(nt.offMin,nt.offMax),xt=Pn(ht)+F*(ts(ht)+ut);if(t0.some(Mt=>Math.hypot(xt-Mt.cx,ht-Mt.cz)<4.8))continue;const D=Math.max(0,(ht-18)*.048);N(xt,nt.baseY+D,ht,s.between(4.2,6),s.between(3.8,5.2),s.between(3.5,5.4),{canalSide:Z===0?F:0,detail:nt.det,ridgeAlongZ:s.rand()<.55,steppedGable:Z<=1})}})}for(let F=0;F<48;F++){const W=s.between(82,115),J=s.between(-62,62),k=2.6+(W-82)*.125+Math.abs(J)*.065;N(J,k,W,s.between(4.8,7.2),s.between(4.2,5.6),s.between(3.8,6.2),{canalSide:0,detail:.26,ridgeAlongZ:F%2===0,steppedGable:F%2===0})}const q=t==="gala"?2800:2400;for(let F=0;F<o(q);F++){const W=s.rand();let J,k,z;if(W<.56){const ht=s.rand()<.5?1:-1;z=s.between(-8,116);const ut=ts(z),xt=Math.pow(s.rand(),.72)*Jt(20,74,Ye((z+8)/118));J=Pn(z)+ht*(ut+1.2+xt),k=1.4+xt*.115+Math.max(0,z-16)*.052+Math.floor(s.between(0,3.2))*1.35}else if(W<.9)z=s.between(62,122),J=s.between(-84,84),k=2+Math.abs(J)*.072+(z-62)*.11+Math.floor(s.between(0,3.6))*1.25;else{const ht=s.rand()<.5?1:-1;z=s.between(-40,-16);const ut=s.between(3,34);J=Pn(z)+ht*(ts(z)+ut),k=1.3+ut*.09+s.between(.4,3.6)}const Y=3+s.int(4),Q=Jt(.42,.76,Ye((z-20)/95)),nt=Jt(.95,1.55,Ye((z-16)/98)),Z=s.rand()<.22,ot=Z?p:s.rand()<.55?f:g;for(let ht=0;ht<Y;ht++){const ut=J+(ht-(Y-1)*.5)*Q;a(ut,k,z,Z?1:0,s.between(.95,1.62)*nt,.16,s.between(.11,.24)*Jt(.9,1.45,Ye((z-20)/98)),3,{rgb:ot,mix:.88})}for(let ht=0;ht<3;ht++){const ut=J+(ht-1)*Q*1.15;a(ut,k+.68,z,0,s.between(.55,1.05)*nt,.18,s.between(.08,.16),2,{rgb:m,mix:.8})}}for(let F=0;F<o(3600);F++){const W=s.rand(),J=Jt(-108,108,W),k=122-Math.pow((W-.5)*2,2)*16,Y=6.5+6.8*(.45*Math.sin(W*Math.PI*3.2+.7)+.35*Math.cos(W*Math.PI*6.8+1.2)+.2*Math.sin(W*Math.PI*11.4+2.1)+.85)*(.55+.45*Math.sin(W*Math.PI))-Math.pow(s.rand(),1.8)*3.2;a(J,Y,k,2,s.between(.18,.48),.12,s.between(.14,.34),1,{rgb:M,mix:.84})}const V=(F,W,J,k,z,Y,Q)=>{const nt=[11,W,J,z*Y],Z=(D,Mt,dt,gt,pt,ft,it,C)=>{a(D,Mt,dt,gt,pt,.16,ft,it,{rgb:C,mix:.86,speed:k,phase:Q,anim:nt})},ot=F==="pleasure",ht=ot?2.05:1.72,ut=ot?.64:.48,xt=o(ot?780:620);for(let D=0;D<xt;D++){const Mt=s.between(-1,1),dt=Math.pow(Math.max(.05,1-Mt*Mt),.52),gt=.26+Math.pow(Math.abs(Mt),2.3)*(ot?.38:.34),pt=s.rand()<.5?1:-1,ft=s.rand()<.62,it=ft?pt*ut*dt:s.between(-1,1)*ut*dt,C=ft?gt:s.between(.06,gt),T=Mt*ht;Z(it,C,T,0,ft?s.between(1.38,1.85):s.between(.75,1.22),ft?.072:.054,ft?2:1,ft?d:f)}if(ot){for(let Mt=0;Mt<o(860);Mt++){const dt=s.between(-1.12,1.12),gt=s.between(.32,1.24),pt=s.rand()<.5?1:-1,ft=s.rand()<.72,it=ft?pt*.52:s.between(-.52,.52),C=ft?dt:s.rand()<.5?-1.12:1.12,T=Math.abs(gt-1.24)<.08||Math.abs(gt-.32)<.08;Z(it,gt,C,T?0:3,T?1.62:s.between(1.12,1.65),T?.072:.062,T?2:3,T?d:g)}for(let Mt=0;Mt<o(440);Mt++){const dt=s.between(-1,1),gt=s.rand()<.5?1:-1,pt=s.rand(),ft=Math.pow(Math.abs(dt),2.2)*.16;Z(gt*Jt(.18,.76,pt),Jt(1.58,1.28,pt)+ft,dt*1.4,0,s.between(1.18,1.68),.064,2,pt>.75?d:u)}for(let Mt=0;Mt<o(580);Mt++){const dt=s.between(-.72,.72),gt=s.between(1.44,2.04),pt=s.rand()<.5?1:-1,ft=s.rand()<.7?pt*.36:s.between(-.36,.36),it=Math.abs(ft)>.34?dt:s.rand()<.5?-.72:.72;Z(ft,gt,it,3,s.between(1.18,1.68),.062,3,g)}for(let Mt=0;Mt<o(300);Mt++){const dt=s.between(-1,1),gt=s.rand()<.5?1:-1,pt=s.rand(),ft=Math.pow(Math.abs(dt),2.2)*.16;Z(gt*Jt(.02,.58,pt),Jt(2.4,2.06,pt)+ft,dt*.98,0,s.between(1.32,1.82),.064,2,d)}const D=[[0,1.05,2.1,.48],[0,.98,-2.02,.42],[-.68,1.18,1.24,.38],[.68,1.18,1.24,.38],[-.68,1.18,-1.24,.38],[.68,1.18,-1.24,.38]];for(const[Mt,dt,gt,pt]of D)Z(Mt,dt,gt,1,1.48,pt,16,p)}else{for(let D=0;D<o(760);D++){const Mt=s.between(0,Math.PI),dt=s.between(-.84,.76),gt=Math.abs(Math.sin(dt*9.5))<.24||Math.abs(Mt-Math.PI*.5)<.1,pt=Math.cos(Mt)*.48,ft=.42+Math.sin(Mt)*.58;Z(pt,ft,dt,gt?0:2,gt?s.between(1.28,1.75):s.between(.62,1.08),gt?.066:.052,gt?2:1,gt?d:m)}for(let D=0;D<o(240);D++)Z(s.between(-.34,.34),s.between(.32,.7),s.between(-.68,.68),3,s.between(1.08,1.58),.062,3,g);Z(-.38,.82,1.12,1,1.48,.44,16,p),Z(.38,.82,1.12,1,1.48,.44,16,p),Z(0,.92,-1.35,1,1.32,.38,16,p)}for(let D=0;D<o(180);D++){const Mt=s.rand(),dt=s.rand()<.5?1:-1,gt=ut*.6+Mt*1.15;Z(dt*gt+s.normal(0,.08),.04,-ht-Mt*2.65,0,s.between(.45,.98)*(1-Mt*.72),.058,0,b)}},j=[["sampan",-10.8,1.55,.34,1,1.06,.4],["pleasure",-6.8,-1.45,.28,1,1.06,1.8],["sampan",2.2,.55,.32,-1,.98,3.1],["pleasure",14.8,.95,.26,1,.98,4.5],["sampan",21.8,-.88,.3,-1,.94,5.2],["sampan",-16.4,-1.85,.32,1,1.02,2.2],["pleasure",36.2,-.42,.24,1,.92,.9],["sampan",47.8,.68,.28,-1,.88,3.8],["pleasure",59.5,-.3,.24,1,.86,5.6],["sampan",-2.6,2.05,.3,1,.96,1.2]];for(const F of j)V(...F);const H=(F,W,J,k)=>{const z=[{petals:8,tilt:.44,len:.95*J,w:.38*J,yOff:.14*J},{petals:10,tilt:.84,len:1.32*J,w:.48*J,yOff:.06*J},{petals:12,tilt:1.15,len:1.58*J,w:.54*J,yOff:.02*J}],Y=Math.max(12,Math.round(k*.27));z.forEach((Q,nt)=>{const Z=nt*(Math.PI/Q.petals);for(let ot=0;ot<Y;ot++){const ut=s.int(Q.petals)/Q.petals*Xt+Z,xt=Math.pow(s.rand(),.72),D=s.between(-1,1),Mt=Math.sin(xt*Math.PI)*Math.pow(1-xt*.25,.6),dt=Math.abs(D)>.82||xt>.88,gt=xt*Q.len*Math.sin(Q.tilt)+(1-Math.abs(D))*.1*J*Math.sin(xt*Math.PI),pt=xt*Q.len*Math.cos(Q.tilt)-Math.pow(xt,2.2)*.24*J*Q.tilt+.12*J*(1-D*D)*Math.sin(xt*Math.PI),ft=D*Q.w*Mt,it=F+gt*Math.cos(ut)-ft*Math.sin(ut),C=W+gt*Math.sin(ut)+ft*Math.cos(ut);a(it,.05+Q.yOff+Math.max(.01,pt),C,dt?0:1,dt?s.between(1.38,1.88):s.between(.75,1.28),.14,dt?.072:.058,dt?2:1,{rgb:dt?R:v,mix:.88,anim:[7,.45,0,0]})}}),a(F,.24*J+.06,W,0,.82,.12,.72*J,6,{rgb:d,mix:.84});for(let Q=0;Q<Math.max(10,Math.round(k*.14));Q++){const nt=s.between(0,Xt),Z=(1.35+s.between(0,.95))*J;a(F+Z*Math.cos(nt),.03,W+Z*Math.sin(nt),0,s.between(.42,.86),.16,.048,0,{rgb:d,mix:.8,anim:[7,1,0,0]})}},lt=[[3.85,-13.6,.62,720],[4.55,-11.2,.52,520],[2.85,-12.2,.44,420],[4.25,-8.6,.48,460],[3.35,-6.2,.42,380],[4.65,-4.4,.46,420],[2.45,-9.4,.38,340],[3.95,-15.4,.56,540],[-3.75,-13.8,.62,720],[-4.55,-11.6,.52,520],[-2.85,-12.6,.44,420],[-4.35,-9,.48,460],[-3.45,-6.8,.42,380],[-4.65,-5,.46,420],[-2.55,-10.2,.38,340],[-4.05,-15.6,.54,520],[.95,-14.4,.48,460],[-1.05,-12,.44,420],[1.45,-4.2,.4,360],[-1.75,-3.6,.38,340],[.45,3.8,.44,380],[-1.15,6.4,.4,340],[1.55,9.6,.42,340],[-.65,13,.4,320],[2.15,16.6,.4,300],[-.15,20,.38,280],[2.85,23,.38,280],[1.25,31.5,.36,240],[3.65,36,.34,220],[1.85,41.2,.34,220],[.35,46.5,.32,200],[2.45,51,.32,200],[3.45,-17.2,.54,480],[-3.55,-17.5,.54,480],[1.85,-16.8,.44,380],[-1.75,-16.5,.44,380]];for(const[F,W,J,k]of lt){const z=F+(W>2?Pn(W)*.68:0);H(z,W,J,o(k))}const ct=[[3.15,-10.4,.95,.42,1.05,.2],[3.85,-7.8,.72,-.38,.92,1.9],[-3.15,-11.6,1.05,-.4,1.08,2.7],[-3.65,-8.4,.78,.44,.94,4.1],[2.15,-14.2,.92,.36,.98,5.2],[-2.05,-13.8,.88,-.38,.96,1.1],[2.65,-4.8,.75,.46,.88,3.4],[-2.75,-5.2,.78,-.44,.9,.8],[1.35,8.2,.95,.35,.92,2.4],[-.85,14.5,.88,-.34,.88,4.8],[.25,-8.6,.85,.38,.92,3.9],[2.25,19.5,.82,-.32,.84,5.5]];for(const[F,W,J,k,z,Y]of ct){const Q=F+(W>2?Pn(W):0),nt=o(340);for(let Z=0;Z<nt;Z++){const ot=s.rand(),ht=Jt(.48,-.78,ot)*z;let ut,xt,D=ot>.64;if(D){const Mt=(ot-.64)/.36;ut=s.normal(0,.04*z),xt=.14+s.between(-1,1)*(.06+Mt*.26)*z}else{const Mt=ot/.64,dt=Math.sin(Math.pow(Mt,.75)*Math.PI)*.22*z,gt=s.between(0,Xt);ut=Math.cos(gt)*dt,xt=.14+Math.sin(gt)*dt*.72}a(Q,xt,W,D?0:1,D?s.between(1.05,1.55):s.between(1.15,1.65),.14,D?.056:.062,D?2:3,{rgb:D?E:ot<.22?d:y,mix:.88,speed:k,phase:Y,anim:[12,ht,ut,J]})}}for(let F=0;F<o(26e3);F++){const W=s.between(-20,86),J=Pn(W),k=ts(W),z=s.rand();let Y,Q,nt;if(z<.44)Y=(s.rand()<.5?1:-1)*s.between(k*.56,k*.98),Q=s.rand()<.48?S:b,nt=s.between(.32,.82);else if(z<.72){Y=s.normal(0,k*.52);const ht=Math.exp(-Math.pow((W+2.5)/6.5,2))+Math.exp(-Math.pow((W-26.5)/5,2))*.65;Q=b,nt=s.between(.24,.74)*(.45+.85*ht)}else Y=s.between(-k*.92,k*.92),Q=s.rand()<.65?M:b,nt=s.between(.18,.48);const Z=1-Ye((W-52)/38),ot=.58+.42*Math.sin(W*4.4+Y*.6);a(J+Y,.03+s.normal(0,.012),W,0,nt*Z*ot,.16,s.between(.044,.095),0,{rgb:Q,mix:.82,anim:[7,1,0,0]})}h(16e3,2600,28);for(let F=0;F<o(4200);F++){const W=Math.sqrt(r.between(36,676)),J=r.between(0,Xt),k=-Math.log(Math.max(1e-7,r.rand()))*1.65+2,z=(1-Ye((W-15)/11))*Math.exp(-k*.09);a(W*Math.cos(J),k,W*Math.sin(J)+12,r.pick([0,2,1]),z*r.between(.26,.62),.16,r.between(.06,.14),14,{rGen:r,speed:r.between(.18,.48)})}return i.finish()}const e0=2.45,kM=8.05,_r=512,wc=["M -30 -42 C -13 -62 31 -57 28 -31 C 27 -15 12 -7 -7 -5 C 15 -8 37 1 35 24 C 32 53 -9 60 -33 41","M -34 -32 C -26 -58 27 -62 33 -33 C 39 -10 -3 9 -31 48 Q -2 43 34 48","M -21 -25 Q -4 -34 8 -52 Q 3 -3 4 47",["M -108 -22 C -102 -42 -70 -44 -66 -24 C -62 -8 -88 10 -108 38 L -62 38","M -26 -40 C -5 -40 -2 -14 -2 0 C -2 14 -5 40 -26 40 C -47 40 -50 14 -50 0 C -50 -14 -47 -40 -26 -40 Z","M 10 -22 C 16 -42 48 -44 52 -24 C 56 -8 30 10 10 38 L 56 38","M 68 -38 L 112 -38 C 98 -10 88 14 82 40"].join(" ")];function BM(){const n=new Float32Array(_r*wc.length*4),t=document.createElementNS("http://www.w3.org/2000/svg","path");wc.forEach((i,s)=>{t.setAttribute("d",i);const r=t.getTotalLength();for(let o=0;o<_r;o++){const a=t.getPointAtLength(r*o/(_r-1)),l=(s*_r+o)*4;n[l]=a.x*.01,n[l+1]=-a.y*.01}});const e=new Rm(n,_r,wc.length,Ln,Qn);return e.needsUpdate=!0,e}function OM(n,t=0,e=!1){const i=Ur(n,0,1),s=1.48+1.98*Math.pow(Math.sin(Math.PI*i),.72);if(!e)return s;const r=1+.068*Math.pow(Math.abs(Math.cos(6*t)),.72)*Math.sin(Math.PI*i);return s*r}function zM(n,t=0){const e=Ur(n,0,1),i=OM(e)*1.15+.25*Math.sin(e*Math.PI),s=Xt*2.65*e+.35+t,r=e0+(kM-e0)*e;return[i,s,r]}const GM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_sizeBoost;
uniform float u_scatter;
uniform float u_scatterTwist;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform bool u_treeVisible;
uniform highp sampler2D u_digits;
uniform float u_intro;
uniform vec3 u_palette[5];
uniform vec3 u_skyAtmo;
uniform vec3 u_pulseOrigin;
uniform float u_pulseAge;
uniform float u_pulseStrength;
uniform vec3 u_animCenterA;
uniform vec3 u_animCenterB;

attribute vec3 aScatterPos;
attribute vec3 aColorSpec;   // x: 主题色板索引(0..4), y: 亮度增益, z: 混金权重
attribute vec4 aCustomColor; // rgb: 建筑专属真实HDR色, w: 混合权重(0=纯主题, 0.7~0.86=建筑本色+主题氛围)
attribute vec4 aAnim;        // x: GPU动画类型(0..10), y/z/w: 对应参数
attribute float aSize;
attribute float aPhase;
attribute float aKind;
attribute float aSpeed;

out vec3 v_color;
out float v_phase;
out float v_speed;
out float v_rippleBoost;
flat out int v_kind;

vec2 rot2(vec2 v, float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, -s, s, c) * v;
}

float canalCenterX_vs(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

float canalHalfW_vs(float z) {
  if (z <= 0.0) return mix(5.65, 6.05, smoothstep(0.0, 28.0, abs(z)));
  if (z <= 55.0) return mix(5.65, 3.85, smoothstep(0.0, 55.0, z));
  return mix(3.85, 3.05, smoothstep(55.0, 115.0, z));
}

vec3 butterflyCurve(float s) {
  float x = 1.65 * (1.0 - smoothstep(0.0, 0.52, s))
          + sin(s * 9.4) * (0.62 + 0.92 * sin(s * 3.14159265))
          - 0.30 * s;
  float y = 0.95 + 9.95 * pow(s, 0.92);
  float z = mix(-5.75, 2.25, smoothstep(0.0, 0.92, s))
          + cos(s * 7.6) * 0.68 * sin(s * 3.14159265);
  return vec3(x, y, z);
}

vec3 resolveRoleColor(float role, float secondaryBlend, vec4 customCol, float yPos) {
  int idx = int(clamp(floor(role + 0.5), 0.0, 4.0));
  vec3 c0 = u_palette[0];
  vec3 themeCol = c0;
  if (idx == 1) themeCol = u_palette[1];
  else if (idx == 2) themeCol = u_palette[2];
  else if (idx == 3) themeCol = u_palette[3];
  else if (idx == 4) themeCol = u_palette[4];

  themeCol = mix(themeCol, c0, secondaryBlend * 0.42);
  // 建筑专属色与主题色和谐联动：既保留蓝瓦/红梅/粉莲/汉白玉/宝石蓝城堡本色，又让4套配色主题呈现迥异氛围
  float customWeight = customCol.w * 0.86;
  vec3 themeTint = normalize(themeCol + vec3(0.45)) * 1.32;
  vec3 base = customCol.w > 0.001
    ? mix(themeCol, customCol.rgb * mix(vec3(1.0), themeTint, 0.24), customWeight)
    : themeCol;
  float crown = smoothstep(8.2, 10.6, yPos);
  return mix(base, base * 1.12 + vec3(0.18, 0.12, 0.04), crown * 0.25);
}

void main() {
  int kind = int(aKind + 0.5);
  int animType = int(aAnim.x + 0.5);
  bool sceneBody = kind == 1 || kind == 2 || kind == 3 || kind == 8 || kind == 11
    || kind == 15 || kind == 16
    || (kind == 10 && position.y >= 0.5);
  if (!u_treeVisible && (sceneBody || kind == 6)) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec3 pTree = position;
  float animFade = 1.0;
  float animGlow = 0.0;

  // 1. 分部件实时 GPU 动效（打铁花 / 音乐喷泉 / 旋转摩天轮 / 旋转木马 / 蝶舞星流 / 双龙瑞鹤 / 水波 / 热气球）
  if (kind == 5 || kind == 12) {
    pTree.y = mod(position.y + u_time * aSpeed + 4.0, 29.0) - 3.5;
    pTree.x += sin(u_time * 0.42 + aPhase) * 0.92;
    pTree.z += cos(u_time * 0.31 + aPhase * 0.81) * 0.55;
  } else if (animType == 1 || animType == 10) {
    // 非遗打铁花 (1) & 城堡音乐喷泉 (10) 实时重力抛物线火瀑/水弧
    float cyc = fract(u_time * aSpeed + aPhase * 0.15915494);
    float life = animType == 10 ? 1.28 : 1.52;
    float t = cyc * life;
    float az = aAnim.y;
    float vR = aAnim.z;
    float vY = aAnim.w;
    float grav = animType == 10 ? 5.65 : 3.85;
    pTree.x = position.x + cos(az) * vR * t;
    pTree.y = max(0.05, position.y + vY * t - 0.5 * grav * t * t);
    pTree.z = position.z + sin(az) * vR * t;
    animFade = smoothstep(0.0, 0.07, cyc) * (1.0 - smoothstep(0.70, 1.0, cyc));
    animGlow = (1.0 - cyc) * 0.55;
  } else if (animType == 2) {
    // 摩天轮转轮与星芒辐条持续旋转
    float wy = aAnim.y;
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, wy);
    rel.xy = rot2(rel.xy, u_time * aSpeed);
    rel.xz = rot2(rel.xz, -wy);
    pTree = u_animCenterA + rel;
  } else if (animType == 3) {
    // 摩天轮全景座舱：随轮公转且始终保持垂直悬垂微晃！
    float wy = 0.22;
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, wy);
    rel.xy = rot2(rel.xy, u_time * aSpeed);
    rel.xz = rot2(rel.xz, -wy);
    vec3 cab = aAnim.yzw;
    float swing = sin(u_time * 1.7 + aPhase) * 0.055 * max(0.0, -cab.y);
    cab.x += swing;
    pTree = u_animCenterA + rel + cab;
  } else if (animType == 4) {
    // 梦幻旋转木马：帐顶与8匹骏马绕柱旋转 + 骏马交替上下起伏奔腾
    vec3 rel = position - u_animCenterB;
    rel.xz = rot2(rel.xz, u_time * aSpeed);
    rel.y += aAnim.y * sin(u_time * 2.55 + aAnim.z);
    pTree = u_animCenterB + rel;
  } else if (animType == 5) {
    // 琉璃金莲 -> 古桥桥洞 -> 星空烟花：振翅金色蝴蝶流与蜿蜒星尘带
    float s = fract(aAnim.y + u_time * aSpeed);
    vec3 cPos = butterflyCurve(s);
    vec3 nextPos = butterflyCurve(min(1.0, s + 0.015));
    vec3 fwd = normalize(nextPos - cPos + vec3(0.0001));
    vec3 sideDir = normalize(cross(vec3(0.0, 1.0, 0.0), fwd) + vec3(0.0001));
    vec3 upDir = normalize(cross(fwd, sideDir));
    if (abs(aAnim.z) > 0.0001 || abs(aAnim.w) > 0.0001) {
      // 立体振翅金蝶
      float flap = 0.72 * sin(u_time * 11.2 + aPhase);
      float wx = aAnim.z;
      float wy = aAnim.w;
      float wingOut = wx * cos(flap);
      float wingLift = abs(wx) * sin(flap);
      pTree = cPos + sideDir * wingOut + fwd * wy + upDir * wingLift;
    } else {
      // 蝴蝶轨迹伴随星尘微粒
      float spiralA = s * 22.0 + aPhase;
      float spread = 0.16 + 0.36 * fract(aPhase * 3.17);
      pTree = cPos + sideDir * (cos(spiralA) * spread) + upDir * (sin(spiralA) * spread * 0.65);
    }
    animFade = smoothstep(0.0, 0.07, s) * (1.0 - smoothstep(0.88, 1.0, s));
    animGlow = 0.25 * (0.5 + 0.5 * sin(u_time * 6.0 + aPhase));
  } else if (animType == 6) {
    // 天坛双龙绕殿蜿蜒游走 & 殿顶双瑞鹤振翅翱翔
    vec3 rel = position - u_animCenterA;
    rel.xz = rot2(rel.xz, u_time * aSpeed);
    if (abs(aAnim.w) < 0.0001) {
      // 金龙蛇形律动
      float wave = sin(u_time * 2.6 - aAnim.y * 2.2);
      rel.y += aAnim.z * wave;
      rel.xz *= 1.0 + 0.036 * cos(u_time * 2.2 - aAnim.y * 2.0);
    } else {
      // 白鹤优雅拍翼
      float flap = sin(u_time * 4.4 + aAnim.y);
      rel.y += abs(aAnim.w) * 0.32 * flap + 0.16 * sin(u_time * 1.35 + aAnim.y);
    }
    pTree = u_animCenterA + rel;
  } else if (animType == 7) {
    // 水面涟漪与金波轻颤
    float wave = sin(u_time * 2.05 + position.x * 1.25 + position.z * 1.15);
    pTree.y += 0.028 * wave * aAnim.y;
    animGlow = max(0.0, wave) * 0.24 * aAnim.y;
  } else if (animType == 8) {
    // 悬挂宫灯与红梅花枝随夜风轻摆
    float drop = clamp((aAnim.z - position.y) / 1.35, 0.0, 1.5);
    float sway = aAnim.y * (0.35 + 0.65 * drop);
    pTree.x += sin(u_time * 1.55 + aPhase) * sway;
    pTree.z += cos(u_time * 1.25 + aPhase * 0.8) * sway * 0.65;
  } else if (animType == 9) {
    // 星穹热气球缓缓起伏飘浮
    pTree.y += aAnim.y * sin(u_time * 0.72 + aAnim.z);
    pTree.x += aAnim.w * sin(u_time * 0.40 + aAnim.z * 1.3);
    pTree.z += aAnim.w * 0.55 * cos(u_time * 0.35 + aAnim.z * 0.9);
  } else if (animType == 11) {
    // 纯粒子江南乌篷船 / 雕花彩灯画舫：实时沿蜿蜒运河顺流穿桥航行 + 船身柔波起伏！
    // position = 船体局部坐标(lx, ly, lz); aAnim = [11, z0, laneOffset, dirSignedScale]; aSpeed = 航速
    float dir = aAnim.w >= 0.0 ? 1.0 : -1.0;
    float sc = abs(aAnim.w);
    float zSpan = 90.0;
    float zMin = -20.0;
    float zBoat = mod(aAnim.y + u_time * aSpeed * dir - zMin, zSpan) + zMin;
    float cx = canalCenterX_vs(zBoat);
    float slope = (canalCenterX_vs(zBoat + 0.3) - canalCenterX_vs(zBoat - 0.3)) / 0.6;
    // 临近石拱桥洞时自然微靠河心穿行
    float nearArch = max(
      exp(-pow(zBoat / 3.4, 2.0)),
      max(exp(-pow((zBoat - 27.5) / 3.4, 2.0)), exp(-pow((zBoat - 55.5) / 3.4, 2.0)))
    );
    float hwRatio = canalHalfW_vs(zBoat) / 5.65;
    float laneX = aAnim.z * mix(1.0, 0.42, nearArch) * hwRatio;
    float bx = cx + laneX + sin(u_time * 0.45 + aPhase) * 0.12;
    float yaw = atan(slope * dir, dir) + sin(u_time * 0.55 + aPhase) * 0.035;

    vec3 loc = position * sc;
    // 船尾粒子水花尾迹微颤
    float wakeRipple = smoothstep(-1.2, -2.8, position.z) * 0.05 * sin(u_time * 4.5 + position.z * 6.0 + aPhase);
    loc.x += wakeRipple;
    loc.xz = rot2(loc.xz, yaw);
    float bob = 0.032 * sin(u_time * 1.75 + aPhase);
    pTree = vec3(bx + loc.x, max(0.03, loc.y + bob), zBoat + loc.z);
    // 远近两端柔和淡入淡出
    animFade = smoothstep(zMin, zMin + 3.0, zBoat) * (1.0 - smoothstep(zMin + zSpan - 4.0, zMin + zSpan, zBoat));
  } else if (animType == 12) {
    // 纯粒子游弋发光锦鲤鱼灯：沿椭圆水波轨迹灵动摆尾游动！
    // position = (centerX, localY, centerZ); aAnim = [12, localFwd, localSide, orbitRx]; aSpeed = 角速度
    float a = u_time * aSpeed + aPhase;
    float rx = aAnim.w;
    float rz = rx * 1.55;
    vec2 posXZ = position.xz + vec2(cos(a) * rx, sin(a) * rz);
    float sgn = aSpeed >= 0.0 ? 1.0 : -1.0;
    vec2 vel = normalize(vec2(-sin(a) * rx, cos(a) * rz) * sgn + vec2(0.0001));
    vec2 rightV = vec2(vel.y, -vel.x);
    float fwd = aAnim.y;
    float side = aAnim.z;
    // 优雅 S 形摆尾鱼身曲线（尾部大幅度摇曳，头部稳健领航！）
    float tailFactor = smoothstep(0.15, -0.65, fwd);
    float wag = sin(u_time * 7.6 + aPhase * 3.0 - fwd * 5.4) * (0.04 + 0.30 * tailFactor);
    vec2 pXZ = posXZ + vel * fwd + rightV * (side + wag);
    pTree = vec3(pXZ.x, position.y + 0.025 * sin(u_time * 2.4 + aPhase), pXZ.y);
    animGlow = 0.16 * (0.5 + 0.5 * sin(u_time * 4.2 + aPhase));
  } else if (kind == 14) {
    pTree.y += 0.14 * sin(u_time * aSpeed + aPhase);
    pTree.xz += 0.16 * vec2(sin(u_time * 0.19 + aPhase), cos(u_time * 0.17 + aPhase));
  } else if (kind == 3) {
    float flame = 0.022 * sin(u_time * 3.1 + aPhase * 2.0);
    pTree.y += 0.025 * cos(u_time * 2.6 + aPhase);
    animGlow = max(0.0, flame * 10.0);
  }

  // 开场自近景向远景万家灯火层层星光点亮（兼容所有纯粒子建筑、星桥、游船与万家灯火！）
  float introFade = 1.0;
  float introLead = 0.0;
  float introScale = 1.0;

  if (u_intro < 0.999) {
    if (kind == 4 || kind == 5 || kind == 12) {
      introFade = smoothstep(0.0, 0.24, u_intro);
    } else if (kind == 0 || kind == 6 || kind == 7 || kind == 13 || kind == 14) {
      float floorP = smoothstep(0.0, 0.38, u_intro);
      if (floorP <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      introFade = floorP;
      introScale = mix(0.45, 1.0, floorP);
    } else {
      float zKey = clamp((pTree.z + 18.0) / 112.0, 0.0, 1.0);
      float hKey = clamp((pTree.y - 0.1) / 11.5, 0.0, 1.0);
      float waveKey = clamp(zKey * 0.65 + hKey * 0.35, 0.0, 1.0);
      float front = smoothstep(0.06, 0.82, u_intro);
      float appear = smoothstep(waveKey - 0.12, waveKey + 0.06, front * 1.14);
      if (appear <= 0.001) {
        gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        gl_PointSize = 0.0;
        return;
      }
      pTree.y -= (1.0 - appear) * 0.35;
      introFade = appear;
      introScale = mix(0.40, 1.0, appear);
      introLead = sin(appear * 3.14159265) * 1.05 * (1.0 - smoothstep(0.76, 0.94, u_intro));
    }
  }

  // 3. 跨年倒计时 3 → 2 → 1 → 2027 粒子形态重组（随相机朝向呈现）
  float digitAmount = 0.0;
  float sparkle = 0.0;
  bool isYearPhase = false;
  if (u_countdown >= 0.0 && sceneBody) {
    float phase = min(u_countdown, 3.999);
    int digit = int(phase);
    isYearPhase = (digit == 3);
    float seed = fract(aPhase * 19.431 + aSpeed * 0.391 + position.x * 0.137);
    int sampleId = int(seed * ${_r}.0);
    sparkle = fract(aPhase * 37.127 + aSpeed * 5.391 + position.y * 0.293);
    float delay = 0.12 * sparkle;
    float fly = smoothstep(delay, delay + 0.56, fract(phase));
    vec2 stroke = texelFetch(u_digits, ivec2(sampleId, digit), 0).rg;
    if (digit > 0) {
      vec2 previous = texelFetch(u_digits, ivec2(sampleId, digit - 1), 0).rg;
      stroke = mix(previous, stroke, fly);
    }

    float aspect = projectionMatrix[1][1] / projectionMatrix[0][0];
    float singleScale = mix(5.55, 6.9, smoothstep(0.5, 1.3, aspect));
    float yearScale = mix(3.25, 5.15, smoothstep(0.5, 1.35, aspect));
    float scale = digit == 3 ? mix(singleScale, yearScale, fly) : singleScale;
    float spreadRadius = (digit == 3 ? 0.048 : 0.068) * sqrt(fract(aPhase * 77.75 + aSpeed * 56.33));
    vec2 spread = vec2(cos(aPhase * 12.4), sin(aPhase * 12.4)) * spreadRadius;
    vec3 target = vec3((stroke + spread) * scale, (seed - 0.5) * 0.72);
    target += vec3(cos(aPhase), sin(aPhase * 2.7), sin(aPhase * 1.8)) * sin(fly * 3.14159265) * 0.52;
    vec3 digitPos = vec3(0.0, 5.25, 0.0) + transpose(mat3(modelViewMatrix)) * target;
    digitAmount = (digit == 0 ? fly : 1.0) * (1.0 - u_countdownRestore);
    pTree = mix(pTree, digitPos, digitAmount);
  }

  // 4. 盛景 <-> 星云 平滑变形
  vec3 p = pTree;
  float morph = 0.0;
  if (u_scatter > 0.001) {
    morph = smoothstep(0.0, 1.0, u_scatter);
    if (kind != 4 && kind != 5 && kind != 12) {
      float scatterHash = fract(aPhase * 13.719 + float(kind) * 0.173);
      if (scatterHash > 0.75) {
        float keepFade = 1.0 - smoothstep(0.08, 0.55, morph);
        if (keepFade <= 0.001) {
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          gl_PointSize = 0.0;
          return;
        }
        introFade *= keepFade;
        introScale *= mix(0.3, 1.0, keepFade);
      }
    }
    vec3 pScatter = aScatterPos;
    if (kind != 4 && kind != 5 && kind != 12) {
      float sSpin = u_time * 0.025 + aSpeed * 0.02;
      pScatter.xz = rot2(pScatter.xz, sSpin);
      pScatter.y += 0.18 * sin(u_time * 0.7 + aPhase);
    } else if (kind == 5 || kind == 12) {
      pScatter.y = pTree.y;
      pScatter.xz = pTree.xz;
    }
    p = mix(pTree, pScatter, morph);
    if (kind != 4 && kind != 5 && kind != 12) {
      float swirl = sin(morph * 3.14159265) * u_scatterTwist;
      float radialAtten = clamp(length(p.xz) * 0.15, 0.15, 1.45);
      p.xz = rot2(p.xz, swirl * radialAtten);
    }
  }

  // 5. 点击 / 捏合触发的 3D 星光脉冲波纹
  v_rippleBoost = introLead + animGlow;
  if (u_pulseStrength > 0.001 && kind != 4 && kind != 5 && kind != 12) {
    vec3 diff = p - u_pulseOrigin;
    float dist = length(diff);
    float waveRadius = u_pulseAge * 14.5;
    float band = exp(-pow((dist - waveRadius) * 0.65, 2.0));
    float env = exp(-u_pulseAge * 1.42) * u_pulseStrength;
    float wave = band * env;
    vec3 pushDir = dist > 0.001 ? diff / dist : vec3(0.0, 1.0, 0.0);
    p += pushDir * wave * 0.34;
    v_rippleBoost += wave * 1.55;
  }

  // 5b. 建筑亮棱柔和流光呼吸脉冲
  if (kind == 2 && animType == 0 && u_intro > 0.85 && morph < 0.85) {
    float hNorm = clamp(pTree.y / 10.2, 0.0, 1.0);
    float c1 = fract(u_time * 0.15);
    float d1 = hNorm - c1;
    if (d1 > 0.5) d1 -= 1.0; else if (d1 < -0.5) d1 += 1.0;
    float w1 = exp(-pow(d1 * (d1 > 0.0 ? 22.0 : 9.0), 2.0));
    v_rippleBoost += w1 * 0.52 * smoothstep(0.85, 1.0, u_intro) * (1.0 - smoothstep(0.15, 0.85, morph));
  }

  vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float effectiveAnimFade = mix(animFade, 1.0, max(digitAmount, morph));
  if (effectiveAnimFade <= 0.002) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float sz = aSize * u_pixelScale * u_sizeBoost * introScale / max(clip.w, 0.1);
  if (kind == 6) sz *= 1.0 + 0.11 * sin(u_time * 3.4 + aPhase);
  else if (kind == 0) sz *= 1.32;
  else if (kind == 13) sz *= 1.12;
  else if (kind == 1) sz *= 1.10;
  else if (kind == 2) sz *= 1.15;
  else if (kind == 5) sz *= 1.20;

  if (v_rippleBoost > 0.01) sz *= 1.0 + min(0.50, v_rippleBoost * 0.28);

  float maxSize = (kind == 6) ? 84.0
    : ((kind == 12) ? 50.0
    : ((kind == 16) ? 46.0
    : ((kind == 15) ? 18.0
    : ((kind == 5) ? 16.0
    : ((kind == 13) ? 10.0
    : ((kind == 11 || kind == 10) ? 24.0
    : ((kind == 4 || kind == 7) ? 9.0 : 12.0)))))));
  gl_PointSize = clamp(sz, 1.5, maxSize);

  vec3 col = resolveRoleColor(aColorSpec.x, aColorSpec.z, aCustomColor, p.y)
           * aColorSpec.y * introFade * effectiveAnimFade;

  // 柔和前后立体景深分层
  vec4 axisClip = projectionMatrix * vec4(modelViewMatrix[3].xyz + modelViewMatrix[1].xyz * p.y, 1.0);
  float facing = clamp((axisClip.w - clip.w) / max(length(p.xz), 0.1), -1.0, 1.0);

  if (kind == 1 || kind == 2 || kind == 8) {
    col *= mix(0.68 + 0.32 * smoothstep(-0.75, 0.75, facing), 1.0, morph * 0.65);
  } else if (kind == 3 || kind == 11) {
    col *= mix(0.86 + 0.14 * smoothstep(-0.75, 0.75, facing), 1.0, morph * 0.65);
  }

  // 大气透视（支持百米纵深万家灯火远景，远方万户暖光依然晶莹清晰）
  if (kind != 4 && kind != 6) {
    float depthNorm = clamp((clip.w - 14.0) / 112.0, 0.0, 1.0);
    float depthAtten = mix(1.10, 0.78, depthNorm);
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 atmoTint = vec3(luma) * 0.86 + u_skyAtmo * 10.0;
    col = mix(col, atmoTint, depthNorm * 0.16) * depthAtten;
  }

  // 外盘柔和渐暗
  if (kind == 0 || kind == 13 || kind == 14 || kind == 7 || (kind == 10 && position.y < 0.4)) {
    float outer = smoothstep(8.2, 16.0, length(position.xz));
    float foreground = smoothstep(0.45, 1.0, -clip.y / max(clip.w, 0.1));
    col *= 1.0 - outer * (0.28 + 0.14 * foreground) * (1.0 - morph);
  }

  float digitLight = digitAmount * (1.0 - morph);
  if (digitLight > 0.0) {
    float glint = pow(sparkle, 7.0);
    vec3 gold = isYearPhase ? vec3(1.0, 0.86, 0.45) : vec3(1.0, 0.81, 0.49);
    col = mix(col, gold * (0.24 + 3.4 * glint), digitLight);
    float digitSize = mix(2.2, 6.9, glint) * clamp(u_pixelScale / 850.0, 0.92, 1.40);
    gl_PointSize = mix(gl_PointSize, digitSize, digitLight);
    v_rippleBoost *= 1.0 - digitLight;
  }
    // 纯粒子星愿城堡全亮度闪耀（仅微调喷泉与柔光核避免过曝）
    float dioramaMix = (1.0 - smoothstep(0.0, 0.35, morph)) * (1.0 - digitAmount);
    if (animType == 1 || animType == 10) {
      col *= mix(1.0, 0.68, dioramaMix);
    } else if (kind == 6) {
      col *= mix(1.0, 0.55, dioramaMix);
    }

  v_color = col;
  v_phase = aPhase;
  v_speed = aSpeed;
  v_kind = digitLight > 0.5 ? 1 : kind;
}
`,VM=`
uniform float u_time;
uniform float u_densityNormalizer;
uniform vec3 u_starCore;

in vec3 v_color;
in float v_phase;
in float v_speed;
in float v_rippleBoost;
flat in int v_kind;

out vec4 fragColor;

void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float glow = 0.0;
  float gain = 0.46;
  float pulse = 0.86 + 0.14 * sin(u_time * (1.5 + v_speed) + v_phase * 7.2);

  if (v_kind <= 3 || v_kind == 8 || v_kind == 13 || v_kind == 14) {
    float expK = (v_kind == 2) ? 16.5 : ((v_kind == 0) ? 14.5 : 12.5);
    float haloK = (v_kind == 3) ? 0.072 : ((v_kind == 8) ? 0.048 : ((v_kind == 1) ? 0.036 : 0.022));
    glow = 0.92 * exp(-rr * expK) + haloK * exp(-rr * 2.6);
    if (v_kind == 1) gain = 0.35;
    else if (v_kind == 2) gain = 0.44;
    else if (v_kind == 3) gain = 0.50;
    else if (v_kind == 8) gain = 0.38;
    else if (v_kind == 13) gain = 0.70;
    else if (v_kind == 14) gain = 0.74;
  } else if (v_kind == 4) {
    glow = 0.90 * exp(-rr * 12.0) + 0.018 * exp(-rr * 3.0);
    pulse = 0.70 + 0.30 * pow(0.5 + 0.5 * sin(u_time * 2.3 + v_phase * 6.8), 3.0);
    gain = 1.05;
  } else if (v_kind == 5) {
    float a = v_phase * 1.9 + u_time * 0.75;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p;
    float diamond = 1.0 - smoothstep(0.28, 0.58, abs(q.x) + 0.85 * abs(q.y));
    float shape = fract(v_phase * 3.34) > 0.62 ? diamond : exp(-rr * 9.0);
    glow = 0.62 * exp(-rr * 9.5) + 0.24 * shape;
    pulse = 0.72 + 0.28 * sin(u_time * 3.2 + v_phase * 9.0);
    gain = 0.60;
  } else if (v_kind == 7 || v_kind == 10) {
    float sharp = (v_kind == 10) ? 30.0 : 24.0;
    float crossRay = exp(-abs(p.x) * sharp) * exp(-abs(p.y) * 2.6)
                   + exp(-abs(p.y) * sharp) * exp(-abs(p.x) * 2.6);
    glow = 1.05 * exp(-rr * (v_kind == 10 ? 35.0 : 25.0)) + (v_kind == 10 ? 0.22 : 0.075) * crossRay;
    if (v_kind == 10) {
      pulse = 0.38 + 0.62 * pow(0.5 + 0.5 * sin(u_time * (1.4 + v_speed) + v_phase), 5.0);
      gain = 1.15;
    } else {
      gain = 0.88;
    }
  } else if (v_kind == 11) {
    glow = 0.95 * exp(-rr * 8.5) + 0.08 * exp(-rr * 2.6);
    pulse = 0.82 + 0.18 * sin(u_time * (1.1 + v_speed) + v_phase);
    gain = 0.85;
  } else if (v_kind == 12) {
    glow = 0.26 * (1.0 - smoothstep(0.55, 1.0, sqrt(rr))) + 0.18 * exp(-rr * 3.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.44;
  } else if (v_kind == 15) {
    // 精致五瓣发光樱花/红梅精灵（克制通透、花瓣清晰分明，绝不叠爆成白棉团！）
    float rot = v_phase * 2.3 + sin(u_time * 0.9 + v_phase) * 0.20;
    vec2 q = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * p;
    float r = length(q);
    float ang = atan(q.y, q.x);
    float lobe = pow(0.5 + 0.5 * cos(5.0 * ang), 0.78);
    float petalEdge = 0.44 + 0.44 * lobe;
    float flowerMask = 1.0 - smoothstep(petalEdge - 0.12, petalEdge + 0.04, r);
    // 每瓣内部微妙的深玫红心到柔粉瓣沿渐变 + 纤细金蕊
    float petalDepth = 0.52 + 0.48 * smoothstep(0.16, 0.80, r);
    float centerGold = exp(-rr * 36.0);
    vec3 deepHeart = v_color * vec3(0.92, 0.36, 0.52);
    vec3 petalCol = mix(deepHeart, v_color * 0.92, petalDepth) * flowerMask;
    vec3 stamen = vec3(2.35, 1.62, 0.48) * centerGold * 0.65;
    float twinkle = 0.88 + 0.12 * sin(u_time * 2.4 + v_phase * 5.0);
    fragColor = vec4((petalCol + stamen) * twinkle * u_densityNormalizer * 0.34, 1.0);
    return;
  } else if (v_kind == 16) {
    // 摄影级圆鼓暖红宫灯精灵（透光丝绸、暗金灯骨、炽亮烛芯、上下金盖与流苏！）
    vec2 q = vec2(p.x, -p.y);
    vec2 bodyUv = vec2(q.x / 0.56, (q.y - 0.06) / 0.52);
    float bodyR = length(bodyUv);
    float bodyMask = 1.0 - smoothstep(0.84, 1.04, bodyR);
    float ribs = 0.80 + 0.20 * cos(q.x * 18.0);
    float candle = exp(-dot(q - vec2(0.0, 0.02), q - vec2(0.0, 0.02)) * 8.5);
    float caps = (exp(-pow((q.y - 0.58) * 18.0, 2.0)) + exp(-pow((q.y + 0.46) * 18.0, 2.0))) * step(abs(q.x), 0.28);
    float tassel = exp(-abs(q.x) * 22.0) * smoothstep(-0.44, -0.52, q.y) * (1.0 - smoothstep(-0.88, -0.96, q.y));
    float halo = exp(-dot(q - vec2(0.0, 0.04), q - vec2(0.0, 0.04)) * 3.4) * 0.45;
    float flicker = 0.90 + 0.10 * sin(u_time * 5.8 + v_phase * 4.7);
    vec3 silk = mix(vec3(1.82, 0.10, 0.04), vec3(2.65, 0.72, 0.12), clamp(candle * 1.15, 0.0, 1.0)) * ribs;
    vec3 core = vec3(3.15, 2.05, 0.72) * exp(-dot(q - vec2(0.0, 0.02), q - vec2(0.0, 0.02)) * 28.0);
    vec3 gold = vec3(2.25, 1.45, 0.36) * caps + vec3(2.15, 0.34, 0.10) * tassel;
    vec3 finalC = (silk + core) * bodyMask + gold + vec3(1.95, 0.28, 0.06) * halo;
    fragColor = vec4(finalC * flicker * 0.96, 1.0);
    return;
  } else {
    glow = 0.95 * exp(-rr * 7.0) + 0.025 * exp(-rr * 2.0);
    pulse = 0.95 + 0.05 * sin(u_time * 1.3 + v_phase);
    gain = 0.72;
  }

  vec3 emission = v_color * glow;
  if (v_kind == 11) {
    emission += vec3(1.0, 0.94, 0.88) * 0.48 * exp(-rr * 40.0);
  }
  if (v_rippleBoost > 0.01) {
    emission += (u_starCore * 0.11 + v_color * 0.68) * glow * v_rippleBoost;
  }

  float normalization = (v_kind == 6) ? 1.0 : u_densityNormalizer;
  fragColor = vec4(emission * pulse * gain * normalization, 1.0);
}
`,Co=(()=>{const n=[];for(let t=0;t<16;t++){const e=Math.PI/2-t*Math.PI/8,i=t%2===0,s=t%4===0,r=i?s?1:.74:.28;n.push([Math.cos(e)*r,Math.sin(e)*r])}return n})(),Dm=5.2,al=2.25,Zh=.82,Fm=232,n0=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_scatter;
uniform float u_intro;
uniform float u_countdownVisibility;
uniform float u_starScale;

out float v_flash;

void main() {
  float morph = smoothstep(0.0, 1.0, u_scatter);
  vec3 basePos = position;
  basePos.y += 0.06 * sin(u_time * 1.15) * (1.0 - morph);
  vec3 p = mix(basePos, vec3(0.0, ${Dm}, 0.0), morph);

  float starP = smoothstep(0.70, 0.92, u_intro) * u_countdownVisibility;
  v_flash = starP;
  if (starP <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float pop = starP * (1.0 + 0.34 * sin(starP * 3.14159265));
  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;
  float sz = 1.62 * u_starScale * ${al} * u_pixelScale * pop / max(clip.w, 0.1);
  gl_PointSize = clamp(sz, 2.0, ${Fm}.0);
}
`,i0=`
uniform float u_time;
uniform vec3 u_starBody;
uniform vec3 u_starCore;
uniform bool u_depthOnly;

in float v_flash;
out vec4 fragColor;

float star8_sdf(vec2 p) {
  const vec2 v[16] = vec2[16](
    ${Co.map(([n,t])=>`vec2(${n.toFixed(8)}, ${t.toFixed(8)})`).join(`,
    `)}
  );
  p /= ${Zh};
  float d2 = 100.0;
  bool inside = false;
  for (int i = 0; i < 16; ++i) {
    vec2 a = v[i];
    vec2 b = v[(i + 1) % 16];
    vec2 e = b - a;
    vec2 w = p - a;
    vec2 nearest = w - e * clamp(dot(w, e) / dot(e, e), 0.0, 1.0);
    d2 = min(d2, dot(nearest, nearest));
    if ((a.y > p.y) != (b.y > p.y)) {
      float crossingX = a.x + (p.y - a.y) * (b.x - a.x) / (b.y - a.y);
      if (p.x < crossingX) inside = !inside;
    }
  }
  return ${Zh} * sqrt(d2) * (inside ? -1.0 : 1.0);
}

void main() {
  if (v_flash <= 0.001) discard;
  vec2 pointCoord = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(pointCoord.x, -pointCoord.y) * ${al};
  float sd = star8_sdf(p) - 0.006;
  if (u_depthOnly) {
    if (sd > 0.0) discard;
    fragColor = vec4(0.0);
    return;
  }
  float aa = max(fwidth(sd), 0.006);
  float coverage = 1.0 - smoothstep(-aa, aa, sd);
  float r = length(p);
  float center = exp(-dot(p, p) * 5.2);
  float solarRing = exp(-pow((r - 0.54) * 14.0, 2.0)) * 0.42;
  vec3 body = mix(u_starBody, u_starCore, center) * coverage + u_starBody * solarRing * (1.0 - coverage * 0.6);

  float ang = atan(p.y, p.x);
  float raysPrimary = pow(abs(cos((ang - u_time * 0.10) * 4.0)), 22.0) * exp(-r * 1.38);
  float raysSecondary = pow(abs(cos((ang + u_time * 0.07 + 0.3927) * 4.0)), 30.0) * exp(-r * 1.92) * 0.54;
  float flare = exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 1.25) * (0.32 + 0.07 * sin(u_time * 2.3));
  float edgeFade = (1.0 - smoothstep(1.62, 2.15, r)) * (1.0 - smoothstep(1.74, 2.15, abs(p.x)));

  float halo = exp(-max(sd, 0.0) * 6.5) * (1.0 - coverage) * 0.38;
  vec3 glow = (u_starBody * 0.38 + vec3(0.16, 0.11, 0.04)) * halo;
  glow += (u_starCore * 0.12) * exp(-dot(p, p) * 2.8) * (1.0 - coverage);
  glow += (u_starBody * 0.26 + u_starCore * 0.10) * (raysPrimary + raysSecondary);
  glow += (u_starCore * 0.15 + u_starBody * 0.24) * flare;
  glow *= edgeFade;
  float pulse = (0.95 + 0.05 * sin(u_time * 1.8)) * v_flash;
  fragColor = vec4((body + glow) * pulse, 1.0);
}
`,HM=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;
uniform float u_skySpriteMode;

attribute float aSize;
attribute float aPhase;
attribute float aSpeed;
attribute float aSpin;

out float v_defocus;
out float v_tilt;
out float v_alpha;
out float v_phase;

void main() {
  vec3 p = position;
  float drift = u_time * 0.16 + sin(u_time * 0.15) * 0.55;
  p.y = mod(position.y + u_time * aSpeed + 3.0, 22.0) + 1.5;
  p.x = mod(position.x + drift * (0.42 + aSpeed * 0.22) + sin(u_time * 0.36 + aPhase) * 1.05 + 18.0, 36.0) - 18.0;
  p.z = position.z + cos(u_time * 0.30 + aPhase * 0.7) * 0.85;

  vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_Position = clip;

  v_defocus = 1.0 - smoothstep(10.0, 17.0, clip.w);
  float wrapFade = smoothstep(1.6, 5.2, p.y)
    * (1.0 - smoothstep(19.5, 23.2, p.y))
    * smoothstep(5.0, 9.5, clip.w);
  float introFade = smoothstep(0.22, 0.62, u_intro);
  // 留出画面中央主体清晰空间，孔明灯主要在左右与高空纵深飘飞
  float centerClear = smoothstep(3.0, 8.2, length(p.xz)) * 0.68 + 0.32;
  v_alpha = wrapFade * introFade * centerClear * (1.0 - smoothstep(15.5, 18.0, abs(p.x)));
  v_tilt = sin(u_time * (0.7 + abs(aSpin)) + aPhase) * 0.14;
  v_phase = aPhase;

  float modeScale = u_skySpriteMode > 0.5 ? 0.62 : 1.0;
  gl_PointSize = clamp(aSize * modeScale / max(clip.w, 0.1), 0.018, 0.074) * u_pixelScale;
}
`,WM=`
uniform float u_time;
uniform vec3 u_tint;
uniform float u_skySpriteMode;

in float v_defocus;
in float v_tilt;
in float v_alpha;
in float v_phase;
out vec4 fragColor;

float sdSkyLantern(vec2 q) {
  float ny = clamp((q.y + 0.52) / 1.08, 0.0, 1.0);
  float halfW = mix(0.28, 0.45, smoothstep(0.0, 0.65, ny)) * (1.0 - 0.16 * pow(max(0.0, ny - 0.68) / 0.32, 2.0));
  float dx = abs(q.x) - halfW;
  float dyTop = q.y - 0.56;
  float dyBot = -0.52 - q.y;
  float dy = max(dyTop, dyBot);
  return length(max(vec2(dx, dy), 0.0)) + min(max(dx, dy), 0.0) - 0.055;
}

void main() {
  if (v_alpha <= 0.005) discard;
  vec2 uv = gl_PointCoord * 2.0 - 1.0;
  float r = length(uv);
  if (r > 1.0) discard;

  if (u_skySpriteMode > 0.5) {
    // 方案 B 城堡模式：梦幻嘉年华漂浮十字星芒光球
    float twinkle = 0.72 + 0.28 * sin(u_time * 3.8 + v_phase * 5.0);
    float core = exp(-dot(uv, uv) * 14.0);
    float crossRay = exp(-abs(uv.x) * 18.0) * exp(-abs(uv.y) * 2.4)
                   + exp(-abs(uv.y) * 18.0) * exp(-abs(uv.x) * 2.4);
    float halo = exp(-dot(uv, uv) * 3.2) * 0.32;
    vec3 orbCol = mix(vec3(1.15, 0.88, 0.52), vec3(0.68, 0.88, 1.25), fract(v_phase * 1.7));
    vec3 finalCol = (orbCol * (core * 1.25 + crossRay * 0.52 + halo)) * (1.0 - smoothstep(0.84, 1.0, r));
    fragColor = vec4(finalCol * twinkle * v_alpha * 0.75, 1.0);
    return;
  }

  // 方案 A & C 国风模式：暖光祈福孔明灯
  vec2 p = vec2(uv.x, -uv.y);
  float c = cos(v_tilt);
  float s = sin(v_tilt);
  vec2 q = mat2(c, -s, s, c) * p;

  float d = sdSkyLantern(q);
  float aa = max(0.022, 0.7 * length(dFdx(q))) + 0.055 * v_defocus;
  float bodyMask = 1.0 - smoothstep(-aa, aa, d);

  float flicker = 0.88 + 0.12 * sin(u_time * 6.5 + v_phase * 5.0) * cos(u_time * 4.2 + v_phase * 2.3);
  vec2 flamePos = q - vec2(0.0, -0.34);
  float flameCore = exp(-dot(flamePos, flamePos) * 26.0) * flicker;
  float innerGlow = exp(-dot(q - vec2(0.0, -0.14), q - vec2(0.0, -0.14)) * 3.8);

  float ribs = 0.90 + 0.10 * cos(q.x * 16.0);
  float rim = exp(-pow((q.y + 0.50) * 26.0, 2.0)) * step(abs(q.x), 0.34);

  vec3 topPaper = mix(vec3(0.95, 0.34, 0.14), u_tint * 0.95, 0.18);
  vec3 warmPaper = vec3(1.18, 0.66, 0.22);
  vec3 candleCol = vec3(1.55, 1.28, 0.78);
  vec3 paperCol = mix(topPaper, warmPaper, clamp(innerGlow * 1.15, 0.0, 1.0)) * ribs;
  paperCol += candleCol * flameCore * 0.95;
  paperCol += vec3(0.45, 0.28, 0.08) * rim * 0.45;

  float halo = exp(-max(d, 0.0) * 6.5) * 0.34 * flicker;
  vec3 outerGlow = vec3(1.05, 0.56, 0.18) * halo;

  float edgeFade = 1.0 - smoothstep(0.84, 1.0, r);
  vec3 finalCol = (paperCol * bodyMask * 0.82 + outerGlow) * edgeFade;
  fragColor = vec4(finalCol * v_alpha * (1.0 - 0.22 * v_defocus), 1.0);
}
`;class XM{constructor(t,e=to){this.particleCount=0,this.sceneStyle=zi(e).id;const i=zi(this.sceneStyle);this.group=new ti,this.geometry=new ue,this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_sizeBoost:{value:1.14},u_densityNormalizer:{value:1.45},u_scatter:{value:0},u_scatterTwist:{value:1.35},u_countdown:{value:-1},u_countdownRestore:{value:0},u_treeVisible:{value:!0},u_digits:{value:null},u_intro:{value:0},u_palette:{value:t.palette.map(m=>new U(m[0],m[1],m[2]))},u_skyAtmo:{value:new U(...t.skyGlow)},u_starCore:{value:new U(...t.starCore)},u_pulseOrigin:{value:new U(0,5.2,0)},u_pulseAge:{value:10},u_pulseStrength:{value:0},u_animCenterA:{value:new U(...i.animCenterA)},u_animCenterB:{value:new U(...i.animCenterB)}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:GM,fragmentShader:VM,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),this.points=new pi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=3;const s=0,r=48;this.starGeometry=new ue,this.starGeometry.setAttribute("position",new Wt([s,i.starHeight,r],3)),this.starUniforms={u_time:{value:0},u_pixelScale:{value:500},u_scatter:{value:0},u_intro:{value:0},u_countdownVisibility:{value:1},u_starScale:{value:i.starScale},u_starBody:{value:new U(...t.starBody)},u_starCore:{value:new U(...t.starCore)},u_depthOnly:{value:!1}},this.starMaterial=new fe({glslVersion:Ze,uniforms:this.starUniforms,vertexShader:n0,fragmentShader:i0,transparent:!0,depthWrite:!1,depthTest:!1,blending:sn}),this.starPoints=new pi(this.starGeometry,this.starMaterial),this.starPoints.frustumCulled=!1,this.starPoints.renderOrder=4,this._starHitPoint=new U,this.starDepthPoints=new pi(this.starGeometry,new fe({glslVersion:Ze,uniforms:{...this.starUniforms,u_depthOnly:{value:!0}},vertexShader:n0,fragmentShader:i0,colorWrite:!1,depthWrite:!0})),this.starDepthPoints.frustumCulled=!1;const o=new Vo(992027),a=20,l=new Float32Array(a*3),c=new Float32Array(a),h=new Float32Array(a),u=new Float32Array(a),d=new Float32Array(a);for(let m=0;m<a;m++){const _=m%2===0?-1:1;l[m*3]=_*o.between(4.2,16.5),l[m*3+1]=o.between(1.5,22),l[m*3+2]=o.between(-8.5,11.5),c[m]=o.between(.88,1.48),h[m]=o.between(0,Xt),u[m]=o.between(.38,.8),d[m]=(o.rand()<.5?-1:1)*o.between(.14,.34)}this.bigSnowGeometry=new ue,this.bigSnowGeometry.setAttribute("position",new Vt(l,3)),this.bigSnowGeometry.setAttribute("aSize",new Vt(c,1)),this.bigSnowGeometry.setAttribute("aPhase",new Vt(h,1)),this.bigSnowGeometry.setAttribute("aSpeed",new Vt(u,1)),this.bigSnowGeometry.setAttribute("aSpin",new Vt(d,1));const f=t.palette[1],g=Math.max(1,f[0],f[1],f[2]);this.bigSnowUniforms={u_scatter:this.uniforms.u_scatter,u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_skySpriteMode:{value:i.skySpriteMode},u_tint:{value:new U(f[0]/g,f[1]/g,f[2]/g)}},this.bigSnowMaterial=new fe({glslVersion:Ze,uniforms:this.bigSnowUniforms,vertexShader:HM,fragmentShader:WM,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),this.bigSnowPoints=new pi(this.bigSnowGeometry,this.bigSnowMaterial),this.bigSnowPoints.frustumCulled=!1,this.bigSnowPoints.renderOrder=2,this.group.add(this.points),this.group.add(this.starPoints),this.group.add(this.bigSnowPoints)}_applySceneMeta(t){const e=zi(t);this.sceneStyle=e.id,this.uniforms.u_animCenterA.value.set(...e.animCenterA),this.uniforms.u_animCenterB.value.set(...e.animCenterB),this.starUniforms.u_starScale.value=e.starScale,this.bigSnowUniforms.u_skySpriteMode.value=e.skySpriteMode;const i=this.starGeometry.getAttribute("position");i.setXYZ(0,0,e.starHeight,48),i.needsUpdate=!0}rebuild(t,e=1.14,i=this.sceneStyle){this._applySceneMeta(i);const s=NM(t,this.sceneStyle);return this.particleCount=s.positions.length/3+1,this.uniforms.u_densityNormalizer.value=Ur(Math.pow(.75/t,.55),.75,2.15),this.uniforms.u_sizeBoost.value=e,this.geometry.setAttribute("position",new Wt(s.positions,3)),this.geometry.setAttribute("aScatterPos",new Wt(s.scatterPositions,3)),this.geometry.setAttribute("aColorSpec",new Wt(s.colorSpecs,3)),this.geometry.setAttribute("aCustomColor",new Wt(s.customColors,4)),this.geometry.setAttribute("aAnim",new Wt(s.anims,4)),this.geometry.setAttribute("aSize",new Wt(s.sizes,1)),this.geometry.setAttribute("aPhase",new Wt(s.phases,1)),this.geometry.setAttribute("aKind",new Wt(s.kinds,1)),this.geometry.setAttribute("aSpeed",new Wt(s.speeds,1)),this.geometry.computeBoundingSphere(),this.particleCount}triggerPulse(t){this.uniforms.u_pulseOrigin.value.copy(t),this.uniforms.u_pulseAge.value=0,this.uniforms.u_pulseStrength.value=1}prepareCountdown(){var t;(t=this.uniforms.u_digits).value??(t.value=BM())}setTreeVisible(t){this.uniforms.u_treeVisible.value=t,this.starPoints.visible=t,this.starDepthPoints.visible=t}update(t,e,i,s,r=1,o=-1,a=0){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=i,this.uniforms.u_scatter.value=s,this.uniforms.u_intro.value=r,this.uniforms.u_countdown.value=o,this.uniforms.u_countdownRestore.value=a,this.starUniforms.u_time.value=e,this.starUniforms.u_pixelScale.value=i,this.starUniforms.u_scatter.value=s,this.starUniforms.u_intro.value=r,this.starUniforms.u_countdownVisibility.value=1-Ye(o/.58)*(1-Ye(s))*(1-a),this.bigSnowUniforms.u_time.value=e,this.bigSnowUniforms.u_pixelScale.value=i,this.bigSnowUniforms.u_intro.value=r,this.uniforms.u_pulseStrength.value>.001&&(this.uniforms.u_pulseAge.value+=t,this.uniforms.u_pulseAge.value>3.2&&(this.uniforms.u_pulseStrength.value=0))}setLerpedTheme(t,e,i,s){for(let a=0;a<5;a++)this.uniforms.u_palette.value[a].copy(t[a]);s&&this.uniforms.u_skyAtmo.value.copy(s),this.uniforms.u_starCore.value.copy(i),this.starUniforms.u_starBody.value.copy(e),this.starUniforms.u_starCore.value.copy(i);const r=t[1],o=Math.max(1,r.x,r.y,r.z);this.bigSnowUniforms.u_tint.value.set(r.x/o,r.y/o,r.z/o)}starBodyDepthAtNDC(t,e,i,s,r,o){const a=this.starUniforms,l=Ye((a.u_intro.value-.7)/.22)*a.u_countdownVisibility.value;if(l<=.001)return 1/0;const c=this._starHitPoint.fromBufferAttribute(this.starGeometry.getAttribute("position"),0),h=Ye(a.u_scatter.value);c.x=ei.lerp(c.x,0,h),c.y=ei.lerp(c.y+.06*Math.sin(a.u_time.value*1.15)*(1-h),Dm,h),c.z=ei.lerp(c.z,0,h),t.updateMatrixWorld(),this.starPoints.localToWorld(c).applyMatrix4(t.matrixWorldInverse);const u=-c.z;if(u<t.near||u>t.far)return 1/0;c.applyMatrix4(t.projectionMatrix);const d=l*(1+.34*Math.sin(Math.PI*l)),f=Ur(1.62*a.u_starScale.value*al*a.u_pixelScale.value*d/Math.max(u,.1),2,Math.min(Fm,o)),g=al/(f*Zh),m=(e-c.x)*s*g,_=(i-c.y)*r*g;if(Math.abs(m)>1||Math.abs(_)>1)return 1/0;let p=!1;for(let w=0;w<Co.length;w++){const[x,v]=Co[w],[R,y]=Co[(w+1)%Co.length];v>_!=y>_&&m<x+(R-x)*(_-v)/(y-v)&&(p=!p)}return p?u:1/0}dispose(){var t;(t=this.uniforms.u_digits.value)==null||t.dispose(),this.geometry.dispose(),this.material.dispose(),this.starGeometry.dispose(),this.starMaterial.dispose(),this.starDepthPoints.material.dispose(),this.bigSnowGeometry.dispose(),this.bigSnowMaterial.dispose()}}const qM=`
uniform float u_time;

attribute float aEdge;
attribute float aProgress;

out float v_edge;
out float v_progress;

void main() {
  vec3 p = position;
  p.y += 0.045 * sin(u_time * 1.15 + aProgress * 7.0);
  p.x += 0.040 * cos(u_time * 0.85 + aProgress * 5.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  v_edge = aEdge;
  v_progress = aProgress;
}
`,YM=`
uniform float u_time;
uniform float u_scatter;
uniform float u_intro;
uniform vec3 u_ribbonColor;

in float v_edge;
in float v_progress;

out vec4 fragColor;

void main() {
  float fadeScatter = 1.0 - smoothstep(0.0, 0.45, u_scatter);
  if (fadeScatter <= 0.001) discard;

  float ribbonFront = smoothstep(0.20, 0.86, u_intro);
  float reveal = 1.0 - smoothstep(ribbonFront - 0.08, ribbonFront + 0.01, v_progress);
  if (reveal <= 0.001) discard;

  float center = pow(max(0.0, 1.0 - abs(v_edge)), 2.5);
  float taper = smoothstep(0.0, 0.24, v_progress) * (1.0 - smoothstep(0.84, 1.0, v_progress));
  float shimmer = 0.86 + 0.14 * sin(v_progress * 64.0 - u_time * 2.6);

  float c1 = fract(u_time * 0.18);
  float d1 = v_progress - c1;
  float comet = exp(-pow(d1 * (d1 > 0.0 ? 22.0 : 8.0), 2.0)) * smoothstep(0.85, 1.0, u_intro);

  // 克制轻灵，点缀水乡夜风而不抢星桥与万家灯火主景
  float intensity = 0.065 * center * taper * shimmer * fadeScatter * reveal;
  vec3 goldCore = mix(u_ribbonColor, vec3(3.65, 2.75, 1.35), 0.50);
  vec3 col = goldCore * intensity + vec3(3.9, 3.0, 1.6) * comet * 0.14 * center * fadeScatter * taper;

  fragColor = vec4(col, intensity);
}
`;class jM{constructor(t,e=to){this.sceneStyle=zi(e).id,this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_scatter:{value:0},u_intro:{value:0},u_ribbonColor:{value:new U(...t.ribbonColor)}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:qM,fragmentShader:YM,transparent:!0,depthWrite:!1,depthTest:!0,side:fn,blending:sn}),this.mesh=new Be(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3}setSceneStyle(t){const e=zi(t).id;if(e===this.sceneStyle)return;this.sceneStyle=e;const i=this._buildGeometry();this.mesh.geometry=i,this.geometry.dispose(),this.geometry=i}_buildGeometry(){const e=[],i=[],s=[],r=[];for(let a=0;a<240;a++){const l=a/239,[c,h,u]=UM(l),d=.05+.12*Math.sin(l*Math.PI);for(const f of[-1,1])e.push(c,h+f*d,u),i.push(f),s.push(l)}for(let a=0;a<239;a++){const l=a*2;r.push(l,l+1,l+2,l+1,l+3,l+2)}const o=new ue;return o.setAttribute("position",new Wt(e,3)),o.setAttribute("aEdge",new Wt(i,1)),o.setAttribute("aProgress",new Wt(s,1)),o.setIndex(r),o}update(t,e,i,s=1){this.uniforms.u_time.value=t,this.uniforms.u_scatter.value=e,this.uniforms.u_intro.value=s,this.uniforms.u_ribbonColor.value.copy(i)}dispose(){this.geometry.dispose(),this.material.dispose()}}const $M=`
uniform float u_time;
uniform float u_intro;

attribute vec3 aColor;
attribute vec4 aMatParams; // x: matType(0..7), y: freq, z: gain, w: phase

out vec3 vWorldPos;
out vec3 vNormal;
out vec2 vUv;
out vec3 vColor;
out vec4 vMatParams;
out float vRevealLead;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vColor = aColor;
  vMatParams = aMatParams;

  float distFront = clamp((wp.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((wp.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.14, waveKey + 0.06, front * 1.15);
  vRevealLead = sin(clamp(appear, 0.0, 1.0) * 3.14159265) * (1.0 - smoothstep(0.78, 0.96, u_intro));

  vec3 pos = position;
  if (u_intro < 0.999) pos.y -= (1.0 - appear) * 0.22;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,KM=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform vec3 u_palette[5];
uniform float u_opacityScale;

in vec3 vWorldPos;
in vec3 vNormal;
in vec2 vUv;
in vec3 vColor;
in vec4 vMatParams;
in float vRevealLead;

out vec4 fragColor;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm2(vec2 p) {
  return 0.62 * vNoise(p) + 0.38 * vNoise(p * 2.13 + vec2(7.1, 3.4));
}

float canalCenterX_glsl(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

void main() {
  float distFront = clamp((vWorldPos.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((vWorldPos.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.14, waveKey + 0.06, front * 1.15);

  float scatterVis = 1.0 - smoothstep(0.03, 0.34, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  float vis = appear * scatterVis * countdownVis * u_opacityScale;
  if (vis < 0.04) discard;
  if (vis < 0.98) {
    float n = hash21(floor(gl_FragCoord.xy * 0.5) + floor(u_time * 8.0));
    if (n > vis) discard;
  }

  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 viewVec = cameraPosition - vWorldPos;
  float camDist = length(viewVec);
  vec3 V = viewVec / max(camDist, 0.0001);
  float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
  float fresnel = pow(1.0 - ndotv, 2.5);
  float softRim = pow(1.0 - ndotv, 1.5);

  // 富有戏剧明暗对比的江南除夕夜秀布光（深邃冷月青影 + 局部临河灯火橙暖反照！）
  vec3 moonDir = normalize(vec3(-0.38, 0.76, -0.52));
  float moonLight = clamp(dot(N, moonDir), 0.0, 1.0);
  float upLight = clamp(-N.y * 0.55 + 0.45, 0.0, 1.0);

  float cDist = abs(vWorldPos.x - canalCenterX_glsl(vWorldPos.z));
  float canalBankGlow = exp(-max(0.0, cDist - 5.2) * 0.22) * exp(-max(0.0, vWorldPos.y - 0.8) * 0.32);
  float bridgeWarmth = exp(-length(vec2(vWorldPos.x * 0.14, vWorldPos.z * 0.22)) * 1.05) * 0.32;
  float baseAO = smoothstep(0.0, 1.45, vWorldPos.y) * 0.38 + 0.62;

  vec3 themeGold = u_palette[0];
  vec3 themeAccent = u_palette[1];
  vec3 themeTint = mix(vec3(1.0), normalize(themeGold * 0.68 + themeAccent * 0.32 + vec3(0.55)) * 1.42, 0.14);

  int matType = int(vMatParams.x + 0.5);
  float freq = max(1.0, vMatParams.y);
  float gain = vMatParams.z;
  float phase = vMatParams.w;
  vec3 base = vColor * themeTint;

  vec3 col = base * 0.18;
  float emissiveKeep = 0.0;

  if (matType == 0) {
    // 0: 江南雕花木格暖窗（深邃紫檀木外框 + 中式细密方格与步步锦窗棂 + 暖橙琥珀烛火，绝非苍白黄灯箱！）
    float majorX = smoothstep(0.04, 0.11, abs(sin(vUv.x * 3.14159265 * max(2.0, floor(freq * 0.35)))));
    float fineX = smoothstep(0.06, 0.18, abs(sin(vUv.x * 3.14159265 * freq * 1.25)));
    float fineY = smoothstep(0.06, 0.20, abs(sin(vUv.y * 3.14159265 * max(4.0, freq * 0.72))));
    float lattice = (0.18 + 0.82 * fineX * fineY) * (0.12 + 0.88 * majorX);

    // 厚重雅致的深木窗框与下槛裙板（底部木裙板 + 顶部过梁阴影，立刻拥有真实古建木窗质感！）
    float frameX = smoothstep(0.03, 0.08, vUv.x) * smoothstep(0.03, 0.08, 1.0 - vUv.x);
    float frameY = smoothstep(0.10, 0.18, vUv.y) * smoothstep(0.05, 0.12, 1.0 - vUv.y);
    float frameMask = frameX * frameY;

    float seedVar = 0.68 + 0.44 * hash21(vec2(floor(phase * 13.7), floor(vWorldPos.y * 0.65)));
    float warmthShift = hash21(vec2(phase * 5.3, vWorldPos.z * 0.25));
    float flicker = 0.92 + 0.08 * sin(u_time * (2.5 + warmthShift * 2.2) + phase * 6.0);
    // 烛光在窗心下方最炽暖，向顶部檐下柔和渐暗
    float candleGrad = exp(-pow((vUv.y - 0.38) * 1.65, 2.0)) * (0.72 + 0.28 * exp(-pow((vUv.x - 0.5) * 1.8, 2.0)));

    vec3 darkMahogany = vec3(0.062, 0.026, 0.016);
    vec3 deepAmber = vec3(1.52, 0.58, 0.12);
    vec3 candleGold = vec3(2.42, 1.48, 0.46);
    vec3 warmInner = mix(deepAmber, candleGold, clamp(candleGrad * 0.78 + warmthShift * 0.22, 0.0, 1.0)) * seedVar * flicker;
    col = mix(darkMahogany, warmInner, lattice * frameMask);
    emissiveKeep = 0.78;
  } else if (matType == 1) {
    // 1: 江南深墨黛瓦飞檐屋顶（深邃青黑小青瓦 + 清晰瓦垄冷月高光 + 檐底暖橙红灯反照！）
    float tileCols = 0.60 + 0.40 * cos(vUv.x * 6.2831853 * freq);
    float rowF = fract(vUv.y * 18.0);
    float shingle = 0.66 + 0.34 * smoothstep(0.08, 0.35, rowF);
    float eaveWarm = exp(-vUv.y * 4.8);

    vec3 H = normalize(moonDir + V);
    float glazeSpec = pow(max(dot(N, H), 0.0), 26.0) * 0.34;

    vec3 deepInk = vec3(0.016, 0.026, 0.056);
    vec3 slateTile = base * (0.34 + 0.66 * moonLight);
    col = mix(deepInk, slateTile, 0.24 + 0.76 * moonLight) * tileCols * shingle;
    col += vec3(0.24, 0.38, 0.66) * (glazeSpec + softRim * 0.18);
    col += vec3(1.25, 0.48, 0.14) * eaveWarm * (0.20 + 0.38 * canalBankGlow);
    col += vec3(0.85, 0.58, 0.28) * fresnel * 0.18;
  } else if (matType == 2) {
    // 2: 沧桑江南青石拱桥与石阶驳岸（深暮青灰条石砌缝 + 明显灰缝雕刻阴影 + 桥洞金波暖反光！）
    float brickY = floor(vWorldPos.y * 4.4);
    float brickX = (vWorldPos.x + vWorldPos.z * 0.6) * 1.95 + mod(brickY, 2.0) * 0.5;
    float mortar = smoothstep(0.04, 0.16, abs(fract(brickX) - 0.5) * 2.0)
                 * smoothstep(0.05, 0.18, abs(fract(vWorldPos.y * 4.4) - 0.5) * 2.0);
    float stoneTex = 0.66 + 0.34 * fbm2(vWorldPos.xy * 2.8 + vec2(vWorldPos.z * 1.9));
    // 靠近水面的深色青苔湿石阴影，让石桥厚重真实！
    float wetBase = smoothstep(0.0, 0.95, vWorldPos.y) * 0.54 + 0.46;

    vec3 deepStone = vec3(0.022, 0.032, 0.062);
    vec3 moonStone = base * stoneTex * (0.64 + 0.36 * mortar) * wetBase;
    col = mix(deepStone, moonStone, 0.20 + 0.58 * moonLight);
    // 桥洞底部与桥栏承接来自水面与红灯笼的暖橙反光
    col += vec3(1.08, 0.52, 0.16) * (upLight * 0.20 + canalBankGlow * 0.22 + bridgeWarmth * 0.28);
    col += vec3(0.42, 0.54, 0.78) * fresnel * 0.18;
  } else if (matType == 3) {
    // 3: 江南夜色粉墙与马头墙（深暮靛蓝暗面 + 柔和冷月粉墙亮面 + 远景自动点亮万家暖窗！）
    float plasterTex = 0.76 + 0.24 * fbm2(vWorldPos.xy * 2.5 + vec2(vWorldPos.z * 1.8));
    float dampBase = smoothstep(0.0, 1.35, vWorldPos.y) * 0.36 + 0.64;
    vec3 twilightShadow = vec3(0.026, 0.042, 0.088);
    vec3 moonPlaster = base * plasterTex * dampBase * baseAO;
    col = mix(twilightShadow, moonPlaster, 0.16 + 0.58 * moonLight + 0.12 * softRim);
    // 临河红灯在粉墙根部轻柔晕染的暖橙光影（克制而富有层次）
    col += vec3(1.10, 0.50, 0.16) * (canalBankGlow * 0.24 + bridgeWarmth * 0.16);
    col += vec3(0.36, 0.48, 0.76) * fresnel * 0.16;

    if (freq >= 5.5) {
      vec2 wGrid = vec2(vUv.x * freq * 0.58, vUv.y * max(2.0, freq * 0.30));
      vec2 wId = floor(wGrid);
      vec2 wF = fract(wGrid) - vec2(0.5, 0.5);
      float winRnd = hash21(wId + vec2(phase * 3.7, floor(vWorldPos.z * 0.3)));
      float winMask = step(0.22, winRnd)
                    * smoothstep(0.10, 0.18, vUv.y) * (1.0 - smoothstep(0.84, 0.94, vUv.y));
      bool inFrame = abs(wF.x) < 0.30 && abs(wF.y) < 0.30;
      bool inGlass = abs(wF.x) < 0.23 && abs(wF.y) < 0.23;
      if (inFrame && winMask > 0.5) {
        col *= 0.22;
      }
      if (inGlass && winMask > 0.5) {
        float mX = smoothstep(0.02, 0.06, abs(sin(wF.x * 26.0)));
        float mY = smoothstep(0.02, 0.06, abs(sin(wF.y * 22.0)));
        float flick = 0.88 + 0.12 * sin(u_time * 3.1 + winRnd * 28.0);
        vec3 winCol = mix(vec3(1.75, 0.72, 0.16), vec3(2.55, 1.65, 0.56), winRnd) * flick;
        col = mix(vec3(0.10, 0.045, 0.02), winCol, 0.24 + 0.76 * mX * mY);
        emissiveKeep = 0.80;
      } else if (winMask > 0.5) {
        float halo = exp(-dot(wF * vec2(4.2, 4.0), wF * vec2(4.2, 4.0))) * 0.20;
        col += vec3(1.28, 0.60, 0.16) * halo;
      }
    }
  } else if (matType == 4) {
    // 4: 沉稳古旧紫檀朱漆木廊柱、美人靠、画舫船体（深沉典雅，告别浅黄木盒！）
    float grain = 0.84 + 0.16 * sin(vUv.y * 26.0 + vUv.x * 8.0);
    vec3 ebonyWood = vec3(0.024, 0.010, 0.008);
    col = mix(ebonyWood, base * grain, 0.22 + 0.52 * moonLight);
    col += vec3(1.18, 0.48, 0.14) * (canalBankGlow * 0.24 + softRim * 0.22);
  } else if (matType == 5) {
    if (freq > 4.0) {
      // 5a: 乌篷船弯曲黑竹编篷（深炭黑竹篾编织 + 船头灯笼微暖底光）
      float ribs = 0.66 + 0.34 * cos(vUv.x * 6.2831853 * freq);
      float weave = 0.86 + 0.14 * cos(vUv.y * 44.0);
      vec3 deepBamboo = vec3(0.014, 0.018, 0.032);
      col = mix(deepBamboo, base * ribs * weave, 0.26 + 0.62 * moonLight);
      col += vec3(1.32, 0.62, 0.18) * upLight * 0.30;
      col += vec3(0.38, 0.52, 0.82) * fresnel * 0.28;
    } else {
      // 5b: 远山如黛水墨层峦（深邃靛蓝夜山 + 山麓万家城火柔雾！）
      float ridgeH = clamp((vWorldPos.y - 2.0) / 18.0, 0.0, 1.0);
      vec3 hillFoot = vec3(0.088, 0.062, 0.066);
      vec3 hillPeak = vec3(0.012, 0.024, 0.056);
      col = mix(hillFoot, hillPeak, smoothstep(0.0, 0.78, ridgeH));
      col += vec3(0.04, 0.07, 0.14) * fresnel * 0.28;
      emissiveKeep = 0.36;
    }
  } else if (matType == 6) {
    // 6: 繁花古树苍劲暗铜树干与枝桠
    float bark = 0.72 + 0.28 * fbm2(vUv * vec2(8.0, 14.0));
    col = base * bark * (0.28 + 0.52 * moonLight);
    col += vec3(1.35, 0.62, 0.48) * fresnel * 0.38;
  } else {
    // 7: 随船喜庆红花灯 & 游弋发光朱金锦鲤鱼灯（透光炽红橙金，在深暗墨玉水面上熠熠生辉！）
    float pulse = 0.90 + 0.10 * sin(u_time * 4.5 + phase * 6.0);
    float ribs = 0.80 + 0.20 * cos(vUv.x * 6.2831853 * max(4.0, freq));
    float centerGlow = exp(-pow((vUv.y - 0.48) * 2.1, 2.0));
    vec3 coreCol = mix(base, vec3(2.95, 1.55, 0.34), centerGlow * 0.54) * ribs * pulse;
    col = coreCol + vec3(2.35, 0.52, 0.14) * fresnel * 0.48;
    emissiveKeep = 0.92;
  }

  // 电影级江南水乡大气透视夜雾（远方建筑自然融进暮蓝琥珀夜雾，唯万家灯火穿透薄雾闪耀！）
  float fogT = clamp((camDist - 24.0) / 106.0, 0.0, 1.0);
  float fogFactor = smoothstep(0.0, 1.0, fogT) * 0.88;
  float horizonGlow = exp(-max(0.0, vWorldPos.y - 1.5) * 0.14);
  vec3 nightFogCol = mix(vec3(0.015, 0.028, 0.064), vec3(0.105, 0.064, 0.044), horizonGlow * 0.66);
  col = mix(col, nightFogCol, fogFactor * (1.0 - emissiveKeep));

  col += vec3(2.15, 1.42, 0.54) * vRevealLead * 0.52;
  fragColor = vec4(col * gain, 1.0);
}
`,ZM=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform vec3 u_palette[5];

attribute vec3 aColor;
attribute float aPhase;

out vec3 vColor;
out float vAlpha;

void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  float distFront = clamp((wp.z + 18.0) / 110.0, 0.0, 1.0);
  float hNorm = clamp((wp.y + 0.2) / 14.0, 0.0, 1.0);
  float waveKey = clamp(distFront * 0.72 + hNorm * 0.28, 0.0, 1.0);
  float front = smoothstep(0.04, 0.84, u_intro);
  float appear = smoothstep(waveKey - 0.12, waveKey + 0.06, front * 1.15);
  float scatterVis = 1.0 - smoothstep(0.02, 0.34, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.38, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float camDist = length(cameraPosition - wp.xyz);
  float distFade = 1.0 - smoothstep(28.0, 108.0, camDist) * 0.78;
  float shimmer = 0.84 + 0.16 * sin(u_time * 2.4 + aPhase * 6.0);
  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.72 + u_palette[1] * 0.28 + vec3(0.5)) * 1.42, 0.15);
  vColor = aColor * themeTint * shimmer;
  vAlpha = appear * scatterVis * countdownVis * distFade;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,JM=`
in vec3 vColor;
in float vAlpha;
out vec4 fragColor;

void main() {
  if (vAlpha <= 0.005) discard;
  fragColor = vec4(vColor * vAlpha, 1.0);
}
`,QM=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;

attribute vec3 aColor;
attribute vec4 aMatParams;

out vec3 vNormal;
out vec3 vWorldPos;
out vec2 vUv;
out vec3 vColor;
out float vAlpha;

void main() {
  vec3 pos = position;
  float bob = sin(u_time * 1.65 + aMatParams.w * 2.4) * 0.022;
  pos.y += bob;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorldPos = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vUv = uv;
  vColor = aColor;

  float appear = smoothstep(0.08, 0.56, u_intro);
  float scatterVis = 1.0 - smoothstep(0.02, 0.36, u_scatter);
  float countdownVis = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.36, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;
  vAlpha = appear * scatterVis * countdownVis * aMatParams.z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`,tS=`
in vec3 vNormal;
in vec3 vWorldPos;
in vec2 vUv;
in vec3 vColor;
in float vAlpha;

out vec4 fragColor;

void main() {
  if (vAlpha <= 0.005) discard;
  vec3 N = normalize(vNormal);
  if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWorldPos);
  float fresnel = pow(1.0 - clamp(abs(dot(N, V)), 0.0, 1.0), 1.6);
  // 花心暖金烛光向粉红莲瓣尖温柔晕开
  float coreWarm = exp(-vUv.y * 3.4);
  float tipRose = smoothstep(0.35, 0.95, vUv.y);
  vec3 petalCol = mix(vec3(2.25, 1.35, 0.42), vColor * 1.35, tipRose);
  vec3 col = petalCol * (0.58 + 0.68 * fresnel) + vec3(2.45, 1.65, 0.52) * coreWarm * 0.52;
  fragColor = vec4(col * vAlpha * 0.72, vAlpha);
}
`,eS=`
out vec3 vWorldPos;
out vec2 vUv;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,nS=`
uniform float u_time;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_groundMode;
uniform vec3 u_palette[5];

in vec3 vWorldPos;
in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float canalRipple(vec2 p, float t) {
  float v = 0.0;
  float a = 0.52;
  vec2 q = vec2(p.x * 0.55, p.y * 4.2);
  for (int i = 0; i < 4; i++) {
    v += a * noise(q + vec2(t * (0.14 + float(i) * 0.06), -t * (0.34 + float(i) * 0.14)));
    q = q * 2.08 + vec2(11.3, 6.7);
    a *= 0.48;
  }
  return v;
}

float canalCenterX_w(float z) {
  if (z <= 0.0) {
    float s = smoothstep(0.0, 22.0, abs(z));
    return sin(z * 0.042) * 0.92 * s;
  }
  float s1 = smoothstep(0.0, 26.0, z);
  float s2 = smoothstep(12.0, 60.0, z);
  return sin((z - 1.5) * 0.046) * 2.95 * s1 + sin((z - 14.0) * 0.022) * 2.15 * s2;
}

float canalHalfW_w(float z) {
  if (z <= 0.0) return mix(5.65, 6.05, smoothstep(0.0, 28.0, abs(z)));
  if (z <= 55.0) return mix(5.65, 3.85, smoothstep(0.0, 55.0, z));
  return mix(3.85, 3.05, smoothstep(55.0, 115.0, z));
}

void main() {
  float floorVis = smoothstep(0.0, 0.42, u_intro)
    * (1.0 - smoothstep(0.02, 0.50, u_scatter))
    * (u_countdown >= 0.0 ? 1.0 - smoothstep(0.0, 0.42, u_countdown) * (1.0 - u_countdownRestore) : 1.0);
  if (floorVis <= 0.005) discard;

  vec2 xz = vWorldPos.xz;
  float z = xz.y;
  float cx = canalCenterX_w(z);
  float hw = canalHalfW_w(z);
  float dx = xz.x - cx;

  float inCanal = 1.0 - smoothstep(hw - 0.12, hw + 0.85, abs(dx));
  float zFade = smoothstep(-46.0, -32.0, z) * (1.0 - smoothstep(82.0, 114.0, z));
  if (inCanal * zFade <= 0.005) discard;

  float fbm = canalRipple(xz * 1.05, u_time);
  // 清晰锐利的横向镜波断续条纹（暗水底与亮金波形成强烈电影对比，绝不糊成一片黄！）
  float rippleStreak = pow(smoothstep(0.42, 0.88, fbm), 2.8);
  float microGlint = pow(smoothstep(0.70, 0.95, canalRipple(xz * 2.6 + vec2(3.1, 4.7), u_time * 1.15)), 3.6);
  float warpX = (fbm - 0.5) * 0.72;

  // 深邃克制的墨玉夜水底映（为纯粒子星桥、纯粒子画舫乌篷船、纯粒子荷灯锦鲤提供深幽镜面衬底！）
  vec3 col = vec3(0.003, 0.008, 0.022) * (0.65 + 0.50 * fbm);

  // 1. 紧贴两岸的微弱红金水波暗映（绝不抢纯粒子倒影主戏！）
  float distFromBank = max(0.0, hw - abs(dx + warpX * 0.32));
  float bankBand = exp(-distFromBank * 1.45);
  float lanternPulse = 0.50 + 0.50 * pow(0.5 + 0.5 * cos(z * 1.55 + warpX * 0.7), 3.0);
  vec3 bankWarm = mix(vec3(0.45, 0.20, 0.05), vec3(0.62, 0.12, 0.05), lanternPulse * 0.58);
  col += bankWarm * bankBand * (0.08 + 0.48 * rippleStreak + 0.36 * microGlint);

  // 2. 主星桥下方柔光波纹底衬
  float bridgeReflZ = exp(-pow((z + 3.8) / 4.2, 2.0)) + exp(-pow((z - 3.6) / 3.8, 2.0)) * 0.5;
  float bridgeSpan = exp(-pow((dx + warpX * 0.28) / 4.6, 2.0));
  col += vec3(0.48, 0.24, 0.07) * bridgeReflZ * bridgeSpan * (0.05 + 0.38 * rippleStreak + 0.34 * microGlint);

  // 3. 河心冷月青蓝镜面微光
  float centerMoon = exp(-pow((dx + warpX * 0.42) / (hw * 0.68), 2.0));
  col += vec3(0.06, 0.13, 0.28) * centerMoon * (0.14 + 0.30 * rippleStreak);
  col += vec3(0.58, 0.34, 0.12) * centerMoon * microGlint * 0.28;

  float farGlow = smoothstep(42.0, 102.0, z);
  col = mix(col, vec3(0.11, 0.07, 0.04), farGlow * 0.38);

  float alpha = inCanal * zFade * floorVis;
  fragColor = vec4(col * alpha, alpha);
}
`,iS=`
attribute float aArcT;
attribute float aArcSeed;
attribute float aArcSpeed;
attribute vec3 aArcColor;
out float vArcT;
out vec3 vArcColor;
void main() {
  vArcT = aArcT;
  vArcColor = aArcColor;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,sS=`
in float vArcT;
in vec3 vArcColor;
out vec4 fragColor;
void main() {
  fragColor = vec4(vArcColor * 0.0, 0.0);
}
`;function rS(n){const t=n.palette.map(c=>new U(c[0],c[1],c[2])),e={u_time:{value:0},u_intro:{value:0},u_scatter:{value:0},u_countdown:{value:-1},u_countdownRestore:{value:0},u_palette:{value:t}},i=new fe({glslVersion:Ze,uniforms:{...e,u_opacityScale:{value:1}},vertexShader:$M,fragmentShader:KM,transparent:!1,depthTest:!0,depthWrite:!0,side:fn}),s=new fe({glslVersion:Ze,uniforms:e,vertexShader:ZM,fragmentShader:JM,transparent:!0,depthTest:!0,depthWrite:!1,blending:sn}),r=new fe({glslVersion:Ze,uniforms:e,vertexShader:QM,fragmentShader:tS,transparent:!0,depthTest:!0,depthWrite:!1,side:fn,blending:sn}),o={...e,u_groundMode:{value:0}},a=new fe({glslVersion:Ze,uniforms:o,vertexShader:eS,fragmentShader:nS,transparent:!0,depthTest:!0,depthWrite:!1,side:fn,blending:sn}),l=new fe({glslVersion:Ze,uniforms:e,vertexShader:iS,fragmentShader:sS,transparent:!0,depthTest:!0,depthWrite:!1,blending:sn});return{sharedUniforms:e,groundUniforms:o,solidArch:i,filigreeLine:s,glowGlass:r,ground:a,fountainArc:l,dispose(){i.dispose(),s.dispose(),r.dispose(),a.dispose(),l.dispose()}}}function oS(){const n=[];function t(d,f,g=0,m=8,_=1,p=0,w=null){const x=d.index?d.toNonIndexed():d.clone();w&&x.applyMatrix4(w),x.getAttribute("normal")||x.computeVertexNormals();const v=x.getAttribute("position"),R=v.count;if(!x.getAttribute("uv")){const b=new Float32Array(R*2);for(let S=0;S<R;S++)b[S*2]=v.getX(S)*.35+v.getZ(S)*.35,b[S*2+1]=v.getY(S)*.35;x.setAttribute("uv",new Vt(b,2))}const y=new Float32Array(R*3),E=new Float32Array(R*4);for(let b=0;b<R;b++)y[b*3]=f[0],y[b*3+1]=f[1],y[b*3+2]=f[2],E[b*4]=g,E[b*4+1]=m,E[b*4+2]=_,E[b*4+3]=p;x.setAttribute("aColor",new Vt(y,3)),x.setAttribute("aMatParams",new Vt(E,4)),n.push(x)}function e(d,f,g,m,_,p,w,x,v=0,R=0){const y=new Jr(d,f,g),E=new ge().makeRotationY(v).setPosition(m[0],m[1],m[2]);t(y,_,p,w,x,R,E),y.dispose()}function i(d,f,g,m,_,p,w,x,v,R=!1,y=0){const E=new Ml(d,f,g,m,1,R),b=new ge().makeTranslation(_[0],_[1],_[2]);t(E,p,w,x,v,y,b),E.dispose()}function s(d,f,g,m,_,p,w,x,v,R=Math.PI/2,y=0){const E=new zu(d,f,g,m),b=new ge().makeRotationX(R).setPosition(_[0],_[1],_[2]);t(E,p,w,x,v,y,b),E.dispose()}function r(d,f,g,m,_,p,w,x,v=1,R=0){const y=new Ou(d,f,g),E=new ge().makeScale(1,v,1).setPosition(m[0],m[1],m[2]);t(y,_,p,w,x,R,E),y.dispose()}function o(d,f,g,m,_,p,w,x,v=0){const R=new Kf(d.map(I=>new U(...I))),y=R.computeFrenetFrames(g,!1),E=[],b=[],S=[],M=[];for(let I=0;I<=g;I++){const N=I/g,q=R.getPointAt(N),V=y.normals[I],j=y.binormals[I],H=typeof f=="function"?f(N):f;for(let lt=0;lt<=m;lt++){const ct=lt/m*Xt,F=Math.cos(ct)*V.x+Math.sin(ct)*j.x,W=Math.cos(ct)*V.y+Math.sin(ct)*j.y,J=Math.cos(ct)*V.z+Math.sin(ct)*j.z;E.push(q.x+H*F,q.y+H*W,q.z+H*J),b.push(F,W,J),S.push(lt/m,N)}}const P=m+1;for(let I=0;I<g;I++)for(let N=0;N<m;N++){const q=I*P+N,V=(I+1)*P+N,j=(I+1)*P+(N+1),H=I*P+(N+1);M.push(q,V,H,V,j,H)}const L=new ue;L.setAttribute("position",new Wt(E,3)),L.setAttribute("normal",new Wt(b,3)),L.setAttribute("uv",new Wt(S,2)),L.setIndex(M),t(L,_,p,w,x,v),L.dispose()}function a(d,f,g,m,_,p,w,x,v,R=0){const b=[],S=[],M=[];for(let L=0;L<x;L++){const I=L/x*Xt+Math.PI/x,N=(L+1)/x*Xt+Math.PI/x,q=b.length/3;for(let j=0;j<=10;j++){const H=j/10;for(let lt=0;lt<=6;lt++){const ct=lt/6,F=Math.pow(Math.abs(ct*2-1),1.85),W=Jt(m,_*(.94+.22*F),Math.pow(H,.94)),J=Jt(W*Math.cos(I),W*Math.cos(N),ct),k=Jt(W*Math.sin(I),W*Math.sin(N),ct),z=Math.pow(H,.72)*p,Y=Math.pow(Math.max(0,H-.5)/.5,2)*w*(.28+.72*F);b.push(d+J,f+p-z+Y,g+k),S.push(ct,1-H)}}const V=7;for(let j=0;j<10;j++)for(let H=0;H<6;H++){const lt=q+j*V+H,ct=q+(j+1)*V+H,F=q+(j+1)*V+(H+1),W=q+j*V+(H+1);M.push(lt,ct,W,ct,F,W)}}const P=new ue;P.setAttribute("position",new Wt(b,3)),P.setAttribute("uv",new Wt(S,2)),P.setIndex(M),P.computeVertexNormals(),t(P,v,1,20,.85,R),P.dispose()}function l(d,f,g,m=1,_=0){const p=[{count:8,tilt:.42,len:1.15*m,w:.44*m,yOff:.16*m,col:[1.35,.36,.62]},{count:10,tilt:.8,len:1.55*m,w:.54*m,yOff:.08*m,col:[1.15,.24,.48]},{count:12,tilt:1.14,len:1.88*m,w:.62*m,yOff:.02*m,col:[.92,.18,.38]}],w=7,x=4;p.forEach((v,R)=>{const y=R*(Math.PI/v.count);for(let E=0;E<v.count;E++){const b=E/v.count*Xt+y,S=Math.cos(b),M=Math.sin(b),P=[],L=[],I=[];for(let V=0;V<=w;V++){const j=V/w,H=Math.sin(j*Math.PI)*Math.pow(1-j*.22,.55);for(let lt=0;lt<=x;lt++){const ct=lt/x*2-1,F=(1-ct*ct)*.2*m*Math.sin(j*Math.PI),W=j*v.len*Math.sin(v.tilt)+F*.35,J=j*v.len*Math.cos(v.tilt)-Math.pow(j,2.3)*.24*m*v.tilt+F,k=ct*v.w*H;P.push(d+W*S-k*M,f+v.yOff+Math.max(.02,J),g+W*M+k*S),L.push((ct+1)*.5,j)}}const N=x+1;for(let V=0;V<w;V++)for(let j=0;j<x;j++){const H=V*N+j,lt=(V+1)*N+j,ct=(V+1)*N+(j+1),F=V*N+(j+1);I.push(H,lt,F,lt,ct,F)}const q=new ue;q.setAttribute("position",new Wt(P,3)),q.setAttribute("uv",new Wt(L,2)),q.setIndex(I),q.computeVertexNormals(),t(q,v.col,0,4,.44,_+E*.3),q.dispose()}})}function c(d,f,g,m,_,p=0){const w=Math.cos(g),x=Math.sin(g),v=(L,I,N)=>[d+L*w-N*x,I,f+L*x+N*w];for(const L of[-1.52,-.56,.56,1.52]){const I=Math.abs(L)<.9?3.05:2.46,[N,q,V]=v(L,.14+I*.5,0);i(.085,.095,I,10,[N,q,V],_,0,6,.95,!1,p)}const[R,y,E]=v(0,2.24,0);e(3.26,.24,.2,[R,y,E],[.92,.22,.1],0,12,.95,-g,p);const[b,S,M]=v(0,2.82,0);e(1.36,.22,.2,[b,S,M],[.92,.22,.1],0,8,.95,-g,p);const P=[{cx:0,hw:1.08,y0:2.94,h:.58,lift:.24,depth:.42},{cx:-1.16,hw:.72,y0:2.42,h:.46,lift:.2,depth:.36},{cx:1.16,hw:.72,y0:2.42,h:.46,lift:.2,depth:.36}];for(const L of P)for(const q of[-1,1]){const V=[],j=[],H=[];for(let F=0;F<=12;F++){const W=F/12*2-1,J=Math.pow(Math.abs(W),2.15)*L.lift;for(let k=0;k<=6;k++){const z=k/6,Y=Jt(L.hw*.78,L.hw*1.14,z),Q=L.cx+W*Y,nt=q*z*L.depth,Z=Math.sin(z*Math.PI)*.08,ot=L.y0+L.h*(1-Math.pow(z,.85))-Z+J*Jt(.55,1,z),[ht,ut,xt]=v(Q,ot,nt);V.push(ht,ut,xt),j.push(F/12,1-z)}}const lt=7;for(let F=0;F<12;F++)for(let W=0;W<6;W++){const J=F*lt+W,k=(F+1)*lt+W,z=(F+1)*lt+(W+1),Y=F*lt+(W+1);H.push(J,k,Y,k,z,Y)}const ct=new ue;ct.setAttribute("position",new Wt(V,3)),ct.setAttribute("uv",new Wt(j,2)),ct.setIndex(H),ct.computeVertexNormals(),t(ct,m,1,18,1.05,p),ct.dispose()}}function h(d,f,g,m,_=0){const p=new Kf(d.map(E=>new U(...E))),w=[],x=[],v=[],R=[];for(let E=0;E<=g;E++){const b=E/g,S=p.getPointAt(b),M=typeof f=="function"?f(b):f;w.push(S.x,S.y+M,S.z,S.x,S.y-M,S.z),x.push(0,0,-1,0,0,-1),v.push(0,b,1,b)}for(let E=0;E<g;E++){const b=E*2;R.push(b,b+1,b+2,b+1,b+3,b+2)}const y=new ue;y.setAttribute("position",new Wt(w,3)),y.setAttribute("normal",new Wt(x,3)),y.setAttribute("uv",new Wt(v,2)),y.setIndex(R),t(y,m,2,6,.78,_),y.dispose()}function u(){let d=0;for(const v of n)d+=v.getAttribute("position").count;const f=new Float32Array(d*3),g=new Float32Array(d*3),m=new Float32Array(d*2),_=new Float32Array(d*3),p=new Float32Array(d*4);let w=0;for(const v of n){const R=v.getAttribute("position"),y=v.getAttribute("normal"),E=v.getAttribute("uv"),b=v.getAttribute("aColor"),S=v.getAttribute("aMatParams"),M=R.count;f.set(R.array,w*3),g.set(y.array,w*3),m.set(E.array,w*2),_.set(b.array,w*3),p.set(S.array,w*4),w+=M,v.dispose()}n.length=0;const x=new ue;return x.setAttribute("position",new Vt(f,3)),x.setAttribute("normal",new Vt(g,3)),x.setAttribute("uv",new Vt(m,2)),x.setAttribute("aColor",new Vt(_,3)),x.setAttribute("aMatParams",new Vt(p,4)),x.computeBoundingSphere(),x}return{push:t,addBox:e,addCylinder:i,addTorus:s,addSphere:r,addCurveTube:o,addFlyingEaveCore:a,addCrystalLotusPetals:l,addCurvedPailouCore:c,addFlowRibbon:h,build:u}}function aS(n){const t=new ti,e=new ms(190,190,1,1);e.rotateX(-Math.PI/2);const i=new Be(e,n.ground);return i.position.set(0,.01,34),i.renderOrder=0,t.add(i),oS().build().dispose(),{group:t,groundMode:0,boatCount:10,koiCount:12,update(){},dispose(){e.dispose()}}}class lS{constructor(t,e=to){this.group=new ti,this.materials=rS(t),this.sceneStyle=null,this.activeDiorama=null,this.setSceneStyle(e)}setSceneStyle(t){const e=zi(t);this.sceneStyle===e.id&&this.activeDiorama||(this.activeDiorama&&(this.group.remove(this.activeDiorama.group),this.activeDiorama.dispose(),this.activeDiorama=null),this.sceneStyle=e.id,this.activeDiorama=aS(this.materials,e.id),this.materials.groundUniforms.u_groundMode.value=this.activeDiorama.groundMode,this.group.add(this.activeDiorama.group))}setVisible(t){this.group.visible=!!t}setLerpedTheme(t){const e=this.materials.sharedUniforms.u_palette.value;for(let i=0;i<5;i++)e[i].copy(t[i])}update(t,e,i=1,s=-1,r=0){var a;const o=this.materials.sharedUniforms;o.u_time.value=t,o.u_scatter.value=e,o.u_intro.value=i,o.u_countdown.value=s,o.u_countdownRestore.value=r,(a=this.activeDiorama)==null||a.update(t)}dispose(){this.activeDiorama&&(this.group.remove(this.activeDiorama.group),this.activeDiorama.dispose(),this.activeDiorama=null),this.materials.dispose()}}const Li=600,cS=`
uniform float u_pixelScale;

attribute vec3 aColor;
attribute float aSize;
attribute float aLife;

out vec3 v_color;
out float v_life;

void main() {
  v_color = aColor;
  v_life = aLife;
  if (aLife <= 0.001) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  float sz = aSize * u_pixelScale / max(clip.w, 0.1);
  gl_PointSize = clamp(sz * (0.4 + 0.8 * sin(aLife * 3.14159)), 0.0, 42.0);
}
`,hS=`
in vec3 v_color;
in float v_life;

out vec4 fragColor;

void main() {
  if (v_life <= 0.001) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;

  float rays = exp(-abs(p.x) * 20.0) * exp(-abs(p.y) * 2.5)
             + exp(-abs(p.y) * 20.0) * exp(-abs(p.x) * 2.5);
  float glow = 1.05 * exp(-rr * 18.0) + 0.24 * rays;
  float fade = pow(v_life, 0.75);

  fragColor = vec4(v_color * glow * fade, 1.0);
}
`;class uS{constructor(){this.positions=new Float32Array(Li*3),this.velocities=new Float32Array(Li*3),this.colors=new Float32Array(Li*3),this.sizes=new Float32Array(Li),this.ages=new Float32Array(Li),this.maxAges=new Float32Array(Li),this.lives=new Float32Array(Li),this.cursor=0,this.geometry=new ue,this.geometry.setAttribute("position",new Vt(this.positions,3)),this.geometry.setAttribute("aColor",new Vt(this.colors,3)),this.geometry.setAttribute("aSize",new Vt(this.sizes,1)),this.geometry.setAttribute("aLife",new Vt(this.lives,1)),this.uniforms={u_pixelScale:{value:500}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:cS,fragmentShader:hS,transparent:!0,depthWrite:!1,depthTest:!1,blending:sn}),this.points=new pi(this.geometry,this.material),this.points.frustumCulled=!1}trigger(t,e){for(let s=0;s<90;s++){const r=this.cursor;this.cursor=(this.cursor+1)%Li;const o=r*3;this.positions[o]=t.x+(Math.random()-.5)*.25,this.positions[o+1]=t.y+(Math.random()-.5)*.25,this.positions[o+2]=t.z+(Math.random()-.5)*.25;const a=Math.random()*Math.PI*2,l=Math.acos(2*Math.random()-1),c=1.6+Math.random()*4.2;this.velocities[o]=Math.sin(l)*Math.cos(a)*c,this.velocities[o+1]=Math.cos(l)*c*.85+.85,this.velocities[o+2]=Math.sin(l)*Math.sin(a)*c;const h=e[s%e.length];this.colors[o]=h[0],this.colors[o+1]=h[1],this.colors[o+2]=h[2],this.sizes[r]=.2+Math.random()*.34,this.ages[r]=0,this.maxAges[r]=.75+Math.random()*.85,this.lives[r]=1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0}update(t,e){this.uniforms.u_pixelScale.value=e;let i=!1;for(let s=0;s<Li;s++){if(this.lives[s]<=0)continue;i=!0,this.ages[s]+=t;const r=this.ages[s]/this.maxAges[s];if(r>=1){this.lives[s]=0;continue}this.lives[s]=1-r;const o=s*3,a=Math.exp(-t*2.1);this.velocities[o]*=a,this.velocities[o+1]=this.velocities[o+1]*a-.75*t,this.velocities[o+2]*=a,this.positions[o]+=this.velocities[o]*t,this.positions[o+1]+=this.velocities[o+1]*t,this.positions[o+2]+=this.velocities[o+2]*t}i&&(this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aLife.needsUpdate=!0)}dispose(){this.geometry.dispose(),this.material.dispose()}}const dS=`
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,fS=`
uniform vec3 u_color;
uniform float u_opacity;
in vec2 vUv;
out vec4 fragColor;

void main() {
  float side = (vUv.y - 0.5) * 2.0;
  float along = clamp(vUv.x, 0.0, 1.0);
  float headGlow = exp(-pow((along - 0.94) * 18.0, 2.0)) * exp(-side * side * 5.0);
  float tail = pow(along, 2.3) * smoothstep(0.0, 0.12, along);
  float core = exp(-side * side * (10.5 - 5.5 * along));
  vec3 col = u_color * (tail * core * 0.72 + headGlow * 1.1)
           + vec3(1.0, 0.96, 0.90) * (headGlow * 1.45 + tail * core * 0.35 * pow(along, 4.0));
  fragColor = vec4(col * u_opacity, 1.0);
}
`;class pS{constructor(t=3.5){this.positions=new Float32Array(12),this.geometry=new ue,this.posAttr=new Vt(this.positions,3),this.posAttr.setUsage(J2),this.geometry.setAttribute("position",this.posAttr),this.geometry.setAttribute("uv",new Vt(new Float32Array([0,0,0,1,1,0,1,1]),2)),this.geometry.setIndex([0,1,2,2,1,3]),this.uniforms={u_color:{value:new U(1,.9,.7)},u_opacity:{value:0}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:dS,fragmentShader:fS,transparent:!0,depthWrite:!1,depthTest:!1,side:fn,blending:sn}),this.mesh=new Be(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.active=!1,this.cooldown=t,this.age=0,this.duration=1.4,this.speed=24,this.trailLength=16,this.halfWidth=.22,this.startPos=new U,this.dir=new U,this._head=new U,this._tail=new U,this._forwardXZ=new U,this._rightXZ=new U,this._viewDir=new U,this._side=new U}_spawn(t){this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,-1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const e=26+Math.random()*11,i=Math.random()<.5?1:-1,s=i*(7+Math.random()*9),r=11.5+Math.random()*7.5;this.startPos.copy(this._forwardXZ).multiplyScalar(e).addScaledVector(this._rightXZ,s),this.startPos.y=r;const o=-i*(15+Math.random()*11),a=-(5+Math.random()*4.5),l=(Math.random()-.5)*6;this.dir.set(0,a,0).addScaledVector(this._rightXZ,o).addScaledVector(this._forwardXZ,l).normalize(),this.duration=1.2+Math.random()*.45,this.speed=21+Math.random()*9,this.trailLength=13+Math.random()*6,this.halfWidth=.18+Math.random()*.08,this.age=0,this.active=!0,this.mesh.visible=!0}update(t,e,i,s){if(i<.98){this.mesh.visible=!1;return}if(!this.active){if(this.cooldown-=t,this.cooldown>0)return;this._spawn(e)}this.age+=t;const r=this.age/this.duration;if(r>=1){this.active=!1,this.mesh.visible=!1,this.cooldown=6.5+Math.random()*5;return}const o=Math.min(1,r/.15),a=1-Math.max(0,Math.min(1,(r-.65)/.35)),l=o*o*a*a;s&&this.uniforms.u_color.value.copy(s),this.uniforms.u_opacity.value=l*.95;const c=this.speed*this.age;this._head.copy(this.startPos).addScaledVector(this.dir,c);const h=Math.min(this.trailLength,c*.85+.6);this._tail.copy(this._head).addScaledVector(this.dir,-h),this._viewDir.subVectors(e.position,this._head).normalize(),this._side.crossVectors(this.dir,this._viewDir),this._side.lengthSq()<1e-6?this._side.set(0,1,0):this._side.normalize(),this._side.multiplyScalar(this.halfWidth);const u=this.positions;u[0]=this._tail.x-this._side.x,u[1]=this._tail.y-this._side.y,u[2]=this._tail.z-this._side.z,u[3]=this._tail.x+this._side.x,u[4]=this._tail.y+this._side.y,u[5]=this._tail.z+this._side.z,u[6]=this._head.x-this._side.x,u[7]=this._head.y-this._side.y,u[8]=this._head.z-this._side.z,u[9]=this._head.x+this._side.x,u[10]=this._head.y+this._side.y,u[11]=this._head.z+this._side.z,this.posAttr.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}const br=14,Jh=172,Qh=10,mS=Jh*Qh,Ia=br*mS,Uo=.56,Um=3.15,Ja=Uo+Um,gS=`
uniform float u_pixelScale;
uniform float u_time;
uniform float u_globalAlpha;
uniform vec4 u_shellOrigin[${br}];
uniform vec4 u_shellColorA[${br}];
uniform vec4 u_shellColorB[${br}];

attribute float aShell;
attribute vec3 aDir;
attribute vec4 aMeta;

out vec3 v_color;
out float v_alpha;

void main() {
  int sid = int(aShell + 0.5);
  vec4 orig = u_shellOrigin[sid];
  float age = orig.w;
  if (age < 0.0 || age > ${Ja.toFixed(2)} || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 colA = u_shellColorA[sid];
  vec4 colB = u_shellColorB[sid];
  float radius = colA.w;
  float willow = colB.w;
  float speedScale = aMeta.x;
  float tail = aMeta.y;
  float seed = aMeta.z;
  bool launchMask = aMeta.w > 0.5;

  vec3 pos = orig.xyz;
  float alpha = 0.0;
  float size = 0.28;
  vec3 color = colA.rgb;

  if (age < ${Uo.toFixed(2)}) {
    if (!launchMask) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float t = clamp((age - seed * 0.14) / ${Uo.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.65);
    float rise = 12.5;
    pos = vec3(
      orig.x + sin(t * 6.0 + seed * 6.28) * 0.22 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - seed) * smoothstep(0.0, 0.12, t) * (1.0 - smoothstep(0.86, 1.0, t)) * 0.96;
    color = mix(colA.rgb, vec3(4.2, 3.3, 1.8), 0.72);
    size = mix(0.42, 0.16, seed);
  } else {
    float burstAge = age - ${Uo.toFixed(2)};
    float lag = tail * mix(0.24, 0.44, willow);
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float dragK = mix(2.22, 1.58, willow);
    float dist = (1.0 - exp(-dragK * t)) * radius * speedScale;
    float gravity = mix(0.72, 1.55, willow) * t * t;
    pos = orig.xyz + aDir * dist;
    pos.y -= gravity;

    float life = ${Um.toFixed(2)} * (0.78 + 0.22 * seed);
    float heat = 1.0 - smoothstep(0.32, life, t);
    float twinkle = 0.72 + 0.28 * sin(u_time * 18.0 + seed * 53.0);
    float tailAtten = pow(1.0 - tail, 1.44);
    alpha = smoothstep(0.0, 0.07, t) * heat * tailAtten * twinkle;

    float coreFlash = exp(-burstAge * 5.0);
    vec3 tipCol = mix(colA.rgb, colB.rgb, step(0.62, seed));
    color = mix(tipCol, vec3(4.4, 3.85, 2.65), coreFlash * 0.74);
    if (willow > 0.5) {
      color = mix(color, vec3(3.75, 2.38, 0.86), smoothstep(0.42, 1.45, t) * 0.72);
    }
    size = mix(0.34, 0.13, tail) * (0.62 + 0.48 * heat) * (0.85 + 0.35 * seed);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.5, 22.0);
  v_color = color;
  v_alpha = alpha * u_globalAlpha;
}
`,_S=`
in vec3 v_color;
in float v_alpha;
out vec4 fragColor;

void main() {
  if (v_alpha <= 0.008) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float glow = 1.05 * exp(-rr * 11.5) + 0.22 * exp(-rr * 2.6);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`,Da=[[[4.25,3.22,1.25],[4.3,3.78,2.65]],[[4.15,2.85,1.02],[4.15,.82,.58]],[[4.2,3.12,1.38],[4.08,1.35,1.65]],[[4.25,2.48,.86],[4.3,3.65,2.25]],[[4.1,1.05,.85],[4.2,3.15,1.18]],[[2.05,3.45,3.85],[4.2,3.05,1.28]]];class vS{constructor(){this.shells=Array.from({length:br},()=>({origin:new ye(0,18,45,-1),colorA:new ye(4.2,3.1,1.2,7.2),colorB:new ye(4.1,1.2,.8,1)})),this.geometry=this._buildGeometry(),this.uniforms={u_pixelScale:{value:500},u_time:{value:0},u_globalAlpha:{value:1},u_shellOrigin:{value:this.shells.map(t=>t.origin)},u_shellColorA:{value:this.shells.map(t=>t.colorA)},u_shellColorB:{value:this.shells.map(t=>t.colorB)}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:gS,fragmentShader:_S,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),this.points=new pi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=2,this._pace=1,this._cooldown=.35,this._salvoPending=0,this._salvoTimer=0,this._salvoIndex=0,this._pairCursor=0,this._forwardXZ=new U,this._rightXZ=new U}_buildGeometry(){const t=new Float32Array(Ia*3),e=new Float32Array(Ia),i=new Float32Array(Ia*3),s=new Float32Array(Ia*4),r=Math.PI*(3-Math.sqrt(5));let o=0;for(let l=0;l<br;l++)for(let c=0;c<Jh;c++){const h=Math.sin((l*317+c*17.31+1.1)*12.9898)*43758.5453,u=h-Math.floor(h),d=Math.sin((l*193+c*41.73+2.7)*78.233)*29481.23,f=d-Math.floor(d),g=1-(c+.5)/Jh*2,m=Math.sqrt(Math.max(0,1-g*g)),_=c*r+f*.35,p=Math.cos(_)*m,w=Math.sin(_)*m,x=c%3===0?.48+u*.22:.84+u*.34;for(let v=0;v<Qh;v++)e[o]=l,i[o*3]=p,i[o*3+1]=g,i[o*3+2]=w,s[o*4]=x,s[o*4+1]=v/Qh,s[o*4+2]=u,s[o*4+3]=c<22&&v===0?1:0,o++}const a=new ue;return a.setAttribute("position",new Vt(t,3)),a.setAttribute("aShell",new Vt(e,1)),a.setAttribute("aDir",new Vt(i,3)),a.setAttribute("aMeta",new Vt(s,4)),a}setPace(t){this._pace=Math.max(.5,t||1)}triggerWelcomeSalvo(){this._salvoPending=7,this._salvoTimer=.02,this._salvoIndex=0}triggerSceneSwitchSalvo(){this._salvoPending=6,this._salvoTimer=.02,this._salvoIndex=0}launchAtClick(t,e=0,i=.3,s=null){const r=this.shells.find(g=>g.origin.w<0||g.origin.w>=Ja)||this.shells.reduce((g,m)=>m.origin.w>g.origin.w?m:g,this.shells[0]);this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const o=40+Math.random()*14,a=ei.clamp(e,-.85,.85)*26,l=ei.clamp(14.5+i*11.5,11.5,25.5),c=this._forwardXZ.x*o+this._rightXZ.x*a,h=this._forwardXZ.z*o+this._rightXZ.z*a,u=Da[this._pairCursor++%Da.length],d=s!=null&&s[0]&&this._pairCursor%3===0?s[0]:u[0],f=s!=null&&s[1]&&this._pairCursor%3===0?s[1]:u[1];r.origin.set(c,l,h,Uo*.72),r.colorA.set(d[0],d[1],d[2],7.4+Math.random()*2.4),r.colorB.set(f[0],f[1],f[2],Math.random()<.65?1:0)}_launch(t,e,i=null){const s=this.shells.find(m=>m.origin.w<0||m.origin.w>=Ja);if(!s)return;this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const r=36+Math.random()*22;let o,a;i===-2?(o=-(11+Math.random()*5),a=12.8+Math.random()*3.5):i===2?(o=11+Math.random()*6.5,a=14.2+Math.random()*3.8):i===-1?(o=-(4.5+Math.random()*4.5),a=13.8+Math.random()*3.5):i===1?(o=4.5+Math.random()*5.5,a=15+Math.random()*3.5):i===0?(o=1.5+(Math.random()-.5)*6,a=16+Math.random()*2.8):(o=(Math.random()<.42?-1:1)*(4+Math.random()*14.5),a=12.5+Math.random()*5.8);const l=this._forwardXZ.x*r+this._rightXZ.x*o,c=this._forwardXZ.z*r+this._rightXZ.z*o,h=Da[this._pairCursor++%Da.length],u=this._pairCursor%4===0&&(e!=null&&e[0])?e[0]:h[0],d=this._pairCursor%4===0&&(e!=null&&e[1])?e[1]:h[1],f=5.8+Math.random()*3.4,g=Math.random()<.68?1:0;s.origin.set(l,a,c,0),s.colorA.set(u[0],u[1],u[2],f),s.colorB.set(d[0],d[1],d[2],g)}update(t,e,i,s,r,o,a=!1){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=s;const l=a?0:1;this.uniforms.u_globalAlpha.value+=(l-this.uniforms.u_globalAlpha.value)*(1-Math.exp(-t*6));for(const c of this.shells)c.origin.w>=0&&(c.origin.w+=t,c.origin.w>=Ja&&(c.origin.w=-1));if(!(r<.6||a)){if(this._salvoPending>0){if(this._salvoTimer-=t,this._salvoTimer<=0){const c=[1,-1,2,0,-2,1,2];this._launch(i,o,c[this._salvoIndex%c.length]),this._salvoIndex++,this._salvoPending--,this._salvoTimer=.28}return}this._cooldown-=t,this._cooldown<=0&&(this._launch(i,o),Math.random()<.78&&this._launch(i,o),this._pace>=1.15&&Math.random()<.68&&this._launch(i,o),this._cooldown=(.72+Math.random()*.56)/this._pace)}}dispose(){this.geometry.dispose(),this.material.dispose()}}const bc=900,xS=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_intro;
uniform float u_scatter;
uniform float u_countdown;
uniform float u_countdownRestore;
uniform float u_globalAlpha;
uniform float u_density;
uniform vec3 u_palette[5];

attribute vec4 aMeta;  // x: size, y: riseSpeed, z: phase, w: layer(0=近景大灯, 1=中景升腾, 2=远景灯潮, 3=地平线天河)
attribute float aRank; // 0..1 按演出幕次动态增减天灯数量

out float v_phase;
out float v_layer;
out float v_alpha;
out vec3 v_tint;

void main() {
  // bridge 默认显示 ~76% (~685 盏)，lanterns 满载 100% (900 盏漫天孔明灯海！)，gala 显示 ~64% (~575 盏)
  float visibleThreshold = clamp(u_density * 0.76, 0.45, 1.0);
  if (aRank > visibleThreshold || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  float introFade = smoothstep(0.10, 0.78, u_intro);
  float scatterFade = 1.0 - smoothstep(0.05, 0.65, u_scatter) * 0.62;
  float countdownFade = u_countdown >= 0.0
    ? 1.0 - smoothstep(0.0, 0.36, u_countdown) * (1.0 - u_countdownRestore)
    : 1.0;

  float size = aMeta.x;
  float speed = aMeta.y;
  float phase = aMeta.z;
  float layer = aMeta.w;

  // 自江南古镇屋脊与云天之间循环袅袅升空，伴随柔和江风摇曳
  float minY = layer < 0.5 ? 4.8 : (layer < 1.5 ? 6.0 : (layer < 2.5 ? 6.5 : 8.0));
  float spanY = layer < 0.5 ? 11.5 : (layer < 1.5 ? 15.5 : (layer < 2.5 ? 19.5 : 23.0));
  float yLocal = mod(position.y - minY + u_time * speed, spanY);
  float hNorm = yLocal / spanY;

  vec3 pos = position;
  pos.y = minY + yLocal;
  float swayAmp = layer < 0.5 ? 0.55 : (layer < 1.5 ? 0.85 : 1.15);
  pos.x += sin(u_time * 0.44 + phase) * swayAmp + sin(u_time * 0.19 + phase * 1.7) * 0.42;
  pos.z += cos(u_time * 0.34 + phase * 0.83) * swayAmp * 0.55;

  float edgeFade = smoothstep(0.0, 0.14, hNorm) * (1.0 - smoothstep(0.82, 1.0, hNorm));
  float alpha = introFade * scatterFade * countdownFade * edgeFade * u_globalAlpha;
  if (alpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;

  float px = size * u_pixelScale / max(clip.w, 0.1);
  float maxPx = layer < 0.5 ? 68.0 : (layer < 1.5 ? 44.0 : (layer < 2.5 ? 26.0 : 16.0));
  gl_PointSize = clamp(px, 2.4, maxPx);

  vec3 themeTint = mix(vec3(1.0), normalize(u_palette[0] * 0.78 + u_palette[1] * 0.22 + vec3(0.5)) * 1.48, 0.14);
  v_tint = themeTint;
  v_phase = phase;
  v_layer = layer;
  v_alpha = alpha;
}
`,yS=`
uniform float u_time;

in float v_phase;
in float v_layer;
in float v_alpha;
in vec3 v_tint;

out vec4 fragColor;

void main() {
  if (v_alpha <= 0.005) discard;

  float tilt = sin(u_time * 1.05 + v_phase * 2.1) * 0.088;
  float ct = cos(tilt);
  float st = sin(tilt);
  vec2 raw = gl_PointCoord * 2.0 - 1.0;
  vec2 p = vec2(raw.x * ct - raw.y * st, -(raw.x * st + raw.y * ct));

  // 上圆下微收的真实中式孔明灯廓形
  float widthProfile = mix(0.32, 0.52, smoothstep(-0.62, 0.36, p.y));
  float domeNarrow = 1.0 - 0.28 * pow(max(0.0, (p.y - 0.25) / 0.48), 2.0);
  float halfW = max(0.08, widthProfile * domeNarrow);
  float ax = p.x / halfW;
  float ay = (p.y - 0.02) / 0.62;

  float bodyDist = pow(abs(ax), 2.55) + pow(abs(ay), 2.75);
  float edgeSoft = v_layer < 0.5 ? 0.22 : 0.13;
  float bodyMask = 1.0 - smoothstep(1.0 - edgeSoft, 1.0 + edgeSoft * 0.8, bodyDist);

  float paperRibs = 0.86 + 0.14 * cos(ax * 5.2);
  float bottomRim = exp(-pow((p.y + 0.56) * 26.0, 2.0)) * step(abs(p.x), 0.34);

  vec2 flamePos = vec2(0.0, -0.34);
  float flameDist2 = dot(p - flamePos, p - flamePos);
  float flameCore = exp(-flameDist2 * 30.0);
  float flameGlow = exp(-flameDist2 * 5.2);

  float hGrad = clamp((p.y + 0.60) / 1.24, 0.0, 1.0);
  vec3 bottomHoney = vec3(3.35, 1.96, 0.58);
  vec3 topAmber = vec3(1.92, 0.60, 0.15);
  vec3 paperCol = mix(bottomHoney, topAmber, pow(hGrad, 0.82)) * paperRibs;
  vec3 flameCol = vec3(4.2, 3.15, 1.45) * flameCore * 0.86 + vec3(2.85, 1.55, 0.38) * flameGlow * 0.46;

  float haloFalloff = v_layer < 0.5 ? 2.5 : 3.5;
  float haloAmt = v_layer < 0.5 ? 0.48 : (v_layer < 1.5 ? 0.38 : 0.48);
  float halo = exp(-dot(p, p) * haloFalloff) * haloAmt;

  float flicker = 0.88 + 0.12 * sin(u_time * (3.4 + fract(v_phase * 2.7) * 2.4) + v_phase * 7.3);

  vec3 col = (paperCol + flameCol) * bodyMask
           + vec3(1.38, 0.74, 0.24) * bottomRim * 0.55
           + vec3(2.15, 0.96, 0.24) * halo;

  float layerGain = v_layer < 0.5 ? 0.74 : (v_layer < 1.5 ? 0.88 : (v_layer < 2.5 ? 0.86 : 0.84));
  fragColor = vec4(col * v_tint * flicker * layerGain * v_alpha, 1.0);
}
`;class MS{constructor(t){this.geometry=this._buildGeometry();const e=t.palette.map(i=>new U(i[0],i[1],i[2]));this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_intro:{value:0},u_scatter:{value:0},u_countdown:{value:-1},u_countdownRestore:{value:0},u_globalAlpha:{value:1},u_density:{value:1},u_palette:{value:e}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:xS,fragmentShader:yS,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),this.points=new pi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=3}_buildGeometry(){const t=new Vo(202799),e=new Float32Array(bc*3),i=new Float32Array(bc*4),s=new Float32Array(bc);let r=0;const o=(l,c,h,u,d,f,g)=>{e[r*3]=l,e[r*3+1]=c,e[r*3+2]=h,i[r*4]=u,i[r*4+1]=d,i[r*4+2]=t.between(0,Xt),i[r*4+3]=f,s[r]=g,r++};for(let l=0;l<28;l++){const h=(l%2===0?1:-1)*t.between(7.5,16.5),u=t.between(-11.5,1.5),d=t.between(6,15.5);o(h,d,u,t.between(.68,1.05),t.between(.28,.48),0,l/28)}for(let l=0;l<220;l++){const c=t.between(-26,26),h=t.between(-2,36),u=t.between(6.5,21.5);o(c,u,h,t.between(.46,.8),t.between(.3,.56),1,l/220)}for(let l=0;l<380;l++){const c=t.between(-52,52),h=t.between(28,86),u=t.between(7.5,26.5);o(c,u,h,t.between(.4,.72),t.between(.26,.52),2,l/380)}for(let l=0;l<272;l++){const c=t.between(-74,74),h=t.between(76,126),u=t.between(9,30.5);o(c,u,h,t.between(.38,.68),t.between(.24,.48),3,l/272)}const a=new ue;return a.setAttribute("position",new Vt(e,3)),a.setAttribute("aMeta",new Vt(i,4)),a.setAttribute("aRank",new Vt(s,1)),a}setDensity(t){this.uniforms.u_density.value=t}setLerpedTheme(t){const e=this.uniforms.u_palette.value;for(let i=0;i<5;i++)e[i].copy(t[i])}update(t,e,i,s,r=-1,o=0,a=!1){const l=this.uniforms;l.u_time.value=t,l.u_pixelScale.value=e,l.u_intro.value=i,l.u_scatter.value=s,l.u_countdown.value=r,l.u_countdownRestore.value=o,l.u_globalAlpha.value=a?0:1}dispose(){this.geometry.dispose(),this.material.dispose()}}const tu=["mickey","bunny","star","kitty","bear","crownHeart"],Rn=4,cs=768,eu=3,SS=cs*eu,yo=Rn*SS,Qa=.48,Nm=4.25,tl=Qa+Nm;function wS(n){const t=new Vo(922700+n*113),e=[],i=(a,l,c=0,h=1,u=.024)=>{e.push([a+t.normal(0,u),l+t.normal(0,u),c,h])},s=(a,l,c,h,u,d=2,f=.78)=>{for(let g=0;g<h;g++){const m=g/h*Xt+t.normal(0,.04),_=c(m);for(let p=1;p<=u;p++){const w=p/u*(.82+t.rand()*.16);i(a+_*w*Math.cos(m),l+_*w*Math.sin(m),d,f*(.65+.45*w),.018)}}},r=(a,l,c,h,u,d,f,g=0,m=1.05,_=.036)=>{for(let p=0;p<f;p++){const w=f>1?p/(f-1):0,x=u+(d-u)*w,v=t.rand()<.7?_*.45:_*1.65;i(a+c*Math.cos(x),l+h*Math.sin(x),g,m*t.between(.78,1.18),v)}},o=(a,l,c,h,u,d=0,f=1.05,g=.024)=>{for(let m=0;m<u;m++){const _=u>1?m/(u-1):0;i(a+(c-a)*_,l+(h-l)*_,d,f*t.between(.8,1.15),g)}};if(n===0){for(let d=0;d<210;d++){const f=d/210*Xt,g=.66*Math.cos(f),m=-.1+.66*Math.sin(f);Math.hypot(g-.64,m-.64)<.39*.9||Math.hypot(g+.64,m-.64)<.39*.9||i(g,m,0,t.between(.88,1.24),t.rand()<.72?.02:.055)}for(const d of[-1,1]){const f=d*.64,g=145;for(let m=0;m<g;m++){const _=m/g*Xt,p=f+.39*Math.cos(_),w=.64+.39*Math.sin(_);Math.hypot(p,w+.1)<.66*.92||i(p,w,m%3===0?1:0,t.between(.85,1.2),t.rand()<.7?.022:.058)}s(f,.64,()=>.39*.88,14,4,1,.72)}s(0,-.1,()=>.66*.92,26,7,2,.78)}else if(n===1){const d=(g,m,_,p,w)=>{const x=g-_,v=m-p,R=Math.cos(-w),y=Math.sin(-w),E=(x*R-v*y)/.21,b=(x*y+v*R)/.56;return E*E+b*b<.92},f=(g,m)=>{const _=g/.64,p=(m- -.26)/.56;return _*_+p*p<.92};for(let g=0;g<230;g++){const m=g/230*Xt,_=.64*Math.cos(m),p=-.26+.56*Math.sin(m);d(_,p,-.24,.62,.14)||d(_,p,.34,.56,-.34)||i(_,p,0,t.between(.88,1.22),t.rand()<.68?.022:.062)}for(const[g,m,_]of[[-.24,.62,.14],[.34,.56,-.34]]){const p=Math.cos(_),w=Math.sin(_);for(let x=0;x<155;x++){const v=x/155*Xt,R=.21*Math.cos(v),y=.56*Math.sin(v),E=g+R*p-y*w,b=m+R*w+y*p;f(E,b)||i(E,b,x%3===0?1:0,t.between(.86,1.2),t.rand()<.68?.022:.06)}for(let x=0;x<45;x++){const v=t.between(0,Xt),R=Math.sqrt(t.rand())*.72,y=.16*R*Math.cos(v),E=.44*R*Math.sin(v);i(g+y*p-E*w,m+y*w+E*p,1,.72,.024)}}s(0,-.26,()=>.52,22,6,3,.72)}else if(n===2){const a=[];for(let l=0;l<10;l++){const c=Math.PI/2+l*Math.PI/5,h=l%2===0?1.02:.42;a.push([h*Math.cos(c),h*Math.sin(c)])}for(let l=0;l<10;l++){const[c,h]=a[l],[u,d]=a[(l+1)%10];o(c,h,u,d,44,0,1.12,.022),o(c*.62,h*.62,u*.62,d*.62,16,2,.78,.02)}s(0,0,()=>.42,15,5,3,.74)}else if(n===3){r(0,-.08,.74,.58,-Math.PI*1.15,Math.PI*.15,165,0,1.1,.026),r(0,-.08,.74,.58,Math.PI*.34,Math.PI*.66,52,0,1.1,.024),o(-.62,.24,-.58,.88,44,0,1.12,.022),o(-.58,.88,-.18,.48,44,0,1.12,.022),o(.62,.24,.58,.88,44,0,1.12,.022),o(.58,.88,.18,.48,44,0,1.12,.022);const a=.44,l=.62,c=Math.cos(-.36),h=Math.sin(-.36);for(const u of[-1,1])for(let d=0;d<42;d++){const f=d/42*Xt,g=u*(.2+.19*Math.cos(f)),m=.18*Math.sin(f);i(a+g*c-m*h,l+g*h+m*c,1,1.12,.016)}r(a,l,.08,.08,0,Xt,18,2,1.15,.012);for(const u of[-1,1])o(u*.64,.02,u*1.04,.12,16,2,.92,.014),o(u*.66,-.1,u*1.08,-.1,16,2,.92,.014),o(u*.64,-.22,u*1.02,-.32,16,2,.92,.014);s(0,-.08,()=>.54,20,6,3,.72)}else if(n===4){for(let u=0;u<210;u++){const d=u/210*Xt,f=.66*Math.cos(d),g=-.1+.66*Math.sin(d);Math.hypot(f-.56,g-.48)<.27*.88||Math.hypot(f+.56,g-.48)<.27*.88||i(f,g,0,t.between(.88,1.2),t.rand()<.72?.02:.052)}for(const u of[-1,1]){const d=u*.56;for(let f=0;f<95;f++){const g=f/95*Xt,m=d+.27*Math.cos(g),_=.48+.27*Math.sin(g);Math.hypot(m,_+.1)<.66*.92||i(m,_,0,t.between(.86,1.18),.022)}s(d,.48,()=>.27*.82,10,3,1,.68)}o(-.28,.58,.28,.58,22,2,1.15,.015),o(-.28,.58,-.34,.94,22,2,1.15,.015),o(-.34,.94,-.12,.74,16,2,1.15,.015),o(-.12,.74,0,1.04,22,2,1.22,.015),o(0,1.04,.12,.74,16,2,1.15,.015),o(.12,.74,.34,.94,22,2,1.15,.015),o(.34,.94,.28,.58,22,2,1.15,.015),s(0,-.1,()=>.58,24,6,1,.74)}else{for(let a=0;a<280;a++){const l=a/280*Xt,c=.05*16*Math.pow(Math.sin(l),3),h=.05*(13*Math.cos(l)-5*Math.cos(2*l)-2*Math.cos(3*l)-Math.cos(4*l))-.12;i(c,h,a%3===0?0:1,t.between(.88,1.24),t.rand()<.72?.02:.052)}o(-.3,.56,.3,.56,22,2,1.15,.015),o(-.3,.56,-.38,.94,22,2,1.15,.015),o(-.38,.94,-.14,.72,16,2,1.15,.015),o(-.14,.72,0,1.05,22,2,1.24,.015),o(0,1.05,.14,.72,16,2,1.15,.015),o(.14,.72,.38,.94,22,2,1.15,.015),o(.38,.94,.3,.56,22,2,1.15,.015),s(0,-.1,()=>.56,24,6,3,.72)}for(;e.length<cs;){const a=t.between(0,Xt),l=t.between(.95,1.32);i(l*Math.cos(a),l*Math.sin(a),t.rand()<.5?2:3,t.between(.45,.78),.045)}return e.slice(0,cs)}function bS(){const n=tu.length,t=new Float32Array(cs*n*4);for(let i=0;i<n;i++){const s=wS(i);for(let r=0;r<cs;r++){const o=(i*cs+r)*4;t[o]=s[r][0],t[o+1]=s[r][1],t[o+2]=s[r][2],t[o+3]=s[r][3]}}const e=new Rm(t,cs,n,Ln,Qn);return e.minFilter=pn,e.magFilter=pn,e.needsUpdate=!0,e}const Mo=[[[4.15,3.25,1.65],[4.15,1.38,2.25],[4.05,2.65,1.15],[4.15,3.85,3.45]],[[4.25,1.68,2.65],[4.15,1.05,1.98],[4.05,3.15,1.75],[4.1,3.65,4.15]],[[4.25,3.35,1.42],[4.15,2.45,.95],[4.25,3.95,2.85],[2.25,3.65,4.25]],[[4.05,3.85,4.25],[4.25,.95,1.85],[4.1,3.15,1.45],[3.35,2.25,4.15]],[[4.18,2.82,1.08],[4.05,1.72,.88],[4.3,3.55,1.35],[4.15,3.85,3.15]],[[4.2,1.35,2.25],[4.25,.88,1.72],[4.25,3.35,1.18],[4.15,3.45,3.95]]],ES=`
uniform float u_time;
uniform float u_pixelScale;
uniform float u_globalAlpha;
uniform highp sampler2D u_shapeTex;
uniform vec3 u_camRight;
uniform vec3 u_camUp;
uniform vec4 u_slotOrigin[${Rn}];
uniform vec4 u_slotMeta[${Rn}];
uniform vec3 u_slotCol0[${Rn}];
uniform vec3 u_slotCol1[${Rn}];
uniform vec3 u_slotCol2[${Rn}];
uniform vec3 u_slotCol3[${Rn}];

attribute float aSlot;
attribute float aSampleIdx;
attribute float aTrail;
attribute float aSeed;

out vec3 v_color;
out float v_alpha;
out float v_isTrail;

void main() {
  int sid = int(aSlot + 0.5);
  vec4 orig = u_slotOrigin[sid];
  float age = orig.w;
  if (age < 0.0 || age > ${tl.toFixed(2)} || u_globalAlpha <= 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 0.0;
    return;
  }

  vec4 meta = u_slotMeta[sid];
  int shapeIdx = int(meta.x + 0.5);
  float scale = meta.y;
  float tilt = meta.z;

  vec4 sp = texelFetch(u_shapeTex, ivec2(int(aSampleIdx + 0.5), shapeIdx), 0);
  int role = int(sp.z + 0.5);
  vec3 baseCol = u_slotCol0[sid];
  if (role == 1) baseCol = u_slotCol1[sid];
  else if (role == 2) baseCol = u_slotCol2[sid];
  else if (role == 3) baseCol = u_slotCol3[sid];

  vec3 pos = orig.xyz;
  float alpha = 0.0;
  float size = 0.16;
  vec3 color = baseCol;
  float isTrail = aTrail;

  if (age < ${Qa.toFixed(2)}) {
    if (aSampleIdx > 32.0 || aTrail > 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }
    float tailFrac = aSampleIdx / 32.0;
    float t = clamp((age - tailFrac * 0.14) / ${Qa.toFixed(2)}, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 1.75);
    float rise = 6.5;
    pos = vec3(
      orig.x + sin(t * 5.0 + aSeed * 6.28) * 0.12 * (1.0 - t),
      orig.y - (1.0 - ease) * rise,
      orig.z
    );
    alpha = (1.0 - tailFrac) * smoothstep(0.0, 0.10, t) * (1.0 - smoothstep(0.88, 1.0, t)) * 0.90;
    color = mix(baseCol, vec3(4.2, 3.3, 1.8), 0.72);
    size = mix(0.24, 0.09, tailFrac);
  } else {
    float burstAge = age - ${Qa.toFixed(2)};
    float lag = aTrail * 0.11;
    float t = burstAge - lag;
    if (t <= 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      return;
    }

    float pop = 1.0 - pow(1.0 - clamp(t / 0.44, 0.0, 1.0), 3.3);
    float driftExpand = 1.0 + 0.16 * smoothstep(0.35, 3.6, t);
    float curScale = scale * pop * driftExpand;

    float ct = cos(tilt);
    float st = sin(tilt);
    vec2 localXY = vec2(sp.x * ct - sp.y * st, sp.x * st + sp.y * ct) * curScale;
    float zDepth = (aSeed - 0.5) * 0.24 * curScale;

    float lateFall = smoothstep(1.65, 4.10, t);
    float gravity = 0.13 * t * t + 0.58 * lateFall * lateFall;
    vec2 scatterOut = vec2(cos(aSeed * 37.0), sin(aSeed * 53.0)) * lateFall * lateFall * 0.45;

    pos = orig.xyz
        + u_camRight * (localXY.x + scatterOut.x)
        + u_camUp * (localXY.y - gravity + scatterOut.y)
        + cross(u_camRight, u_camUp) * zDepth;

    float life = ${Nm.toFixed(2)} * (0.86 + 0.14 * aSeed);
    float fadeOut = 1.0 - smoothstep(life * 0.58, life, t);
    float strobe = 0.68 + 0.32 * sin(u_time * 16.0 + aSeed * 71.0 + aSampleIdx * 0.37);
    float trailAtten = pow(1.0 - aTrail * 0.78, 1.80);

    alpha = smoothstep(0.0, 0.06, t) * fadeOut * strobe * trailAtten * 0.78;
    float flash = exp(-burstAge * 6.0);
    color = mix(baseCol, vec3(4.2, 3.9, 3.2), flash * 0.58);
    color = mix(color, vec3(3.5, 2.25, 0.85), lateFall * 0.55);

    // 极细钻石星粉质感（彻底告别粗重霓虹笔触，宛如真实高空礼花摄影！）
    size = sp.w * mix(0.155, 0.075, aTrail) * (0.76 + 0.34 * fadeOut);
  }

  vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mvPos;
  gl_Position = clip;
  gl_PointSize = clamp(size * u_pixelScale / max(clip.w, 0.1), 1.4, 11.5);
  v_color = color;
  v_alpha = alpha * u_globalAlpha;
  v_isTrail = isTrail;
}
`,TS=`
in vec3 v_color;
in float v_alpha;
in float v_isTrail;
out vec4 fragColor;

void main() {
  if (v_alpha <= 0.008) discard;
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float rr = dot(p, p);
  if (rr > 1.0) discard;
  float sharp = mix(20.0, 13.0, v_isTrail);
  float glow = 1.02 * exp(-rr * sharp) + 0.12 * exp(-rr * 3.2);
  fragColor = vec4(v_color * glow * v_alpha, 1.0);
}
`,AS=[{side:7.8,y:10.2,back:6.4,scale:2.18,tilt:-.06},{side:-7.4,y:7.4,back:6.4,scale:2.12,tilt:.08},{side:9.2,y:5.4,back:6.8,scale:1.92,tilt:-.08},{side:-11.4,y:4.8,back:7.2,scale:1.8,tilt:.06}];class PS{constructor(){this.shapeTexture=bS(),this.slots=Array.from({length:Rn},(t,e)=>({origin:new ye(0,10,8,-1),meta:new ye(e%tu.length,2,0,0),col0:new U(...Mo[0][0]),col1:new U(...Mo[0][1]),col2:new U(...Mo[0][2]),col3:new U(...Mo[0][3]),zoneIdx:e})),this.geometry=this._buildGeometry(),this.uniforms={u_time:{value:0},u_pixelScale:{value:500},u_globalAlpha:{value:1},u_shapeTex:{value:this.shapeTexture},u_camRight:{value:new U(-1,0,0)},u_camUp:{value:new U(0,1,0)},u_slotOrigin:{value:this.slots.map(t=>t.origin)},u_slotMeta:{value:this.slots.map(t=>t.meta)},u_slotCol0:{value:this.slots.map(t=>t.col0)},u_slotCol1:{value:this.slots.map(t=>t.col1)},u_slotCol2:{value:this.slots.map(t=>t.col2)},u_slotCol3:{value:this.slots.map(t=>t.col3)}},this.material=new fe({glslVersion:Ze,uniforms:this.uniforms,vertexShader:ES,fragmentShader:TS,transparent:!0,depthWrite:!1,depthTest:!0,blending:sn}),this.points=new pi(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=3,this._pace=1,this._cooldown=.2,this._salvoPending=0,this._salvoTimer=0,this._shapeCursor=0,this._zoneCursor=0,this._forwardXZ=new U,this._rightXZ=new U,this._camRight=new U,this._camUp=new U}_buildGeometry(){const t=new Float32Array(yo*3),e=new Float32Array(yo),i=new Float32Array(yo),s=new Float32Array(yo),r=new Float32Array(yo);let o=0;for(let l=0;l<Rn;l++)for(let c=0;c<cs;c++){const h=Math.sin((l*271+c*19.73+3.1)*12.9898)*43758.5453,u=h-Math.floor(h);for(let d=0;d<eu;d++)e[o]=l,i[o]=c,s[o]=d/eu,r[o]=u,o++}const a=new ue;return a.setAttribute("position",new Vt(t,3)),a.setAttribute("aSlot",new Vt(e,1)),a.setAttribute("aSampleIdx",new Vt(i,1)),a.setAttribute("aTrail",new Vt(s,1)),a.setAttribute("aSeed",new Vt(r,1)),a}setPace(t){this._pace=Math.max(.5,t||1)}triggerWelcomeSalvo(){this._salvoPending=3,this._salvoTimer=.02}triggerSceneSwitchSalvo(){this._salvoPending=3,this._salvoTimer=.02}launchNow(t,e=null){let i=null;if(e!=null){const d=this.slots[e%Rn];(d.origin.w<0||d.origin.w>=tl)&&(i=d)}if(!i)for(let d=0;d<Rn;d++){const f=(this._zoneCursor+d)%Rn,g=this.slots[f];if(g.origin.w<0||g.origin.w>=tl){i=g,this._zoneCursor=(f+1)%Rn;break}}if(!i)return!1;this._forwardXZ.set(-t.position.x,0,-t.position.z),this._forwardXZ.lengthSq()<1e-4?this._forwardXZ.set(0,0,1):this._forwardXZ.normalize(),this._rightXZ.set(-this._forwardXZ.z,0,this._forwardXZ.x);const s=AS[i.zoneIdx],r=(Math.random()-.5)*.42,o=(Math.random()-.5)*.36,a=this._forwardXZ.x*s.back+this._rightXZ.x*(s.side+r),l=this._forwardXZ.z*s.back+this._rightXZ.z*(s.side+r),c=s.y+o,h=this._shapeCursor++%tu.length,u=Mo[h];return i.origin.set(a,c,l,0),i.meta.set(h,s.scale*(.96+Math.random()*.08),s.tilt+(Math.random()-.5)*.08,0),i.col0.set(...u[0]),i.col1.set(...u[1]),i.col2.set(...u[2]),i.col3.set(...u[3]),!0}update(t,e,i,s,r,o=!1){this.uniforms.u_time.value=e,this.uniforms.u_pixelScale.value=s,this._camRight.setFromMatrixColumn(i.matrixWorld,0).normalize(),this._camUp.setFromMatrixColumn(i.matrixWorld,1).normalize(),this.uniforms.u_camRight.value.copy(this._camRight),this.uniforms.u_camUp.value.copy(this._camUp);const a=o?0:1;this.uniforms.u_globalAlpha.value+=(a-this.uniforms.u_globalAlpha.value)*(1-Math.exp(-t*6));for(const l of this.slots)l.origin.w>=0&&(l.origin.w+=t,l.origin.w>=tl&&(l.origin.w=-1));if(!(r<.62||o)){if(this._salvoPending>0){if(this._salvoTimer-=t,this._salvoTimer<=0){const l=[1,0,2,3],c=l[(3-this._salvoPending)%l.length];this.launchNow(i,c),this._salvoPending--,this._salvoTimer=.24}return}this._cooldown-=t,this._cooldown<=0&&(this.launchNow(i),this._cooldown=(.85+Math.random()*.45)/this._pace)}}dispose(){this.shapeTexture.dispose(),this.geometry.dispose(),this.material.dispose()}}const Ps=(n,t,e)=>Math.max(t,Math.min(e,n)),Fa=(n,t,e)=>{const i=Ps((e-n)/(t-n),0,1);return i*i*(3-2*i)},CS=2.399963229728653,So=Math.PI*2,ur=1.2;class RS{constructor(t){this.renderer=t,this.group=new ti,this.items=[],this.visible=!0,this.anyOpacityVisible=!1,this.themeAccent=new ie("#f9dda0"),this._camDir=new U,this._targetPos=new U,this._lookDummy=new mn,this._projVec=new U,this._worldPos=new U,this._camRight=new U,this._camUp=new U,this._raycaster=new Lm,this._pointer=new Qt,this._localRay=new xl,this._inverse=new ge,this.photoRadius=.46,this.frameSize=1.24,this.sharedPhotoGeom=new ol(this.photoRadius,64),this.sharedBackGeom=this.sharedPhotoGeom.clone();const e=this.sharedBackGeom.getAttribute("uv");for(let i=0;i<e.count;i++)e.setX(i,1-e.getX(i));this.sharedFrameGeom=new ol(this.frameSize*.5,64),this.sharedFrameTex=this._createLuminousRingTexture(),this.sharedRimGeom=new Ml(.505,.505,.038,64,1,!0),this.sharedRimGeom.rotateX(Math.PI/2),this._sortList=[],this._layoutList=[]}hasVisiblePhotos(){return this.visible&&this.items.length>0}shouldRender(){return this.hasVisiblePhotos()&&this.anyOpacityVisible}setVisible(t){this.visible=!!t,this.visible||(this.anyOpacityVisible=!1,this.group.visible=!1)}setThemeAccent(t){this.themeAccent.set(t);const e=new ie("#ffffff").lerp(this.themeAccent,.15);for(const i of this.items)i.frameMat.color.copy(e)}_createLuminousRingTexture(){var f,g,m;const s=this.photoRadius/this.frameSize*512-2,r=209,o=document.createElement("canvas");o.width=512,o.height=512;const a=o.getContext("2d",{colorSpace:"srgb"})||o.getContext("2d"),l=a.createRadialGradient(256,256,r-1,256,256,246);l.addColorStop(0,"rgba(255, 220, 151, 0.18)"),l.addColorStop(.45,"rgba(255, 210, 125, 0.06)"),l.addColorStop(1,"rgba(255, 190, 80, 0)"),a.fillStyle=l,a.beginPath(),a.arc(256,256,246,0,So),a.arc(256,256,r-1,0,So),a.fill("evenodd"),a.save(),a.beginPath(),a.arc(256,256,r,0,Math.PI*2),a.arc(256,256,s,0,Math.PI*2),a.clip("evenodd");const c=a.createLinearGradient(256-r,256-r,256+r,256+r);c.addColorStop(0,"#f8dfaf"),c.addColorStop(.24,"#d9a85b"),c.addColorStop(.5,"#8f642f"),c.addColorStop(.76,"#ebc587"),c.addColorStop(1,"#a27035"),a.fillStyle=c,a.fillRect(0,0,512,512);const h=(s+r)*.5,u=a.createRadialGradient(256,256,s,256,256,r);u.addColorStop(0,"rgba(255, 237, 194, 0.12)"),u.addColorStop(.58,"rgba(255, 242, 215, 0.31)"),u.addColorStop(1,"rgba(255, 232, 188, 0.10)"),a.strokeStyle=u,a.lineWidth=r-s,a.beginPath(),a.arc(256,256,h,0,Math.PI*2),a.stroke(),a.restore(),a.strokeStyle="rgba(255, 235, 190, 0.66)",a.lineWidth=2,a.beginPath(),a.arc(256,256,r-1.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 229, 179, 0.45)",a.lineWidth=1.5,a.beginPath(),a.arc(256,256,s+2.5,0,Math.PI*2),a.stroke(),a.strokeStyle="rgba(255, 242, 213, 0.58)",a.lineWidth=3,a.lineCap="round",a.beginPath(),a.arc(256,256,r-5,-2.38,-1.72),a.stroke();const d=new CM(o);return d.colorSpace=dn,d.generateMipmaps=!0,d.minFilter=Ni,d.magFilter=xn,d.anisotropy=Math.min(8,((m=(g=(f=this.renderer)==null?void 0:f.capabilities)==null?void 0:g.getMaxAnisotropy)==null?void 0:m.call(g))||4),d}addPhoto({id:t,dataUrl:e}){var _,p,w;if(this.items.some(x=>x.id===t))return;const i=new ti;i.scale.setScalar(.001),i.visible=!1;const s=new $e;s.colorSpace=dn,s.generateMipmaps=!0,s.minFilter=Ni,s.magFilter=xn,s.anisotropy=Math.min(8,((w=(p=(_=this.renderer)==null?void 0:_.capabilities)==null?void 0:p.getMaxAnisotropy)==null?void 0:w.call(p))||4);const r=new Image;/^https?:\/\//i.test(e)&&(r.crossOrigin="anonymous"),r.onload=()=>{const x=Math.min(r.width,r.height),v=(r.width-x)*.5,R=(r.height-x)*.5,y=Math.min(768,Math.max(256,x)),E=document.createElement("canvas");E.width=y,E.height=y;const b=E.getContext("2d",{colorSpace:"srgb"})||E.getContext("2d");b?(b.drawImage(r,v,R,x,x,0,0,y,y),s.image=E):s.image=r,s.needsUpdate=!0},r.src=e;const o=new Fo({map:s,transparent:!0,opacity:1,toneMapped:!1,depthWrite:!1,depthTest:!0}),a=new Be(this.sharedPhotoGeom,o);a.position.z=.02;const l=new ti,c=new Fo({color:"#a47944",transparent:!0,toneMapped:!1,depthWrite:!1,depthTest:!0}),h=new Be(this.sharedRimGeom,c),u=new Be(this.sharedBackGeom,o);u.rotation.y=Math.PI,u.position.z=-a.position.z;const d=new ie("#ffffff").lerp(this.themeAccent,.15),f=new Fo({map:this.sharedFrameTex,color:d,transparent:!0,opacity:0,toneMapped:!1,depthWrite:!1,depthTest:!0,side:fn}),g=new Be(this.sharedFrameGeom,f);l.add(h,g,u,a),i.add(l),this.group.add(i);const m=(this.items.length*1.618+.37)%1;this.items.push({id:t,dataUrl:e,cardW:1.1,cardH:1.1,cardGroup:i,coin:l,rim:h,back:u,metal:c,frameMesh:g,photoMesh:a,photoMat:o,frameMat:f,tex:s,treeBase:new U,scatterBase:new U,targetPos:new U,screenPos:new Qt,baseScreenPos:new Qt,screenRadius:0,depth:0,phase:m*Math.PI*2,isFocused:!1,flipTime:ur,flipStart:0,currentOpacity:0,sortDepth:0}),this._relayout()}removePhoto(t){const e=this.items.findIndex(s=>s.id===t);if(e===-1)return;const[i]=this.items.splice(e,1);this._disposeItem(i),this._relayout()}clear(){for(const t of this.items)this._disposeItem(t);this.items=[]}_disposeItem(t){this.group.remove(t.cardGroup),t.tex.dispose(),t.photoMat.dispose(),t.frameMat.dispose(),t.metal.dispose()}_relayout(){const t=this.items.length;if(t)for(let e=0;e<t;e++){const i=this.items[e],s=t===1?.44:.16+e/(t-1)*.62,[r,,o]=zM(s),a=r*1.15+.18,l=e*CS+.5;i.treeBase.set(a*Math.cos(l),o,a*Math.sin(l));const c=e/t*Math.PI*2+.4,h=6.8+e%3*1.5,u=2.2+e*.618%1*5;i.scatterBase.set(h*Math.cos(c),u,h*Math.sin(c))}}pickNearestToScreenPoint(t,e=0,i=0,s=null,r=1/0){if(!this.items.length)return null;let o=null,a=1/0;for(const l of this.items){if(this.items.length>1&&l.id===s||Number.isFinite(r)&&!l.cardGroup.visible||(l.cardGroup.getWorldPosition(this._worldPos),this._projVec.copy(this._worldPos).project(t),this._projVec.z<-1||this._projVec.z>1))continue;const c=Math.hypot(this._projVec.x-e,this._projVec.y-i);c<=r&&c<a&&(a=c,o=l.id)}return o||(Number.isFinite(r)?null:this.items[0].id)}focusFlipRemaining(t){const e=this.items.find(i=>i.id===t);return e?e.isFocused?ur-e.flipTime:ur:0}pickAtScreenPoint(t,e,i,s,r=0,o=1/0){if(!this.shouldRender()||Math.abs(e)>1||Math.abs(i)>1)return null;t.updateMatrixWorld(),this._raycaster.setFromCamera(this._pointer.set(e,i),t);const a=t.projectionMatrix.elements[5]*s*.5;let l=null,c=1/0,h=null,u=!1;for(const d of this.items){if(!d.cardGroup.visible||d.currentOpacity<.55)continue;d.photoMesh.updateWorldMatrix(!0,!1);const f=d.photoMesh.matrixWorld,g=-this._worldPos.setFromMatrixPosition(f).applyMatrix4(t.matrixWorldInverse).z;if(g<=t.near||g>=t.far)continue;const m=this._localRay.copy(this._raycaster.ray).applyMatrix4(this._inverse.copy(f).invert());if(Math.abs(m.direction.z)<1e-5)continue;const _=-m.origin.z/m.direction.z;if(_<=0)continue;m.at(_,this._worldPos);const p=Math.hypot(this._worldPos.x,this._worldPos.y);if(Number.isFinite(o)&&-this._worldPos.applyMatrix4(f).applyMatrix4(t.matrixWorldInverse).z>o)continue;const w=d.cardGroup.scale.x,x=_*w;p<=this.photoRadius&&x<c?(l=d.id,c=x):r&&p>this.photoRadius&&p<=this.photoRadius+r*g/(a*w)&&(u||(u=h!==null),h=d.id)}return l||(u?null:h)}_spaceCards(t,e,i,s){const r=this._layoutList;r.length=0;const o=t.aspect,a=o<.9;let l=1,c=a?1.22:1;for(const h of this.items){if(h.depth=-this._projVec.copy(h.targetPos).applyMatrix4(t.matrixWorldInverse).z,h.depth<=t.near)continue;const u=h.depth*s;if(this._projVec.copy(h.targetPos).project(t),h.screenPos.set(this._projVec.x*o,this._projVec.y),h.screenRadius=Math.min(.24,this.frameSize*.44*i/u),a){const d=h.screenRadius+.025;l=Math.min(l,(o-d)/Math.max(.01,Math.abs(h.screenPos.x))),c=Math.min(c,(.84-d)/Math.max(.01,Math.abs(h.screenPos.y)))}else if(Math.abs(h.screenPos.x)>o||Math.abs(h.screenPos.y)>1)continue;h.baseScreenPos.copy(h.screenPos),r.push(h)}for(const h of r)h.screenPos.x*=Math.max(0,l),h.screenPos.y*=c;for(let h=0;h<4;h++)for(let u=0;u<r.length;u++){const d=r[u];for(let f=u+1;f<r.length;f++){const g=r[f],m=g.screenPos.x-d.screenPos.x,_=g.screenPos.y-d.screenPos.y,p=d.screenRadius+g.screenRadius+.026,w=Math.hypot(m,_);if(w>=p)continue;const x=(p-w)*.5,v=w>1e-6?m/w*x:x,R=w>1e-6?_/w*x:0;d.screenPos.x=Ps(d.screenPos.x-v,-o+d.screenRadius,o-d.screenRadius),d.screenPos.y=Ps(d.screenPos.y-R,-1+d.screenRadius,1-d.screenRadius),g.screenPos.x=Ps(g.screenPos.x+v,-o+g.screenRadius,o-g.screenRadius),g.screenPos.y=Ps(g.screenPos.y+R,-1+g.screenRadius,1-g.screenRadius)}}this._camRight.setFromMatrixColumn(t.matrixWorld,0),this._camUp.setFromMatrixColumn(t.matrixWorld,1);for(const h of r){const u=h.depth*s*e;h.targetPos.addScaledVector(this._camRight,(h.screenPos.x-h.baseScreenPos.x)*u),h.targetPos.addScaledVector(this._camUp,(h.screenPos.y-h.baseScreenPos.y)*u)}}update(t,e,i,s,r,o,a,l=null){if(!this.hasVisiblePhotos())return;const c=Fa(.68,.96,a);if(c<=.001){this.group.visible=!1;return}this.group.visible=!0;const h=Fa(0,1,o),u=Fa(.18,.72,o),d=e*.065,f=Math.cos(d),g=Math.sin(d),m=e*.025,_=Math.cos(m),p=Math.sin(m);i.updateMatrixWorld(),i.getWorldDirection(this._camDir);const w=i.fov*Math.PI/180,x=Math.tan(w*.5);let v=0;this._sortList.length=0;const R=(.05+1.15*u)*c*Math.min(1,.8+i.aspect*.2)*Ps(Math.sqrt(14/this.items.length),.76,1);for(const y of this.items){const E=y.treeBase.x*f-y.treeBase.z*g,b=y.treeBase.x*g+y.treeBase.z*f,S=e*.65+y.phase,M=y.scatterBase.x*_-y.scatterBase.z*p+Math.cos(S*.73)*.18,P=y.scatterBase.x*p+y.scatterBase.z*_,L=y.scatterBase.y+Math.sin(S)*.2;y.targetPos.set(E+(M-E)*h,y.treeBase.y+(L-y.treeBase.y)*h,b+(P-b)*h)}u>.01&&this._spaceCards(i,h,R,x);for(const y of this.items){const E=s==="FOCUS"&&y.id===r,b=s==="SCATTER"&&y.id===l,S=E?1:R,M=E?1:(s==="FOCUS"?.16:1)*u*c,P=this._targetPos.copy(y.targetPos);if(E){const V=y.cardW*.5/(.59*x*Math.max(.55,i.aspect)),j=y.cardH*.5/(.51*x),H=Ps(Math.max(V,j),1.65,5.8);P.copy(i.position).addScaledVector(this._camDir,H),y.isFocused||(y.flipTime=0,y.flipStart=y.coin.rotation.y%So)}if(y.isFocused=E,y.flipTime<ur){y.flipTime=Math.min(ur,y.flipTime+t);const V=y.flipTime/ur,j=(2+Math.ceil(y.flipStart/So))*So;y.coin.rotation.y=ei.lerp(y.flipStart,j,Fa(0,1,V)),y.coin.rotation.z=.12*Math.sin(Math.PI*V)}this._lookDummy.position.copy(P),this._lookDummy.lookAt(i.position),E||this._lookDummy.rotateZ(.037*Math.sin(e*.65+y.phase));const L=1-Math.exp(-t*(E?6.2:5.5));y.cardGroup.position.lerp(P,L),y.cardGroup.quaternion.slerp(this._lookDummy.quaternion,L);const I=y.cardGroup.scale.x,N=I+(S-I)*L;y.cardGroup.scale.setScalar(N),y.currentOpacity+=(M-y.currentOpacity)*(1-Math.exp(-t*8)),M===0&&y.currentOpacity<.004&&(y.currentOpacity=0);const q=y.currentOpacity>.004;y.cardGroup.visible=q,q&&(y.photoMat.opacity=y.currentOpacity,y.metal.opacity=y.currentOpacity,y.frameMat.opacity+=(y.currentOpacity*(b?1:.88)-y.frameMat.opacity)*(1-Math.exp(-t*12)),y.sortDepth=E?-1:-this._projVec.copy(y.cardGroup.position).applyMatrix4(i.matrixWorldInverse).z,this._sortList.push(y),v=Math.max(v,y.currentOpacity))}if(this._sortList.length>0){this._sortList.sort((y,E)=>E.sortDepth-y.sortDepth);for(let y=0;y<this._sortList.length;y++){const E=this._sortList[y],b=y*4;E.rim.renderOrder=b,E.frameMesh.renderOrder=b+1,E.back.renderOrder=b+2,E.photoMesh.renderOrder=b+3}}this.anyOpacityVisible=v>.004,this.group.visible=this.anyOpacityVisible}dispose(){this.clear(),this.sharedPhotoGeom.dispose(),this.sharedBackGeom.dispose(),this.sharedFrameGeom.dispose(),this.sharedFrameTex.dispose(),this.sharedRimGeom.dispose()}}const Gu=8,km=36,LS=2*Gu*Math.tan(ei.degToRad(km/2)),nu=4.55,Er=.64,IS=1,Bm=1.2,iu=228,Ua=6,DS=[.5,.5,.9,.82],FS={2:[[.46,.285,.84,.39],[.54,.715,.84,.39]],3:[[.49,.5,.84,.265],[.46,.2,.84,.265],[.54,.79,.84,.265]]},US={2:[[.25,.5,.44,.8],[.75,.5,.44,.8]],3:[[.5,.5,.32,.78],[.165,.47,.3,.78],[.835,.53,.3,.78]]},NS=[.5,.5,.92,.9],kS={2:[[.49,.265,.9,.43],[.51,.735,.9,.43]],3:[[.5,.5,.9,.288],[.49,.182,.9,.288],[.51,.818,.9,.288]]},BS={2:[[.25,.5,.453,.89],[.75,.5,.453,.89]],3:[[.5,.5,.32,.89],[.164,.5,.302,.89],[.836,.5,.302,.89]]},OS=[[],[1],[2],[1,2],[1,2,1],[2,1,2]];function zS(n,t,e,i,s=1,r=!1){const c=n/t<Bm?r?kS:FS:r?BS:US,h=r?NS:DS,[u,d,f,g]=s===1?h:c[s][i],m=Math.min(n*f,t*g*e);return{x:n*u,y:t*d,width:m,height:m/e}}function GS(n,t,e){const i=[],s=[],r=[];for(let o=0;o<e;o++)for(let a=0;a<t;a++){const l=(o*t+a)*4,c=n[l+3]/255;if(c<.08)continue;const h=(a+.5)/t-.5,u=.5-(o+.5)/e,d=Math.sin((l+1)*12.9898)*43758.5453;i.push(h,u,d-Math.floor(d)),s.push(n[l]/255,n[l+1]/255,n[l+2]/255),r.push(c)}return{positions:new Float32Array(i),colors:new Float32Array(s),opacity:new Float32Array(r),aspect:t/e,width:t,height:e}}async function VS(n){const t=new Image;/^https?:\/\//i.test(n)&&(t.crossOrigin="anonymous"),t.src=n,await t.decode();const e=t.naturalWidth,i=t.naturalHeight,s=Math.min(310/Math.max(e,i),Math.sqrt(38e3/(e*i))),r=document.createElement("canvas");r.width=Math.max(1,Math.round(e*s)),r.height=Math.max(1,Math.round(i*s));const o=r.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,r.width,r.height);const{data:a}=o.getImageData(0,0,r.width,r.height),l=GS(a,r.width,r.height);return l.aspect=e/i,l.source=t,l}const HS=`
uniform float u_age;
uniform float u_size;
uniform float u_motion;
uniform float u_detail;
uniform vec2 u_extent;
attribute vec3 aColor;
attribute float aOpacity;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float seed = position.z;
  float form = smoothstep(${Er}, 1.72, u_age);
  float release = smoothstep(3.20 + seed * 0.22, ${nu}, u_age);
  float burst = sin(form * 3.14159265);
  vec2 uv = position.xy;
  vec2 direction = normalize(uv + vec2(0.001));
  vec2 tremble = vec2(sin(seed * 73.0 + u_age * 3.0), cos(seed * 47.0 + u_age * 2.4));
  vec2 spread = uv * (mix(0.14, 1.0, form) + (0.28 * burst + 0.11 * release) * u_motion);
  spread += (direction * (seed - 0.35) * 0.12 * burst
    + tremble * (mix(0.003, 0.00045, u_detail) + 0.014 * release)) * u_motion;
  spread.y -= 0.06 * release * u_motion;
  float luma = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
  float relief = (0.17 * luma + 0.045 * (seed - 0.5)) * mix(1.0, 0.10, u_detail)
    + 0.16 * burst * (seed - 0.5);
  vec3 p = vec3(spread * u_extent, relief * min(u_extent.x, u_extent.y));
  float turn = 0.15 * sin(u_age * 1.2) * u_motion * (1.0 - u_detail);
  p.xz = mat2(cos(turn), -sin(turn), sin(turn), cos(turn)) * p.xz;
  vec4 view = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * view;
  gl_PointSize = clamp(u_size * (${Gu}.0 / -view.z) * (0.81 + 0.33 * seed), 1.0, 5.0);
  vec2 edgeUv = abs(uv);
  float edge = max(edgeUv.x, edgeUv.y) + 0.10 * min(edgeUv.x, edgeUv.y);
  v_alpha = aOpacity * smoothstep(${Er}, 1.24, u_age) * (1.0 - release) * mix(1.0, 0.52, u_detail);
  v_alpha *= 1.0 - smoothstep(0.37, 0.51, edge + 0.045 * (seed - 0.5));
  vec3 litColor = clamp(aColor * (1.08 + 0.12 * seed) + vec3(0.035), 0.0, 1.0);
  v_color = mix(litColor, aColor, u_detail);
}
`,WS=`
uniform float u_age;
uniform float u_sparkSize;
uniform float u_motion;
uniform vec2 u_extent;
uniform vec2 u_sparkExtent;
uniform vec3 u_accent;
varying vec3 v_color;
varying float v_alpha;

void main() {
  float i = position.x;
  float tail = position.y;
  float seed = fract(sin(i * 17.483 + 0.5) * 47531.33);
  float cooling = fract(sin(i * 41.231 + 2.17) * 46271.71);
  float angle = i * 2.399963;
  float size = 1.0;
  vec3 p;
  if (u_age < ${Er}) {
    float trail = max(0.0, u_age - i * 0.013);
    float t = clamp(trail / ${Er}, 0.0, 1.0);
    p = vec3((1.0 - t) * 0.11 + sin(t * 5.0) * 0.024 * (1.0 - t),
      mix(-0.57, 0.0, 1.0 - pow(1.0 - t, 1.45)), (seed - 0.5) * 0.1);
    p.xy *= u_extent;
    v_alpha = (1.0 - i / 25.0) * step(i, 24.0) * step(tail, 0.0) * smoothstep(0.0, 0.08, trail);
    size = 2.0 - min(i, 25.0) * 0.032;
  } else {
    // 尾迹沿同一条飞行轨迹错时采样。火星受阻减速，随后略向下坠。
    float t = u_age - ${Er} - seed * 0.075 - tail * (0.22 + 0.15 * cooling);
    float flight = max(0.0, t);
    float radius = (1.0 - exp(-2.9 * flight)) * (0.57 + 0.39 * seed) * mix(0.70, 1.0, u_motion);
    float z = 1.0 - 2.0 * (i + 0.5) / ${iu}.0;
    float planar = sqrt(max(0.0, 1.0 - z * z));
    p = vec3(vec2(cos(angle), sin(angle)) * planar, z * 0.26) * radius;
    p.y -= min(0.13, 0.026 * flight * flight) * u_motion;
    p.xy *= u_sparkExtent;

    float lifetime = 1.60 + 1.80 * cooling;
    float heat = 1.0 - smoothstep(0.23, lifetime, flight);
    vec2 photoDistance = abs(2.0 * p.xy / max(u_extent, vec2(0.001)));
    float outside = smoothstep(0.66, 1.02, max(photoDistance.x, photoDistance.y));
    float clearCenter = mix(1.0, mix(0.025, 1.0, outside), smoothstep(0.92, 1.84, u_age));
    v_alpha = smoothstep(0.0, 0.085, t) * heat * pow(1.0 - tail, 1.65) * clearCenter;
    v_alpha *= 0.86 + 0.14 * sin(i + u_age * 11.0);
    size = (0.65 + 0.74 * seed) * mix(1.0, 0.52, tail) * (0.53 + 0.47 * heat);
  }
  p.z *= min(u_sparkExtent.x, u_sparkExtent.y) * u_motion;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(size * u_sparkSize, 1.0, 6.0);
  float heatTint = 1.0 - smoothstep(0.85, 2.8, u_age);
  vec3 ember = mix(u_accent, vec3(1.0, 0.52, 0.23), 0.46);
  v_color = mix(ember, vec3(1.0, 0.94, 0.78), heatTint * (0.55 + seed * 0.45));
  v_alpha *= mix(0.4, 1.0, u_motion);
}
`,XS=`
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float alpha = v_alpha * (1.0 - smoothstep(0.25, 1.0, dot(p, p)));
  if (alpha < 0.008) discard;
  gl_FragColor = vec4(v_color, alpha);
}
`,s0=`
varying vec2 v_uv;
void main() { v_uv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`,qS=`
uniform sampler2D u_image;
uniform float u_detail;
varying vec2 v_uv;

void main() {
  vec4 photo = texture2D(u_image, v_uv);
  vec2 p = abs(v_uv * 2.0 - 1.0);
  float edge = 1.0 - smoothstep(0.68, 0.995, max(p.x, p.y) + 0.08 * min(p.x, p.y));
  float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(0.06711056, 0.00583715))));
  gl_FragColor = vec4(photo.rgb, photo.a * u_detail * edge * (0.90 + 0.08 * grain));
}
`;class YS{constructor(){this.shot=null,this.stage=new ti,this.stage.visible=!1,this.uniforms={u_age:{value:0},u_extent:{value:new Qt},u_size:{value:2},u_sparkSize:{value:3},u_sparkExtent:{value:new Qt},u_motion:{value:1},u_detail:{value:0},u_accent:{value:new ie}};const t=i=>new fe({uniforms:this.uniforms,vertexShader:i,fragmentShader:XS,transparent:!0,depthTest:!1,depthWrite:!1});this.photo=new pi(new ue,t(HS)),this.sparks=new pi(new ue,t(WS)),this.sparks.material.blending=sn;const e=new Float32Array(iu*Ua*3);for(let i=0;i<iu;i++)for(let s=0;s<Ua;s++){const r=(i*Ua+s)*3;e[r]=i,e[r+1]=s/Ua}this.sparks.geometry.setAttribute("position",new Vt(e,3)),this.backdrop=new Be(new ms(1,1),new fe({uniforms:{u_age:this.uniforms.u_age},vertexShader:s0,fragmentShader:`
        uniform float u_age;
        varying vec2 v_uv;
        void main() {
          vec2 p = abs(v_uv * 2.0 - 1.0);
          float edge = 1.0 - smoothstep(0.56, 1.0, max(p.x, p.y) + 0.16 * min(p.x, p.y));
          float reveal = smoothstep(0.75, 1.5, u_age) * (1.0 - smoothstep(3.24, ${nu}, u_age));
          gl_FragColor = vec4(0.009, 0.013, 0.023, edge * reveal * 0.78);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail=new Be(new ms(1,1),new fe({uniforms:{u_detail:this.uniforms.u_detail,u_image:{value:null}},vertexShader:s0,fragmentShader:qS,transparent:!0,depthTest:!1,depthWrite:!1})),this.detail.visible=!1,this.photo.frustumCulled=!1,this.sparks.frustumCulled=!1,this.detail.renderOrder=1,this.photo.renderOrder=2,this.sparks.renderOrder=3,this.stage.add(this.backdrop,this.detail,this.photo,this.sparks)}clear(){var e;if(!this.shot)return;this.shot=null,this.stage.visible=!1,this.photo.geometry.dispose(),this.photo.geometry=new ue;const t=this.detail.material.uniforms.u_image;(e=t.value)==null||e.dispose(),t.value=null,this.detail.visible=!1}start(t,e){if(this.uniforms.u_motion.value=e?0:1,this.photo.geometry.setAttribute("position",new Vt(t.positions,3)),this.photo.geometry.setAttribute("aColor",new Vt(t.colors,3)),this.photo.geometry.setAttribute("aOpacity",new Vt(t.opacity,1)),t.source){const i=new $e(t.source);i.needsUpdate=!0,this.detail.material.uniforms.u_image.value=i}this.shot={age:0,aspect:t.aspect,cols:t.width,rows:t.height,launched:!1,bursted:!1}}update(t,e,i,s,r,o,a,l){const c=this.shot;if(!c)return!1;if(c.age+=t,c.age>=nu)return this.clear(),!1;const h=zS(e,i,c.aspect,r,o,a),u=e>0?Math.max(-.75,Math.min(.75,(h.x/e-.5)*1.5)):0;c.launched||(c.launched=!0,l==null||l("launch",{pan:u,big:o===1})),c.age>=Er&&!c.bursted&&(c.bursted=!0,l==null||l("burst",{pan:u,big:o===1}));const d=LS/i,f=e/i<Bm,g=f?e/2:e/(2*o),m=f&&o>1?i/(2*o):i*.43;return this.stage.position.set((h.x-e*.5)*d,(i*.5-h.y)*d,0),this.uniforms.u_extent.value.set(h.width*d,h.height*d),this.uniforms.u_sparkExtent.value.set(Math.min(h.x,e-h.x,g)*.94*d,Math.min(Math.min(h.y,i-h.y)*.94,m)*d),this.uniforms.u_sparkSize.value=ei.clamp(i/240,2.3,4.6),this.uniforms.u_age.value=c.age,this.uniforms.u_size.value=Math.max(1.15,Math.min(h.width/c.cols,h.height/c.rows)*1.58),this.uniforms.u_accent.value.set(s).convertLinearToSRGB(),this.backdrop.scale.set(1.08*h.width*d,1.08*h.height*d,1),this.uniforms.u_detail.value=ei.smoothstep(c.age,1.52,2.02)*(1-ei.smoothstep(c.age,3.1,3.62)),this.detail.scale.set(h.width*d,h.height*d,1),this.detail.visible=this.uniforms.u_detail.value>.001&&this.detail.material.uniforms.u_image.value!==null,this.stage.visible=!0,!0}dispose(){for(const t of[this.backdrop,this.detail,this.photo,this.sparks])t.geometry.dispose(),t.material.dispose()}}class jS{constructor(t=()=>{},e=VS,i=r=>r(),s=()=>{}){this.onChange=t,this.decode=e,this.playWithoutPhotos=i,this.onSound=s,this.run=null,this.slots=[],this.scene=new Za,this.scene.visible=!1,this.camera=new Cn(km,1,.1,30),this.camera.position.z=Gu}get playing(){return this.run!==null}get hasPhotos(){var t;return!!((t=this.run)!=null&&t.photos.length)}start(t,e=!1,i=!1){if(this.playing)return!1;const s=i?[]:null;if(s){for(let a=t.length;a>=6;a-=6)s.push(1,2,3);s.push(...OS[t.length%6])}const r=s?Math.max(0,...s):Math.min(3,Math.ceil(t.length/6));for(;this.slots.length<r;){const a=new YS;this.slots.push(a),this.scene.add(a.stage)}const o={photos:[...t],slots:this.slots.slice(0,r),reducedMotion:e,index:0,shown:0,pending:[],groupSizes:s,group:null,loading:!1,launchDelay:0,plainStarted:!1};return this.run=o,this.onChange(!0),r&&this._loadNext(o),!0}stop(t="stopped"){if(!this.run)return;const{slots:e}=this.run,i=t==="completed"?{hadPhotos:this.hasPhotos}:void 0;this.run=null,this.scene.visible=!1;for(const s of e)s.clear();this.onChange(!1,t==="failed",i)}async _loadNext(t){t.loading=!0;const e=t.groupSizes?t.groupSizes.shift():1;for(;this.run===t&&t.pending.length<e&&t.index<t.photos.length;){let i;try{i=await this.decode(t.photos[t.index++])}catch{continue}this.run!==t||!i.positions.length||t.pending.push(i)}t.loading=!1,this.run===t&&!t.pending.length&&!t.group&&!this.scene.visible&&this.stop(t.shown>0?"completed":"failed")}update(t,e,i,s,r="#ffcf87"){var u,d;const o=this.run;if(!o||!e)return;if(!this.hasPhotos){o.plainStarted||(o.plainStarted=!0,this.playWithoutPhotos(()=>{this.run===o&&this.stop("completed")}));return}const a=!!o.groupSizes;a&&!o.group&&!o.loading&&o.pending.length&&(o.group={photos:o.pending,size:o.pending.length},o.pending=[]);const l=((u=o.group)==null?void 0:u.size)??o.slots.length,c=a?(d=o.group)==null?void 0:d.photos:o.pending;if(o.launchDelay=Math.max(0,o.launchDelay-t),c!=null&&c.length&&o.launchDelay===0){const f=o.slots.find(g=>!g.shot);f&&(f.start(c.shift(),o.reducedMotion),o.launchDelay=l>1?IS:0,o.shown++)}let h=!1;for(const[f,g]of o.slots.entries())g.update(t,i,s,r,f,l,a,this.onSound)&&(h=!0);!h&&o.group&&!o.group.photos.length&&(o.group=null),this.scene.visible=h,h&&this.camera.aspect!==i/s&&(this.camera.aspect=i/s,this.camera.updateProjectionMatrix()),!o.loading&&!o.pending.length&&(a||l>1||!h)&&(o.index<o.photos.length?this._loadNext(o):!h&&!o.group&&this.stop(o.shown>0?"completed":"failed"))}dispose(){this.stop();for(const t of this.slots)t.dispose()}}const su="landscape-rotated";function Nr(){const n=globalThis.document;return(n==null?void 0:n.fullscreenElement)||(n==null?void 0:n.webkitFullscreenElement)||null}function Om(){const n=globalThis.document,t=n==null?void 0:n.documentElement;return!t||n.fullscreenEnabled===!1&&n.webkitFullscreenEnabled!==!0?!1:typeof t.requestFullscreen=="function"||typeof t.webkitRequestFullscreen=="function"}async function zm(){if(Nr())return!0;if(!Om())return!1;const n=globalThis.document.documentElement;try{return await(typeof n.requestFullscreen=="function"?n.requestFullscreen():n.webkitRequestFullscreen()),!0}catch{return!1}}async function Gm(){if(!Nr())return!0;const n=globalThis.document;try{const t=n.exitFullscreen||n.webkitExitFullscreen;return typeof t!="function"?!1:(await t.call(n),!0)}catch{return!1}}function $S(n,t,e,i=()=>{}){if(!e)return;const s=window.matchMedia("(orientation: portrait)");let r=!1,o=s.matches?"intro":null,a=!1,l=!1,c=!1,h;const u=document.body.classList,d=()=>{const p=r&&s.matches,w=o==="intro",x=u.contains(su)!==p;u.toggle(su,p),u.toggle("mobile-playback",a),u.toggle("playback-controls-hidden",l),n.hidden=!a||l&&!w||!r&&(!o||!s.matches),n.classList.toggle("landscape-toggle-intro",w),t.hidden=!r&&!s.matches,n.textContent=t.textContent=r?"退出横屏":"横屏",x&&window.dispatchEvent(new Event("resize"))},f=p=>{a!==p&&(a=p,l=a,a||(window.clearTimeout(h),o=null),d(),i())},g=()=>{a&&(l=!l,d(),l&&i())},m=()=>{var p,w,x;if(window.clearTimeout(h),o=null,r=!r,d(),i(),r)zm().then(v=>{var R,y,E,b,S;if(!(!v||!r)){c=!0;try{(S=(b=(E=(y=(R=globalThis.screen)==null?void 0:R.orientation)==null?void 0:y.lock)==null?void 0:E.call(y,"landscape"))==null?void 0:b.catch)==null||S.call(b,()=>{})}catch{}}});else{try{(x=(w=(p=globalThis.screen)==null?void 0:p.orientation)==null?void 0:w.unlock)==null||x.call(w)}catch{}(c||Nr())&&(c=!1,Gm())}},_=()=>{Nr()||(c=!1)};return typeof document.addEventListener=="function"&&(document.addEventListener("fullscreenchange",_),document.addEventListener("webkitfullscreenchange",_)),n.addEventListener("click",m),t.addEventListener("click",m),s.addEventListener("change",d),d(),s.matches&&(h=window.setTimeout(()=>{o="corner",d()},4e3)),{setPlaying:f,toggleControls:g}}function ru(){return document.body.classList.contains(su)}function r0(n,t,e){const i=n.getBoundingClientRect();return ru()?[e-i.top,i.right-t]:[t-i.left,e-i.top]}const ln=(n,t,e)=>Math.max(t,Math.min(e,n)),o0=4.65,Ec=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,KS=`
uniform sampler2D u_scene;
uniform float u_threshold;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_scene, vUv).rgb;
  gl_FragColor = vec4(max(c - vec3(u_threshold), vec3(0.0)), 1.0);
}
`,ZS=`
uniform sampler2D u_tex;
uniform vec2 u_step;
varying vec2 vUv;

void main() {
  vec3 c = texture2D(u_tex, vUv).rgb * 0.2270270;
  c += texture2D(u_tex, vUv + u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv - u_step * 1.3846154).rgb * 0.3162162;
  c += texture2D(u_tex, vUv + u_step * 3.2307692).rgb * 0.0702703;
  c += texture2D(u_tex, vUv - u_step * 3.2307692).rgb * 0.0702703;
  gl_FragColor = vec4(c, 1.0);
}
`,JS=`
uniform sampler2D u_scene;
uniform sampler2D u_bloom;
uniform float u_bloomStrength;
uniform float u_exposure;
uniform float u_aspect;
uniform vec3 u_skyBase;
uniform vec3 u_skyGlow;
uniform vec3 u_floorHaze;
uniform float u_time;
varying vec2 vUv;

void main() {
  vec3 hdr = texture2D(u_scene, vUv).rgb
           + texture2D(u_bloom, vUv).rgb * u_bloomStrength;
  vec3 color = vec3(1.0) - exp(-max(hdr, vec3(0.0)) * u_exposure);
  color = pow(color, vec3(1.04));

  vec2 uv = (vUv - 0.5) * vec2(u_aspect, 1.0);
  // 江南深邃暮蓝夜空渐变（顶部深墨蓝 -> 天际暮青蓝 + 万家灯火琥珀地平线柔晕）
  float skyH = clamp(vUv.y, 0.0, 1.0);
  vec3 sky = mix(u_skyGlow * 1.15, u_skyBase, smoothstep(0.45, 0.98, skyH));
  float horizonGlow = exp(-pow((vUv.y - 0.58) * 5.2, 2.0)) * exp(-pow(uv.x * 0.62, 2.0));
  sky += vec3(0.068, 0.040, 0.024) * horizonGlow;
  vec2 floorCloud = uv - vec2(0.0, -0.34);
  float haze = exp(-((floorCloud.x * floorCloud.x) / 0.22 + (floorCloud.y * floorCloud.y) / 0.048));
  sky += u_floorHaze * haze * 0.45;

  float vig = 1.0 - 0.22 * smoothstep(0.30, 1.35, length(uv));
  vec3 finalCol = (color + sky) * vig;
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy + fract(u_time * 13.7) * 64.0, vec2(0.06711056, 0.00583715))));
  finalCol += (ign - 0.5) * (1.35 / 255.0);
  gl_FragColor = vec4(max(finalCol, vec3(0.0)), 1.0);
}
`;class QS{constructor(t,e={}){this.canvas=t,this.onStatus=e.onStatus||(()=>{}),this.onError=e.onError||(()=>{}),this.onSpark=e.onSpark||(()=>{}),this.onCanvasTap=e.onCanvasTap||(()=>{}),this.onIntroStart=e.onIntroStart||(()=>{}),this.onFirstFrame=e.onFirstFrame||(()=>{}),this._firstFrameRendered=!1,this.onIntroReveal=e.onIntroReveal||(()=>{}),this.onIntroComplete=e.onIntroComplete||(()=>{}),this.onFocusChange=e.onFocusChange||(()=>{}),this.onReticleUpdate=e.onReticleUpdate||(()=>{}),this.onPhotoFireworksChange=e.onPhotoFireworksChange||(()=>{}),this.playFireworksWithoutPhotos=e.playFireworksWithoutPhotos||(r=>r()),this.onFireworkSound=e.onFireworkSound||(()=>{}),this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.quality="medium",this.themeId="classicEmerald",this.targetTheme=Fs[this.themeId],this.sceneStyle=zi(e.sceneStyle||to),this.sceneStyleId=this.sceneStyle.id,this.lerpState={palette:this.targetTheme.palette.map(r=>new U(...r)),starBody:new U(...this.targetTheme.starBody),starCore:new U(...this.targetTheme.starCore),skyBase:new U(...this.targetTheme.skyBase),skyGlow:new U(...this.targetTheme.skyGlow),floorHaze:new U(...this.targetTheme.floorHaze),ribbonColor:new U(...this.targetTheme.ribbonColor)},this.mode="TREE",this.modeBeforeFocus="TREE",this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.gesturePerformanceMode=!1,this._handAim=new Qt,this._reticleVisible=!1,this.scatterFactor=0,this.countdownElapsed=null,this.fireworkCountdown=!1,this.autoRotate=!0,this._autoYawDir=1,this.introDuration=3.6,this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const i=this._defaultDistance(),s=this.sceneStyle.camera;this.yaw=s.yaw-.26,this.pitch=s.pitch+.03,this.distance=i*1.16,this.targetYaw=s.yaw,this.targetPitch=s.pitch,this.targetDistance=i,this.lastPortrait=this._isPortraitPhone(),this.elapsed=0,this.lastTs=0,this.active=!0,this.rafId=0,this.renderW=0,this.renderH=0,this.fpsFrames=0,this.fpsWindowStart=performance.now(),this.currentFps=0,this.dragging=new Map,this.lastPinchDist=0,this.pointerDownMeta=null,this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1,this._tmpVec=new U,this._crownVec=new U(...this.sceneStyle.crownBurst),this._raycaster=new Lm,this._ndc=new Qt,this._hitPlane=new rs,this._hitPoint=new U,this._camDir=new U,this._initRenderer(),this._initScene(),this._initPostprocessing(),this._bindEvents(),this.setQuality(this.quality),this._resize(),this._startLoop()}_isPortraitPhone(){return this.mobile&&this.canvas.clientHeight>this.canvas.clientWidth*1.1}_defaultDistance(){var e;const t=(e=this.sceneStyle)==null?void 0:e.camera;return t?this._isPortraitPhone()?t.portraitDist:t.desktopDist:this._isPortraitPhone()?33.5:25.8}_targetY(){var e;const t=(e=this.sceneStyle)==null?void 0:e.camera;return t?this._isPortraitPhone()?t.targetYPortrait:t.targetYDesktop:this._isPortraitPhone()?4.95:4.65}_initRenderer(){this.renderer=new AM({canvas:this.canvas,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.toneMapping=Bi,this.renderer.outputColorSpace=dn,this.renderer.autoClear=!1;const t=this.renderer.getContext();this.starPointLimit=t.getParameter(t.ALIASED_POINT_SIZE_RANGE)[1]}_initScene(){var e,i,s;this.scene=new Za,this.photoScene=new Za,this.camera=new Cn(47,1,.1,320),this.treeParticles=new XM(this.targetTheme,this.sceneStyleId),this.ribbonMesh=new jM(this.targetTheme,this.sceneStyleId),this.sceneDiorama=new lS(this.targetTheme,this.sceneStyleId),this.sparkBurst=new uS,this.shootingStars=[1.5,4,6.5].map(r=>new pS(r)),this.ambientFireworks=new vS,this.ambientFireworks.setPace(((e=this.sceneStyle)==null?void 0:e.fireworkPace)??1),this.skyLanterns=new MS(this.targetTheme),this.skyLanterns.setDensity(((i=this.sceneStyle)==null?void 0:i.lanternDensity)??1),this.cartoonFireworks=new PS;const t=((s=this.sceneStyle)==null?void 0:s.cartoonPace)??0;t>0&&this.cartoonFireworks.setPace(t),this.photoWall=new RS(this.renderer),this.photoFireworks=new jS((r,o,a)=>{a?(a.hadPhotos&&(this.scatterFactor=1),this.setMode("SCATTER")):!r&&this.fireworkCountdown&&this.cancelCountdown(),this.onPhotoFireworksChange(r,o)},void 0,this.playFireworksWithoutPhotos,this.onFireworkSound),this.scene.add(this.sceneDiorama.group),this.scene.add(this.treeParticles.group),this.scene.add(this.ribbonMesh.mesh),this.scene.add(this.skyLanterns.points),this.scene.add(this.ambientFireworks.points),this.scene.add(this.cartoonFireworks.points),this.scene.add(this.sparkBurst.points),this.scene.add(...this.shootingStars.map(r=>r.mesh)),this.photoScene.add(this.treeParticles.starDepthPoints),this.photoScene.add(this.photoWall.group)}_initPostprocessing(){this.postScene=new Za,this.postCamera=new bm(-1,1,1,-1,0,1),this.extractMat=new fe({uniforms:{u_scene:{value:null},u_threshold:{value:.54}},vertexShader:Ec,fragmentShader:KS,depthTest:!1,depthWrite:!1}),this.blurMat=new fe({uniforms:{u_tex:{value:null},u_step:{value:new Qt(.002,0)}},vertexShader:Ec,fragmentShader:ZS,depthTest:!1,depthWrite:!1}),this.compositeMat=new fe({uniforms:{u_scene:{value:null},u_bloom:{value:null},u_bloomStrength:{value:.46},u_exposure:{value:.94},u_aspect:{value:1},u_skyBase:{value:new U(...this.targetTheme.skyBase)},u_skyGlow:{value:new U(...this.targetTheme.skyGlow)},u_floorHaze:{value:new U(...this.targetTheme.floorHaze)},u_time:{value:0}},vertexShader:Ec,fragmentShader:JS,depthTest:!1,depthWrite:!1}),this.quadMesh=new Be(new ms(2,2),this.compositeMat),this.quadMesh.frustumCulled=!1,this.postScene.add(this.quadMesh),this.mainTarget=null,this.bloomA=null,this.bloomB=null,this.bloomReady=!1}_makeRenderTarget(t,e,i,s=!1){return new ps(t,e,{type:i?jr:_i,minFilter:xn,magFilter:xn,wrapS:Ui,wrapT:Ui,depthBuffer:s,stencilBuffer:!1})}_rebuildTargets(t,e){var r,o,a;(r=this.mainTarget)==null||r.dispose(),(o=this.bloomA)==null||o.dispose(),(a=this.bloomB)==null||a.dispose();const i=this.renderer.getContext(),s=this.renderer.capabilities.isWebGL2&&!!(i.getExtension("EXT_color_buffer_float")||i.getExtension("EXT_color_buffer_half_float"));this.mainTarget=this._makeRenderTarget(t,e,s,!0),this.bloomA=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s,!1),this.bloomB=this._makeRenderTarget(Math.max(1,t>>2),Math.max(1,e>>2),s,!1),this.bloomReady=!0}_emitStatus(t){var e;this.onStatus({count:this.treeParticles.particleCount,ms:t,mode:this.mode,theme:this.targetTheme.name,sceneStyle:(e=this.sceneStyle)==null?void 0:e.name,fps:this.currentFps})}setQuality(t){var a;const e=hr[t]||hr.medium;this.quality=e.id;const i=this.mobile?e.scaleMobile:e.scaleDesktop,s=performance.now(),r=this.treeParticles.rebuild(i,e.sizeBoost,this.sceneStyleId),o=Math.round(performance.now()-s);this._resize(),this.onStatus({count:r,ms:o,mode:this.mode,theme:this.targetTheme.name,sceneStyle:(a=this.sceneStyle)==null?void 0:a.name,fps:this.currentFps})}setSceneStyle(t,{silent:e=!1}={}){var h,u,d,f,g,m;const i=zi(t);if(i.id===this.sceneStyleId&&this.treeParticles.particleCount>0)return this.sceneStyle;this.sceneStyle=i,this.sceneStyleId=i.id,this._crownVec.set(...i.crownBurst);const s=hr[this.quality]||hr.medium,r=this.mobile?s.scaleMobile:s.scaleDesktop,o=performance.now(),a=this.treeParticles.rebuild(r,s.sizeBoost,this.sceneStyleId);this.ribbonMesh.setSceneStyle(this.sceneStyleId),(h=this.sceneDiorama)==null||h.setSceneStyle(this.sceneStyleId),(u=this.skyLanterns)==null||u.setDensity(i.lanternDensity),(d=this.ambientFireworks)==null||d.setPace(i.fireworkPace),(i.cartoonPace??0)>0&&((f=this.cartoonFireworks)==null||f.setPace(i.cartoonPace));const l=Math.round(performance.now()-o),c=i.camera;return this.targetYaw=c.yaw,this.targetPitch=c.pitch,this.targetDistance=this._defaultDistance(),this.mode!=="TREE"&&this.setMode("TREE"),!e&&this.introProgress>=.7&&(this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec),(g=this.ambientFireworks)==null||g.triggerSceneSwitchSalvo(),(i.cartoonPace??0)>0&&((m=this.cartoonFireworks)==null||m.triggerSceneSwitchSalvo())),this.onStatus({count:a,ms:l,mode:this.mode,theme:this.targetTheme.name,sceneStyle:this.sceneStyle.name,fps:this.currentFps}),this.sceneStyle}setTheme(t){Fs[t]&&(this.themeId=t,this.targetTheme=Fs[t],this.photoWall.setThemeAccent(this.targetTheme.accent),this._emitStatus())}setMode(t){this.photoFireworks.stop(),this.cancelCountdown(),t!=="FOCUS"?(this.focusedPhotoId=null,this.hoveredPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=t==="SCATTER"?"SCATTER":"TREE",this.modeBeforeFocus=this.mode):this.mode="FOCUS",this.mode!=="SCATTER"&&(this._reticleVisible=!1,this.onReticleUpdate({visible:!1})),this.onFocusChange(this.focusedPhotoId),this._emitStatus()}startCountdown(){this.mode==="TREE"&&(this.treeParticles.prepareCountdown(),this.countdownElapsed=0,this.countdownReducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches)}startPhotoFireworks(){const t=this.photoWall.items.map(i=>i.dataUrl).filter(Boolean);this.setMode("TREE");const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;return this.fireworkCountdown=this.photoFireworks.start(t,e,this.mobile),this.fireworkCountdown}cancelCountdown(){this.countdownElapsed=null,this.fireworkCountdown=!1}_advanceCountdown(t,e){if(!this.fireworkCountdown)return;if(this.countdownElapsed===null){e&&this.startCountdown();return}this.countdownElapsed+=t;const i=this.photoFireworks.hasPhotos?4:o0;this.countdownElapsed>=i&&this.cancelCountdown()}_updateTree(t,e){var a,l;const i=this.countdownElapsed??-1,s=this.fireworkCountdown?ei.smoothstep(i,4,o0):0;let r=Math.min(3.999,i);r>=0&&this.countdownReducedMotion&&(r=Math.min(3.999,Math.floor(r)+.75));const o=Math.max(this.scatterFactor,ln(r/.65,0,1)*(1-s));this.treeParticles.update(t,this.elapsed,e,this.scatterFactor,this.introProgress,r,s),this.ribbonMesh.update(this.elapsed,o,this.lerpState.ribbonColor,this.introProgress),(a=this.sceneDiorama)==null||a.update(this.elapsed,this.scatterFactor,this.introProgress,r,s),(l=this.skyLanterns)==null||l.update(this.elapsed,e,this.introProgress,this.scatterFactor,r,s,this.mode==="FOCUS"||this.photoFireworks.playing)}resolvePhotoAtNDC(t,e,i=0){const s=this.treeParticles.starBodyDepthAtNDC(this.camera,t,e,this.renderW,this.renderH,this.starPointLimit);return this.photoWall.pickAtScreenPoint(this.camera,t,e,this.canvas.clientHeight,i,s)}resolveHandPhotoAtNDC(t,e){return this.resolvePhotoAtNDC(t,e,10)}focusPhoto(t,e=!1){return!t||!this.photoWall.hasVisiblePhotos()||!this.photoWall.items.some(i=>i.id===t)?!1:(this.photoFireworks.stop(),this.mode!=="FOCUS"&&(this.modeBeforeFocus=this.mode),this.focusedPhotoId=t,this.hoveredPhotoId=null,this._reticleVisible=!1,this.photoFocusFromPinch=e,this.photoReleaseAt=1/0,this.mode="FOCUS",this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance,this.onReticleUpdate({visible:!1}),this.onFocusChange(t),this._emitStatus(),!0)}grabNearestPhoto(t=0,e=0,i=!1){if(!this.photoWall.hasVisiblePhotos())return!1;let s=null;if(i){if(this.mode!=="SCATTER")return!1;const r=this._reticleVisible?this._handAim:null;if(s=r&&this.hoveredPhotoId,!s)return this.triggerSparkAtNDC(r?r.x*2-1:t,r?1-r.y*2:e),!1}else s=this.photoWall.pickNearestToScreenPoint(this.camera,t,e,this.focusedPhotoId);return s?this.focusPhoto(s,i):!1}releasePinchedPhoto(){if(this.mode!=="FOCUS"||!this.photoFocusFromPinch)return;this.photoFocusFromPinch=!1;const t=this.photoWall.focusFlipRemaining(this.focusedPhotoId);t>0?this.photoReleaseAt=this.elapsed+t+.55:this.exitFocus()}exitFocus(t){if(this.mode!=="FOCUS"&&!this.focusedPhotoId)return;const e=t||this.modeBeforeFocus||"TREE";this.focusedPhotoId=null,this.photoFocusFromPinch=!1,this.photoReleaseAt=1/0,this.mode=e==="SCATTER"?"SCATTER":"TREE",this.onFocusChange(null),this._emitStatus()}setAutoRotate(t){this.autoRotate=!!t}resetView(){this.focusedPhotoId=null;const t=this.sceneStyle.camera;this.targetYaw=t.yaw,this.targetPitch=t.pitch,this.targetDistance=this._defaultDistance(),this.setMode("TREE")}replayIntro(){this.focusedPhotoId=null,this.setMode("TREE"),this.introElapsed=0,this.introProgress=0,this.introStarBurstDone=!1,this.introUiRevealed=!1,this.introCompleted=!1;const t=this._defaultDistance(),e=this.sceneStyle.camera;this.yaw=e.yaw-.26,this.pitch=e.pitch+.03,this.distance=t*1.16,this.targetYaw=e.yaw,this.targetPitch=e.pitch,this.targetDistance=t,this.onIntroStart()}triggerSparkAtClient(t,e){var i,s,r;this._setPointerNDC(t,e),this.triggerSparkAtNDC(this._ndc.x,this._ndc.y),this.mode==="TREE"&&this.introProgress>=.72&&!this.photoFireworks.playing&&((((i=this.sceneStyle)==null?void 0:i.cartoonPace)??0)>0?(s=this.cartoonFireworks)==null||s.launchNow(this.camera):(r=this.ambientFireworks)==null||r.launchAtClick(this.camera,this._ndc.x,this._ndc.y,this.targetTheme.sparkColors))}_setPointerNDC(t,e){const[i,s]=r0(this.canvas,t,e);this._ndc.x=i/Math.max(1,this.canvas.clientWidth)*2-1,this._ndc.y=1-s/Math.max(1,this.canvas.clientHeight)*2}triggerSparkAtNDC(t,e){this._ndc.set(ln(t,-.95,.95),ln(e,-.95,.95)),this._raycaster.setFromCamera(this._ndc,this.camera);const i=this._targetY();this._tmpVec.set(0,i,0),this.camera.getWorldDirection(this._camDir),this._hitPlane.setFromNormalAndCoplanarPoint(this._camDir.negate(),this._tmpVec),this._raycaster.ray.intersectPlane(this._hitPlane,this._hitPoint)?(this._hitPoint.x=ln(this._hitPoint.x,-12,12),this._hitPoint.y=ln(this._hitPoint.y,.3,11.2),this._hitPoint.z=ln(this._hitPoint.z,-12,12)):this._hitPoint.copy(this._tmpVec),this.sparkBurst.trigger(this._hitPoint,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._hitPoint),this.onSpark(this._hitPoint)}applyHandInput(t,e){const i=!!(t!=null&&t.detected&&this.mode==="SCATTER"&&this.photoWall.shouldRender());if(i){const s=this._handAim;if(!this._reticleVisible)s.set(t.pointerX,t.pointerY);else if(!t.aimFrozen){const o=t.pointerX-s.x,a=t.pointerY-s.y,l=Math.hypot(o*this.canvas.clientWidth,a*this.canvas.clientHeight);if(l>2.5){const c=14+8*ln((l-8)/48,0,1),h=(1-Math.exp(-e*c))*(1-2.5/l);s.x+=o*h,s.y+=a*h}}const r=this.hoveredPhotoId;this.hoveredPhotoId=this.resolveHandPhotoAtNDC(s.x*2-1,1-s.y*2),this.hoveredPhotoId&&!r&&(this.targetYaw=this.yaw,this.targetPitch=this.pitch,this.targetDistance=this.distance),this._reticleVisible=!0,this.onReticleUpdate({visible:!0,x:s.x,y:s.y,locked:!!this.hoveredPhotoId,pinching:!!t.pinching})}else this.hoveredPhotoId=null,this._reticleVisible=!1,this.onReticleUpdate({visible:!1});if(!t||!t.detected){this._handDetected=!1,this._handSmoothX=null,this._handSmoothY=null,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handDetected=!0,this.mode==="FOCUS"||t.pinching||i&&(t.aimFrozen||this.hoveredPhotoId)){this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;return}if(this._handSmoothX==null||this._handSmoothY==null)this._handSmoothX=t.x,this._handSmoothY=t.y,this._handMovingX=!1,this._handMovingY=!1;else{const l=1-Math.exp(-e*18),c=t.x-this._handSmoothX;if(!this._handMovingX&&Math.abs(c)>.016&&(this._handMovingX=!0),this._handMovingX)if(Math.abs(c)<=.002)this._handSmoothX=t.x,this._handMovingX=!1;else{const u=ln(c*l,-.25,.25);this._handSmoothX+=u,this.targetYaw-=u*2.72}const h=t.y-this._handSmoothY;if(!this._handMovingY&&Math.abs(h)>.016&&(this._handMovingY=!0),this._handMovingY)if(Math.abs(h)<=.002)this._handSmoothY=t.y,this._handMovingY=!1;else{const u=ln(h*l,-.25,.25);this._handSmoothY+=u,this.targetPitch=ln(this.targetPitch+u*.98,-.08,1.12)}}if(t.zoomFactor!==null&&t.zoomFactor!==void 0&&this.mode!=="FOCUS"){const s=38-t.zoomFactor*23,r=1-Math.exp(-e*4.5);this.targetDistance=ln(this.targetDistance+(s-this.targetDistance)*r,12,44)}}captureTreePosterFrame(){var h,u;const t=this.yaw,e=this.pitch,i=this.distance,s=this.scatterFactor,r=this.introProgress,o=this.photoWall.visible,a=this.photoWall.anyOpacityVisible,l=this.photoWall.group.visible,c=this.renderH*.5/Math.tan(47*Math.PI/360);try{const d=this.sceneStyle.camera;this.yaw=d.yaw,this.pitch=d.pitch,this.distance=d.desktopDist+2.2,this.scatterFactor=0,this.introProgress=1,this.photoWall.setVisible(!1),this.treeParticles.update(0,this.elapsed,c,0,1),this.ribbonMesh.update(this.elapsed,0,this.lerpState.ribbonColor,1),(h=this.sceneDiorama)==null||h.update(this.elapsed,0,1,-1,0),(u=this.skyLanterns)==null||u.update(this.elapsed,c,1,0,-1,0,!1),this._updateCamera(!1),this._renderFrame(!1);const f=this.renderer.domElement,g=document.createElement("canvas");g.width=f.width,g.height=f.height;const m=g.getContext("2d");if(!m)throw new Error("无法创建海报画布");return m.drawImage(f,0,0),g}finally{this.yaw=t,this.pitch=e,this.distance=i,this.scatterFactor=s,this.introProgress=r,this.photoWall.visible=o,this.photoWall.anyOpacityVisible=a,this.photoWall.group.visible=l,this._updateTree(0,c),this._updateCamera(),this._renderFrame()}}captureScreenshot(t,e){this._updateCamera(),this._renderFrame();const i=this.renderer.domElement,s=document.createElement("canvas");s.width=i.width,s.height=i.height;const r=s.getContext("2d");if(!r)throw new Error("无法创建图片绘图环境");if(r.drawImage(i,0,0),t&&e){const o=s.width/Math.max(1,this.canvas.clientWidth),a=s.height/Math.max(1,this.canvas.clientHeight),l=e.rect,c=ru(),[h,u]=r0(this.canvas,c?l.right:l.left,l.top),d=c?l.width:l.height,f=Math.max(16,parseFloat(e.fontSize)*o);r.save(),r.font=`italic ${f}px ${e.fontFamily}`,r.fillStyle=e.color,r.shadowColor=e.glowColor,r.shadowBlur=14*o,r.textBaseline="alphabetic";const g=e.centered?s.width/2:h*o;r.textAlign=e.centered?"center":"left",r.fillText(t,g,(u+d*.8)*a),r.restore()}s.toBlob(o=>{if(!o)return;const a=URL.createObjectURL(o),l=document.createElement("a");l.href=a,l.download=`Galaxy-New-Year-2027-${this.themeId}.png`,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(a),1500)},"image/png")}_lerpTheme(t){var o,a;const e=1-Math.exp(-t*5.2),i=this.targetTheme,s=this._tmpVec;for(let l=0;l<5;l++)s.set(i.palette[l][0],i.palette[l][1],i.palette[l][2]),this.lerpState.palette[l].lerp(s,e);this.lerpState.starBody.lerp(s.set(...i.starBody),e),this.lerpState.starCore.lerp(s.set(...i.starCore),e),this.lerpState.skyBase.lerp(s.set(...i.skyBase),e),this.lerpState.skyGlow.lerp(s.set(...i.skyGlow),e),this.lerpState.floorHaze.lerp(s.set(...i.floorHaze),e),this.lerpState.ribbonColor.lerp(s.set(...i.ribbonColor),e),this.treeParticles.setLerpedTheme(this.lerpState.palette,this.lerpState.starBody,this.lerpState.starCore,this.lerpState.skyGlow),(o=this.sceneDiorama)==null||o.setLerpedTheme(this.lerpState.palette),(a=this.skyLanterns)==null||a.setLerpedTheme(this.lerpState.palette);const r=this.compositeMat.uniforms;r.u_skyBase.value.copy(this.lerpState.skyBase),r.u_skyGlow.value.copy(this.lerpState.skyGlow),r.u_floorHaze.value.copy(this.lerpState.floorHaze)}_updateCamera(t=!0){const e=Math.cos(this.pitch),i=Math.sin(this.pitch),s=Math.cos(this.yaw),r=Math.sin(this.yaw),o=this._targetY(),a=t&&!this.mobile&&window.innerWidth>820?ln((this.camera.aspect-1.1)/.45,0,1):0,l=this.distance/(1+.1*a*(1-this.scatterFactor));this.camera.position.set(l*e*s,o+l*i,l*e*r),this.camera.lookAt(0,o,0)}setGesturePerformanceMode(t){const e=!!t;this.gesturePerformanceMode!==e&&(this.gesturePerformanceMode=e,this._resize())}_resize(){const t=Math.max(1,this.canvas.clientWidth||window.innerWidth),e=Math.max(1,this.canvas.clientHeight||window.innerHeight),i=hr[this.quality]||hr.medium;let s=Math.min(window.devicePixelRatio||1,this.mobile?Math.min(1.2,i.maxDpr):i.maxDpr),r=this.mobile?960:i.maxDim;this.gesturePerformanceMode&&(s=Math.min(s,this.mobile?.95:1.15),r=Math.min(r,this.mobile?760:1280));let o=Math.max(1,Math.round(t*s)),a=Math.max(1,Math.round(e*s));const l=Math.min(1,r/Math.max(o,a));o=Math.max(1,Math.round(o*l)),a=Math.max(1,Math.round(a*l));const c=this._isPortraitPhone();c!==this.lastPortrait&&(this.lastPortrait=c,this.targetDistance=this._defaultDistance()),!(o===this.renderW&&a===this.renderH)&&(this.renderW=o,this.renderH=a,this.renderer.setPixelRatio(1),this.renderer.setSize(o,a,!1),this._rebuildTargets(o,a),this.camera.aspect=o/a,this.camera.updateProjectionMatrix(),this.compositeMat.uniforms.u_aspect.value=o/a)}_renderFrame(t=!0){var i;const e=t&&this.photoFireworks.hasPhotos&&!this.fireworkCountdown;this.treeParticles.setTreeVisible(!e),this.ribbonMesh.mesh.visible=!e,(i=this.sceneDiorama)==null||i.setVisible(!e),this.skyLanterns&&(this.skyLanterns.points.visible=!e),this.cartoonFireworks&&(this.cartoonFireworks.points.visible=!e),this.renderer.setRenderTarget(this.mainTarget),this.renderer.setClearColor(0,1),this.renderer.clear(!0,!0,!1),this.renderer.render(this.scene,this.camera),this.bloomReady&&(this.extractMat.uniforms.u_scene.value=this.mainTarget.texture,this.quadMesh.material=this.extractMat,this.renderer.setRenderTarget(this.bloomA),this.renderer.clear(!0,!1,!1),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomA.texture,this.blurMat.uniforms.u_step.value.set(1/this.bloomA.width,0),this.quadMesh.material=this.blurMat,this.renderer.setRenderTarget(this.bloomB),this.renderer.render(this.postScene,this.postCamera),this.blurMat.uniforms.u_tex.value=this.bloomB.texture,this.blurMat.uniforms.u_step.value.set(0,1/this.bloomB.height),this.renderer.setRenderTarget(this.bloomA),this.renderer.render(this.postScene,this.postCamera)),this.compositeMat.uniforms.u_scene.value=this.mainTarget.texture,this.compositeMat.uniforms.u_bloom.value=this.bloomReady?this.bloomA.texture:this.mainTarget.texture,this.quadMesh.material=this.compositeMat,this.renderer.setRenderTarget(null),this.renderer.render(this.postScene,this.postCamera),!e&&this.photoWall.shouldRender()&&(this.renderer.clearDepth(),this.renderer.render(this.photoScene,this.camera)),t&&this.photoFireworks.scene.visible&&this.renderer.render(this.photoFireworks.scene,this.photoFireworks.camera)}_bindEvents(){this._onResize=()=>this._resize(),window.addEventListener("resize",this._onResize),this._onVisibility=()=>{this.lastTs=0},document.addEventListener("visibilitychange",this._onVisibility),this._onContextLost=t=>{t.preventDefault(),this.active=!1,this.onError("图形上下文丢失，请刷新页面重新加载星河。")},this.canvas.addEventListener("webglcontextlost",this._onContextLost),this._onPointerDown=t=>{try{this.canvas.setPointerCapture(t.pointerId)}catch{}if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.dragging.size===1?this.pointerDownMeta={x:t.clientX,y:t.clientY,t:performance.now(),moved:!1}:this.pointerDownMeta=null,this.dragging.size===2){const e=[...this.dragging.values()];this.lastPinchDist=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1])}},this._onPointerMove=t=>{if(!this.dragging.has(t.pointerId))return;const e=this.dragging.get(t.pointerId),i=t.clientX-e[0],s=t.clientY-e[1];if(this.dragging.set(t.pointerId,[t.clientX,t.clientY]),this.pointerDownMeta&&Math.hypot(t.clientX-this.pointerDownMeta.x,t.clientY-this.pointerDownMeta.y)>7&&(this.pointerDownMeta.moved=!0),this.dragging.size===1){const r=t.pointerType==="touch"||this.mobile?1:-1,o=ru();this.targetYaw+=(o?s:i)*.0065*r;const a=this.mode==="SCATTER"?-.08:.09;this.targetPitch=ln(this.targetPitch+(o?-i:s)*.0048,a,1.12)}else if(this.dragging.size===2){const r=[...this.dragging.values()],o=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]);this.lastPinchDist&&(this.targetDistance=ln(this.targetDistance+(this.lastPinchDist-o)*.045,12,44)),this.lastPinchDist=o}},this._onPointerUp=t=>{const e=this.pointerDownMeta;if(this.dragging.size===1&&e&&!e.moved&&performance.now()-e.t<320){t.type==="pointerup"&&this.onCanvasTap();let i=!1;if(this.photoWall.shouldRender()&&(this.mode==="SCATTER"||this.mode==="FOCUS")&&this.introProgress>=.72){this._setPointerNDC(t.clientX,t.clientY);const s=this.resolvePhotoAtNDC(this._ndc.x,this._ndc.y,4);this.mode==="FOCUS"?(this.exitFocus(),i=!0):s&&(i=this.focusPhoto(s))}i||this.triggerSparkAtClient(t.clientX,t.clientY)}this.dragging.delete(t.pointerId),this.dragging.size<2&&(this.lastPinchDist=0),this.dragging.size===0&&(this.pointerDownMeta=null)},this._onWheel=t=>{t.preventDefault(),this.targetDistance=ln(this.targetDistance+t.deltaY*.013,12,44)},this.canvas.addEventListener("pointerdown",this._onPointerDown),this.canvas.addEventListener("pointermove",this._onPointerMove),this.canvas.addEventListener("pointerup",this._onPointerUp),this.canvas.addEventListener("pointercancel",this._onPointerUp),this.canvas.addEventListener("lostpointercapture",this._onPointerUp),this.canvas.addEventListener("wheel",this._onWheel,{passive:!1})}_startLoop(){const t=e=>{var u,d,f,g,m,_,p,w;if(!this.active)return;this.rafId=requestAnimationFrame(t);const i=this.lastTs?Math.min((e-this.lastTs)/1e3,.08):.016;if(this.lastTs=e,this.elapsed+=i,this.elapsed>=this.photoReleaseAt&&this.exitFocus(),this.introProgress<1&&(this.introElapsed+=i,this.introProgress=Math.min(1,this.introElapsed/this.introDuration),!this.introStarBurstDone&&this.introProgress>=.7&&(this.introStarBurstDone=!0,this.sparkBurst.trigger(this._crownVec,this.targetTheme.sparkColors),this.treeParticles.triggerPulse(this._crownVec),(u=this.ambientFireworks)==null||u.triggerWelcomeSalvo(),(((d=this.sceneStyle)==null?void 0:d.cartoonPace)??0)>0&&((f=this.cartoonFireworks)==null||f.triggerWelcomeSalvo())),!this.introUiRevealed&&this.introProgress>=.72&&(this.introUiRevealed=!0,this.onIntroReveal()),this.introProgress>=1&&!this.introCompleted&&(this.introCompleted=!0,this.onIntroComplete())),!this.dragging.size&&!this._handDetected&&this.autoRotate&&this.mode!=="FOCUS"&&!this.hoveredPhotoId)if(this.mode==="SCATTER")this.targetYaw+=i*.045;else{const x=((m=(g=this.sceneStyle)==null?void 0:g.camera)==null?void 0:m.yaw)??-Math.PI/2,v=.28;this.targetYaw>x+v?this._autoYawDir=-1:this.targetYaw<x-v&&(this._autoYawDir=1),this.targetYaw+=i*.026*(this._autoYawDir||1)}const s=1-Math.exp(-i*(this.introProgress<.9?3.2:11));this.yaw+=(this.targetYaw-this.yaw)*s,this.pitch+=(this.targetPitch-this.pitch)*s,this.distance+=(this.targetDistance-this.distance)*s;const r=this.mode==="SCATTER"||this.mode==="FOCUS"&&this.modeBeforeFocus==="SCATTER"?1:0;this.scatterFactor+=(r-this.scatterFactor)*(1-Math.exp(-i*3.4));const o=this.introCompleted&&this.scatterFactor<.03;this._advanceCountdown(i,o);const a=o&&!this.fireworkCountdown;this.photoFireworks.update(i,a,this.renderW,this.renderH,this.targetTheme.accent),this._lerpTheme(i),this._updateCamera();const l=this.renderH*.5/Math.tan(47*Math.PI/360);this.compositeMat.uniforms.u_time.value=this.elapsed,this._updateTree(i,l),this.sparkBurst.update(i,l);const c=this.mode==="FOCUS"||this.photoFireworks.playing||this.countdownElapsed!==null;(_=this.ambientFireworks)==null||_.update(i,this.elapsed,this.camera,l,this.introProgress,this.targetTheme.sparkColors,c),(w=this.cartoonFireworks)==null||w.update(i,this.elapsed,this.camera,l,this.introProgress,c||(((p=this.sceneStyle)==null?void 0:p.cartoonPace)??0)<=0);for(const x of this.shootingStars)x.update(i,this.camera,this.introProgress,this.lerpState.ribbonColor);this.photoWall.update(i,this.elapsed,this.camera,this.mode,this.focusedPhotoId,this.scatterFactor,this.introProgress,this.hoveredPhotoId),this._renderFrame(),this._firstFrameRendered||(this._firstFrameRendered=!0,this.onFirstFrame()),this.fpsFrames++;const h=e-this.fpsWindowStart;h>=500&&(this.currentFps=Math.round(this.fpsFrames*1e3/h),this.fpsFrames=0,this.fpsWindowStart=e,this._emitStatus())};this.rafId=requestAnimationFrame(t)}dispose(){var t,e,i,s,r,o,a;this.active=!1,cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibility),this.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.canvas.removeEventListener("pointerdown",this._onPointerDown),this.canvas.removeEventListener("pointermove",this._onPointerMove),this.canvas.removeEventListener("pointerup",this._onPointerUp),this.canvas.removeEventListener("pointercancel",this._onPointerUp),this.canvas.removeEventListener("lostpointercapture",this._onPointerUp),this.canvas.removeEventListener("wheel",this._onWheel),(t=this.mainTarget)==null||t.dispose(),(e=this.bloomA)==null||e.dispose(),(i=this.bloomB)==null||i.dispose(),this.extractMat.dispose(),this.blurMat.dispose(),this.compositeMat.dispose(),this.quadMesh.geometry.dispose(),this.treeParticles.dispose(),this.ribbonMesh.dispose(),(s=this.sceneDiorama)==null||s.dispose(),(r=this.skyLanterns)==null||r.dispose(),(o=this.ambientFireworks)==null||o.dispose(),(a=this.cartoonFireworks)==null||a.dispose(),this.sparkBurst.dispose();for(const l of this.shootingStars)l.dispose();this.photoWall.dispose(),this.photoFireworks.dispose(),this.renderer.dispose()}}var kr=typeof self<"u"?self:{};function Vm(n,t){t:{for(var e=["CLOSURE_FLAGS"],i=kr,s=0;s<e.length;s++)if((i=i[e[s]])==null){e=null;break t}e=i}return(n=e&&e[n])!=null?n:t}function Ts(){throw Error("Invalid UTF8")}function a0(n,t){return t=String.fromCharCode.apply(null,t),n==null?t:n+t}let Na,Tc;const tw=typeof TextDecoder<"u";let ew;const nw=typeof TextEncoder<"u";function Hm(n){if(nw)n=(ew||(ew=new TextEncoder)).encode(n);else{let e=0;const i=new Uint8Array(3*n.length);for(let s=0;s<n.length;s++){var t=n.charCodeAt(s);if(t<128)i[e++]=t;else{if(t<2048)i[e++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&s<n.length){const r=n.charCodeAt(++s);if(r>=56320&&r<=57343){t=1024*(t-55296)+r-56320+65536,i[e++]=t>>18|240,i[e++]=t>>12&63|128,i[e++]=t>>6&63|128,i[e++]=63&t|128;continue}s--}t=65533}i[e++]=t>>12|224,i[e++]=t>>6&63|128}i[e++]=63&t|128}}n=e===i.length?i:i.subarray(0,e)}return n}function Wm(n){kr.setTimeout((()=>{throw n}),0)}var ou,iw=Vm(610401301,!1),l0=Vm(748402147,!0);function c0(){var n=kr.navigator;return n&&(n=n.userAgent)?n:""}const h0=kr.navigator;function Sl(n){return Sl[" "](n),n}ou=h0&&h0.userAgentData||null,Sl[" "]=function(){};const Xm={};let Ro=null;function sw(n){const t=n.length;let e=3*t/4;e%3?e=Math.floor(e):"=.".indexOf(n[t-1])!=-1&&(e="=.".indexOf(n[t-2])!=-1?e-2:e-1);const i=new Uint8Array(e);let s=0;return(function(r,o){function a(c){for(;l<r.length;){const h=r.charAt(l++),u=Ro[h];if(u!=null)return u;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}qm();let l=0;for(;;){const c=a(-1),h=a(0),u=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),u!=64&&(o(h<<4&240|u>>2),d!=64&&o(u<<6&192|d))}})(n,(function(r){i[s++]=r})),s!==e?i.subarray(0,s):i}function qm(){if(!Ro){Ro={};var n="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let e=0;e<5;e++){const i=n.concat(t[e].split(""));Xm[e]=i;for(let s=0;s<i.length;s++){const r=i[s];Ro[r]===void 0&&(Ro[r]=s)}}}}var rw=typeof Uint8Array<"u",Ym=!(!(iw&&ou&&ou.brands.length>0)&&(c0().indexOf("Trident")!=-1||c0().indexOf("MSIE")!=-1))&&typeof btoa=="function";const u0=/[-_.]/g,ow={"-":"+",_:"/",".":"="};function aw(n){return ow[n]||""}function jm(n){if(!Ym)return sw(n);n=u0.test(n)?n.replace(u0,aw):n,n=atob(n);const t=new Uint8Array(n.length);for(let e=0;e<n.length;e++)t[e]=n.charCodeAt(e);return t}function Vu(n){return rw&&n!=null&&n instanceof Uint8Array}var Br={};function Gs(){return lw||(lw=new gi(null,Br))}function Hu(n){$m(Br);var t=n.g;return(t=t==null||Vu(t)?t:typeof t=="string"?jm(t):null)==null?t:n.g=t}var gi=class{h(){return new Uint8Array(Hu(this)||0)}constructor(n,t){if($m(t),this.g=n,n!=null&&n.length===0)throw Error("ByteString should be constructed with non-empty values")}};let lw,cw;function $m(n){if(n!==Br)throw Error("illegal external caller")}function Km(n,t){n.__closure__error__context__984382||(n.__closure__error__context__984382={}),n.__closure__error__context__984382.severity=t}function au(n){return Km(n=Error(n),"warning"),n}function Or(n,t){if(n!=null){var e=cw??(cw={}),i=e[n]||0;i>=t||(e[n]=i+1,Km(n=Error(),"incident"),Wm(n))}}function eo(){return typeof BigInt=="function"}var no=typeof Symbol=="function"&&typeof Symbol()=="symbol";function xi(n,t,e=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?e&&Symbol.for&&n?Symbol.for(n):n!=null?Symbol(n):Symbol():t}var hw=xi("jas",void 0,!0),d0=xi(void 0,"0di"),wo=xi(void 0,"1oa"),In=xi(void 0,Symbol()),uw=xi(void 0,"0ub"),dw=xi(void 0,"0ubs"),lu=xi(void 0,"0ubsb"),fw=xi(void 0,"0actk"),zr=xi("m_m","Pa",!0),f0=xi();const Zm={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},Jm=Object.defineProperties,Ft=no?hw:"Ga";var Ws;const p0=[];function Ko(n,t){no||Ft in n||Jm(n,Zm),n[Ft]|=t}function We(n,t){no||Ft in n||Jm(n,Zm),n[Ft]=t}function Zo(n){return Ko(n,34),n}function Ho(n){return Ko(n,8192),n}We(p0,7),Ws=Object.freeze(p0);var Gr={};function Fn(n,t){return t===void 0?n.h!==Vs&&!!(2&(0|n.v[Ft])):!!(2&t)&&n.h!==Vs}const Vs={};function Wu(n,t){if(n!=null){if(typeof n=="string")n=n?new gi(n,Br):Gs();else if(n.constructor!==gi)if(Vu(n))n=n.length?new gi(new Uint8Array(n),Br):Gs();else{if(!t)throw Error();n=void 0}}return n}class m0{constructor(t,e,i){this.g=t,this.h=e,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var pw=Object.freeze({});function Qm(n,t,e){const i=128&t?0:-1,s=n.length;var r;(r=!!s)&&(r=(r=n[s-1])!=null&&typeof r=="object"&&r.constructor===Object);const o=s+(r?-1:0);for(t=128&t?1:0;t<o;t++)e(t-i,n[t]);if(r){n=n[s-1];for(const a in n)!isNaN(a)&&e(+a,n[a])}}var tg={};function io(n){return 128&n?tg:void 0}function wl(n){return n.Na=!0,n}var mw=wl((n=>typeof n=="number")),g0=wl((n=>typeof n=="string")),gw=wl((n=>typeof n=="boolean")),bl=typeof kr.BigInt=="function"&&typeof kr.BigInt(0)=="bigint";function Dn(n){var t=n;if(g0(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(mw(t)&&!Number.isSafeInteger(t))throw Error(String(t));return bl?BigInt(n):n=gw(n)?n?"1":"0":g0(n)?n.trim()||"0":String(n)}var cu=wl((n=>bl?n>=vw&&n<=yw:n[0]==="-"?_0(n,_w):_0(n,xw)));const _w=Number.MIN_SAFE_INTEGER.toString(),vw=bl?BigInt(Number.MIN_SAFE_INTEGER):void 0,xw=Number.MAX_SAFE_INTEGER.toString(),yw=bl?BigInt(Number.MAX_SAFE_INTEGER):void 0;function _0(n,t){if(n.length>t.length)return!1;if(n.length<t.length||n===t)return!0;for(let e=0;e<n.length;e++){const i=n[e],s=t[e];if(i>s)return!1;if(i<s)return!0}}const Mw=typeof Uint8Array.prototype.slice=="function";let Sw,Te=0,Ue=0;function v0(n){const t=n>>>0;Te=t,Ue=(n-t)/4294967296>>>0}function Vr(n){if(n<0){v0(-n);const[t,e]=Yu(Te,Ue);Te=t>>>0,Ue=e>>>0}else v0(n)}function Xu(n){const t=Sw||(Sw=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+n,!0),Ue=0,Te=t.getUint32(0,!0)}function eg(n,t){const e=4294967296*t+(n>>>0);return Number.isSafeInteger(e)?e:Wo(n,t)}function ww(n,t){return Dn(eo()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(n>>>0)):Wo(n,t))}function ng(n,t){return eo()?Dn(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(n)))):Dn(qu(n,t))}function Wo(n,t){if(n>>>=0,(t>>>=0)<=2097151)var e=""+(4294967296*t+n);else eo()?e=""+(BigInt(t)<<BigInt(32)|BigInt(n)):(n=(16777215&n)+6777216*(e=16777215&(n>>>24|t<<8))+6710656*(t=t>>16&65535),e+=8147497*t,t*=2,n>=1e7&&(e+=n/1e7>>>0,n%=1e7),e>=1e7&&(t+=e/1e7>>>0,e%=1e7),e=t+x0(e)+x0(n));return e}function x0(n){return n=String(n),"0000000".slice(n.length)+n}function qu(n,t){if(2147483648&t)if(eo())n=""+(BigInt(0|t)<<BigInt(32)|BigInt(n>>>0));else{const[e,i]=Yu(n,t);n="-"+Wo(e,i)}else n=Wo(n,t);return n}function El(n){if(n.length<16)Vr(Number(n));else if(eo())n=BigInt(n),Te=Number(n&BigInt(4294967295))>>>0,Ue=Number(n>>BigInt(32)&BigInt(4294967295));else{const t=+(n[0]==="-");Ue=Te=0;const e=n.length;for(let i=t,s=(e-t)%6+t;s<=e;i=s,s+=6){const r=Number(n.slice(i,s));Ue*=1e6,Te=1e6*Te+r,Te>=4294967296&&(Ue+=Math.trunc(Te/4294967296),Ue>>>=0,Te>>>=0)}if(t){const[i,s]=Yu(Te,Ue);Te=i,Ue=s}}}function Yu(n,t){return t=~t,n?n=1+~n:t+=1,[n,t]}function ni(n){return Array.prototype.slice.call(n)}const Jo=typeof BigInt=="function"?BigInt.asIntN:void 0,bw=typeof BigInt=="function"?BigInt.asUintN:void 0,Hs=Number.isSafeInteger,Tl=Number.isFinite,Hr=Math.trunc,Ew=Dn(0);function Lo(n){if(n!=null&&typeof n!="number")throw Error(`Value of float/double field must be a number, found ${typeof n}: ${n}`);return n}function mi(n){return n==null||typeof n=="number"?n:n==="NaN"||n==="Infinity"||n==="-Infinity"?Number(n):void 0}function Xo(n){if(n!=null&&typeof n!="boolean"){var t=typeof n;throw Error(`Expected boolean but got ${t!="object"?t:n?Array.isArray(n)?"array":t:"null"}: ${n}`)}return n}function ig(n){return n==null||typeof n=="boolean"?n:typeof n=="number"?!!n:void 0}const Tw=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Qo(n){switch(typeof n){case"bigint":return!0;case"number":return Tl(n);case"string":return Tw.test(n);default:return!1}}function so(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Tl(n)?0|n:void 0}function sg(n){if(n==null)return n;if(typeof n=="string"&&n)n=+n;else if(typeof n!="number")return;return Tl(n)?n>>>0:void 0}function rg(n){const t=n.length;return(n[0]==="-"?t<20||t===20&&n<="-9223372036854775808":t<19||t===19&&n<="9223372036854775807")?n:(El(n),qu(Te,Ue))}function ju(n){if(n=Hr(n),!Hs(n)){Vr(n);var t=Te,e=Ue;(n=2147483648&e)&&(e=~e>>>0,(t=1+~t>>>0)==0&&(e=e+1>>>0)),n=typeof(t=eg(t,e))=="number"?n?-t:t:n?"-"+t:t}return n}function og(n){var t=Hr(Number(n));return Hs(t)?String(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),rg(n))}function ag(n){var t=Hr(Number(n));return Hs(t)?Dn(t):((t=n.indexOf("."))!==-1&&(n=n.substring(0,t)),eo()?Dn(Jo(64,BigInt(n))):Dn(rg(n)))}function lg(n){return Hs(n)?n=Dn(ju(n)):(n=Hr(n),Hs(n)?n=String(n):(Vr(n),n=qu(Te,Ue)),n=Dn(n)),n}function ll(n){const t=typeof n;return n==null?n:t==="bigint"?Dn(Jo(64,n)):Qo(n)?t==="string"?ag(n):lg(n):void 0}function cg(n){if(typeof n!="string")throw Error();return n}function ta(n){if(n!=null&&typeof n!="string")throw Error();return n}function Je(n){return n==null||typeof n=="string"?n:void 0}function $u(n,t,e,i){return n!=null&&n[zr]===Gr?n:Array.isArray(n)?((i=(e=0|n[Ft])|32&i|2&i)!==e&&We(n,i),new t(n)):(e?2&i?((n=t[d0])||(Zo((n=new t).v),n=t[d0]=n),t=n):t=new t:t=void 0,t)}function Aw(n,t,e){if(t)t:{if(!Qo(t=n))throw au("int64");switch(typeof t){case"string":t=ag(t);break t;case"bigint":t=Dn(Jo(64,t));break t;default:t=lg(t)}}else t=ll(n);return(n=t)==null?e?Ew:void 0:n}const Pw={};let Cw=(function(){try{return Sl(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class Ac{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,e){return this.g.set(t,e),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,e){return this.g.forEach(t,e)}[Symbol.iterator](){return this.entries()}}const Rw=Cw?(Object.setPrototypeOf(Ac.prototype,Map.prototype),Object.defineProperties(Ac.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),Ac):class extends Map{constructor(){super()}};function y0(n){return n}function Pc(n){if(2&n.J)throw Error("Cannot mutate an immutable Map")}var Vi=class extends Rw{constructor(n,t,e=y0,i=y0){super(),this.J=0|n[Ft],this.K=t,this.S=e,this.fa=this.K?Lw:i;for(let s=0;s<n.length;s++){const r=n[s],o=e(r[0],!1,!0);let a=r[1];t?a===void 0&&(a=null):a=i(r[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(n){return Ho(Array.from(super.entries(),n))}clear(){Pc(this),super.clear()}delete(n){return Pc(this),super.delete(this.S(n,!0,!1))}entries(){if(this.K){var n=super.keys();n=new m0(n,Iw,this)}else n=super.entries();return n}values(){if(this.K){var n=super.keys();n=new m0(n,Vi.prototype.get,this)}else n=super.values();return n}forEach(n,t){this.K?super.forEach(((e,i,s)=>{n.call(t,s.get(i),i,s)})):super.forEach(n,t)}set(n,t){return Pc(this),(n=this.S(n,!0,!1))==null?this:t==null?(super.delete(n),this):super.set(n,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(n){const t=this.S(n[0],!1,!0);n=n[1],n=this.K?n===void 0?null:n:this.fa(n,!1,!0,void 0,!1,this.J),super.set(t,n)}has(n){return super.has(this.S(n,!1,!1))}get(n){n=this.S(n,!1,!1);const t=super.get(n);if(t!==void 0){var e=this.K;return e?((e=this.fa(t,!1,!0,e,this.ra,this.J))!==t&&super.set(n,e),e):t}}[Symbol.iterator](){return this.entries()}};function Lw(n,t,e,i,s,r){return n=$u(n,i,e,r),s&&(n=Zu(n)),n}function Iw(n){return[n,this.get(n)]}let Dw;function M0(){return Dw||(Dw=new Vi(Zo([]),void 0,void 0,void 0,Pw))}function Al(n){return In?n[In]:void 0}function cl(n,t){for(const e in n)!isNaN(e)&&t(n,+e,n[e])}Vi.prototype.toJSON=void 0;var hu=class{};const Fw={Ka:!0};function Uw(n,t){t<100||Or(dw,1)}function Pl(n,t,e,i){const s=i!==void 0;i=!!i;var r,o=In;!s&&no&&o&&(r=n[o])&&cl(r,Uw),o=[];var a=n.length;let l;r=4294967295;let c=!1;const h=!!(64&t),u=h?128&t?0:-1:void 0;1&t||(l=a&&n[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?r=--a:l=void 0,!h||128&t||s||(c=!0,r=r-u+u)),t=void 0;for(var d=0;d<a;d++){let f=n[d];if(f!=null&&(f=e(f,i))!=null)if(h&&d>=r){const g=d-u;(t??(t={}))[g]=f}else o[d]=f}if(l)for(let f in l){if((a=l[f])==null||(a=e(a,i))==null)continue;let g;d=+f,h&&!Number.isNaN(d)&&(g=d+u)<r?o[g]=a:(t??(t={}))[f]=a}return t&&(c?o.push(t):o[r]=t),s&&In&&(n=Al(n))&&n instanceof hu&&(o[In]=(function(f){const g=new hu;return cl(f,((m,_,p)=>{g[_]=ni(p)})),g.da=f.da,g})(n)),o}function Nw(n){return n[0]=qo(n[0]),n[1]=qo(n[1]),n}function qo(n){switch(typeof n){case"number":return Number.isFinite(n)?n:""+n;case"bigint":return cu(n)?Number(n):""+n;case"boolean":return n?1:0;case"object":if(Array.isArray(n)){var t=0|n[Ft];return n.length===0&&1&t?void 0:Pl(n,t,qo)}if(n!=null&&n[zr]===Gr)return hg(n);if(n instanceof gi){if((t=n.g)==null)n="";else if(typeof t=="string")n=t;else{if(Ym){for(var e="",i=0,s=t.length-10240;i<s;)e+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));e+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(e)}else{e===void 0&&(e=0),qm(),e=Xm[e],i=Array(Math.floor(t.length/3)),s=e[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var r=t[c],o=t[c+1],a=t[c+2],l=e[r>>2];r=e[(3&r)<<4|o>>4],o=e[(15&o)<<2|a>>6],a=e[63&a],i[h++]=l+r+o+a}switch(l=0,a=s,t.length-c){case 2:a=e[(15&(l=t[c+1]))<<2]||s;case 1:t=t[c],i[h]=e[t>>2]+e[(3&t)<<4|l>>4]+a+s}t=i.join("")}n=n.g=t}return n}return n instanceof Vi?n=n.size!==0?n.V(Nw):void 0:void 0}return n}let kw,Bw;function hg(n){return Pl(n=n.v,0|n[Ft],qo)}function Us(n,t){return ug(n,t[0],t[1])}function ug(n,t,e,i=0){if(n==null){var s=32;e?(n=[e],s|=128):n=[],t&&(s=-16760833&s|(1023&t)<<14)}else{if(!Array.isArray(n))throw Error("narr");if(s=0|n[Ft],l0&&1&s)throw Error("rfarr");if(2048&s&&!(2&s)&&(function(){if(l0)throw Error("carr");Or(fw,5)})(),256&s)throw Error("farr");if(64&s)return(s|i)!==s&&We(n,s|i),n;if(e&&(s|=128,e!==n[0]))throw Error("mid");t:{s|=64;var r=(e=n).length;if(r){var o=r-1;const l=e[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&s?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(r=+a)<o&&(e[r+t]=l[a],delete l[a]);s=-16760833&s|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,r-(128&s?0:-1)))>1024)throw Error("spvt");s=-16760833&s|(1023&a)<<14}}}return We(n,64|s|i),n}function Ow(n,t){if(typeof n!="object")return n;if(Array.isArray(n)){var e=0|n[Ft];return n.length===0&&1&e?void 0:S0(n,e,t)}if(n!=null&&n[zr]===Gr)return w0(n);if(n instanceof Vi){if(2&(t=n.J))return n;if(!n.size)return;if(e=Zo(n.V()),n.K)for(n=0;n<e.length;n++){const i=e[n];let s=i[1];s=s==null||typeof s!="object"?void 0:s!=null&&s[zr]===Gr?w0(s):Array.isArray(s)?S0(s,0|s[Ft],!!(32&t)):void 0,i[1]=s}return e}return n instanceof gi?n:void 0}function S0(n,t,e){return 2&t||(!e||4096&t||16&t?n=ro(n,t,!1,e&&!(16&t)):(Ko(n,34),4&t&&Object.freeze(n))),n}function Ku(n,t,e){return n=new n.constructor(t),e&&(n.h=Vs),n.m=Vs,n}function w0(n){const t=n.v,e=0|t[Ft];return Fn(n,e)?n:Ju(n,t,e)?Ku(n,t):ro(t,e)}function ro(n,t,e,i){return i??(i=!!(34&t)),n=Pl(n,t,Ow,i),i=32,e&&(i|=2),We(n,t=16769217&t|i),n}function Zu(n){const t=n.v,e=0|t[Ft];return Fn(n,e)?Ju(n,t,e)?Ku(n,t,!0):new n.constructor(ro(t,e,!1)):n}function oo(n){if(n.h!==Vs)return!1;var t=n.v;return Ko(t=ro(t,0|t[Ft]),2048),n.v=t,n.h=void 0,n.m=void 0,!0}function ao(n){if(!oo(n)&&Fn(n,0|n.v[Ft]))throw Error()}function Xs(n,t){t===void 0&&(t=0|n[Ft]),32&t&&!(4096&t)&&We(n,4096|t)}function Ju(n,t,e){return!!(2&e)||!(!(32&e)||4096&e)&&(We(t,2|e),n.h=Vs,!0)}const dg=Dn(0),es={};function Ae(n,t,e,i,s){if((t=Hi(n.v,t,e,s))!==null||i&&n.m!==Vs)return t}function Hi(n,t,e,i){if(t===-1)return null;const s=t+(e?0:-1),r=n.length-1;let o,a;if(!(r<1+(e?0:-1))){if(s>=r)if(o=n[r],o!=null&&typeof o=="object"&&o.constructor===Object)e=o[t],a=!0;else{if(s!==r)return;e=o}else e=n[s];if(i&&e!=null){if((i=i(e))==null)return i;if(!Object.is(i,e))return a?o[t]=i:n[s]=i,i}return e}}function me(n,t,e,i){ao(n),ze(n=n.v,0|n[Ft],t,e,i)}function ze(n,t,e,i,s){const r=e+(s?0:-1);var o=n.length-1;if(o>=1+(s?0:-1)&&r>=o){const a=n[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[e]=i,t}return r<=o?(n[r]=i,t):(i!==void 0&&(e>=(o=(t??(t=0|n[Ft]))>>14&1023||536870912)?i!=null&&(n[o+(s?0:-1)]={[e]:i}):n[r]=i),t)}function Is(){return pw===void 0?2:4}function Ds(n,t,e,i,s){let r=n.v,o=0|r[Ft];i=Fn(n,o)?1:i,s=!!s||i===3,i===2&&oo(n)&&(r=n.v,o=0|r[Ft]);let a=(n=Qu(r,t))===Ws?7:0|n[Ft],l=td(a,o);var c=!(4&l);if(c){4&l&&(n=ni(n),a=0,l=ks(l,o),o=ze(r,o,t,n));let h=0,u=0;for(;h<n.length;h++){const d=e(n[h]);d!=null&&(n[u++]=d)}u<h&&(n.length=u),e=-513&(4|l),l=e&=-1025,l&=-4097}return l!==a&&(We(n,l),2&l&&Object.freeze(n)),fg(n,l,r,o,t,i,c,s)}function fg(n,t,e,i,s,r,o,a){let l=t;return r===1||r===4&&(2&t||!(16&t)&&32&i)?Ns(t)||((t|=!n.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&We(n,t),Object.freeze(n)):(r===2&&Ns(t)&&(n=ni(n),l=0,t=ks(t,i),i=ze(e,i,s,n)),Ns(t)||(a||(t|=16),t!==l&&We(n,t))),2&t||!(4096&t||16&t)||Xs(e,i),n}function Qu(n,t,e){return n=Hi(n,t,e),Array.isArray(n)?n:Ws}function td(n,t){return 2&t&&(n|=2),1|n}function Ns(n){return!!(2&n)&&!!(4&n)||!!(256&n)}function pg(n){return Wu(n,!0)}function mg(n){n=ni(n);for(let t=0;t<n.length;t++){const e=n[t]=ni(n[t]);Array.isArray(e[1])&&(e[1]=Zo(e[1]))}return Ho(n)}function os(n,t,e,i){ao(n),ze(n=n.v,0|n[Ft],t,(i==="0"?Number(e)===0:e===i)?void 0:e)}function lo(n,t,e){if(2&t)throw Error();const i=io(t);let s=Qu(n,e,i),r=s===Ws?7:0|s[Ft],o=td(r,t);return(2&o||Ns(o)||16&o)&&(o===r||Ns(o)||We(s,o),s=ni(s),r=0,o=ks(o,t),ze(n,t,e,s,i)),o&=-13,o!==r&&We(s,o),s}function Cc(n,t){var e=o1;return nd(ed(n=n.v),n,void 0,e)===t?t:-1}function ed(n){if(no)return n[wo]??(n[wo]=new Map);if(wo in n)return n[wo];const t=new Map;return Object.defineProperty(n,wo,{value:t}),t}function gg(n,t,e,i,s){const r=ed(n),o=nd(r,n,t,e,s);return o!==i&&(o&&(t=ze(n,t,o,void 0,s)),r.set(e,i)),t}function nd(n,t,e,i,s){let r=n.get(i);if(r!=null)return r;r=0;for(let o=0;o<i.length;o++){const a=i[o];Hi(t,a,s)!=null&&(r!==0&&(e=ze(t,e,r,void 0,s)),r=a)}return n.set(i,r),r}function id(n,t,e){let i=0|n[Ft];const s=io(i),r=Hi(n,e,s);let o;if(r!=null&&r[zr]===Gr){if(!Fn(r))return oo(r),r.v;o=r.v}else Array.isArray(r)&&(o=r);if(o){const a=0|o[Ft];2&a&&(o=ro(o,a))}return o=Us(o,t),o!==r&&ze(n,i,e,o,s),o}function _g(n,t,e,i,s){let r=!1;if((i=Hi(n,i,s,(o=>{const a=$u(o,e,!1,t);return r=a!==o&&a!=null,a})))!=null)return r&&!Fn(i)&&Xs(n,t),i}function oe(n,t,e,i){let s=n.v,r=0|s[Ft];if((t=_g(s,r,t,e,i))==null)return t;if(r=0|s[Ft],!Fn(n,r)){const o=Zu(t);o!==t&&(oo(n)&&(s=n.v,r=0|s[Ft]),r=ze(s,r,e,t=o,i),Xs(s,r))}return t}function vg(n,t,e,i,s,r,o,a){var l=Fn(n,e);r=l?1:r,o=!!o||r===3,l=a&&!l,(r===2||l)&&oo(n)&&(e=0|(t=n.v)[Ft]);var c=(n=Qu(t,s))===Ws?7:0|n[Ft],h=td(c,e);if(a=!(4&h)){var u=n,d=e;const f=!!(2&h);f&&(d|=2);let g=!f,m=!0,_=0,p=0;for(;_<u.length;_++){const w=$u(u[_],i,!1,d);if(w instanceof i){if(!f){const x=Fn(w);g&&(g=!x),m&&(m=x)}u[p++]=w}}p<_&&(u.length=p),h|=4,h=m?-4097&h:4096|h,h=g?8|h:-9&h}if(h!==c&&(We(n,h),2&h&&Object.freeze(n)),l&&!(8&h||!n.length&&(r===1||r===4&&(2&h||!(16&h)&&32&e)))){for(Ns(h)&&(n=ni(n),h=ks(h,e),e=ze(t,e,s,n)),i=n,l=h,c=0;c<i.length;c++)(u=i[c])!==(h=Zu(u))&&(i[c]=h);l|=8,We(n,h=l=i.length?4096|l:-4097&l)}return fg(n,h,t,e,s,r,a,o)}function Wi(n,t,e){const i=n.v;return vg(n,i,0|i[Ft],t,e,Is(),!1,!0)}function xg(n){return n==null&&(n=void 0),n}function Ot(n,t,e,i,s){return me(n,e,i=xg(i),s),i&&!Fn(i)&&Xs(n.v),n}function No(n,t,e,i){t:{var s=i=xg(i);ao(n);const r=n.v;let o=0|r[Ft];if(s==null){const a=ed(r);if(nd(a,r,o,e)!==t)break t;a.set(e,0)}else o=gg(r,o,e,t);ze(r,o,t,s)}i&&!Fn(i)&&Xs(n.v)}function ks(n,t){return-273&(2&t?2|n:-3&n)}function sd(n,t,e,i){var s=i;ao(n),n=vg(n,i=n.v,0|i[Ft],e,t,2,!0),s=s??new e,n.push(s),t=e=n===Ws?7:0|n[Ft],(s=Fn(s))?(e&=-9,n.length===1&&(e&=-4097)):e|=4096,e!==t&&We(n,e),s||Xs(i)}function Wn(n,t,e){return so(Ae(n,t,void 0,e))}function De(n,t){return Ae(n,t,void 0,void 0,mi)??0}function Xi(n,t,e){if(e!=null){if(typeof e!="number"||!Tl(e))throw au("int32");e|=0}me(n,t,e)}function Bt(n,t,e){me(n,t,Lo(e))}function Un(n,t,e){os(n,t,ta(e),"")}function hl(n,t,e){{ao(n);const o=n.v;let a=0|o[Ft];if(e==null)ze(o,a,t);else{var i=n=e===Ws?7:0|e[Ft],s=Ns(n),r=s||Object.isFrozen(e);for(s||(n=0),r||(e=ni(e),i=0,n=ks(n,a),r=!1),n|=5,n|=(4&n?512&n?512:1024&n?1024:0:void 0)??1024,s=0;s<e.length;s++){const l=e[s],c=cg(l);Object.is(l,c)||(r&&(e=ni(e),i=0,n=ks(n,a),r=!1),e[s]=c)}n!==i&&(r&&(e=ni(e),n=ks(n,a)),We(e,n)),ze(o,a,t,e)}}}function Cl(n,t,e){ao(n),Ds(n,t,Je,2,!0).push(cg(e))}var dr=class{constructor(n,t,e){if(this.buffer=n,e&&!t)throw Error();this.g=t}};function rd(n,t){if(typeof n=="string")return new dr(jm(n),t);if(Array.isArray(n))return new dr(new Uint8Array(n),t);if(n.constructor===Uint8Array)return new dr(n,!1);if(n.constructor===ArrayBuffer)return n=new Uint8Array(n),new dr(n,!1);if(n.constructor===gi)return t=Hu(n)||new Uint8Array(0),new dr(t,!0,n);if(n instanceof Uint8Array)return n=n.constructor===Uint8Array?n:new Uint8Array(n.buffer,n.byteOffset,n.byteLength),new dr(n,!1);throw Error()}function od(n,t){let e,i=0,s=0,r=0;const o=n.h;let a=n.g;do e=o[a++],i|=(127&e)<<r,r+=7;while(r<32&&128&e);if(r>32)for(s|=(127&e)>>4,r=3;r<32&&128&e;r+=7)e=o[a++],s|=(127&e)<<r;if(Bs(n,a),!(128&e))return t(i>>>0,s>>>0);throw Error()}function ad(n){let t=0,e=n.g;const i=e+10,s=n.h;for(;e<i;){const r=s[e++];if(t|=r,(128&r)==0)return Bs(n,e),!!(127&t)}throw Error()}function gs(n){const t=n.h;let e=n.g,i=t[e++],s=127&i;if(128&i&&(i=t[e++],s|=(127&i)<<7,128&i&&(i=t[e++],s|=(127&i)<<14,128&i&&(i=t[e++],s|=(127&i)<<21,128&i&&(i=t[e++],s|=i<<28,128&i&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++]&&128&t[e++])))))throw Error();return Bs(n,e),s}function vi(n){return gs(n)>>>0}function ul(n){var t=n.h;const e=n.g;var i=t[e],s=t[e+1];const r=t[e+2];return t=t[e+3],Bs(n,n.g+4),n=2*((s=(i<<0|s<<8|r<<16|t<<24)>>>0)>>31)+1,i=s>>>23&255,s&=8388607,i==255?s?NaN:n*(1/0):i==0?1401298464324817e-60*n*s:n*Math.pow(2,i-150)*(s+8388608)}function zw(n){return gs(n)}function Bs(n,t){if(n.g=t,t>n.l)throw Error()}function yg(n,t){if(t<0)throw Error();const e=n.g;if((t=e+t)>n.l)throw Error();return n.g=t,e}function Mg(n,t){if(t==0)return Gs();var e=yg(n,t);return n.Y&&n.j?e=n.h.subarray(e,e+t):(n=n.h,e=e===(t=e+t)?new Uint8Array(0):Mw?n.slice(e,t):new Uint8Array(n.subarray(e,t))),e.length==0?Gs():new gi(e,Br)}var b0=[];function Sg(n,t,e,i){if(dl.length){const s=dl.pop();return s.o(i),s.g.init(n,t,e,i),s}return new Gw(n,t,e,i)}function wg(n){n.g.clear(),n.l=-1,n.h=-1,dl.length<100&&dl.push(n)}function bg(n){var t=n.g;if(t.g==t.l)return!1;n.m=n.g.g;var e=vi(n.g);if(t=e>>>3,!((e&=7)>=0&&e<=5)||t<1)throw Error();return n.l=t,n.h=e,!0}function el(n){switch(n.h){case 0:n.h!=0?el(n):ad(n.g);break;case 1:Bs(n=n.g,n.g+8);break;case 2:if(n.h!=2)el(n);else{var t=vi(n.g);Bs(n=n.g,n.g+t)}break;case 5:Bs(n=n.g,n.g+4);break;case 3:for(t=n.l;;){if(!bg(n))throw Error();if(n.h==4){if(n.l!=t)throw Error();break}el(n)}break;default:throw Error()}}function ea(n,t,e){const i=n.g.l;var s=vi(n.g);let r=(s=n.g.g+s)-i;if(r<=0&&(n.g.l=s,e(t,n,void 0,void 0,void 0),r=s-n.g.g),r)throw Error();return n.g.g=s,n.g.l=i,t}function ld(n){var t=vi(n.g),e=yg(n=n.g,t);if(n=n.h,tw){var i,s=n;(i=Tc)||(i=Tc=new TextDecoder("utf-8",{fatal:!0})),t=e+t,s=e===0&&t===s.length?s:s.subarray(e,t);try{var r=i.decode(s)}catch(a){if(Na===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Na=!0}catch{Na=!1}}throw!Na&&(Tc=void 0),a}}else{t=(r=e)+t,e=[];let a,l=null;for(;r<t;){var o=n[r++];o<128?e.push(o):o<224?r>=t?Ts():(a=n[r++],o<194||(192&a)!=128?(r--,Ts()):e.push((31&o)<<6|63&a)):o<240?r>=t-1?Ts():(a=n[r++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=n[r++]))!=128?(r--,Ts()):e.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?r>=t-2?Ts():(a=n[r++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=n[r++]))!=128||(192&(s=n[r++]))!=128?(r--,Ts()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&s,o-=65536,e.push(55296+(o>>10&1023),56320+(1023&o)))):Ts(),e.length>=8192&&(l=a0(l,e),e.length=0)}r=a0(l,e)}return r}function Eg(n){const t=vi(n.g);return Mg(n.g,t)}function Rl(n,t,e){var i=vi(n.g);for(i=n.g.g+i;n.g.g<i;)e.push(t(n.g))}var Gw=class{constructor(n,t,e,i){if(b0.length){const s=b0.pop();s.init(n,t,e,i),n=s}else n=new class{constructor(s,r,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(s,r,o,a)}init(s,r,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,s&&(s=rd(s,this.ea),this.h=s.buffer,this.j=s.g,this.m=r||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(n,t,e,i);this.g=n,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:n=!1}={}){this.ha=n}},dl=[];function E0(n){return n?/^\d+$/.test(n)?(El(n),new uu(Te,Ue)):null:Vw||(Vw=new uu(0,0))}var uu=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Vw;function T0(n){return n?/^-?\d+$/.test(n)?(El(n),new du(Te,Ue)):null:Hw||(Hw=new du(0,0))}var du=class{constructor(n,t){this.h=n>>>0,this.g=t>>>0}};let Hw;function Tr(n,t,e){for(;e>0||t>127;)n.g.push(127&t|128),t=(t>>>7|e<<25)>>>0,e>>>=7;n.g.push(t)}function co(n,t){for(;t>127;)n.g.push(127&t|128),t>>>=7;n.g.push(t)}function Ll(n,t){if(t>=0)co(n,t);else{for(let e=0;e<9;e++)n.g.push(127&t|128),t>>=7;n.g.push(1)}}function cd(n){var t=Te;n.g.push(t>>>0&255),n.g.push(t>>>8&255),n.g.push(t>>>16&255),n.g.push(t>>>24&255)}function Wr(n,t){t.length!==0&&(n.l.push(t),n.h+=t.length)}function Xn(n,t,e){co(n.g,8*t+e)}function hd(n,t){return Xn(n,t,2),t=n.g.end(),Wr(n,t),t.push(n.h),t}function ud(n,t){var e=t.pop();for(e=n.h+n.g.length()-e;e>127;)t.push(127&e|128),e>>>=7,n.h++;t.push(e),n.h++}function Il(n,t,e){Xn(n,t,2),co(n.g,e.length),Wr(n,n.g.end()),Wr(n,e)}function fl(n,t,e,i){e!=null&&(t=hd(n,t),i(e,n),ud(n,t))}function yi(){const n=class{constructor(){throw Error()}};return Object.setPrototypeOf(n,n.prototype),n}var dd=yi(),Tg=yi(),fd=yi(),pd=yi(),md=yi(),Ag=yi(),Ww=yi(),Dl=yi(),Pg=yi(),Cg=yi();function Mi(n,t,e){var i=n.v;In&&In in i&&(i=i[In])&&delete i[t.g],t.h?t.j(n,t.h,t.g,e,t.l):t.j(n,t.g,e,t.l)}var Ut=class{constructor(n,t){this.v=ug(n,t,void 0,2048)}toJSON(){return hg(this)}j(){var s;var n=E4,t=this.v,e=n.g,i=In;if(no&&i&&((s=t[i])==null?void 0:s[e])!=null&&Or(uw,3),t=n.g,f0&&In&&f0===void 0&&(i=(e=this.v)[In])&&(i=i.da))try{i(e,t,Fw)}catch(r){Wm(r)}return n.h?n.m(this,n.h,n.g,n.l):n.m(this,n.g,n.defaultValue,n.l)}clone(){const n=this.v,t=0|n[Ft];return Ju(this,n,t)?Ku(this,n,!0):new this.constructor(ro(n,t,!1))}};Ut.prototype[zr]=Gr,Ut.prototype.toString=function(){return this.v.toString()};var ho=class{constructor(n,t,e){this.g=n,this.h=t,n=dd,this.l=!!n&&e===n||!1}};function Fl(n,t){return new ho(n,t,dd)}function Rg(n,t,e,i,s){fl(n,e,Fg(t,i),s)}const Xw=Fl((function(n,t,e,i,s){return n.h===2&&(ea(n,id(t,i,e),s),!0)}),Rg),qw=Fl((function(n,t,e,i,s){return n.h===2&&(ea(n,id(t,i,e),s),!0)}),Rg);var Ul=Symbol(),Nl=Symbol(),fu=Symbol(),A0=Symbol(),P0=Symbol();let Lg,Ig;function qs(n,t,e,i){var s=i[n];if(s)return s;(s={}).qa=i,s.T=(function(u){switch(typeof u){case"boolean":return kw||(kw=[0,void 0,!0]);case"number":return u>0?void 0:u===0?Bw||(Bw=[0,void 0]):[-u,void 0];case"string":return[0,u];case"object":return u}})(i[0]);var r=i[1];let o=1;r&&r.constructor===Object&&(s.ba=r,typeof(r=i[++o])=="function"&&(s.ma=!0,Lg??(Lg=r),Ig??(Ig=i[o+1]),r=i[o+=2]));const a={};for(;r&&Array.isArray(r)&&r.length&&typeof r[0]=="number"&&r[0]>0;){for(var l=0;l<r.length;l++)a[r[l]]=r;r=i[++o]}for(l=1;r!==void 0;){let u;typeof r=="number"&&(l+=r,r=i[++o]);var c=void 0;if(r instanceof ho?u=r:(u=Xw,o--),u==null?void 0:u.l){r=i[++o],c=i;var h=o;typeof r=="function"&&(r=r(),c[h]=r),c=r}for(h=l+1,typeof(r=i[++o])=="number"&&r<0&&(h-=r,r=i[++o]);l<h;l++){const d=a[l];c?e(s,l,u,c,d):t(s,l,u,d)}}return i[n]=s}function Dg(n){return Array.isArray(n)?n[0]instanceof ho?n:[qw,n]:[n,void 0]}function Fg(n,t){return n instanceof Ut?n.v:Array.isArray(n)?Us(n,t):void 0}function gd(n,t,e,i){const s=e.g;n[t]=i?(r,o,a)=>s(r,o,a,i):s}function _d(n,t,e,i,s){const r=e.g;let o,a;n[t]=(l,c,h)=>r(l,c,h,a||(a=qs(Nl,gd,_d,i).T),o||(o=vd(i)),s)}function vd(n){let t=n[fu];if(t!=null)return t;const e=qs(Nl,gd,_d,n);return t=e.ma?(i,s)=>Lg(i,s,e):(i,s)=>{for(;bg(s)&&s.h!=4;){var r=s.l,o=e[r];if(o==null){var a=e.ba;a&&(a=a[r])&&(a=jw(a))!=null&&(o=e[r]=a)}if(o==null||!o(s,i,r)){if(o=(a=s).m,el(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=Mg(a.g,l);o=void 0,a=i,l&&((o=a[In]??(a[In]=new hu))[r]??(o[r]=[])).push(l)}}return(i=Al(i))&&(i.da=e.qa[P0]),!0},n[fu]=t,n[P0]=Yw.bind(n),t}function Yw(n,t,e,i){var s=this[Nl];const r=this[fu],o=Us(void 0,s.T),a=Al(n);if(a){var l=!1,c=s.ba;if(c){if(s=(h,u,d)=>{if(d.length!==0)if(c[u])for(const f of d){h=Sg(f);try{l=!0,r(o,h)}finally{wg(h)}}else i==null||i(n,u,d)},t==null)cl(a,s);else if(a!=null){const h=a[t];h&&s(a,t,h)}if(l){let h=0|n[Ft];if(2&h&&2048&h&&!(e!=null&&e.Ka))throw Error();const u=io(h),d=(f,g)=>{if(Hi(n,f,u)!=null){if((e==null?void 0:e.Qa)===1)return;throw Error()}g!=null&&(h=ze(n,h,f,g,u)),delete a[f]};t==null?Qm(o,0|o[Ft],((f,g)=>{d(f,g)})):d(t,Hi(o,t,u))}}}}function jw(n){const t=(n=Dg(n))[0].g;if(n=n[1]){const e=vd(n),i=qs(Nl,gd,_d,n).T;return(s,r,o)=>t(s,r,o,i,e)}return t}function kl(n,t,e){n[t]=e.h}function Bl(n,t,e,i){let s,r;const o=e.h;n[t]=(a,l,c)=>o(a,l,c,r||(r=qs(Ul,kl,Bl,i).T),s||(s=Ug(i)))}function Ug(n){let t=n[A0];if(!t){const e=qs(Ul,kl,Bl,n);t=(i,s)=>Ng(i,s,e),n[A0]=t}return t}function Ng(n,t,e){Qm(n,0|n[Ft],((i,s)=>{if(s!=null){var r=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=Dg(l))[0].h;if(l=l[1]){const h=Ug(l),u=qs(Ul,kl,Bl,l).T;l=o.ma?Ig(u,h):(d,f,g)=>c(d,f,g,u,h)}else l=c;return o[a]=l}})(e,i);r?r(t,s,i):i<500||Or(lu,3)}})),(n=Al(n))&&cl(n,((i,s,r)=>{for(Wr(t,t.g.end()),i=0;i<r.length;i++)Wr(t,Hu(r[i])||new Uint8Array(0))}))}const $w=Dn(0);function uo(n,t){if(Array.isArray(t)){var e=0|t[Ft];if(4&e)return t;for(var i=0,s=0;i<t.length;i++){const r=n(t[i]);r!=null&&(t[s++]=r)}return s<i&&(t.length=s),(n=-1537&(5|e))!==e&&We(t,n),2&n&&Object.freeze(t),t}}function on(n,t,e){return new ho(n,t,e)}function fo(n,t,e){return new ho(n,t,e)}function an(n,t,e){ze(n,0|n[Ft],t,e,io(0|n[Ft]))}var Kw=Fl((function(n,t,e,i,s){if(n.h!==2)return!1;if(n=ni(n=ea(n,Us([void 0,void 0],i),s)),s=io(i=0|t[Ft]),2&i)throw Error();let r=Hi(t,e,s);if(r instanceof Vi)(2&r.J)!=0?(r=r.V(),r.push(n),ze(t,i,e,r,s)):r.Ma(n);else if(Array.isArray(r)){var o=0|r[Ft];8192&o||We(r,o|=8192),2&o&&(r=mg(r),ze(t,i,e,r,s)),r.push(n)}else ze(t,i,e,Ho([n]),s);return!0}),(function(n,t,e,i,s){if(t instanceof Vi)t.forEach(((r,o)=>{fl(n,e,Us([o,r],i),s)}));else if(Array.isArray(t)){for(let r=0;r<t.length;r++){const o=t[r];Array.isArray(o)&&fl(n,e,Us(o,i),s)}Ho(t)}}));function kg(n,t,e){(t=mi(t))!=null&&(Xn(n,e,5),n=n.g,Xu(t),cd(n))}function Bg(n,t,e){if(t=(function(i){if(i==null)return i;const s=typeof i;if(s==="bigint")return String(Jo(64,i));if(Qo(i)){if(s==="string")return og(i);if(s==="number")return ju(i)}})(t),t!=null&&(typeof t=="string"&&T0(t),t!=null))switch(Xn(n,e,0),typeof t){case"number":n=n.g,Vr(t),Tr(n,Te,Ue);break;case"bigint":e=BigInt.asUintN(64,t),e=new du(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Tr(n.g,e.h,e.g);break;default:e=T0(t),Tr(n.g,e.h,e.g)}}function Og(n,t,e){(t=so(t))!=null&&t!=null&&(Xn(n,e,0),Ll(n.g,t))}function zg(n,t,e){(t=ig(t))!=null&&(Xn(n,e,0),n.g.g.push(t?1:0))}function Gg(n,t,e){(t=Je(t))!=null&&Il(n,e,Hm(t))}function Vg(n,t,e,i,s){fl(n,e,Fg(t,i),s)}function Hg(n,t,e){(t=t==null||typeof t=="string"||t instanceof gi?t:void 0)!=null&&Il(n,e,rd(t,!0).buffer)}function Wg(n,t,e){(t=sg(t))!=null&&t!=null&&(Xn(n,e,0),co(n.g,t))}function Xg(n,t,e){return(n.h===5||n.h===2)&&(t=lo(t,0|t[Ft],e),n.h==2?Rl(n,ul,t):t.push(ul(n.g)),!0)}var Ne=on((function(n,t,e){return n.h===5&&(an(t,e,ul(n.g)),!0)}),kg,Dl),Zw=fo(Xg,(function(n,t,e){if((t=uo(mi,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Xn(i,s,5),i=i.g,Xu(r),cd(i))}}),Dl),xd=fo(Xg,(function(n,t,e){if((t=uo(mi,t))!=null&&t.length){Xn(n,e,2),co(n.g,4*t.length);for(let i=0;i<t.length;i++)e=n.g,Xu(t[i]),cd(e)}}),Dl),Jw=on((function(n,t,e){return n.h===5&&(an(t,e,(n=ul(n.g))===0?void 0:n),!0)}),kg,Dl),_s=on((function(n,t,e){return n.h!==0?n=!1:(an(t,e,od(n.g,ng)),n=!0),n}),Bg,Ag),Rc=on((function(n,t,e){return n.h!==0?t=!1:(an(t,e,(n=od(n.g,ng))===$w?void 0:n),t=!0),t}),Bg,Ag),Qw=on((function(n,t,e){return n.h!==0?n=!1:(an(t,e,od(n.g,ww)),n=!0),n}),(function(n,t,e){if(t=(function(i){if(i==null)return i;var s=typeof i;if(s==="bigint")return String(bw(64,i));if(Qo(i)){if(s==="string")return s=Hr(Number(i)),Hs(s)&&s>=0?i=String(s):((s=i.indexOf("."))!==-1&&(i=i.substring(0,s)),(s=i[0]!=="-"&&((s=i.length)<20||s===20&&i<="18446744073709551615"))||(El(i),i=Wo(Te,Ue))),i;if(s==="number")return(i=Hr(i))>=0&&Hs(i)||(Vr(i),i=eg(Te,Ue)),i}})(t),t!=null&&(typeof t=="string"&&E0(t),t!=null))switch(Xn(n,e,0),typeof t){case"number":n=n.g,Vr(t),Tr(n,Te,Ue);break;case"bigint":e=BigInt.asUintN(64,t),e=new uu(Number(e&BigInt(4294967295)),Number(e>>BigInt(32))),Tr(n.g,e.h,e.g);break;default:e=E0(t),Tr(n.g,e.h,e.g)}}),Ww),Oe=on((function(n,t,e){return n.h===0&&(an(t,e,gs(n.g)),!0)}),Og,pd),na=fo((function(n,t,e){return(n.h===0||n.h===2)&&(t=lo(t,0|t[Ft],e),n.h==2?Rl(n,gs,t):t.push(gs(n.g)),!0)}),(function(n,t,e){if((t=uo(so,t))!=null&&t.length){e=hd(n,e);for(let i=0;i<t.length;i++)Ll(n.g,t[i]);ud(n,e)}}),pd),yr=on((function(n,t,e){return n.h===0&&(an(t,e,(n=gs(n.g))===0?void 0:n),!0)}),Og,pd),Pe=on((function(n,t,e){return n.h===0&&(an(t,e,ad(n.g)),!0)}),zg,Tg),Os=on((function(n,t,e){return n.h===0&&(an(t,e,(n=ad(n.g))===!1?void 0:n),!0)}),zg,Tg),nn=fo((function(n,t,e){return n.h===2&&(n=ld(n),lo(t,0|t[Ft],e).push(n),!0)}),(function(n,t,e){if((t=uo(Je,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&Il(i,s,Hm(r))}}),fd),ls=on((function(n,t,e){return n.h===2&&(an(t,e,(n=ld(n))===""?void 0:n),!0)}),Gg,fd),_e=on((function(n,t,e){return n.h===2&&(an(t,e,ld(n)),!0)}),Gg,fd),je=(function(n,t,e=dd){return new ho(n,t,e)})((function(n,t,e,i,s){return n.h===2&&(i=Us(void 0,i),lo(t,0|t[Ft],e).push(i),ea(n,i,s),!0)}),(function(n,t,e,i,s){if(Array.isArray(t)){for(let r=0;r<t.length;r++)Vg(n,t[r],e,i,s);1&(n=0|t[Ft])||We(t,1|n)}})),be=Fl((function(n,t,e,i,s,r){if(n.h!==2)return!1;let o=0|t[Ft];return gg(t,o,r,e,io(o)),ea(n,t=id(t,i,e),s),!0}),Vg),qg=on((function(n,t,e){return n.h===2&&(an(t,e,Eg(n)),!0)}),Hg,Pg),t4=fo((function(n,t,e){return(n.h===0||n.h===2)&&(t=lo(t,0|t[Ft],e),n.h==2?Rl(n,vi,t):t.push(vi(n.g)),!0)}),(function(n,t,e){if((t=uo(sg,t))!=null)for(let o=0;o<t.length;o++){var i=n,s=e,r=t[o];r!=null&&(Xn(i,s,0),co(i.g,r))}}),md),e4=on((function(n,t,e){return n.h===0&&(an(t,e,(n=vi(n.g))===0?void 0:n),!0)}),Wg,md),rn=on((function(n,t,e){return n.h===0&&(an(t,e,gs(n.g)),!0)}),(function(n,t,e){(t=so(t))!=null&&(t=parseInt(t,10),Xn(n,e,0),Ll(n.g,t))}),Cg);class n4{constructor(t,e){var i=kn;this.g=t,this.h=e,this.m=oe,this.j=Ot,this.defaultValue=void 0,this.l=i.Oa!=null?tg:void 0}register(){Sl(this)}}function Si(n,t){return new n4(n,t)}function vs(n,t){return(e,i)=>{{const r={ea:!0};i&&Object.assign(r,i),e=Sg(e,void 0,void 0,r);try{const o=new n,a=o.v;vd(t)(a,e);var s=o}finally{wg(e)}}return s}}function Ol(n){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};Ng(this.v,t,qs(Ul,kl,Bl,n)),Wr(t,t.g.end());const e=new Uint8Array(t.h),i=t.l,s=i.length;let r=0;for(let o=0;o<s;o++){const a=i[o];e.set(a,r),r+=a.length}return t.l=[e],e}}var C0=class extends Ut{constructor(n){super(n)}},R0=[0,ls,on((function(n,t,e){return n.h===2&&(an(t,e,(n=Eg(n))===Gs()?void 0:n),!0)}),(function(n,t,e){if(t!=null){if(t instanceof Ut){const i=t.Ra;return void(i?(t=i(t),t!=null&&Il(n,e,rd(t,!0).buffer)):Or(lu,3))}if(Array.isArray(t))return void Or(lu,3)}Hg(n,t,e)}),Pg)];let Lc,L0=globalThis.trustedTypes;function I0(n){var t;return Lc===void 0&&(Lc=(function(){let e=null;if(!L0)return e;try{const i=s=>s;e=L0.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return e})()),n=(t=Lc)?t.createScriptURL(n):n,new class{constructor(e){this.g=e}toString(){return this.g+""}}(n)}function ka(n,...t){if(t.length===0)return I0(n[0]);let e=n[0];for(let i=0;i<t.length;i++)e+=encodeURIComponent(t[i])+n[i+1];return I0(e)}var Yg=[0,Oe,rn,Pe,-1,na,rn,-1,Pe],i4=class extends Ut{constructor(n){super(n)}},jg=[0,Pe,_e,Pe,rn,-1,fo((function(n,t,e){return(n.h===0||n.h===2)&&(t=lo(t,0|t[Ft],e),n.h==2?Rl(n,zw,t):t.push(gs(n.g)),!0)}),(function(n,t,e){if((t=uo(so,t))!=null&&t.length){e=hd(n,e);for(let i=0;i<t.length;i++)Ll(n.g,t[i]);ud(n,e)}}),Cg),_e,-1,[0,Pe,-1],rn,Pe,-1],$g=[0,3,Pe,-1,2,[0,[2],Oe,be,[0,on((function(n,t,e){return n.h===0&&(an(t,e,vi(n.g)),!0)}),Wg,md)]],[0,rn,Pe,rn,Pe,rn,Pe,_e,-1],[0,[3,4],_e,-1,be,[0,Oe],be,[0,rn]],[0]],Kg=[0,_e,-2],D0=class extends Ut{constructor(n){super(n)}},Zg=[0],Jg=[0,Oe,Pe,1,Pe,-4],kn=class extends Ut{constructor(n){super(n,2)}},Ge={};Ge[336783863]=[0,_e,Pe,-1,Oe,[0,[1,2,3,4,5,6,7,8,9],be,Zg,be,jg,be,Kg,be,Jg,be,Yg,be,[0,_e,-2],be,[0,_e,rn],be,$g,be,[0,rn,-1,Pe]],[0,_e],Pe,[0,[1,3],[2,4],be,[0,na],-1,be,[0,nn],-1,je,[0,_e,-1]],_e];var F0=[0,Rc,-1,Os,-3,Rc,na,ls,yr,Rc,-1,Os,yr,Os,-2,ls];function Ee(n,t){Cl(n,3,t)}function ee(n,t){Cl(n,4,t)}var Mn=class extends Ut{constructor(n){super(n,500)}o(n){return Ot(this,0,7,n)}},ko=[-1,{}],U0=[0,_e,1,ko],N0=[0,_e,nn,ko];function qn(n,t){sd(n,1,Mn,t)}function Ce(n,t){Cl(n,10,t)}function le(n,t){Cl(n,15,t)}var Bn=class extends Ut{constructor(n){super(n,500)}o(n){return Ot(this,0,1001,n)}},Qg=[-500,je,[-500,ls,-1,nn,-3,[-2,Ge,Pe],je,R0,yr,-1,U0,N0,je,[0,ls,Os],ls,F0,yr,nn,987,nn],4,je,[-500,_e,-1,[-1,{}],998,_e],je,[-500,_e,nn,-1,[-2,{},Pe],997,nn,-1],yr,je,[-500,_e,nn,ko,998,nn],nn,yr,U0,N0,je,[0,ls,-1,ko],nn,-2,F0,ls,-1,Os,[0,Os,e4],978,ko,je,R0];Bn.prototype.g=Ol(Qg);var s4=vs(Bn,Qg),r4=class extends Ut{constructor(n){super(n)}},t1=class extends Ut{constructor(n){super(n)}g(){return Wi(this,r4,1)}},e1=[0,je,[0,Oe,Ne,_e,-1]],zl=vs(t1,e1),o4=class extends Ut{constructor(n){super(n)}},a4=class extends Ut{constructor(n){super(n)}},Ic=class extends Ut{constructor(n){super(n)}l(){return oe(this,o4,2)}g(){return Wi(this,a4,5)}},n1=vs(class extends Ut{constructor(n){super(n)}},[0,nn,na,xd,[0,rn,[0,Oe,-3],[0,Ne,-3],[0,Oe,-1,[0,je,[0,Oe,-2]]],je,[0,Ne,-1,_e,Ne]],_e,-1,_s,je,[0,Oe,Ne],nn,_s]),i1=class extends Ut{constructor(n){super(n)}},Ar=vs(class extends Ut{constructor(n){super(n)}},[0,je,[0,Ne,-4]]),s1=class extends Ut{constructor(n){super(n)}},ia=vs(class extends Ut{constructor(n){super(n)}},[0,je,[0,Ne,-4]]),l4=class extends Ut{constructor(n){super(n)}},c4=[0,Oe,-1,xd,rn],r1=class extends Ut{constructor(n){super(n)}};r1.prototype.g=Ol([0,Ne,-4,_s]);var h4=class extends Ut{constructor(n){super(n)}},u4=vs(class extends Ut{constructor(n){super(n)}},[0,je,[0,1,Oe,_e,e1],_s]),k0=class extends Ut{constructor(n){super(n)}},d4=class extends Ut{constructor(n){super(n)}na(){const n=Ae(this,1,void 0,void 0,pg);return n??Gs()}},f4=class extends Ut{constructor(n){super(n)}},o1=[1,2],p4=vs(class extends Ut{constructor(n){super(n)}},[0,je,[0,o1,be,[0,xd],be,[0,qg],Oe,_e],_s]),yd=class extends Ut{constructor(n){super(n)}},a1=[0,_e,Oe,Ne,nn,-1],B0=class extends Ut{constructor(n){super(n)}},m4=[0,Pe,-1],O0=class extends Ut{constructor(n){super(n)}},nl=[1,2,3,4,5,6],pl=class extends Ut{constructor(n){super(n)}g(){return Ae(this,1,void 0,void 0,pg)!=null}l(){return Je(Ae(this,2))!=null}},Ie=class extends Ut{constructor(n){super(n)}g(){return ig(Ae(this,2))??!1}},l1=[0,qg,_e,[0,Oe,_s,-1],[0,Qw,_s]],ke=[0,l1,Pe,[0,nl,be,Jg,be,jg,be,Yg,be,Zg,be,Kg,be,$g],rn],Gl=class extends Ut{constructor(n){super(n)}},Md=[0,ke,Ne,-1,Oe],g4=Si(502141897,Gl);Ge[502141897]=Md;var _4=vs(class extends Ut{constructor(n){super(n)}},[0,[0,rn,-1,Zw,t4],c4]),c1=class extends Ut{constructor(n){super(n)}},h1=class extends Ut{constructor(n){super(n)}},pu=[0,ke,Ne,[0,ke],Pe],v4=Si(508968150,h1);Ge[508968150]=[0,ke,Md,pu,Ne,[0,[0,l1]]],Ge[508968149]=pu;var fr=class extends Ut{constructor(n){super(n)}l(){return oe(this,yd,2)}g(){me(this,2)}},u1=[0,ke,a1];Ge[478825465]=u1;var x4=class extends Ut{constructor(n){super(n)}},d1=class extends Ut{constructor(n){super(n)}},Sd=class extends Ut{constructor(n){super(n)}},wd=class extends Ut{constructor(n){super(n)}},f1=class extends Ut{constructor(n){super(n)}},z0=[0,ke,[0,ke],u1,-1],p1=[0,ke,Ne,Oe],bd=[0,ke,Ne],m1=[0,ke,p1,bd,Ne],y4=Si(479097054,f1);Ge[479097054]=[0,ke,m1,z0],Ge[463370452]=z0,Ge[464864288]=p1;var M4=Si(462713202,wd);Ge[462713202]=m1,Ge[474472470]=bd;var S4=class extends Ut{constructor(n){super(n)}},g1=class extends Ut{constructor(n){super(n)}},_1=class extends Ut{constructor(n){super(n)}},v1=class extends Ut{constructor(n){super(n)}},Ed=[0,ke,Ne,-1,Oe],mu=[0,ke,Ne,Pe];v1.prototype.g=Ol([0,ke,bd,[0,ke],Md,pu,Ed,mu]);var x1=class extends Ut{constructor(n){super(n)}},w4=Si(456383383,x1);Ge[456383383]=[0,ke,a1];var y1=class extends Ut{constructor(n){super(n)}},b4=Si(476348187,y1);Ge[476348187]=[0,ke,m4];var M1=class extends Ut{constructor(n){super(n)}},G0=class extends Ut{constructor(n){super(n)}},S1=[0,rn,-1],E4=Si(458105876,class extends Ut{constructor(n){super(n)}g(){let n;var t=this.v;const e=0|t[Ft];return n=Fn(this,e),t=(function(i,s,r,o){var a=G0;!o&&oo(i)&&(r=0|(s=i.v)[Ft]);var l=Hi(s,2);if(i=!1,l==null){if(o)return M0();l=[]}else if(l.constructor===Vi){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Ft])):l=[];if(o){if(!l.length)return M0();i||(i=!0,Zo(l))}else i&&(i=!1,Ho(l),l=mg(l));return!i&&32&r&&Ko(l,32),r=ze(s,r,2,o=new Vi(l,a,Aw,void 0)),i||Xs(s,r),o})(this,t,e,n),!n&&G0&&(t.ra=!0),t}});Ge[458105876]=[0,S1,Kw,[!0,_s,[0,_e,-1,nn]],[0,na,Pe,rn]];var Td=class extends Ut{constructor(n){super(n)}},w1=Si(458105758,Td);Ge[458105758]=[0,ke,_e,S1];var Dc=class extends Ut{constructor(n){super(n)}},V0=[0,Jw,-1,Os],T4=class extends Ut{constructor(n){super(n)}},b1=class extends Ut{constructor(n){super(n)}},gu=[1,2];b1.prototype.g=Ol([0,gu,be,V0,be,[0,je,V0]]);var E1=class extends Ut{constructor(n){super(n)}},A4=Si(443442058,E1);Ge[443442058]=[0,ke,_e,Oe,Ne,nn,-1,Pe,Ne],Ge[514774813]=Ed;var T1=class extends Ut{constructor(n){super(n)}},P4=Si(516587230,T1);function _u(n,t){return t=t?t.clone():new yd,n.displayNamesLocale!==void 0?me(t,1,ta(n.displayNamesLocale)):n.displayNamesLocale===void 0&&me(t,1),n.maxResults!==void 0?Xi(t,2,n.maxResults):"maxResults"in n&&me(t,2),n.scoreThreshold!==void 0?Bt(t,3,n.scoreThreshold):"scoreThreshold"in n&&me(t,3),n.categoryAllowlist!==void 0?hl(t,4,n.categoryAllowlist):"categoryAllowlist"in n&&me(t,4),n.categoryDenylist!==void 0?hl(t,5,n.categoryDenylist):"categoryDenylist"in n&&me(t,5),t}function A1(n){const t=Number(n);return Number.isSafeInteger(t)?t:String(n)}function Ad(n,t=-1,e=""){return{categories:n.map((i=>({index:Wn(i,1)??0??-1,score:De(i,2)??0,categoryName:Je(Ae(i,3))??""??"",displayName:Je(Ae(i,4))??""??""}))),headIndex:t,headName:e}}function C4(n){const t={classifications:Wi(n,h4,1).map((e=>{var i;return Ad(((i=oe(e,t1,4))==null?void 0:i.g())??[],Wn(e,2)??0,Je(Ae(e,3))??"")}))};return(function(e){return e==null?e:typeof e=="bigint"?(cu(e)?e=Number(e):(e=Jo(64,e),e=cu(e)?Number(e):String(e)),e):Qo(e)?typeof e=="number"?ju(e):og(e):void 0})(Ae(n,2,void 0,void 0,ll))!=null&&(t.timestampMs=A1(Ae(n,2,void 0,void 0,ll)??dg)),t}function P1(n){var o,a;var t=Ds(n,3,mi,Is()),e=Ds(n,2,so,Is()),i=Ds(n,1,Je,Is()),s=Ds(n,9,Je,Is());const r={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)r.categories.push({score:t[l],index:e[l]??-1,categoryName:i[l]??"",displayName:s[l]??""});if((t=(o=oe(n,Ic,4))==null?void 0:o.l())&&(r.boundingBox={originX:Wn(t,1,es)??0,originY:Wn(t,2,es)??0,width:Wn(t,3,es)??0,height:Wn(t,4,es)??0,angle:0}),(a=oe(n,Ic,4))==null?void 0:a.g().length)for(const l of oe(n,Ic,4).g())r.keypoints.push({x:Ae(l,1,void 0,es,mi)??0,y:Ae(l,2,void 0,es,mi)??0,score:Ae(l,4,void 0,es,mi)??0,label:Je(Ae(l,3,void 0,es))??""});return r}function Vl(n){const t=[];for(const e of Wi(n,s1,1))t.push({x:De(e,1)??0,y:De(e,2)??0,z:De(e,3)??0,visibility:De(e,4)??0});return t}function Bo(n){const t=[];for(const e of Wi(n,i1,1))t.push({x:De(e,1)??0,y:De(e,2)??0,z:De(e,3)??0,visibility:De(e,4)??0});return t}function H0(n){return Array.from(n,(t=>t>127?t-256:t))}function W0(n,t){if(n.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${n.length} vs. ${t.length}).`);let e=0,i=0,s=0;for(let r=0;r<n.length;r++)e+=n[r]*t[r],i+=n[r]*n[r],s+=t[r]*t[r];if(i<=0||s<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return e/Math.sqrt(i*s)}let Ba;Ge[516587230]=[0,ke,Ed,mu,Ne],Ge[518928384]=mu;const R4=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function C1(n){if(n)return!0;if(Ba===void 0)try{await WebAssembly.instantiate(R4),Ba=!0}catch{Ba=!1}return Ba}async function Oa(n,t,e){return{wasmLoaderPath:`${t}/${n}_${e=`wasm${e?"_module":""}${await C1(e)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${n}_${e}.wasm`}}var vr=class{};function R1(){var n=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(n)||!!((n=n.userAgent.match(/Version\/([\d]+).*Safari/))&&n.length>=1&&Number(n[1])>=17))}async function X0(n){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=n.toString(),t.crossOrigin="anonymous",new Promise(((e,i)=>{t.addEventListener("load",(()=>{e()}),!1),t.addEventListener("error",(s=>{i(s)}),!1),document.body.appendChild(t)}))}try{importScripts(n.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const e=self.import;e?await e(n.toString()):await import(n.toString())}}}function L1(n){return n.videoWidth!==void 0?[n.videoWidth,n.videoHeight]:n.naturalWidth!==void 0?[n.naturalWidth,n.naturalHeight]:n.displayWidth!==void 0?[n.displayWidth,n.displayHeight]:[n.width,n.height]}function Nt(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),e(t=n.i.stringToNewUTF8(t)),n.i._free(t)}function q0(n,t,e){if(!n.i.canvas)throw Error("No OpenGL canvas configured.");if(e?n.i._bindTextureToStream(e):n.i._bindTextureToCanvas(),!(e=n.i.canvas.getContext("webgl2")||n.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,t),n.i.gpuOriginForWebTexturesIsBottomLeft&&e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1);const[i,s]=L1(t);return!n.l||i===n.i.canvas.width&&s===n.i.canvas.height||(n.i.canvas.width=i,n.i.canvas.height=s),[i,s]}function Y0(n,t,e){n.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let s=0;s<t.length;s++)i[s]=n.i.stringToNewUTF8(t[s]);t=n.i._malloc(4*i.length),n.i.HEAPU32.set(i,t>>2),e(t);for(const s of i)n.i._free(s);n.i._free(t)}function ai(n,t,e){n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=e}function ns(n,t,e){let i=[];n.i.simpleListeners=n.i.simpleListeners||{},n.i.simpleListeners[t]=(s,r,o)=>{r?(e(i,o),i=[]):i.push(s)}}vr.forVisionTasks=function(n,t=!1){return Oa("vision",n??ka``,t)},vr.forTextTasks=function(n,t=!1){return Oa("text",n??ka``,t)},vr.forGenAiTasks=function(n,t=!1){return Oa("genai",n??ka``,t)},vr.forAudioTasks=function(n,t=!1){return Oa("audio",n??ka``,t)},vr.isSimdSupported=function(n=!1){return C1(n)};async function L4(n,t,e,i){return n=await(async(s,r,o,a,l)=>{if(r&&await X0(r),!self.ModuleFactory||o&&(await X0(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((r=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(r.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new s(l,a)})(n,e.wasmLoaderPath,e.assetLoaderPath,t,{locateFile:s=>s.endsWith(".wasm")?e.wasmBinaryPath.toString():e.assetBinaryPath&&s.endsWith(".data")?e.assetBinaryPath.toString():s}),await n.o(i),n}function Fc(n,t){const e=oe(n.baseOptions,pl,1)||new pl;typeof t=="string"?(me(e,2,ta(t)),me(e,1)):t instanceof Uint8Array&&(me(e,1,Wu(t,!1)),me(e,2)),Ot(n.baseOptions,0,1,e)}function j0(n){try{const t=n.H.length;if(t===1)throw Error(n.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+n.H.map((e=>e.message)).join(", "))}finally{n.H=[]}}function Pt(n,t){n.C=Math.max(n.C,t)}function Hl(n,t){n.B=new Mn,Un(n.B,2,"PassThroughCalculator"),Ee(n.B,"free_memory"),ee(n.B,"free_memory_unused_out"),Ce(t,"free_memory"),qn(t,n.B)}function Xr(n,t){Ee(n.B,t),ee(n.B,t+"_unused_out")}function Wl(n){n.g.addBoolToStream(!0,"free_memory",n.C)}var vu=class{constructor(n){this.g=n,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(n,t=!0){var e,i,s,r,o,a;if(t){const l=n.baseOptions||{};if((e=n.baseOptions)!=null&&e.modelAssetBuffer&&((i=n.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((s=oe(this.baseOptions,pl,1))!=null&&s.g()||(r=oe(this.baseOptions,pl,1))!=null&&r.l()||(o=n.baseOptions)!=null&&o.modelAssetBuffer||(a=n.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let u=oe(c.baseOptions,O0,3);if(!u){var d=u=new O0,f=new D0;No(d,4,nl,f)}"delegate"in h&&(h.delegate==="GPU"?(h=u,d=new i4,No(h,2,nl,d)):(h=u,d=new D0,No(h,4,nl,d))),Ot(c.baseOptions,0,3,u)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Fc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Fc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var u=0;;){const{done:d,value:f}=await c.read();if(d)break;h.push(f),u+=f.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(u),u=0;for(const d of h)c.set(d,u),u+=d.length;return c})(l.modelAssetBuffer).then((c=>{Fc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let n;if(this.g.ca((t=>{n=s4(t)})),!n)throw Error("Failed to retrieve CalculatorGraphConfig");return n}setGraph(n,t){this.g.attachErrorListener(((e,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(n,t),this.B=void 0,j0(this)}finishProcessing(){this.g.finishProcessing(),j0(this)}close(){this.B=void 0,this.g.closeGraph()}};function ds(n,t){if(!n)throw Error(`Unable to obtain required WebGL resource: ${t}`);return n}vu.prototype.close=vu.prototype.close;class I4{constructor(t,e,i,s){this.g=t,this.h=e,this.m=i,this.l=s}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function $0(n,t,e){const i=n.g;if(e=ds(i.createShader(e),"Failed to create WebGL shader"),i.shaderSource(e,t),i.compileShader(e),!i.getShaderParameter(e,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(e)}`);return i.attachShader(n.h,e),e}function K0(n,t){const e=n.g,i=ds(e.createVertexArray(),"Failed to create vertex array");e.bindVertexArray(i);const s=ds(e.createBuffer(),"Failed to create buffer");e.bindBuffer(e.ARRAY_BUFFER,s),e.enableVertexAttribArray(n.O),e.vertexAttribPointer(n.O,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),e.STATIC_DRAW);const r=ds(e.createBuffer(),"Failed to create buffer");return e.bindBuffer(e.ARRAY_BUFFER,r),e.enableVertexAttribArray(n.L),e.vertexAttribPointer(n.L,2,e.FLOAT,!1,0,0),e.bufferData(e.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),e.STATIC_DRAW),e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null),new I4(e,i,s,r)}function Pd(n,t){if(n.g){if(t!==n.g)throw Error("Cannot change GL context once initialized")}else n.g=t}function D4(n,t,e,i){return Pd(n,t),n.h||(n.m(),n.D()),e?(n.u||(n.u=K0(n,!0)),e=n.u):(n.A||(n.A=K0(n,!1)),e=n.A),t.useProgram(n.h),e.bind(),n.l(),n=i(),e.g.bindVertexArray(null),n}function I1(n,t,e){return Pd(n,t),n=ds(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,n),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,e??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),n}function D1(n,t,e){Pd(n,t),n.B||(n.B=ds(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,n.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}function F4(n){var t;(t=n.g)==null||t.bindFramebuffer(n.g.FRAMEBUFFER,null)}var F1=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const n=this.g;if(this.h=ds(n.createProgram(),"Failed to create WebGL program"),this.X=$0(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,n.VERTEX_SHADER),this.W=$0(this,this.H(),n.FRAGMENT_SHADER),n.linkProgram(this.h),!n.getProgramParameter(this.h,n.LINK_STATUS))throw Error(`Error during program linking: ${n.getProgramInfoLog(this.h)}`);this.O=n.getAttribLocation(this.h,"aVertex"),this.L=n.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const n=this.g;n.deleteProgram(this.h),n.deleteShader(this.X),n.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function Fi(n,t){switch(t){case 0:return n.g.find((e=>e instanceof Uint8Array));case 1:return n.g.find((e=>e instanceof Float32Array));case 2:return n.g.find((e=>typeof WebGLTexture<"u"&&e instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function xu(n){var t=Fi(n,1);if(!t){if(t=Fi(n,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(n.width*n.height);const i=qr(n);var e=Cd(n);if(D1(e,i,U1(n)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){e=new Float32Array(n.width*n.height*4),i.readPixels(0,0,n.width,n.height,i.RGBA,i.FLOAT,e);for(let s=0,r=0;s<t.length;++s,r+=4)t[s]=e[r]}else i.readPixels(0,0,n.width,n.height,i.RED,i.FLOAT,t)}n.g.push(t)}return t}function U1(n){let t=Fi(n,2);if(!t){const e=qr(n);t=k1(n);const i=xu(n),s=N1(n);e.texImage2D(e.TEXTURE_2D,0,s,n.width,n.height,0,e.RED,e.FLOAT,i),yu(n)}return t}function qr(n){if(!n.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return n.h||(n.h=ds(n.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),n.h}function N1(n){if(n=qr(n),!za)if(n.getExtension("EXT_color_buffer_float")&&n.getExtension("OES_texture_float_linear")&&n.getExtension("EXT_float_blend"))za=n.R32F;else{if(!n.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");za=n.R16F}return za}function Cd(n){return n.l||(n.l=new F1),n.l}function k1(n){const t=qr(n);t.viewport(0,0,n.width,n.height),t.activeTexture(t.TEXTURE0);let e=Fi(n,2);return e||(e=I1(Cd(n),t,n.m?t.LINEAR:t.NEAREST),n.g.push(e),n.j=!0),t.bindTexture(t.TEXTURE_2D,e),e}function yu(n){n.h.bindTexture(n.h.TEXTURE_2D,null)}var za,qe=class{constructor(n,t,e,i,s,r,o){this.g=n,this.m=t,this.j=e,this.canvas=i,this.l=s,this.width=r,this.height=o,this.j&&--Z0===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!Fi(this,0)}ka(){return!!Fi(this,1)}R(){return!!Fi(this,2)}ja(){return(t=Fi(n=this,0))||(t=xu(n),t=new Uint8Array(t.map((e=>Math.round(255*e)))),n.g.push(t)),t;var n,t}ia(){return xu(this)}N(){return U1(this)}clone(){const n=[];for(const t of this.g){let e;if(t instanceof Uint8Array)e=new Uint8Array(t);else if(t instanceof Float32Array)e=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=qr(this),s=Cd(this);i.activeTexture(i.TEXTURE1),e=I1(s,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,e);const r=N1(this);i.texImage2D(i.TEXTURE_2D,0,r,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),D1(s,i,e),D4(s,i,!1,(()=>{k1(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),yu(this)})),F4(s),yu(this)}}n.push(e)}return new qe(n,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&qr(this).deleteTexture(Fi(this,2)),Z0=-1}};qe.prototype.close=qe.prototype.close,qe.prototype.clone=qe.prototype.clone,qe.prototype.getAsWebGLTexture=qe.prototype.N,qe.prototype.getAsFloat32Array=qe.prototype.ia,qe.prototype.getAsUint8Array=qe.prototype.ja,qe.prototype.hasWebGLTexture=qe.prototype.R,qe.prototype.hasFloat32Array=qe.prototype.ka,qe.prototype.hasUint8Array=qe.prototype.Fa;var Z0=250;function ii(...n){return n.map((([t,e])=>({start:t,end:e})))}const U4=(function(n){return class extends n{Ja(){this.i._registerModelResourcesGraphService()}}})((J0=class{constructor(n,t){this.l=!0,this.i=n,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:R1()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(n){const t=await(await fetch(n)).arrayBuffer();n=!(n.endsWith(".pbtxt")||n.endsWith(".textproto")),this.setGraph(new Uint8Array(t),n)}setGraphFromString(n){this.setGraph(new TextEncoder().encode(n),!1)}setGraph(n,t){const e=n.length,i=this.i._malloc(e);this.i.HEAPU8.set(n,i),t?this.i._changeBinaryGraph(e,i):this.i._changeTextGraph(e,i),this.i._free(i)}configureAudio(n,t,e,i,s){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Nt(this,i||"input_audio",(r=>{Nt(this,s=s||"audio_header",(o=>{this.i._configureAudio(r,o,n,t??0,e)}))}))}setAutoResizeCanvas(n){this.l=n}setAutoRenderToScreen(n){this.i._setAutoRenderToScreen(n)}setGpuBufferVerticalFlip(n){this.i.gpuOriginForWebTexturesIsBottomLeft=n}ca(n){ai(this,"__graph_config__",(t=>{n(t)})),Nt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(n){this.i.errorListener=n}attachEmptyPacketListener(n,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[n]=t}addAudioToStream(n,t,e){this.addAudioToStreamWithShape(n,0,0,t,e)}addAudioToStreamWithShape(n,t,e,i,s){const r=4*n.length;this.h!==r&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(r),this.h=r),this.i.HEAPF32.set(n,this.g/4),Nt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,e,o,s)}))}addGpuBufferToStream(n,t,e){Nt(this,t,(i=>{const[s,r]=q0(this,n,i);this.i._addBoundTextureToStream(i,s,r,e)}))}addBoolToStream(n,t,e){Nt(this,t,(i=>{this.i._addBoolToInputStream(n,i,e)}))}addDoubleToStream(n,t,e){Nt(this,t,(i=>{this.i._addDoubleToInputStream(n,i,e)}))}addFloatToStream(n,t,e){Nt(this,t,(i=>{this.i._addFloatToInputStream(n,i,e)}))}addIntToStream(n,t,e){Nt(this,t,(i=>{this.i._addIntToInputStream(n,i,e)}))}addUintToStream(n,t,e){Nt(this,t,(i=>{this.i._addUintToInputStream(n,i,e)}))}addStringToStream(n,t,e){Nt(this,t,(i=>{Nt(this,n,(s=>{this.i._addStringToInputStream(s,i,e)}))}))}addStringRecordToStream(n,t,e){Nt(this,t,(i=>{Y0(this,Object.keys(n),(s=>{Y0(this,Object.values(n),(r=>{this.i._addFlatHashMapToInputStream(s,r,Object.keys(n).length,i,e)}))}))}))}addProtoToStream(n,t,e,i){Nt(this,e,(s=>{Nt(this,t,(r=>{const o=this.i._malloc(n.length);this.i.HEAPU8.set(n,o),this.i._addProtoToInputStream(o,n.length,r,s,i),this.i._free(o)}))}))}addEmptyPacketToStream(n,t){Nt(this,n,(e=>{this.i._addEmptyPacketToInputStream(e,t)}))}addBoolVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateBoolVector(n.length);if(!s)throw Error("Unable to allocate new bool vector on heap.");for(const r of n)this.i._addBoolVectorEntry(s,r);this.i._addBoolVectorToInputStream(s,i,e)}))}addDoubleVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateDoubleVector(n.length);if(!s)throw Error("Unable to allocate new double vector on heap.");for(const r of n)this.i._addDoubleVectorEntry(s,r);this.i._addDoubleVectorToInputStream(s,i,e)}))}addFloatVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateFloatVector(n.length);if(!s)throw Error("Unable to allocate new float vector on heap.");for(const r of n)this.i._addFloatVectorEntry(s,r);this.i._addFloatVectorToInputStream(s,i,e)}))}addIntVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateIntVector(n.length);if(!s)throw Error("Unable to allocate new int vector on heap.");for(const r of n)this.i._addIntVectorEntry(s,r);this.i._addIntVectorToInputStream(s,i,e)}))}addUintVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateUintVector(n.length);if(!s)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of n)this.i._addUintVectorEntry(s,r);this.i._addUintVectorToInputStream(s,i,e)}))}addStringVectorToStream(n,t,e){Nt(this,t,(i=>{const s=this.i._allocateStringVector(n.length);if(!s)throw Error("Unable to allocate new string vector on heap.");for(const r of n)Nt(this,r,(o=>{this.i._addStringVectorEntry(s,o)}));this.i._addStringVectorToInputStream(s,i,e)}))}addBoolToInputSidePacket(n,t){Nt(this,t,(e=>{this.i._addBoolToInputSidePacket(n,e)}))}addDoubleToInputSidePacket(n,t){Nt(this,t,(e=>{this.i._addDoubleToInputSidePacket(n,e)}))}addFloatToInputSidePacket(n,t){Nt(this,t,(e=>{this.i._addFloatToInputSidePacket(n,e)}))}addIntToInputSidePacket(n,t){Nt(this,t,(e=>{this.i._addIntToInputSidePacket(n,e)}))}addUintToInputSidePacket(n,t){Nt(this,t,(e=>{this.i._addUintToInputSidePacket(n,e)}))}addStringToInputSidePacket(n,t){Nt(this,t,(e=>{Nt(this,n,(i=>{this.i._addStringToInputSidePacket(i,e)}))}))}addProtoToInputSidePacket(n,t,e){Nt(this,e,(i=>{Nt(this,t,(s=>{const r=this.i._malloc(n.length);this.i.HEAPU8.set(n,r),this.i._addProtoToInputSidePacket(r,n.length,s,i),this.i._free(r)}))}))}addBoolVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateBoolVector(n.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const s of n)this.i._addBoolVectorEntry(i,s);this.i._addBoolVectorToInputSidePacket(i,e)}))}addDoubleVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateDoubleVector(n.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const s of n)this.i._addDoubleVectorEntry(i,s);this.i._addDoubleVectorToInputSidePacket(i,e)}))}addFloatVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateFloatVector(n.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const s of n)this.i._addFloatVectorEntry(i,s);this.i._addFloatVectorToInputSidePacket(i,e)}))}addIntVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateIntVector(n.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const s of n)this.i._addIntVectorEntry(i,s);this.i._addIntVectorToInputSidePacket(i,e)}))}addUintVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateUintVector(n.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of n)this.i._addUintVectorEntry(i,s);this.i._addUintVectorToInputSidePacket(i,e)}))}addStringVectorToInputSidePacket(n,t){Nt(this,t,(e=>{const i=this.i._allocateStringVector(n.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const s of n)Nt(this,s,(r=>{this.i._addStringVectorEntry(i,r)}));this.i._addStringVectorToInputSidePacket(i,e)}))}attachBoolListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachBoolListener(e)}))}attachBoolVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachBoolVectorListener(e)}))}attachIntListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachIntListener(e)}))}attachIntVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachIntVectorListener(e)}))}attachUintListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachUintListener(e)}))}attachUintVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachUintVectorListener(e)}))}attachDoubleListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachDoubleListener(e)}))}attachDoubleVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachDoubleVectorListener(e)}))}attachFloatListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachFloatListener(e)}))}attachFloatVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachFloatVectorListener(e)}))}attachStringListener(n,t){ai(this,n,t),Nt(this,n,(e=>{this.i._attachStringListener(e)}))}attachStringVectorListener(n,t){ns(this,n,t),Nt(this,n,(e=>{this.i._attachStringVectorListener(e)}))}attachProtoListener(n,t,e){ai(this,n,t),Nt(this,n,(i=>{this.i._attachProtoListener(i,e||!1)}))}attachProtoVectorListener(n,t,e){ns(this,n,t),Nt(this,n,(i=>{this.i._attachProtoVectorListener(i,e||!1)}))}attachAudioListener(n,t,e){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),ai(this,n,((i,s)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,s)})),Nt(this,n,(i=>{this.i._attachAudioListener(i,e||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends J0{get ga(){return this.i}pa(n,t,e){Nt(this,t,(i=>{const[s,r]=q0(this,n,i);this.ga._addBoundTextureAsImageToStream(i,s,r,e)}))}Z(n,t){ai(this,n,t),Nt(this,n,(e=>{this.ga._attachImageListener(e)}))}aa(n,t){ns(this,n,t),Nt(this,n,(e=>{this.ga._attachImageVectorListener(e)}))}}));var J0,si=class extends U4{};async function se(n,t,e){return(async function(i,s,r,o){return L4(i,s,r,o)})(n,e.canvas??(R1()?void 0:document.createElement("canvas")),t,e)}function B1(n,t,e,i){if(n.U){const r=new r1;if(e!=null&&e.regionOfInterest){if(!n.oa)throw Error("This task doesn't support region-of-interest.");var s=e.regionOfInterest;if(s.left>=s.right||s.top>=s.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(s.left<0||s.top<0||s.right>1||s.bottom>1)throw Error("Expected RectF values to be in [0,1].");Bt(r,1,(s.left+s.right)/2),Bt(r,2,(s.top+s.bottom)/2),Bt(r,4,s.right-s.left),Bt(r,3,s.bottom-s.top)}else Bt(r,1,.5),Bt(r,2,.5),Bt(r,4,1),Bt(r,3,1);if(e!=null&&e.rotationDegrees){if((e==null?void 0:e.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(Bt(r,5,-Math.PI*e.rotationDegrees/180),(e==null?void 0:e.rotationDegrees)%180!=0){const[o,a]=L1(t);e=De(r,3)*a/o,s=De(r,4)*o/a,Bt(r,4,e),Bt(r,3,s)}}n.g.addProtoToStream(r.g(),"mediapipe.NormalizedRect",n.U,i)}n.g.pa(t,n.X,i??performance.now()),n.finishProcessing()}function ri(n,t,e){var i;if((i=n.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");B1(n,t,e,n.C+1)}function wi(n,t,e,i){var s;if(!((s=n.baseOptions)!=null&&s.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");B1(n,t,e,i)}function Yr(n,t,e,i){var s=t.data;const r=t.width,o=r*(t=t.height);if((s instanceof Uint8Array||s instanceof Float32Array)&&s.length!==o)throw Error("Unsupported channel count: "+s.length/o);return n=new qe([s],e,!1,n.g.i.canvas,n.P,r,t),i?n.clone():n}var Nn=class extends vu{constructor(n,t,e,i){super(n),this.g=n,this.X=t,this.U=e,this.oa=i,this.P=new F1}l(n,t=!0){if("runningMode"in n&&me(this.baseOptions,2,Xo(!!n.runningMode&&n.runningMode!=="IMAGE")),n.canvas!==void 0&&this.g.i.canvas!==n.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(n,t)}close(){this.P.close(),super.close()}};Nn.prototype.close=Nn.prototype.close;var Gn=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect_in",!1),this.j={detections:[]},Ot(n=this.h=new Gl,0,1,t=new Ie),Bt(this.h,2,.5),Bt(this.h,3,.3)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"minDetectionConfidence"in n&&Bt(this.h,2,n.minDetectionConfidence??.5),"minSuppressionThreshold"in n&&Bt(this.h,3,n.minSuppressionThreshold??.3),this.l(n)}F(n,t){return this.j={detections:[]},ri(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},wi(this,n,e,t),this.j}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect_in"),le(n,"detections");const t=new kn;Mi(t,g4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect_in"),ee(e,"DETECTIONS:detections"),e.o(t),qn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=n1(r),this.j.detections.push(P1(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Gn.prototype.detectForVideo=Gn.prototype.G,Gn.prototype.detect=Gn.prototype.F,Gn.prototype.setOptions=Gn.prototype.o,Gn.createFromModelPath=async function(n,t){return se(Gn,n,{baseOptions:{modelAssetPath:t}})},Gn.createFromModelBuffer=function(n,t){return se(Gn,n,{baseOptions:{modelAssetBuffer:t}})},Gn.createFromOptions=function(n,t){return se(Gn,n,t)};var Rd=ii([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),Ld=ii([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),Id=ii([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),O1=ii([474,475],[475,476],[476,477],[477,474]),Dd=ii([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),Fd=ii([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),z1=ii([469,470],[470,471],[471,472],[472,469]),Ud=ii([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),G1=[...Rd,...Ld,...Id,...Dd,...Fd,...Ud],V1=ii([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Q0(n){n.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var Le=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,Ot(n=this.h=new h1,0,1,t=new Ie),this.A=new c1,Ot(this.h,0,3,this.A),this.u=new Gl,Ot(this.h,0,2,this.u),Xi(this.u,4,1),Bt(this.u,2,.5),Bt(this.A,2,.5),Bt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numFaces"in n&&Xi(this.u,4,n.numFaces??1),"minFaceDetectionConfidence"in n&&Bt(this.u,2,n.minFaceDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minFacePresenceConfidence"in n&&Bt(this.A,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in n&&(this.outputFacialTransformationMatrixes=!!n.outputFacialTransformationMatrixes),this.l(n)}F(n,t){return Q0(this),ri(this,n,t),this.j}G(n,t,e){return Q0(this),wi(this,n,e,t),this.j}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect"),le(n,"face_landmarks");const t=new kn;Mi(t,v4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:face_landmarks"),e.o(t),qn(n,e),this.g.attachProtoVectorListener("face_landmarks",((i,s)=>{for(const r of i)i=ia(r),this.j.faceLandmarks.push(Vl(i));Pt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Pt(this,i)})),this.outputFaceBlendshapes&&(le(n,"blendshapes"),ee(e,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,s)=>{if(this.outputFaceBlendshapes)for(const r of i)i=zl(r),this.j.faceBlendshapes.push(Ad(i.g()??[]));Pt(this,s)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Pt(this,i)}))),this.outputFacialTransformationMatrixes&&(le(n,"face_geometry"),ee(e,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,s)=>{if(this.outputFacialTransformationMatrixes)for(const r of i)(i=oe(i=_4(r),l4,2))&&this.j.facialTransformationMatrixes.push({rows:Wn(i,1)??0??0,columns:Wn(i,2)??0??0,data:Ds(i,3,mi,Is()).slice()??[]});Pt(this,s)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Pt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Le.prototype.detectForVideo=Le.prototype.G,Le.prototype.detect=Le.prototype.F,Le.prototype.setOptions=Le.prototype.o,Le.createFromModelPath=function(n,t){return se(Le,n,{baseOptions:{modelAssetPath:t}})},Le.createFromModelBuffer=function(n,t){return se(Le,n,{baseOptions:{modelAssetBuffer:t}})},Le.createFromOptions=function(n,t){return se(Le,n,t)},Le.FACE_LANDMARKS_LIPS=Rd,Le.FACE_LANDMARKS_LEFT_EYE=Ld,Le.FACE_LANDMARKS_LEFT_EYEBROW=Id,Le.FACE_LANDMARKS_LEFT_IRIS=O1,Le.FACE_LANDMARKS_RIGHT_EYE=Dd,Le.FACE_LANDMARKS_RIGHT_EYEBROW=Fd,Le.FACE_LANDMARKS_RIGHT_IRIS=z1,Le.FACE_LANDMARKS_FACE_OVAL=Ud,Le.FACE_LANDMARKS_CONTOURS=G1,Le.FACE_LANDMARKS_TESSELATION=V1;var Nd=ii([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function tp(n){n.gestures=[],n.landmarks=[],n.worldLandmarks=[],n.handedness=[]}function ep(n){return n.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:n.gestures,landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handedness:n.handedness,handednesses:n.handedness}}function np(n,t=!0){const e=[];for(const s of n){var i=zl(s);n=[];for(const r of i.g())i=t&&Wn(r,1)!=null?Wn(r,1)??0:-1,n.push({score:De(r,2)??0,index:i,categoryName:Je(Ae(r,3))??""??"",displayName:Je(Ae(r,4))??""??""});e.push(n)}return e}var En=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.j=new f1,0,1,t=new Ie),this.u=new wd,Ot(this.j,0,2,this.u),this.D=new Sd,Ot(this.u,0,3,this.D),this.A=new d1,Ot(this.u,0,2,this.A),this.h=new x4,Ot(this.j,0,3,this.h),Bt(this.A,2,.5),Bt(this.u,4,.5),Bt(this.D,2,.5)}get baseOptions(){return oe(this.j,Ie,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){var s,r,o,a;if(Xi(this.A,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.A,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.u,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.D,2,n.minHandPresenceConfidence??.5),n.cannedGesturesClassifierOptions){var t=new fr,e=t,i=_u(n.cannedGesturesClassifierOptions,(s=oe(this.h,fr,3))==null?void 0:s.l());Ot(e,0,2,i),Ot(this.h,0,3,t)}else n.cannedGesturesClassifierOptions===void 0&&((r=oe(this.h,fr,3))==null||r.g());return n.customGesturesClassifierOptions?(Ot(e=t=new fr,0,2,i=_u(n.customGesturesClassifierOptions,(o=oe(this.h,fr,4))==null?void 0:o.l())),Ot(this.h,0,4,t)):n.customGesturesClassifierOptions===void 0&&((a=oe(this.h,fr,4))==null||a.g()),this.l(n)}Ha(n,t){return tp(this),ri(this,n,t),ep(this)}Ia(n,t,e){return tp(this),wi(this,n,e,t),ep(this)}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect"),le(n,"hand_gestures"),le(n,"hand_landmarks"),le(n,"world_hand_landmarks"),le(n,"handedness");const t=new kn;Mi(t,y4,this.j);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"HAND_GESTURES:hand_gestures"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),qn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i){i=ia(r);const o=[];for(const a of Wi(i,s1,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.landmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i){i=Ar(r);const o=[];for(const a of Wi(i,i1,1))o.push({x:De(a,1)??0,y:De(a,2)??0,z:De(a,3)??0,visibility:De(a,4)??0});this.worldLandmarks.push(o)}Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,s)=>{this.gestures.push(...np(i,!1)),Pt(this,s)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{this.handedness.push(...np(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};function ip(n){return{landmarks:n.landmarks,worldLandmarks:n.worldLandmarks,handednesses:n.handedness,handedness:n.handedness}}En.prototype.recognizeForVideo=En.prototype.Ia,En.prototype.recognize=En.prototype.Ha,En.prototype.setOptions=En.prototype.o,En.createFromModelPath=function(n,t){return se(En,n,{baseOptions:{modelAssetPath:t}})},En.createFromModelBuffer=function(n,t){return se(En,n,{baseOptions:{modelAssetBuffer:t}})},En.createFromOptions=function(n,t){return se(En,n,t)},En.HAND_CONNECTIONS=Nd;var un=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Ot(n=this.h=new wd,0,1,t=new Ie),this.u=new Sd,Ot(this.h,0,3,this.u),this.j=new d1,Ot(this.h,0,2,this.j),Xi(this.j,3,1),Bt(this.j,2,.5),Bt(this.u,2,.5),Bt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numHands"in n&&Xi(this.j,3,n.numHands??1),"minHandDetectionConfidence"in n&&Bt(this.j,2,n.minHandDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minHandPresenceConfidence"in n&&Bt(this.u,2,n.minHandPresenceConfidence??.5),this.l(n)}F(n,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],ri(this,n,t),ip(this)}G(n,t,e){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],wi(this,n,e,t),ip(this)}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect"),le(n,"hand_landmarks"),le(n,"world_hand_landmarks"),le(n,"handedness");const t=new kn;Mi(t,M4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"LANDMARKS:hand_landmarks"),ee(e,"WORLD_LANDMARKS:world_hand_landmarks"),ee(e,"HANDEDNESS:handedness"),e.o(t),qn(n,e),this.g.attachProtoVectorListener("hand_landmarks",((i,s)=>{for(const r of i)i=ia(r),this.landmarks.push(Vl(i));Pt(this,s)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,s)=>{for(const r of i)i=Ar(r),this.worldLandmarks.push(Bo(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Pt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,s)=>{var r=this.handedness,o=r.push;const a=[];for(const l of i){i=zl(l);const c=[];for(const h of i.g())c.push({score:De(h,2)??0,index:Wn(h,1)??0??-1,categoryName:Je(Ae(h,3))??""??"",displayName:Je(Ae(h,4))??""??""});a.push(c)}o.call(r,...a),Pt(this,s)})),this.g.attachEmptyPacketListener("handedness",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};un.prototype.detectForVideo=un.prototype.G,un.prototype.detect=un.prototype.F,un.prototype.setOptions=un.prototype.o,un.createFromModelPath=function(n,t){return se(un,n,{baseOptions:{modelAssetPath:t}})},un.createFromModelBuffer=function(n,t){return se(un,n,{baseOptions:{modelAssetBuffer:t}})},un.createFromOptions=function(n,t){return se(un,n,t)},un.HAND_CONNECTIONS=Nd;var H1=ii([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function sp(n){n.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function rp(n){try{if(!n.D)return n.h;n.D(n.h)}finally{Wl(n)}}function Ga(n,t){n=ia(n),t.push(Vl(n))}var we=class extends Nn{constructor(n,t){super(new si(n,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,Ot(n=this.j=new v1,0,1,t=new Ie),this.I=new Sd,Ot(this.j,0,2,this.I),this.W=new S4,Ot(this.j,0,3,this.W),this.u=new Gl,Ot(this.j,0,4,this.u),this.O=new c1,Ot(this.j,0,5,this.O),this.A=new g1,Ot(this.j,0,6,this.A),this.M=new _1,Ot(this.j,0,7,this.M),Bt(this.u,2,.5),Bt(this.u,3,.3),Bt(this.O,2,.5),Bt(this.A,2,.5),Bt(this.A,3,.3),Bt(this.M,2,.5),Bt(this.I,2,.5)}get baseOptions(){return oe(this.j,Ie,1)}set baseOptions(n){Ot(this.j,0,1,n)}o(n){return"minFaceDetectionConfidence"in n&&Bt(this.u,2,n.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in n&&Bt(this.u,3,n.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in n&&Bt(this.O,2,n.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in n&&(this.outputFaceBlendshapes=!!n.outputFaceBlendshapes),"minPoseDetectionConfidence"in n&&Bt(this.A,2,n.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in n&&Bt(this.A,3,n.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in n&&Bt(this.M,2,n.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in n&&(this.outputPoseSegmentationMasks=!!n.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in n&&Bt(this.I,2,n.minHandLandmarksConfidence??.5),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:e,sp(this),ri(this,n,i),rp(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.D=typeof e=="function"?e:i,sp(this),wi(this,n,s,t),rp(this)}m(){var n=new Bn;Ce(n,"input_frames_image"),le(n,"pose_landmarks"),le(n,"pose_world_landmarks"),le(n,"face_landmarks"),le(n,"left_hand_landmarks"),le(n,"left_hand_world_landmarks"),le(n,"right_hand_landmarks"),le(n,"right_hand_world_landmarks");const t=new kn,e=new C0;Un(e,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(s,r){if(r!=null)if(Array.isArray(r))me(s,2,Pl(r,0,qo));else{if(!(typeof r=="string"||r instanceof gi||Vu(r)))throw Error("invalid value in Any.value field: "+r+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");os(s,2,Wu(r,!1),Gs())}})(e,this.j.g());const i=new Mn;Un(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),sd(i,8,C0,e),Ee(i,"IMAGE:input_frames_image"),ee(i,"POSE_LANDMARKS:pose_landmarks"),ee(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),ee(i,"FACE_LANDMARKS:face_landmarks"),ee(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),ee(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),ee(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),ee(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),qn(n,i),Hl(this,n),this.g.attachProtoListener("pose_landmarks",((s,r)=>{Ga(s,this.h.poseLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("pose_world_landmarks",((s,r)=>{var o=this.h.poseWorldLandmarks;s=Ar(s),o.push(Bo(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(s=>{Pt(this,s)})),this.outputPoseSegmentationMasks&&(ee(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),Xr(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((s,r)=>{this.h.poseSegmentationMasks=[Yr(this,s,!0,!this.D)],Pt(this,r)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(s=>{this.h.poseSegmentationMasks=[],Pt(this,s)}))),this.g.attachProtoListener("face_landmarks",((s,r)=>{Ga(s,this.h.faceLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(s=>{Pt(this,s)})),this.outputFaceBlendshapes&&(le(n,"extra_blendshapes"),ee(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((s,r)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(s=zl(s),o.push(Ad(s.g()??[]))),Pt(this,r)})),this.g.attachEmptyPacketListener("extra_blendshapes",(s=>{Pt(this,s)}))),this.g.attachProtoListener("left_hand_landmarks",((s,r)=>{Ga(s,this.h.leftHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("left_hand_world_landmarks",((s,r)=>{var o=this.h.leftHandWorldLandmarks;s=Ar(s),o.push(Bo(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_landmarks",((s,r)=>{Ga(s,this.h.rightHandLandmarks),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(s=>{Pt(this,s)})),this.g.attachProtoListener("right_hand_world_landmarks",((s,r)=>{var o=this.h.rightHandWorldLandmarks;s=Ar(s),o.push(Bo(s)),Pt(this,r)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(s=>{Pt(this,s)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};we.prototype.detectForVideo=we.prototype.G,we.prototype.detect=we.prototype.F,we.prototype.setOptions=we.prototype.o,we.createFromModelPath=function(n,t){return se(we,n,{baseOptions:{modelAssetPath:t}})},we.createFromModelBuffer=function(n,t){return se(we,n,{baseOptions:{modelAssetBuffer:t}})},we.createFromOptions=function(n,t){return se(we,n,t)},we.HAND_CONNECTIONS=Nd,we.POSE_CONNECTIONS=H1,we.FACE_LANDMARKS_LIPS=Rd,we.FACE_LANDMARKS_LEFT_EYE=Ld,we.FACE_LANDMARKS_LEFT_EYEBROW=Id,we.FACE_LANDMARKS_LEFT_IRIS=O1,we.FACE_LANDMARKS_RIGHT_EYE=Dd,we.FACE_LANDMARKS_RIGHT_EYEBROW=Fd,we.FACE_LANDMARKS_RIGHT_IRIS=z1,we.FACE_LANDMARKS_FACE_OVAL=Ud,we.FACE_LANDMARKS_CONTOURS=G1,we.FACE_LANDMARKS_TESSELATION=V1;var Vn=class extends Nn{constructor(n,t){super(new si(n,t),"input_image","norm_rect",!0),this.j={classifications:[]},Ot(n=this.h=new x1,0,1,t=new Ie)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return Ot(this.h,0,2,_u(n,oe(this.h,yd,2))),this.l(n)}sa(n,t){return this.j={classifications:[]},ri(this,n,t),this.j}ta(n,t,e){return this.j={classifications:[]},wi(this,n,e,t),this.j}m(){var n=new Bn;Ce(n,"input_image"),Ce(n,"norm_rect"),le(n,"classifications");const t=new kn;Mi(t,w4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),Ee(e,"IMAGE:input_image"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"CLASSIFICATIONS:classifications"),e.o(t),qn(n,e),this.g.attachProtoListener("classifications",((i,s)=>{this.j=C4(u4(i)),Pt(this,s)})),this.g.attachEmptyPacketListener("classifications",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Vn.prototype.classifyForVideo=Vn.prototype.ta,Vn.prototype.classify=Vn.prototype.sa,Vn.prototype.setOptions=Vn.prototype.o,Vn.createFromModelPath=function(n,t){return se(Vn,n,{baseOptions:{modelAssetPath:t}})},Vn.createFromModelBuffer=function(n,t){return se(Vn,n,{baseOptions:{modelAssetBuffer:t}})},Vn.createFromOptions=function(n,t){return se(Vn,n,t)};var Tn=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!0),this.h=new y1,this.embeddings={embeddings:[]},Ot(n=this.h,0,1,t=new Ie)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){var t=this.h,e=oe(this.h,B0,2);return e=e?e.clone():new B0,n.l2Normalize!==void 0?me(e,1,Xo(n.l2Normalize)):"l2Normalize"in n&&me(e,1),n.quantize!==void 0?me(e,2,Xo(n.quantize)):"quantize"in n&&me(e,2),Ot(t,0,2,e),this.l(n)}za(n,t){return ri(this,n,t),this.embeddings}Aa(n,t,e){return wi(this,n,e,t),this.embeddings}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect"),le(n,"embeddings_out");const t=new kn;Mi(t,b4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"EMBEDDINGS:embeddings_out"),e.o(t),qn(n,e),this.g.attachProtoListener("embeddings_out",((i,s)=>{i=p4(i),this.embeddings=(function(r){return{embeddings:Wi(r,f4,1).map((o=>{var c,h;const a={headIndex:Wn(o,3)??0??-1,headName:Je(Ae(o,4))??""??""};var l=o.v;return _g(l,0|l[Ft],k0,Cc(o,1))!==void 0?(o=Ds(o=oe(o,k0,Cc(o,1),void 0),1,mi,Is()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=oe(o,d4,Cc(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:A1(Ae(r,2,void 0,void 0,ll)??dg)}})(i),Pt(this,s)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Tn.cosineSimilarity=function(n,t){if(n.floatEmbedding&&t.floatEmbedding)n=W0(n.floatEmbedding,t.floatEmbedding);else{if(!n.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");n=W0(H0(n.quantizedEmbedding),H0(t.quantizedEmbedding))}return n},Tn.prototype.embedForVideo=Tn.prototype.Aa,Tn.prototype.embed=Tn.prototype.za,Tn.prototype.setOptions=Tn.prototype.o,Tn.createFromModelPath=function(n,t){return se(Tn,n,{baseOptions:{modelAssetPath:t}})},Tn.createFromModelBuffer=function(n,t){return se(Tn,n,{baseOptions:{modelAssetBuffer:t}})},Tn.createFromOptions=function(n,t){return se(Tn,n,t)};var Mu=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};function N4(n){var e,i;const t=(function(s){return Wi(s,Mn,1)})(n.ca()).filter((s=>(Je(Ae(s,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(n.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(e=oe(t[0],kn,7))==null?void 0:e.j())==null?void 0:i.g())??new Map).forEach(((s,r)=>{n.u[Number(r)]=Je(Ae(s,1))??""}))}function op(n){n.categoryMask=void 0,n.confidenceMasks=void 0,n.qualityScores=void 0}function ap(n){try{const t=new Mu(n.confidenceMasks,n.categoryMask,n.qualityScores);if(!n.j)return t;n.j(t)}finally{Wl(n)}}Mu.prototype.close=Mu.prototype.close;var _n=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Td,this.A=new M1,Ot(this.h,0,3,this.A),Ot(n=this.h,0,1,t=new Ie)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?me(this.h,2,ta(n.displayNamesLocale)):"displayNamesLocale"in n&&me(this.h,2),"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}L(){N4(this)}segment(n,t,e){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:e,op(this),ri(this,n,i),ap(this)}La(n,t,e,i){const s=typeof e!="function"?e:{};return this.j=typeof e=="function"?e:i,op(this),wi(this,n,s,t),ap(this)}Da(){return this.u}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect");const t=new kn;Mi(t,w1,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),e.o(t),qn(n,e),Hl(this,n),this.outputConfidenceMasks&&(le(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),Xr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Yr(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(le(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),Xr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Yr(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),le(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};_n.prototype.getLabels=_n.prototype.Da,_n.prototype.segmentForVideo=_n.prototype.La,_n.prototype.segment=_n.prototype.segment,_n.prototype.setOptions=_n.prototype.o,_n.createFromModelPath=function(n,t){return se(_n,n,{baseOptions:{modelAssetPath:t}})},_n.createFromModelBuffer=function(n,t){return se(_n,n,{baseOptions:{modelAssetBuffer:t}})},_n.createFromOptions=function(n,t){return se(_n,n,t)};var Su=class{constructor(n,t,e){this.confidenceMasks=n,this.categoryMask=t,this.qualityScores=e}close(){var n,t;(n=this.confidenceMasks)==null||n.forEach((e=>{e.close()})),(t=this.categoryMask)==null||t.close()}};Su.prototype.close=Su.prototype.close;var li=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Td,this.u=new M1,Ot(this.h,0,3,this.u),Ot(n=this.h,0,1,t=new Ie)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"outputCategoryMask"in n&&(this.outputCategoryMask=n.outputCategoryMask??!1),"outputConfidenceMasks"in n&&(this.outputConfidenceMasks=n.outputConfidenceMasks??!0),super.l(n)}segment(n,t,e,i){const s=typeof e!="function"?e:{};if(this.j=typeof e=="function"?e:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,e=this.C+1,i=new b1,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var r=new Dc;os(r,3,Xo(!0),!1),os(r,1,Lo(t.keypoint.x),0),os(r,2,Lo(t.keypoint.y),0),No(i,1,gu,r)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new T4;for(r of t.scribble)os(t=new Dc,3,Xo(!0),!1),os(t,1,Lo(r.x),0),os(t,2,Lo(r.y),0),sd(a,1,Dc,t);No(i,2,gu,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",e),ri(this,n,s);t:{try{const a=new Su(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{Wl(this)}o=void 0}return o}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"roi_in"),Ce(n,"norm_rect_in");const t=new kn;Mi(t,w1,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),Ee(e,"IMAGE:image_in"),Ee(e,"ROI:roi_in"),Ee(e,"NORM_RECT:norm_rect_in"),e.o(t),qn(n,e),Hl(this,n),this.outputConfidenceMasks&&(le(n,"confidence_masks"),ee(e,"CONFIDENCE_MASKS:confidence_masks"),Xr(this,"confidence_masks"),this.g.aa("confidence_masks",((i,s)=>{this.confidenceMasks=i.map((r=>Yr(this,r,!0,!this.j))),Pt(this,s)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Pt(this,i)}))),this.outputCategoryMask&&(le(n,"category_mask"),ee(e,"CATEGORY_MASK:category_mask"),Xr(this,"category_mask"),this.g.Z("category_mask",((i,s)=>{this.categoryMask=Yr(this,i,!1,!this.j),Pt(this,s)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Pt(this,i)}))),le(n,"quality_scores"),ee(e,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,s)=>{this.qualityScores=i,Pt(this,s)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};li.prototype.segment=li.prototype.segment,li.prototype.setOptions=li.prototype.o,li.createFromModelPath=function(n,t){return se(li,n,{baseOptions:{modelAssetPath:t}})},li.createFromModelBuffer=function(n,t){return se(li,n,{baseOptions:{modelAssetBuffer:t}})},li.createFromOptions=function(n,t){return se(li,n,t)};var Hn=class extends Nn{constructor(n,t){super(new si(n,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},Ot(n=this.h=new E1,0,1,t=new Ie)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return n.displayNamesLocale!==void 0?me(this.h,2,ta(n.displayNamesLocale)):"displayNamesLocale"in n&&me(this.h,2),n.maxResults!==void 0?Xi(this.h,3,n.maxResults):"maxResults"in n&&me(this.h,3),n.scoreThreshold!==void 0?Bt(this.h,4,n.scoreThreshold):"scoreThreshold"in n&&me(this.h,4),n.categoryAllowlist!==void 0?hl(this.h,5,n.categoryAllowlist):"categoryAllowlist"in n&&me(this.h,5),n.categoryDenylist!==void 0?hl(this.h,6,n.categoryDenylist):"categoryDenylist"in n&&me(this.h,6),this.l(n)}F(n,t){return this.j={detections:[]},ri(this,n,t),this.j}G(n,t,e){return this.j={detections:[]},wi(this,n,e,t),this.j}m(){var n=new Bn;Ce(n,"input_frame_gpu"),Ce(n,"norm_rect"),le(n,"detections");const t=new kn;Mi(t,A4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),Ee(e,"IMAGE:input_frame_gpu"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"DETECTIONS:detections"),e.o(t),qn(n,e),this.g.attachProtoVectorListener("detections",((i,s)=>{for(const r of i)i=n1(r),this.j.detections.push(P1(i));Pt(this,s)})),this.g.attachEmptyPacketListener("detections",(i=>{Pt(this,i)})),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};Hn.prototype.detectForVideo=Hn.prototype.G,Hn.prototype.detect=Hn.prototype.F,Hn.prototype.setOptions=Hn.prototype.o,Hn.createFromModelPath=async function(n,t){return se(Hn,n,{baseOptions:{modelAssetPath:t}})},Hn.createFromModelBuffer=function(n,t){return se(Hn,n,{baseOptions:{modelAssetBuffer:t}})},Hn.createFromOptions=function(n,t){return se(Hn,n,t)};var wu=class{constructor(n,t,e){this.landmarks=n,this.worldLandmarks=t,this.segmentationMasks=e}close(){var n;(n=this.segmentationMasks)==null||n.forEach((t=>{t.close()}))}};function lp(n){n.landmarks=[],n.worldLandmarks=[],n.segmentationMasks=void 0}function cp(n){try{const t=new wu(n.landmarks,n.worldLandmarks,n.segmentationMasks);if(!n.u)return t;n.u(t)}finally{Wl(n)}}wu.prototype.close=wu.prototype.close;var An=class extends Nn{constructor(n,t){super(new si(n,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,Ot(n=this.h=new T1,0,1,t=new Ie),this.A=new _1,Ot(this.h,0,3,this.A),this.j=new g1,Ot(this.h,0,2,this.j),Xi(this.j,4,1),Bt(this.j,2,.5),Bt(this.A,2,.5),Bt(this.h,4,.5)}get baseOptions(){return oe(this.h,Ie,1)}set baseOptions(n){Ot(this.h,0,1,n)}o(n){return"numPoses"in n&&Xi(this.j,4,n.numPoses??1),"minPoseDetectionConfidence"in n&&Bt(this.j,2,n.minPoseDetectionConfidence??.5),"minTrackingConfidence"in n&&Bt(this.h,4,n.minTrackingConfidence??.5),"minPosePresenceConfidence"in n&&Bt(this.A,2,n.minPosePresenceConfidence??.5),"outputSegmentationMasks"in n&&(this.outputSegmentationMasks=n.outputSegmentationMasks??!1),this.l(n)}F(n,t,e){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:e,lp(this),ri(this,n,i),cp(this)}G(n,t,e,i){const s=typeof e!="function"?e:{};return this.u=typeof e=="function"?e:i,lp(this),wi(this,n,s,t),cp(this)}m(){var n=new Bn;Ce(n,"image_in"),Ce(n,"norm_rect"),le(n,"normalized_landmarks"),le(n,"world_landmarks"),le(n,"segmentation_masks");const t=new kn;Mi(t,P4,this.h);const e=new Mn;Un(e,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),Ee(e,"IMAGE:image_in"),Ee(e,"NORM_RECT:norm_rect"),ee(e,"NORM_LANDMARKS:normalized_landmarks"),ee(e,"WORLD_LANDMARKS:world_landmarks"),e.o(t),qn(n,e),Hl(this,n),this.g.attachProtoVectorListener("normalized_landmarks",((i,s)=>{this.landmarks=[];for(const r of i)i=ia(r),this.landmarks.push(Vl(i));Pt(this,s)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Pt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,s)=>{this.worldLandmarks=[];for(const r of i)i=Ar(r),this.worldLandmarks.push(Bo(i));Pt(this,s)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Pt(this,i)})),this.outputSegmentationMasks&&(ee(e,"SEGMENTATION_MASK:segmentation_masks"),Xr(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,s)=>{this.segmentationMasks=i.map((r=>Yr(this,r,!0,!this.u))),Pt(this,s)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Pt(this,i)}))),n=n.g(),this.setGraph(new Uint8Array(n),!0)}};An.prototype.detectForVideo=An.prototype.G,An.prototype.detect=An.prototype.F,An.prototype.setOptions=An.prototype.o,An.createFromModelPath=function(n,t){return se(An,n,{baseOptions:{modelAssetPath:t}})},An.createFromModelBuffer=function(n,t){return se(An,n,{baseOptions:{modelAssetBuffer:t}})},An.createFromOptions=function(n,t){return se(An,n,t)},An.POSE_CONNECTIONS=H1;const k4="lwen-blog-static",B4="oss-cn-beijing.aliyuncs.com",O4="galaxy-new-year-2027/v1/",z4=`https://${k4}.${B4}/${O4}`;function G4(n=globalThis.location){if(!n)return!1;const t=n.hostname||"";if(!t||t==="localhost"||t==="127.0.0.1"||t==="[::1]")return!1;try{const e=new URLSearchParams(n.search||"");if(e.get("source")==="github"||e.get("source")==="local")return!1}catch{}return!0}function V4(n){return String(n||"").replace(/^\.?\//,"").replace(/^\/+/,"")}function Pr(n,t=[],e=globalThis.location){const i=V4(n),s=`./${i}`,r=[];G4(e)&&r.push(`${z4}${i}`),r.push(s);for(const o of t)typeof o=="string"&&o&&!r.includes(o)&&r.push(o);return r}const H4="galaxy-tree-mediapipe-",W1="galaxy-tree-mediapipe-v0.10.35",hp="./mediapipe/wasm",W4="./mediapipe/hand_landmarker.task",up=["https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm","https://unpkg.com/@mediapipe/tasks-vision@0.10.35/wasm"],X4=["https://cdn.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task","https://fastly.jsdelivr.net/gh/zwxll/galaxy-christmas-tree@main/public/mediapipe/hand_landmarker.task"],Uc={"vision_wasm_internal.js":322044,"vision_wasm_internal.wasm":11153617,"vision_wasm_nosimd_internal.js":321847,"vision_wasm_nosimd_internal.wasm":10481398,"hand_landmarker.task":7819105},Nc={loader:5e4,wasm:1e6,model:1e6};async function q4(n){if(!(!(n!=null&&n.keys)||!(n!=null&&n.delete)))try{const t=await n.keys();await Promise.all(t.filter(e=>e.startsWith(H4)&&e!==W1).map(e=>n.delete(e)))}catch{}}async function Y4(n,t){if(!(n!=null&&n.open))return null;t.cleaned||(t.cleaned=!0,await q4(n));try{return await n.open(W1)}catch{return null}}async function j4(n,{expectedBytes:t=0,onChunk:e,onActivity:i}={}){var u,d,f;const s=Number((d=(u=n==null?void 0:n.headers)==null?void 0:u.get)==null?void 0:d.call(u,"content-length"))||0,r=Math.max(s,t||0);if(!((f=n==null?void 0:n.body)!=null&&f.getReader)){const g=new Uint8Array(await n.arrayBuffer());i==null||i();const m=Math.max(r,g.byteLength);return e==null||e(g.byteLength,m),g}const o=n.body.getReader(),a=[];let l=0;for(;;){const{done:g,value:m}=await o.read();if(g)break;if(m!=null&&m.byteLength){i==null||i(),a.push(m),l+=m.byteLength;const _=Math.max(r,l);e==null||e(Math.min(l,_),_)}}const c=new Uint8Array(l);let h=0;for(const g of a)c.set(g,h),h+=g.byteLength;return c}async function $4(n,{fetchFn:t,timeoutMs:e=2e4,maxTimeoutMs:i,expectedBytes:s=0,minBytes:r=1,onChunk:o}){var f,g,m,_,p,w;if(typeof t!="function")throw new Error("当前环境不支持网络请求");const a=new AbortController,l=i??(e>=1e3?Math.max(e*6,12e4):Math.max(e*4,200));let c=0;const h=()=>a.abort(new Error("Request timeout")),u=()=>{clearTimeout(c),c=setTimeout(h,e)};u();const d=setTimeout(h,l);try{const x=await t(n,{signal:a.signal});u();const v=(((g=(f=x==null?void 0:x.headers)==null?void 0:f.get)==null?void 0:g.call(f,"content-type"))||"").toLowerCase();if(!(x!=null&&x.ok)||v.includes("text/html"))throw(w=(_=(m=x==null?void 0:x.body)==null?void 0:m.cancel)==null?void 0:(p=_.call(m)).catch)==null||w.call(p,()=>{}),new Error(`无效资源响应 (${(x==null?void 0:x.status)||0}): ${n}`);const R=await j4(x,{expectedBytes:s,onChunk:o,onActivity:u});if(R.byteLength<r)throw new Error(`模型文件大小异常 (${R.byteLength})`);return R}catch(x){throw a.signal.aborted?a.signal.reason instanceof Error?a.signal.reason:new Error("Request timeout"):x}finally{clearTimeout(c),clearTimeout(d)}}function K4({fetchFn:n=(s=>(s=globalThis.fetch)==null?void 0:s.bind(globalThis))(),cacheStorage:t=globalThis.caches,timeoutMs:e=2e4,maxTimeoutMs:i}={}){const r=new Map,o=new Map,a={cleaned:!1};async function l({cacheKey:h,url:u,urls:d,expectedBytes:f=0,minBytes:g=1,contentType:m="application/octet-stream",onProgress:_}){if(r.has(h)){const x=r.get(h);return _==null||_(x.byteLength,x.byteLength),x}if(o.has(h)){const x=o.get(h);return _&&(x.listeners.add(_),x.loaded>0&&_(x.loaded,x.total)),x.promise}const p={loaded:0,total:f||g,listeners:new Set(_?[_]:[]),promise:null},w=(x,v)=>{p.loaded=x,p.total=v;for(const R of p.listeners)R(x,v)};p.promise=(async()=>{const x=`./mediapipe-cache/${h}`,v=await Y4(t,a);if(v)try{const b=await v.match(x);if(b){const S=new Uint8Array(await b.arrayBuffer());if(S.byteLength>=g)return r.set(h,S),w(S.byteLength,S.byteLength),S}}catch{}const R=Array.isArray(d)&&d.length?d:[u];let y=null,E=null;for(const b of R)try{y=await $4(b,{fetchFn:n,timeoutMs:e,maxTimeoutMs:i,expectedBytes:f,minBytes:g,onChunk:w});break}catch(S){E=S}if(!y)throw E;if(r.set(h,y),v&&typeof Response<"u")try{await v.put(x,new Response(y,{headers:{"Content-Type":m,"Content-Length":String(y.byteLength)}}))}catch{}return w(y.byteLength,y.byteLength),y})(),o.set(h,p);try{return await p.promise}finally{o.delete(h),p.listeners.clear()}}async function c({loaderFile:h="vision_wasm_internal.js",wasmFile:u="vision_wasm_internal.wasm",onProgress:d}={}){const f=[{loaded:0,total:Uc[h]||322044},{loaded:0,total:Uc[u]||11153617},{loaded:0,total:Uc["hand_landmarker.task"]}];let g=0,m=-1;const _=()=>{if(!d)return;const y=f.reduce((S,M)=>S+M.loaded,0),E=Math.max(1,f.reduce((S,M)=>S+M.total,0));let b=Math.floor(y/E*100);b=g<f.length?Math.min(99,Math.max(0,b)):100,b>m&&(m=b,d(b))},p=(y,E)=>E.then(b=>(f[y].loaded=b.byteLength,f[y].total=b.byteLength,g++,_(),b)),w=y=>(E,b)=>{f[y].loaded=E,f[y].total=Math.max(f[y].total,b),_()},[x,v,R]=await Promise.all([p(0,l({cacheKey:h,url:`${hp}/${h}`,urls:Pr(`mediapipe/wasm/${h}`,up.map(y=>`${y}/${h}`)),expectedBytes:f[0].total,minBytes:Nc.loader,contentType:"application/javascript",onProgress:w(0)})),p(1,l({cacheKey:u,url:`${hp}/${u}`,urls:Pr(`mediapipe/wasm/${u}`,up.map(y=>`${y}/${u}`)),expectedBytes:f[1].total,minBytes:Nc.wasm,contentType:"application/wasm",onProgress:w(1)})),p(2,l({cacheKey:"hand_landmarker.task",url:W4,urls:Pr("mediapipe/hand_landmarker.task",X4),expectedBytes:f[2].total,minBytes:Nc.model,contentType:"application/octet-stream",onProgress:w(2)}))]);return{loaderBytes:x,wasmBytes:v,modelBytes:R}}return{loadAsset:l,loadBundle:c}}const dp=K4(),Va=[3,2,1],Z4=140,J4=2200,Q4=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]];class tb{constructor(t={}){var e;this.video=t.video,this.previewCanvas=t.previewCanvas,this.previewCtx=((e=this.previewCanvas)==null?void 0:e.getContext("2d"))||null,this.onStateChange=t.onStateChange||(()=>{}),this.onGestureLabel=t.onGestureLabel||(()=>{}),this.onModeCommand=t.onModeCommand||(()=>{}),this.onFireworksGesture=t.onFireworksGesture||(()=>{}),this.onPinchSpark=t.onPinchSpark||(()=>{}),this.onPinchGrab=t.onPinchGrab||(()=>{}),this.onPinchRelease=t.onPinchRelease||(()=>{}),this.hasPhotos=t.hasPhotos||(()=>!1),this.onFrame=t.onFrame||(()=>{}),this.handLandmarker=null,this.stream=null,this.enabled=!1,this.loading=!1,this.preloadScheduled=!1,this.resolvedWasmFiles=null,this.rafId=0,this.lastVideoTime=-1,this.lastDetectTs=0,this.lastFrameTs=0,this.pendingMode=null,this.pendingSince=0,this.fireworksGesture=null,this.lastPinchBurstTs=0,this.isPinching=!1,this.pinchReleaseSince=0,this.smoothedPalmSpan=null,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.previewVisible=!0,this.handState={detected:!1,x:0,y:0,pointerX:.5,pointerY:.5,ndcX:0,ndcY:0,pinching:!1,aimFrozen:!1,zoomFactor:null},this.mobile=window.matchMedia("(pointer: coarse)").matches||Math.min(window.innerWidth,window.innerHeight)<650,this.adaptiveInterval=this.mobile?70:40}setPreviewVisible(t){this.previewVisible=!!t,!this.previewVisible&&this.hadSkeleton&&this.previewCanvas&&this.previewCtx&&(this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.hadSkeleton=!1)}async toggle(){return this.loading?this.enabled:this.enabled?(this.stop(),!1):(await this.start(),this.enabled)}async start(){var t;if(!(this.enabled||this.loading)){this.loading=!0,this.onStateChange({active:!1,loading:!0,message:"请求摄像头权限…"});try{if(!((t=navigator.mediaDevices)!=null&&t.getUserMedia))throw new Error("当前浏览器或非 HTTPS/Localhost 环境不支持摄像头调用");this.stream=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:160,max:200},height:{ideal:120,max:160},frameRate:{ideal:12,max:15},facingMode:"user"},audio:!1}),this.video.srcObject=this.stream,await this.video.play(),this.handLandmarker||(this.onStateChange({active:!1,loading:!0,progress:2,message:"加载模型 0%…"}),this.handLandmarker=await this._createLandmarker(e=>{this.onStateChange({active:!1,loading:!0,progress:e,message:e>=100?"初始化手势引擎…":`加载模型 ${e}%…`})})),this.enabled=!0,this.loading=!1,this.lastVideoTime=-1,this.lastFrameTs=performance.now(),this.onStateChange({active:!0,loading:!1,progress:null,message:"摄像头已开启"}),this._emitLabel("等待手势…",!1),this._loop()}catch(e){this.stop(),this.loading=!1;const i=this._friendlyError(e);this.onStateChange({active:!1,loading:!1,progress:null,error:i})}}}async _resolveWasmFilenames(){if(this.resolvedWasmFiles)return this.resolvedWasmFiles;try{const t=await vr.forVisionTasks(""),e=((t==null?void 0:t.wasmLoaderPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.js",i=((t==null?void 0:t.wasmBinaryPath)||"").replace(/^\/+/,"")||"vision_wasm_internal.wasm";this.resolvedWasmFiles={loaderFile:e,wasmFile:i}}catch{this.resolvedWasmFiles={loaderFile:"vision_wasm_internal.js",wasmFile:"vision_wasm_internal.wasm"}}return this.resolvedWasmFiles}schedulePreload(){var e;if(this.preloadScheduled||this.handLandmarker||(e=navigator.connection)!=null&&e.saveData)return;this.preloadScheduled=!0;const t=async()=>{if(!this.handLandmarker)try{const{loaderFile:i,wasmFile:s}=await this._resolveWasmFilenames();await dp.loadBundle({loaderFile:i,wasmFile:s})}catch{}};typeof requestIdleCallback=="function"?requestIdleCallback(()=>{t()},{timeout:2500}):setTimeout(t,1200)}async _createLandmarker(t){const{loaderFile:e,wasmFile:i}=await this._resolveWasmFilenames(),{loaderBytes:s,wasmBytes:r,modelBytes:o}=await dp.loadBundle({loaderFile:e,wasmFile:i,onProgress:t}),a=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),l=URL.createObjectURL(new Blob([r],{type:"application/wasm"})),c={wasmLoaderPath:a,wasmBinaryPath:l},h=u=>({baseOptions:{modelAssetBuffer:o.slice(),delegate:u},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.55,minHandPresenceConfidence:.55,minTrackingConfidence:.55});try{try{return await un.createFromOptions(c,h("GPU"))}catch{return await un.createFromOptions(c,h("CPU"))}}finally{URL.revokeObjectURL(a),URL.revokeObjectURL(l)}}_friendlyError(t){const e=(t==null?void 0:t.name)||"";return e==="NotAllowedError"||e==="PermissionDeniedError"?"未获得摄像头权限，请在浏览器地址栏允许访问后重试。":e==="NotFoundError"||e==="DevicesNotFoundError"?"未检测到可用摄像头设备，仍可直接使用鼠标/触控交互。":e==="NotReadableError"?"摄像头正被其他程序占用，请关闭占用后重试。":e==="AbortError"||/timeout/i.test((t==null?void 0:t.message)||"")?"手势模型下载超时，当前网络较慢，请稍后重试。":e==="TypeError"||/failed to fetch|networkerror/i.test((t==null?void 0:t.message)||"")?"手势模型下载失败，请检查网络连接后重试。":(t==null?void 0:t.message)||"无法启动手势识别，请检查网络或浏览器权限。"}_emitLabel(t,e){t===this.lastLabelText&&e===this.lastLabelDetected||(this.lastLabelText=t,this.lastLabelDetected=e,this.onGestureLabel(t,e))}_loop(){var s;if(!this.enabled)return;this.rafId=requestAnimationFrame(()=>this._loop());const t=performance.now(),e=this.handState.detected,i=this.lastFrameTs?Math.min((t-this.lastFrameTs)/1e3,.08):.016;if(this.lastFrameTs=t,this.video.readyState>=2&&this.handLandmarker&&this.video.currentTime!==this.lastVideoTime&&t-this.lastDetectTs>=this.adaptiveInterval){this.lastDetectTs=t,this.lastVideoTime=this.video.currentTime;try{const r=performance.now(),o=this.handLandmarker.detectForVideo(this.video,t),a=performance.now()-r,l=this.mobile?70:40;this.adaptiveInterval=Math.min(180,Math.max(l,a*2.2));const c=((s=o==null?void 0:o.landmarks)==null?void 0:s[0])||null;this._processLandmarks(c,t),this.previewVisible&&this._drawSkeleton(c)}catch(r){console.warn("Hand detection error:",r)}}(this.handState.detected||e)&&this.onFrame(this.handState,i)}_processLandmarks(t,e){var b,S;if(!t){this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.pendingMode=null,this.fireworksGesture=null,this.isPinching=!1,this.pinchReleaseSince=0,this._emitLabel("未检测到手掌",!1);return}const i=(.5-t[9].x)*2,s=(t[9].y-.5)*2,r=this.handState.detected;r?(this.handState.x+=(i-this.handState.x)*.82,this.handState.y+=(s-this.handState.y)*.82):(this.handState.x=i,this.handState.y=s),this.handState.detected=!0;const o=t[0],a=Math.max(.05,Math.hypot(t[9].x-o.x,t[9].y-o.y)),l=[8,12,16,20];let c=0,h=0;for(const[M,P]of l.entries()){const L=Math.hypot(t[P].x-o.x,t[P].y-o.y);c+=L;const I=t[P-2],N=Math.hypot(I.x-o.x,I.y-o.y);L-N>a*.2&&(h|=1<<M)}const u=c/(4*a),d=Math.hypot(t[4].x-t[8].x,t[4].y-t[8].y)/a,f=h===7?3:h===3?2:h===1?1:0,g=this._trackFireworksGesture(d>=.36&&!this.isPinching?f:0,e),m=(t[4].x+t[8].x)*.5,_=(t[4].y+t[8].y)*.5,p=Math.max(0,Math.min(1,(1-m-.1)/.8)),w=Math.max(0,Math.min(1,(_-.1)/.8));(!r||d>=.44)&&(this.handState.pointerX=p,this.handState.pointerY=w),this.handState.ndcX=this.handState.pointerX*2-1,this.handState.ndcY=1-this.handState.pointerY*2;const x=(b=this.video)!=null&&b.videoWidth&&((S=this.video)!=null&&S.videoHeight)?this.video.videoWidth/this.video.videoHeight:4/3,v=Math.hypot((t[9].x-o.x)*x,t[9].y-o.y),R=Math.hypot((t[5].x-t[17].x)*x,t[5].y-t[17].y),y=Math.max(v,R*1.15);this.smoothedPalmSpan===null?this.smoothedPalmSpan=y:Math.abs(y-this.smoothedPalmSpan)>.008&&(this.smoothedPalmSpan+=(y-this.smoothedPalmSpan)*.22),this.handState.zoomFactor=Math.max(0,Math.min(1,(this.smoothedPalmSpan-.12)/(.4-.12)));let E="移手旋转 · 远近缩放";if(d<.36){this.pinchReleaseSince=0;const M=!this.isPinching;this.isPinching=!0;const P=this.handState.ndcX,L=this.handState.ndcY;this.hasPhotos()?(E="捏合 · 聚焦照片",M&&this.onPinchGrab(P,L)):(E="捏合 · 撒落星光",e-this.lastPinchBurstTs>650&&(this.lastPinchBurstTs=e,this.onPinchSpark(P,L))),this.pendingMode=null}else this.isPinching&&(d>.56?this.pinchReleaseSince?e-this.pinchReleaseSince>=180&&(this.isPinching=!1,this.pinchReleaseSince=0,this.onPinchRelease()):this.pinchReleaseSince=e:this.pinchReleaseSince=0),this.isPinching?this.pendingMode=null:g||f===3?(E=g||"稳住三指 · 准备烟花",this.pendingMode=null):u>1.72?(E="张掌 · 星云散开",this._debounceMode("SCATTER",e)):u<1.18?(E="握拳 · 聚合成灯",this._debounceMode("TREE",e)):this.pendingMode=null;this.handState.pinching=this.isPinching,this.handState.aimFrozen=d<.44||this.isPinching,this._emitLabel(E,!0)}_trackFireworksGesture(t,e){const i=this.fireworksGesture??(this.fireworksGesture={candidate:0,since:0,pose:0,step:0,deadline:0});if(e>i.deadline&&(i.step=0),t!==i.candidate)i.candidate=t,i.since=e;else if(t!==i.pose&&e-i.since>=Z4&&(i.pose=t,t===Va[i.step]?i.step++:i.step=t===Va[0]?1:0,i.deadline=e+J4,i.step===Va.length))return i.step=0,this.onFireworksGesture(),"3 · 2 · 1 · 2027 跨年烟花";return i.step?`烟花手势 · 请比 ${Va[i.step]}`:""}_debounceMode(t,e){if(this.pendingMode!==t){this.pendingMode=t,this.pendingSince=e;return}e-this.pendingSince>=220&&(this.onModeCommand(t),this.pendingSince=e+900)}_drawSkeleton(t){const e=this.previewCanvas,i=this.previewCtx;if(!(!e||!i)){if(!t){this.hadSkeleton&&(i.clearRect(0,0,e.width,e.height),this.hadSkeleton=!1);return}i.clearRect(0,0,e.width,e.height),i.strokeStyle="rgba(249, 221, 160, 0.88)",i.lineWidth=1.6,i.beginPath();for(const[s,r]of Q4){const o=(1-t[s].x)*e.width,a=t[s].y*e.height,l=(1-t[r].x)*e.width,c=t[r].y*e.height;i.moveTo(o,a),i.lineTo(l,c)}i.stroke();for(let s=0;s<t.length;s++){const r=(1-t[s].x)*e.width,o=t[s].y*e.height;i.fillStyle=s===4||s===8?"#ff9ee2":"#fff6dc",i.beginPath(),i.arc(r,o,s===4||s===8?3:2,0,Math.PI*2),i.fill()}this.hadSkeleton=!0}}stop(){if(this.enabled=!1,this.fireworksGesture=null,cancelAnimationFrame(this.rafId),this.handState.detected=!1,this.handState.pinching=!1,this.handState.aimFrozen=!1,this.handState.zoomFactor=null,this.smoothedPalmSpan=null,this.isPinching=!1,this.pinchReleaseSince=0,this.hadSkeleton=!1,this.lastLabelText="",this.lastLabelDetected=null,this.adaptiveInterval=this.mobile?70:40,this.stream){for(const t of this.stream.getTracks())t.stop();this.stream=null}this.video&&(this.video.srcObject=null),this.previewCanvas&&this.previewCtx&&this.previewCtx.clearRect(0,0,this.previewCanvas.width,this.previewCanvas.height),this.onFrame(this.handState,0),this.onStateChange({active:!1,loading:!1,message:"摄像头已关闭"})}dispose(){var t,e;this.stop(),(e=(t=this.handLandmarker)==null?void 0:t.close)==null||e.call(t),this.handLandmarker=null}}const eb="GalaxyTreePhotosDB",ci="photos",nb=1;function X1(n,{maxSide:t=1024,quality:e=.88,maxBytes:i=1/0}={}){return new Promise((s,r)=>{const o=new FileReader;o.onerror=()=>r(new Error("读取图片文件失败")),o.onload=()=>{const a=new Image;a.onerror=()=>r(new Error("图片解码失败")),a.onload=()=>{const l=Math.min(1,t/Math.max(a.width,a.height,1));let c=Math.max(1,Math.round(a.width*l)),h=Math.max(1,Math.round(a.height*l));const u=document.createElement("canvas"),d=u.getContext("2d",{colorSpace:"srgb"})||u.getContext("2d");if(!d){r(new Error("无法创建图片画布"));return}for(;;){u.width=c,u.height=h,d.fillStyle="#09070c",d.fillRect(0,0,c,h),d.drawImage(a,0,0,c,h);const f=u.toDataURL("image/jpeg",e),g=f.endsWith("==")?2:f.endsWith("=")?1:0,m=(f.length-23)*3/4-g;if(f.startsWith("data:image/jpeg;base64,")&&m<=i){s({dataUrl:f,width:c,height:h});return}if(Math.max(c,h)<=64){r(new Error("无法将照片压缩到分享大小"));return}c=Math.max(1,Math.floor(c*.8)),h=Math.max(1,Math.floor(h*.8))}},a.src=o.result},o.readAsDataURL(n)})}class ib{constructor(){this.db=null,this.memory=[]}async init(){if("indexedDB"in window)try{this.db=await new Promise((t,e)=>{const i=indexedDB.open(eb,nb);i.onupgradeneeded=s=>{const r=s.target.result;r.objectStoreNames.contains(ci)||r.createObjectStore(ci,{keyPath:"id"})},i.onsuccess=()=>t(i.result),i.onerror=()=>e(i.error)})}catch(t){console.warn("IndexedDB unavailable, using in-memory store:",t),this.db=null}}async getAll(){return this.db?new Promise(t=>{try{const i=this.db.transaction(ci,"readonly").objectStore(ci).getAll();i.onsuccess=()=>t(i.result||[]),i.onerror=()=>t([...this.memory])}catch{t([...this.memory])}}):[...this.memory]}async add(t){if(this.memory.push(t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(ci,"readwrite");i.objectStore(ci).put(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async remove(t){if(this.memory=this.memory.filter(e=>e.id!==t),!!this.db)return new Promise(e=>{try{const i=this.db.transaction(ci,"readwrite");i.objectStore(ci).delete(t),i.oncomplete=()=>e(),i.onerror=()=>e()}catch{e()}})}async clear(){if(this.memory=[],!!this.db)return new Promise(t=>{try{const e=this.db.transaction(ci,"readwrite");e.objectStore(ci).clear(),e.oncomplete=()=>t(),e.onerror=()=>t()}catch{t()}})}}const sb="https://zpqbbawremufcxxszgde.supabase.co",rb="sb_publishable_TrHJT1OLWQ-mmoypikTASw_u9oHFaYi",vn=25,q1="galaxy_tree_share_identity",kd=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,Y1=/^[a-f0-9]{64}$/,Bd=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),ob=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],hi=(n,t)=>t>>>n|t<<32-n;function j1(n){var e;const t=new Uint8Array(n);if(typeof((e=globalThis.crypto)==null?void 0:e.getRandomValues)=="function")return globalThis.crypto.getRandomValues(t);for(let i=0;i<n;i++)t[i]=Math.floor(Math.random()*256);return t}const fp=()=>Bd(j1(32));function pp(){var e;if(typeof((e=globalThis.crypto)==null?void 0:e.randomUUID)=="function")return globalThis.crypto.randomUUID();const n=j1(16);n[6]=n[6]&15|64,n[8]=n[8]&63|128;const t=Bd(n);return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}function ab(n){const t=n.length,e=Math.ceil((t+9)/64)*64,i=new Uint8Array(e);i.set(n),i[t]=128;const s=new DataView(i.buffer),r=t*8;s.setUint32(e-8,Math.floor(r/4294967296),!1),s.setUint32(e-4,r>>>0,!1);let o=1779033703,a=3144134277,l=1013904242,c=2773480762,h=1359893119,u=2600822924,d=528734635,f=1541459225;const g=new Uint32Array(64);for(let m=0;m<e;m+=64){for(let b=0;b<16;b++)g[b]=s.getUint32(m+b*4,!1);for(let b=16;b<64;b++){const S=hi(7,g[b-15])^hi(18,g[b-15])^g[b-15]>>>3,M=hi(17,g[b-2])^hi(19,g[b-2])^g[b-2]>>>10;g[b]=g[b-16]+S+g[b-7]+M>>>0}let _=o,p=a,w=l,x=c,v=h,R=u,y=d,E=f;for(let b=0;b<64;b++){const S=hi(6,v)^hi(11,v)^hi(25,v),M=v&R^~v&y,P=E+S+M+ob[b]+g[b]>>>0,L=hi(2,_)^hi(13,_)^hi(22,_),I=_&p^_&w^p&w,N=L+I>>>0;E=y,y=R,R=v,v=x+P>>>0,x=w,w=p,p=_,_=P+N>>>0}o=o+_>>>0,a=a+p>>>0,l=l+w>>>0,c=c+x>>>0,h=h+v>>>0,u=u+R>>>0,d=d+y>>>0,f=f+E>>>0}return[o,a,l,c,h,u,d,f].map(m=>m.toString(16).padStart(8,"0")).join("")}const mp=async n=>{var t,e;return typeof((e=(t=globalThis.crypto)==null?void 0:t.subtle)==null?void 0:e.digest)=="function"?Bd(new Uint8Array(await globalThis.crypto.subtle.digest("SHA-256",n))):ab(n)};function $1(n,t){try{return JSON.parse(n.getItem(t))}catch{return null}}function gp(n,t,e){try{n.setItem(t,JSON.stringify(e))}catch{throw new Error("浏览器无法保存分享凭证，请允许使用本地存储后重试")}}function K1(n=localStorage){const t=$1(n,q1);return kd.test(t==null?void 0:t.browserId)&&Y1.test(t==null?void 0:t.browserKey)?t:null}async function ml(n){const t=new AbortController,e=setTimeout(()=>t.abort(),45e3);try{const i=await fetch(sb+"/functions/v1/tree-share",{method:"POST",headers:{"Content-Type":"application/json",apikey:rb},body:JSON.stringify({protocolVersion:1,...n}),signal:t.signal}),s=await i.json().catch(()=>({}));if(!i.ok)throw new Error(s.error||"分享服务暂时不可用，请稍后重试");return s}catch(i){throw t.signal.aborted?new Error("分享请求超时，请重试"):i instanceof TypeError?new Error("无法连接分享服务，请检查网络后重试"):i}finally{clearTimeout(e)}}function Od(n,t=location.href){const e=new URL(t);return e.search="",e.hash="",n&&e.searchParams.set("s",n),e.href}async function lb(n,{request:t=ml}={}){if(!kd.test(n))throw new Error("分享链接无效，请扫描完整的二维码");const{snapshot:e}=await t({action:"read",shareId:n});if(!Array.isArray(e==null?void 0:e.photos)||e.photos.some(i=>!i.url))throw new Error("这份分享的照片暂时无法读取");return e}async function cb(n){const t=await(await fetch(n)).blob(),{dataUrl:e}=await X1(t,{maxSide:900,quality:.7,maxBytes:300*1024});return e}async function hb({greeting:n,blessing:t,themeId:e,photos:i=[]},{storage:s=localStorage,compress:r=cb,request:o=ml,onProgress:a=()=>{}}={}){if(!Array.isArray(i)||i.length>vn)throw new Error(`最多选择 ${vn} 张照片`);const l={greeting:n,blessing:t,themeId:e,photos:[],files:[]},c=new Map;for(const[m,_]of i.entries()){a("正在整理照片 "+(m+1)+" / "+i.length+"…");const p=await r(_),w=Uint8Array.from(atob(p.split(",")[1]),R=>R.charCodeAt(0)),x=await mp(w);let v=c.get(x);if(!v){const R={fileId:"photo-"+(c.size+1),bytes:w.length,sha256:x};v={file:R,dataUrl:p},c.set(x,v),l.files.push(R)}l.photos.push({fileId:v.file.fileId})}let h=K1(s);h||(h={browserId:pp(),browserKey:fp()},gp(s,q1,h));const u=await mp(new TextEncoder().encode(JSON.stringify(l))),d="galaxy_tree_share_pending:"+h.browserId+":"+u;let f=$1(s,d);(!kd.test(f==null?void 0:f.shareId)||!Y1.test(f==null?void 0:f.managementKey))&&(f={shareId:pp(),managementKey:fp()},gp(s,d,f));const g={...h,...f};try{a("正在检查云端空间…");const{uploadedIds:m}=await o({action:"begin",...g,manifest:l}),_=new Set(m);for(const{file:w,dataUrl:x}of c.values())_.has(w.fileId)||(a("正在上传照片 "+(_.size+1)+" / "+c.size+"…"),await o({action:"upload",...g,fileId:w.fileId,dataUrl:x}),_.add(w.fileId));a("正在发布圣诞树…");const{shareId:p}=await o({action:"finish",...g});return s.removeItem(d),p}catch(m){throw["上传会话已关闭","此分享链接已失效，请重新分享"].includes(m.message)&&s.removeItem(d),m}}function ub(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var pr={},kc,_p;function db(){return _p||(_p=1,kc=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),kc}var Bc={},is={},vp;function Ys(){if(vp)return is;vp=1;let n;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return is.getSymbolSize=function(i){if(!i)throw new Error('"version" cannot be null or undefined');if(i<1||i>40)throw new Error('"version" should be in range from 1 to 40');return i*4+17},is.getSymbolTotalCodewords=function(i){return t[i]},is.getBCHDigit=function(e){let i=0;for(;e!==0;)i++,e>>>=1;return i},is.setToSJISFunction=function(i){if(typeof i!="function")throw new Error('"toSJISFunc" is not a valid function.');n=i},is.isKanjiModeEnabled=function(){return typeof n<"u"},is.toSJIS=function(i){return n(i)},is}var Oc={},xp;function zd(){return xp||(xp=1,(function(n){n.L={bit:1},n.M={bit:0},n.Q={bit:3},n.H={bit:2};function t(e){if(typeof e!="string")throw new Error("Param is not a string");switch(e.toLowerCase()){case"l":case"low":return n.L;case"m":case"medium":return n.M;case"q":case"quartile":return n.Q;case"h":case"high":return n.H;default:throw new Error("Unknown EC Level: "+e)}}n.isValid=function(i){return i&&typeof i.bit<"u"&&i.bit>=0&&i.bit<4},n.from=function(i,s){if(n.isValid(i))return i;try{return t(i)}catch{return s}}})(Oc)),Oc}var zc,yp;function fb(){if(yp)return zc;yp=1;function n(){this.buffer=[],this.length=0}return n.prototype={get:function(t){const e=Math.floor(t/8);return(this.buffer[e]>>>7-t%8&1)===1},put:function(t,e){for(let i=0;i<e;i++)this.putBit((t>>>e-i-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const e=Math.floor(this.length/8);this.buffer.length<=e&&this.buffer.push(0),t&&(this.buffer[e]|=128>>>this.length%8),this.length++}},zc=n,zc}var Gc,Mp;function pb(){if(Mp)return Gc;Mp=1;function n(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return n.prototype.set=function(t,e,i,s){const r=t*this.size+e;this.data[r]=i,s&&(this.reservedBit[r]=!0)},n.prototype.get=function(t,e){return this.data[t*this.size+e]},n.prototype.xor=function(t,e,i){this.data[t*this.size+e]^=i},n.prototype.isReserved=function(t,e){return this.reservedBit[t*this.size+e]},Gc=n,Gc}var Vc={},Sp;function mb(){return Sp||(Sp=1,(function(n){const t=Ys().getSymbolSize;n.getRowColCoords=function(i){if(i===1)return[];const s=Math.floor(i/7)+2,r=t(i),o=r===145?26:Math.ceil((r-13)/(2*s-2))*2,a=[r-7];for(let l=1;l<s-1;l++)a[l]=a[l-1]-o;return a.push(6),a.reverse()},n.getPositions=function(i){const s=[],r=n.getRowColCoords(i),o=r.length;for(let a=0;a<o;a++)for(let l=0;l<o;l++)a===0&&l===0||a===0&&l===o-1||a===o-1&&l===0||s.push([r[a],r[l]]);return s}})(Vc)),Vc}var Hc={},wp;function gb(){if(wp)return Hc;wp=1;const n=Ys().getSymbolSize,t=7;return Hc.getPositions=function(i){const s=n(i);return[[0,0],[s-t,0],[0,s-t]]},Hc}var Wc={},bp;function _b(){return bp||(bp=1,(function(n){n.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};n.isValid=function(s){return s!=null&&s!==""&&!isNaN(s)&&s>=0&&s<=7},n.from=function(s){return n.isValid(s)?parseInt(s,10):void 0},n.getPenaltyN1=function(s){const r=s.size;let o=0,a=0,l=0,c=null,h=null;for(let u=0;u<r;u++){a=l=0,c=h=null;for(let d=0;d<r;d++){let f=s.get(u,d);f===c?a++:(a>=5&&(o+=t.N1+(a-5)),c=f,a=1),f=s.get(d,u),f===h?l++:(l>=5&&(o+=t.N1+(l-5)),h=f,l=1)}a>=5&&(o+=t.N1+(a-5)),l>=5&&(o+=t.N1+(l-5))}return o},n.getPenaltyN2=function(s){const r=s.size;let o=0;for(let a=0;a<r-1;a++)for(let l=0;l<r-1;l++){const c=s.get(a,l)+s.get(a,l+1)+s.get(a+1,l)+s.get(a+1,l+1);(c===4||c===0)&&o++}return o*t.N2},n.getPenaltyN3=function(s){const r=s.size;let o=0,a=0,l=0;for(let c=0;c<r;c++){a=l=0;for(let h=0;h<r;h++)a=a<<1&2047|s.get(c,h),h>=10&&(a===1488||a===93)&&o++,l=l<<1&2047|s.get(h,c),h>=10&&(l===1488||l===93)&&o++}return o*t.N3},n.getPenaltyN4=function(s){let r=0;const o=s.data.length;for(let l=0;l<o;l++)r+=s.data[l];return Math.abs(Math.ceil(r*100/o/5)-10)*t.N4};function e(i,s,r){switch(i){case n.Patterns.PATTERN000:return(s+r)%2===0;case n.Patterns.PATTERN001:return s%2===0;case n.Patterns.PATTERN010:return r%3===0;case n.Patterns.PATTERN011:return(s+r)%3===0;case n.Patterns.PATTERN100:return(Math.floor(s/2)+Math.floor(r/3))%2===0;case n.Patterns.PATTERN101:return s*r%2+s*r%3===0;case n.Patterns.PATTERN110:return(s*r%2+s*r%3)%2===0;case n.Patterns.PATTERN111:return(s*r%3+(s+r)%2)%2===0;default:throw new Error("bad maskPattern:"+i)}}n.applyMask=function(s,r){const o=r.size;for(let a=0;a<o;a++)for(let l=0;l<o;l++)r.isReserved(l,a)||r.xor(l,a,e(s,l,a))},n.getBestMask=function(s,r){const o=Object.keys(n.Patterns).length;let a=0,l=1/0;for(let c=0;c<o;c++){r(c),n.applyMask(c,s);const h=n.getPenaltyN1(s)+n.getPenaltyN2(s)+n.getPenaltyN3(s)+n.getPenaltyN4(s);n.applyMask(c,s),h<l&&(l=h,a=c)}return a}})(Wc)),Wc}var Ha={},Ep;function Z1(){if(Ep)return Ha;Ep=1;const n=zd(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],e=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return Ha.getBlocksCount=function(s,r){switch(r){case n.L:return t[(s-1)*4+0];case n.M:return t[(s-1)*4+1];case n.Q:return t[(s-1)*4+2];case n.H:return t[(s-1)*4+3];default:return}},Ha.getTotalCodewordsCount=function(s,r){switch(r){case n.L:return e[(s-1)*4+0];case n.M:return e[(s-1)*4+1];case n.Q:return e[(s-1)*4+2];case n.H:return e[(s-1)*4+3];default:return}},Ha}var Xc={},bo={},Tp;function vb(){if(Tp)return bo;Tp=1;const n=new Uint8Array(512),t=new Uint8Array(256);return(function(){let i=1;for(let s=0;s<255;s++)n[s]=i,t[i]=s,i<<=1,i&256&&(i^=285);for(let s=255;s<512;s++)n[s]=n[s-255]})(),bo.log=function(i){if(i<1)throw new Error("log("+i+")");return t[i]},bo.exp=function(i){return n[i]},bo.mul=function(i,s){return i===0||s===0?0:n[t[i]+t[s]]},bo}var Ap;function xb(){return Ap||(Ap=1,(function(n){const t=vb();n.mul=function(i,s){const r=new Uint8Array(i.length+s.length-1);for(let o=0;o<i.length;o++)for(let a=0;a<s.length;a++)r[o+a]^=t.mul(i[o],s[a]);return r},n.mod=function(i,s){let r=new Uint8Array(i);for(;r.length-s.length>=0;){const o=r[0];for(let l=0;l<s.length;l++)r[l]^=t.mul(s[l],o);let a=0;for(;a<r.length&&r[a]===0;)a++;r=r.slice(a)}return r},n.generateECPolynomial=function(i){let s=new Uint8Array([1]);for(let r=0;r<i;r++)s=n.mul(s,new Uint8Array([1,t.exp(r)]));return s}})(Xc)),Xc}var qc,Pp;function yb(){if(Pp)return qc;Pp=1;const n=xb();function t(e){this.genPoly=void 0,this.degree=e,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(i){this.degree=i,this.genPoly=n.generateECPolynomial(this.degree)},t.prototype.encode=function(i){if(!this.genPoly)throw new Error("Encoder not initialized");const s=new Uint8Array(i.length+this.degree);s.set(i);const r=n.mod(s,this.genPoly),o=this.degree-r.length;if(o>0){const a=new Uint8Array(this.degree);return a.set(r,o),a}return r},qc=t,qc}var Yc={},jc={},$c={},Cp;function J1(){return Cp||(Cp=1,$c.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),$c}var ui={},Rp;function Q1(){if(Rp)return ui;Rp=1;const n="[0-9]+",t="[A-Z $%*+\\-./:]+";let e="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";e=e.replace(/u/g,"\\u");const i="(?:(?![A-Z0-9 $%*+\\-./:]|"+e+`)(?:.|[\r
]))+`;ui.KANJI=new RegExp(e,"g"),ui.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),ui.BYTE=new RegExp(i,"g"),ui.NUMERIC=new RegExp(n,"g"),ui.ALPHANUMERIC=new RegExp(t,"g");const s=new RegExp("^"+e+"$"),r=new RegExp("^"+n+"$"),o=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return ui.testKanji=function(l){return s.test(l)},ui.testNumeric=function(l){return r.test(l)},ui.testAlphanumeric=function(l){return o.test(l)},ui}var Lp;function js(){return Lp||(Lp=1,(function(n){const t=J1(),e=Q1();n.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},n.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},n.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},n.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},n.MIXED={bit:-1},n.getCharCountIndicator=function(r,o){if(!r.ccBits)throw new Error("Invalid mode: "+r);if(!t.isValid(o))throw new Error("Invalid version: "+o);return o>=1&&o<10?r.ccBits[0]:o<27?r.ccBits[1]:r.ccBits[2]},n.getBestModeForData=function(r){return e.testNumeric(r)?n.NUMERIC:e.testAlphanumeric(r)?n.ALPHANUMERIC:e.testKanji(r)?n.KANJI:n.BYTE},n.toString=function(r){if(r&&r.id)return r.id;throw new Error("Invalid mode")},n.isValid=function(r){return r&&r.bit&&r.ccBits};function i(s){if(typeof s!="string")throw new Error("Param is not a string");switch(s.toLowerCase()){case"numeric":return n.NUMERIC;case"alphanumeric":return n.ALPHANUMERIC;case"kanji":return n.KANJI;case"byte":return n.BYTE;default:throw new Error("Unknown mode: "+s)}}n.from=function(r,o){if(n.isValid(r))return r;try{return i(r)}catch{return o}}})(jc)),jc}var Ip;function Mb(){return Ip||(Ip=1,(function(n){const t=Ys(),e=Z1(),i=zd(),s=js(),r=J1(),o=7973,a=t.getBCHDigit(o);function l(d,f,g){for(let m=1;m<=40;m++)if(f<=n.getCapacity(m,g,d))return m}function c(d,f){return s.getCharCountIndicator(d,f)+4}function h(d,f){let g=0;return d.forEach(function(m){const _=c(m.mode,f);g+=_+m.getBitsLength()}),g}function u(d,f){for(let g=1;g<=40;g++)if(h(d,g)<=n.getCapacity(g,f,s.MIXED))return g}n.from=function(f,g){return r.isValid(f)?parseInt(f,10):g},n.getCapacity=function(f,g,m){if(!r.isValid(f))throw new Error("Invalid QR Code version");typeof m>"u"&&(m=s.BYTE);const _=t.getSymbolTotalCodewords(f),p=e.getTotalCodewordsCount(f,g),w=(_-p)*8;if(m===s.MIXED)return w;const x=w-c(m,f);switch(m){case s.NUMERIC:return Math.floor(x/10*3);case s.ALPHANUMERIC:return Math.floor(x/11*2);case s.KANJI:return Math.floor(x/13);case s.BYTE:default:return Math.floor(x/8)}},n.getBestVersionForData=function(f,g){let m;const _=i.from(g,i.M);if(Array.isArray(f)){if(f.length>1)return u(f,_);if(f.length===0)return 1;m=f[0]}else m=f;return l(m.mode,m.getLength(),_)},n.getEncodedBits=function(f){if(!r.isValid(f)||f<7)throw new Error("Invalid QR Code version");let g=f<<12;for(;t.getBCHDigit(g)-a>=0;)g^=o<<t.getBCHDigit(g)-a;return f<<12|g}})(Yc)),Yc}var Kc={},Dp;function Sb(){if(Dp)return Kc;Dp=1;const n=Ys(),t=1335,e=21522,i=n.getBCHDigit(t);return Kc.getEncodedBits=function(r,o){const a=r.bit<<3|o;let l=a<<10;for(;n.getBCHDigit(l)-i>=0;)l^=t<<n.getBCHDigit(l)-i;return(a<<10|l)^e},Kc}var Zc={},Jc,Fp;function wb(){if(Fp)return Jc;Fp=1;const n=js();function t(e){this.mode=n.NUMERIC,this.data=e.toString()}return t.getBitsLength=function(i){return 10*Math.floor(i/3)+(i%3?i%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){let s,r,o;for(s=0;s+3<=this.data.length;s+=3)r=this.data.substr(s,3),o=parseInt(r,10),i.put(o,10);const a=this.data.length-s;a>0&&(r=this.data.substr(s),o=parseInt(r,10),i.put(o,a*3+1))},Jc=t,Jc}var Qc,Up;function bb(){if(Up)return Qc;Up=1;const n=js(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function e(i){this.mode=n.ALPHANUMERIC,this.data=i}return e.getBitsLength=function(s){return 11*Math.floor(s/2)+6*(s%2)},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(s){let r;for(r=0;r+2<=this.data.length;r+=2){let o=t.indexOf(this.data[r])*45;o+=t.indexOf(this.data[r+1]),s.put(o,11)}this.data.length%2&&s.put(t.indexOf(this.data[r]),6)},Qc=e,Qc}var th,Np;function Eb(){if(Np)return th;Np=1;const n=js();function t(e){this.mode=n.BYTE,typeof e=="string"?this.data=new TextEncoder().encode(e):this.data=new Uint8Array(e)}return t.getBitsLength=function(i){return i*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(e){for(let i=0,s=this.data.length;i<s;i++)e.put(this.data[i],8)},th=t,th}var eh,kp;function Tb(){if(kp)return eh;kp=1;const n=js(),t=Ys();function e(i){this.mode=n.KANJI,this.data=i}return e.getBitsLength=function(s){return s*13},e.prototype.getLength=function(){return this.data.length},e.prototype.getBitsLength=function(){return e.getBitsLength(this.data.length)},e.prototype.write=function(i){let s;for(s=0;s<this.data.length;s++){let r=t.toSJIS(this.data[s]);if(r>=33088&&r<=40956)r-=33088;else if(r>=57408&&r<=60351)r-=49472;else throw new Error("Invalid SJIS character: "+this.data[s]+`
Make sure your charset is UTF-8`);r=(r>>>8&255)*192+(r&255),i.put(r,13)}},eh=e,eh}var nh={exports:{}},Bp;function Ab(){return Bp||(Bp=1,(function(n){var t={single_source_shortest_paths:function(e,i,s){var r={},o={};o[i]=0;var a=t.PriorityQueue.make();a.push(i,0);for(var l,c,h,u,d,f,g,m,_;!a.empty();){l=a.pop(),c=l.value,u=l.cost,d=e[c]||{};for(h in d)d.hasOwnProperty(h)&&(f=d[h],g=u+f,m=o[h],_=typeof o[h]>"u",(_||m>g)&&(o[h]=g,a.push(h,g),r[h]=c))}if(typeof s<"u"&&typeof o[s]>"u"){var p=["Could not find a path from ",i," to ",s,"."].join("");throw new Error(p)}return r},extract_shortest_path_from_predecessor_list:function(e,i){for(var s=[],r=i;r;)s.push(r),e[r],r=e[r];return s.reverse(),s},find_path:function(e,i,s){var r=t.single_source_shortest_paths(e,i,s);return t.extract_shortest_path_from_predecessor_list(r,s)},PriorityQueue:{make:function(e){var i=t.PriorityQueue,s={},r;e=e||{};for(r in i)i.hasOwnProperty(r)&&(s[r]=i[r]);return s.queue=[],s.sorter=e.sorter||i.default_sorter,s},default_sorter:function(e,i){return e.cost-i.cost},push:function(e,i){var s={value:e,cost:i};this.queue.push(s),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};n.exports=t})(nh)),nh.exports}var Op;function Pb(){return Op||(Op=1,(function(n){const t=js(),e=wb(),i=bb(),s=Eb(),r=Tb(),o=Q1(),a=Ys(),l=Ab();function c(p){return unescape(encodeURIComponent(p)).length}function h(p,w,x){const v=[];let R;for(;(R=p.exec(x))!==null;)v.push({data:R[0],index:R.index,mode:w,length:R[0].length});return v}function u(p){const w=h(o.NUMERIC,t.NUMERIC,p),x=h(o.ALPHANUMERIC,t.ALPHANUMERIC,p);let v,R;return a.isKanjiModeEnabled()?(v=h(o.BYTE,t.BYTE,p),R=h(o.KANJI,t.KANJI,p)):(v=h(o.BYTE_KANJI,t.BYTE,p),R=[]),w.concat(x,v,R).sort(function(E,b){return E.index-b.index}).map(function(E){return{data:E.data,mode:E.mode,length:E.length}})}function d(p,w){switch(w){case t.NUMERIC:return e.getBitsLength(p);case t.ALPHANUMERIC:return i.getBitsLength(p);case t.KANJI:return r.getBitsLength(p);case t.BYTE:return s.getBitsLength(p)}}function f(p){return p.reduce(function(w,x){const v=w.length-1>=0?w[w.length-1]:null;return v&&v.mode===x.mode?(w[w.length-1].data+=x.data,w):(w.push(x),w)},[])}function g(p){const w=[];for(let x=0;x<p.length;x++){const v=p[x];switch(v.mode){case t.NUMERIC:w.push([v,{data:v.data,mode:t.ALPHANUMERIC,length:v.length},{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.ALPHANUMERIC:w.push([v,{data:v.data,mode:t.BYTE,length:v.length}]);break;case t.KANJI:w.push([v,{data:v.data,mode:t.BYTE,length:c(v.data)}]);break;case t.BYTE:w.push([{data:v.data,mode:t.BYTE,length:c(v.data)}])}}return w}function m(p,w){const x={},v={start:{}};let R=["start"];for(let y=0;y<p.length;y++){const E=p[y],b=[];for(let S=0;S<E.length;S++){const M=E[S],P=""+y+S;b.push(P),x[P]={node:M,lastCount:0},v[P]={};for(let L=0;L<R.length;L++){const I=R[L];x[I]&&x[I].node.mode===M.mode?(v[I][P]=d(x[I].lastCount+M.length,M.mode)-d(x[I].lastCount,M.mode),x[I].lastCount+=M.length):(x[I]&&(x[I].lastCount=M.length),v[I][P]=d(M.length,M.mode)+4+t.getCharCountIndicator(M.mode,w))}}R=b}for(let y=0;y<R.length;y++)v[R[y]].end=0;return{map:v,table:x}}function _(p,w){let x;const v=t.getBestModeForData(p);if(x=t.from(w,v),x!==t.BYTE&&x.bit<v.bit)throw new Error('"'+p+'" cannot be encoded with mode '+t.toString(x)+`.
 Suggested mode is: `+t.toString(v));switch(x===t.KANJI&&!a.isKanjiModeEnabled()&&(x=t.BYTE),x){case t.NUMERIC:return new e(p);case t.ALPHANUMERIC:return new i(p);case t.KANJI:return new r(p);case t.BYTE:return new s(p)}}n.fromArray=function(w){return w.reduce(function(x,v){return typeof v=="string"?x.push(_(v,null)):v.data&&x.push(_(v.data,v.mode)),x},[])},n.fromString=function(w,x){const v=u(w,a.isKanjiModeEnabled()),R=g(v),y=m(R,x),E=l.find_path(y.map,"start","end"),b=[];for(let S=1;S<E.length-1;S++)b.push(y.table[E[S]].node);return n.fromArray(f(b))},n.rawSplit=function(w){return n.fromArray(u(w,a.isKanjiModeEnabled()))}})(Zc)),Zc}var zp;function Cb(){if(zp)return Bc;zp=1;const n=Ys(),t=zd(),e=fb(),i=pb(),s=mb(),r=gb(),o=_b(),a=Z1(),l=yb(),c=Mb(),h=Sb(),u=js(),d=Pb();function f(y,E){const b=y.size,S=r.getPositions(E);for(let M=0;M<S.length;M++){const P=S[M][0],L=S[M][1];for(let I=-1;I<=7;I++)if(!(P+I<=-1||b<=P+I))for(let N=-1;N<=7;N++)L+N<=-1||b<=L+N||(I>=0&&I<=6&&(N===0||N===6)||N>=0&&N<=6&&(I===0||I===6)||I>=2&&I<=4&&N>=2&&N<=4?y.set(P+I,L+N,!0,!0):y.set(P+I,L+N,!1,!0))}}function g(y){const E=y.size;for(let b=8;b<E-8;b++){const S=b%2===0;y.set(b,6,S,!0),y.set(6,b,S,!0)}}function m(y,E){const b=s.getPositions(E);for(let S=0;S<b.length;S++){const M=b[S][0],P=b[S][1];for(let L=-2;L<=2;L++)for(let I=-2;I<=2;I++)L===-2||L===2||I===-2||I===2||L===0&&I===0?y.set(M+L,P+I,!0,!0):y.set(M+L,P+I,!1,!0)}}function _(y,E){const b=y.size,S=c.getEncodedBits(E);let M,P,L;for(let I=0;I<18;I++)M=Math.floor(I/3),P=I%3+b-8-3,L=(S>>I&1)===1,y.set(M,P,L,!0),y.set(P,M,L,!0)}function p(y,E,b){const S=y.size,M=h.getEncodedBits(E,b);let P,L;for(P=0;P<15;P++)L=(M>>P&1)===1,P<6?y.set(P,8,L,!0):P<8?y.set(P+1,8,L,!0):y.set(S-15+P,8,L,!0),P<8?y.set(8,S-P-1,L,!0):P<9?y.set(8,15-P-1+1,L,!0):y.set(8,15-P-1,L,!0);y.set(S-8,8,1,!0)}function w(y,E){const b=y.size;let S=-1,M=b-1,P=7,L=0;for(let I=b-1;I>0;I-=2)for(I===6&&I--;;){for(let N=0;N<2;N++)if(!y.isReserved(M,I-N)){let q=!1;L<E.length&&(q=(E[L]>>>P&1)===1),y.set(M,I-N,q),P--,P===-1&&(L++,P=7)}if(M+=S,M<0||b<=M){M-=S,S=-S;break}}}function x(y,E,b){const S=new e;b.forEach(function(N){S.put(N.mode.bit,4),S.put(N.getLength(),u.getCharCountIndicator(N.mode,y)),N.write(S)});const M=n.getSymbolTotalCodewords(y),P=a.getTotalCodewordsCount(y,E),L=(M-P)*8;for(S.getLengthInBits()+4<=L&&S.put(0,4);S.getLengthInBits()%8!==0;)S.putBit(0);const I=(L-S.getLengthInBits())/8;for(let N=0;N<I;N++)S.put(N%2?17:236,8);return v(S,y,E)}function v(y,E,b){const S=n.getSymbolTotalCodewords(E),M=a.getTotalCodewordsCount(E,b),P=S-M,L=a.getBlocksCount(E,b),I=S%L,N=L-I,q=Math.floor(S/L),V=Math.floor(P/L),j=V+1,H=q-V,lt=new l(H);let ct=0;const F=new Array(L),W=new Array(L);let J=0;const k=new Uint8Array(y.buffer);for(let Z=0;Z<L;Z++){const ot=Z<N?V:j;F[Z]=k.slice(ct,ct+ot),W[Z]=lt.encode(F[Z]),ct+=ot,J=Math.max(J,ot)}const z=new Uint8Array(S);let Y=0,Q,nt;for(Q=0;Q<J;Q++)for(nt=0;nt<L;nt++)Q<F[nt].length&&(z[Y++]=F[nt][Q]);for(Q=0;Q<H;Q++)for(nt=0;nt<L;nt++)z[Y++]=W[nt][Q];return z}function R(y,E,b,S){let M;if(Array.isArray(y))M=d.fromArray(y);else if(typeof y=="string"){let q=E;if(!q){const V=d.rawSplit(y);q=c.getBestVersionForData(V,b)}M=d.fromString(y,q||40)}else throw new Error("Invalid data");const P=c.getBestVersionForData(M,b);if(!P)throw new Error("The amount of data is too big to be stored in a QR Code");if(!E)E=P;else if(E<P)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+P+`.
`);const L=x(E,b,M),I=n.getSymbolSize(E),N=new i(I);return f(N,E),g(N),m(N,E),p(N,b,0),E>=7&&_(N,E),w(N,L),isNaN(S)&&(S=o.getBestMask(N,p.bind(null,N,b))),o.applyMask(S,N),p(N,b,S),{modules:N,version:E,errorCorrectionLevel:b,maskPattern:S,segments:M}}return Bc.create=function(E,b){if(typeof E>"u"||E==="")throw new Error("No input text");let S=t.M,M,P;return typeof b<"u"&&(S=t.from(b.errorCorrectionLevel,t.M),M=c.from(b.version),P=o.from(b.maskPattern),b.toSJISFunc&&n.setToSJISFunction(b.toSJISFunc)),R(E,M,S,P)},Bc}var ih={},sh={},Gp;function t2(){return Gp||(Gp=1,(function(n){function t(e){if(typeof e=="number"&&(e=e.toString()),typeof e!="string")throw new Error("Color should be defined as hex string");let i=e.slice().replace("#","").split("");if(i.length<3||i.length===5||i.length>8)throw new Error("Invalid hex color: "+e);(i.length===3||i.length===4)&&(i=Array.prototype.concat.apply([],i.map(function(r){return[r,r]}))),i.length===6&&i.push("F","F");const s=parseInt(i.join(""),16);return{r:s>>24&255,g:s>>16&255,b:s>>8&255,a:s&255,hex:"#"+i.slice(0,6).join("")}}n.getOptions=function(i){i||(i={}),i.color||(i.color={});const s=typeof i.margin>"u"||i.margin===null||i.margin<0?4:i.margin,r=i.width&&i.width>=21?i.width:void 0,o=i.scale||4;return{width:r,scale:r?4:o,margin:s,color:{dark:t(i.color.dark||"#000000ff"),light:t(i.color.light||"#ffffffff")},type:i.type,rendererOpts:i.rendererOpts||{}}},n.getScale=function(i,s){return s.width&&s.width>=i+s.margin*2?s.width/(i+s.margin*2):s.scale},n.getImageWidth=function(i,s){const r=n.getScale(i,s);return Math.floor((i+s.margin*2)*r)},n.qrToImageData=function(i,s,r){const o=s.modules.size,a=s.modules.data,l=n.getScale(o,r),c=Math.floor((o+r.margin*2)*l),h=r.margin*l,u=[r.color.light,r.color.dark];for(let d=0;d<c;d++)for(let f=0;f<c;f++){let g=(d*c+f)*4,m=r.color.light;if(d>=h&&f>=h&&d<c-h&&f<c-h){const _=Math.floor((d-h)/l),p=Math.floor((f-h)/l);m=u[a[_*o+p]?1:0]}i[g++]=m.r,i[g++]=m.g,i[g++]=m.b,i[g]=m.a}}})(sh)),sh}var Vp;function Rb(){return Vp||(Vp=1,(function(n){const t=t2();function e(s,r,o){s.clearRect(0,0,r.width,r.height),r.style||(r.style={}),r.height=o,r.width=o,r.style.height=o+"px",r.style.width=o+"px"}function i(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}n.render=function(r,o,a){let l=a,c=o;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),o||(c=i()),l=t.getOptions(l);const h=t.getImageWidth(r.modules.size,l),u=c.getContext("2d"),d=u.createImageData(h,h);return t.qrToImageData(d.data,r,l),e(u,c,h),u.putImageData(d,0,0),c},n.renderToDataURL=function(r,o,a){let l=a;typeof l>"u"&&(!o||!o.getContext)&&(l=o,o=void 0),l||(l={});const c=n.render(r,o,l),h=l.type||"image/png",u=l.rendererOpts||{};return c.toDataURL(h,u.quality)}})(ih)),ih}var rh={},Hp;function Lb(){if(Hp)return rh;Hp=1;const n=t2();function t(s,r){const o=s.a/255,a=r+'="'+s.hex+'"';return o<1?a+" "+r+'-opacity="'+o.toFixed(2).slice(1)+'"':a}function e(s,r,o){let a=s+r;return typeof o<"u"&&(a+=" "+o),a}function i(s,r,o){let a="",l=0,c=!1,h=0;for(let u=0;u<s.length;u++){const d=Math.floor(u%r),f=Math.floor(u/r);!d&&!c&&(c=!0),s[u]?(h++,u>0&&d>0&&s[u-1]||(a+=c?e("M",d+o,.5+f+o):e("m",l,0),l=0,c=!1),d+1<r&&s[u+1]||(a+=e("h",h),h=0)):l++}return a}return rh.render=function(r,o,a){const l=n.getOptions(o),c=r.modules.size,h=r.modules.data,u=c+l.margin*2,d=l.color.light.a?"<path "+t(l.color.light,"fill")+' d="M0 0h'+u+"v"+u+'H0z"/>':"",f="<path "+t(l.color.dark,"stroke")+' d="'+i(h,c,l.margin)+'"/>',g='viewBox="0 0 '+u+" "+u+'"',_='<svg xmlns="http://www.w3.org/2000/svg" '+(l.width?'width="'+l.width+'" height="'+l.width+'" ':"")+g+' shape-rendering="crispEdges">'+d+f+`</svg>
`;return typeof a=="function"&&a(null,_),_},rh}var Wp;function Ib(){if(Wp)return pr;Wp=1;const n=db(),t=Cb(),e=Rb(),i=Lb();function s(r,o,a,l,c){const h=[].slice.call(arguments,1),u=h.length,d=typeof h[u-1]=="function";if(!d&&!n())throw new Error("Callback required as last argument");if(d){if(u<2)throw new Error("Too few arguments provided");u===2?(c=a,a=o,o=l=void 0):u===3&&(o.getContext&&typeof c>"u"?(c=l,l=void 0):(c=l,l=a,a=o,o=void 0))}else{if(u<1)throw new Error("Too few arguments provided");return u===1?(a=o,o=l=void 0):u===2&&!o.getContext&&(l=a,a=o,o=void 0),new Promise(function(f,g){try{const m=t.create(a,l);f(r(m,o,l))}catch(m){g(m)}})}try{const f=t.create(a,l);c(null,r(f,o,l))}catch(f){c(f)}}return pr.create=t.create,pr.toCanvas=s.bind(null,e.render),pr.toDataURL=s.bind(null,e.renderToDataURL),pr.toString=s.bind(null,function(r,o,a){return i.render(r,a)}),pr}var Db=Ib();const Fb=ub(Db);function Eo(n,t,e,i,s,r){const o=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(t+o,e),n.arcTo(t+i,e,t+i,e+s,o),n.arcTo(t+i,e+s,t,e+s,o),n.arcTo(t,e+s,t,e,o),n.arcTo(t,e,t+i,e,o),n.closePath()}function Ub(n,t=1,e=1){const i=Math.min(255,Math.round(((n==null?void 0:n[0])??.03)*255*t)),s=Math.min(255,Math.round(((n==null?void 0:n[1])??.02)*255*t)),r=Math.min(255,Math.round(((n==null?void 0:n[2])??.04)*255*t));return`rgba(${i}, ${s}, ${r}, ${e})`}async function Nb({treeCanvas:n,greeting:t="Happy New Year 2027",blessing:e={to:"",lines:[]},sharerName:i="",themeId:s="classicEmerald",photoCount:r=0,shareUrl:o}){var S;if(!o)throw new Error("缺少分享链接，无法生成海报二维码");(S=document.fonts)!=null&&S.ready&&await Promise.race([document.fonts.ready,new Promise(M=>setTimeout(M,2e3))]).catch(()=>{});const a=Fs[s]||Fs.classicEmerald,l=a.accent||"#ffd479",c=a.textColor||"#fff2d2",h=String(i||"").trim(),u=String(t||"").trim()||"Happy New Year 2027",d=1080,f=1440,g=document.createElement("canvas");g.width=d,g.height=f;const m=g.getContext("2d",{colorSpace:"srgb"})||g.getContext("2d");if(!m)throw new Error("无法创建海报画布");const _=m.createLinearGradient(0,0,0,f);_.addColorStop(0,"#080510"),_.addColorStop(.5,Ub(a.skyGlow,2.2,1)),_.addColorStop(1,"#05030a"),m.fillStyle=_,m.fillRect(0,0,d,f);const p=m.createRadialGradient(d*.5,520,40,d*.5,520,560);p.addColorStop(0,a.accentSoft||"rgba(249, 221, 160, 0.22)"),p.addColorStop(1,"rgba(8, 5, 14, 0)"),m.fillStyle=p,m.fillRect(0,0,d,f);for(let M=0;M<64;M++){const P=(Math.sin((M+1)*91.37)*43758.5453%1+1)%1,L=(Math.sin((M+1)*37.19)*29183.123%1+1)%1;m.fillStyle=M%3===0?l:"#fff6ee",m.globalAlpha=.16+M%5*.09,m.beginPath(),m.arc(P*d,L*f,1+M%3*.8,0,Math.PI*2),m.fill()}m.globalAlpha=1,m.strokeStyle=l,m.globalAlpha=.42,m.lineWidth=2,Eo(m,28,28,d-56,f-56,28),m.stroke(),m.globalAlpha=.18,m.lineWidth=1,Eo(m,38,38,d-76,f-76,22),m.stroke(),m.globalAlpha=1;const w=68,x=68,v=d-136,R=960;if(m.save(),Eo(m,w,x,v,R,28),m.clip(),m.fillStyle="#07050c",m.fillRect(w,x,v,R),n&&n.width&&n.height){const M=Math.max(v/n.width,R/n.height),P=n.width*M,L=n.height*M;m.drawImage(n,w+(v-P)/2,x+(R-L)/2,P,L)}const y=m.createLinearGradient(0,x,0,x+250);y.addColorStop(0,"rgba(6, 4, 12, 0.78)"),y.addColorStop(1,"rgba(6, 4, 12, 0)"),m.fillStyle=y,m.fillRect(w,x,v,250),m.restore(),m.strokeStyle="rgba(255, 232, 204, 0.28)",m.lineWidth=2,Eo(m,w,x,v,R,28),m.stroke(),m.textAlign="center",m.fillStyle=l,m.font='600 21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText("✦  GALAXY NEW YEAR · 2027  ✦",d/2,x+44),m.save(),m.shadowColor=l,m.shadowBlur=22,m.fillStyle=c,m.font='italic 64px Georgia, "Times New Roman", "PingFang SC", serif',m.fillText(u,d/2,x+112,v-96),m.restore();const E=String((e==null?void 0:e.to)||"").trim();E&&(m.save(),m.shadowColor=l,m.shadowBlur=12,m.fillStyle="rgba(255, 246, 238, 0.94)",m.font='italic 40px Georgia, "STKaiti", "KaiTi", serif',m.fillText(E,d/2,x+172,v-120),m.restore());const b=document.createElement("canvas");return await Fb.toCanvas(b,o,{width:244,margin:0,errorCorrectionLevel:"M",color:{dark:"#100c18",light:"#ffffff"}}),m.fillStyle="#ffffff",Eo(m,68,1072,284,284,20),m.fill(),m.drawImage(b,88,1092,244,244),m.textAlign="left",m.fillStyle=l,m.font='bold 42px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText("微信扫码",396,1152),m.fillStyle="#fff6ee",m.font='600 32px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(h?`查收「${h}」的 2027 新年星河`:"点亮专属 2027 元旦新年星河",396,1218,d-456),m.fillStyle="rgba(246, 232, 218, 0.78)",m.font='24px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(r>0?"三大盛景 · 跨年烟花 · 星云看照片":"三大盛景 · 跨年礼花 · 读元旦祝福",396,1276,d-456),m.fillStyle="rgba(246, 232, 218, 0.56)",m.font='21px system-ui, "PingFang SC", "Microsoft YaHei", sans-serif',m.fillText(r>0?`${a.name} · 共 ${r} 张星河照片`:`${a.name} · 2027 元旦专属祝福`,396,1324,d-456),g}const bu="galaxy_ny2027_sharer_name",kb=2200;function ae(n,t,e){const i=document.createElement(n);return t&&(i.textContent=t),e&&(i.className=e),i}function Bb(){const n=ae("div","","tree-share-uploading-card"),t=ae("div","","tree-share-uploading-head"),e=ae("span","","tree-share-spinner");e.setAttribute("aria-hidden","true");const i=ae("span","正在准备上传…","tree-share-uploading-progress");t.append(e,i);const s=ae("section","","tree-share-notice");s.append(ae("strong","2027 元旦星河 · 开源致谢","tree-share-notice-title"),ae("p","正在为你打包专属 2027 元旦星河祝福与回忆海报，请稍候…"));const r=ae("p");r.append(ae("strong","原创致谢：","tree-share-notice-accent"),"本项目基于开源仓库 zwxll/galaxy-christmas-tree（原作者抖音号 Vvxxx1223）进行 2027 元旦新年主题二次创作。"),s.append(r),n.append(t,s);let o=0,a=!1,l=!1,c;const h=new Promise(f=>{c=f}),u=()=>{l||(l=!0,c())};return o=setTimeout(()=>{a||u()},kb),{card:n,progress:i,minShowcaseDone:h,dispose:()=>{a=!0,clearTimeout(o),u()}}}function mr(n,t,e="tool-btn"){const i=ae("button",n,e);return i.type="button",i.addEventListener("click",t),i}function Xp(){try{return localStorage.getItem(bu)||""}catch{return""}}function Ob(n){try{n?localStorage.setItem(bu,n):localStorage.removeItem(bu)}catch{}}function e2(n=globalThis.window,t=globalThis.navigator){var i,s;const e=(t==null?void 0:t.userAgent)||"";return/Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(e)?!0:!!((s=(i=n==null?void 0:n.matchMedia)==null?void 0:i.call(n,"(pointer: coarse)"))!=null&&s.matches)}function zb(n,t,e){return n!=null&&n.toBlob?new Promise(i=>{n.toBlob(s=>i(s||null),t,e)}):Promise.resolve(null)}function n2(n,t=globalThis.navigator){if(!n||typeof(t==null?void 0:t.share)!="function")return!1;if(typeof t.canShare!="function")return!0;try{return!!t.canShare({files:[n]})}catch{return!1}}function Gb({blob:n,file:t,filename:e,mobile:i=e2(),nav:s=globalThis.navigator,doc:r=globalThis.document,urlApi:o=globalThis.URL}){if(i){if(n2(t,s)){const c=s.share({files:[t]});return Promise.resolve(c).then(()=>({outcome:"shared",message:"已调起系统保存，请在相册中查看海报照片。"}),h=>(h==null?void 0:h.name)==="AbortError"?{outcome:"cancelled",message:"已取消系统保存，也可直接长按上方海报选择「存储到照片」。"}:{outcome:"long-press",message:"当前浏览器不支持一键存相册，请直接长按上方海报选择「存储到照片 / 保存图片」。"})}return Promise.resolve({outcome:"long-press",message:"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。"})}if(!n)return Promise.resolve({outcome:"error",message:"海报导出失败，请右键海报保存"});const a=o.createObjectURL(n),l=r.createElement("a");return l.href=a,l.download=e,r.body.append(l),l.click(),l.remove(),setTimeout(()=>o.revokeObjectURL(a),15e3),Promise.resolve({outcome:"downloaded",message:"海报已开始下载。"})}class Vb{constructor(t){this.getTree=t,this.dialog=document.getElementById("tree-share-dialog"),this.title=document.getElementById("tree-share-title"),this.content=document.getElementById("tree-share-content"),this.status=document.getElementById("tree-share-status"),this.closeButton=document.getElementById("tree-share-close"),this.dialog.addEventListener("cancel",e=>{this.closeButton.disabled&&e.preventDefault()}),document.getElementById("btn-tree-share").addEventListener("click",()=>this.selectPhotos()),document.getElementById("btn-tree-share-manage").addEventListener("click",()=>{this.open("管理分享"),this.manage()})}open(t){this.title.textContent=t,this.content.replaceChildren(),this.status.textContent="",this.dialog.open||this.dialog.showModal()}selectPhotos(){this.open("分享新年星河");const t=this.getTree(),e=ae("p","当前主题、祝福语和选中的照片（可选）将一起生成分享海报。拿到链接或二维码的人都能查看。","photo-modal-tip"),i=ae("label","","blessing-field");i.append(ae("span","分享者署名（选填，将印在海报上）"));const s=ae("input","","blessing-input");s.type="text",s.maxLength=24,s.placeholder="例如：你的名字 / 小星",s.value=Xp(),i.append(s);const r=ae("div","","photo-grid tree-share-selection"),o=t.photos.map((u,d)=>{const f=ae("label","","photo-thumb-card"),g=ae("input");g.type="checkbox",g.setAttribute("aria-label","选择第 "+(d+1)+" 张照片"),g.checked=d<vn;const m=ae("img");return m.src=u,m.alt="",m.loading="lazy",f.append(m,g),r.append(f),g}),a=ae("div","","tree-share-form"),l=ae("div","","photo-modal-actions"),c=mr("上传并生成分享海报",async()=>{var p;const u=t.photos.filter((w,x)=>o[x].checked),d=s.value.trim();Ob(d),c.disabled=this.closeButton.disabled=s.disabled=!0,o.forEach(w=>{w.disabled=!0});const{card:f,progress:g,minShowcaseDone:m,dispose:_}=Bb();a.classList.add("hidden"),this.content.append(f),this.status.textContent="";try{const w=(p=t.captureTree)==null?void 0:p.call(t),x=await hb({...t,photos:u},{onProgress:v=>{g.textContent=v}});g.textContent="分享已就绪，即将展示海报…",await m,await this.showLink(x,{greeting:t.greeting,blessing:t.blessing,sharerName:d,themeId:t.themeId,photoCount:u.length,treeCanvas:w})}catch(w){f.remove(),a.classList.remove("hidden"),this.status.textContent=w.message}finally{_(),this.closeButton.disabled=s.disabled=!1,o.forEach(w=>{w.disabled=!1}),c.disabled=!1}},"tool-btn active"),h=()=>{const u=o.filter(d=>d.checked).length;t.photos.length?u?this.status.textContent="已选 "+u+" 张 · 每份最多 "+vn+" 张":this.status.textContent="已选 0 张照片 · 将仅分享星河瑞灯与元旦祝福":this.status.textContent="当前未上传照片 · 可直接分享星河瑞灯与元旦祝福",c.textContent=u>0?"上传并生成分享海报":"生成分享海报",c.disabled=u>vn};r.addEventListener("change",h),l.append(c),t.photos.length?a.append(e,i,r,l):a.append(e,i,l),this.content.append(a),h()}async showLink(t,e={}){var l;this.open("2027 新年星河分享海报");const i=Od(t),s=ae("p","保存海报后发送到微信，好友扫码即可观赏星河瑞灯与跨年烟花。","photo-modal-tip"),r=ae("input","","blessing-input tree-share-link");r.readOnly=!0,r.value=i,r.setAttribute("aria-label","分享链接"),r.addEventListener("focus",()=>r.select());const o=ae("div","","photo-modal-actions"),a=ae("a","打开分享","tool-btn");a.href=i,a.target="_blank",a.rel="noopener",o.append(mr("复制链接",async()=>{try{await navigator.clipboard.writeText(i),this.status.textContent="链接已复制"}catch{r.focus(),this.status.textContent="请手动复制选中的链接"}}),a),this.content.append(s,r,o),this.status.textContent="正在合成分享海报…";try{const c=this.getTree(),h=await Nb({treeCanvas:e.treeCanvas??((l=c.captureTree)==null?void 0:l.call(c)),greeting:e.greeting??c.greeting,blessing:e.blessing??c.blessing,sharerName:e.sharerName??Xp(),themeId:e.themeId??c.themeId,photoCount:e.photoCount??c.photos.length,shareUrl:i}),u=e2(),d=u?"image/jpeg":"image/png",f=u?.95:void 0,g=u?"星河迎新2027分享海报.jpg":"星河迎新2027分享海报.png",m=ae("img","","tree-share-poster");m.src=h.toDataURL(d,f),m.alt="星河迎新 2027 分享海报";const _=await zb(h,d,f),p=_&&typeof File<"u"?new File([_],g,{type:d}):null,w=u&&n2(p),v=mr(u?w?"保存到相册":"长按海报存相册":"保存海报",async()=>{var y;const R=await Gb({blob:_,file:p,filename:g,mobile:u});this.status.textContent=R.message,R.outcome==="long-press"&&((y=m.scrollIntoView)==null||y.call(m,{behavior:"smooth",block:"center"}))},"tool-btn active");s.after(m),o.prepend(v),u?(s.textContent=w?"点击「保存到相册」后在系统弹窗中选择「存储图像」，或长按海报保存为照片。":"请直接长按上方海报照片，选择「保存到相册 / 存储到照片」。",this.status.textContent=w?"海报照片已生成，点击「保存到相册」或长按图片即可存入相册。":"海报照片已生成，请长按上方图片保存到相册。"):this.status.textContent="分享海报已生成，保存后发给好友扫码即可观赏。"}catch{this.status.textContent="海报生成失败，仍可复制下方链接分享。"}}async manage(){const t=K1();if(!t){this.status.textContent="此浏览器还没有可管理的分享。";return}this.status.textContent="正在读取分享记录…",this.closeButton.disabled=!0;try{const e=await ml({action:"list",...t}),i=ae("div","","tree-share-history"),s=ae("div","","photo-modal-actions"),r=async(o,a)=>{if(!(o==="revoke"&&!window.confirm("撤销这份分享或草稿？原二维码将失效。"))){[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(l=>{l.disabled=!0}),this.closeButton.disabled=!0;try{await ml({action:o,...t,shareId:a}),await this.manage()}catch(l){this.status.textContent=l.message,[...i.querySelectorAll("button"),...s.querySelectorAll("button")].forEach(c=>{c.disabled=!1})}finally{this.closeButton.disabled=!1}}};for(const o of e.shares){const a=ae("section","","tree-share-history-row"),l=ae("div","","photo-modal-actions"),c=o.kind==="published";a.append(ae("strong",o.greeting),ae("p",(c?"已发布":"上传草稿")+" · "+o.photoCount+" 张 · "+new Date(o.updatedAt).toLocaleString(),"photo-modal-tip")),c&&l.append(mr("查看海报",()=>this.showLink(o.shareId,{greeting:o.greeting,themeId:o.themeId,photoCount:o.photoCount}))),l.append(mr(c?"撤销分享":"删除草稿",()=>r("revoke",o.shareId))),a.append(l),i.append(a)}e.cleanupPending&&s.append(mr("重试清理",()=>r("retry-cleanup"))),this.content.replaceChildren(i,s),this.status.textContent=e.shares.length?"":"此浏览器没有可管理的分享。"}catch(e){this.status.textContent=e.message}finally{this.closeButton.disabled=!1}}}const Gd=1.7,il=4,Hb=2.36,qp="#ffd082",Wb="#fff7e2",hs=n=>Math.max(0,Math.min(1,n)),Xb=n=>1-(1-hs(n))**3,Yp=(n,t)=>Array.from((n||"").trim().replace(/\s+/g," ")).slice(0,t).join("");function To(n){const t=document.createElement("canvas");t.width=t.height=48;const e=t.getContext("2d"),i=e.createRadialGradient(24,24,0,24,24,24);return i.addColorStop(0,"#fff"),i.addColorStop(.1,Wb),i.addColorStop(.23,n),i.addColorStop(.43,n+"38"),i.addColorStop(1,n+"00"),e.fillStyle=i,e.fillRect(0,0,48,48),t}function Oo(n,t,e,i,s){n.drawImage(t,e-s,i-s,s*2,s*2)}const Eu=n=>"400 "+n+'px "Long Cang", "STKaiti", "Kaiti SC", "KaiTi", "Songti SC", "Noto Serif SC", Georgia, serif';function qb(n,t,e,i){if(i(n)<=t*1.18)return[n];const s=Array.from(n);let r=[n],o=1/0;for(let a=1;a<s.length;a++){const l=s.slice(0,a).join("").trim(),c=s.slice(a).join("").trim();if(!l||!c)continue;const h=/^[，、。！？；：,.!?;:]/.test(c)||/[a-z0-9]$/i.test(s[a-1])&&/^[a-z0-9]/i.test(s[a]),u=Math.max(i(l),i(c))+(h?e*1.35:0);u<o&&(o=u,r=[l,c])}return r}function Yb(n,t,e,i,s){const r=i*1.18,o=r*e.length;n.width=Math.ceil(s+16),n.height=Math.ceil(o+i*.36+16),t.font=Eu(i),t.textAlign="center",t.textBaseline="middle",t.lineWidth=Math.max(.65,i*.009),t.lineJoin="round",e.forEach((h,u)=>{const d=n.height/2+(u-(e.length-1)/2)*r;t.fillText(h,n.width/2,d),t.strokeText(h,n.width/2,d)});const a=t.getImageData(0,0,n.width,n.height).data,l=[],c=Math.max(1,Math.sqrt(n.width*n.height/36e3));for(let h=0;h<n.height;h+=c)for(let u=0;u<n.width;u+=c)a[(Math.floor(h)*n.width+Math.floor(u))*4+3]>120&&l.push([u-n.width/2+(Math.random()-.5)*c,h-n.height/2+(Math.random()-.5)*c,Math.random()]);return{points:l,height:o}}function jb(n,t,e,i){const s=document.createElement("canvas"),r=s.getContext("2d",{willReadFrequently:!0}),o=x=>r.measureText(x).width,a=Math.min(e*(e>=820?.076:.125),i*.132,118),l=e*.86;r.font=Eu(a);const c=[n,t].filter(Boolean).map(x=>qb(x,l,a,o)),h=Math.max(...c.flat().map(o)),u=c.reduce((x,v)=>x+v.length,0),d=Math.min(a,a*l/h,i*.65/(1.18*u+.3));r.font=Eu(d);const f=c.map(x=>Math.max(...x.map(o))),g=c.map((x,v)=>Yb(s,r,x,d,f[v])),m=g.length>1?d*.3:0,_=u*d*1.18+m;let w=i*.49-_/2;for(const x of g)x.y=w+x.height/2,w+=x.height+m;return g}function ss(n,t,e,i,s,r,o=104){const a=Math.round(o*.52),l=Array.from({length:o+a},(c,h)=>{const u=h>=o,d=u?a:o,f=(h%o+Math.random())*(2*Math.PI/d),g=Math.random(),m=u?.27+g*.44:.75+g*.35;return{vx:Math.cos(f)*m,vy:Math.sin(f)*m,life:.8+Math.random()*(Gd-.8),size:u?2.5+g*2.5:4+g*3.5,seed:g,core:u}});return{x:n,y:t,start:e,color:i,sprite:s,scale:r,sparks:l}}function $b(n,t){const e=["left","left","right","left","right","right","right","left","right","left"];return e.slice(0,t?8:e.length).map((i,s)=>{const r=s*29%53/53,o=s*19%47/47,a=t?.24+.1*r:.18+.16*r,l=i==="left"?a:1-a,c=.19+.37*o,h=.48+.5*s,[u,d]=n[(s*3+Math.floor(s/4))%n.length],f=(t?.72:.86)+.31*o;return ss(l,c,h,u,d,f,t?42:62)})}const Kb=(n,t,e)=>Math.min(t*.46,e*.34,325)*n.scale,jp=(n,t)=>(1-Math.exp(-Math.max(0,t)*3.1))*n;function Zb(n,t,e,i,s,r,o){const a=Xb(1+t/.56),l=Math.min(s*.38,285),c=i+(1-a)*l;n.strokeStyle=r,n.lineWidth=1.35,n.globalAlpha=.8*a,n.beginPath(),n.moveTo(e-11*(1-a),c),n.lineTo(e-14*(1-a),c+20*a),n.stroke();for(let h=4;h>=0;h--)n.globalAlpha=(1-h*.18)*a,Oo(n,o,e-11*(1-a),c+h*5,7-h*.8)}function $p(n,t,e,i,s,r=Kb(t,i,s)){const o=e-t.start;if(o<-.56||o>=Gd)return;const a=t.x*i,l=t.y*s;if(n.strokeStyle=t.color,n.lineWidth=1.35,o<0){Zb(n,o,a,l,s,t.color,t.sprite);return}const c=jp(r,o),h=jp(r,o-.11),u=o*o*44,d=1-hs(o/.21);d>0&&(n.globalAlpha=d*.9,Oo(n,t.sprite,a,l,20+42*(1-d)));for(const f of t.sparks){if(o>=f.life)continue;const g=a+f.vx*c,m=l+f.vy*c+u,_=hs((f.life-o)/.53)*(.74+.26*Math.cos(f.seed*32+o*24));n.globalAlpha=_*.53,n.beginPath(),n.moveTo(a+f.vx*h,l+f.vy*h+u-o*9),n.lineTo(g,m),n.stroke(),n.globalAlpha=_,Oo(n,t.sprite,g,m,f.size),f.core&&f.seed>.65&&o>.27&&(n.globalAlpha=_*.7,Oo(n,t.sprite,g+f.vx*8,m+9+o*10,2.8))}}function Jb(n,t,e,i,s,r,o,a){const l=r?0:hs((i-il+1.05)/1.05),c=r?0:Math.exp(-i*5),h=1-.16*c,u=(t[0].y-t[0].height/2+t.at(-1).y+t.at(-1).height/2)/2;n.fillStyle=o.textColor;for(const d of t)for(const[f,g,m]of d.points){const _=m*Math.PI*2,p=e/2+f*h+Math.cos(_)*l*38,w=u+(d.y+g-u)*h+(16+Math.sin(_)*31)*l,x=.9+m*.8,v=r?.94:.72+.27*Math.cos(i*5+m*31);n.globalAlpha=Math.min(1,s*v*(1+.26*c)),n.fillRect(p-x*.5,w-x*.5,x,x),m>.93&&Oo(n,a,p,w,3.8+c*2)}}function Kp(n,t,e,i){const s=t-n.start;if(s<-.56||s>=Gd)return;const r=Math.max(-.75,Math.min(.75,(n.x-.5)*1.5));n.launched||(n.launched=!0,i("launch",{pan:r,big:e})),s>=0&&!n.bursted&&(n.bursted=!0,i("burst",{pan:r,big:e}))}class Qb{constructor(t,e,i=()=>{}){this.canvas=t,this.getTheme=e,this.onSound=i,this.frame=0}cancel(){cancelAnimationFrame(this.frame),this.frame=0,this.canvas.hidden=!0}play(t,e,{standalone:i=!1}={}){this.cancel();const s=this.canvas.getContext("2d");if(!s){e();return}const r=Yp(t.sender,16),o=Yp(t.fireworkText,24)||"2027 元旦快乐";this.canvas.setAttribute("aria-label",[r,o].filter(Boolean).join(" · ")),this.canvas.hidden=!1;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=To("#ffca58"),c=To("#ff6852"),h=To("#8cf2dc"),u=To("#f0b0ff"),d=a?[]:i?$b([["#ffd06e",l],["#ff8870",c],["#9ef5e4",h],["#f4c0ff",u]],(this.canvas.clientWidth||window.innerWidth)<=820):[ss(.17,.25,.54,"#ffd06e",l,1.03),ss(.8,.21,.72,"#ff8870",c,.96),ss(.31,.4,.94,"#9ef5e4",h,.86),ss(.71,.43,1.14,qp,l,1.08),ss(.105,.51,1.47,"#ff8870",c,.72),ss(.89,.55,1.67,"#f4c0ff",u,.84)],f=a?null:ss(.5,.49,i?d.at(-1).start+.95:Hb,qp,l,1,304),g=f?f.start+.3:0;let m=0,_=0,p,w,x,v,R=0,y=!1;const E=b=>{if(w!==void 0&&(R+=Math.min(.12,(b-w)/1e3)),w=b,R>=g+il){this.cancel(),e();return}const S=this.canvas.clientWidth||window.innerWidth,M=this.canvas.clientHeight||window.innerHeight;if(S!==m||M!==_){m=S,_=M;const I=Math.min(window.devicePixelRatio||1,1.5);this.canvas.width=Math.round(S*I),this.canvas.height=Math.round(M*I),s.setTransform(I,0,0,I,0,0),p=jb(r,o,S,M)}const P=this.getTheme();P!==x&&(x=P,v=To(x.accent),f&&(f.color=x.accent,f.sprite=v)),s.globalAlpha=1,s.clearRect(0,0,m,_);const L=R-g;if(L>=0&&typeof s.createRadialGradient=="function"){const N=(a?1:.48+.52*hs(L/.22))*hs((il-L)/1.05);s.globalCompositeOperation="source-over";const q=s.createRadialGradient(m*.5,_*.49,20,m*.5,_*.49,Math.max(m,_)*.42);q.addColorStop(0,`rgba(6, 3, 10, ${(.58*N).toFixed(3)})`),q.addColorStop(.58,`rgba(6, 3, 10, ${(.24*N).toFixed(3)})`),q.addColorStop(1,"rgba(6, 3, 10, 0)"),s.fillStyle=q,s.fillRect(0,0,m,_)}if(s.globalCompositeOperation=a?"source-over":"lighter",f){for(const N of d)Kp(N,R,!1,this.onSound),$p(s,N,R,m,_);const I=Math.min(m*.47,_*.59,460);Kp(f,R,!0,this.onSound),$p(s,f,R,m,_,I)}if(L>=0){y||(y=!0,this.onSound("chime"));const N=(a?1:.48+.52*hs(L/.22))*hs((il-L)/1.05);Jb(s,p,m,L,N,a,x,v)}this.frame=requestAnimationFrame(E)};this.frame=requestAnimationFrame(E)}}const Zp="galaxy_ny2027_greeting",Jp="galaxy_ny2027_blessing",tE="galaxy_ny2027_jiangnan_v5",Wa="Happy New Year 2027",oh=new Date(2027,0,1,0,0,0,0).getTime(),Ii={to:"TO: 亲爱的你",lines:["2027 元旦快乐！","岁序更替，华章日新，","愿星河长明，灯火可亲，","所求皆如愿，岁岁常安。","新年胜旧年！"]};class eE{constructor({experience:t,handController:e,photoStore:i,sharedTree:s,sound:r=null,onOpeningPlaybackChange:o}){var a,l;if(this.experience=t,this.handController=e,this.photoStore=i,this.sound=r,this.shared=!!s,this.openingPlaying=!1,this.onOpeningPlaybackChange=o,this.greetingEl=document.getElementById("greeting"),this.countdownBtn=document.getElementById("ny-countdown"),this.countdownLabelEl=document.getElementById("ny-countdown-label"),this.countdownTimeEl=document.getElementById("ny-countdown-time"),this.btnRotate=document.getElementById("btn-rotate"),this.btnReplay=document.getElementById("btn-replay"),this.btnMode=document.getElementById("btn-mode"),this.btnPhotoFireworks=document.getElementById("btn-photo-fireworks"),this.modeLabel=document.getElementById("mode-label"),this.sceneGroup=document.getElementById("scene-group"),this.themeGroup=document.getElementById("theme-group"),this.selectQuality=document.getElementById("select-quality"),this.btnCam=document.getElementById("btn-cam"),this.btnPhotos=document.getElementById("btn-photos"),this.photoBadge=document.getElementById("photo-badge"),this.btnBlessing=document.getElementById("btn-blessing"),this.btnReset=document.getElementById("btn-reset"),this.btnFull=document.getElementById("btn-full"),this.btnToolbarHide=document.getElementById("btn-toolbar-hide"),this.btnToolbarShow=document.getElementById("btn-toolbar-show"),this.btnSound=document.getElementById("btn-sound"),this.btnMusicNext=document.getElementById("btn-music-next"),this.toolbarHidden=!1,this.photoInput=document.getElementById("photo-input"),this.photoModal=document.getElementById("photo-modal"),this.photoModalTitle=document.getElementById("photo-modal-title"),this.photoModalStatus=document.getElementById("photo-modal-status"),this.btnPhotoClose=document.getElementById("btn-photo-close"),this.btnPhotoUpload=document.getElementById("btn-photo-upload"),this.btnPhotoClear=document.getElementById("btn-photo-clear"),this.photoGrid=document.getElementById("photo-grid"),this.camHud=document.getElementById("cam-hud"),this.handReticle=document.getElementById("hand-reticle"),this.btnCamCollapse=document.getElementById("btn-cam-collapse"),this.btnCamClose=document.getElementById("btn-cam-close"),this.camCollapsed=!1,this._lastReticle={visible:!1,px:-1,py:-1,locked:!1,pinching:!1},this.gestureBadge=document.getElementById("gesture-badge"),this.camProgress=document.getElementById("cam-progress"),this.camProgressBar=document.getElementById("cam-progress-bar"),this.camError=document.getElementById("cam-error"),this.statusEl=document.getElementById("status"),this.hintEl=document.getElementById("hint"),this.introPoetry=document.getElementById("intro-poetry"),this.poetryLetter=document.getElementById("poetry-letter"),this.poetryToEl=document.getElementById("poetry-to"),this.poetryLinesEl=document.getElementById("poetry-lines"),this.poetryTimers=[],this.poetryRunId=0,this.finale=new Qb(document.getElementById("blessing-finale"),()=>this.experience.targetTheme,(c,h)=>{var u;return(u=this.sound)==null?void 0:u.playFireworkEvent(c,h)}),this.plainFireworksActive=!1,this._finaleFireworksActive=!1,this._fontPreloadKey="",this._fontPreloadPromise=null,this.blessingModal=document.getElementById("blessing-modal"),this.btnBlessingClose=document.getElementById("btn-blessing-close"),this.inputBlessingTo=document.getElementById("input-blessing-to"),this.inputBlessingBody=document.getElementById("input-blessing-body"),this.inputBlessingSender=document.getElementById("input-blessing-sender"),this.inputBlessingFirework=document.getElementById("input-blessing-firework"),this.btnBlessingSave=document.getElementById("btn-blessing-save"),this.btnBlessingReset=document.getElementById("btn-blessing-reset"),this.btnBlessingCancel=document.getElementById("btn-blessing-cancel"),this.blessing=s?s.blessing:this._loadBlessing(),this._preloadBlessingFonts(this.blessing),this.sceneButtons=new Map,this.themeButtons=new Map,this.editingGreeting=!1,this.savedGreeting=(s?s.greeting:localStorage.getItem(Zp))||Wa,this._initGreeting(),this._initNewYearCountdown(),this._initSceneButtons(),this._initThemeDots(),this._initHintText(),this._bindEvents(),this.applySceneStyleUI(this.experience.sceneStyleId),this.applyThemeUI(this.experience.themeId),this.syncRotateUI(),this.syncModeUI(),this.syncFullscreenUI(),this.syncSoundUI(),(l=(a=this.sound)==null?void 0:a.setOnChange)==null||l.call(a,()=>this.syncSoundUI()),s){document.body.classList.add("shared-mode"),this.experience.setTheme(s.themeId),this.applyThemeUI(this.experience.themeId),this.btnBlessing.classList.add("hidden"),this.greetingEl.removeAttribute("title"),this.greetingEl.removeAttribute("aria-label"),this.poetryLetter.removeAttribute("title"),document.getElementById("photo-edit-actions").classList.add("hidden");const c=document.getElementById("make-own-tree");c.href=Od(),c.classList.remove("hidden");for(const h of s.photos)this.experience.photoWall.addPhoto({id:h.id,dataUrl:h.url});this.refreshPhotoUI()}else this.storedPhotosReady=this._loadStoredPhotos(),new Vb(()=>({greeting:this.savedGreeting,blessing:this.blessing,themeId:this.experience.themeId,photos:this.experience.photoWall.items.map(c=>c.dataUrl),captureTree:()=>this.experience.captureTreePosterFrame()}));this.setToolbarHidden(!0)}_loadBlessing(){try{const t=localStorage.getItem(Jp);if(t){const e=JSON.parse(t),i=typeof(e==null?void 0:e.to)=="string"?e.to:Ii.to,s=Array.isArray(e==null?void 0:e.lines)?e.lines.filter(r=>typeof r=="string"):Ii.lines;if(i||s.length)return{to:i,lines:s,sender:typeof e.sender=="string"?e.sender:"",fireworkText:typeof e.fireworkText=="string"?e.fireworkText:""}}}catch{}return{to:Ii.to,lines:[...Ii.lines]}}_hasCustomBlessing(){var l;const t=(l=this.savedGreeting)==null?void 0:l.trim(),{to:e,lines:i,sender:s,fireworkText:r}=this.blessing,o=e.trim(),a=i.map(c=>c.trim()).filter(Boolean).join(`
`);return!!(s!=null&&s.trim()||r!=null&&r.trim()||t&&t!==Wa||o&&o!==Ii.to||a&&a!==Ii.lines.join(`
`))}openBlessingModal(){this.shared||(this.cancelIntroPoetry(),this.inputBlessingTo.value=this.blessing.to,this.inputBlessingBody.value=this.blessing.lines.join(`
`),this.inputBlessingSender.value=this.blessing.sender||"",this.inputBlessingFirework.value=this.blessing.fireworkText||"",this.blessingModal.classList.remove("hidden"),this.inputBlessingBody.focus())}closeBlessingModal(){this.blessingModal.classList.add("hidden")}_getBlessingChars(t=this.blessing){const e=[t==null?void 0:t.to,...(t==null?void 0:t.lines)||[],t==null?void 0:t.sender,(t==null?void 0:t.fireworkText)||"2027 元旦快乐"].join("").replace(/\s+/g,"");return Array.from(new Set(e))}_preloadBlessingFonts(t=this.blessing){var r;const e=this._getBlessingChars(t),i=e.join("");if(!i||!((r=document.fonts)!=null&&r.load))return Promise.resolve(!1);if(this._fontPreloadKey===i&&this._fontPreloadPromise)return this._fontPreloadPromise;const s=Promise.all(e.map(o=>document.fonts.load('400 24px "Long Cang"',o))).then(o=>{const a=new Set;for(const c of o)for(const h of c||[])a.add(h);const l=a.size>0&&Array.from(a).every(c=>c.status==="loaded");return!l&&this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),l}).catch(()=>(this._fontPreloadPromise===s&&(this._fontPreloadKey="",this._fontPreloadPromise=null),!1));return this._fontPreloadKey=i,this._fontPreloadPromise=s,s}_waitForBlessingFonts(t,e=2200){const i=this._preloadBlessingFonts(t);return new Promise(s=>{let r=!1;const o=setTimeout(()=>{r||(r=!0,s(!1))},e);i.then(a=>{r||(r=!0,clearTimeout(o),s(a))})})}_syncFireworksAudioDuck(){var t;(t=this.sound)==null||t.setFireworksActive(!!(this._finaleFireworksActive||this.experience.photoFireworks.playing))}cancelIntroPoetry(){this.plainFireworksActive||(this.finale.cancel(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck()),this.experience.fireworkCountdown||this.experience.cancelCountdown(),this._clearIntroPoetry(),this._setOpeningPlaying(!1)}_clearIntroPoetry(){this.poetryRunId+=1;for(const t of this.poetryTimers)clearTimeout(t);this.poetryTimers=[],this.introPoetry&&(this.introPoetry.classList.add("hidden"),this.introPoetry.classList.remove("is-visible","is-fading"),this.poetryToEl.textContent="",this.poetryLinesEl.innerHTML="")}_setOpeningPlaying(t){var e;!!this.openingPlaying!==t&&(this.openingPlaying=t,(e=this.onOpeningPlaybackChange)==null||e.call(this))}async playIntroPoetry(){if(!this.introPoetry||this.experience.mode!=="TREE"||this.experience.photoFireworks.playing||!this.blessingModal.classList.contains("hidden"))return;this.cancelIntroPoetry(),this._setOpeningPlaying(!0);const t=this.poetryRunId,e=this._preloadBlessingFonts(this.blessing),i=await this._waitForBlessingFonts(this.blessing,2200);if(t!==this.poetryRunId||!this.introPoetry)return;this.introPoetry.classList.toggle("poetry-font-ready",i),i||e.then(c=>{c&&t===this.poetryRunId&&this.introPoetry&&!this.introPoetry.classList.contains("hidden")&&!this.introPoetry.classList.contains("is-fading")&&this.introPoetry.classList.add("poetry-font-ready")});const s=(c,h)=>{const u=setTimeout(c,h);return this.poetryTimers.push(u),u};this.introPoetry.classList.remove("hidden","is-fading"),requestAnimationFrame(()=>{t===this.poetryRunId&&this.introPoetry.classList.add("is-visible")});const r=document.createElement("span");r.className="typing-cursor";let o=80,a=o;const l=Array.from(this.blessing.to||"");l.length&&(l.forEach((c,h)=>{s(()=>{this.poetryToEl.textContent=l.slice(0,h+1).join(""),this.poetryToEl.appendChild(r)},o),o+=36}),a=o-36,o+=160),(this.blessing.lines||[]).forEach(c=>{const h=document.createElement("div");h.className="poetry-line",this.poetryLinesEl.appendChild(h);const u=Array.from(c);if(!u.length){o+=90;return}u.forEach((d,f)=>{s(()=>{h.textContent=u.slice(0,f+1).join(""),h.appendChild(r)},o),o+=38}),a=o-38,o+=120}),s(()=>{r.remove(),this.introPoetry.classList.add("is-fading"),this.introPoetry.classList.remove("is-visible"),s(async()=>{if(this._clearIntroPoetry(),!this._hasCustomBlessing()){const c=this.poetryRunId;if(await this.storedPhotosReady,c!==this.poetryRunId)return;if(this.experience.mode!=="TREE"||!this.experience.photoWall.items.some(h=>h.dataUrl)){this._setOpeningPlaying(!1);return}}this._finaleFireworksActive=!0,this._syncFireworksAudioDuck(),this.finale.play(this.blessing,()=>{this.experience.mode==="TREE"&&this.experience.startPhotoFireworks(),this._finaleFireworksActive=!1,this._syncFireworksAudioDuck(),this._setOpeningPlaying(!1)})},3e3)},a)}_initGreeting(){this.greetingEl.textContent=this.savedGreeting}_initNewYearCountdown(){if(!this.countdownBtn||!this.countdownLabelEl||!this.countdownTimeEl)return;let t=Date.now()>=oh;const e=s=>String(Math.floor(Math.max(0,s))).padStart(2,"0"),i=()=>{const s=Date.now(),r=oh-s;if(r>0){const o=Math.floor(r/1e3),a=Math.floor(o/86400),l=Math.floor(o%86400/3600),c=Math.floor(o%3600/60),h=o%60;this.countdownLabelEl.textContent="距 2027 元旦",this.countdownTimeEl.textContent=a>0?`${a}天 ${e(l)}:${e(c)}:${e(h)}`:`${e(l)}:${e(c)}:${e(h)}`}else{const o=Math.floor((s-oh)/864e5)+1;this.countdownLabelEl.textContent="2027 元旦快乐",this.countdownTimeEl.textContent=`新岁第 ${o} 天 · 点放礼花`,t||(t=!0,this.startFireworks())}};i(),this._nyCountdownTimer=setInterval(i,1e3),this.countdownBtn.addEventListener("click",()=>this.startFireworks())}_initSceneButtons(){if(this.sceneGroup){this.sceneGroup.innerHTML="";for(const t of Ra){const e=Ls[t],i=document.createElement("button");i.type="button",i.className="scene-pill",i.textContent=e.name,i.title=`${e.name}：${e.subtitle} (C 切换)`,i.setAttribute("aria-label",`切换${e.name}场景样式`),i.dataset.sceneId=t,i.addEventListener("click",()=>{this._selectSceneStyle(t)}),this.sceneGroup.appendChild(i),this.sceneButtons.set(t,i)}}}_selectSceneStyle(t){var i;const e=this.experience.setSceneStyle(t);if(e){this.applySceneStyleUI(e.id),this.syncModeUI();try{this.shared||localStorage.setItem(tE,e.id)}catch{}(i=this.sound)==null||i.playSfx("theme"),this._showToast(`已切换：${e.name} · ${e.subtitle}`,2600)}}_cycleSceneStyle(){const t=Ra.indexOf(this.experience.sceneStyleId),e=Ra[(t+1)%Ra.length];this._selectSceneStyle(e)}applySceneStyleUI(t){for(const[e,i]of this.sceneButtons){const s=e===t;i.classList.toggle("active",s),i.setAttribute("aria-pressed",String(s))}}_initThemeDots(){this.themeGroup.innerHTML="";for(const t of LM){const e=Fs[t],i=document.createElement("button");i.type="button",i.className="theme-dot",i.style.background=e.swatch,i.title=e.name,i.setAttribute("aria-label",`切换${e.name}主题`),i.dataset.themeId=t,i.addEventListener("click",()=>{var s;this.experience.setTheme(t),this.applyThemeUI(t),(s=this.sound)==null||s.playSfx("theme")}),this.themeGroup.appendChild(i),this.themeButtons.set(t,i)}}_initHintText(){this._hintTipTimer=0,this._autoplayHintActive=!1,this._updateHintText=()=>{if(this.viewportW=this.experience.canvas.clientWidth||window.innerWidth,this.viewportH=this.experience.canvas.clientHeight||window.innerHeight,!this.hintEl||this.hintEl.classList.contains("is-toast"))return;this.experience.mobile||this.viewportW<=820?this.hintEl.textContent=this.shared?"单指旋转 · 双指缩放 · 点击撒星光/照片":"单指旋转 · 双指缩放 · 点击撒星光 · 点击倒计时放跨年烟花":this.hintEl.textContent="拖拽旋转 · 滚轮缩放 · 点击夜空放江南烟花 · C 切换3大水乡盛景 · 点击倒计时放跨年烟花 · Space 暂停 · X 星云"},this._updateHintText(),window.addEventListener("resize",this._updateHintText)}_showToast(t,e=2600){!this.hintEl||!t||(clearTimeout(this._hintTipTimer),this._autoplayHintActive=!1,this.hintEl.textContent=t,this.hintEl.classList.add("is-toast"),this._hintTipTimer=setTimeout(()=>{var i;this._autoplayHintActive=!1,this.hintEl.classList.remove("is-toast"),(i=this._updateHintText)==null||i.call(this)},e))}showAutoplayHint(){var t;(t=this.sound)!=null&&t.isPendingUnlock&&(this._showToast("音乐已默认开启 · 点击任意处开始播放",4200),this._autoplayHintActive=!0)}_showFullscreenFallbackTip(){const t=(navigator==null?void 0:navigator.userAgent)||"",e=/MicroMessenger/i.test(t)?"微信内不支持网页全屏，请点右上角「···」用浏览器打开":/iPhone|iPod/i.test(t)?"iPhone 浏览器不支持按钮全屏，可「添加到主屏幕」或隐藏工具栏":"当前浏览器不支持网页全屏";this._showToast(e,4500)}applyThemeUI(t){const e=Fs[t];if(!e)return;const i=document.documentElement.style;i.setProperty("--accent",e.accent),i.setProperty("--accent-soft",e.accentSoft),i.setProperty("--greeting-color",e.textColor),i.setProperty("--greeting-shadow",e.textShadow);for(const[s,r]of this.themeButtons)r.classList.toggle("active",s===t)}syncRotateUI(){const t=this.experience.autoRotate;this.btnRotate.textContent=t?"❚❚":"▶",this.btnRotate.setAttribute("aria-label",t?"暂停自动旋转":"继续自动旋转")}syncModeUI(){const t=this.experience.mode==="SCATTER",e=this.experience.mode==="FOCUS",i=t||e;this._syncGreetingVisibility(),i&&this.openingPlaying&&this.cancelIntroPoetry(),this.modeLabel.textContent=t?"聚合成景":"星云散开",this.btnMode.classList.toggle("active",i)}_syncGreetingVisibility(){const t=this.experience.mode!=="TREE"||this.experience.photoFireworks.hasPhotos;t&&this.editingGreeting&&this._finishEditGreeting(!0),this.greetingEl.inert=t,this.greetingEl.classList.toggle("greeting-hidden",t),this.countdownBtn&&(this.countdownBtn.inert=t,this.countdownBtn.classList.toggle("greeting-hidden",t))}updateStatus({count:t,ms:e,mode:i,theme:s,sceneStyle:r,fps:o}){var u;const a=r||((u=this.experience.sceneStyle)==null?void 0:u.name)||"星桥花树",l=i==="SCATTER"?"星云态":i==="FOCUS"?"照片聚焦":a,c=o?` · ${o} FPS`:"",h=e!==void 0?` · ${e} ms`:"";this.statusEl.textContent=`${t.toLocaleString()} 粒子 · ${s} · ${l}${c}${h}`}syncPhotoFireworksUI(t,e){this.btnPhotoFireworks.classList.toggle("active",t),this.btnPhotoFireworks.setAttribute("aria-pressed",String(t)),this.btnPhotoFireworks.textContent=t?"停止烟花":"跨年烟花",this._syncGreetingVisibility(),!t&&this.plainFireworksActive&&(this.plainFireworksActive=!1,this.finale.cancel()),this._syncFireworksAudioDuck(),e&&(this.openPhotoModal(),this._setPhotoModalStatus("这些照片暂时无法读取，烟花秀没有播放。"))}playFireworksWithoutPhotos(t){this.plainFireworksActive=!0,this.finale.play(this.blessing,t,{standalone:!0})}async _loadStoredPhotos(){if(!this.photoStore)return;await this.photoStore.init();const t=await this.photoStore.getAll();for(const e of t)this.experience.photoWall.addPhoto(e);this.refreshPhotoUI()}_setPhotoModalStatus(t){this.photoModalStatus&&(this.photoModalStatus.textContent=t||"",this.photoModalStatus.classList.toggle("hidden",!t))}refreshPhotoUI(){var i,s,r;const t=this.experience.photoWall.items,e=t.length;if(this.photoBadge.textContent=String(e),this.photoBadge.classList.toggle("hidden",e===0),this.photoModalTitle&&(this.photoModalTitle.textContent=this.shared?"星河回忆照片墙":`星河回忆照片墙（${e} / ${vn}）`),this.shared||(this.btnPhotoUpload&&(this.btnPhotoUpload.disabled=e>=vn),e>=vn&&!((i=this.photoModalStatus)!=null&&i.textContent)?this._setPhotoModalStatus(`每位用户最多上传 ${vn} 张照片，如需更换请先删除已有照片。`):e<vn&&((r=(s=this.photoModalStatus)==null?void 0:s.textContent)!=null&&r.includes("如需更换请先删除"))&&this._setPhotoModalStatus("")),this.photoGrid.innerHTML="",!e){const o=document.createElement("div");o.className="photo-empty",o.textContent="暂无回忆照片，点击「上传照片」即可加入星河画廊与跨年烟花秀。",this.photoGrid.appendChild(o);return}for(const o of t){const a=document.createElement("div");a.className="photo-thumb-card",a.title="点击在 3D 场景中聚焦观赏";const l=document.createElement("img");l.src=o.dataUrl,l.alt="照片挂件";const c=document.createElement("button");c.type="button",c.className="photo-thumb-del",c.textContent="×",c.title="删除照片",c.addEventListener("click",async h=>{var u;h.stopPropagation(),await((u=this.photoStore)==null?void 0:u.remove(o.id)),this.experience.photoWall.removePhoto(o.id),this.experience.focusedPhotoId===o.id&&this.experience.exitFocus(),this.refreshPhotoUI()}),a.addEventListener("click",()=>{this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.closePhotoModal(),this.experience.focusPhoto(o.id),this.syncModeUI()}),a.appendChild(l),this.shared||a.appendChild(c),this.photoGrid.appendChild(a)}}openPhotoModal(){this._setPhotoModalStatus(""),this.refreshPhotoUI(),this.photoModal.classList.remove("hidden")}closePhotoModal(){this.photoModal.classList.add("hidden")}setCamCollapsed(t){var e,i;this.camCollapsed=!!t,(e=this.camHud)==null||e.classList.toggle("is-collapsed",this.camCollapsed),(i=this.handController)==null||i.setPreviewVisible(!this.camCollapsed),this.btnCamCollapse&&(this.btnCamCollapse.textContent=this.camCollapsed?"展开":"收起",this.btnCamCollapse.setAttribute("aria-label",this.camCollapsed?"展开摄像头画面":"收起摄像头画面"))}handleCamState({active:t,loading:e,message:i,error:s,progress:r}){var a;const o=!!t;this.btnCam.classList.toggle("active",o),document.body.classList.toggle("gesture-active",o),this.experience.setGesturePerformanceMode(o),o?(a=this.handController)==null||a.setPreviewVisible(!this.camCollapsed):this.updateReticle({visible:!1}),t||e||s?this.camHud.classList.remove("hidden"):this.camHud.classList.add("hidden"),this.camProgress&&this.camProgressBar&&(e&&typeof r=="number"?(this.camProgress.classList.remove("hidden"),this.camProgressBar.style.width=`${Math.max(4,Math.min(100,r))}%`):(this.camProgress.classList.add("hidden"),this.camProgressBar.style.width="0%")),s?(this.setCamCollapsed(!1),this.camError.textContent=s,this.camError.classList.remove("hidden"),this.gestureBadge.textContent="手势不可用",this.gestureBadge.classList.remove("active")):(this.camError.classList.add("hidden"),i&&(this.gestureBadge.textContent=i))}handleGestureLabel(t,e){this.gestureBadge.textContent=t,this.gestureBadge.classList.toggle("active",!!e),e||this.updateReticle({visible:!1})}updateReticle({visible:t,x:e=.5,y:i=.5,locked:s=!1,pinching:r=!1}){if(!this.handReticle)return;const o=this._lastReticle;if(!t){if(!o.visible)return;o.visible=!1,o.locked=!1,o.pinching=!1,this.handReticle.classList.add("hidden"),this.handReticle.classList.remove("is-locked","is-pinching");return}o.visible||this.handReticle.classList.remove("hidden");const a=!!s;a!==o.locked&&(this.handReticle.classList.toggle("is-locked",a),o.locked=a);const l=!!r;l!==o.pinching&&(this.handReticle.classList.toggle("is-pinching",l),o.pinching=l);const c=(e*this.viewportW).toFixed(1),h=(i*this.viewportH).toFixed(1);(!o.visible||c!==o.px||h!==o.py)&&(this.handReticle.style.translate=`calc(${c}px - 50%) calc(${h}px - 50%)`,o.px=c,o.py=h),o.visible=!0}_beginEditGreeting(){if(this.shared||this.editingGreeting)return;this.editingGreeting=!0,this.savedGreeting=this.greetingEl.textContent.trim()||Wa,this.greetingEl.contentEditable="true",this.greetingEl.focus();const t=window.getSelection(),e=document.createRange();e.selectNodeContents(this.greetingEl),t.removeAllRanges(),t.addRange(e)}_finishEditGreeting(t){if(this.editingGreeting)if(this.editingGreeting=!1,this.greetingEl.contentEditable="false",t){const e=this.greetingEl.textContent.replace(/\s+/g," ").trim();this.savedGreeting=e||Wa,this.greetingEl.textContent=this.savedGreeting,localStorage.setItem(Zp,this.savedGreeting)}else this.greetingEl.textContent=this.savedGreeting}syncFullscreenUI(){if(!this.btnFull)return;const t=!!Nr();this.btnFull.classList.toggle("active",t),this.btnFull.textContent=t?"退出全屏":"全屏",this.btnFull.setAttribute("aria-label",t?"退出全屏":"切换全屏")}syncSoundUI(){var r,o,a,l,c,h;const t=!!((r=this.sound)!=null&&r.isPlaying),e=!!((o=this.sound)!=null&&o.isPendingUnlock),i=t||e,s=((l=(a=this.sound)==null?void 0:a.currentTrack)==null?void 0:l.name)||"";this.btnSound&&(this.btnSound.classList.toggle("active",t),this.btnSound.classList.toggle("pending",e),this.btnSound.setAttribute("aria-pressed",String(i)),this.btnSound.setAttribute("aria-label",t?"关闭音乐与音效":e?"音乐已默认开启，点击开始播放":"开启音乐与音效"),this.btnSound.title=e?`音乐已默认开启，点击开始播放${s?` · ${s}`:""} (M)`:`${t?"关闭":"开启"}音乐与音效${s?` · ${s}`:""} (M)`),t&&this._autoplayHintActive&&((c=this.hintEl)!=null&&c.classList.contains("is-toast"))&&(this._autoplayHintActive=!1,clearTimeout(this._hintTipTimer),this.hintEl.classList.remove("is-toast"),(h=this._updateHintText)==null||h.call(this)),this.btnMusicNext&&(this.btnMusicNext.title=`切换内置曲目${s?`：${s}`:""} (N)`)}async _switchTrack(){var e;const t=await((e=this.sound)==null?void 0:e.nextTrack());t!=null&&t.name&&this._showToast(`正在播放：${t.name}`)}_toggleFullscreen(){if(Nr()){Gm();return}if(!Om()){this._showFullscreenFallbackTip();return}zm().then(t=>{t||this._showFullscreenFallbackTip()})}setToolbarHidden(t){const e=this.btnToolbarHide.closest(".toolbar"),i=t?e.contains(document.activeElement):document.activeElement===this.btnToolbarShow;this.toolbarHidden=!!t,e.inert=this.toolbarHidden,document.body.classList.toggle("toolbar-hidden",this.toolbarHidden),this.btnToolbarShow.classList.toggle("hidden",!this.toolbarHidden),i&&(t?this.btnToolbarShow:this.btnRotate).focus({preventScroll:!0})}startFireworks(){this.experience.photoFireworks.playing||!this.experience.startPhotoFireworks()||(this.cancelIntroPoetry(),(this.experience.mobile||this.viewportW<=820)&&this.setToolbarHidden(!0))}_bindEvents(){var t,e,i,s,r,o,a,l,c,h,u,d,f,g,m,_,p,w,x;this.btnRotate.addEventListener("click",()=>{this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}),(t=this.btnReplay)==null||t.addEventListener("click",()=>{this.experience.replayIntro(),this.syncModeUI()}),this.btnMode.addEventListener("click",()=>{var R;const v=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(v),this.syncModeUI(),(R=this.sound)==null||R.playSfx(v==="SCATTER"?"explode":"gather")}),this.btnPhotoFireworks.addEventListener("click",()=>{if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.startFireworks()}),this.selectQuality.addEventListener("change",v=>{this.experience.setQuality(v.target.value)}),this.btnCam.addEventListener("click",()=>{this.handController.toggle()}),(e=this.btnCamCollapse)==null||e.addEventListener("click",()=>{this.setCamCollapsed(!this.camCollapsed)}),this.btnCamClose.addEventListener("click",()=>{this.handController.stop()}),(i=this.btnPhotos)==null||i.addEventListener("click",()=>this.openPhotoModal()),(s=this.btnBlessing)==null||s.addEventListener("click",()=>this.openBlessingModal()),(r=this.poetryLetter)==null||r.addEventListener("click",()=>this.openBlessingModal()),(o=this.btnBlessingClose)==null||o.addEventListener("click",()=>this.closeBlessingModal()),(a=this.btnBlessingCancel)==null||a.addEventListener("click",()=>this.closeBlessingModal()),(l=this.blessingModal)==null||l.addEventListener("click",v=>{v.target===this.blessingModal&&this.closeBlessingModal()}),(c=this.btnBlessingReset)==null||c.addEventListener("click",()=>{this.inputBlessingTo.value=Ii.to,this.inputBlessingBody.value=Ii.lines.join(`
`),this.inputBlessingSender.value="",this.inputBlessingFirework.value=""}),(h=this.btnBlessingSave)==null||h.addEventListener("click",()=>{const v=this.inputBlessingTo.value.trim(),R=this.inputBlessingBody.value.split(/\r?\n/).map(y=>y.trim()).filter(Boolean);this.blessing={...v||R.length?{to:v,lines:R}:Ii,sender:this.inputBlessingSender.value.trim(),fireworkText:this.inputBlessingFirework.value.trim()},localStorage.setItem(Jp,JSON.stringify(this.blessing)),this.closeBlessingModal(),this.experience.mode!=="TREE"&&this.experience.setMode("TREE"),this.experience.introCompleted&&this.playIntroPoetry()}),(u=this.btnPhotoClose)==null||u.addEventListener("click",()=>this.closePhotoModal()),(d=this.photoModal)==null||d.addEventListener("click",v=>{v.target===this.photoModal&&this.closePhotoModal()}),(f=this.btnPhotoUpload)==null||f.addEventListener("click",()=>this.photoInput.click()),(g=this.photoInput)==null||g.addEventListener("change",async v=>{var M;const R=Array.from(v.target.files||[]);if(v.target.value="",!R.length)return;const y=Math.max(0,vn-this.experience.photoWall.items.length);if(y<=0){this._setPhotoModalStatus(`每位用户最多上传 ${vn} 张照片，请先删除部分照片后再上传。`),this.refreshPhotoUI();return}const E=R.slice(0,y),b=R.length-E.length;let S=0;for(const P of E){if(this.experience.photoWall.items.length>=vn)break;try{const L=await X1(P),I={id:`photo-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,...L};await((M=this.photoStore)==null?void 0:M.add(I)),this.experience.photoWall.addPhoto(I),S++}catch(L){console.warn("Upload photo skipped:",L)}}b>0?this._setPhotoModalStatus(`每位用户最多上传 ${vn} 张照片，已添加前 ${S} 张（超出 ${b} 张未导入）。`):this._setPhotoModalStatus(""),this.experience.photoWall.visible||this.experience.photoWall.setVisible(!0),this.refreshPhotoUI()}),(m=this.btnPhotoClear)==null||m.addEventListener("click",async()=>{var v;await((v=this.photoStore)==null?void 0:v.clear()),this.experience.photoWall.clear(),this.experience.mode==="FOCUS"&&this.experience.exitFocus(),this._setPhotoModalStatus(""),this.refreshPhotoUI()}),this.btnReset.addEventListener("click",()=>{var R;const v=this.experience.mode;this.experience.resetView(),this.syncModeUI(),v!=="TREE"&&((R=this.sound)==null||R.playSfx("gather"))}),this.btnFull.addEventListener("click",()=>this._toggleFullscreen()),document.addEventListener("fullscreenchange",()=>this.syncFullscreenUI()),document.addEventListener("webkitfullscreenchange",()=>this.syncFullscreenUI()),(_=this.btnToolbarHide)==null||_.addEventListener("click",()=>this.setToolbarHidden(!0)),(p=this.btnToolbarShow)==null||p.addEventListener("click",()=>this.setToolbarHidden(!1)),(w=this.btnSound)==null||w.addEventListener("click",()=>{var v;return(v=this.sound)==null?void 0:v.toggle()}),(x=this.btnMusicNext)==null||x.addEventListener("click",()=>this._switchTrack()),this.greetingEl.addEventListener("click",()=>this._beginEditGreeting()),this.greetingEl.addEventListener("blur",()=>this._finishEditGreeting(!0)),this.greetingEl.addEventListener("keydown",v=>{v.key==="Enter"?(v.preventDefault(),this._finishEditGreeting(!0)):v.key==="Escape"&&(v.preventDefault(),this._finishEditGreeting(!1))}),document.addEventListener("keydown",v=>{var E,b,S,M,P;if(this.editingGreeting||document.getElementById("tree-share-dialog").open)return;if(v.key==="Escape"){if(this.blessingModal&&!this.blessingModal.classList.contains("hidden")){this.closeBlessingModal();return}if(!this.photoModal.classList.contains("hidden")){this.closePhotoModal();return}if(this.experience.photoFireworks.playing){this.experience.photoFireworks.stop();return}this.experience.mode==="FOCUS"&&(this.experience.exitFocus(),this.syncModeUI());return}const R=(E=document.activeElement)==null?void 0:E.tagName;if(["INPUT","TEXTAREA","SELECT"].includes(R))return;const y=v.key.toLowerCase();if(v.code==="Space"){if(R==="BUTTON"&&document.activeElement.matches(":focus-visible"))return;v.preventDefault(),this.experience.setAutoRotate(!this.experience.autoRotate),this.syncRotateUI()}else if(y==="x"||y==="2"){const L=this.experience.mode==="TREE"?"SCATTER":"TREE";this.experience.setMode(L),this.syncModeUI(),(b=this.sound)==null||b.playSfx(L==="SCATTER"?"explode":"gather")}else if(y==="t"||y==="1"){const L=this.experience.mode;this.experience.setMode("TREE"),this.syncModeUI(),L!=="TREE"&&((S=this.sound)==null||S.playSfx("gather"))}else if(y==="r"){const L=this.experience.mode;this.experience.resetView(),this.syncModeUI(),L!=="TREE"&&((M=this.sound)==null||M.playSfx("gather"))}else y==="i"?(this.experience.replayIntro(),this.syncModeUI()):y==="g"?this.experience.photoWall.hasVisiblePhotos()?(this.experience.grabNearestPhoto(0,0),this.syncModeUI()):this.openPhotoModal():y==="f"?this._toggleFullscreen():y==="h"?this.setToolbarHidden(!this.toolbarHidden):y==="m"?(P=this.sound)==null||P.toggle():y==="n"?this._switchTrack():y==="c"&&this._cycleSceneStyle()})}}const ah=[{id:"newYearGala",name:"🎆 新年好 · 星河庆典",audioUrls:Pr("audio/new-year-gala-opt.mp3"),tempoMs:265,sleighBell:!0,melody:[523.25,523.25,523.25,0,392,0,0,0,659.25,659.25,659.25,0,523.25,0,0,0,523.25,659.25,783.99,0,783.99,0,698.46,659.25,587.33,0,0,0,0,0,0,0,587.33,659.25,698.46,0,698.46,0,659.25,587.33,659.25,0,523.25,0,0,0,0,0,523.25,659.25,587.33,0,392,0,493.88,587.33,523.25,0,0,0,0,0,0,0,523.25,659.25,783.99,0,1046.5,0,880,783.99,659.25,0,523.25,0,587.33,659.25,0,0,698.46,0,698.46,659.25,587.33,0,523.25,0,587.33,0,783.99,0,0,0,0,0,880,0,783.99,698.46,659.25,0,523.25,0,587.33,659.25,523.25,0,392,0,0,0,587.33,0,659.25,587.33,493.88,0,587.33,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[261.63,329.63,392],[349.23,440,523.25],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[261.63,329.63,392],[220,261.63,329.63],[293.66,349.23,440],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,130.81,174.61,196,196,130.81,196,130.81,130.81,110,146.83,196,174.61,130.81,196,130.81]},{id:"auldLangSyne",name:"🥂 友谊地久天长 · 跨年星光",tempoMs:310,sleighBell:!1,melody:[392,0,523.25,0,0,523.25,523.25,0,659.25,0,587.33,0,0,523.25,587.33,0,659.25,0,523.25,0,0,523.25,659.25,0,783.99,0,880,0,0,0,880,0,783.99,0,659.25,0,0,659.25,523.25,0,587.33,0,523.25,0,0,587.33,659.25,0,523.25,0,440,0,0,440,392,0,523.25,0,0,0,0,0,880,0,783.99,0,659.25,0,0,659.25,523.25,0,587.33,0,523.25,0,0,587.33,783.99,0,783.99,0,659.25,0,0,659.25,783.99,0,880,0,0,0,0,0,880,0,783.99,0,659.25,0,0,659.25,523.25,0,587.33,0,523.25,0,0,587.33,659.25,0,523.25,0,440,0,0,440,392,0,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392],[261.63,329.63,392],[196,246.94,293.66],[220,261.63,329.63],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,196,110,174.61,130.81,196,174.61,130.81,130.81,196,110,174.61,130.81,196,174.61,130.81]},{id:"springJoy",name:"🏮 喜洋洋 · 金瑞迎新",tempoMs:245,sleighBell:!0,melody:[783.99,0,880,783.99,659.25,0,783.99,0,1046.5,0,880,783.99,659.25,0,587.33,0,523.25,587.33,659.25,0,783.99,0,659.25,587.33,523.25,0,0,0,392,0,0,0,659.25,0,783.99,659.25,587.33,0,523.25,0,587.33,659.25,783.99,0,880,0,783.99,0,1046.5,0,880,783.99,659.25,587.33,659.25,0,783.99,0,0,0,0,0,0,0,880,0,1046.5,880,783.99,0,659.25,0,783.99,0,659.25,587.33,523.25,0,587.33,0,659.25,783.99,880,0,783.99,0,659.25,587.33,523.25,0,0,0,0,0,0,0],chords:[[261.63,329.63,392],[220,261.63,329.63],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[293.66,349.23,440],[196,246.94,293.66],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392]],bass:[130.81,110,130.81,196,130.81,146.83,196,196,174.61,130.81,196,130.81]},{id:"odeToJoy",name:"✨ 欢乐颂 · 2027 曙光",tempoMs:260,sleighBell:!0,melody:[659.25,0,659.25,0,698.46,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,523.25,0,587.33,0,659.25,0,659.25,0,0,587.33,587.33,0,0,0,659.25,0,659.25,0,698.46,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,523.25,0,587.33,0,659.25,0,587.33,0,0,523.25,523.25,0,0,0,587.33,0,587.33,0,659.25,0,523.25,0,587.33,0,659.25,698.46,659.25,0,523.25,0,587.33,0,659.25,698.46,659.25,0,587.33,0,523.25,0,587.33,0,392,0,0,0,659.25,0,659.25,0,698.46,0,783.99,0,783.99,0,698.46,0,659.25,0,587.33,0,523.25,0,523.25,0,587.33,0,659.25,0,587.33,0,0,523.25,523.25,0,0,0],chords:[[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[196,246.94,293.66],[261.63,329.63,392],[196,246.94,293.66],[349.23,440,523.25],[261.63,329.63,392]],bass:[130.81,196,130.81,196,130.81,196,174.61,130.81,196,130.81,196,196,130.81,196,174.61,130.81]}],nE="audio/fireworks/",iE={lift:["lift1.mp3","lift2.mp3","lift3.mp3"],burst:["burst1.mp3","burst2.mp3"],burstSmall:["burst-sm-1.mp3","burst-sm-2.mp3"],crackle:["crackle1.mp3"],crackleSmall:["crackle-sm-1.mp3"]},lh=(n,t,e)=>Math.max(t,Math.min(e,n)),sE="data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAAAA";function rE(n,t){return new Promise((e,i)=>{const s=n.decodeAudioData(t,e,i);s&&typeof s.then=="function"&&s.then(e,i)})}class oE{constructor(t={}){var e;if(this.onChange=t.onChange||(()=>{}),this.enabled=!0,this.readyToPlay=!t.deferStart,this.currentTrackIdx=0,this.noteStep=0,this.musicTimer=0,this.suspendedByPage=!1,this.ctx=null,this.masterGain=null,this.musicGain=null,this.sfxGain=null,this.noiseBuffer=null,this.samples={lift:[],burst:[],burstSmall:[],crackle:[],crackleSmall:[]},this._samplesPromise=null,this._preloadTimer=0,this._duckRestoreTimer=0,this._lastLiftMs=0,this.lastSparkMs=0,this.sparkIndex=0,this._iosHtmlAudio=null,this._trackAudio=null,this._trackAudioUrl="",this._trackAudioPlaying=!1,this._trackBaseVolume=.82,this._audioTrackFailed=new Set,this._audioPlaySeq=0,this._audioStallTimer=0,this._trackAudioBound=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._fireworksDuckActive=!1,this._duckSynthGain=.36,this._duckAudioVolume=.28,this.enabled&&!this._isIOS()&&this._shouldUseAudioTrack(this.currentTrack))try{const i=this._ensureTrackAudio(this._getTrackAudioUrls(this.currentTrack)[0]);this._reusedDomAudio||(e=i.load)==null||e.call(i)}catch{}}get isPlaying(){var e;const t=this._trackAudioPlaying&&((e=this._trackAudio)==null?void 0:e.paused)!==!0;return!!(this.enabled&&!this.suspendedByPage&&(t||this.ctx&&this.ctx.state==="running"&&this.musicTimer))}get isPendingUnlock(){return!!(this.enabled&&!this.suspendedByPage&&!this.isPlaying)}get currentTrack(){return ah[this.currentTrackIdx]||ah[0]}setOnChange(t){this.onChange=t||(()=>{})}_emitChange(){this.onChange(this.isPlaying)}_getAudioContextCtor(){return globalThis.AudioContext||globalThis.webkitAudioContext||null}_isIOS(){const t=globalThis.navigator;if(!t)return!1;const e=t.userAgent||"";return/iPhone|iPad|iPod/i.test(e)||t.platform==="MacIntel"&&(t.maxTouchPoints||0)>1}_configureAudioSession(){var t;try{const e=(t=globalThis.navigator)==null?void 0:t.audioSession;e&&e.type!=="playback"&&(e.type="playback")}catch{}}_primeIOSAudio(t,{skipHtmlAudio:e=!1}={}){var i,s,r,o,a;if(!e&&!((i=globalThis.navigator)!=null&&i.audioSession)&&typeof globalThis.Audio=="function")try{if(!this._iosHtmlAudio){const c=new globalThis.Audio(sE);c.playsInline=!0,(s=c.setAttribute)==null||s.call(c,"playsinline",""),(r=c.setAttribute)==null||r.call(c,"webkit-playsinline",""),this._iosHtmlAudio=c}const l=(a=(o=this._iosHtmlAudio).play)==null?void 0:a.call(o);l&&typeof l.catch=="function"&&l.catch(()=>{})}catch{}if(t&&typeof t.createBuffer=="function"&&typeof t.createBufferSource=="function")try{const l=t.createBuffer(1,1,22050),c=t.createBufferSource();c.buffer=l,c.connect(t.destination),c.start(0)}catch{}}ensureAudio(){var t;if(!this.ctx){const e=this._getAudioContextCtor();if(!e)return null;this._configureAudioSession();const i=new e;this.ctx=i,(t=i.addEventListener)==null||t.call(i,"statechange",()=>{this.enabled&&this.readyToPlay&&i.state==="running"&&!this.suspendedByPage&&!this.musicTimer&&!this._trackAudioPlaying?this.startMusicPlayback():this._emitChange()}),this.masterGain=i.createGain(),this.masterGain.gain.value=.85,this.masterGain.connect(i.destination),this.musicGain=i.createGain(),this.musicGain.gain.value=this._fireworksDuckActive?this._duckSynthGain:.9,this.musicGain.connect(this.masterGain);const s=typeof i.createDynamicsCompressor=="function"?(()=>{const c=i.createDynamicsCompressor();return c.threshold.value=-10,c.knee.value=16,c.ratio.value=4,c.attack.value=.003,c.release.value=.18,c.connect(this.masterGain),c})():this.masterGain;this.sfxGain=i.createGain(),this.sfxGain.gain.value=.95,this.sfxGain.connect(s);const r=i.sampleRate||44100,o=Math.max(1,Math.floor(r*.2)),a=i.createBuffer(1,o,r),l=a.getChannelData(0);for(let c=0;c<o;c++)l[c]=Math.random()*2-1;this.noiseBuffer=a}return this.ctx}_scheduleFireworkPreload(){this._samplesPromise||this._preloadTimer||(this._preloadTimer=globalThis.setTimeout(()=>{this._preloadTimer=0,this.preloadFireworkSamples()},600))}preloadFireworkSamples(){if(this._samplesPromise)return this._samplesPromise;const t=this.ctx;if(!t||typeof t.decodeAudioData!="function"||typeof globalThis.fetch!="function")return Promise.resolve(this.samples);const e=[];for(const[i,s]of Object.entries(iE))for(const r of s){const o=Pr(nE+r);e.push((async()=>{for(const a of o)try{const l=await globalThis.fetch(a);if(!(l!=null&&l.ok))continue;const c=await l.arrayBuffer();if(!c||!this.ctx)continue;const h=await rE(this.ctx,c);if(h){this.samples[i].push(h);return}}catch{}})())}return this._samplesPromise=Promise.all(e).then(()=>this.samples),this._samplesPromise}_playSample(t,{pan:e=0,volume:i=.75,rateMin:s=.92,rateMax:r=1.1,delay:o=0}={}){const a=this.ctx,l=this.samples[t];if(!a||!this.sfxGain||!(l!=null&&l.length))return!1;const c=l[Math.floor(Math.random()*l.length)],h=a.createBufferSource();h.buffer=c,h.playbackRate&&(h.playbackRate.value=s+Math.random()*(r-s));const u=a.createGain();if(u.gain.value=i,h.connect(u),e&&typeof a.createStereoPanner=="function"){const d=a.createStereoPanner();d.pan.value=lh(e,-.85,.85),u.connect(d),d.connect(this.sfxGain)}else u.connect(this.sfxGain);return h.start(a.currentTime+o),!0}setFireworksActive(t){const e=!!t;if(this._fireworksDuckActive!==e){if(this._fireworksDuckActive=e,globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=0,this._trackAudio)try{this._trackAudio.volume=e?this._duckAudioVolume:this._trackBaseVolume}catch{}if(this.ctx&&this.musicGain){const i=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(i),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,i),this.musicGain.gain.linearRampToValueAtTime(e?this._duckSynthGain:.9,i+(e?.18:.9))}}}_duckMusic(t=2.4){if(!this._fireworksDuckActive){if(this.ctx&&this.musicGain){const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(this._duckSynthGain,e+.14)}if(this._trackAudio)try{this._trackAudio.volume=this._duckAudioVolume}catch{}globalThis.clearTimeout(this._duckRestoreTimer),this._duckRestoreTimer=globalThis.setTimeout(()=>{if(this._fireworksDuckActive)return;if(this._trackAudio)try{this._trackAudio.volume=this._trackBaseVolume}catch{}if(!this.ctx||!this.musicGain)return;const e=this.ctx.currentTime;this.musicGain.gain.cancelScheduledValues(e),this.musicGain.gain.setValueAtTime(this.musicGain.gain.value,e),this.musicGain.gain.linearRampToValueAtTime(.9,e+.8)},t*1e3)}}playBellNote(t,e=.45,i=.14,s=0,r=this.musicGain,o=0){const a=this.ctx;if(!a||!t||!r)return[];const l=a.currentTime+s,c=a.createGain();if(c.gain.setValueAtTime(1e-4,l),c.gain.linearRampToValueAtTime(i,l+.008),c.gain.exponentialRampToValueAtTime(1e-4,l+e),o&&typeof a.createStereoPanner=="function"){const f=a.createStereoPanner();f.pan.value=lh(o,-.85,.85),c.connect(f),f.connect(r)}else c.connect(r);const h=a.createOscillator();h.type="sine",h.frequency.setValueAtTime(t,l),h.connect(c),h.start(l),h.stop(l+e+.02);const u=a.createOscillator();u.type="triangle",u.frequency.setValueAtTime(t*2,l);const d=a.createGain();return d.gain.value=.24,u.connect(d),d.connect(c),u.start(l),u.stop(l+e+.02),[h,u]}playWarmPad(t,e=1.9,i=.045){const s=this.ctx;if(!s||!this.musicGain||!(t!=null&&t.length))return;const r=s.currentTime,o=s.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(950,r);const a=s.createGain();a.gain.setValueAtTime(1e-4,r),a.gain.linearRampToValueAtTime(i,r+Math.min(.28,e*.2)),a.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(this.musicGain);for(const l of t){const c=s.createOscillator();c.type="triangle",c.frequency.setValueAtTime(l,r),c.connect(o),c.start(r),c.stop(r+e+.03)}}playSleighShaker(t=.065,e=.045){const i=this.ctx;if(!i||!this.musicGain||!this.noiseBuffer)return;const s=i.currentTime,r=i.createBufferSource();r.buffer=this.noiseBuffer;const o=i.createBiquadFilter();o.type="highpass",o.frequency.setValueAtTime(5800,s);const a=i.createGain();a.gain.setValueAtTime(e,s),a.gain.exponentialRampToValueAtTime(1e-4,s+t),r.connect(o),o.connect(a),a.connect(this.musicGain),r.start(s),r.stop(s+t+.01)}_getTrackAudioUrls(t){const e=Array.isArray(t==null?void 0:t.audioUrls)?t.audioUrls:t!=null&&t.audioUrl?[t.audioUrl]:[],i=[];for(const s of e)if(!(typeof s!="string"||!s))if(s.startsWith("./"))for(const r of Pr(s))i.includes(r)||i.push(r);else i.includes(s)||i.push(s);return i.filter(s=>!this._audioTrackFailed.has(s))}_shouldUseAudioTrack(t){return typeof globalThis.Audio=="function"&&this._getTrackAudioUrls(t).length>0}_clearAudioStallTimer(){this._audioStallTimer&&(globalThis.clearTimeout(this._audioStallTimer),this._audioStallTimer=0)}_ensureTrackAudio(t){var i,s,r,o,a,l,c,h,u,d,f;if(!this._trackAudio){const g=(s=(i=globalThis.document)==null?void 0:i.getElementById)==null?void 0:s.call(i,"bgm-audio"),m=!!(g&&typeof g.play=="function"),_=m?g:new globalThis.Audio(t);this._reusedDomAudio=m,this._trackAudio=_;const p=m?((r=g.getAttribute)==null?void 0:r.call(g,"src"))||"":t;this._trackAudioUrl=p,_.loop=!0,_.preload="auto",_.playsInline=!0,_.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume,(o=_.setAttribute)==null||o.call(_,"playsinline",""),(a=_.setAttribute)==null||a.call(_,"webkit-playsinline",""),(l=_.setAttribute)==null||l.call(_,"x5-playsinline","")}const e=this._trackAudio;if(!this._trackAudioBound){this._trackAudioBound=!0;const g=()=>{this._clearAudioStallTimer()};(c=e.addEventListener)==null||c.call(e,"playing",()=>{g(),this.enabled&&this.readyToPlay&&!this.suspendedByPage&&!this._primingTrackAudio&&this._shouldUseAudioTrack(this.currentTrack)&&(this._trackAudioPlaying=!0,this._emitChange())}),(h=e.addEventListener)==null||h.call(e,"canplay",g),(u=e.addEventListener)==null||u.call(e,"pause",()=>{this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._emitChange())}),(d=e.addEventListener)==null||d.call(e,"error",()=>{const m=this._trackAudioUrl;m&&(this._clearAudioStallTimer(),this._audioTrackFailed.add(m),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudioPlaying&&(this._trackAudioPlaying=!1,this._getTrackAudioUrls(this.currentTrack).length>0?this._startAudioTrack(this.currentTrack,{fromGesture:this._trackAudioPendingFromGesture}):this._startSynthPlayback(this.currentTrack)))})}return this._trackAudioUrl!==t&&(this._reusedDomAudio=!1,this._trackAudioUrl=t,e.src=t,(f=e.load)==null||f.call(e)),e}_primeTrackAudio(t){var o,a;if(this._primingTrackAudio)return;const e=this._getTrackAudioUrls(t)[0];if(!e)return;let i=null,s=this._audioPlaySeq;const r=()=>{i&&(i.muted=!1,i.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume)};try{i=this._ensureTrackAudio(e),this._primingTrackAudio=!0,s=++this._audioPlaySeq,i.muted=!0,i.volume=0;const l=(o=i.play)==null?void 0:o.call(i);l&&typeof l.then=="function"?l.then(()=>{var c;if(s===this._audioPlaySeq){if(this._primingTrackAudio=!1,!this.readyToPlay)try{(c=i.pause)==null||c.call(i),i.currentTime=0}catch{}r()}},()=>{s===this._audioPlaySeq&&(this._primingTrackAudio=!1,r())}):s===this._audioPlaySeq&&(this._primingTrackAudio=!1,this.readyToPlay||((a=i.pause)==null||a.call(i),i.currentTime=0),r())}catch{if(s===this._audioPlaySeq){this._primingTrackAudio=!1;try{r()}catch{}}}}_startAudioTrack(t,{fromGesture:e=!1}={}){var a,l;if(!this.enabled||!this.readyToPlay||this.suspendedByPage)return Promise.resolve(!1);const i=this._getTrackAudioUrls(t);if(!i.length)return Promise.resolve(!1);const s=i[0];if(this._trackAudioPending&&this._trackAudioPendingPromise&&this._trackAudioUrl===s&&(!e||this._trackAudioPendingFromGesture))return this._trackAudioPendingPromise;this.stopMusicPlayback();const r=this._ensureTrackAudio(s),o=++this._audioPlaySeq;try{r.muted=!1,r.volume=this._fireworksDuckActive?this._duckAudioVolume:this._trackBaseVolume;const c=(a=r.play)==null?void 0:a.call(r);if(this._trackAudioPlaying=!0,this._trackAudioPending=!!(c&&typeof c.then=="function"),this._trackAudioPendingFromGesture=!!e,this._clearAudioStallTimer(),i.length>1&&typeof r.readyState=="number"&&r.readyState<2&&(this._audioStallTimer=globalThis.setTimeout(()=>{this._audioStallTimer=0,o===this._audioPlaySeq&&this._trackAudioPlaying&&r.readyState<2&&(this._audioTrackFailed.add(s),this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._startAudioTrack(t,{fromGesture:e}))},3e3)),this._scheduleFireworkPreload(),this._emitChange(),c&&typeof c.then=="function"){const h=c.then(()=>o!==this._audioPlaySeq?!1:(this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying&&r.paused!==!0),u=>{var f;if(o!==this._audioPlaySeq)return!1;this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1;const d=(u==null?void 0:u.name)||"";return d==="NotAllowedError"||d==="AbortError"?(this._emitChange(),!1):(this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:e}):(this.enabled&&this.readyToPlay&&!this.suspendedByPage&&((f=this.ctx)==null?void 0:f.state)==="running"?this._startSynthPlayback(t):this._emitChange(),!1))});return this._trackAudioPendingPromise=h,h}return Promise.resolve(!0)}catch{return this._clearAudioStallTimer(),this._trackAudioPending=!1,this._trackAudioPendingPromise=null,this._trackAudioPlaying=!1,this._audioTrackFailed.add(s),this._getTrackAudioUrls(t).length>0?this._startAudioTrack(t,{fromGesture:e}):(((l=this.ctx)==null?void 0:l.state)==="running"?this._startSynthPlayback(t):this._emitChange(),Promise.resolve(!1))}}_startSynthPlayback(t=this.currentTrack){if(this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),!this.enabled||!this.readyToPlay||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const e=()=>{if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const i=t.melody[this.noteStep%t.melody.length];if(i>0&&this.playBellNote(i,t.tempoMs/1e3*1.9,.14),this.noteStep%8===0){const s=Math.floor(this.noteStep%t.melody.length/8);this.playWarmPad(t.chords[s%t.chords.length],t.tempoMs*8/1e3,.045),this.playBellNote(t.bass[s%t.bass.length],t.tempoMs*6/1e3,.075)}t.sleighBell&&this.noteStep%2===0&&this.playSleighShaker(),this.noteStep++};e(),this.musicTimer=globalThis.setInterval(e,t.tempoMs),this._scheduleFireworkPreload(),this._emitChange()}startMusicPlayback(){if(this.stopMusicPlayback(),!this.enabled||!this.readyToPlay||this.suspendedByPage)return;const t=this.currentTrack;if(this._shouldUseAudioTrack(t)){this._startAudioTrack(t);return}this._startSynthPlayback(t)}stopMusicPlayback({resetTime:t=!1}={}){var i,s;this.musicTimer&&(globalThis.clearInterval(this.musicTimer),this.musicTimer=0),this._clearAudioStallTimer();const e=this._trackAudioPlaying;if(this._audioPlaySeq++,this._trackAudioPlaying=!1,this._trackAudioPending=!1,this._trackAudioPendingFromGesture=!1,this._trackAudioPendingPromise=null,this._primingTrackAudio=!1,this._trackAudio&&(e||t))try{(s=(i=this._trackAudio).pause)==null||s.call(i),t&&(this._trackAudio.currentTime=0)}catch{}}playFireworkLaunch({pan:t=0,big:e=!1}={}){var r,o;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=((o=(r=globalThis.performance)==null?void 0:r.now)==null?void 0:o.call(r))??Date.now();if(i-this._lastLiftMs<45)return!1;this._lastLiftMs=i;const s=this._playSample("lift",{pan:t,volume:e?.56:.42,rateMin:.9,rateMax:1.12});return s&&this._duckMusic(2.2),s}playFireworkBurst({pan:t=0,big:e=!1}={}){if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return!1;this._samplesPromise||this.preloadFireworkSamples();const i=e?"burst":"burstSmall",s=e?"burstSmall":"burst";if(this._playSample(i,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})||this._playSample(s,{pan:t,volume:e?.95:.72,rateMin:.88,rateMax:1.1})){if(this._duckMusic(2.6),e||Math.random()<.65){const o=e?"crackle":"crackleSmall",a=e?"crackleSmall":"crackle",l={pan:lh(t+(Math.random()-.5)*.35,-.85,.85),volume:e?.52:.34,rateMin:.92,rateMax:1.08,delay:.14+Math.random()*.12};this._playSample(o,l)||this._playSample(a,l)}return!0}return this.playSfx("firework"),!1}playSfx(t){if(!this.enabled||this.suspendedByPage)return;const e=this.ctx;if(!(!e||e.state!=="running"||!this.sfxGain)){if(t==="flip")this.playBellNote(1046.5,.24,.12,0,this.sfxGain),this.playBellNote(1318.5,.3,.12,.07,this.sfxGain);else if(t==="explode")[659.3,783.99,1046.5,1318.5,2093].forEach((i,s)=>{this.playBellNote(i,.42,.12,s*.055,this.sfxGain)});else if(t==="gather")[1568,1318.5,1046.5,659.3].forEach((i,s)=>{this.playBellNote(i,.38,.12,s*.06,this.sfxGain)});else if(t==="theme")[784,1046.5,1318.5,1568].forEach((i,s)=>{this.playBellNote(i,.35,.11,s*.055,this.sfxGain)});else if(t==="firework"){const i=e.currentTime,s=e.createOscillator();s.type="sine",s.frequency.setValueAtTime(210,i),s.frequency.exponentialRampToValueAtTime(48,i+.22);const r=e.createGain();r.gain.setValueAtTime(.24,i),r.gain.exponentialRampToValueAtTime(1e-4,i+.24),s.connect(r),r.connect(this.sfxGain),s.start(i),s.stop(i+.25),[1568,1975.5,2349.3].forEach((o,a)=>{this.playBellNote(o,.42,.12,.04+a*.055,this.sfxGain)})}}}playFireworkEvent(t,e={}){t==="launch"?this.playFireworkLaunch(e):t==="burst"?this.playFireworkBurst(e):t==="chime"&&this.playSfx("theme")}playSpark(){var i,s;if(!this.enabled||this.suspendedByPage||!this.ctx||this.ctx.state!=="running")return;const t=((s=(i=globalThis.performance)==null?void 0:i.now)==null?void 0:s.call(i))??Date.now();if(t-this.lastSparkMs<75)return;this.lastSparkMs=t;const e=[1046.5,1174.66,1318.51,1567.98,1760];this.playBellNote(e[this.sparkIndex++%e.length],.28,.08,0,this.sfxGain)}_invokeWeChatUnlock(t){var i;const e=globalThis.WeixinJSBridge||((i=globalThis.window)==null?void 0:i.WeixinJSBridge);if(typeof(e==null?void 0:e.invoke)!="function")return!1;try{return e.invoke("getNetworkType",{},t),!0}catch{return!1}}markSceneReady(){var t;this.readyToPlay||(this.readyToPlay=!0,!(!this.enabled||this.suspendedByPage)&&(this._invokeWeChatUnlock(()=>{var e;this.enabled&&!this.suspendedByPage&&(!this.isPlaying||((e=this.ctx)==null?void 0:e.state)!=="running")&&this.unlock({fromGesture:!0})}),(!this.isPlaying||((t=this.ctx)==null?void 0:t.state)!=="running")&&this.unlock({fromGesture:!1})))}async unlock({fromGesture:t=!0}={}){var a,l;if(!this.enabled||this.suspendedByPage)return!1;if(this.isPlaying&&((a=this.ctx)==null?void 0:a.state)==="running")return!0;const e=this.currentTrack,i=this._shouldUseAudioTrack(e);let s=null;i&&(!this._trackAudioPlaying||((l=this._trackAudio)==null?void 0:l.paused)===!0)&&(this.readyToPlay?s=this._startAudioTrack(e,{fromGesture:t}):t&&this._primeTrackAudio(e));const r=this._isIOS();if(r&&!t&&!this.ctx)return s&&await s,this.isPlaying;this._configureAudioSession();const o=this.ensureAudio();if(r&&t&&o&&o.state!=="running"&&this._primeIOSAudio(o,{skipHtmlAudio:i}),o&&o.state!=="running"&&o.state!=="closed"&&typeof o.resume=="function")try{await o.resume()}catch{}return s&&await s,!this.enabled||this.suspendedByPage?!1:(this.readyToPlay&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?s||await this._startAudioTrack(this.currentTrack):(o==null?void 0:o.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.isPlaying)}async nextTrack(){var t;return this.currentTrackIdx=(this.currentTrackIdx+1)%ah.length,this.noteStep=0,this.enabled=!0,this.readyToPlay=!0,this.stopMusicPlayback({resetTime:!0}),await this.unlock({fromGesture:!0}),this.enabled&&!this.musicTimer&&!this._trackAudioPlaying&&(this._shouldUseAudioTrack(this.currentTrack)?await this._startAudioTrack(this.currentTrack):((t=this.ctx)==null?void 0:t.state)==="running"&&this._startSynthPlayback(this.currentTrack)),this._emitChange(),this.currentTrack}async toggle(){return this.isPlaying?(this.enabled=!1,this.stopMusicPlayback(),this._emitChange(),!1):(this.enabled=!0,this.readyToPlay=!0,await this.unlock({fromGesture:!0}),this.isPlaying)}async setPageHidden(t){var e,i;if(this.suspendedByPage=!!t,this.suspendedByPage){if(this.stopMusicPlayback(),((e=this.ctx)==null?void 0:e.state)==="running"&&typeof this.ctx.suspend=="function")try{await this.ctx.suspend()}catch{}this._emitChange();return}if(this.enabled){if(this._configureAudioSession(),this.ctx&&this.ctx.state!=="running"&&this.ctx.state!=="closed"&&typeof this.ctx.resume=="function")try{await this.ctx.resume()}catch{}this.readyToPlay&&(this._shouldUseAudioTrack(this.currentTrack)||((i=this.ctx)==null?void 0:i.state)==="running")&&this.startMusicPlayback()}this._emitChange()}dispose(){if(this._fireworksDuckActive=!1,this.stopMusicPlayback({resetTime:!0}),this._trackAudio=null,this._trackAudioUrl="",this._trackAudioBound=!1,this._primingTrackAudio=!1,this._reusedDomAudio=!1,this._iosHtmlAudio=null,globalThis.clearTimeout(this._preloadTimer),this._preloadTimer=0,globalThis.clearTimeout(this._duckRestoreTimer),this.ctx&&typeof this.ctx.close=="function")try{this.ctx.close()}catch{}this.ctx=null}}const aE="galaxy_ny2027_jiangnan_v5",lE=document.getElementById("scene"),Tu=document.getElementById("webgl-error"),i2=document.getElementById("webgl-error-title"),s2=document.getElementById("webgl-error-text"),r2=new URL(location.href).searchParams,Au=r2.get("s");let di;function cE(){const n=r2.get("style");if(n)return zi(n).id;try{const t=localStorage.getItem(aE);if(t&&Ls[t])return t}catch{}return to}function o2(n){var i,s;if(s2.textContent=n,Tu.classList.remove("hidden"),Au===null)return;const t=document.getElementById("share-fallback");t.classList.remove("hidden");const e=document.createElement("a");if(e.href=Od(),e.className="tool-btn",e.textContent="定制我的迎新星河",i2.textContent=(di==null?void 0:di.greeting)||"无法打开新年星河分享",t.replaceChildren(),di){const r=document.createElement("p");r.textContent=[(i=di.blessing)==null?void 0:i.to,...((s=di.blessing)==null?void 0:s.lines)||[]].filter(Boolean).join(`
`);const o=document.createElement("div");o.className="photo-grid";for(const a of di.photos){const l=document.createElement("a");l.className="photo-thumb-card",l.href=a.url;const c=document.createElement("img");c.src=a.url,c.alt="查看分享照片",c.loading="lazy",l.append(c),o.append(l)}t.append(r,o)}t.append(e)}async function hE(){var c;const n=new oE({deferStart:!0}),t=h=>{var u,d;(d=(u=h.target)==null?void 0:u.closest)!=null&&d.call(u,"#btn-sound, #btn-music-next")||n.unlock({fromGesture:!0})};for(const h of["touchend","click","keydown"])window.addEventListener(h,t,{capture:!0,passive:!0});const e=()=>{var h;n.readyToPlay&&(typeof((h=window.WeixinJSBridge)==null?void 0:h.invoke)=="function"?window.WeixinJSBridge.invoke("getNetworkType",{},()=>n.unlock({fromGesture:!0})):n.unlock({fromGesture:!0}))};typeof((c=window.WeixinJSBridge)==null?void 0:c.invoke)!="function"&&document.addEventListener("WeixinJSBridgeReady",e,{once:!0}),document.addEventListener("visibilitychange",()=>n.setPageHidden(document.hidden)),Au!==null&&(i2.textContent="正在打开 2027 新年星河分享",s2.textContent="正在读取照片和元旦祝福…",Tu.classList.remove("hidden"),di=await lb(Au),Tu.classList.add("hidden"));let i=null,s;const r=()=>s==null?void 0:s.setPlaying(!a.introCompleted||!!(i!=null&&i.openingPlaying)||a.photoFireworks.playing),o=di?null:new ib,a=new QS(lE,{sceneStyle:cE(),onStatus:h=>i==null?void 0:i.updateStatus(h),onError:h=>o2(h),onSpark:()=>{var h;return n.playSpark((((h=a._ndc)==null?void 0:h.x)||0)*.65)},onFireworkSound:(h,u)=>n.playFireworkEvent(h,u),onFirstFrame:()=>{n.markSceneReady(),setTimeout(()=>{n.isPendingUnlock&&(i==null||i.showAutoplayHint())},450)},onIntroStart:()=>{document.body.classList.add("intro-pending"),i==null||i.cancelIntroPoetry(),r()},onIntroReveal:()=>document.body.classList.remove("intro-pending"),onIntroComplete:()=>{i==null||i.playIntroPoetry(),r(),l.schedulePreload()},onFocusChange:h=>{i==null||i.syncModeUI(),h&&n.playSfx("flip")},onReticleUpdate:h=>i==null?void 0:i.updateReticle(h),onCanvasTap:()=>s==null?void 0:s.toggleControls(),onPhotoFireworksChange:(h,u)=>{i==null||i.syncPhotoFireworksUI(h,u),r()},playFireworksWithoutPhotos:h=>i.playFireworksWithoutPhotos(h)}),l=new tb({video:document.getElementById("webcam-video"),previewCanvas:document.getElementById("webcam-canvas"),onStateChange:h=>i==null?void 0:i.handleCamState(h),onGestureLabel:(h,u)=>i==null?void 0:i.handleGestureLabel(h,u),onFireworksGesture:()=>i==null?void 0:i.startFireworks(),onModeCommand:h=>{a.photoFireworks.playing||h==="SCATTER"&&a.mode==="FOCUS"||a.mode!==h&&(a.setMode(h),i==null||i.syncModeUI(),n.playSfx(h==="SCATTER"?"explode":"gather"))},hasPhotos:()=>a.photoWall.hasVisiblePhotos()&&(a.mode==="SCATTER"||a.mode==="FOCUS"),onPinchGrab:(h,u)=>{a.grabNearestPhoto(h,u,!0)},onPinchRelease:()=>a.releasePinchedPhoto(),onPinchSpark:(h,u)=>{a.triggerSparkAtNDC(h,u)},onFrame:(h,u)=>{a.applyHandInput(h,u)}});i=new eE({experience:a,handController:l,photoStore:o,sharedTree:di,sound:n,onOpeningPlaybackChange:r}),s=$S(document.getElementById("btn-landscape"),document.getElementById("btn-toolbar-landscape"),a.mobile,()=>i.setToolbarHidden(!0)),r(),i.updateStatus({count:a.treeParticles.particleCount,mode:a.mode,theme:a.targetTheme.name,sceneStyle:a.sceneStyle.name})}hE().catch(n=>{console.error(n),o2((n==null?void 0:n.message)||"初始化 WebGL 渲染环境失败，请检查浏览器硬件加速设置。")});
