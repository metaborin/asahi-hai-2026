/*! Three.js
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var hd=0,Fl=1,ud=2;var Bl=1,Ba=2,Tn=3,mn=0,Et=1,At=2,zn=0,Si=1,Ol=2,Wl=3,zl=4,fd=5,ri=100,pd=101,md=102,gd=103,_d=104,xd=200,vd=201,yd=202,Md=203,oa=204,la=205,wd=206,bd=207,Sd=208,Td=209,Ed=210,Ad=211,Cd=212,Rd=213,Id=214,Oa=0,Wa=1,za=2,Ti=3,Va=4,Ha=5,Ga=6,Xa=7,qa=0,Pd=1,kd=2,Vn=0,Dd=1,Ld=2,Ud=3,Nd=4,Fd=5,Bd=6,Od=7;var Vl=300,Ri=301,Ii=302,Ya=303,Ja=304,wr=306,as=1e3,si=1001,ca=1002,Xt=1003,Wd=1004;var br=1005;var gn=1006,Za=1007;var hi=1008;var xn=1009,Hl=1010,Gl=1011,gs=1012,$a=1013,ui=1014,vn=1015,_s=1016,ja=1017,Ka=1018,xs=1020,Xl=35902,ql=35899,Yl=1021,Jl=1022,ln=1023,os=1026,vs=1027,Qa=1028,eo=1029,Zl=1030,to=1031;var no=1033,Sr=33776,Tr=33777,Er=33778,Ar=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,ho=37808,uo=37809,fo=37810,po=37811,mo=37812,go=37813,_o=37814,xo=37815,vo=37816,yo=37817,Mo=37818,wo=37819,bo=37820,So=37821,To=36492,Eo=36494,Ao=36495,Co=36283,Ro=36284,Io=36285,Po=36286;var js=2300,da=2301,aa=2302,Rl=2400,Il=2401,Pl=2402;var zd=3200,Vd=3201;var ko=0,Hd=1,Hn="",Tt="srgb",Ei="srgb-linear",Ks="linear",Qe="srgb";var bi=7680;var kl=519,Gd=512,Xd=513,qd=514,$l=515,Yd=516,Jd=517,Zd=518,$d=519,Dl=35044;var jl="300 es",pn=2e3,Qs=2001;var Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nl=Math.PI/180,ha=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function Ge(i,e,t){return Math.max(e,Math.min(t,i))}function Mu(i,e){return(i%e+e)%e}function il(i,e,t){return(1-t)*i+t*e}function Vs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ee=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},an=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=m,e[t+3]=y;return}if(h!==y||c!==u||l!==f||d!==m){let _=1-o,p=c*u+l*f+d*m+h*y,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let T=Math.sqrt(v),E=Math.atan2(T,p*S);_=Math.sin(_*E)/T,o=Math.sin(o*E)/T}let g=o*S;if(c=c*_+u*g,l=l*_+f*g,d=d*_+m*g,h=h*_+y*g,_===1-o){let T=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=T,l*=T,d*=T,h*=T}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=r[a],u=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+d*h+c*f-l*u,e[t+1]=c*m+d*u+l*h-o*f,e[t+2]=l*m+d*f+o*u-c*h,e[t+3]=d*m-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),d=o(s/2),h=o(r/2),u=c(n/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"YXZ":this._x=u*d*h+l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"ZXY":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h-u*f*m;break;case"ZYX":this._x=u*d*h-l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h+u*f*m;break;case"YZX":this._x=u*d*h+l*f*m,this._y=l*f*h+u*d*m,this._z=l*d*m-u*f*h,this._w=l*d*h-u*f*m;break;case"XZY":this._x=u*d*h-l*f*m,this._y=l*f*h-u*d*m,this._z=l*d*m+u*f*h,this._w=l*d*h+u*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+d)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=n*d+a*o+s*l-r*c,this._y=s*d+a*c+r*o-n*l,this._z=r*d+a*l+n*c-s*o,this._w=a*d-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,u=Math.sin(t*d)/l;return this._w=a*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Hc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Hc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*d,this.y=n+c*d+o*l-r*h,this.z=s+c*h+r*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sl.copy(this).projectOnVector(e),this.sub(sl)}reflect(e){return this.sub(sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ge(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sl=new U,Hc=new an,Oe=class i{constructor(e,t,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],m=n[8],y=s[0],_=s[3],p=s[6],S=s[1],v=s[4],g=s[7],T=s[2],E=s[5],A=s[8];return r[0]=a*y+o*S+c*T,r[3]=a*_+o*v+c*E,r[6]=a*p+o*g+c*A,r[1]=l*y+d*S+h*T,r[4]=l*_+d*v+h*E,r[7]=l*p+d*g+h*A,r[2]=u*y+f*S+m*T,r[5]=u*_+f*v+m*E,r[8]=u*p+f*g+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-n*r*d+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*r,f=l*r-a*c,m=t*h+n*u+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=h*y,e[1]=(s*l-d*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(d*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rl.makeScale(e,t)),this}rotate(e){return this.premultiply(rl.makeRotation(-e)),this}translate(e,t){return this.premultiply(rl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},rl=new Oe;function Kl(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jd(){let i=er("canvas");return i.style.display="block",i}var Gc={};function ls(i){i in Gc||(Gc[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Xc=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wu(){let i={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qe&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qe&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hn?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ls("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ei]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:Qe,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var Ye=wu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var qi,ua=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{qi===void 0&&(qi=er("canvas")),qi.width=e.width,qi.height=e.height;let s=qi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=qi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bu=0,cs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(al(s[a].image)):r.push(al(s[a]))}else r=al(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function al(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ua.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Su=0,ol=new U,Ot=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=gn,a=hi,o=ln,c=xn,l=i.DEFAULT_ANISOTROPY,d=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Su++}),this.uuid=Cr(),this.name="",this.source=new cs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ol).x}get height(){return this.source.getSize(ol).y}get depth(){return this.source.getSize(ol).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case as:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case as:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Vl;Ot.DEFAULT_ANISOTROPY=1;var ut=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],m=c[9],y=c[2],_=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-y)<.01&&Math.abs(m-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+y)<.1&&Math.abs(m+_)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,g=(f+1)/2,T=(p+1)/2,E=(d+u)/4,A=(h+y)/4,I=(m+_)/4;return v>g&&v>T?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=E/n,r=A/n):g>T?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=E/s,r=I/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((_-m)*(_-m)+(h-y)*(h-y)+(u-d)*(u-d));return Math.abs(S)<.001&&(S=1),this.x=(_-m)/S,this.y=(h-y)/S,this.z=(u-d)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new Ot(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new cs(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends fa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var pa=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(e.matrixWorld),this.expandByPoint(hn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wr.copy(n.boundingBox)),Wr.applyMatrix4(e.matrixWorld),this.union(Wr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hn),hn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hs),zr.subVectors(this.max,Hs),Yi.subVectors(e.a,Hs),Ji.subVectors(e.b,Hs),Zi.subVectors(e.c,Hs),jn.subVectors(Ji,Yi),Kn.subVectors(Zi,Ji),vi.subVectors(Yi,Zi);let t=[0,-jn.z,jn.y,0,-Kn.z,Kn.y,0,-vi.z,vi.y,jn.z,0,-jn.x,Kn.z,0,-Kn.x,vi.z,0,-vi.x,-jn.y,jn.x,0,-Kn.y,Kn.x,0,-vi.y,vi.x,0];return!ll(t,Yi,Ji,Zi,zr)||(t=[1,0,0,0,1,0,0,0,1],!ll(t,Yi,Ji,Zi,zr))?!1:(Vr.crossVectors(jn,Kn),t=[Vr.x,Vr.y,Vr.z],ll(t,Yi,Ji,Zi,zr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(In),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},In=[new U,new U,new U,new U,new U,new U,new U,new U],hn=new U,Wr=new Sn,Yi=new U,Ji=new U,Zi=new U,jn=new U,Kn=new U,vi=new U,Hs=new U,zr=new U,Vr=new U,yi=new U;function ll(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),d=n.dot(yi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}var Tu=new Sn,Gs=new U,cl=new U,ai=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(cl)),this.expandByPoint(Gs.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pn=new U,dl=new U,Hr=new U,Qn=new U,hl=new U,Gr=new U,ul=new U,ma=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pn.copy(this.origin).addScaledVector(this.direction,t),Pn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dl.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(dl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Qn.dot(this.direction),c=-Qn.dot(Hr),l=Qn.lengthSq(),d=Math.abs(1-a*a),h,u,f,m;if(d>0)if(h=a*c-o,u=a*o-c,m=r*d,h>=0)if(u>=-m)if(u<=m){let y=1/d;h*=y,u*=y,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-m?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l):u<=m?(h=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+u*(u+2*c)+l);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(dl).addScaledVector(Hr,u),f}intersectSphere(e,t){Pn.subVectors(e.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Pn)!==null}intersectTriangle(e,t,n,s,r){hl.subVectors(t,e),Gr.subVectors(n,e),ul.crossVectors(hl,Gr);let a=this.direction.dot(ul),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);let c=o*this.direction.dot(Gr.crossVectors(Qn,Gr));if(c<0)return null;let l=o*this.direction.dot(hl.cross(Qn));if(l<0||c+l>a)return null;let d=-o*Qn.dot(ul);return d<0?null:this.at(d/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class i{constructor(e,t,n,s,r,a,o,c,l,d,h,u,f,m,y,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,d,h,u,f,m,y,_)}set(e,t,n,s,r,a,o,c,l,d,h,u,f,m,y,_){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=m,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/$i.setFromMatrixColumn(e,0).length(),r=1/$i.setFromMatrixColumn(e,1).length(),a=1/$i.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let u=a*d,f=a*h,m=o*d,y=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+m*l,t[5]=u-y*l,t[9]=-o*c,t[2]=y-u*l,t[6]=m+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*d,f=c*h,m=l*d,y=l*h;t[0]=u+y*o,t[4]=m*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-m,t[6]=y+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*d,f=c*h,m=l*d,y=l*h;t[0]=u-y*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*d,t[9]=y-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*d,f=a*h,m=o*d,y=o*h;t[0]=c*d,t[4]=m*l-f,t[8]=u*l+y,t[1]=c*h,t[5]=y*l+u,t[9]=f*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*d,t[4]=y-u*h,t[8]=m*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+m,t[10]=u-y*h}else if(e.order==="XZY"){let u=a*c,f=a*l,m=o*c,y=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+y,t[5]=a*d,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*d,t[10]=y*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eu,e,Au)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ei.crossVectors(n,$t),ei.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ei.crossVectors(n,$t)),ei.normalize(),Xr.crossVectors($t,ei),s[0]=ei.x,s[4]=Xr.x,s[8]=$t.x,s[1]=ei.y,s[5]=Xr.y,s[9]=$t.y,s[2]=ei.z,s[6]=Xr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],m=n[2],y=n[6],_=n[10],p=n[14],S=n[3],v=n[7],g=n[11],T=n[15],E=s[0],A=s[4],I=s[8],w=s[12],x=s[1],R=s[5],P=s[9],D=s[13],N=s[2],X=s[6],G=s[10],j=s[14],V=s[3],ee=s[7],oe=s[11],ve=s[15];return r[0]=a*E+o*x+c*N+l*V,r[4]=a*A+o*R+c*X+l*ee,r[8]=a*I+o*P+c*G+l*oe,r[12]=a*w+o*D+c*j+l*ve,r[1]=d*E+h*x+u*N+f*V,r[5]=d*A+h*R+u*X+f*ee,r[9]=d*I+h*P+u*G+f*oe,r[13]=d*w+h*D+u*j+f*ve,r[2]=m*E+y*x+_*N+p*V,r[6]=m*A+y*R+_*X+p*ee,r[10]=m*I+y*P+_*G+p*oe,r[14]=m*w+y*D+_*j+p*ve,r[3]=S*E+v*x+g*N+T*V,r[7]=S*A+v*R+g*X+T*ee,r[11]=S*I+v*P+g*G+T*oe,r[15]=S*w+v*D+g*j+T*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],m=e[3],y=e[7],_=e[11],p=e[15];return m*(+r*c*h-s*l*h-r*o*u+n*l*u+s*o*f-n*c*f)+y*(+t*c*f-t*l*u+r*a*u-s*a*f+s*l*d-r*c*d)+_*(+t*l*h-t*o*f-r*a*h+n*a*f+r*o*d-n*l*d)+p*(-s*o*d-t*c*h+t*o*u+s*a*h-n*a*u+n*c*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],m=e[12],y=e[13],_=e[14],p=e[15],S=h*_*l-y*u*l+y*c*f-o*_*f-h*c*p+o*u*p,v=m*u*l-d*_*l-m*c*f+a*_*f+d*c*p-a*u*p,g=d*y*l-m*h*l+m*o*f-a*y*f-d*o*p+a*h*p,T=m*h*c-d*y*c-m*o*u+a*y*u+d*o*_-a*h*_,E=t*S+n*v+s*g+r*T;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=S*A,e[1]=(y*u*r-h*_*r-y*s*f+n*_*f+h*s*p-n*u*p)*A,e[2]=(o*_*r-y*c*r+y*s*l-n*_*l-o*s*p+n*c*p)*A,e[3]=(h*c*r-o*u*r-h*s*l+n*u*l+o*s*f-n*c*f)*A,e[4]=v*A,e[5]=(d*_*r-m*u*r+m*s*f-t*_*f-d*s*p+t*u*p)*A,e[6]=(m*c*r-a*_*r-m*s*l+t*_*l+a*s*p-t*c*p)*A,e[7]=(a*u*r-d*c*r+d*s*l-t*u*l-a*s*f+t*c*f)*A,e[8]=g*A,e[9]=(m*h*r-d*y*r-m*n*f+t*y*f+d*n*p-t*h*p)*A,e[10]=(a*y*r-m*o*r+m*n*l-t*y*l-a*n*p+t*o*p)*A,e[11]=(d*o*r-a*h*r-d*n*l+t*h*l+a*n*f-t*o*f)*A,e[12]=T*A,e[13]=(d*y*s-m*h*s+m*n*u-t*y*u-d*n*_+t*h*_)*A,e[14]=(m*o*s-a*y*s-m*n*c+t*y*c+a*n*_-t*o*_)*A,e[15]=(a*h*s-d*o*s+d*n*c-t*h*c-a*n*u+t*o*u)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,d=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,d*o+n,d*c-s*a,0,l*c-s*o,d*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,d=a+a,h=o+o,u=r*l,f=r*d,m=r*h,y=a*d,_=a*h,p=o*h,S=c*l,v=c*d,g=c*h,T=n.x,E=n.y,A=n.z;return s[0]=(1-(y+p))*T,s[1]=(f+g)*T,s[2]=(m-v)*T,s[3]=0,s[4]=(f-g)*E,s[5]=(1-(u+p))*E,s[6]=(_+S)*E,s[7]=0,s[8]=(m+v)*A,s[9]=(_-S)*A,s[10]=(1-(u+y))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=$i.set(s[0],s[1],s[2]).length(),a=$i.set(s[4],s[5],s[6]).length(),o=$i.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],un.copy(this);let l=1/r,d=1/a,h=1/o;return un.elements[0]*=l,un.elements[1]*=l,un.elements[2]*=l,un.elements[4]*=d,un.elements[5]*=d,un.elements[6]*=d,un.elements[8]*=h,un.elements[9]*=h,un.elements[10]*=h,t.setFromRotationMatrix(un),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=pn,c=!1){let l=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,y;if(c)m=r/(a-r),y=a*r/(a-r);else if(o===pn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Qs)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,c=!1){let l=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),m,y;if(c)m=1/(a-r),y=a/(a-r);else if(o===pn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Qs)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},$i=new U,un=new et,Eu=new U(0,0,0),Au=new U(1,1,1),ei=new U,Xr=new U,$t=new U,Yc=new et,Jc=new an,qt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Yc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jc.setFromEuler(this),this.setFromQuaternion(Jc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qt.DEFAULT_ORDER="XYZ";var nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Cu=0,Zc=new U,ji=new an,kn=new et,qr=new U,Xs=new U,Ru=new U,Iu=new an,$c=new U(1,0,0),jc=new U(0,1,0),Kc=new U(0,0,1),Qc={type:"added"},Pu={type:"removed"},Ki={type:"childadded",child:null},fl={type:"childremoved",child:null},St=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new qt,n=new an,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new et},normalMatrix:{value:new Oe}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis($c,e)}rotateY(e){return this.rotateOnAxis(jc,e)}rotateZ(e){return this.rotateOnAxis(Kc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($c,e)}translateY(e){return this.translateOnAxis(jc,e)}translateZ(e){return this.translateOnAxis(Kc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qr.copy(e):qr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Xs,qr,this.up):kn.lookAt(qr,Xs,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(kn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Pu),fl.child=e,this.dispatchEvent(fl),fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qc),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,e,Ru),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};St.DEFAULT_UP=new U(0,1,0);St.DEFAULT_MATRIX_AUTO_UPDATE=!0;St.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new U,Dn=new U,pl=new U,Ln=new U,Qi=new U,es=new U,ed=new U,ml=new U,gl=new U,_l=new U,xl=new ut,vl=new ut,yl=new ut,ii=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Dn.subVectors(n,t),pl.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Dn),c=fn.dot(pl),l=Dn.dot(Dn),d=Dn.dot(pl),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,f=(l*c-o*d)*u,m=(a*d-o*c)*u;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(o,Ln.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return xl.setScalar(0),vl.setScalar(0),yl.setScalar(0),xl.fromBufferAttribute(e,t),vl.fromBufferAttribute(e,n),yl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xl,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(yl,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Dn.subVectors(e,t),fn.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),fn.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),es.subVectors(r,n),ml.subVectors(e,n);let c=Qi.dot(ml),l=es.dot(ml);if(c<=0&&l<=0)return t.copy(n);gl.subVectors(e,s);let d=Qi.dot(gl),h=es.dot(gl);if(d>=0&&h<=d)return t.copy(s);let u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Qi,a);_l.subVectors(e,r);let f=Qi.dot(_l),m=es.dot(_l);if(m>=0&&f<=m)return t.copy(r);let y=f*l-c*m;if(y<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(es,o);let _=d*m-f*h;if(_<=0&&h-d>=0&&f-m>=0)return ed.subVectors(r,s),o=(h-d)/(h-d+(f-m)),t.copy(s).addScaledVector(ed,o);let p=1/(_+y+u);return a=y*p,o=u*p,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Ml(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ye.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ye.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ye.workingColorSpace){if(e=Mu(e,1),t=Ge(t,0,1),n=Ge(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ml(a,r,e+1/3),this.g=Ml(a,r,e),this.b=Ml(a,r,e-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Ye.workingToColorSpace(It.copy(this),e),Math.round(Ge(It.r*255,0,255))*65536+Math.round(Ge(It.g*255,0,255))*256+Math.round(Ge(It.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ye.workingColorSpace){Ye.workingToColorSpace(It.copy(this),t);let n=It.r,s=It.g,r=It.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,d=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=Ye.workingColorSpace){return Ye.workingToColorSpace(It.copy(this),t),e.r=It.r,e.g=It.g,e.b=It.b,e}getStyle(e=Tt){Ye.workingToColorSpace(It.copy(this),e);let t=It.r,n=It.g,s=It.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Yr);let n=il(ti.h,Yr.h,t),s=il(ti.s,Yr.s,t),r=il(ti.l,Yr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},It=new Re;Re.NAMES=Qd;var ku=0,Bn=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Si,this.side=mn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oa,this.blendDst=la,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=Ti,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Si&&(n.blending=this.blending),this.side!==mn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oa&&(n.blendSrc=this.blendSrc),this.blendDst!==la&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ti&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==kl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},On=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xt=new U,Jr=new Ee,Du=0,bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Du++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Jr.fromBufferAttribute(this,t),Jr.applyMatrix3(e),this.setXY(t,Jr.x,Jr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix3(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyMatrix4(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.applyNormalMatrix(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xt.fromBufferAttribute(this,t),xt.transformDirection(e),this.setXYZ(t,xt.x,xt.y,xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Vs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Vs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Vs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Vs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Vs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dl&&(e.usage=this.usage),e}};var ir=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Je=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Lu=0,rn=new et,wl=new St,ts=new U,jt=new Sn,qs=new Sn,wt=new U,vt=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kl(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return wl.lookAt(e),wl.updateMatrix(),this.applyMatrix4(wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];jt.setFromBufferAttribute(r),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,jt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,jt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(jt.min),this.boundingBox.expandByPoint(jt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(jt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];qs.setFromBufferAttribute(o),this.morphTargetsRelative?(wt.addVectors(jt.min,qs.min),jt.expandByPoint(wt),wt.addVectors(jt.max,qs.max),jt.expandByPoint(wt)):(jt.expandByPoint(qs.min),jt.expandByPoint(qs.max))}jt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)wt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(wt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)wt.fromBufferAttribute(o,l),c&&(ts.fromBufferAttribute(e,l),wt.add(ts)),s=Math.max(s,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bt(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new U,c[I]=new U;let l=new U,d=new U,h=new U,u=new Ee,f=new Ee,m=new Ee,y=new U,_=new U;function p(I,w,x){l.fromBufferAttribute(n,I),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,x),u.fromBufferAttribute(r,I),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),d.sub(l),h.sub(l),f.sub(u),m.sub(u);let R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(y.copy(d).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),_.copy(h).multiplyScalar(f.x).addScaledVector(d,-m.x).multiplyScalar(R),o[I].add(y),o[w].add(y),o[x].add(y),c[I].add(_),c[w].add(_),c[x].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,w=S.length;I<w;++I){let x=S[I],R=x.start,P=x.count;for(let D=R,N=R+P;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let v=new U,g=new U,T=new U,E=new U;function A(I){T.fromBufferAttribute(s,I),E.copy(T);let w=o[I];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),g.crossVectors(E,w);let R=g.dot(c[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,R)}for(let I=0,w=S.length;I<w;++I){let x=S[I],R=x.start,P=x.count;for(let D=R,N=R+P;D<N;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,c=new U,l=new U,d=new U,h=new U;if(e)for(let u=0,f=e.count;u<f;u+=3){let m=e.getX(u+0),y=e.getX(u+1),_=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,_),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,_),o.add(d),c.add(d),l.add(d),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(o,c){let l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d),f=0,m=0;for(let y=0,_=c.length;y<_;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*d;for(let p=0;p<d;p++)u[m++]=l[f++]}return new bt(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let d=0,h=l.length;d<h;d++){let u=l[d],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){let f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(t))}let r=e.morphAttributes;for(let l in r){let d=[],h=r[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,d=a.length;l<d;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},td=new et,Mi=new ma,Zr=new ai,nd=new U,$r=new U,jr=new U,Kr=new U,bl=new U,Qr=new U,id=new U,ea=new U,kt=class extends St{constructor(e=new vt,t=new On){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=o[c],h=r[c];d!==0&&(bl.fromBufferAttribute(h,e),a?Qr.addScaledVector(bl,d):Qr.addScaledVector(bl.sub(t),d))}t.add(Qr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(r),Mi.copy(e.ray).recast(e.near),!(Zr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Zr,nd)===null||Mi.origin.distanceToSquared(nd)>(e.far-e.near)**2))&&(td.copy(r).invert(),Mi.copy(e.ray).applyMatrix4(td),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let _=u[m],p=a[_.materialIndex],S=Math.max(_.start,f.start),v=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let g=S,T=v;g<T;g+=3){let E=o.getX(g),A=o.getX(g+1),I=o.getX(g+2);s=ta(this,p,e,n,l,d,h,E,A,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let _=m,p=y;_<p;_+=3){let S=o.getX(_),v=o.getX(_+1),g=o.getX(_+2);s=ta(this,a,e,n,l,d,h,S,v,g),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,y=u.length;m<y;m++){let _=u[m],p=a[_.materialIndex],S=Math.max(_.start,f.start),v=Math.min(c.count,Math.min(_.start+_.count,f.start+f.count));for(let g=S,T=v;g<T;g+=3){let E=g,A=g+1,I=g+2;s=ta(this,p,e,n,l,d,h,E,A,I),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=_.materialIndex,t.push(s))}}else{let m=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let _=m,p=y;_<p;_+=3){let S=_,v=_+1,g=_+2;s=ta(this,a,e,n,l,d,h,S,v,g),s&&(s.faceIndex=Math.floor(_/3),t.push(s))}}}};function Uu(i,e,t,n,s,r,a,o){let c;if(e.side===Et?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===mn,o),c===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(ea);return l<t.near||l>t.far?null:{distance:l,point:ea.clone(),object:i}}function ta(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,$r),i.getVertexPosition(c,jr),i.getVertexPosition(l,Kr);let d=Uu(i,e,t,n,$r,jr,Kr,id);if(d){let h=new U;ii.getBarycoord(id,$r,jr,Kr,h),s&&(d.uv=ii.getInterpolatedAttribute(s,o,c,l,h,new Ee)),r&&(d.uv1=ii.getInterpolatedAttribute(r,o,c,l,h,new Ee)),a&&(d.normal=ii.getInterpolatedAttribute(a,o,c,l,h,new U),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new U,materialIndex:0};ii.getNormal($r,jr,Kr,u.normal),d.face=u,d.barycoord=h}return d}var oi=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],d=[],h=[],u=0,f=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(h,2));function m(y,_,p,S,v,g,T,E,A,I,w){let x=g/A,R=T/I,P=g/2,D=T/2,N=E/2,X=A+1,G=I+1,j=0,V=0,ee=new U;for(let oe=0;oe<G;oe++){let ve=oe*R-D;for(let Se=0;Se<X;Se++){let Ne=Se*x-P;ee[y]=Ne*S,ee[_]=ve*v,ee[p]=N,l.push(ee.x,ee.y,ee.z),ee[y]=0,ee[_]=0,ee[p]=E>0?1:-1,d.push(ee.x,ee.y,ee.z),h.push(Se/A),h.push(1-oe/I),j+=1}}for(let oe=0;oe<I;oe++)for(let ve=0;ve<A;ve++){let Se=u+ve+X*oe,Ne=u+ve+X*(oe+1),qe=u+(ve+1)+X*(oe+1),ze=u+(ve+1)+X*oe;c.push(Se,Ne,ze),c.push(Ne,qe,ze),V+=6}o.addGroup(f,V,w),f+=V,u+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Pi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Lt(i){let e={};for(let t=0;t<i.length;t++){let n=Pi(i[t]);for(let s in n)e[s]=n[s]}return e}function Nu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ql(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ye.workingColorSpace}var eh={clone:Pi,merge:Lt},Fu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fu,this.fragmentShader=Bu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pi(e.uniforms),this.uniformsGroups=Nu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},rr=class extends St{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new U,sd=new Ee,rd=new Ee,Pt=class extends rr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ha*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,sd,rd),t.subVectors(rd,sd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,is=1,ga=class extends St{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pt(ns,is,e,t);s.layers=this.layers,this.add(s);let r=new Pt(ns,is,e,t);r.layers=this.layers,this.add(r);let a=new Pt(ns,is,e,t);a.layers=this.layers,this.add(a);let o=new Pt(ns,is,e,t);o.layers=this.layers,this.add(o);let c=new Pt(ns,is,e,t);c.layers=this.layers,this.add(c);let l=new Pt(ns,is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ar=class extends Ot{constructor(e=[],t=Ri,n,s,r,a,o,c,l,d){super(e,t,n,s,r,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_a=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ar(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Pi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Et,blending:zn});r.uniforms.tEquirect.value=t;let a=new kt(s,r),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=gn),new ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Un=class extends St{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ou={type:"move"},ds=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let _=t.getJointPose(y,n),p=this._getHandJoint(l,y);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&u>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ou)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},or=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Re(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lr=class extends St{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qt,this.environmentIntensity=1,this.environmentRotation=new qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var xa=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Xt,d=Xt,h,u){super(null,a,o,c,l,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ss=new et,ad=new et,na=[],od=new Sn,Wu=new et,Ys=new kt,Js=new ai,li=class extends kt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),od.copy(e.boundingBox).applyMatrix4(ss),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ss),Js.copy(e.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),e.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ss),ad.multiplyMatrices(n,ss),Ys.matrixWorld=ad,Ys.raycast(e,na);for(let a=0,o=na.length;a<o;a++){let c=na[a];c.instanceId=r,c.object=this,t.push(c)}na.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new xa(new Float32Array(s*this.count),s,this.count,Qa,vn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sl=new U,zu=new U,Vu=new Oe,wn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Sl.subVectors(n,t).cross(zu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vu.getNormalMatrix(e),s=this.coplanarPoint(Sl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new ai,Hu=new Ee(.5,.5),ia=new U,us=class{constructor(e=new wn,t=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],d=r[4],h=r[5],u=r[6],f=r[7],m=r[8],y=r[9],_=r[10],p=r[11],S=r[12],v=r[13],g=r[14],T=r[15];if(s[0].setComponents(l-a,f-d,p-m,T-S).normalize(),s[1].setComponents(l+a,f+d,p+m,T+S).normalize(),s[2].setComponents(l+o,f+h,p+y,T+v).normalize(),s[3].setComponents(l-o,f-h,p-y,T-v).normalize(),n)s[4].setComponents(c,u,_,g).normalize(),s[5].setComponents(l-c,f-u,p-_,T-g).normalize();else if(s[4].setComponents(l-c,f-u,p-_,T-g).normalize(),t===pn)s[5].setComponents(l+c,f+u,p+_,T+g).normalize();else if(t===Qs)s[5].setComponents(c,u,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);let t=Hu.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ia.x=s.normal.x>0?e.max.x:e.min.x,ia.y=s.normal.y>0?e.max.y:e.min.y,ia.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var cr=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},dr=class extends Ot{constructor(e,t,n=ui,s,r,a,o=Xt,c=Xt,l,d=os,h=1){if(d!==os&&d!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:h};super(u,s,r,a,o,c,d,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hr=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wn=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let d=[],h=[],u=[],f=[],m=0,y=[],_=n/2,p=0;S(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function S(){let g=new U,T=new U,E=0,A=(t-e)/n;for(let I=0;I<=r;I++){let w=[],x=I/r,R=x*(t-e)+e;for(let P=0;P<=s;P++){let D=P/s,N=D*c+o,X=Math.sin(N),G=Math.cos(N);T.x=R*X,T.y=-x*n+_,T.z=R*G,h.push(T.x,T.y,T.z),g.set(X,A,G).normalize(),u.push(g.x,g.y,g.z),f.push(D,1-x),w.push(m++)}y.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){let x=y[w][I],R=y[w+1][I],P=y[w+1][I+1],D=y[w][I+1];(e>0||w!==0)&&(d.push(x,R,D),E+=3),(t>0||w!==r-1)&&(d.push(R,P,D),E+=3)}l.addGroup(p,E,0),p+=E}function v(g){let T=m,E=new Ee,A=new U,I=0,w=g===!0?e:t,x=g===!0?1:-1;for(let P=1;P<=s;P++)h.push(0,_*x,0),u.push(0,x,0),f.push(.5,.5),m++;let R=m;for(let P=0;P<=s;P++){let N=P/s*c+o,X=Math.cos(N),G=Math.sin(N);A.x=w*G,A.y=_*x,A.z=w*X,h.push(A.x,A.y,A.z),u.push(0,x,0),E.x=X*.5+.5,E.y=G*.5*x+.5,f.push(E.x,E.y),m++}for(let P=0;P<s;P++){let D=T+P,N=R+P;g===!0?d.push(N,N+1,D):d.push(N+1,N,D),I+=3}l.addGroup(p,I,g===!0?1:2),p+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var va=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),d(),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(r.slice(),3)),this.setAttribute("uv",new Je(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let v=new U,g=new U,T=new U;for(let E=0;E<t.length;E+=3)f(t[E+0],v),f(t[E+1],g),f(t[E+2],T),c(v,g,T,S)}function c(S,v,g,T){let E=T+1,A=[];for(let I=0;I<=E;I++){A[I]=[];let w=S.clone().lerp(g,I/E),x=v.clone().lerp(g,I/E),R=E-I;for(let P=0;P<=R;P++)P===0&&I===E?A[I][P]=w:A[I][P]=w.clone().lerp(x,P/R)}for(let I=0;I<E;I++)for(let w=0;w<2*(E-I)-1;w++){let x=Math.floor(w/2);w%2===0?(u(A[I][x+1]),u(A[I+1][x]),u(A[I][x])):(u(A[I][x+1]),u(A[I+1][x+1]),u(A[I+1][x]))}}function l(S){let v=new U;for(let g=0;g<r.length;g+=3)v.x=r[g+0],v.y=r[g+1],v.z=r[g+2],v.normalize().multiplyScalar(S),r[g+0]=v.x,r[g+1]=v.y,r[g+2]=v.z}function d(){let S=new U;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];let g=_(S)/2/Math.PI+.5,T=p(S)/Math.PI+.5;a.push(g,1-T)}m(),h()}function h(){for(let S=0;S<a.length;S+=6){let v=a[S+0],g=a[S+2],T=a[S+4],E=Math.max(v,g,T),A=Math.min(v,g,T);E>.9&&A<.1&&(v<.2&&(a[S+0]+=1),g<.2&&(a[S+2]+=1),T<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,v){let g=S*3;v.x=e[g+0],v.y=e[g+1],v.z=e[g+2]}function m(){let S=new U,v=new U,g=new U,T=new U,E=new Ee,A=new Ee,I=new Ee;for(let w=0,x=0;w<r.length;w+=9,x+=6){S.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),g.set(r[w+6],r[w+7],r[w+8]),E.set(a[x+0],a[x+1]),A.set(a[x+2],a[x+3]),I.set(a[x+4],a[x+5]),T.copy(S).add(v).add(g).divideScalar(3);let R=_(T);y(E,x+0,S,R),y(A,x+2,v,R),y(I,x+4,g,R)}}function y(S,v,g,T){T<0&&S.x===1&&(a[v]=S.x-1),g.x===0&&g.z===0&&(a[v]=T/2/Math.PI+.5)}function _(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var on=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ee:new U);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],a=[],o=new U,c=new et;for(let f=0;f<=e;f++){let m=f/e;s[f]=this.getTangentAt(m,new U)}r[0]=new U,a[0]=new U;let l=Number.MAX_VALUE,d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ge(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ge(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ur=class extends on{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ya=class extends ur{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ec(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,d,h){let u=(a-r)/l-(o-r)/(l+d)+(o-a)/d,f=(o-a)/d-(c-a)/(d+h)+(c-o)/h;u*=d,f*=d,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var sa=new U,Tl=new ec,El=new ec,Al=new ec,fs=class extends on{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,d;this.closed||o>0?l=s[(o-1)%r]:(sa.subVectors(s[0],s[1]).add(s[0]),l=sa);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(sa.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=sa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),f),y=Math.pow(h.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f);y<1e-4&&(y=1),m<1e-4&&(m=y),_<1e-4&&(_=y),Tl.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,m,y,_),El.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,m,y,_),Al.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,m,y,_)}else this.curveType==="catmullrom"&&(Tl.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),El.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Al.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Tl.calc(c),El.calc(c),Al.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ld(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Gu(i,e){let t=1-i;return t*t*e}function Xu(i,e){return 2*(1-i)*i*e}function qu(i,e){return i*i*e}function Zs(i,e,t,n){return Gu(i,e)+Xu(i,t)+qu(i,n)}function Yu(i,e){let t=1-i;return t*t*t*e}function Ju(i,e){let t=1-i;return 3*t*t*i*e}function Zu(i,e){return 3*(1-i)*i*i*e}function $u(i,e){return i*i*i*e}function $s(i,e,t,n,s){return Yu(i,e)+Ju(i,t)+Zu(i,n)+$u(i,s)}var Ma=class extends on{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(e,s.x,r.x,a.x,o.x),$s(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ps=class extends on{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($s(e,s.x,r.x,a.x,o.x),$s(e,s.y,r.y,a.y,o.y),$s(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends on{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ba=class extends on{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends on{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fr=class extends on{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Zs(e,s.x,r.x,a.x),Zs(e,s.y,r.y,a.y),Zs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends on{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],d=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,c.x,l.x,d.x,h.x),ld(o,c.y,l.y,d.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},ju=Object.freeze({__proto__:null,ArcCurve:ya,CatmullRomCurve3:fs,CubicBezierCurve:Ma,CubicBezierCurve3:ps,EllipseCurve:ur,LineCurve:wa,LineCurve3:ba,QuadraticBezierCurve:Sa,QuadraticBezierCurve3:fr,SplineCurve:Ta});var pr=class i extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var _n=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,d=c+1,h=e/o,u=t/c,f=[],m=[],y=[],_=[];for(let p=0;p<d;p++){let S=p*u-a;for(let v=0;v<l;v++){let g=v*h-r;m.push(g,-S,0),y.push(0,0,1),_.push(v/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let v=S+l*p,g=S+l*(p+1),T=S+1+l*(p+1),E=S+1+l*p;f.push(v,g,E),f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ai=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,d=[],h=new U,u=new U,f=[],m=[],y=[],_=[];for(let p=0;p<=n;p++){let S=[],v=p/n,g=0;p===0&&a===0?g=.5/t:p===n&&c===Math.PI&&(g=-.5/t);for(let T=0;T<=t;T++){let E=T/t;h.x=-e*Math.cos(s+E*r)*Math.sin(a+v*o),h.y=e*Math.cos(a+v*o),h.z=e*Math.sin(s+E*r)*Math.sin(a+v*o),m.push(h.x,h.y,h.z),u.copy(h).normalize(),y.push(u.x,u.y,u.z),_.push(E+g,1-v),S.push(l++)}d.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let v=d[p][S+1],g=d[p][S],T=d[p+1][S],E=d[p+1][S+1];(p!==0||a>0)&&f.push(v,g,E),(p!==n-1||c<Math.PI)&&f.push(g,T,E)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mr=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],d=new U,h=new U,u=new U;for(let f=0;f<=n;f++)for(let m=0;m<=s;m++){let y=m/s*r,_=f/n*Math.PI*2;h.x=(e+t*Math.cos(_))*Math.cos(y),h.y=(e+t*Math.cos(_))*Math.sin(y),h.z=t*Math.sin(_),o.push(h.x,h.y,h.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(m/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=s;m++){let y=(s+1)*f+m-1,_=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,S=(s+1)*f+m;a.push(y,_,S),a.push(_,p,S)}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var gr=class i extends vt{constructor(e=new fr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,c=new U,l=new Ee,d=new U,h=[],u=[],f=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(f,2));function y(){for(let v=0;v<t;v++)_(v);_(r===!1?t:0),S(),p()}function _(v){d=e.getPointAt(v/t,d);let g=a.normals[v],T=a.binormals[v];for(let E=0;E<=s;E++){let A=E/s*Math.PI*2,I=Math.sin(A),w=-Math.cos(A);c.x=w*g.x+I*T.x,c.y=w*g.y+I*T.y,c.z=w*g.z+I*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=d.x+n*c.x,o.y=d.y+n*c.y,o.z=d.z+n*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=t;v++)for(let g=1;g<=s;g++){let T=(s+1)*(v-1)+(g-1),E=(s+1)*v+(g-1),A=(s+1)*v+g,I=(s+1)*(v-1)+g;m.push(T,E,I),m.push(E,A,I)}}function S(){for(let v=0;v<=t;v++)for(let g=0;g<=s;g++)l.x=v/t,l.y=g/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ju[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var _r=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dt=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ko,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qt,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ea=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ku(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ci=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ca=class extends Ci{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Il:r=e,o=2*t-n;break;case Pl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Il:a=e,c=2*n-t;break;case Pl:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,d=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,m=(n-t)/(s-t),y=m*m,_=y*m,p=-u*_+2*u*y-u*m,S=(1+u)*_+(-1.5-2*u)*y+(-.5+u)*m+1,v=(-1-f)*_+(1.5+f)*y+.5*m,g=f*_-f*y;for(let T=0;T!==o;++T)r[T]=p*a[d+T]+S*a[l+T]+v*a[c+T]+g*a[h+T];return r}},Ra=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[l+u]*h+a[c+u]*d;return r}},Ia=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ia(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ca(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case js:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case aa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return aa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ku(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===aa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],d=e[o+1];if(l!==d&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,u=h-n,f=h+n;for(let m=0;m!==n;++m){let y=t[h+m];if(y!==t[u+m]||y!==t[f+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qt.prototype.ValueTypeName="";Qt.prototype.TimeBufferType=Float32Array;Qt.prototype.ValueBufferType=Float32Array;Qt.prototype.DefaultInterpolation=da;var ci=class extends Qt{constructor(e,t,n){super(e,t,n)}};ci.prototype.ValueTypeName="bool";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=js;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};Pa.prototype.ValueTypeName="color";var ka=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};ka.prototype.ValueTypeName="number";var Da=class extends Ci{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let d=l+o;l!==d;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},xr=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var di=class extends Qt{constructor(e,t,n){super(e,t,n)}};di.prototype.ValueTypeName="string";di.prototype.ValueBufferType=Array;di.prototype.DefaultInterpolation=js;di.prototype.InterpolantFactoryMethodLinear=void 0;di.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends Qt{constructor(e,t,n,s){super(e,t,n,s)}};La.prototype.ValueTypeName="vector";var Ua=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){let h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){let f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},th=new Ua,Na=class{constructor(e){this.manager=e!==void 0?e:th,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Na.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends St{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},yr=class extends vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cl=new et,cd=new U,dd=new U,Ll=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),Cl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cl,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mr=class extends rr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Ll{constructor(){super(new Mr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ms=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(St.DEFAULT_UP),this.updateMatrix(),this.target=new St,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fa=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var tc="\\[\\]\\.:\\/",Qu=new RegExp("["+tc+"]","g"),nc="[^"+tc+"]",ef="[^"+tc.replace("\\.","")+"]",tf=/((?:WC+[\/:])*)/.source.replace("WC",nc),nf=/(WCOD+)?/.source.replace("WCOD",ef),sf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nc),rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nc),af=new RegExp("^"+tf+nf+sf+rf+"$"),of=["material","materials","bones","map"],Nl=class{constructor(e,t,n){let s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ct=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qu,"")}static parseTrackName(e){let t=af.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);of.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===l){l=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ct.Composite=Nl;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Pg=new Float32Array(1);function ic(i,e,t,n){let s=lf(n);switch(t){case Yl:return i*e;case Qa:return i*e/s.components*s.byteLength;case eo:return i*e/s.components*s.byteLength;case Zl:return i*e*2/s.components*s.byteLength;case to:return i*e*2/s.components*s.byteLength;case Jl:return i*e*3/s.components*s.byteLength;case ln:return i*e*4/s.components*s.byteLength;case no:return i*e*4/s.components*s.byteLength;case Sr:case Tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Er:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(i,16)*Math.max(e,8)/4;case io:case ro:return Math.max(i,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Mo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case bo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case To:case Eo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Co:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Io:case Po:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(i){switch(i){case xn:case Hl:return{byteLength:1,components:1};case gs:case Gl:case _s:return{byteLength:2,components:1};case ja:case Ka:return{byteLength:2,components:4};case ui:case $a:case vn:return{byteLength:4,components:1};case Xl:case ql:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Th(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function mf(i){let e=new WeakMap;function t(o,c){let l=o.array,d=o.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){let d=c.array,h=c.updateRanges;if(i.bindBuffer(l,o),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,m)=>f.start-m.start);let u=0;for(let f=1;f<h.length;f++){let m=h[u],y=h[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++u,h[u]=y)}h.length=u+1;for(let f=0,m=h.length;f<m;f++){let y=h[f];i.bufferSubData(l,y.start*d.BYTES_PER_ELEMENT,d,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_f=`#ifdef USE_ALPHAHASH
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
#endif`,xf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,bf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sf=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ef=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Af=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Of=`#define PI 3.141592653589793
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
} // validated`,Wf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,zf=`vec3 transformedNormal = objectNormal;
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
#endif`,Vf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Yf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jf=`#ifdef USE_ENVMAP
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
#endif`,Zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif

#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS

		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ep=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,np=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ip=`#ifdef USE_GRADIENTMAP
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
}`,sp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,op=`uniform bool receiveShadow;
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
#endif`,lp=`#ifdef USE_ENVMAP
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
#endif`,cp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fp=`PhysicalMaterial material;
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
#endif`,pp=`struct PhysicalMaterial {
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
}`,mp=`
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
#endif`,gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tp=`#if defined( USE_POINTS_UV )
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
#endif`,Ep=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ap=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`#ifdef USE_MORPHTARGETS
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
#endif`,kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Up=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bp=`#ifdef USE_NORMALMAP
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
#endif`,Op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$p=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,em=`float getShadowMask() {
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
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nm=`#ifdef USE_SKINNING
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
#endif`,im=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,am=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gm=`uniform sampler2D t2D;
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
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,bm=`#define DISTANCE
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
}`,Sm=`#define DISTANCE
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
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`uniform float scale;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#define LAMBERT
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
}`,km=`#define LAMBERT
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
}`,Dm=`#define MATCAP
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
}`,Lm=`#define MATCAP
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
}`,Um=`#define NORMAL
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
}`,Nm=`#define NORMAL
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
}`,Fm=`#define PHONG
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
}`,Bm=`#define PHONG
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
}`,Om=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,zm=`#define TOON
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
}`,Vm=`#define TOON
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
}`,Hm=`uniform float size;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,qm=`uniform vec3 color;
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
}`,Ym=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Ve={alphahash_fragment:gf,alphahash_pars_fragment:_f,alphamap_fragment:xf,alphamap_pars_fragment:vf,alphatest_fragment:yf,alphatest_pars_fragment:Mf,aomap_fragment:wf,aomap_pars_fragment:bf,batching_pars_vertex:Sf,batching_vertex:Tf,begin_vertex:Ef,beginnormal_vertex:Af,bsdfs:Cf,iridescence_fragment:Rf,bumpmap_pars_fragment:If,clipping_planes_fragment:Pf,clipping_planes_pars_fragment:kf,clipping_planes_pars_vertex:Df,clipping_planes_vertex:Lf,color_fragment:Uf,color_pars_fragment:Nf,color_pars_vertex:Ff,color_vertex:Bf,common:Of,cube_uv_reflection_fragment:Wf,defaultnormal_vertex:zf,displacementmap_pars_vertex:Vf,displacementmap_vertex:Hf,emissivemap_fragment:Gf,emissivemap_pars_fragment:Xf,colorspace_fragment:qf,colorspace_pars_fragment:Yf,envmap_fragment:Jf,envmap_common_pars_fragment:Zf,envmap_pars_fragment:$f,envmap_pars_vertex:jf,envmap_physical_pars_fragment:lp,envmap_vertex:Kf,fog_vertex:Qf,fog_pars_vertex:ep,fog_fragment:tp,fog_pars_fragment:np,gradientmap_pars_fragment:ip,lightmap_pars_fragment:sp,lights_lambert_fragment:rp,lights_lambert_pars_fragment:ap,lights_pars_begin:op,lights_toon_fragment:cp,lights_toon_pars_fragment:dp,lights_phong_fragment:hp,lights_phong_pars_fragment:up,lights_physical_fragment:fp,lights_physical_pars_fragment:pp,lights_fragment_begin:mp,lights_fragment_maps:gp,lights_fragment_end:_p,logdepthbuf_fragment:xp,logdepthbuf_pars_fragment:vp,logdepthbuf_pars_vertex:yp,logdepthbuf_vertex:Mp,map_fragment:wp,map_pars_fragment:bp,map_particle_fragment:Sp,map_particle_pars_fragment:Tp,metalnessmap_fragment:Ep,metalnessmap_pars_fragment:Ap,morphinstance_vertex:Cp,morphcolor_vertex:Rp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Pp,morphtarget_vertex:kp,normal_fragment_begin:Dp,normal_fragment_maps:Lp,normal_pars_fragment:Up,normal_pars_vertex:Np,normal_vertex:Fp,normalmap_pars_fragment:Bp,clearcoat_normal_fragment_begin:Op,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:zp,iridescence_pars_fragment:Vp,opaque_fragment:Hp,packing:Gp,premultiplied_alpha_fragment:Xp,project_vertex:qp,dithering_fragment:Yp,dithering_pars_fragment:Jp,roughnessmap_fragment:Zp,roughnessmap_pars_fragment:$p,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:Kp,shadowmap_vertex:Qp,shadowmask_pars_fragment:em,skinbase_vertex:tm,skinning_pars_vertex:nm,skinning_vertex:im,skinnormal_vertex:sm,specularmap_fragment:rm,specularmap_pars_fragment:am,tonemapping_fragment:om,tonemapping_pars_fragment:lm,transmission_fragment:cm,transmission_pars_fragment:dm,uv_pars_fragment:hm,uv_pars_vertex:um,uv_vertex:fm,worldpos_vertex:pm,background_vert:mm,background_frag:gm,backgroundCube_vert:_m,backgroundCube_frag:xm,cube_vert:vm,cube_frag:ym,depth_vert:Mm,depth_frag:wm,distanceRGBA_vert:bm,distanceRGBA_frag:Sm,equirect_vert:Tm,equirect_frag:Em,linedashed_vert:Am,linedashed_frag:Cm,meshbasic_vert:Rm,meshbasic_frag:Im,meshlambert_vert:Pm,meshlambert_frag:km,meshmatcap_vert:Dm,meshmatcap_frag:Lm,meshnormal_vert:Um,meshnormal_frag:Nm,meshphong_vert:Fm,meshphong_frag:Bm,meshphysical_vert:Om,meshphysical_frag:Wm,meshtoon_vert:zm,meshtoon_frag:Vm,points_vert:Hm,points_frag:Gm,shadow_vert:Xm,shadow_frag:qm,sprite_vert:Ym,sprite_frag:Jm},le={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},En={basic:{uniforms:Lt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.fog]),vertexShader:Ve.meshbasic_vert,fragmentShader:Ve.meshbasic_frag},lambert:{uniforms:Lt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ve.meshlambert_vert,fragmentShader:Ve.meshlambert_frag},phong:{uniforms:Lt([le.common,le.specularmap,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.fog,le.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:Ve.meshphong_vert,fragmentShader:Ve.meshphong_frag},standard:{uniforms:Lt([le.common,le.envmap,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.roughnessmap,le.metalnessmap,le.fog,le.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag},toon:{uniforms:Lt([le.common,le.aomap,le.lightmap,le.emissivemap,le.bumpmap,le.normalmap,le.displacementmap,le.gradientmap,le.fog,le.lights,{emissive:{value:new Re(0)}}]),vertexShader:Ve.meshtoon_vert,fragmentShader:Ve.meshtoon_frag},matcap:{uniforms:Lt([le.common,le.bumpmap,le.normalmap,le.displacementmap,le.fog,{matcap:{value:null}}]),vertexShader:Ve.meshmatcap_vert,fragmentShader:Ve.meshmatcap_frag},points:{uniforms:Lt([le.points,le.fog]),vertexShader:Ve.points_vert,fragmentShader:Ve.points_frag},dashed:{uniforms:Lt([le.common,le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ve.linedashed_vert,fragmentShader:Ve.linedashed_frag},depth:{uniforms:Lt([le.common,le.displacementmap]),vertexShader:Ve.depth_vert,fragmentShader:Ve.depth_frag},normal:{uniforms:Lt([le.common,le.bumpmap,le.normalmap,le.displacementmap,{opacity:{value:1}}]),vertexShader:Ve.meshnormal_vert,fragmentShader:Ve.meshnormal_frag},sprite:{uniforms:Lt([le.sprite,le.fog]),vertexShader:Ve.sprite_vert,fragmentShader:Ve.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ve.background_vert,fragmentShader:Ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Ve.backgroundCube_vert,fragmentShader:Ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ve.cube_vert,fragmentShader:Ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ve.equirect_vert,fragmentShader:Ve.equirect_frag},distanceRGBA:{uniforms:Lt([le.common,le.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ve.distanceRGBA_vert,fragmentShader:Ve.distanceRGBA_frag},shadow:{uniforms:Lt([le.lights,le.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:Ve.shadow_vert,fragmentShader:Ve.shadow_frag}};En.physical={uniforms:Lt([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Ve.meshphysical_vert,fragmentShader:Ve.meshphysical_frag};var Do={r:0,b:0,g:0},ki=new qt,Zm=new et;function $m(i,e,t,n,s,r,a){let o=new Re(0),c=r===!0?0:1,l,d,h=null,u=0,f=null;function m(v){let g=v.isScene===!0?v.background:null;return g&&g.isTexture&&(g=(v.backgroundBlurriness>0?t:e).get(g)),g}function y(v){let g=!1,T=m(v);T===null?p(o,c):T&&T.isColor&&(p(T,1),g=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,g){let T=m(g);T&&(T.isCubeTexture||T.mapping===wr)?(d===void 0&&(d=new kt(new oi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Pi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Et,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(E,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),ki.copy(g.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Zm.makeRotationFromEuler(ki)),d.material.toneMapped=Ye.getTransfer(T.colorSpace)!==Qe,(h!==T||u!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new kt(new _n(2,2),new Kt({name:"BackgroundMaterial",uniforms:Pi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(T.colorSpace)!==Qe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,g){v.getRGB(Do,Ql(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,g,a)}function S(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,g=1){o.set(v),c=g,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(o,c)},render:y,addToRenderList:_,dispose:S}}function jm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(x,R,P,D,N){let X=!1,G=h(D,P,R);r!==G&&(r=G,l(r.object)),X=f(x,D,P,N),X&&m(x,D,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,g(x,R,P,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,R,P){let D=P.wireframe===!0,N=n[x.id];N===void 0&&(N={},n[x.id]=N);let X=N[R.id];X===void 0&&(X={},N[R.id]=X);let G=X[D];return G===void 0&&(G=u(c()),X[D]=G),G}function u(x){let R=[],P=[],D=[];for(let N=0;N<t;N++)R[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:x,attributes:{},index:null}}function f(x,R,P,D){let N=r.attributes,X=R.attributes,G=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let oe=N[V],ve=X[V];if(ve===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor)),oe===void 0||oe.attribute!==ve||ve&&oe.data!==ve.data)return!0;G++}return r.attributesNum!==G||r.index!==D}function m(x,R,P,D){let N={},X=R.attributes,G=0,j=P.getAttributes();for(let V in j)if(j[V].location>=0){let oe=X[V];oe===void 0&&(V==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),V==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor));let ve={};ve.attribute=oe,oe&&oe.data&&(ve.data=oe.data),N[V]=ve,G++}r.attributes=N,r.attributesNum=G,r.index=D}function y(){let x=r.newAttributes;for(let R=0,P=x.length;R<P;R++)x[R]=0}function _(x){p(x,0)}function p(x,R){let P=r.newAttributes,D=r.enabledAttributes,N=r.attributeDivisors;P[x]=1,D[x]===0&&(i.enableVertexAttribArray(x),D[x]=1),N[x]!==R&&(i.vertexAttribDivisor(x,R),N[x]=R)}function S(){let x=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==x[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function v(x,R,P,D,N,X,G){G===!0?i.vertexAttribIPointer(x,R,P,N,X):i.vertexAttribPointer(x,R,P,D,N,X)}function g(x,R,P,D){y();let N=D.attributes,X=P.getAttributes(),G=R.defaultAttributeValues;for(let j in X){let V=X[j];if(V.location>=0){let ee=N[j];if(ee===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(ee=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(ee=x.instanceColor)),ee!==void 0){let oe=ee.normalized,ve=ee.itemSize,Se=e.get(ee);if(Se===void 0)continue;let Ne=Se.buffer,qe=Se.type,ze=Se.bytesPerElement,Y=qe===i.INT||qe===i.UNSIGNED_INT||ee.gpuType===$a;if(ee.isInterleavedBufferAttribute){let $=ee.data,fe=$.stride,Ie=ee.offset;if($.isInstancedInterleavedBuffer){for(let ye=0;ye<V.locationSize;ye++)p(V.location+ye,$.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let ye=0;ye<V.locationSize;ye++)_(V.location+ye);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let ye=0;ye<V.locationSize;ye++)v(V.location+ye,ve/V.locationSize,qe,oe,fe*ze,(Ie+ve/V.locationSize*ye)*ze,Y)}else{if(ee.isInstancedBufferAttribute){for(let $=0;$<V.locationSize;$++)p(V.location+$,ee.meshPerAttribute);x.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let $=0;$<V.locationSize;$++)_(V.location+$);i.bindBuffer(i.ARRAY_BUFFER,Ne);for(let $=0;$<V.locationSize;$++)v(V.location+$,ve/V.locationSize,qe,oe,ve*ze,ve/V.locationSize*$*ze,Y)}}else if(G!==void 0){let oe=G[j];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}S()}function T(){I();for(let x in n){let R=n[x];for(let P in R){let D=R[P];for(let N in D)d(D[N].object),delete D[N];delete R[P]}delete n[x]}}function E(x){if(n[x.id]===void 0)return;let R=n[x.id];for(let P in R){let D=R[P];for(let N in D)d(D[N].object),delete D[N];delete R[P]}delete n[x.id]}function A(x){for(let R in n){let P=n[R];if(P[x.id]===void 0)continue;let D=P[x.id];for(let N in D)d(D[N].object),delete D[N];delete P[x.id]}}function I(){w(),a=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:_,disableUnusedAttributes:S}}function Km(i,e,t){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),t.update(d,n,1)}function a(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),t.update(d,n,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];t.update(f,n,1)}function c(l,d,h,u){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],d[m],u[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let m=0;for(let y=0;y<h;y++)m+=d[y]*u[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Qm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let I=A===_s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:g,vertexTextures:T,maxSamples:E}}function e0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new wn,o=new Oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){let m=h.clippingPlanes,y=h.clipIntersection,_=h.clipShadows,p=i.get(h);if(!s||m===null||m.length===0||r&&!_)r?d(null):l();else{let S=r?0:n,v=S*4,g=p.clippingState||null;c.value=g,g=d(m,u,v,f);for(let T=0;T!==v;++T)g[T]=t[T];p.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,m){let y=h!==null?h.length:0,_=null;if(y!==0){if(_=c.value,m!==!0||_===null){let p=f+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(_===null||_.length<p)&&(_=new Float32Array(p));for(let v=0,g=f;v!==y;++v,g+=4)a.copy(h[v]).applyMatrix4(S,o),a.normal.toArray(_,g),_[g+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}function t0(i){let e=new WeakMap;function t(a,o){return o===Ya?a.mapping=Ri:o===Ja&&(a.mapping=Ii),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ya||o===Ja)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new _a(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ms=4,nh=[.125,.215,.35,.446,.526,.582],Ui=20,sc=new Mr,ih=new Re,rc=null,ac=0,oc=0,lc=!1,Li=(1+Math.sqrt(5))/2,ys=1/Li,sh=[new U(-Li,ys,0),new U(Li,ys,0),new U(-ys,0,Li),new U(ys,0,Li),new U(0,Li,-ys),new U(0,Li,ys),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],n0=new U,No=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=n0}=r;rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=oh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rc,ac,oc),this._renderer.xr.enabled=lc,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rc=this._renderer.getRenderTarget(),ac=this._renderer.getActiveCubeFace(),oc=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:_s,format:ln,colorSpace:Ei,depthBuffer:!1},s=rh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=i0(r)),this._blurMaterial=s0(r,e,t)}return s}_compileMaterial(e){let t=new kt(this._lodPlanes[0],e);this._renderer.compile(t,sc)}_sceneToCubeUV(e,t,n,s,r){let c=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ih),h.toneMapping=Vn,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let y=new On({name:"PMREM.Background",side:Et,depthWrite:!1,depthTest:!1}),_=new kt(new oi,y),p=!1,S=e.background;S?S.isColor&&(y.color.copy(S),e.background=null,p=!0):(y.color.copy(ih),p=!0);for(let v=0;v<6;v++){let g=v%3;g===0?(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[v],r.y,r.z)):g===1?(c.up.set(0,0,l[v]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[v],r.z)):(c.up.set(0,l[v],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[v]));let T=this._cubeSize;Lo(s,g*T,v>2?T:0,T,T),h.setRenderTarget(s),p&&h.render(_,c),h.render(e,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=S}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ri||e.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=oh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Lo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,sc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=sh[(s-r-1)%sh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new kt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),y=r/m,_=isFinite(r)?1+Math.floor(d*y):Ui;_>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Ui}`);let p=[],S=0;for(let A=0;A<Ui;++A){let I=A/y,w=Math.exp(-I*I/2);p.push(w),A===0?S+=w:A<_&&(S+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;u.envMap.value=e.texture,u.samples.value=_,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=m,u.mipInt.value=v-n;let g=this._sizeLods[s],T=3*g*(s>v-Ms?s-v+Ms:0),E=4*(this._cubeSize-g);Lo(t,T,E,3*g,2*g),c.setRenderTarget(t),c.render(h,sc)}};function i0(i){let e=[],t=[],n=[],s=i,r=i-Ms+1+nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Ms?c=nh[a-i+Ms-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,m=6,y=3,_=2,p=1,S=new Float32Array(y*m*f),v=new Float32Array(_*m*f),g=new Float32Array(p*m*f);for(let E=0;E<f;E++){let A=E%3*2/3-1,I=E>2?0:-1,w=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];S.set(w,y*m*E),v.set(u,_*m*E);let x=[E,E,E,E,E,E];g.set(x,p*m*E)}let T=new vt;T.setAttribute("position",new bt(S,y)),T.setAttribute("uv",new bt(v,_)),T.setAttribute("faceIndex",new bt(g,p)),e.push(T),s>Ms&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rh(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function s0(i,e,t){let n=new Float32Array(Ui),s=new U(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function ah(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:zn,depthTest:!1,depthWrite:!1})}function oh(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zn,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function r0(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===Ya||c===Ja,d=c===Ri||c===Ii;if(l||d){let h=e.get(o),u=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return t===null&&(t=new No(i)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let f=o.image;return l&&f&&f.height>0||d&&f&&s(f)?(t===null&&(t=new No(i)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let c=0,l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function a0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function o0(i,e,t,n){let s={},r=new WeakMap;function a(h){let u=h.target;u.index!==null&&e.remove(u.index);for(let m in u.attributes)e.remove(u.attributes[m]);u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function c(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)}function l(h){let u=[],f=h.index,m=h.attributes.position,y=0;if(f!==null){let S=f.array;y=f.version;for(let v=0,g=S.length;v<g;v+=3){let T=S[v+0],E=S[v+1],A=S[v+2];u.push(T,E,E,A,A,T)}}else if(m!==void 0){let S=m.array;y=m.version;for(let v=0,g=S.length/3-1;v<g;v+=3){let T=v+0,E=v+1,A=v+2;u.push(T,E,E,A,A,T)}}else return;let _=new(Kl(u)?sr:ir)(u,1);_.version=y;let p=r.get(h);p&&e.remove(p),r.set(h,_)}function d(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function l0(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function l(u,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,u*a,m),t.update(f,n,m))}function d(u,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,m);let _=0;for(let p=0;p<m;p++)_+=f[p];t.update(_,n,1)}function h(u,f,m,y){if(m===0)return;let _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<u.length;p++)l(u[p]/a,f[p],y[p]);else{_.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,y,0,m);let p=0;for(let S=0;S<m;S++)p+=f[S]*y[S];t.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function c0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function d0(i,e,t){let n=new WeakMap,s=new ut;function r(a,o,c){let l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==h){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),y===!0&&(v=3);let g=o.attributes.position.count*v,T=1;g>e.maxTextureSize&&(T=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*T*4*h),A=new tr(E,g,T,h);A.type=vn,A.needsUpdate=!0;let I=v*4;for(let x=0;x<h;x++){let R=_[x],P=p[x],D=S[x],N=g*T*4*x;for(let X=0;X<R.count;X++){let G=X*I;f===!0&&(s.fromBufferAttribute(R,X),E[N+G+0]=s.x,E[N+G+1]=s.y,E[N+G+2]=s.z,E[N+G+3]=0),m===!0&&(s.fromBufferAttribute(P,X),E[N+G+4]=s.x,E[N+G+5]=s.y,E[N+G+6]=s.z,E[N+G+7]=0),y===!0&&(s.fromBufferAttribute(D,X),E[N+G+8]=s.x,E[N+G+9]=s.y,E[N+G+10]=s.z,E[N+G+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:A,size:new Ee(g,T)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function h0(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Eh=new Ot,lh=new dr(1,1),Ah=new tr,Ch=new pa,Rh=new ar,ch=[],dh=[],hh=new Float32Array(16),uh=new Float32Array(9),fh=new Float32Array(4);function bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Mt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bo(i,e){let t=dh[e];t===void 0&&(t=new Int32Array(e),dh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2fv(this.addr,e),Mt(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;i.uniform3fv(this.addr,e),Mt(t,e)}}function m0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4fv(this.addr,e),Mt(t,e)}}function g0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Mt(t,n)}}function _0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Mt(t,n)}}function x0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Mt(t,e)}else{if(yt(t,n))return;hh.set(n),i.uniformMatrix4fv(this.addr,!1,hh),Mt(t,n)}}function v0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2iv(this.addr,e),Mt(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3iv(this.addr,e),Mt(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4iv(this.addr,e),Mt(t,e)}}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;i.uniform2uiv(this.addr,e),Mt(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;i.uniform3uiv(this.addr,e),Mt(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;i.uniform4uiv(this.addr,e),Mt(t,e)}}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(lh.compareFunction=$l,r=lh):r=Eh,t.setTexture2D(e||r,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ch,s)}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rh,s)}function I0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ah,s)}function P0(i){switch(i){case 5126:return u0;case 35664:return f0;case 35665:return p0;case 35666:return m0;case 35674:return g0;case 35675:return _0;case 35676:return x0;case 5124:case 35670:return v0;case 35667:case 35671:return y0;case 35668:case 35672:return M0;case 35669:case 35673:return w0;case 5125:return b0;case 36294:return S0;case 36295:return T0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return C0;case 35680:case 36300:case 36308:case 36293:return R0;case 36289:case 36303:case 36311:case 36292:return I0}}function k0(i,e){i.uniform1fv(this.addr,e)}function D0(i,e){let t=bs(e,this.size,2);i.uniform2fv(this.addr,t)}function L0(i,e){let t=bs(e,this.size,3);i.uniform3fv(this.addr,t)}function U0(i,e){let t=bs(e,this.size,4);i.uniform4fv(this.addr,t)}function N0(i,e){let t=bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function F0(i,e){let t=bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function B0(i,e){let t=bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O0(i,e){i.uniform1iv(this.addr,e)}function W0(i,e){i.uniform2iv(this.addr,e)}function z0(i,e){i.uniform3iv(this.addr,e)}function V0(i,e){i.uniform4iv(this.addr,e)}function H0(i,e){i.uniform1uiv(this.addr,e)}function G0(i,e){i.uniform2uiv(this.addr,e)}function X0(i,e){i.uniform3uiv(this.addr,e)}function q0(i,e){i.uniform4uiv(this.addr,e)}function Y0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Eh,r[a])}function J0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ch,r[a])}function Z0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Rh,r[a])}function $0(i,e,t){let n=this.cache,s=e.length,r=Bo(t,s);yt(n,r)||(i.uniform1iv(this.addr,r),Mt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ah,r[a])}function j0(i){switch(i){case 5126:return k0;case 35664:return D0;case 35665:return L0;case 35666:return U0;case 35674:return N0;case 35675:return F0;case 35676:return B0;case 5124:case 35670:return O0;case 35667:case 35671:return W0;case 35668:case 35672:return z0;case 35669:case 35673:return V0;case 5125:return H0;case 36294:return G0;case 36295:return X0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return J0;case 35680:case 36300:case 36308:case 36293:return Z0;case 36289:case 36303:case 36311:case 36292:return $0}}var dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=P0(t.type)}},hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j0(t.type)}},uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},cc=/(\w+)(\])?(\[|\.)?/g;function ph(i,e){i.seq.push(e),i.map[e.id]=e}function K0(i,e,t){let n=i.name,s=n.length;for(cc.lastIndex=0;;){let r=cc.exec(n),a=cc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){ph(t,l===void 0?new dc(o,i,e):new hc(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new uc(o),ph(t,h)),t=h}}}var ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);K0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function mh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Q0=37297,e1=0;function t1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var gh=new Oe;function n1(i){Ye._getMatrix(gh,Ye.workingColorSpace,i);let e=`mat3( ${gh.elements.map(t=>t.toFixed(4))} )`;switch(Ye.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case Qe:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function _h(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+t1(i.getShaderSource(e),o)}else return r}function i1(i,e){let t=n1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function s1(i,e){let t;switch(e){case Dd:t="Linear";break;case Ld:t="Reinhard";break;case Ud:t="Cineon";break;case Nd:t="ACESFilmic";break;case Bd:t="AgX";break;case Od:t="Neutral";break;case Fd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new U;function r1(){Ye.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function o1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function l1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Rr(i){return i!==""}function xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function fc(i){return i.replace(c1,h1)}var d1=new Map;function h1(i,e){let t=Ve[e];if(t===void 0){let n=d1.get(e);if(n!==void 0)t=Ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fc(t)}var u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yh(i){return i.replace(u1,f1)}function f1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function p1(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ba?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(e="SHADOWMAP_TYPE_VSM"),e}function m1(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ri:case Ii:e="ENVMAP_TYPE_CUBE";break;case wr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function g1(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ii:e="ENVMAP_MODE_REFRACTION";break}return e}function _1(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:e="ENVMAP_BLENDING_MULTIPLY";break;case Pd:e="ENVMAP_BLENDING_MIX";break;case kd:e="ENVMAP_BLENDING_ADD";break}return e}function x1(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function v1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=p1(t),l=m1(t),d=g1(t),h=_1(t),u=x1(t),f=a1(t),m=o1(r),y=s.createProgram(),_,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(_=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?Ve.tonemapping_pars_fragment:"",t.toneMapping!==Vn?s1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ve.colorspace_pars_fragment,i1("linearToOutputTexel",t.outputColorSpace),r1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=fc(a),a=xh(a,t),a=vh(a,t),o=fc(o),o=xh(o,t),o=vh(o,t),a=yh(a),o=yh(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=S+_+a,g=S+p+o,T=mh(s,s.VERTEX_SHADER,v),E=mh(s,s.FRAGMENT_SHADER,g);s.attachShader(y,T),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function A(R){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(y)||"",D=s.getShaderInfoLog(T)||"",N=s.getShaderInfoLog(E)||"",X=P.trim(),G=D.trim(),j=N.trim(),V=!0,ee=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,T,E);else{let oe=_h(s,T,"vertex"),ve=_h(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+X+`
`+oe+`
`+ve)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(G===""||j==="")&&(ee=!1);ee&&(R.diagnostics={runnable:V,programLog:X,vertexShader:{log:G,prefix:_},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(E),I=new ws(s,y),w=l1(s,y)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(y,Q0)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e1++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=E,this}var y1=0,pc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new mc(e),t.set(e,n)),n}},mc=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function M1(i,e,t,n,s,r,a){let o=new nr,c=new pc,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(w){return l.add(w),w===0?"uv":`uv${w}`}function _(w,x,R,P,D){let N=P.fog,X=D.geometry,G=w.isMeshStandardMaterial?P.environment:null,j=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),V=j&&j.mapping===wr?j.image.height:null,ee=m[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ve=oe!==void 0?oe.length:0,Se=0;X.morphAttributes.position!==void 0&&(Se=1),X.morphAttributes.normal!==void 0&&(Se=2),X.morphAttributes.color!==void 0&&(Se=3);let Ne,qe,ze,Y;if(ee){let je=En[ee];Ne=je.vertexShader,qe=je.fragmentShader}else Ne=w.vertexShader,qe=w.fragmentShader,c.update(w),ze=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);let $=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ie=D.isInstancedMesh===!0,ye=D.isBatchedMesh===!0,He=!!w.map,_t=!!w.matcap,k=!!j,tt=!!w.aoMap,Le=!!w.lightMap,Pe=!!w.bumpMap,ue=!!w.normalMap,nt=!!w.displacementMap,ge=!!w.emissiveMap,Fe=!!w.metalnessMap,ot=!!w.roughnessMap,pt=w.anisotropy>0,C=w.clearcoat>0,M=w.dispersion>0,W=w.iridescence>0,J=w.sheen>0,K=w.transmission>0,q=pt&&!!w.anisotropyMap,Te=C&&!!w.clearcoatMap,re=C&&!!w.clearcoatNormalMap,Me=C&&!!w.clearcoatRoughnessMap,we=W&&!!w.iridescenceMap,ie=W&&!!w.iridescenceThicknessMap,he=J&&!!w.sheenColorMap,De=J&&!!w.sheenRoughnessMap,be=!!w.specularMap,ce=!!w.specularColorMap,We=!!w.specularIntensityMap,L=K&&!!w.transmissionMap,se=K&&!!w.thicknessMap,ae=!!w.gradientMap,me=!!w.alphaMap,te=w.alphaTest>0,Z=!!w.alphaHash,xe=!!w.extensions,Be=Vn;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Be=i.toneMapping);let at={shaderID:ee,shaderType:w.type,shaderName:w.name,vertexShader:Ne,fragmentShader:qe,defines:w.defines,customVertexShaderID:ze,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:ye,batchingColor:ye&&D._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&D.instanceColor!==null,instancingMorph:Ie&&D.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ei,alphaToCoverage:!!w.alphaToCoverage,map:He,matcap:_t,envMap:k,envMapMode:k&&j.mapping,envMapCubeUVHeight:V,aoMap:tt,lightMap:Le,bumpMap:Pe,normalMap:ue,displacementMap:u&&nt,emissiveMap:ge,normalMapObjectSpace:ue&&w.normalMapType===Hd,normalMapTangentSpace:ue&&w.normalMapType===ko,metalnessMap:Fe,roughnessMap:ot,anisotropy:pt,anisotropyMap:q,clearcoat:C,clearcoatMap:Te,clearcoatNormalMap:re,clearcoatRoughnessMap:Me,dispersion:M,iridescence:W,iridescenceMap:we,iridescenceThicknessMap:ie,sheen:J,sheenColorMap:he,sheenRoughnessMap:De,specularMap:be,specularColorMap:ce,specularIntensityMap:We,transmission:K,transmissionMap:L,thicknessMap:se,gradientMap:ae,opaque:w.transparent===!1&&w.blending===Si&&w.alphaToCoverage===!1,alphaMap:me,alphaTest:te,alphaHash:Z,combine:w.combine,mapUv:He&&y(w.map.channel),aoMapUv:tt&&y(w.aoMap.channel),lightMapUv:Le&&y(w.lightMap.channel),bumpMapUv:Pe&&y(w.bumpMap.channel),normalMapUv:ue&&y(w.normalMap.channel),displacementMapUv:nt&&y(w.displacementMap.channel),emissiveMapUv:ge&&y(w.emissiveMap.channel),metalnessMapUv:Fe&&y(w.metalnessMap.channel),roughnessMapUv:ot&&y(w.roughnessMap.channel),anisotropyMapUv:q&&y(w.anisotropyMap.channel),clearcoatMapUv:Te&&y(w.clearcoatMap.channel),clearcoatNormalMapUv:re&&y(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&y(w.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&y(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&y(w.iridescenceThicknessMap.channel),sheenColorMapUv:he&&y(w.sheenColorMap.channel),sheenRoughnessMapUv:De&&y(w.sheenRoughnessMap.channel),specularMapUv:be&&y(w.specularMap.channel),specularColorMapUv:ce&&y(w.specularColorMap.channel),specularIntensityMapUv:We&&y(w.specularIntensityMap.channel),transmissionMapUv:L&&y(w.transmissionMap.channel),thicknessMapUv:se&&y(w.thicknessMap.channel),alphaMapUv:me&&y(w.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ue||pt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!X.attributes.uv&&(He||me),fog:!!N,useFog:w.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Se,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Be,decodeVideoTexture:He&&w.map.isVideoTexture===!0&&Ye.getTransfer(w.map.colorSpace)===Qe,decodeVideoTextureEmissive:ge&&w.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(w.emissiveMap.colorSpace)===Qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===At,flipSided:w.side===Et,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:xe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&w.extensions.multiDraw===!0||ye)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(w){let x=[];if(w.shaderID?x.push(w.shaderID):(x.push(w.customVertexShaderID),x.push(w.customFragmentShaderID)),w.defines!==void 0)for(let R in w.defines)x.push(R),x.push(w.defines[R]);return w.isRawShaderMaterial===!1&&(S(x,w),v(x,w),x.push(i.outputColorSpace)),x.push(w.customProgramCacheKey),x.join()}function S(w,x){w.push(x.precision),w.push(x.outputColorSpace),w.push(x.envMapMode),w.push(x.envMapCubeUVHeight),w.push(x.mapUv),w.push(x.alphaMapUv),w.push(x.lightMapUv),w.push(x.aoMapUv),w.push(x.bumpMapUv),w.push(x.normalMapUv),w.push(x.displacementMapUv),w.push(x.emissiveMapUv),w.push(x.metalnessMapUv),w.push(x.roughnessMapUv),w.push(x.anisotropyMapUv),w.push(x.clearcoatMapUv),w.push(x.clearcoatNormalMapUv),w.push(x.clearcoatRoughnessMapUv),w.push(x.iridescenceMapUv),w.push(x.iridescenceThicknessMapUv),w.push(x.sheenColorMapUv),w.push(x.sheenRoughnessMapUv),w.push(x.specularMapUv),w.push(x.specularColorMapUv),w.push(x.specularIntensityMapUv),w.push(x.transmissionMapUv),w.push(x.thicknessMapUv),w.push(x.combine),w.push(x.fogExp2),w.push(x.sizeAttenuation),w.push(x.morphTargetsCount),w.push(x.morphAttributeCount),w.push(x.numDirLights),w.push(x.numPointLights),w.push(x.numSpotLights),w.push(x.numSpotLightMaps),w.push(x.numHemiLights),w.push(x.numRectAreaLights),w.push(x.numDirLightShadows),w.push(x.numPointLightShadows),w.push(x.numSpotLightShadows),w.push(x.numSpotLightShadowsWithMaps),w.push(x.numLightProbes),w.push(x.shadowMapType),w.push(x.toneMapping),w.push(x.numClippingPlanes),w.push(x.numClipIntersection),w.push(x.depthPacking)}function v(w,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),w.push(o.mask)}function g(w){let x=m[w.type],R;if(x){let P=En[x];R=eh.clone(P.uniforms)}else R=w.uniforms;return R}function T(w,x){let R;for(let P=0,D=d.length;P<D;P++){let N=d[P];if(N.cacheKey===x){R=N,++R.usedTimes;break}}return R===void 0&&(R=new v1(i,x,w,r),d.push(R)),R}function E(w){if(--w.usedTimes===0){let x=d.indexOf(w);d[x]=d[d.length-1],d.pop(),w.destroy()}}function A(w){c.remove(w)}function I(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:g,acquireProgram:T,releaseProgram:E,releaseShaderCache:A,programs:d,dispose:I}}function w1(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function b1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function wh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function bh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,u,f,m,y,_){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:u,material:f,groupOrder:m,renderOrder:h.renderOrder,z:y,group:_},i[e]=p):(p.id=h.id,p.object=h,p.geometry=u,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=y,p.group=_),e++,p}function o(h,u,f,m,y,_){let p=a(h,u,f,m,y,_);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,u,f,m,y,_){let p=a(h,u,f,m,y,_);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,u){t.length>1&&t.sort(h||b1),n.length>1&&n.sort(u||wh),s.length>1&&s.sort(u||wh)}function d(){for(let h=e,u=i.length;h<u;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:d,sort:l}}function S1(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new bh,i.set(n,[a])):s>=r.length?(a=new bh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function T1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new Re};break;case"SpotLight":t={position:new U,direction:new U,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function E1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var A1=0;function C1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function R1(i){let e=new T1,t=E1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new et,a=new et;function o(l){let d=0,h=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,m=0,y=0,_=0,p=0,S=0,v=0,g=0,T=0,E=0,A=0;l.sort(C1);for(let w=0,x=l.length;w<x;w++){let R=l[w],P=R.color,D=R.intensity,N=R.distance,X=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=P.r*D,h+=P.g*D,u+=P.b*D;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],D);A++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=R.shadow.matrix,S++}n.directional[f]=G,f++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(P).multiplyScalar(D),G.distance=N,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[y]=G;let j=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,j.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[y]=j.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=X,g++}y++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(P).multiplyScalar(D),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[_]=G,_++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let j=R.shadow,V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=R.shadow.matrix,v++}n.point[m]=G,m++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(D),G.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=G,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=le.LTC_FLOAT_1,n.rectAreaLTC2=le.LTC_FLOAT_2):(n.rectAreaLTC1=le.LTC_HALF_1,n.rectAreaLTC2=le.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;let I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==y||I.rectAreaLength!==_||I.hemiLength!==p||I.numDirectionalShadows!==S||I.numPointShadows!==v||I.numSpotShadows!==g||I.numSpotMaps!==T||I.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=_,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=g+T-E,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,I.directionalLength=f,I.pointLength=m,I.spotLength=y,I.rectAreaLength=_,I.hemiLength=p,I.numDirectionalShadows=S,I.numPointShadows=v,I.numSpotShadows=g,I.numSpotMaps=T,I.numLightProbes=A,n.version=A1++)}function c(l,d){let h=0,u=0,f=0,m=0,y=0,_=d.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let v=l[p];if(v.isDirectionalLight){let g=n.directional[h];g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),h++}else if(v.isSpotLight){let g=n.spot[f];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),g.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(_),f++}else if(v.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),g.halfWidth.set(v.width*.5,0,0),g.halfHeight.set(0,v.height*.5,0),g.halfWidth.applyMatrix4(a),g.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let g=n.point[u];g.position.setFromMatrixPosition(v.matrixWorld),g.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(v.matrixWorld),g.direction.transformDirection(_),y++}}}return{setup:o,setupView:c,state:n}}function Sh(i){let e=new R1(i),t=[],n=[];function s(d){l.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function a(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function I1(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sh(i),e.set(s,[o])):r>=a.length?(o=new Sh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var P1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,k1=`uniform sampler2D shadow_pass;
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
}`;function D1(i,e,t){let n=new us,s=new Ee,r=new Ee,a=new ut,o=new Ea({depthPacking:Vd}),c=new Aa,l={},d=t.maxTextureSize,h={[mn]:Et,[Et]:mn,[At]:At},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:P1,fragmentShader:k1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let m=new vt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new kt(m,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bl;let p=this.type;this.render=function(E,A,I){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;let w=i.getRenderTarget(),x=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(zn),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==Tn&&this.type===Tn,N=p===Tn&&this.type!==Tn;for(let X=0,G=E.length;X<G;X++){let j=E[X],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ee=V.getFrameExtents();if(s.multiply(ee),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ee.x),s.x=r.x*ee.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ee.y),s.y=r.y*ee.y,V.mapSize.y=r.y)),V.map===null||D===!0||N===!0){let ve=this.type!==Tn?{minFilter:Xt,magFilter:Xt}:{};V.map!==null&&V.map.dispose(),V.map=new bn(s.x,s.y,ve),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let oe=V.getViewportCount();for(let ve=0;ve<oe;ve++){let Se=V.getViewport(ve);a.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),P.viewport(a),V.updateMatrices(j,ve),n=V.getFrustum(),g(A,I,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===Tn&&S(V,I),V.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(w,x,R)};function S(E,A){let I=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new bn(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,I,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,I,f,y,null)}function v(E,A,I,w){let x=null,R=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)x=R;else if(x=I.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=x.uuid,D=A.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let X=N[D];X===void 0&&(X=x.clone(),N[D]=X,A.addEventListener("dispose",T)),x=X}if(x.visible=A.visible,x.wireframe=A.wireframe,w===Tn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:h[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,I.isPointLight===!0&&x.isMeshDistanceMaterial===!0){let P=i.properties.get(x);P.light=I}return x}function g(E,A,I,w,x){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&x===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let D=e.update(E),N=E.material;if(Array.isArray(N)){let X=D.groups;for(let G=0,j=X.length;G<j;G++){let V=X[G],ee=N[V.materialIndex];if(ee&&ee.visible){let oe=v(E,ee,w,x);E.onBeforeShadow(i,E,A,I,D,oe,V),i.renderBufferDirect(I,null,D,oe,E,V),E.onAfterShadow(i,E,A,I,D,oe,V)}}}else if(N.visible){let X=v(E,N,w,x);E.onBeforeShadow(i,E,A,I,D,X,null),i.renderBufferDirect(I,null,D,X,E,null),E.onAfterShadow(i,E,A,I,D,X,null)}}let P=E.children;for(let D=0,N=P.length;D<N;D++)g(P[D],A,I,w,x)}function T(E){E.target.removeEventListener("dispose",T);for(let I in l){let w=l[I],x=E.target.uuid;x in w&&(w[x].dispose(),delete w[x])}}}var L1={[Oa]:Wa,[za]:Ga,[Va]:Xa,[Ti]:Ha,[Wa]:Oa,[Ga]:za,[Xa]:Va,[Ha]:Ti};function U1(i,e){function t(){let L=!1,se=new ut,ae=null,me=new ut(0,0,0,0);return{setMask:function(te){ae!==te&&!L&&(i.colorMask(te,te,te,te),ae=te)},setLocked:function(te){L=te},setClear:function(te,Z,xe,Be,at){at===!0&&(te*=Be,Z*=Be,xe*=Be),se.set(te,Z,xe,Be),me.equals(se)===!1&&(i.clearColor(te,Z,xe,Be),me.copy(se))},reset:function(){L=!1,ae=null,me.set(-1,0,0,0)}}}function n(){let L=!1,se=!1,ae=null,me=null,te=null;return{setReversed:function(Z){if(se!==Z){let xe=e.get("EXT_clip_control");Z?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),se=Z;let Be=te;te=null,this.setClear(Be)}},getReversed:function(){return se},setTest:function(Z){Z?$(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Z){ae!==Z&&!L&&(i.depthMask(Z),ae=Z)},setFunc:function(Z){if(se&&(Z=L1[Z]),me!==Z){switch(Z){case Oa:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case Ti:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ha:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Xa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Z}},setLocked:function(Z){L=Z},setClear:function(Z){te!==Z&&(se&&(Z=1-Z),i.clearDepth(Z),te=Z)},reset:function(){L=!1,ae=null,me=null,te=null,se=!1}}}function s(){let L=!1,se=null,ae=null,me=null,te=null,Z=null,xe=null,Be=null,at=null;return{setTest:function(je){L||(je?$(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(je){se!==je&&!L&&(i.stencilMask(je),se=je)},setFunc:function(je,Rn,Mn){(ae!==je||me!==Rn||te!==Mn)&&(i.stencilFunc(je,Rn,Mn),ae=je,me=Rn,te=Mn)},setOp:function(je,Rn,Mn){(Z!==je||xe!==Rn||Be!==Mn)&&(i.stencilOp(je,Rn,Mn),Z=je,xe=Rn,Be=Mn)},setLocked:function(je){L=je},setClear:function(je){at!==je&&(i.clearStencil(je),at=je)},reset:function(){L=!1,se=null,ae=null,me=null,te=null,Z=null,xe=null,Be=null,at=null}}}let r=new t,a=new n,o=new s,c=new WeakMap,l=new WeakMap,d={},h={},u=new WeakMap,f=[],m=null,y=!1,_=null,p=null,S=null,v=null,g=null,T=null,E=null,A=new Re(0,0,0),I=0,w=!1,x=null,R=null,P=null,D=null,N=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=j>=2);let ee=null,oe={},ve=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Ne=new ut().fromArray(ve),qe=new ut().fromArray(Se);function ze(L,se,ae,me){let te=new Uint8Array(4),Z=i.createTexture();i.bindTexture(L,Z),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<ae;xe++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,te):i.texImage2D(se+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,te);return Z}let Y={};Y[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Ti),Pe(!1),ue(Fl),$(i.CULL_FACE),tt(zn);function $(L){d[L]!==!0&&(i.enable(L),d[L]=!0)}function fe(L){d[L]!==!1&&(i.disable(L),d[L]=!1)}function Ie(L,se){return h[L]!==se?(i.bindFramebuffer(L,se),h[L]=se,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=se),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=se),!0):!1}function ye(L,se){let ae=f,me=!1;if(L){ae=u.get(se),ae===void 0&&(ae=[],u.set(se,ae));let te=L.textures;if(ae.length!==te.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Z=0,xe=te.length;Z<xe;Z++)ae[Z]=i.COLOR_ATTACHMENT0+Z;ae.length=te.length,me=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,me=!0);me&&i.drawBuffers(ae)}function He(L){return m!==L?(i.useProgram(L),m=L,!0):!1}let _t={[ri]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};_t[gd]=i.MIN,_t[_d]=i.MAX;let k={[xd]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[oa]:i.SRC_ALPHA,[Ed]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[la]:i.ONE_MINUS_SRC_ALPHA,[Td]:i.ONE_MINUS_DST_COLOR,[bd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Cd]:i.ONE_MINUS_CONSTANT_COLOR,[Rd]:i.CONSTANT_ALPHA,[Id]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(L,se,ae,me,te,Z,xe,Be,at,je){if(L===zn){y===!0&&(fe(i.BLEND),y=!1);return}if(y===!1&&($(i.BLEND),y=!0),L!==fd){if(L!==_||je!==w){if((p!==ri||g!==ri)&&(i.blendEquation(i.FUNC_ADD),p=ri,g=ri),je)switch(L){case Si:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case Wl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Si:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Wl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}S=null,v=null,T=null,E=null,A.set(0,0,0),I=0,_=L,w=je}return}te=te||se,Z=Z||ae,xe=xe||me,(se!==p||te!==g)&&(i.blendEquationSeparate(_t[se],_t[te]),p=se,g=te),(ae!==S||me!==v||Z!==T||xe!==E)&&(i.blendFuncSeparate(k[ae],k[me],k[Z],k[xe]),S=ae,v=me,T=Z,E=xe),(Be.equals(A)===!1||at!==I)&&(i.blendColor(Be.r,Be.g,Be.b,at),A.copy(Be),I=at),_=L,w=!1}function Le(L,se){L.side===At?fe(i.CULL_FACE):$(i.CULL_FACE);let ae=L.side===Et;se&&(ae=!ae),Pe(ae),L.blending===Si&&L.transparent===!1?tt(zn):tt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let me=L.stencilWrite;o.setTest(me),me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ge(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(L){x!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),x=L)}function ue(L){L!==hd?($(i.CULL_FACE),L!==R&&(L===Fl?i.cullFace(i.BACK):L===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),R=L}function nt(L){L!==P&&(G&&i.lineWidth(L),P=L)}function ge(L,se,ae){L?($(i.POLYGON_OFFSET_FILL),(D!==se||N!==ae)&&(i.polygonOffset(se,ae),D=se,N=ae)):fe(i.POLYGON_OFFSET_FILL)}function Fe(L){L?$(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function ot(L){L===void 0&&(L=i.TEXTURE0+X-1),ee!==L&&(i.activeTexture(L),ee=L)}function pt(L,se,ae){ae===void 0&&(ee===null?ae=i.TEXTURE0+X-1:ae=ee);let me=oe[ae];me===void 0&&(me={type:void 0,texture:void 0},oe[ae]=me),(me.type!==L||me.texture!==se)&&(ee!==ae&&(i.activeTexture(ae),ee=ae),i.bindTexture(L,se||Y[L]),me.type=L,me.texture=se)}function C(){let L=oe[ee];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function W(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ie(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){Ne.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Ne.copy(L))}function De(L){qe.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),qe.copy(L))}function be(L,se){let ae=l.get(se);ae===void 0&&(ae=new WeakMap,l.set(se,ae));let me=ae.get(L);me===void 0&&(me=i.getUniformBlockIndex(se,L.name),ae.set(L,me))}function ce(L,se){let me=l.get(se).get(L);c.get(se)!==me&&(i.uniformBlockBinding(se,me,L.__bindingPointIndex),c.set(se,me))}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ee=null,oe={},h={},u=new WeakMap,f=[],m=null,y=!1,_=null,p=null,S=null,v=null,g=null,T=null,E=null,A=new Re(0,0,0),I=0,w=!1,x=null,R=null,P=null,D=null,N=null,Ne.set(0,0,i.canvas.width,i.canvas.height),qe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:fe,bindFramebuffer:Ie,drawBuffers:ye,useProgram:He,setBlending:tt,setMaterial:Le,setFlipSided:Pe,setCullFace:ue,setLineWidth:nt,setPolygonOffset:ge,setScissorTest:Fe,activeTexture:ot,bindTexture:pt,unbindTexture:C,compressedTexImage2D:M,compressedTexImage3D:W,texImage2D:we,texImage3D:ie,updateUBOMapping:be,uniformBlockBinding:ce,texStorage2D:re,texStorage3D:Me,texSubImage2D:J,texSubImage3D:K,compressedTexSubImage2D:q,compressedTexSubImage3D:Te,scissor:he,viewport:De,reset:We}}function N1(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,d=new WeakMap,h,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,M){return f?new OffscreenCanvas(C,M):er("canvas")}function y(C,M,W){let J=1,K=pt(C);if((K.width>W||K.height>W)&&(J=W/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let q=Math.floor(J*K.width),Te=Math.floor(J*K.height);h===void 0&&(h=m(q,Te));let re=M?m(q,Te):h;return re.width=q,re.height=Te,re.getContext("2d").drawImage(C,0,0,q,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+Te+")."),re}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),C;return C}function _(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(C,M,W,J,K=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let q=M;if(M===i.RED&&(W===i.FLOAT&&(q=i.R32F),W===i.HALF_FLOAT&&(q=i.R16F),W===i.UNSIGNED_BYTE&&(q=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.R8UI),W===i.UNSIGNED_SHORT&&(q=i.R16UI),W===i.UNSIGNED_INT&&(q=i.R32UI),W===i.BYTE&&(q=i.R8I),W===i.SHORT&&(q=i.R16I),W===i.INT&&(q=i.R32I)),M===i.RG&&(W===i.FLOAT&&(q=i.RG32F),W===i.HALF_FLOAT&&(q=i.RG16F),W===i.UNSIGNED_BYTE&&(q=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RG8UI),W===i.UNSIGNED_SHORT&&(q=i.RG16UI),W===i.UNSIGNED_INT&&(q=i.RG32UI),W===i.BYTE&&(q=i.RG8I),W===i.SHORT&&(q=i.RG16I),W===i.INT&&(q=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RGB8UI),W===i.UNSIGNED_SHORT&&(q=i.RGB16UI),W===i.UNSIGNED_INT&&(q=i.RGB32UI),W===i.BYTE&&(q=i.RGB8I),W===i.SHORT&&(q=i.RGB16I),W===i.INT&&(q=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),W===i.UNSIGNED_INT&&(q=i.RGBA32UI),W===i.BYTE&&(q=i.RGBA8I),W===i.SHORT&&(q=i.RGBA16I),W===i.INT&&(q=i.RGBA32I)),M===i.RGB&&(W===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),M===i.RGBA){let Te=K?Ks:Ye.getTransfer(J);W===i.FLOAT&&(q=i.RGBA32F),W===i.HALF_FLOAT&&(q=i.RGBA16F),W===i.UNSIGNED_BYTE&&(q=Te===Qe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function g(C,M){let W;return C?M===null||M===ui||M===xs?W=i.DEPTH24_STENCIL8:M===vn?W=i.DEPTH32F_STENCIL8:M===gs&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===ui||M===xs?W=i.DEPTH_COMPONENT24:M===vn?W=i.DEPTH_COMPONENT32F:M===gs&&(W=i.DEPTH_COMPONENT16),W}function T(C,M){return _(C)===!0||C.isFramebufferTexture&&C.minFilter!==Xt&&C.minFilter!==gn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function E(C){let M=C.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&d.delete(M)}function A(C){let M=C.target;M.removeEventListener("dispose",A),x(M)}function I(C){let M=n.get(C);if(M.__webglInit===void 0)return;let W=C.source,J=u.get(W);if(J){let K=J[M.__cacheKey];K.usedTimes--,K.usedTimes===0&&w(C),Object.keys(J).length===0&&u.delete(W)}n.remove(C)}function w(C){let M=n.get(C);i.deleteTexture(M.__webglTexture);let W=C.source,J=u.get(W);delete J[M.__cacheKey],a.memory.textures--}function x(C){let M=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let K=0;K<M.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[J][K]);else i.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)i.deleteFramebuffer(M.__webglFramebuffer[J]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let W=C.textures;for(let J=0,K=W.length;J<K;J++){let q=n.get(W[J]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(C)}let R=0;function P(){R=0}function D(){let C=R;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),R+=1,C}function N(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){let W=n.get(C);if(C.isVideoTexture&&Fe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,C,M);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function G(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Y(W,C,M);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function j(C,M){let W=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){Y(W,C,M);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function V(C,M){let W=n.get(C);if(C.version>0&&W.__version!==C.version){$(W,C,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}let ee={[as]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[ca]:i.MIRRORED_REPEAT},oe={[Xt]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},ve={[Gd]:i.NEVER,[$d]:i.ALWAYS,[Xd]:i.LESS,[$l]:i.LEQUAL,[qd]:i.EQUAL,[Zd]:i.GEQUAL,[Yd]:i.GREATER,[Jd]:i.NOTEQUAL};function Se(C,M){if(M.type===vn&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===gn||M.magFilter===Za||M.magFilter===br||M.magFilter===hi||M.minFilter===gn||M.minFilter===Za||M.minFilter===br||M.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ee[M.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ee[M.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ee[M.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,oe[M.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==br&&M.minFilter!==hi||M.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ne(C,M){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",E));let J=M.source,K=u.get(J);K===void 0&&(K={},u.set(J,K));let q=N(M);if(q!==C.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),K[q].usedTimes++;let Te=K[C.__cacheKey];Te!==void 0&&(K[C.__cacheKey].usedTimes--,Te.usedTimes===0&&w(M)),C.__cacheKey=q,C.__webglTexture=K[q].texture}return W}function qe(C,M,W){return Math.floor(Math.floor(C/W)/M)}function ze(C,M,W,J){let q=C.updateRanges;if(q.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,W,J,M.data);else{q.sort((ie,he)=>ie.start-he.start);let Te=0;for(let ie=1;ie<q.length;ie++){let he=q[Te],De=q[ie],be=he.start+he.count,ce=qe(De.start,M.width,4),We=qe(he.start,M.width,4);De.start<=be+1&&ce===We&&qe(De.start+De.count-1,M.width,4)===ce?he.count=Math.max(he.count,De.start+De.count-he.start):(++Te,q[Te]=De)}q.length=Te+1;let re=i.getParameter(i.UNPACK_ROW_LENGTH),Me=i.getParameter(i.UNPACK_SKIP_PIXELS),we=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ie=0,he=q.length;ie<he;ie++){let De=q[ie],be=Math.floor(De.start/4),ce=Math.ceil(De.count/4),We=be%M.width,L=Math.floor(be/M.width),se=ce,ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,We),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),t.texSubImage2D(i.TEXTURE_2D,0,We,L,se,ae,W,J,M.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,re),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Me),i.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function Y(C,M,W){let J=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=i.TEXTURE_3D);let K=Ne(C,M),q=M.source;t.bindTexture(J,C.__webglTexture,i.TEXTURE0+W);let Te=n.get(q);if(q.version!==Te.__version||K===!0){t.activeTexture(i.TEXTURE0+W);let re=Ye.getPrimaries(Ye.workingColorSpace),Me=M.colorSpace===Hn?null:Ye.getPrimaries(M.colorSpace),we=M.colorSpace===Hn||re===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ie=y(M.image,!1,s.maxTextureSize);ie=ot(M,ie);let he=r.convert(M.format,M.colorSpace),De=r.convert(M.type),be=v(M.internalFormat,he,De,M.colorSpace,M.isVideoTexture);Se(J,M);let ce,We=M.mipmaps,L=M.isVideoTexture!==!0,se=Te.__version===void 0||K===!0,ae=q.dataReady,me=T(M,ie);if(M.isDepthTexture)be=g(M.format===vs,M.type),se&&(L?t.texStorage2D(i.TEXTURE_2D,1,be,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,he,De,null));else if(M.isDataTexture)if(We.length>0){L&&se&&t.texStorage2D(i.TEXTURE_2D,me,be,We[0].width,We[0].height);for(let te=0,Z=We.length;te<Z;te++)ce=We[te],L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,he,De,ce.data):t.texImage2D(i.TEXTURE_2D,te,be,ce.width,ce.height,0,he,De,ce.data);M.generateMipmaps=!1}else L?(se&&t.texStorage2D(i.TEXTURE_2D,me,be,ie.width,ie.height),ae&&ze(M,ie,he,De)):t.texImage2D(i.TEXTURE_2D,0,be,ie.width,ie.height,0,he,De,ie.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){L&&se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,We[0].width,We[0].height,ie.depth);for(let te=0,Z=We.length;te<Z;te++)if(ce=We[te],M.format!==ln)if(he!==null)if(L){if(ae)if(M.layerUpdates.size>0){let xe=ic(ce.width,ce.height,M.format,M.type);for(let Be of M.layerUpdates){let at=ce.data.subarray(Be*xe/ce.data.BYTES_PER_ELEMENT,(Be+1)*xe/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,Be,ce.width,ce.height,1,he,at)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,he,ce.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,te,be,ce.width,ce.height,ie.depth,0,ce.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,te,0,0,0,ce.width,ce.height,ie.depth,he,De,ce.data):t.texImage3D(i.TEXTURE_2D_ARRAY,te,be,ce.width,ce.height,ie.depth,0,he,De,ce.data)}else{L&&se&&t.texStorage2D(i.TEXTURE_2D,me,be,We[0].width,We[0].height);for(let te=0,Z=We.length;te<Z;te++)ce=We[te],M.format!==ln?he!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,he,ce.data):t.compressedTexImage2D(i.TEXTURE_2D,te,be,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,ce.width,ce.height,he,De,ce.data):t.texImage2D(i.TEXTURE_2D,te,be,ce.width,ce.height,0,he,De,ce.data)}else if(M.isDataArrayTexture)if(L){if(se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,be,ie.width,ie.height,ie.depth),ae)if(M.layerUpdates.size>0){let te=ic(ie.width,ie.height,M.format,M.type);for(let Z of M.layerUpdates){let xe=ie.data.subarray(Z*te/ie.data.BYTES_PER_ELEMENT,(Z+1)*te/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ie.width,ie.height,1,he,De,xe)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,he,De,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,ie.width,ie.height,ie.depth,0,he,De,ie.data);else if(M.isData3DTexture)L?(se&&t.texStorage3D(i.TEXTURE_3D,me,be,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,he,De,ie.data)):t.texImage3D(i.TEXTURE_3D,0,be,ie.width,ie.height,ie.depth,0,he,De,ie.data);else if(M.isFramebufferTexture){if(se)if(L)t.texStorage2D(i.TEXTURE_2D,me,be,ie.width,ie.height);else{let te=ie.width,Z=ie.height;for(let xe=0;xe<me;xe++)t.texImage2D(i.TEXTURE_2D,xe,be,te,Z,0,he,De,null),te>>=1,Z>>=1}}else if(We.length>0){if(L&&se){let te=pt(We[0]);t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height)}for(let te=0,Z=We.length;te<Z;te++)ce=We[te],L?ae&&t.texSubImage2D(i.TEXTURE_2D,te,0,0,he,De,ce):t.texImage2D(i.TEXTURE_2D,te,be,he,De,ce);M.generateMipmaps=!1}else if(L){if(se){let te=pt(ie);t.texStorage2D(i.TEXTURE_2D,me,be,te.width,te.height)}ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,De,ie)}else t.texImage2D(i.TEXTURE_2D,0,be,he,De,ie);_(M)&&p(J),Te.__version=q.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function $(C,M,W){if(M.image.length!==6)return;let J=Ne(C,M),K=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+W);let q=n.get(K);if(K.version!==q.__version||J===!0){t.activeTexture(i.TEXTURE0+W);let Te=Ye.getPrimaries(Ye.workingColorSpace),re=M.colorSpace===Hn?null:Ye.getPrimaries(M.colorSpace),Me=M.colorSpace===Hn||Te===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let we=M.isCompressedTexture||M.image[0].isCompressedTexture,ie=M.image[0]&&M.image[0].isDataTexture,he=[];for(let Z=0;Z<6;Z++)!we&&!ie?he[Z]=y(M.image[Z],!0,s.maxCubemapSize):he[Z]=ie?M.image[Z].image:M.image[Z],he[Z]=ot(M,he[Z]);let De=he[0],be=r.convert(M.format,M.colorSpace),ce=r.convert(M.type),We=v(M.internalFormat,be,ce,M.colorSpace),L=M.isVideoTexture!==!0,se=q.__version===void 0||J===!0,ae=K.dataReady,me=T(M,De);Se(i.TEXTURE_CUBE_MAP,M);let te;if(we){L&&se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,We,De.width,De.height);for(let Z=0;Z<6;Z++){te=he[Z].mipmaps;for(let xe=0;xe<te.length;xe++){let Be=te[xe];M.format!==ln?be!==null?L?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Be.width,Be.height,be,Be.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,We,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,Be.width,Be.height,be,ce,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,We,Be.width,Be.height,0,be,ce,Be.data)}}}else{if(te=M.mipmaps,L&&se){te.length>0&&me++;let Z=pt(he[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,We,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ie){L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,he[Z].width,he[Z].height,be,ce,he[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,he[Z].width,he[Z].height,0,be,ce,he[Z].data);for(let xe=0;xe<te.length;xe++){let at=te[xe].image[Z].image;L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,at.width,at.height,be,ce,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,We,at.width,at.height,0,be,ce,at.data)}}else{L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,be,ce,he[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,We,be,ce,he[Z]);for(let xe=0;xe<te.length;xe++){let Be=te[xe];L?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,be,ce,Be.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,We,be,ce,Be.image[Z])}}}_(M)&&p(i.TEXTURE_CUBE_MAP),q.__version=K.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function fe(C,M,W,J,K,q){let Te=r.convert(W.format,W.colorSpace),re=r.convert(W.type),Me=v(W.internalFormat,Te,re,W.colorSpace),we=n.get(M),ie=n.get(W);if(ie.__renderTarget=M,!we.__hasExternalTextures){let he=Math.max(1,M.width>>q),De=Math.max(1,M.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,Me,he,De,M.depth,0,Te,re,null):t.texImage2D(K,q,Me,he,De,0,Te,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,ie.__webglTexture,0,nt(M)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,ie.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,K=J&&J.isDepthTexture?J.type:null,q=g(M.stencilBuffer,K),Te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=nt(M);ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,q,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,C)}else{let J=M.textures;for(let K=0;K<J.length;K++){let q=J[K],Te=r.convert(q.format,q.colorSpace),re=r.convert(q.type),Me=v(q.internalFormat,Te,re,q.colorSpace),we=nt(M);W&&ge(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,we,Me,M.width,M.height):ge(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,we,Me,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Me,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let K=J.__webglTexture,q=nt(M);if(M.depthTexture.format===os)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(M.depthTexture.format===vs)ge(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function He(C){let M=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let K=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),M.__depthDisposeCallback=K}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let J=C.texture.mipmaps;J&&J.length>0?ye(M.__webglFramebuffer[0],C):ye(M.__webglFramebuffer,C)}else if(W){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=i.createRenderbuffer(),Ie(M.__webglDepthbuffer[J],C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else{let J=C.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ie(M.__webglDepthbuffer,C,!1);else{let K=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(C,M,W){let J=n.get(C);M!==void 0&&fe(J.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&He(C)}function k(C){let M=C.texture,W=n.get(C),J=n.get(M);C.addEventListener("dispose",A);let K=C.textures,q=C.isWebGLCubeRenderTarget===!0,Te=K.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=M.version,a.memory.textures++),q){W.__webglFramebuffer=[];for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[re]=[];for(let Me=0;Me<M.mipmaps.length;Me++)W.__webglFramebuffer[re][Me]=i.createFramebuffer()}else W.__webglFramebuffer[re]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let re=0;re<M.mipmaps.length;re++)W.__webglFramebuffer[re]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Te)for(let re=0,Me=K.length;re<Me;re++){let we=n.get(K[re]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&ge(C)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let Me=K[re];W.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[re]);let we=r.convert(Me.format,Me.colorSpace),ie=r.convert(Me.type),he=v(Me.internalFormat,we,ie,Me.colorSpace,C.isXRRenderTarget===!0),De=nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,he,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,W.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(W.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Se(i.TEXTURE_CUBE_MAP,M);for(let re=0;re<6;re++)if(M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)fe(W.__webglFramebuffer[re][Me],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Me);else fe(W.__webglFramebuffer[re],C,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);_(M)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let re=0,Me=K.length;re<Me;re++){let we=K[re],ie=n.get(we),he=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ie.__webglTexture),Se(he,we),fe(W.__webglFramebuffer,C,we,i.COLOR_ATTACHMENT0+re,he,0),_(we)&&p(he)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(re=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,J.__webglTexture),Se(re,M),M.mipmaps&&M.mipmaps.length>0)for(let Me=0;Me<M.mipmaps.length;Me++)fe(W.__webglFramebuffer[Me],C,M,i.COLOR_ATTACHMENT0,re,Me);else fe(W.__webglFramebuffer,C,M,i.COLOR_ATTACHMENT0,re,0);_(M)&&p(re),t.unbindTexture()}C.depthBuffer&&He(C)}function tt(C){let M=C.textures;for(let W=0,J=M.length;W<J;W++){let K=M[W];if(_(K)){let q=S(C),Te=n.get(K).__webglTexture;t.bindTexture(q,Te),p(q),t.unbindTexture()}}}let Le=[],Pe=[];function ue(C){if(C.samples>0){if(ge(C)===!1){let M=C.textures,W=C.width,J=C.height,K=i.COLOR_BUFFER_BIT,q=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(C),re=M.length>1;if(re)for(let we=0;we<M.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let Me=C.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let we=0;we<M.length;we++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ie=n.get(M[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ie,0)}i.blitFramebuffer(0,0,W,J,0,0,W,J,K,i.NEAREST),c===!0&&(Le.length=0,Pe.length=0,Le.push(i.COLOR_ATTACHMENT0+we),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Le.push(q),Pe.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let we=0;we<M.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,Te.__webglColorRenderbuffer[we]);let ie=n.get(M[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let M=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function nt(C){return Math.min(s.maxSamples,C.samples)}function ge(C){let M=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Fe(C){let M=a.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function ot(C,M){let W=C.colorSpace,J=C.format,K=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Ei&&W!==Hn&&(Ye.getTransfer(W)===Qe?(J!==ln||K!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=_t,this.setupRenderTarget=k,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ge}function F1(i,e){function t(n,s=Hn){let r,a=Ye.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ka)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ql)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hl)return i.BYTE;if(n===Gl)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===$a)return i.INT;if(n===ui)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===_s)return i.HALF_FLOAT;if(n===Yl)return i.ALPHA;if(n===Jl)return i.RGB;if(n===ln)return i.RGBA;if(n===os)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Qa)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===Zl)return i.RG;if(n===to)return i.RG_INTEGER;if(n===no)return i.RGBA_INTEGER;if(n===Sr||n===Tr||n===Er||n===Ar)if(a===Qe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===io||n===so||n===ro||n===ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===oo||n===lo||n===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===oo||n===lo)return a===Qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===co)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo||n===wo||n===bo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ho)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===po)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===go)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_o)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bo)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===Qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Eo||n===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return a===Qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Co||n===Ro||n===Io||n===Po)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Co)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Po)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var B1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O1=`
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

}`,gc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:B1,fragmentShader:O1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_c=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,m=null,y=typeof XRWebGLBinding<"u",_=new gc,p={},S=t.getContextAttributes(),v=null,g=null,T=[],E=[],A=new Ee,I=null,w=new Pt;w.viewport=new ut;let x=new Pt;x.viewport=new ut;let R=[w,x],P=new Fa,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let $=T[Y];return $===void 0&&($=new ds,T[Y]=$),$.getTargetRaySpace()},this.getControllerGrip=function(Y){let $=T[Y];return $===void 0&&($=new ds,T[Y]=$),$.getGripSpace()},this.getHand=function(Y){let $=T[Y];return $===void 0&&($=new ds,T[Y]=$),$.getHandSpace()};function X(Y){let $=E.indexOf(Y.inputSource);if($===-1)return;let fe=T[$];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,l||a),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",j);for(let Y=0;Y<T.length;Y++){let $=E[Y];$!==null&&(E[Y]=null,T[Y].disconnect($))}D=null,N=null,_.reset();for(let Y in p)delete p[Y];e.setRenderTarget(v),f=null,u=null,h=null,s=null,g=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",G),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ie=null,ye=null;S.depth&&(ye=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=S.stencil?vs:os,Ie=S.stencil?xs:ui);let He={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(He),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),g=new bn(u.textureWidth,u.textureHeight,{format:ln,type:xn,depthTexture:new dr(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new bn(f.framebufferWidth,f.framebufferHeight,{format:ln,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Y){for(let $=0;$<Y.removed.length;$++){let fe=Y.removed[$],Ie=E.indexOf(fe);Ie>=0&&(E[Ie]=null,T[Ie].disconnect(fe))}for(let $=0;$<Y.added.length;$++){let fe=Y.added[$],Ie=E.indexOf(fe);if(Ie===-1){for(let He=0;He<T.length;He++)if(He>=E.length){E.push(fe),Ie=He;break}else if(E[He]===null){E[He]=fe,Ie=He;break}if(Ie===-1)break}let ye=T[Ie];ye&&ye.connect(fe)}}let V=new U,ee=new U;function oe(Y,$,fe){V.setFromMatrixPosition($.matrixWorld),ee.setFromMatrixPosition(fe.matrixWorld);let Ie=V.distanceTo(ee),ye=$.projectionMatrix.elements,He=fe.projectionMatrix.elements,_t=ye[14]/(ye[10]-1),k=ye[14]/(ye[10]+1),tt=(ye[9]+1)/ye[5],Le=(ye[9]-1)/ye[5],Pe=(ye[8]-1)/ye[0],ue=(He[8]+1)/He[0],nt=_t*Pe,ge=_t*ue,Fe=Ie/(-Pe+ue),ot=Fe*-Pe;if($.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ot),Y.translateZ(Fe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ye[10]===-1)Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let pt=_t+Fe,C=k+Fe,M=nt-ot,W=ge+(Ie-ot),J=tt*k/C*pt,K=Le*k/C*pt;Y.projectionMatrix.makePerspective(M,W,J,K,pt,C),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ve(Y,$){$===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices($.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let $=Y.near,fe=Y.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(fe=_.depthFar)),P.near=x.near=w.near=$,P.far=x.far=w.far=fe,(D!==P.near||N!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=Y.layers.mask|6,w.layers.mask=P.layers.mask&3,x.layers.mask=P.layers.mask&5;let Ie=Y.parent,ye=P.cameras;ve(P,Ie);for(let He=0;He<ye.length;He++)ve(ye[He],Ie);ye.length===2?oe(P,w,x):P.projectionMatrix.copy(w.projectionMatrix),Se(Y,P,Ie)};function Se(Y,$,fe){fe===null?Y.matrix.copy($.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply($.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy($.projectionMatrix),Y.projectionMatrixInverse.copy($.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ha*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(Y){return p[Y]};let Ne=null;function qe(Y,$){if(d=$.getViewerPose(l||a),m=$,d!==null){let fe=d.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let Ie=!1;fe.length!==P.cameras.length&&(P.cameras.length=0,Ie=!0);for(let k=0;k<fe.length;k++){let tt=fe[k],Le=null;if(f!==null)Le=f.getViewport(tt);else{let ue=h.getViewSubImage(u,tt);Le=ue.viewport,k===0&&(e.setRenderTargetTextures(g,ue.colorTexture,ue.depthStencilTexture),e.setRenderTarget(g))}let Pe=R[k];Pe===void 0&&(Pe=new Pt,Pe.layers.enable(k),Pe.viewport=new ut,R[k]=Pe),Pe.matrix.fromArray(tt.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(tt.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),k===0&&(P.matrix.copy(Pe.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Ie===!0&&P.cameras.push(Pe)}let ye=s.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=n.getBinding();let k=h.getDepthInformation(fe[0]);k&&k.isValid&&k.texture&&_.init(k,s.renderState)}if(ye&&ye.includes("camera-access")&&y){e.state.unbindTexture(),h=n.getBinding();for(let k=0;k<fe.length;k++){let tt=fe[k].camera;if(tt){let Le=p[tt];Le||(Le=new hr,p[tt]=Le);let Pe=h.getCameraImage(tt);Le.sourceTexture=Pe}}}}for(let fe=0;fe<T.length;fe++){let Ie=E[fe],ye=T[fe];Ie!==null&&ye!==void 0&&ye.update(Ie,$,l||a)}Ne&&Ne(Y,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),m=null}let ze=new Th;ze.setAnimationLoop(qe),this.setAnimationLoop=function(Y){Ne=Y},this.dispose=function(){}}},Di=new qt,W1=new et;function z1(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,Ql(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,S,v,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(_,p):p.isMeshToonMaterial?(r(_,p),h(_,p)):p.isMeshPhongMaterial?(r(_,p),d(_,p)):p.isMeshStandardMaterial?(r(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,g)):p.isMeshMatcapMaterial?(r(_,p),m(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),y(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,S,v):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Et&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Et&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let S=e.get(p),v=S.envMap,g=S.envMapRotation;v&&(_.envMap.value=v,Di.copy(g),Di.x*=-1,Di.y*=-1,Di.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),_.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(Di)),_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,S,v){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*S,_.scale.value=v*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function d(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,S){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Et&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=S.texture,_.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,p){p.matcap&&(_.matcap.value=p.matcap)}function y(_,p){let S=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(S.matrixWorld),_.nearDistance.value=S.shadow.camera.near,_.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V1(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,v){let g=v.program;n.uniformBlockBinding(S,g)}function l(S,v){let g=s[S.id];g===void 0&&(m(S),g=d(S),s[S.id]=g,S.addEventListener("dispose",_));let T=v.program;n.updateUBOMapping(S,T);let E=e.render.frame;r[S.id]!==E&&(u(S),r[S.id]=E)}function d(S){let v=h();S.__bindingPointIndex=v;let g=i.createBuffer(),T=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,g),g}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){let v=s[S.id],g=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let E=0,A=g.length;E<A;E++){let I=Array.isArray(g[E])?g[E]:[g[E]];for(let w=0,x=I.length;w<x;w++){let R=I[w];if(f(R,E,w,T)===!0){let P=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],N=0;for(let X=0;X<D.length;X++){let G=D[X],j=y(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,P+N,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,N),N+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,v,g,T){let E=S.value,A=v+"_"+g;if(T[A]===void 0)return typeof E=="number"||typeof E=="boolean"?T[A]=E:T[A]=E.clone(),!0;{let I=T[A];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return T[A]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function m(S){let v=S.uniforms,g=0,T=16;for(let A=0,I=v.length;A<I;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let x=0,R=w.length;x<R;x++){let P=w[x],D=Array.isArray(P.value)?P.value:[P.value];for(let N=0,X=D.length;N<X;N++){let G=D[N],j=y(G),V=g%T,ee=V%j.boundary,oe=V+ee;g+=ee,oe!==0&&T-oe<j.storage&&(g+=T-oe),P.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=g,g+=j.storage}}}let E=g%T;return E>0&&(g+=T-E),S.__size=g,S.__cache={},this}function y(S){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function _(S){let v=S.target;v.removeEventListener("dispose",_);let g=a.indexOf(v.__bindingPointIndex);a.splice(g,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Fo=class{constructor(e={}){let{canvas:t=jd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),y=new Int32Array(4),_=null,p=null,S=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,T=!1;this._outputColorSpace=Tt;let E=0,A=0,I=null,w=-1,x=null,R=new ut,P=new ut,D=null,N=new Re(0),X=0,G=t.width,j=t.height,V=1,ee=null,oe=null,ve=new ut(0,0,G,j),Se=new ut(0,0,G,j),Ne=!1,qe=new us,ze=!1,Y=!1,$=new et,fe=new U,Ie=new ut,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function _t(){return I===null?V:1}let k=n;function tt(b,F){return t.getContext(b,F)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",me,!1),t.addEventListener("webglcontextcreationerror",te,!1),k===null){let F="webgl2";if(k=tt(F,b),k===null)throw tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Le,Pe,ue,nt,ge,Fe,ot,pt,C,M,W,J,K,q,Te,re,Me,we,ie,he,De,be,ce,We;function L(){Le=new a0(k),Le.init(),be=new F1(k,Le),Pe=new Qm(k,Le,e,be),ue=new U1(k,Le),Pe.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),nt=new c0(k),ge=new w1,Fe=new N1(k,Le,ue,ge,Pe,be,nt),ot=new t0(g),pt=new r0(g),C=new mf(k),ce=new jm(k,C),M=new o0(k,C,nt,ce),W=new h0(k,M,C,nt),ie=new d0(k,Pe,Fe),re=new e0(ge),J=new M1(g,ot,pt,Le,Pe,ce,re),K=new z1(g,ge),q=new S1,Te=new I1(Le),we=new $m(g,ot,pt,ue,W,f,c),Me=new D1(g,W,Pe),We=new V1(k,nt,Pe,ue),he=new Km(k,Le,nt),De=new l0(k,Le,nt),nt.programs=J.programs,g.capabilities=Pe,g.extensions=Le,g.properties=ge,g.renderLists=q,g.shadowMap=Me,g.state=ue,g.info=nt}L();let se=new _c(g,k);this.xr=se,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let b=Le.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Le.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(G,j,!1))},this.getSize=function(b){return b.set(G,j)},this.setSize=function(b,F,z=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,j=F,t.width=Math.floor(b*V),t.height=Math.floor(F*V),z===!0&&(t.style.width=b+"px",t.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(G*V,j*V).floor()},this.setDrawingBufferSize=function(b,F,z){G=b,j=F,V=z,t.width=Math.floor(b*z),t.height=Math.floor(F*z),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(ve)},this.setViewport=function(b,F,z,H){b.isVector4?ve.set(b.x,b.y,b.z,b.w):ve.set(b,F,z,H),ue.viewport(R.copy(ve).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Se)},this.setScissor=function(b,F,z,H){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,F,z,H),ue.scissor(P.copy(Se).multiplyScalar(V).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(b){ue.setScissorTest(Ne=b)},this.setOpaqueSort=function(b){ee=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,z=!0){let H=0;if(b){let B=!1;if(I!==null){let ne=I.texture.format;B=ne===no||ne===to||ne===eo}if(B){let ne=I.texture.type,de=ne===xn||ne===ui||ne===gs||ne===xs||ne===ja||ne===Ka,_e=we.getClearColor(),pe=we.getClearAlpha(),ke=_e.r,Ue=_e.g,Ae=_e.b;de?(m[0]=ke,m[1]=Ue,m[2]=Ae,m[3]=pe,k.clearBufferuiv(k.COLOR,0,m)):(y[0]=ke,y[1]=Ue,y[2]=Ae,y[3]=pe,k.clearBufferiv(k.COLOR,0,y))}else H|=k.COLOR_BUFFER_BIT}F&&(H|=k.DEPTH_BUFFER_BIT),z&&(H|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",me,!1),t.removeEventListener("webglcontextcreationerror",te,!1),we.dispose(),q.dispose(),Te.dispose(),ge.dispose(),ot.dispose(),pt.dispose(),W.dispose(),ce.dispose(),We.dispose(),J.dispose(),se.dispose(),se.removeEventListener("sessionstart",Mn),se.removeEventListener("sessionend",Fc),_i.stop()};function ae(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function me(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=nt.autoReset,F=Me.enabled,z=Me.autoUpdate,H=Me.needsUpdate,B=Me.type;L(),nt.autoReset=b,Me.enabled=F,Me.autoUpdate=z,Me.needsUpdate=H,Me.type=B}function te(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Z(b){let F=b.target;F.removeEventListener("dispose",Z),xe(F)}function xe(b){Be(b),ge.remove(b)}function Be(b){let F=ge.get(b).programs;F!==void 0&&(F.forEach(function(z){J.releaseProgram(z)}),b.isShaderMaterial&&J.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,z,H,B,ne){F===null&&(F=ye);let de=B.isMesh&&B.matrixWorld.determinant()<0,_e=mu(b,F,z,H,B);ue.setMaterial(H,de);let pe=z.index,ke=1;if(H.wireframe===!0){if(pe=M.getWireframeAttribute(z),pe===void 0)return;ke=2}let Ue=z.drawRange,Ae=z.attributes.position,Xe=Ue.start*ke,it=(Ue.start+Ue.count)*ke;ne!==null&&(Xe=Math.max(Xe,ne.start*ke),it=Math.min(it,(ne.start+ne.count)*ke)),pe!==null?(Xe=Math.max(Xe,0),it=Math.min(it,pe.count)):Ae!=null&&(Xe=Math.max(Xe,0),it=Math.min(it,Ae.count));let ft=it-Xe;if(ft<0||ft===1/0)return;ce.setup(B,H,_e,z,pe);let lt,st=he;if(pe!==null&&(lt=C.get(pe),st=De,st.setIndex(lt)),B.isMesh)H.wireframe===!0?(ue.setLineWidth(H.wireframeLinewidth*_t()),st.setMode(k.LINES)):st.setMode(k.TRIANGLES);else if(B.isLine){let Ce=H.linewidth;Ce===void 0&&(Ce=1),ue.setLineWidth(Ce*_t()),B.isLineSegments?st.setMode(k.LINES):B.isLineLoop?st.setMode(k.LINE_LOOP):st.setMode(k.LINE_STRIP)}else B.isPoints?st.setMode(k.POINTS):B.isSprite&&st.setMode(k.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),st.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Le.get("WEBGL_multi_draw"))st.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ce=B._multiDrawStarts,dt=B._multiDrawCounts,Ze=B._multiDrawCount,Jt=pe?C.get(pe).bytesPerElement:1,Xi=ge.get(H).currentProgram.getUniforms();for(let Zt=0;Zt<Ze;Zt++)Xi.setValue(k,"_gl_DrawID",Zt),st.render(Ce[Zt]/Jt,dt[Zt])}else if(B.isInstancedMesh)st.renderInstances(Xe,ft,B.count);else if(z.isInstancedBufferGeometry){let Ce=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,dt=Math.min(z.instanceCount,Ce);st.renderInstances(Xe,ft,dt)}else st.render(Xe,ft)};function at(b,F,z){b.transparent===!0&&b.side===At&&b.forceSinglePass===!1?(b.side=Et,b.needsUpdate=!0,Or(b,F,z),b.side=mn,b.needsUpdate=!0,Or(b,F,z),b.side=At):Or(b,F,z)}this.compile=function(b,F,z=null){z===null&&(z=b),p=Te.get(z),p.init(F),v.push(p),z.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==z&&b.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let H=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ne=B.material;if(ne)if(Array.isArray(ne))for(let de=0;de<ne.length;de++){let _e=ne[de];at(_e,z,B),H.add(_e)}else at(ne,z,B),H.add(ne)}),p=v.pop(),H},this.compileAsync=function(b,F,z=null){let H=this.compile(b,F,z);return new Promise(B=>{function ne(){if(H.forEach(function(de){ge.get(de).currentProgram.isReady()&&H.delete(de)}),H.size===0){B(b);return}setTimeout(ne,10)}Le.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let je=null;function Rn(b){je&&je(b)}function Mn(){_i.stop()}function Fc(){_i.start()}let _i=new Th;_i.setAnimationLoop(Rn),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(b){je=b,se.setAnimationLoop(b),b===null?_i.stop():_i.start()},se.addEventListener("sessionstart",Mn),se.addEventListener("sessionend",Fc),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(F),F=se.getCamera()),b.isScene===!0&&b.onBeforeRender(g,b,F,I),p=Te.get(b,v.length),p.init(F),v.push(p),$.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),qe.setFromProjectionMatrix($,pn,F.reversedDepth),Y=this.localClippingEnabled,ze=re.init(this.clippingPlanes,Y),_=q.get(b,S.length),_.init(),S.push(_),se.enabled===!0&&se.isPresenting===!0){let ne=g.xr.getDepthSensingMesh();ne!==null&&el(ne,F,-1/0,g.sortObjects)}el(b,F,0,g.sortObjects),_.finish(),g.sortObjects===!0&&_.sort(ee,oe),He=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,He&&we.addToRenderList(_,b),this.info.render.frame++,ze===!0&&re.beginShadows();let z=p.state.shadowsArray;Me.render(z,b,F),ze===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=_.opaque,B=_.transmissive;if(p.setupLights(),F.isArrayCamera){let ne=F.cameras;if(B.length>0)for(let de=0,_e=ne.length;de<_e;de++){let pe=ne[de];Oc(H,B,b,pe)}He&&we.render(b);for(let de=0,_e=ne.length;de<_e;de++){let pe=ne[de];Bc(_,b,pe,pe.viewport)}}else B.length>0&&Oc(H,B,b,F),He&&we.render(b),Bc(_,b,F);I!==null&&A===0&&(Fe.updateMultisampleRenderTarget(I),Fe.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(g,b,F),ce.resetDefaultState(),w=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],ze===!0&&re.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?_=S[S.length-1]:_=null};function el(b,F,z,H){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||qe.intersectsSprite(b)){H&&Ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4($);let de=W.update(b),_e=b.material;_e.visible&&_.push(b,de,_e,z,Ie.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||qe.intersectsObject(b))){let de=W.update(b),_e=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ie.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Ie.copy(de.boundingSphere.center)),Ie.applyMatrix4(b.matrixWorld).applyMatrix4($)),Array.isArray(_e)){let pe=de.groups;for(let ke=0,Ue=pe.length;ke<Ue;ke++){let Ae=pe[ke],Xe=_e[Ae.materialIndex];Xe&&Xe.visible&&_.push(b,de,Xe,z,Ie.z,Ae)}}else _e.visible&&_.push(b,de,_e,z,Ie.z,null)}}let ne=b.children;for(let de=0,_e=ne.length;de<_e;de++)el(ne[de],F,z,H)}function Bc(b,F,z,H){let B=b.opaque,ne=b.transmissive,de=b.transparent;p.setupLightsView(z),ze===!0&&re.setGlobalState(g.clippingPlanes,z),H&&ue.viewport(R.copy(H)),B.length>0&&Br(B,F,z),ne.length>0&&Br(ne,F,z),de.length>0&&Br(de,F,z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Oc(b,F,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float")?_s:xn,minFilter:hi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ye.workingColorSpace}));let ne=p.state.transmissionRenderTarget[H.id],de=H.viewport||R;ne.setSize(de.z*g.transmissionResolutionScale,de.w*g.transmissionResolutionScale);let _e=g.getRenderTarget(),pe=g.getActiveCubeFace(),ke=g.getActiveMipmapLevel();g.setRenderTarget(ne),g.getClearColor(N),X=g.getClearAlpha(),X<1&&g.setClearColor(16777215,.5),g.clear(),He&&we.render(z);let Ue=g.toneMapping;g.toneMapping=Vn;let Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ze===!0&&re.setGlobalState(g.clippingPlanes,H),Br(b,z,H),Fe.updateMultisampleRenderTarget(ne),Fe.updateRenderTargetMipmap(ne),Le.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let it=0,ft=F.length;it<ft;it++){let lt=F[it],st=lt.object,Ce=lt.geometry,dt=lt.material,Ze=lt.group;if(dt.side===At&&st.layers.test(H.layers)){let Jt=dt.side;dt.side=Et,dt.needsUpdate=!0,Wc(st,z,H,Ce,dt,Ze),dt.side=Jt,dt.needsUpdate=!0,Xe=!0}}Xe===!0&&(Fe.updateMultisampleRenderTarget(ne),Fe.updateRenderTargetMipmap(ne))}g.setRenderTarget(_e,pe,ke),g.setClearColor(N,X),Ae!==void 0&&(H.viewport=Ae),g.toneMapping=Ue}function Br(b,F,z){let H=F.isScene===!0?F.overrideMaterial:null;for(let B=0,ne=b.length;B<ne;B++){let de=b[B],_e=de.object,pe=de.geometry,ke=de.group,Ue=de.material;Ue.allowOverride===!0&&H!==null&&(Ue=H),_e.layers.test(z.layers)&&Wc(_e,F,z,pe,Ue,ke)}}function Wc(b,F,z,H,B,ne){b.onBeforeRender(g,F,z,H,B,ne),b.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(g,F,z,H,b,ne),B.transparent===!0&&B.side===At&&B.forceSinglePass===!1?(B.side=Et,B.needsUpdate=!0,g.renderBufferDirect(z,F,H,B,b,ne),B.side=mn,B.needsUpdate=!0,g.renderBufferDirect(z,F,H,B,b,ne),B.side=At):g.renderBufferDirect(z,F,H,B,b,ne),b.onAfterRender(g,F,z,H,B,ne)}function Or(b,F,z){F.isScene!==!0&&(F=ye);let H=ge.get(b),B=p.state.lights,ne=p.state.shadowsArray,de=B.state.version,_e=J.getParameters(b,B.state,ne,F,z),pe=J.getProgramCacheKey(_e),ke=H.programs;H.environment=b.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(b.isMeshStandardMaterial?pt:ot).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",Z),ke=new Map,H.programs=ke);let Ue=ke.get(pe);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===de)return Vc(b,_e),Ue}else _e.uniforms=J.getUniforms(b),b.onBeforeCompile(_e,g),Ue=J.acquireProgram(_e,pe),ke.set(pe,Ue),H.uniforms=_e.uniforms;let Ae=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=re.uniform),Vc(b,_e),H.needsLights=_u(b),H.lightsStateVersion=de,H.needsLights&&(Ae.ambientLightColor.value=B.state.ambient,Ae.lightProbe.value=B.state.probe,Ae.directionalLights.value=B.state.directional,Ae.directionalLightShadows.value=B.state.directionalShadow,Ae.spotLights.value=B.state.spot,Ae.spotLightShadows.value=B.state.spotShadow,Ae.rectAreaLights.value=B.state.rectArea,Ae.ltc_1.value=B.state.rectAreaLTC1,Ae.ltc_2.value=B.state.rectAreaLTC2,Ae.pointLights.value=B.state.point,Ae.pointLightShadows.value=B.state.pointShadow,Ae.hemisphereLights.value=B.state.hemi,Ae.directionalShadowMap.value=B.state.directionalShadowMap,Ae.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ae.spotShadowMap.value=B.state.spotShadowMap,Ae.spotLightMatrix.value=B.state.spotLightMatrix,Ae.spotLightMap.value=B.state.spotLightMap,Ae.pointShadowMap.value=B.state.pointShadowMap,Ae.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function zc(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=ws.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Vc(b,F){let z=ge.get(b);z.outputColorSpace=F.outputColorSpace,z.batching=F.batching,z.batchingColor=F.batchingColor,z.instancing=F.instancing,z.instancingColor=F.instancingColor,z.instancingMorph=F.instancingMorph,z.skinning=F.skinning,z.morphTargets=F.morphTargets,z.morphNormals=F.morphNormals,z.morphColors=F.morphColors,z.morphTargetsCount=F.morphTargetsCount,z.numClippingPlanes=F.numClippingPlanes,z.numIntersection=F.numClipIntersection,z.vertexAlphas=F.vertexAlphas,z.vertexTangents=F.vertexTangents,z.toneMapping=F.toneMapping}function mu(b,F,z,H,B){F.isScene!==!0&&(F=ye),Fe.resetTextureUnits();let ne=F.fog,de=H.isMeshStandardMaterial?F.environment:null,_e=I===null?g.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ei,pe=(H.isMeshStandardMaterial?pt:ot).get(H.envMap||de),ke=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ue=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ae=!!z.morphAttributes.position,Xe=!!z.morphAttributes.normal,it=!!z.morphAttributes.color,ft=Vn;H.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ft=g.toneMapping);let lt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=lt!==void 0?lt.length:0,Ce=ge.get(H),dt=p.state.lights;if(ze===!0&&(Y===!0||b!==x)){let Bt=b===x&&H.id===w;re.setState(H,b,Bt)}let Ze=!1;H.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==dt.state.version||Ce.outputColorSpace!==_e||B.isBatchedMesh&&Ce.batching===!1||!B.isBatchedMesh&&Ce.batching===!0||B.isBatchedMesh&&Ce.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ce.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ce.instancing===!1||!B.isInstancedMesh&&Ce.instancing===!0||B.isSkinnedMesh&&Ce.skinning===!1||!B.isSkinnedMesh&&Ce.skinning===!0||B.isInstancedMesh&&Ce.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ce.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ce.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ce.instancingMorph===!1&&B.morphTexture!==null||Ce.envMap!==pe||H.fog===!0&&Ce.fog!==ne||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==re.numPlanes||Ce.numIntersection!==re.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==Ue||Ce.morphTargets!==Ae||Ce.morphNormals!==Xe||Ce.morphColors!==it||Ce.toneMapping!==ft||Ce.morphTargetsCount!==st)&&(Ze=!0):(Ze=!0,Ce.__version=H.version);let Jt=Ce.currentProgram;Ze===!0&&(Jt=Or(H,F,B));let Xi=!1,Zt=!1,zs=!1,ht=Jt.getUniforms(),nn=Ce.uniforms;if(ue.useProgram(Jt.program)&&(Xi=!0,Zt=!0,zs=!0),H.id!==w&&(w=H.id,Zt=!0),Xi||x!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ht.setValue(k,"projectionMatrix",b.projectionMatrix),ht.setValue(k,"viewMatrix",b.matrixWorldInverse);let Ht=ht.map.cameraPosition;Ht!==void 0&&Ht.setValue(k,fe.setFromMatrixPosition(b.matrixWorld)),Pe.logarithmicDepthBuffer&&ht.setValue(k,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ht.setValue(k,"isOrthographic",b.isOrthographicCamera===!0),x!==b&&(x=b,Zt=!0,zs=!0)}if(B.isSkinnedMesh){ht.setOptional(k,B,"bindMatrix"),ht.setOptional(k,B,"bindMatrixInverse");let Bt=B.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),ht.setValue(k,"boneTexture",Bt.boneTexture,Fe))}B.isBatchedMesh&&(ht.setOptional(k,B,"batchingTexture"),ht.setValue(k,"batchingTexture",B._matricesTexture,Fe),ht.setOptional(k,B,"batchingIdTexture"),ht.setValue(k,"batchingIdTexture",B._indirectTexture,Fe),ht.setOptional(k,B,"batchingColorTexture"),B._colorsTexture!==null&&ht.setValue(k,"batchingColorTexture",B._colorsTexture,Fe));let sn=z.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ie.update(B,z,Jt),(Zt||Ce.receiveShadow!==B.receiveShadow)&&(Ce.receiveShadow=B.receiveShadow,ht.setValue(k,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(nn.envMap.value=pe,nn.flipEnvMap.value=pe.isCubeTexture&&pe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(nn.envMapIntensity.value=F.environmentIntensity),Zt&&(ht.setValue(k,"toneMappingExposure",g.toneMappingExposure),Ce.needsLights&&gu(nn,zs),ne&&H.fog===!0&&K.refreshFogUniforms(nn,ne),K.refreshMaterialUniforms(nn,H,V,j,p.state.transmissionRenderTarget[b.id]),ws.upload(k,zc(Ce),nn,Fe)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ws.upload(k,zc(Ce),nn,Fe),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ht.setValue(k,"center",B.center),ht.setValue(k,"modelViewMatrix",B.modelViewMatrix),ht.setValue(k,"normalMatrix",B.normalMatrix),ht.setValue(k,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Bt=H.uniformsGroups;for(let Ht=0,tl=Bt.length;Ht<tl;Ht++){let xi=Bt[Ht];We.update(xi,Jt),We.bind(xi,Jt)}}return Jt}function gu(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function _u(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,F,z){let H=ge.get(b);H.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),ge.get(b.texture).__webglTexture=F,ge.get(b.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:z,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let z=ge.get(b);z.__webglFramebuffer=F,z.__useDefaultFramebuffer=F===void 0};let xu=k.createFramebuffer();this.setRenderTarget=function(b,F=0,z=0){I=b,E=F,A=z;let H=!0,B=null,ne=!1,de=!1;if(b){let pe=ge.get(b);if(pe.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(k.FRAMEBUFFER,null),H=!1;else if(pe.__webglFramebuffer===void 0)Fe.setupRenderTarget(b);else if(pe.__hasExternalTextures)Fe.rebindTextures(b,ge.get(b.texture).__webglTexture,ge.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ae=b.depthTexture;if(pe.__boundDepthTexture!==Ae){if(Ae!==null&&ge.has(Ae)&&(b.width!==Ae.image.width||b.height!==Ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(de=!0);let Ue=ge.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ue[F])?B=Ue[F][z]:B=Ue[F],ne=!0):b.samples>0&&Fe.useMultisampledRTT(b)===!1?B=ge.get(b).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[z]:B=Ue,R.copy(b.viewport),P.copy(b.scissor),D=b.scissorTest}else R.copy(ve).multiplyScalar(V).floor(),P.copy(Se).multiplyScalar(V).floor(),D=Ne;if(z!==0&&(B=xu),ue.bindFramebuffer(k.FRAMEBUFFER,B)&&H&&ue.drawBuffers(b,B),ue.viewport(R),ue.scissor(P),ue.setScissorTest(D),ne){let pe=ge.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,pe.__webglTexture,z)}else if(de){let pe=F;for(let ke=0;ke<b.textures.length;ke++){let Ue=ge.get(b.textures[ke]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ke,Ue.__webglTexture,z,pe)}}else if(b!==null&&z!==0){let pe=ge.get(b.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,pe.__webglTexture,z)}w=-1},this.readRenderTargetPixels=function(b,F,z,H,B,ne,de,_e=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe){ue.bindFramebuffer(k.FRAMEBUFFER,pe);try{let ke=b.textures[_e],Ue=ke.format,Ae=ke.type;if(!Pe.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pe.textureTypeReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-H&&z>=0&&z<=b.height-B&&(b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e),k.readPixels(F,z,H,B,be.convert(Ue),be.convert(Ae),ne))}finally{let ke=I!==null?ge.get(I).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(b,F,z,H,B,ne,de,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ge.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(pe=pe[de]),pe)if(F>=0&&F<=b.width-H&&z>=0&&z<=b.height-B){ue.bindFramebuffer(k.FRAMEBUFFER,pe);let ke=b.textures[_e],Ue=ke.format,Ae=ke.type;if(!Pe.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pe.textureTypeReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xe=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Xe),k.bufferData(k.PIXEL_PACK_BUFFER,ne.byteLength,k.STREAM_READ),b.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+_e),k.readPixels(F,z,H,B,be.convert(Ue),be.convert(Ae),0);let it=I!==null?ge.get(I).__webglFramebuffer:null;ue.bindFramebuffer(k.FRAMEBUFFER,it);let ft=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Kd(k,ft,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Xe),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ne),k.deleteBuffer(Xe),k.deleteSync(ft),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,z=0){let H=Math.pow(2,-z),B=Math.floor(b.image.width*H),ne=Math.floor(b.image.height*H),de=F!==null?F.x:0,_e=F!==null?F.y:0;Fe.setTexture2D(b,0),k.copyTexSubImage2D(k.TEXTURE_2D,z,0,0,de,_e,B,ne),ue.unbindTexture()};let vu=k.createFramebuffer(),yu=k.createFramebuffer();this.copyTextureToTexture=function(b,F,z=null,H=null,B=0,ne=null){ne===null&&(B!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=B,B=0):ne=0);let de,_e,pe,ke,Ue,Ae,Xe,it,ft,lt=b.isCompressedTexture?b.mipmaps[ne]:b.image;if(z!==null)de=z.max.x-z.min.x,_e=z.max.y-z.min.y,pe=z.isBox3?z.max.z-z.min.z:1,ke=z.min.x,Ue=z.min.y,Ae=z.isBox3?z.min.z:0;else{let sn=Math.pow(2,-B);de=Math.floor(lt.width*sn),_e=Math.floor(lt.height*sn),b.isDataArrayTexture?pe=lt.depth:b.isData3DTexture?pe=Math.floor(lt.depth*sn):pe=1,ke=0,Ue=0,Ae=0}H!==null?(Xe=H.x,it=H.y,ft=H.z):(Xe=0,it=0,ft=0);let st=be.convert(F.format),Ce=be.convert(F.type),dt;F.isData3DTexture?(Fe.setTexture3D(F,0),dt=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Fe.setTexture2DArray(F,0),dt=k.TEXTURE_2D_ARRAY):(Fe.setTexture2D(F,0),dt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);let Ze=k.getParameter(k.UNPACK_ROW_LENGTH),Jt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Xi=k.getParameter(k.UNPACK_SKIP_PIXELS),Zt=k.getParameter(k.UNPACK_SKIP_ROWS),zs=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,lt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,lt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ke),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ue),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ae);let ht=b.isDataArrayTexture||b.isData3DTexture,nn=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let sn=ge.get(b),Bt=ge.get(F),Ht=ge.get(sn.__renderTarget),tl=ge.get(Bt.__renderTarget);ue.bindFramebuffer(k.READ_FRAMEBUFFER,Ht.__webglFramebuffer),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,tl.__webglFramebuffer);for(let xi=0;xi<pe;xi++)ht&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(b).__webglTexture,B,Ae+xi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(F).__webglTexture,ne,ft+xi)),k.blitFramebuffer(ke,Ue,de,_e,Xe,it,de,_e,k.DEPTH_BUFFER_BIT,k.NEAREST);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||ge.has(b)){let sn=ge.get(b),Bt=ge.get(F);ue.bindFramebuffer(k.READ_FRAMEBUFFER,vu),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,yu);for(let Ht=0;Ht<pe;Ht++)ht?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,sn.__webglTexture,B,Ae+Ht):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,sn.__webglTexture,B),nn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Bt.__webglTexture,ne,ft+Ht):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Bt.__webglTexture,ne),B!==0?k.blitFramebuffer(ke,Ue,de,_e,Xe,it,de,_e,k.COLOR_BUFFER_BIT,k.NEAREST):nn?k.copyTexSubImage3D(dt,ne,Xe,it,ft+Ht,ke,Ue,de,_e):k.copyTexSubImage2D(dt,ne,Xe,it,ke,Ue,de,_e);ue.bindFramebuffer(k.READ_FRAMEBUFFER,null),ue.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?k.texSubImage3D(dt,ne,Xe,it,ft,de,_e,pe,st,Ce,lt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D(dt,ne,Xe,it,ft,de,_e,pe,st,lt.data):k.texSubImage3D(dt,ne,Xe,it,ft,de,_e,pe,st,Ce,lt):b.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ne,Xe,it,de,_e,st,Ce,lt.data):b.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ne,Xe,it,lt.width,lt.height,st,lt.data):k.texSubImage2D(k.TEXTURE_2D,ne,Xe,it,de,_e,st,Ce,lt);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ze),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Jt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xi),k.pixelStorei(k.UNPACK_SKIP_ROWS,Zt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zs),ne===0&&F.generateMipmaps&&k.generateMipmap(dt),ue.unbindTexture()},this.initRenderTarget=function(b){ge.get(b).__webglFramebuffer===void 0&&Fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Fe.setTextureCube(b,0):b.isData3DTexture?Fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Fe.setTexture2DArray(b,0):Fe.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){E=0,A=0,I=null,ue.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ye._getUnpackColorSpace()}};var Ss=[{n:1,name:"ニシノフランケン",k:1,count:4,shots:3,rate:.16849999999999998,raw:-.34889928786706853,index:91.5,tau:1.2021857923497268},{n:2,name:"ブルージェイ",k:0,count:3,shots:1,rate:.04971428571428571,raw:.321406947189636,index:103.6,tau:1.0617760617760619},{n:3,name:"レゾルーティオ",k:0,count:3,shots:1,rate:.04971428571428571,raw:.22597772516004566,index:101.9,tau:1.0794896957801765},{n:4,name:"サトノハクマイ",k:0,count:2,shots:2,rate:.057999999999999996,raw:.2422515991471217,index:102.2,tau:1.076320939334638},{n:5,name:"ブレイクソロ",k:0,count:2,shots:1,rate:.057999999999999996,raw:-.034367721830408364,index:97.2,tau:1.131687242798354},{n:6,name:"ロンドンガーズ",k:1,count:4,shots:3,rate:.16849999999999998,raw:.25945052684966824,index:102.5,tau:1.0731707317073171},{n:7,name:"ティフォシ",k:0,count:3,shots:2,rate:.04971428571428571,raw:.19901955625712542,index:101.4,tau:1.0848126232741617},{n:8,name:"イッペイ",k:0,count:6,shots:2,rate:.0348,raw:.10853888403404341,index:99.8,tau:1.1022044088176353},{n:9,name:"カレンハウ",k:0,count:5,shots:2,rate:.03866666666666666,raw:.2857601004651105,index:103,tau:1.0679611650485437},{n:10,name:"トウシンマジック",k:1,count:2,shots:0,rate:.22466666666666665,raw:-.018833333333333317,index:97.5,tau:1.1282051282051282},{n:11,name:"ブラッドバローズ",k:0,count:3,shots:3,rate:.04971428571428571,raw:.4936132596685082,index:106.7,tau:1.0309278350515463},{n:12,name:"ラスゲアード",k:0,count:1,shots:0,rate:.0696,raw:.077,index:99.2,tau:1.1088709677419355},{n:13,name:"シェフザーデ",k:0,count:2,shots:1,rate:.057999999999999996,raw:.2669651741293533,index:102.6,tau:1.0721247563352827},{n:14,name:"ボーデコール",k:0,count:2,shots:1,rate:.057999999999999996,raw:-.05283582089552241,index:96.9,tau:1.135190918472652},{n:15,name:"ホウキフジ",k:2,count:2,shots:0,rate:.3913333333333333,raw:-.03419402985074626,index:97.2,tau:1.131687242798354},{n:16,name:"レッドレヴェリー",k:1,count:4,shots:1,rate:.16849999999999998,raw:-.03239926466522915,index:97.2,tau:1.131687242798354},{n:17,name:"レッチュベルク",k:2,count:2,shots:2,rate:.3913333333333333,raw:.029497512437811027,index:98.4,tau:1.1178861788617886},{n:18,name:"ディープリメンバー",k:0,count:2,shots:1,rate:.057999999999999996,raw:.19254868514570017,index:101.3,tau:1.0858835143139192}];var vc={horses:[{n:1,name:"ニシノフランケン",frame:1,coat:"鹿",kg:438,workKg:438,pr:0,jockey:"幸英明",days:42,odds:88.4,sire:"タニノフランケル",dam:"エピファネイア",form:[1,0,1,2],work:{when:"最終",site:"栗東・CW・稍重",dist:"6F",total:82.8,end:11.2,eff:"G前仕掛け"},runs:[{id:171,date:"11/8",name:"百日草特別",grade:"1勝ク",track:"東京",surf:"芝",going:"良",d:2e3,field:9,pos:8,fin:5,time:"2:02.2",delta:1,end:34.1,rank:5,lap:[13,12,12.4,12.5,12.5,12.3,12.4,11.5,11.2,11.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605020920261108/E3"},{id:172,date:"10/10",name:"紫菊賞",grade:"1勝ク",track:"京都",surf:"芝",going:"良",d:2e3,field:6,pos:6,fin:4,time:"1:59.5",delta:.1,end:33.6,rank:1,lap:[12.8,11.9,12.4,12.1,12,12.3,11.7,11.4,11.3,11.5],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604030820261010/45"},{id:173,date:"7/18",name:"未勝利",grade:"",track:"小倉",surf:"芝",going:"稍重",d:1800,field:11,pos:7,fin:1,time:"1:50.0",delta:.4,end:35.7,rank:1,lap:[12.5,11.2,12.3,12.5,12.6,12.6,12.2,12.2,11.9],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1010202602070220260718/77"},{id:174,date:"6/7",name:"新馬",grade:"",track:"阪神",surf:"芝",going:"稍重",d:1400,field:11,pos:8,fin:3,time:"1:22.3",delta:.4,end:34.5,rank:2,lap:[12.6,10.8,11.5,11.8,11.7,11.7,11.8],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202603020520260607/67"}]},{n:2,name:"ブルージェイ",frame:1,coat:"黒鹿",kg:460,workKg:464,pr:110,jockey:"C.ルメール",days:43,odds:6.2,sire:"シスキン",dam:"ネオユニヴァース",form:[3,0,0,0],work:{when:"最終",site:"美浦・ウッド・稍重",dist:"6F",total:83.8,end:12,eff:"馬なり"},runs:[{id:176,date:"11/7",name:"京王杯2歳S",grade:"GⅡ",track:"東京",surf:"芝",going:"良",d:1400,field:10,pos:1,fin:1,time:"1:21.3",delta:0,end:35.1,rank:5,lap:[12.4,10.9,11.3,11.6,11.6,11.6,11.9],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605011120261107/5D"},{id:178,date:"8/22",name:"クローバー賞",grade:"OP",track:"札幌",surf:"芝",going:"良",d:1500,field:14,pos:4,fin:1,time:"1:29.3",delta:.1,end:35.3,rank:3,lap:[6.9,11.3,11.7,11.8,12,11.8,11.7,12.1],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1001202602010920260822/40"},{id:179,date:"8/1",name:"新馬",grade:"",track:"札幌",surf:"芝",going:"稍重",d:1500,field:12,pos:1,fin:1,time:"1:30.4",delta:.5,end:35.4,rank:1,lap:[6.7,11.7,12.2,12.4,12,12.1,12,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1001202601030520260801/B0"}]},{n:3,name:"レゾルーティオ",frame:2,coat:"鹿",kg:452,workKg:460,pr:0,jockey:"西村淳也",days:148,odds:149.2,sire:"サトノクラウン",dam:"ダイワメジャー",form:[1,0,1,1],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:56.3,end:13.5,eff:"馬なり"},runs:[{id:182,date:"7/25",name:"未勝利",grade:"",track:"新潟",surf:"芝",going:"良",d:1800,field:10,pos:1,fin:1,time:"1:47.9",delta:.1,end:33.2,rank:4,lap:[12.6,11.4,12.2,12.9,13.2,12.4,11.3,10.6,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202602010120260725/32"},{id:183,date:"7/4",name:"未勝利",grade:"",track:"福島",surf:"芝",going:"稍重",d:1800,field:8,pos:3,fin:3,time:"1:48.5",delta:.4,end:35.7,rank:4,lap:[12.7,11,12.3,12.5,12.3,11.7,11.8,11.5,12.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1003202602030120260704/5D"},{id:174,date:"6/7",name:"新馬",grade:"",track:"阪神",surf:"芝",going:"稍重",d:1400,field:11,pos:4,fin:4,time:"1:22.5",delta:.6,end:35.2,rank:7,lap:[12.6,10.8,11.5,11.8,11.7,11.7,11.8],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202603020520260607/67"}]},{n:4,name:"サトノハクマイ",frame:2,coat:"鹿",kg:454,workKg:460,pr:109,jockey:"戸崎圭太",days:71,odds:5.2,sire:"シルバーステート",dam:"Pivotal",form:[1,1,0,0],work:{when:"最終",site:"美浦・坂路・良",dist:"4F",total:52.6,end:11.8,eff:"馬なり"},runs:[{id:185,date:"10/10",name:"サウジRC",grade:"GⅢ",track:"東京",surf:"芝",going:"良",d:1600,field:11,pos:4,fin:2,time:"1:34.4",delta:0,end:34,rank:3,lap:[12.6,11.1,11.8,12.3,12.3,11.8,11.2,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202604031120261010/C6"},{id:187,date:"9/12",name:"新馬",grade:"",track:"中山",surf:"芝",going:"重",d:1600,field:11,pos:2,fin:1,time:"1:38.6",delta:.3,end:34.9,rank:2,lap:[13.3,12.9,12.7,12.4,12.4,11.9,11.4,11.6],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1006202604030520260912/47"}]},{n:5,name:"ブレイクソロ",frame:3,coat:"鹿",kg:560,workKg:556,pr:0,jockey:"横山武史",days:20,odds:36,sire:"コントレイル",dam:"Dubawi",form:[1,1,0,0],work:{when:"最終",site:"美浦・坂路・良",dist:"4F",total:54.3,end:12.2,eff:"馬なり"},runs:[{id:190,date:"11/30",name:"ベゴニア賞",grade:"1勝ク",track:"東京",surf:"芝",going:"良",d:1600,field:13,pos:7,fin:2,time:"1:34.5",delta:.2,end:34,rank:2,lap:[12.6,11.5,11.5,11.8,11.9,11.5,11.6,11.9],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605090920261130/2E"},{id:191,date:"10/10",name:"新馬",grade:"",track:"東京",surf:"芝",going:"良",d:1600,field:14,pos:5,fin:1,time:"1:36.2",delta:0,end:33.7,rank:2,lap:[12.8,11,12.5,12.9,12.9,12,11.2,10.9],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202604030620261010/FD"}]},{n:6,name:"ロンドンガーズ",frame:3,coat:"黒鹿",kg:448,workKg:456,pr:105,jockey:"川田将雅",days:43,odds:55.8,sire:"グレーターロンドン",dam:"Stroll",form:[2,0,0,2],work:{when:"最終",site:"栗東・CW・稍重",dist:"4F",total:51.9,end:11.7,eff:"馬なり"},runs:[{id:176,date:"11/7",name:"京王杯2歳S",grade:"GⅡ",track:"東京",surf:"芝",going:"良",d:1400,field:10,pos:2,fin:8,time:"1:22.2",delta:.9,end:35.9,rank:8,lap:[12.4,10.9,11.3,11.6,11.6,11.6,11.9],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605011120261107/5D"},{id:193,date:"10/17",name:"もみじS",grade:"OP",track:"京都",surf:"芝",going:"良",d:1400,field:7,pos:1,fin:1,time:"1:20.5",delta:0,end:33.9,rank:5,lap:[12.4,10.8,11.4,12,11.9,11,11],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604060820261017/C9"},{id:194,date:"7/19",name:"函館2歳S",grade:"GⅢ",track:"函館",surf:"芝",going:"重",d:1200,field:13,pos:4,fin:12,time:"1:12.1",delta:1.7,end:37.5,rank:12,lap:[12.2,11,11,12,12,12.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1002202601121120260719/DC"},{id:195,date:"6/13",name:"新馬",grade:"",track:"阪神",surf:"芝",going:"良",d:1200,field:11,pos:1,fin:1,time:"1:08.2",delta:.5,end:33.8,rank:2,lap:[12.3,11,11.1,11.3,11.1,11.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202603030520260613/40"}]},{n:7,name:"ティフォシ",frame:4,coat:"黒鹿",kg:476,workKg:480,pr:0,jockey:"M.デムーロ",days:27,odds:108.6,sire:"サリオス",dam:"ゼンノロブロイ",form:[1,1,0,1],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:54.3,end:13.2,eff:"強め"},runs:[{id:198,date:"11/23",name:"東スポ2歳S",grade:"GⅡ",track:"東京",surf:"芝",going:"良",d:1800,field:12,pos:2,fin:9,time:"1:47.8",delta:.7,end:33.8,rank:9,lap:[12.9,11,12.1,12.5,12.8,12.6,11.3,10.9,11],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605061120261123/5C"},{id:199,date:"9/5",name:"未勝利",grade:"",track:"阪神",surf:"芝",going:"稍重",d:1800,field:5,pos:2,fin:1,time:"1:47.3",delta:.3,end:34.4,rank:1,lap:[12.9,11,11.7,12.4,12.6,12.2,11.5,11,12],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202604010220260905/FD"},{id:200,date:"8/16",name:"新馬",grade:"",track:"中京",surf:"芝",going:"良",d:1600,field:8,pos:3,fin:2,time:"1:36.1",delta:0,end:33.3,rank:2,lap:[13.1,12.4,12.7,12.4,12,11.2,11,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1007202602080320260816/7D"}]},{n:8,name:"イッペイ",frame:4,coat:"栗",kg:486,workKg:500,pr:107,jockey:"浜中俊",days:56,odds:19.3,sire:"エフフォーリア",dam:"Unusual Heat",form:[2,2,1,1],work:{when:"最終",site:"栗東・CW・稍重",dist:"7F",total:99.4,end:11.7,eff:"稍一杯"},runs:[{id:202,date:"10/25",name:"萩ステークス",grade:"リステッド",track:"京都",surf:"芝",going:"稍重",d:1800,field:9,pos:3,fin:1,time:"1:47.6",delta:.1,end:34.1,rank:1,lap:[12.7,11.4,12,12.2,12.7,12.2,11.8,11.1,11.5],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604090920261025/B7"},{id:204,date:"10/3",name:"未勝利",grade:"",track:"京都",surf:"芝",going:"良",d:1800,field:10,pos:1,fin:1,time:"1:45.5",delta:0,end:34.6,rank:3,lap:[12.9,11.2,11.5,11.4,12,11.9,11.5,11.4,11.7],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604010220261003/FE"},{id:205,date:"9/6",name:"未勝利",grade:"",track:"札幌",surf:"芝",going:"良",d:2e3,field:10,pos:6,fin:3,time:"2:04.6",delta:.5,end:35.7,rank:2,lap:[13.2,11.3,12.4,12.9,13,13,12.4,12.2,11.7,12],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1001202602060220260906/47"},{id:206,date:"8/15",name:"未勝利",grade:"",track:"札幌",surf:"芝",going:"良",d:1800,field:10,pos:2,fin:4,time:"1:49.6",delta:.5,end:36.5,rank:6,lap:[12.5,11.7,12.1,12.2,12.6,11.8,11.9,12,12.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1001202601070220260815/AB"},{id:241,date:"7/18",name:"未勝利",grade:"",track:"函館",surf:"芝",going:"良",d:1800,field:8,pos:2,fin:2,time:"1:49.9",delta:.1,end:35.3,rank:2,lap:[12.8,12.2,12.7,12.6,12.1,11.8,12.1,11.8,11.7],url:"https://www.jra.go.jp/JRADB/accessS.html?CNAME=pw01sde0102202601110120260718/EE"},{id:242,date:"7/12",name:"新馬",grade:"",track:"函館",surf:"芝",going:"重",d:1800,field:10,pos:7,fin:2,time:"1:50.5",delta:.1,end:35.2,rank:2,lap:[12.6,11.8,12.9,13.2,12.3,11.4,11.8,12.4,12],url:"https://www.jra.go.jp/JRADB/accessS.html?CNAME=pw01sde0102202601100520260712/E1"}]},{n:9,name:"カレンハウ",frame:5,coat:"黒鹿",kg:456,workKg:460,pr:104,jockey:"松若風馬",days:29,odds:33,sire:"サングレーザー",dam:"ロードカナロア",form:[2,0,3,0],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:56.5,end:13,eff:"末強め"},runs:[{id:209,date:"11/21",name:"秋明菊賞",grade:"1勝ク",track:"京都",surf:"芝",going:"良",d:1400,field:7,pos:3,fin:1,time:"1:20.7",delta:.2,end:32.8,rank:1,lap:[12.5,11.2,12.1,11.9,11.5,10.7,10.8],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202605050920261121/A3"},{id:193,date:"10/17",name:"もみじS",grade:"OP",track:"京都",surf:"芝",going:"良",d:1400,field:7,pos:3,fin:3,time:"1:20.5",delta:0,end:33.5,rank:1,lap:[12.4,10.8,11.4,12,11.9,11,11],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604060820261017/C9"},{id:210,date:"8/8",name:"ダリア賞",grade:"OP",track:"新潟",surf:"芝",going:"良",d:1400,field:9,pos:3,fin:3,time:"1:20.9",delta:.5,end:34.2,rank:2,lap:[12.5,10.6,11.3,11.9,11.6,11.2,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202602050820260808/EF"},{id:211,date:"7/11",name:"未勝利",grade:"",track:"小倉",surf:"芝",going:"良",d:1200,field:12,pos:2,fin:1,time:"1:08.6",delta:.2,end:35.8,rank:5,lap:[11.8,10.2,10.7,11.2,12,12.7],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1010202602050120260711/B1"},{id:195,date:"6/13",name:"新馬",grade:"",track:"阪神",surf:"芝",going:"良",d:1200,field:11,pos:5,fin:3,time:"1:08.8",delta:.6,end:33.5,rank:1,lap:[12.3,11,11.1,11.3,11.1,11.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202603030520260613/40"}]},{n:10,name:"トウシンマジック",frame:5,coat:"鹿",kg:476,workKg:484,pr:105,jockey:"武豊",days:119,odds:12.8,sire:"モズアスコット",dam:"エンパイアメーカー",form:[1,1,0,0],work:{when:"最終",site:"美浦・坂路・良",dist:"4F",total:55.2,end:12.7,eff:"馬なり"},runs:[{id:213,date:"8/23",name:"新潟2歳S",grade:"GⅢ",track:"新潟",surf:"芝",going:"良",d:1600,field:10,pos:4,fin:2,time:"1:34.9",delta:.2,end:33,rank:2,lap:[12.6,11,11.9,13.1,13.1,11.2,10.7,11.1],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202603020720260823/15"},{id:214,date:"7/26",name:"新馬",grade:"",track:"新潟",surf:"芝",going:"良",d:1600,field:9,pos:6,fin:1,time:"1:37.4",delta:0,end:32.8,rank:1,lap:[12.9,11.9,13.1,13.2,12.8,11.4,10.8,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202602020220260726/17"}]},{n:11,name:"ブラッドバローズ",frame:6,coat:"鹿",kg:462,workKg:467,pr:111,jockey:"松山弘平",days:36,odds:4,sire:"サートゥルナーリア",dam:"ディープインパクト",form:[3,0,0,0],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:56.1,end:12.7,eff:"馬なり"},runs:[{id:217,date:"11/14",name:"デイリー2S",grade:"GⅡ",track:"京都",surf:"芝",going:"良",d:1600,field:13,pos:1,fin:1,time:"1:34.3",delta:.1,end:33.9,rank:9,lap:[12.5,11.1,11.9,12.7,12.2,11.9,10.8,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202605031120261114/44"},{id:218,date:"9/19",name:"野路菊S",grade:"OP",track:"阪神",surf:"芝",going:"良",d:1600,field:6,pos:1,fin:1,time:"1:35.2",delta:.2,end:33,rank:3,lap:[13.1,11.7,12.5,12.7,12.2,11.1,10.6,11.3],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202604050820260919/55"},{id:219,date:"9/12",name:"新馬",grade:"",track:"阪神",surf:"芝",going:"良",d:1600,field:10,pos:1,fin:1,time:"1:35.9",delta:.2,end:34,rank:2,lap:[13.2,11.8,12.5,12.3,12.1,11.6,10.9,11.5],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1009202604030520260912/25"}]},{n:12,name:"ラスゲアード",frame:6,coat:"栗",kg:464,workKg:456,pr:0,jockey:"北村友一",days:49,odds:11.1,sire:"ポエティックフレア",dam:"トワイニング",form:[1,0,0,0],work:{when:"最終",site:"栗東・CW・稍重",dist:"5F",total:69,end:11.9,eff:"G前気合付"},runs:[{id:221,date:"11/1",name:"新馬",grade:"",track:"京都",surf:"芝",going:"良",d:1600,field:17,pos:2,fin:1,time:"1:35.4",delta:.4,end:33.8,rank:1,lap:[12.3,11.5,12.5,12.8,12.4,11.7,11,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604110520261101/2E"}]},{n:13,name:"シェフザーデ",frame:7,coat:"黒鹿",kg:454,workKg:454,pr:109,jockey:"岩田望来",days:36,odds:6.8,sire:"シルバーステート",dam:"キングヘイロー",form:[1,1,0,0],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:55.1,end:12.5,eff:"馬なり"},runs:[{id:217,date:"11/14",name:"デイリー2S",grade:"GⅡ",track:"京都",surf:"芝",going:"良",d:1600,field:13,pos:3,fin:2,time:"1:34.4",delta:.1,end:33.8,rank:6,lap:[12.5,11.1,11.9,12.7,12.2,11.9,10.8,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202605031120261114/44"},{id:224,date:"10/18",name:"新馬",grade:"",track:"京都",surf:"芝",going:"良",d:1400,field:18,pos:3,fin:1,time:"1:20.3",delta:.5,end:33.9,rank:2,lap:[12,10.7,11.4,11.8,11.5,11.5,11.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604070620261018/8F"}]},{n:14,name:"ボーデコール",frame:7,coat:"栗",kg:456,workKg:462,pr:0,jockey:"津村明秀",days:63,odds:15.6,sire:"イスラボニータ",dam:"ディープインパクト",form:[2,0,0,0],work:{when:"最終",site:"美浦・ウッド・稍重",dist:"6F",total:82.8,end:11.8,eff:"馬なり"},runs:[{id:226,date:"10/18",name:"1勝クラス",grade:"",track:"東京",surf:"芝",going:"良",d:1400,field:8,pos:5,fin:1,time:"1:21.8",delta:.2,end:33.2,rank:1,lap:[12.4,11.2,11.9,12.1,11.8,11.2,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202604070620261018/B1"},{id:227,date:"8/1",name:"新馬",grade:"",track:"新潟",surf:"芝",going:"良",d:1400,field:18,pos:4,fin:1,time:"1:21.6",delta:.5,end:34.4,rank:1,lap:[12.6,11,11.4,11.7,12.2,11.6,11.1],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202602030320260801/55"}]},{n:15,name:"ホウキフジ",frame:7,coat:"鹿",kg:452,workKg:462,pr:0,jockey:"原優介",days:15,odds:146.1,sire:"Baaeed",dam:"Medaglia d'Oro",form:[1,0,0,1],work:{when:"最終",site:"栗東・坂路・稍重",dist:"4F",total:60.7,end:15.2,eff:"馬なり"},runs:[{id:229,date:"12/5",name:"未勝利",grade:"",track:"中京",surf:"芝",going:"良",d:1600,field:12,pos:3,fin:1,time:"1:34.5",delta:0,end:34.9,rank:4,lap:[12.5,11.4,11.6,11.7,12.1,12,11.4,11.8],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1007202604010420261205/8E"},{id:224,date:"10/18",name:"新馬",grade:"",track:"京都",surf:"芝",going:"良",d:1400,field:18,pos:16,fin:15,time:"1:22.5",delta:2.2,end:34.6,rank:6,lap:[12,10.7,11.4,11.8,11.5,11.5,11.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604070620261018/8F"}]},{n:16,name:"レッドレヴェリー",frame:8,coat:"栗",kg:454,workKg:462,pr:0,jockey:"吉村誠之助",days:21,odds:205,sire:"オルフェーヴル",dam:"キャプテントゥーレ",form:[1,0,0,3],work:{when:"最終",site:"栗東・CW・稍重",dist:"4F",total:54,end:11.8,eff:"馬なり"},runs:[{id:232,date:"11/29",name:"カトレアS",grade:"OP",track:"東京",surf:"ダ",going:"良",d:1600,field:15,pos:8,fin:7,time:"1:38.2",delta:1.3,end:37,rank:8,lap:[12.3,11,11.9,12.1,12.9,12.2,12,12.5],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202605080920261129/06"},{id:233,date:"10/18",name:"未勝利",grade:"",track:"東京",surf:"ダ",going:"良",d:1400,field:12,pos:7,fin:1,time:"1:25.7",delta:.1,end:37,rank:1,lap:[12.5,10.6,12,12.5,13,12.7,12.4],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202604070120261018/28"},{id:234,date:"10/3",name:"未勝利",grade:"",track:"京都",surf:"ダ",going:"良",d:1400,field:15,pos:7,fin:8,time:"1:26.7",delta:1.7,end:38.7,rank:10,lap:[12,11.1,12.1,12.3,12.5,12.4,12.6],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604010120261003/49"},{id:235,date:"7/25",name:"新馬",grade:"",track:"中京",surf:"芝",going:"良",d:1400,field:13,pos:8,fin:7,time:"1:23.3",delta:.8,end:34.3,rank:5,lap:[12.3,11.1,12.1,12.7,12.3,10.9,11.1],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1007202602010220260725/C5"}]},{n:17,name:"レッチュベルク",frame:8,coat:"鹿",kg:478,workKg:484,pr:108,jockey:"坂井瑠星",days:119,odds:10.5,sire:"インディチャンプ",dam:"Galileo",form:[2,0,0,0],work:{when:"最終",site:"美浦・ウッド・稍重",dist:"6F",total:84.7,end:11.8,eff:"馬なり"},runs:[{id:213,date:"8/23",name:"新潟2歳S",grade:"GⅢ",track:"新潟",surf:"芝",going:"良",d:1600,field:10,pos:4,fin:1,time:"1:34.7",delta:.2,end:32.8,rank:1,lap:[12.6,11,11.9,13.1,13.1,11.2,10.7,11.1],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1004202603020720260823/15"},{id:237,date:"6/20",name:"新馬",grade:"",track:"東京",surf:"芝",going:"稍重",d:1600,field:10,pos:3,fin:1,time:"1:36.8",delta:.5,end:33.7,rank:1,lap:[13.3,11.8,12.6,12.4,12.7,11.6,11.2,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1005202603050520260620/21"}]},{n:18,name:"ディープリメンバー",frame:8,coat:"黒鹿",kg:448,workKg:450,pr:0,jockey:"古川吉洋",days:50,odds:55.4,sire:"ダノンキングリー",dam:"ノヴェリスト",form:[1,1,0,0],work:{when:"最終",site:"栗東・CW・稍重",dist:"4F",total:52.7,end:11.6,eff:"馬なり"},runs:[{id:239,date:"10/31",name:"未勝利",grade:"",track:"京都",surf:"芝",going:"良",d:1800,field:8,pos:2,fin:1,time:"1:47.3",delta:.4,end:34.9,rank:1,lap:[12.9,11.2,11.5,12,12.4,12.2,12,11.4,11.7],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604100320261031/E4"},{id:240,date:"10/3",name:"新馬",grade:"",track:"京都",surf:"芝",going:"良",d:1600,field:16,pos:8,fin:2,time:"1:34.1",delta:.2,end:34.3,rank:1,lap:[12.6,10.7,11.2,12.2,12.4,12.2,11.4,11.2],url:"https://sp.jra.jp/JRADB/accessS.html?CNAME=sw01sde1008202604010520261003/1D"}]}]};var Ih=[89.7,6.3,153.5,5,39.5,59.6,117,19.3,40.1,12.7,3.8,11.9,6.9,16.5,148.3,208.1,10.5,58.3];var Ph={forecast:[{title:"稍重・標準",median:94.472,range:[93.714,95.157],run:20262803,order:[11,2,4,13,8,12,7,17,9,3,6,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2661],win:26.61,pair:43.82,place:56.5,rank:4.176,time:95.228,distance:1605.215,blocked:.104,oldWin:23.87,newWin:26.61},{n:2,name:"ブルージェイ",places:[1812],win:18.12,pair:34.78,place:47.84,rank:4.749,time:95.39,distance:1601.11,blocked:.588,oldWin:17.22,newWin:18.12},{n:4,name:"サトノハクマイ",places:[1705],win:17.05,pair:30.56,place:42.11,rank:5.45,time:95.47,distance:1602.768,blocked:1.551,oldWin:16.89,newWin:17.05},{n:13,name:"シェフザーデ",places:[800],win:8,pair:17.32,place:26.5,rank:7.049,time:95.825,distance:1609.328,blocked:.184,oldWin:8.1,newWin:8},{n:8,name:"イッペイ",places:[707],win:7.07,pair:16.15,place:25.41,rank:6.982,time:95.801,distance:1605.748,blocked:1.304,oldWin:7.41,newWin:7.07},{n:12,name:"ラスゲアード",places:[556],win:5.56,pair:12.32,place:20.25,rank:8.249,time:96.038,distance:1608.097,blocked:.147,oldWin:6.49,newWin:5.56},{n:7,name:"ティフォシ",places:[347],win:3.47,pair:8.15,place:14.21,rank:8.605,time:96.11,distance:1604.632,blocked:.77,oldWin:3.45,newWin:3.47},{n:17,name:"レッチュベルク",places:[309],win:3.09,pair:7.23,place:11.77,rank:9.676,time:96.259,distance:1611.83,blocked:.507,oldWin:4.42,newWin:3.09},{n:9,name:"カレンハウ",places:[213],win:2.13,pair:5.69,place:10.26,rank:9.604,time:96.279,distance:1606.504,blocked:.452,oldWin:1.91,newWin:2.13},{n:3,name:"レゾルーティオ",places:[197],win:1.97,pair:5.12,place:8.87,rank:10.389,time:96.406,distance:1601.412,blocked:.689,oldWin:2.08,newWin:1.97},{n:6,name:"ロンドンガーズ",places:[170],win:1.7,pair:4.47,place:8.14,rank:10.377,time:96.427,distance:1603.434,blocked:.119,oldWin:1.93,newWin:1.7},{n:5,name:"ブレイクソロ",places:[169],win:1.69,pair:4.25,place:7.98,rank:10.374,time:96.354,distance:1602.684,blocked:1.952,oldWin:1.9,newWin:1.69},{n:10,name:"トウシンマジック",places:[147],win:1.47,pair:3.55,place:6.48,rank:10.93,time:96.457,distance:1605.497,blocked:1.43,oldWin:1.8,newWin:1.47},{n:18,name:"ディープリメンバー",places:[108],win:1.08,pair:3.26,place:6.06,rank:11.021,time:96.486,distance:1612.191,blocked:.374,oldWin:1.06,newWin:1.08},{n:14,name:"ボーデコール",places:[52],win:.52,pair:1.92,place:4.17,rank:11.407,time:96.55,distance:1608.509,blocked:.639,oldWin:.74,newWin:.52},{n:1,name:"ニシノフランケン",places:[25],win:.25,pair:.83,place:1.97,rank:13.043,time:96.777,distance:1601.267,blocked:2.291,oldWin:.38,newWin:.25},{n:15,name:"ホウキフジ",places:[17],win:.17,pair:.49,place:1.31,rank:13.557,time:96.926,distance:1607.771,blocked:.457,oldWin:.3,newWin:.17},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.09,place:.17,rank:15.36,time:97.287,distance:1606.287,blocked:.358,oldWin:.05,newWin:.05}]},{title:"良・緩い流れ",median:93.286,range:[92.513,93.992],run:20263711,order:[11,2,4,13,12,6,8,9,7,3,17,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[3305],win:33.05,pair:52.15,place:64.84,rank:3.482,time:93.927,distance:1605.163,blocked:.094,oldWin:30.03,newWin:33.05},{n:2,name:"ブルージェイ",places:[2378],win:23.78,pair:44.59,place:59.62,rank:3.691,time:94.058,distance:1601.084,blocked:.459,oldWin:23.07,newWin:23.78},{n:4,name:"サトノハクマイ",places:[1208],win:12.08,pair:25.06,place:37.15,rank:5.485,time:94.444,distance:1602.723,blocked:1.081,oldWin:12.41,newWin:12.08},{n:13,name:"シェフザーデ",places:[824],win:8.24,pair:18.57,place:28.7,rank:6.536,time:94.649,distance:1609.122,blocked:.17,oldWin:8.26,newWin:8.24},{n:12,name:"ラスゲアード",places:[648],win:6.48,pair:14.5,place:23.72,rank:7.298,time:94.805,distance:1607.882,blocked:.141,oldWin:7.47,newWin:6.48},{n:6,name:"ロンドンガーズ",places:[442],win:4.42,pair:10.73,place:18.9,rank:7.508,time:94.89,distance:1603.387,blocked:.131,oldWin:4.78,newWin:4.42},{n:8,name:"イッペイ",places:[264],win:2.64,pair:7.32,place:13.84,rank:8.224,time:94.989,distance:1605.446,blocked:.841,oldWin:3,newWin:2.64},{n:9,name:"カレンハウ",places:[201],win:2.01,pair:5.98,place:11.36,rank:8.918,time:95.124,distance:1606.41,blocked:.33,oldWin:2.13,newWin:2.01},{n:7,name:"ティフォシ",places:[178],win:1.78,pair:5.14,place:9.8,rank:9.029,time:95.155,distance:1604.379,blocked:.45,oldWin:1.86,newWin:1.78},{n:3,name:"レゾルーティオ",places:[156],win:1.56,pair:5.05,place:9.96,rank:9.358,time:95.227,distance:1601.36,blocked:.39,oldWin:1.6,newWin:1.56},{n:17,name:"レッチュベルク",places:[144],win:1.44,pair:3.85,place:6.95,rank:10.607,time:95.393,distance:1611.509,blocked:.342,oldWin:2.24,newWin:1.44},{n:5,name:"ブレイクソロ",places:[76],win:.76,pair:2.2,place:4.72,rank:10.798,time:95.44,distance:1602.637,blocked:1.157,oldWin:.91,newWin:.76},{n:10,name:"トウシンマジック",places:[68],win:.68,pair:1.53,place:3.15,rank:11.957,time:95.649,distance:1605.414,blocked:.836,oldWin:.84,newWin:.68},{n:18,name:"ディープリメンバー",places:[58],win:.58,pair:1.62,place:3.53,rank:11.752,time:95.591,distance:1611.949,blocked:.241,oldWin:.56,newWin:.58},{n:14,name:"ボーデコール",places:[37],win:.37,pair:1.14,place:2.54,rank:11.65,time:95.587,distance:1608.537,blocked:.411,oldWin:.56,newWin:.37},{n:1,name:"ニシノフランケン",places:[7],win:.07,pair:.22,place:.46,rank:14.756,time:96.183,distance:1601.159,blocked:.943,oldWin:.13,newWin:.07},{n:15,name:"ホウキフジ",places:[6],win:.06,pair:.28,place:.64,rank:13.912,time:96.014,distance:1607.728,blocked:.306,oldWin:.15,newWin:.06},{n:16,name:"レッドレヴェリー",places:[0],win:0,pair:.07,place:.12,rank:16.04,time:96.528,distance:1606.283,blocked:.169,oldWin:0,newWin:0}]},{title:"重・先行争い",median:95.187,range:[94.412,95.891],run:20264769,order:[4,11,2,8,13,7,17,12,5,10,9,3,18,1,14,6,15,16],rows:[{n:4,name:"サトノハクマイ",places:[1943],win:19.43,pair:33.08,place:43.74,rank:5.556,time:96.157,distance:1602.815,blocked:1.948,oldWin:18.92,newWin:19.43},{n:11,name:"ブラッドバローズ",places:[1890],win:18.9,pair:34.11,place:46.09,rank:5.154,time:96.149,distance:1605.263,blocked:.107,oldWin:16.68,newWin:18.9},{n:2,name:"ブルージェイ",places:[1280],win:12.8,pair:25.59,place:36.92,rank:6.001,time:96.323,distance:1601.12,blocked:.72,oldWin:11.9,newWin:12.8},{n:8,name:"イッペイ",places:[1223],win:12.23,pair:23.69,place:33.86,rank:6.28,time:96.343,distance:1605.964,blocked:1.73,oldWin:12.01,newWin:12.23},{n:13,name:"シェフザーデ",places:[763],win:7.63,pair:15.47,place:23.42,rank:7.675,time:96.639,distance:1609.462,blocked:.227,oldWin:7.25,newWin:7.63},{n:7,name:"ティフォシ",places:[484],win:4.84,pair:10.57,place:17.88,rank:8.341,time:96.752,distance:1604.81,blocked:1.073,oldWin:4.78,newWin:4.84},{n:17,name:"レッチュベルク",places:[467],win:4.67,pair:10.18,place:16.04,rank:8.965,time:96.84,distance:1612.074,blocked:.656,oldWin:6.42,newWin:4.67},{n:12,name:"ラスゲアード",places:[450],win:4.5,pair:10.58,place:16.64,rank:9.108,time:96.902,distance:1608.271,blocked:.164,oldWin:5.11,newWin:4.5},{n:5,name:"ブレイクソロ",places:[289],win:2.89,pair:6.41,place:10.89,rank:9.978,time:96.971,distance:1602.722,blocked:2.681,oldWin:3.38,newWin:2.89},{n:10,name:"トウシンマジック",places:[266],win:2.66,pair:6.02,place:10.02,rank:10.067,time:97.002,distance:1605.563,blocked:1.974,oldWin:3.3,newWin:2.66},{n:9,name:"カレンハウ",places:[216],win:2.16,pair:5.67,place:9.8,rank:10.11,time:97.063,distance:1606.568,blocked:.564,oldWin:1.97,newWin:2.16},{n:3,name:"レゾルーティオ",places:[213],win:2.13,pair:5.05,place:8.99,rank:10.975,time:97.201,distance:1601.45,blocked:.959,oldWin:2.31,newWin:2.13},{n:18,name:"ディープリメンバー",places:[191],win:1.91,pair:4.8,place:8.57,rank:10.403,time:97.092,distance:1612.343,blocked:.524,oldWin:1.84,newWin:1.91},{n:1,name:"ニシノフランケン",places:[105],win:1.05,pair:2.52,place:4.81,rank:11.269,time:97.169,distance:1601.374,blocked:3.994,oldWin:1.5,newWin:1.05},{n:14,name:"ボーデコール",places:[104],win:1.04,pair:2.89,place:5.52,rank:11.081,time:97.201,distance:1608.501,blocked:.831,oldWin:1.19,newWin:1.04},{n:6,name:"ロンドンガーズ",places:[68],win:.68,pair:1.99,place:4.09,rank:12.542,time:97.522,distance:1603.466,blocked:.126,oldWin:.78,newWin:.68},{n:15,name:"ホウキフジ",places:[38],win:.38,pair:1.03,place:2.01,rank:13.093,time:97.555,distance:1607.849,blocked:.658,oldWin:.54,newWin:.38},{n:16,name:"レッドレヴェリー",places:[10],win:.1,pair:.35,place:.71,rank:14.402,time:97.792,distance:1606.352,blocked:.608,oldWin:.12,newWin:.1}]},{title:"重・内荒れ",median:95.176,range:[94.38,95.902],run:20265542,order:[11,4,2,8,13,12,7,17,3,9,5,6,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2757],win:27.57,pair:43.8,place:56.12,rank:4.199,time:96.011,distance:1605.267,blocked:.056,oldWin:24.71,newWin:27.57},{n:4,name:"サトノハクマイ",places:[1739],win:17.39,pair:32.5,place:43.97,rank:5.195,time:96.216,distance:1603.028,blocked:.772,oldWin:17.46,newWin:17.39},{n:2,name:"ブルージェイ",places:[1606],win:16.06,pair:31.82,place:44.96,rank:5.066,time:96.23,distance:1601.419,blocked:.375,oldWin:15.65,newWin:16.06},{n:8,name:"イッペイ",places:[841],win:8.41,pair:19.25,place:29.88,rank:6.399,time:96.51,distance:1606.08,blocked:.793,oldWin:8.82,newWin:8.41},{n:13,name:"シェフザーデ",places:[778],win:7.78,pair:16.47,place:25.58,rank:7.174,time:96.673,distance:1609.434,blocked:.131,oldWin:7.68,newWin:7.78},{n:12,name:"ラスゲアード",places:[567],win:5.67,pair:12.49,place:20.02,rank:8.218,time:96.873,distance:1608.221,blocked:.108,oldWin:6.49,newWin:5.67},{n:7,name:"ティフォシ",places:[398],win:3.98,pair:9.26,place:16.2,rank:8.252,time:96.879,distance:1604.97,blocked:.434,oldWin:3.82,newWin:3.98},{n:17,name:"レッチュベルク",places:[332],win:3.32,pair:7.73,place:12.78,rank:9.268,time:97.04,distance:1612.078,blocked:.405,oldWin:4.61,newWin:3.32},{n:3,name:"レゾルーティオ",places:[183],win:1.83,pair:4.79,place:8.7,rank:10.605,time:97.289,distance:1601.677,blocked:.313,oldWin:1.68,newWin:1.83},{n:9,name:"カレンハウ",places:[170],win:1.7,pair:4.82,place:8.74,rank:9.972,time:97.196,distance:1606.669,blocked:.257,oldWin:1.69,newWin:1.7},{n:5,name:"ブレイクソロ",places:[147],win:1.47,pair:3.75,place:7.58,rank:10.451,time:97.237,distance:1602.961,blocked:.973,oldWin:1.69,newWin:1.47},{n:6,name:"ロンドンガーズ",places:[141],win:1.41,pair:3.5,place:6.67,rank:11.044,time:97.409,distance:1603.591,blocked:.072,oldWin:1.51,newWin:1.41},{n:10,name:"トウシンマジック",places:[139],win:1.39,pair:3.39,place:6.04,rank:10.927,time:97.33,distance:1605.782,blocked:.844,oldWin:1.81,newWin:1.39},{n:18,name:"ディープリメンバー",places:[114],win:1.14,pair:3.19,place:6.26,rank:10.703,time:97.308,distance:1612.36,blocked:.304,oldWin:1.1,newWin:1.14},{n:14,name:"ボーデコール",places:[40],win:.4,pair:1.76,place:3.5,rank:11.612,time:97.463,distance:1608.588,blocked:.435,oldWin:.63,newWin:.4},{n:1,name:"ニシノフランケン",places:[25],win:.25,pair:.75,place:1.59,rank:13.019,time:97.682,distance:1601.82,blocked:1.137,oldWin:.33,newWin:.25},{n:15,name:"ホウキフジ",places:[20],win:.2,pair:.61,place:1.17,rank:13.561,time:97.824,distance:1608.023,blocked:.312,oldWin:.27,newWin:.2},{n:16,name:"レッドレヴェリー",places:[3],win:.03,pair:.12,place:.24,rank:15.334,time:98.203,distance:1606.691,blocked:.217,oldWin:.05,newWin:.03}]},{title:"良・標準",median:93.265,range:[92.499,93.943],run:20265543,order:[11,2,4,13,12,8,6,9,17,7,3,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2951],win:29.51,pair:47.26,place:59.5,rank:4,time:93.949,distance:1605.277,blocked:.11,oldWin:25.99,newWin:29.51},{n:2,name:"ブルージェイ",places:[2098],win:20.98,pair:39.56,place:53.42,rank:4.245,time:94.062,distance:1601.086,blocked:.529,oldWin:20.53,newWin:20.98},{n:4,name:"サトノハクマイ",places:[1452],win:14.52,pair:28.11,place:39.77,rank:5.544,time:94.281,distance:1602.747,blocked:1.483,oldWin:14.74,newWin:14.52},{n:13,name:"シェフザーデ",places:[834],win:8.34,pair:17.88,place:27.5,rank:7.003,time:94.561,distance:1609.338,blocked:.2,oldWin:8.5,newWin:8.34},{n:12,name:"ラスゲアード",places:[564],win:5.64,pair:12.77,place:20.53,rank:8.239,time:94.778,distance:1608.095,blocked:.155,oldWin:6.74,newWin:5.64},{n:8,name:"イッペイ",places:[402],win:4.02,pair:10.14,place:17.69,rank:7.964,time:94.729,distance:1605.56,blocked:1.212,oldWin:4.23,newWin:4.02},{n:6,name:"ロンドンガーズ",places:[356],win:3.56,pair:8.05,place:14.3,rank:8.843,time:94.914,distance:1603.452,blocked:.147,oldWin:3.76,newWin:3.56},{n:9,name:"カレンハウ",places:[260],win:2.6,pair:6.95,place:12.19,rank:9.11,time:94.936,distance:1606.541,blocked:.471,oldWin:2.45,newWin:2.6},{n:17,name:"レッチュベルク",places:[223],win:2.23,pair:5.23,place:9.12,rank:10.516,time:95.124,distance:1611.795,blocked:.486,oldWin:3.23,newWin:2.23},{n:7,name:"ティフォシ",places:[216],win:2.16,pair:5.88,place:10.69,rank:9.289,time:94.966,distance:1604.464,blocked:.68,oldWin:2.3,newWin:2.16},{n:3,name:"レゾルーティオ",places:[185],win:1.85,pair:5.25,place:9.77,rank:9.981,time:95.085,distance:1601.371,blocked:.583,oldWin:1.89,newWin:1.85},{n:5,name:"ブレイクソロ",places:[147],win:1.47,pair:4.14,place:7.78,rank:10.148,time:95.052,distance:1602.678,blocked:2.005,oldWin:1.77,newWin:1.47},{n:10,name:"トウシンマジック",places:[116],win:1.16,pair:2.88,place:5.86,rank:11.03,time:95.191,distance:1605.516,blocked:1.491,oldWin:1.58,newWin:1.16},{n:18,name:"ディープリメンバー",places:[95],win:.95,pair:2.52,place:4.8,rank:11.58,time:95.29,distance:1612.224,blocked:.368,oldWin:.92,newWin:.95},{n:14,name:"ボーデコール",places:[65],win:.65,pair:2.04,place:4.29,rank:11.256,time:95.242,distance:1608.745,blocked:.689,oldWin:.81,newWin:.65},{n:1,name:"ニシノフランケン",places:[19],win:.19,pair:.71,place:1.45,rank:13.275,time:95.518,distance:1601.169,blocked:2.098,oldWin:.34,newWin:.19},{n:15,name:"ホウキフジ",places:[13],win:.13,pair:.49,place:1.08,rank:13.637,time:95.626,distance:1607.868,blocked:.493,oldWin:.18,newWin:.13},{n:16,name:"レッドレヴェリー",places:[4],win:.04,pair:.14,place:.26,rank:15.338,time:95.935,distance:1606.436,blocked:.404,oldWin:.04,newWin:.04}]},{title:"重・標準",median:95.251,range:[94.474,95.963],run:20269627,order:[11,4,2,8,13,12,7,17,3,5,9,10,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2395],win:23.95,pair:40.8,place:53.9,rank:4.383,time:96.089,distance:1605.162,blocked:.099,oldWin:21.46,newWin:23.95},{n:4,name:"サトノハクマイ",places:[1833],win:18.33,pair:31.61,place:42.73,rank:5.398,time:96.263,distance:1602.778,blocked:1.61,oldWin:17.87,newWin:18.33},{n:2,name:"ブルージェイ",places:[1600],win:16,pair:31.34,place:44.19,rank:5.122,time:96.271,distance:1601.122,blocked:.634,oldWin:15.43,newWin:16},{n:8,name:"イッペイ",places:[929],win:9.29,pair:19.99,place:29.94,rank:6.436,time:96.512,distance:1605.845,blocked:1.355,oldWin:9.58,newWin:9.29},{n:13,name:"シェフザーデ",places:[801],win:8.01,pair:16.86,place:25.79,rank:7.18,time:96.68,distance:1609.261,blocked:.181,oldWin:7.9,newWin:8.01},{n:12,name:"ラスゲアード",places:[551],win:5.51,pair:12.49,place:19.71,rank:8.308,time:96.89,distance:1608.068,blocked:.153,oldWin:6.14,newWin:5.51},{n:7,name:"ティフォシ",places:[425],win:4.25,pair:9.77,place:16.75,rank:8.191,time:96.873,distance:1604.707,blocked:.849,oldWin:4.37,newWin:4.25},{n:17,name:"レッチュベルク",places:[370],win:3.7,pair:8.16,place:13.39,rank:9.174,time:97.023,distance:1611.845,blocked:.513,oldWin:4.97,newWin:3.7},{n:3,name:"レゾルーティオ",places:[197],win:1.97,pair:5.25,place:9.03,rank:10.497,time:97.279,distance:1601.436,blocked:.743,oldWin:2.05,newWin:1.97},{n:5,name:"ブレイクソロ",places:[190],win:1.9,pair:4.53,place:7.95,rank:10.474,time:97.224,distance:1602.677,blocked:1.929,oldWin:2.16,newWin:1.9},{n:9,name:"カレンハウ",places:[185],win:1.85,pair:5.02,place:9.49,rank:9.913,time:97.184,distance:1606.405,blocked:.438,oldWin:1.83,newWin:1.85},{n:10,name:"トウシンマジック",places:[165],win:1.65,pair:3.89,place:6.83,rank:10.832,time:97.305,distance:1605.463,blocked:1.388,oldWin:2.11,newWin:1.65},{n:18,name:"ディープリメンバー",places:[138],win:1.38,pair:3.67,place:7.05,rank:10.671,time:97.292,distance:1612.088,blocked:.379,oldWin:1.29,newWin:1.38},{n:6,name:"ロンドンガーズ",places:[108],win:1.08,pair:2.95,place:5.76,rank:11.306,time:97.448,distance:1603.434,blocked:.107,oldWin:1.12,newWin:1.08},{n:14,name:"ボーデコール",places:[56],win:.56,pair:1.91,place:3.81,rank:11.543,time:97.44,distance:1608.344,blocked:.615,oldWin:.75,newWin:.56},{n:1,name:"ニシノフランケン",places:[30],win:.3,pair:.95,place:2.01,rank:12.8,time:97.617,distance:1601.356,blocked:2.478,oldWin:.48,newWin:.3},{n:15,name:"ホウキフジ",places:[23],win:.23,pair:.66,place:1.33,rank:13.49,time:97.807,distance:1607.679,blocked:.448,oldWin:.41,newWin:.23},{n:16,name:"レッドレヴェリー",places:[4],win:.04,pair:.15,place:.34,rank:15.282,time:98.2,distance:1606.214,blocked:.345,oldWin:.08,newWin:.04}]},{title:"稍重・先行争い",median:94.418,range:[93.668,95.106],run:20262803,order:[11,4,2,8,13,12,17,7,5,9,10,3,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2138],win:21.38,pair:37.13,place:49.08,rank:4.889,time:95.282,distance:1605.319,blocked:.117,oldWin:18.94,newWin:21.38},{n:4,name:"サトノハクマイ",places:[1881],win:18.81,pair:32.06,place:43,rank:5.647,time:95.37,distance:1602.81,blocked:1.912,oldWin:18.29,newWin:18.81},{n:2,name:"ブルージェイ",places:[1455],win:14.55,pair:28.51,place:40.82,rank:5.592,time:95.437,distance:1601.1,blocked:.695,oldWin:14.3,newWin:14.55},{n:8,name:"イッペイ",places:[943],win:9.43,pair:19.7,place:28.67,rank:6.796,time:95.63,distance:1605.869,blocked:1.647,oldWin:9.67,newWin:9.43},{n:13,name:"シェフザーデ",places:[769],win:7.69,pair:16.55,place:24.69,rank:7.527,time:95.78,distance:1609.509,blocked:.232,oldWin:7.63,newWin:7.69},{n:12,name:"ラスゲアード",places:[500],win:5,pair:10.84,place:17.54,rank:9.052,time:96.047,distance:1608.286,blocked:.167,oldWin:5.46,newWin:5},{n:17,name:"レッチュベルク",places:[398],win:3.98,pair:8.52,place:14.06,rank:9.437,time:96.076,distance:1612.089,blocked:.637,oldWin:5.42,newWin:3.98},{n:7,name:"ティフォシ",places:[386],win:3.86,pair:8.84,place:15.38,rank:8.779,time:95.992,distance:1604.711,blocked:1.017,oldWin:3.65,newWin:3.86},{n:5,name:"ブレイクソロ",places:[281],win:2.81,pair:6.35,place:11.03,rank:9.919,time:96.115,distance:1602.728,blocked:2.727,oldWin:3.3,newWin:2.81},{n:9,name:"カレンハウ",places:[252],win:2.52,pair:6.41,place:11.21,rank:9.758,time:96.157,distance:1606.641,blocked:.591,oldWin:2.15,newWin:2.52},{n:10,name:"トウシンマジック",places:[251],win:2.51,pair:5.55,place:9.37,rank:10.183,time:96.173,distance:1605.614,blocked:2.075,oldWin:3.14,newWin:2.51},{n:3,name:"レゾルーティオ",places:[208],win:2.08,pair:5.27,place:8.97,rank:10.867,time:96.33,distance:1601.415,blocked:.921,oldWin:2.22,newWin:2.08},{n:18,name:"ディープリメンバー",places:[174],win:1.74,pair:4.51,place:7.79,rank:10.685,time:96.285,distance:1612.476,blocked:.493,oldWin:1.39,newWin:1.74},{n:6,name:"ロンドンガーズ",places:[119],win:1.19,pair:3.06,place:5.72,rank:11.64,time:96.493,distance:1603.482,blocked:.148,oldWin:1.32,newWin:1.19},{n:14,name:"ボーデコール",places:[115],win:1.15,pair:3.19,place:5.97,rank:10.977,time:96.322,distance:1608.694,blocked:.882,oldWin:1.28,newWin:1.15},{n:1,name:"ニシノフランケン",places:[81],win:.81,pair:2.29,place:4.13,rank:11.617,time:96.357,distance:1601.278,blocked:3.805,oldWin:1.21,newWin:.81},{n:15,name:"ホウキフジ",places:[38],win:.38,pair:.92,place:2,rank:13.148,time:96.678,distance:1607.923,blocked:.67,oldWin:.49,newWin:.38},{n:16,name:"レッドレヴェリー",places:[11],win:.11,pair:.3,place:.57,rank:14.486,time:96.897,distance:1606.42,blocked:.65,oldWin:.14,newWin:.11}]},{title:"良・先行争い",median:93.224,range:[92.47,93.904],run:20267025,order:[11,2,4,13,8,12,9,17,5,6,7,10,3,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2503],win:25.03,pair:41.17,place:52.75,rank:4.625,time:93.993,distance:1605.379,blocked:.12,oldWin:21.88,newWin:25.03},{n:2,name:"ブルージェイ",places:[1774],win:17.74,pair:33.92,place:46.74,rank:4.935,time:94.095,distance:1601.076,blocked:.61,oldWin:17.05,newWin:17.74},{n:4,name:"サトノハクマイ",places:[1686],win:16.86,pair:29.81,place:41.32,rank:5.685,time:94.176,distance:1602.785,blocked:1.803,oldWin:16.84,newWin:16.86},{n:13,name:"シェフザーデ",places:[842],win:8.42,pair:17.23,place:25.75,rank:7.435,time:94.512,distance:1609.542,blocked:.24,oldWin:8.33,newWin:8.42},{n:8,name:"イッペイ",places:[549],win:5.49,pair:13.19,place:20.96,rank:7.765,time:94.56,distance:1605.677,blocked:1.533,oldWin:5.64,newWin:5.49},{n:12,name:"ラスゲアード",places:[503],win:5.03,pair:11.32,place:17.96,rank:9.061,time:94.781,distance:1608.279,blocked:.18,oldWin:5.84,newWin:5.03},{n:9,name:"カレンハウ",places:[305],win:3.05,pair:7.76,place:13.03,rank:9.287,time:94.815,distance:1606.692,blocked:.617,oldWin:2.78,newWin:3.05},{n:17,name:"レッチュベルク",places:[293],win:2.93,pair:6.58,place:11.14,rank:10.283,time:94.94,distance:1612,blocked:.613,oldWin:4.16,newWin:2.93},{n:5,name:"ブレイクソロ",places:[274],win:2.74,pair:6.7,place:11.2,rank:9.743,time:94.828,distance:1602.714,blocked:2.776,oldWin:3.25,newWin:2.74},{n:6,name:"ロンドンガーズ",places:[265],win:2.65,pair:6.02,place:11.08,rank:10.047,time:94.966,distance:1603.51,blocked:.172,oldWin:2.6,newWin:2.65},{n:7,name:"ティフォシ",places:[251],win:2.51,pair:6.45,place:11.42,rank:9.496,time:94.848,distance:1604.523,blocked:.929,oldWin:2.7,newWin:2.51},{n:10,name:"トウシンマジック",places:[225],win:2.25,pair:5.13,place:9.14,rank:10.302,time:94.919,distance:1605.622,blocked:2.116,oldWin:2.87,newWin:2.25},{n:3,name:"レゾルーティオ",places:[188],win:1.88,pair:5.38,place:9.45,rank:10.512,time:95.008,distance:1601.376,blocked:.824,oldWin:1.92,newWin:1.88},{n:18,name:"ディープリメンバー",places:[141],win:1.41,pair:3.61,place:6.26,rank:11.278,time:95.092,distance:1612.496,blocked:.499,oldWin:1.27,newWin:1.41},{n:14,name:"ボーデコール",places:[105],win:1.05,pair:3.04,place:6.01,rank:10.847,time:95.024,distance:1608.935,blocked:.963,oldWin:1.36,newWin:1.05},{n:1,name:"ニシノフランケン",places:[53],win:.53,pair:1.51,place:3.21,rank:11.922,time:95.123,distance:1601.183,blocked:3.455,oldWin:.92,newWin:.53},{n:15,name:"ホウキフジ",places:[28],win:.28,pair:.87,place:1.86,rank:13.268,time:95.386,distance:1608.021,blocked:.716,oldWin:.48,newWin:.28},{n:16,name:"レッドレヴェリー",places:[15],win:.15,pair:.31,place:.72,rank:14.508,time:95.567,distance:1606.564,blocked:.702,oldWin:.11,newWin:.15}]},{title:"稍重・オッズ不使用",median:94.458,range:[93.71,95.143],run:20268293,order:[11,2,4,8,13,7,12,17,3,6,9,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2570],win:25.7,pair:42.47,place:54.77,rank:4.328,time:95.232,distance:1605.33,blocked:.1,oldWin:23,newWin:25.7},{n:2,name:"ブルージェイ",places:[1791],win:17.91,pair:34.24,place:47.36,rank:4.832,time:95.365,distance:1601.108,blocked:.59,oldWin:17.18,newWin:17.91},{n:4,name:"サトノハクマイ",places:[1573],win:15.73,pair:28.36,place:39.16,rank:5.733,time:95.493,distance:1602.749,blocked:1.539,oldWin:15.76,newWin:15.73},{n:8,name:"イッペイ",places:[817],win:8.17,pair:17.59,place:26.99,rank:6.807,time:95.728,distance:1605.778,blocked:1.332,oldWin:8.4,newWin:8.17},{n:13,name:"シェフザーデ",places:[770],win:7.7,pair:16.96,place:25.99,rank:7.269,time:95.822,distance:1609.397,blocked:.199,oldWin:8.18,newWin:7.7},{n:7,name:"ティフォシ",places:[515],win:5.15,pair:11.68,place:19.06,rank:7.875,time:95.936,distance:1604.741,blocked:.833,oldWin:4.96,newWin:5.15},{n:12,name:"ラスゲアード",places:[371],win:3.71,pair:8.56,place:14.31,rank:9.388,time:96.196,distance:1608.199,blocked:.138,oldWin:4.27,newWin:3.71},{n:17,name:"レッチュベルク",places:[308],win:3.08,pair:6.91,place:11.73,rank:9.795,time:96.231,distance:1611.883,blocked:.52,oldWin:4.49,newWin:3.08},{n:3,name:"レゾルーティオ",places:[257],win:2.57,pair:6.36,place:10.95,rank:9.916,time:96.28,distance:1601.436,blocked:.711,oldWin:2.58,newWin:2.57},{n:6,name:"ロンドンガーズ",places:[235],win:2.35,pair:5.95,place:10.74,rank:9.73,time:96.271,distance:1603.46,blocked:.137,oldWin:2.42,newWin:2.35},{n:9,name:"カレンハウ",places:[232],win:2.32,pair:5.86,place:10.66,rank:9.544,time:96.219,distance:1606.539,blocked:.441,oldWin:2.13,newWin:2.32},{n:5,name:"ブレイクソロ",places:[189],win:1.89,pair:4.83,place:8.64,rank:10.278,time:96.285,distance:1602.707,blocked:1.961,oldWin:2.18,newWin:1.89},{n:10,name:"トウシンマジック",places:[134],win:1.34,pair:3.19,place:5.7,rank:11.269,time:96.463,distance:1605.292,blocked:1.349,oldWin:1.61,newWin:1.34},{n:18,name:"ディープリメンバー",places:[116],win:1.16,pair:3.28,place:6.28,rank:11.051,time:96.439,distance:1612.286,blocked:.37,oldWin:1.08,newWin:1.16},{n:14,name:"ボーデコール",places:[49],win:.49,pair:1.65,place:3.28,rank:11.919,time:96.583,distance:1608.304,blocked:.592,oldWin:.59,newWin:.49},{n:1,name:"ニシノフランケン",places:[34],win:.34,pair:1.1,place:2.3,rank:12.693,time:96.658,distance:1601.316,blocked:2.533,oldWin:.68,newWin:.34},{n:15,name:"ホウキフジ",places:[34],win:.34,pair:.85,place:1.75,rank:13.213,time:96.804,distance:1608.022,blocked:.488,oldWin:.43,newWin:.34},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.16,place:.33,rank:15.359,time:97.231,distance:1606.297,blocked:.351,oldWin:.06,newWin:.05}]}],movie:[{title:"稍重・標準",median:94.504,range:[93.747,95.199],run:20266979,order:[11,2,4,13,8,12,17,7,3,10,6,5,9,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2398],win:23.98,pair:40.77,place:52.81,rank:4.507,time:95.325,distance:1605.771,blocked:.124,oldWin:23.98,newWin:26.88},{n:2,name:"ブルージェイ",places:[1731],win:17.31,pair:33.18,place:45.88,rank:4.971,time:95.453,distance:1601.202,blocked:.689,oldWin:17.31,newWin:17.97},{n:4,name:"サトノハクマイ",places:[1696],win:16.96,pair:30.19,place:41.24,rank:5.574,time:95.507,distance:1602.821,blocked:1.609,oldWin:16.96,newWin:17.09},{n:13,name:"シェフザーデ",places:[822],win:8.22,pair:17.1,place:25.89,rank:7.292,time:95.877,distance:1609.565,blocked:.198,oldWin:8.22,newWin:8.06},{n:8,name:"イッペイ",places:[737],win:7.37,pair:16.59,place:25.42,rank:7.032,time:95.823,distance:1605.857,blocked:1.329,oldWin:7.37,newWin:7.12},{n:12,name:"ラスゲアード",places:[633],win:6.33,pair:13.6,place:21.85,rank:8.163,time:96.039,distance:1608.012,blocked:.14,oldWin:6.33,newWin:5.39},{n:17,name:"レッチュベルク",places:[439],win:4.39,pair:9.54,place:15.08,rank:9.14,time:96.183,distance:1612.574,blocked:.418,oldWin:4.39,newWin:3.08},{n:7,name:"ティフォシ",places:[333],win:3.33,pair:7.87,place:13.78,rank:8.813,time:96.155,distance:1604.781,blocked:.793,oldWin:3.33,newWin:3.38},{n:3,name:"レゾルーティオ",places:[203],win:2.03,pair:5.11,place:9.04,rank:10.558,time:96.443,distance:1601.506,blocked:.694,oldWin:2.03,newWin:1.96},{n:10,name:"トウシンマジック",places:[197],win:1.97,pair:4.5,place:7.8,rank:10.609,time:96.411,distance:1606.027,blocked:1.385,oldWin:1.97,newWin:1.52},{n:6,name:"ロンドンガーズ",places:[191],win:1.91,pair:4.59,place:8.5,rank:10.345,time:96.437,distance:1603.396,blocked:.106,oldWin:1.91,newWin:1.59},{n:5,name:"ブレイクソロ",places:[185],win:1.85,pair:4.64,place:8.79,rank:10.276,time:96.343,distance:1602.843,blocked:1.896,oldWin:1.85,newWin:1.75},{n:9,name:"カレンハウ",places:[173],win:1.73,pair:4.98,place:9.46,rank:9.983,time:96.351,distance:1606.574,blocked:.452,oldWin:1.73,newWin:2.02},{n:18,name:"ディープリメンバー",places:[106],win:1.06,pair:2.82,place:5.44,rank:11.344,time:96.546,distance:1612.735,blocked:.37,oldWin:1.06,newWin:1.16},{n:14,name:"ボーデコール",places:[82],win:.82,pair:2.22,place:4.37,rank:11.348,time:96.55,distance:1608.912,blocked:.61,oldWin:.82,newWin:.53},{n:1,name:"ニシノフランケン",places:[41],win:.41,pair:1.31,place:2.54,rank:12.591,time:96.698,distance:1601.169,blocked:2.553,oldWin:.41,newWin:.28},{n:15,name:"ホウキフジ",places:[28],win:.28,pair:.87,place:1.87,rank:13.184,time:96.865,distance:1608.943,blocked:.394,oldWin:.28,newWin:.17},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.12,place:.24,rank:15.27,time:97.26,distance:1606.75,blocked:.372,oldWin:.05,newWin:.05}]},{title:"良・緩い流れ",median:93.329,range:[92.563,94.032],run:20263711,order:[11,2,4,13,12,6,8,17,9,7,3,5,10,18,14,15,1,16],rows:[{n:11,name:"ブラッドバローズ",places:[3037],win:30.37,pair:48.46,place:61.03,rank:3.76,time:94.03,distance:1605.686,blocked:.111,oldWin:30.37,newWin:33.45},{n:2,name:"ブルージェイ",places:[2298],win:22.98,pair:43.37,place:57.47,rank:3.855,time:94.121,distance:1601.189,blocked:.531,oldWin:22.98,newWin:23.75},{n:4,name:"サトノハクマイ",places:[1250],win:12.5,pair:25.36,place:37.13,rank:5.565,time:94.475,distance:1602.761,blocked:1.104,oldWin:12.5,newWin:12.29},{n:13,name:"シェフザーデ",places:[825],win:8.25,pair:17.92,place:27.78,rank:6.727,time:94.702,distance:1609.352,blocked:.185,oldWin:8.25,newWin:8.24},{n:12,name:"ラスゲアード",places:[734],win:7.34,pair:15.78,place:25.46,rank:7.224,time:94.804,distance:1607.787,blocked:.136,oldWin:7.34,newWin:6.34},{n:6,name:"ロンドンガーズ",places:[475],win:4.75,pair:11.45,place:20.17,rank:7.453,time:94.896,distance:1603.332,blocked:.113,oldWin:4.75,newWin:4.37},{n:8,name:"イッペイ",places:[306],win:3.06,pair:8.23,place:14.31,rank:8.263,time:95.006,distance:1605.564,blocked:.822,oldWin:3.06,newWin:2.6},{n:17,name:"レッチュベルク",places:[235],win:2.35,pair:5.6,place:9.51,rank:10.155,time:95.32,distance:1612.232,blocked:.268,oldWin:2.35,newWin:1.48},{n:9,name:"カレンハウ",places:[202],win:2.02,pair:5.34,place:10.21,rank:9.254,time:95.197,distance:1606.48,blocked:.338,oldWin:2.02,newWin:1.92},{n:7,name:"ティフォシ",places:[178],win:1.78,pair:5.03,place:9.39,rank:9.239,time:95.202,distance:1604.481,blocked:.493,oldWin:1.78,newWin:1.71},{n:3,name:"レゾルーティオ",places:[161],win:1.61,pair:5.03,place:9.61,rank:9.558,time:95.272,distance:1601.467,blocked:.427,oldWin:1.61,newWin:1.51},{n:5,name:"ブレイクソロ",places:[92],win:.92,pair:2.68,place:5.48,rank:10.713,time:95.433,distance:1602.825,blocked:1.114,oldWin:.92,newWin:.67},{n:10,name:"トウシンマジック",places:[82],win:.82,pair:1.94,place:4.09,rank:11.663,time:95.599,distance:1605.9,blocked:.764,oldWin:.82,newWin:.66},{n:18,name:"ディープリメンバー",places:[53],win:.53,pair:1.53,place:3.27,rank:12.078,time:95.651,distance:1612.483,blocked:.236,oldWin:.53,newWin:.56},{n:14,name:"ボーデコール",places:[47],win:.47,pair:1.4,place:3.05,rank:11.607,time:95.588,distance:1608.921,blocked:.387,oldWin:.47,newWin:.35},{n:15,name:"ホウキフジ",places:[14],win:.14,pair:.49,place:1.2,rank:13.635,time:95.959,distance:1608.9,blocked:.236,oldWin:.14,newWin:.04},{n:1,name:"ニシノフランケン",places:[11],win:.11,pair:.34,place:.71,rank:14.226,time:96.068,distance:1601.053,blocked:1.006,oldWin:.11,newWin:.06},{n:16,name:"レッドレヴェリー",places:[0],win:0,pair:.05,place:.13,rank:16.024,time:96.502,distance:1606.732,blocked:.171,oldWin:0,newWin:0}]},{title:"重・先行争い",median:95.206,range:[94.443,95.917],run:20268468,order:[4,11,8,2,13,17,12,7,10,5,3,9,18,1,14,6,15,16],rows:[{n:4,name:"サトノハクマイ",places:[1932],win:19.32,pair:32.48,place:43.01,rank:5.673,time:96.194,distance:1602.885,blocked:1.993,oldWin:19.32,newWin:19.78},{n:11,name:"ブラッドバローズ",places:[1701],win:17.01,pair:31.2,place:42.52,rank:5.515,time:96.24,distance:1605.843,blocked:.117,oldWin:17.01,newWin:19.25},{n:8,name:"イッペイ",places:[1218],win:12.18,pair:23.95,place:34.04,rank:6.302,time:96.367,distance:1606.079,blocked:1.755,oldWin:12.18,newWin:12.24},{n:2,name:"ブルージェイ",places:[1185],win:11.85,pair:24.29,place:35.27,rank:6.206,time:96.382,distance:1601.209,blocked:.809,oldWin:11.85,newWin:12.71},{n:13,name:"シェフザーデ",places:[708],win:7.08,pair:14.67,place:22.92,rank:7.912,time:96.691,distance:1609.709,blocked:.229,oldWin:7.08,newWin:7.4},{n:17,name:"レッチュベルク",places:[644],win:6.44,pair:12.67,place:19.43,rank:8.457,time:96.761,distance:1612.814,blocked:.551,oldWin:6.44,newWin:4.74},{n:12,name:"ラスゲアード",places:[497],win:4.97,pair:10.99,place:17.56,rank:9.085,time:96.908,distance:1608.174,blocked:.171,oldWin:4.97,newWin:4.57},{n:7,name:"ティフォシ",places:[469],win:4.69,pair:10.24,place:17.15,rank:8.525,time:96.793,distance:1604.95,blocked:1.077,oldWin:4.69,newWin:4.82},{n:10,name:"トウシンマジック",places:[328],win:3.28,pair:7.3,place:11.88,rank:9.749,time:96.963,distance:1606.117,blocked:1.955,oldWin:3.28,newWin:2.51},{n:5,name:"ブレイクソロ",places:[318],win:3.18,pair:6.97,place:11.32,rank:9.842,time:96.958,distance:1602.892,blocked:2.606,oldWin:3.18,newWin:2.84},{n:3,name:"レゾルーティオ",places:[224],win:2.24,pair:5.24,place:8.8,rank:11.122,time:97.241,distance:1601.543,blocked:.983,oldWin:2.24,newWin:2.13},{n:9,name:"カレンハウ",places:[188],win:1.88,pair:4.8,place:8.34,rank:10.444,time:97.135,distance:1606.632,blocked:.555,oldWin:1.88,newWin:2.06},{n:18,name:"ディープリメンバー",places:[171],win:1.71,pair:4.35,place:7.84,rank:10.684,time:97.153,distance:1612.954,blocked:.495,oldWin:1.71,newWin:1.87},{n:1,name:"ニシノフランケン",places:[143],win:1.43,pair:3.68,place:6.14,rank:10.908,time:97.113,distance:1601.259,blocked:4.403,oldWin:1.43,newWin:.94},{n:14,name:"ボーデコール",places:[127],win:1.27,pair:3.24,place:6.2,rank:11.037,time:97.205,distance:1608.934,blocked:.821,oldWin:1.27,newWin:.95},{n:6,name:"ロンドンガーズ",places:[77],win:.77,pair:2.17,place:4.07,rank:12.551,time:97.534,distance:1603.473,blocked:.114,oldWin:.77,newWin:.72},{n:15,name:"ホウキフジ",places:[54],win:.54,pair:1.37,place:2.77,rank:12.712,time:97.495,distance:1609.038,blocked:.614,oldWin:.54,newWin:.4},{n:16,name:"レッドレヴェリー",places:[16],win:.16,pair:.39,place:.74,rank:14.276,time:97.769,distance:1606.795,blocked:.641,oldWin:.16,newWin:.07}]},{title:"重・内荒れ",median:95.206,range:[94.412,95.932],run:20261788,order:[11,4,2,8,13,12,17,7,10,3,5,9,6,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2501],win:25.01,pair:40.89,place:52.87,rank:4.511,time:96.111,distance:1605.815,blocked:.073,oldWin:25.01,newWin:27.79},{n:4,name:"サトノハクマイ",places:[1748],win:17.48,pair:31.93,place:43.72,rank:5.291,time:96.252,distance:1603.086,blocked:.831,oldWin:17.48,newWin:17.66},{n:2,name:"ブルージェイ",places:[1557],win:15.57,pair:30.8,place:43.46,rank:5.273,time:96.29,distance:1601.495,blocked:.444,oldWin:15.57,newWin:15.95},{n:8,name:"イッペイ",places:[894],win:8.94,pair:19.79,place:30.21,rank:6.435,time:96.529,distance:1606.201,blocked:.806,oldWin:8.94,newWin:8.56},{n:13,name:"シェフザーデ",places:[763],win:7.63,pair:15.78,place:24.79,rank:7.394,time:96.725,distance:1609.638,blocked:.149,oldWin:7.63,newWin:7.79},{n:12,name:"ラスゲアード",places:[649],win:6.49,pair:13.36,place:20.78,rank:8.169,time:96.877,distance:1608.127,blocked:.103,oldWin:6.49,newWin:5.62},{n:17,name:"レッチュベルク",places:[465],win:4.65,pair:10.15,place:16.34,rank:8.74,time:96.957,distance:1612.741,blocked:.328,oldWin:4.65,newWin:3.29},{n:7,name:"ティフォシ",places:[374],win:3.74,pair:9.05,place:15.45,rank:8.418,time:96.921,distance:1605.078,blocked:.446,oldWin:3.74,newWin:3.94},{n:10,name:"トウシンマジック",places:[176],win:1.76,pair:4.01,place:7.32,rank:10.621,time:97.287,distance:1606.282,blocked:.86,oldWin:1.76,newWin:1.43},{n:3,name:"レゾルーティオ",places:[170],win:1.7,pair:4.93,place:8.21,rank:10.765,time:97.325,distance:1601.767,blocked:.314,oldWin:1.7,newWin:1.72},{n:5,name:"ブレイクソロ",places:[162],win:1.62,pair:4.3,place:8.01,rank:10.316,time:97.221,distance:1603.134,blocked:.936,oldWin:1.62,newWin:1.38},{n:9,name:"カレンハウ",places:[161],win:1.61,pair:4.18,place:7.93,rank:10.362,time:97.272,distance:1606.722,blocked:.27,oldWin:1.61,newWin:1.54},{n:6,name:"ロンドンガーズ",places:[148],win:1.48,pair:3.73,place:6.91,rank:11.064,time:97.42,distance:1603.586,blocked:.054,oldWin:1.48,newWin:1.32},{n:18,name:"ディープリメンバー",places:[102],win:1.02,pair:2.95,place:5.67,rank:11.043,time:97.372,distance:1612.944,blocked:.304,oldWin:1.02,newWin:1.14},{n:14,name:"ボーデコール",places:[64],win:.64,pair:1.95,place:3.88,rank:11.559,time:97.462,distance:1609.012,blocked:.419,oldWin:.64,newWin:.41},{n:1,name:"ニシノフランケン",places:[33],win:.33,pair:1.24,place:2.52,rank:12.569,time:97.598,distance:1601.664,blocked:1.269,oldWin:.33,newWin:.24},{n:15,name:"ホウキフジ",places:[29],win:.29,pair:.79,place:1.62,rank:13.204,time:97.759,distance:1609.147,blocked:.286,oldWin:.29,newWin:.19},{n:16,name:"レッドレヴェリー",places:[4],win:.04,pair:.17,place:.31,rank:15.266,time:98.179,distance:1607.138,blocked:.227,oldWin:.04,newWin:.03}]},{title:"良・標準",median:93.302,range:[92.543,93.984],run:20261969,order:[11,2,4,13,12,8,6,17,9,7,3,5,10,14,18,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2631],win:26.31,pair:43.68,place:55.79,rank:4.348,time:94.049,distance:1605.802,blocked:.118,oldWin:26.31,newWin:29.72},{n:2,name:"ブルージェイ",places:[2050],win:20.5,pair:38.03,place:51.31,rank:4.448,time:94.124,distance:1601.184,blocked:.606,oldWin:20.5,newWin:20.85},{n:4,name:"サトノハクマイ",places:[1484],win:14.84,pair:28.26,place:39.28,rank:5.631,time:94.312,distance:1602.799,blocked:1.506,oldWin:14.84,newWin:14.56},{n:13,name:"シェフザーデ",places:[848],win:8.48,pair:17.49,place:26.66,rank:7.231,time:94.617,distance:1609.599,blocked:.224,oldWin:8.48,newWin:8.47},{n:12,name:"ラスゲアード",places:[666],win:6.66,pair:13.96,place:22.05,rank:8.159,time:94.776,distance:1607.975,blocked:.153,oldWin:6.66,newWin:5.53},{n:8,name:"イッペイ",places:[429],win:4.29,pair:10.62,place:17.71,rank:8.027,time:94.752,distance:1605.69,blocked:1.229,oldWin:4.29,newWin:4.03},{n:6,name:"ロンドンガーズ",places:[369],win:3.69,pair:8.66,place:15.11,rank:8.773,time:94.919,distance:1603.379,blocked:.124,oldWin:3.69,newWin:3.57},{n:17,name:"レッチュベルク",places:[315],win:3.15,pair:7.14,place:11.92,rank:9.994,time:95.053,distance:1612.549,blocked:.407,oldWin:3.15,newWin:2.23},{n:9,name:"カレンハウ",places:[233],win:2.33,pair:6.24,place:11.29,rank:9.508,time:95.009,distance:1606.627,blocked:.477,oldWin:2.33,newWin:2.55},{n:7,name:"ティフォシ",places:[219],win:2.19,pair:5.63,place:10.2,rank:9.543,time:95.013,distance:1604.575,blocked:.724,oldWin:2.19,newWin:2.15},{n:3,name:"レゾルーティオ",places:[190],win:1.9,pair:5.21,place:9.29,rank:10.196,time:95.127,distance:1601.482,blocked:.599,oldWin:1.9,newWin:1.74},{n:5,name:"ブレイクソロ",places:[184],win:1.84,pair:4.6,place:8.76,rank:10.048,time:95.044,distance:1602.879,blocked:1.946,oldWin:1.84,newWin:1.51},{n:10,name:"トウシンマジック",places:[151],win:1.51,pair:3.83,place:7.07,rank:10.67,time:95.144,distance:1606.063,blocked:1.408,oldWin:1.51,newWin:1.21},{n:14,name:"ボーデコール",places:[90],win:.9,pair:2.4,place:4.81,rank:11.186,time:95.242,distance:1609.138,blocked:.657,oldWin:.9,newWin:.65},{n:18,name:"ディープリメンバー",places:[85],win:.85,pair:2.36,place:4.53,rank:11.932,time:95.35,distance:1612.793,blocked:.36,oldWin:.85,newWin:.92},{n:1,name:"ニシノフランケン",places:[32],win:.32,pair:1.04,place:2.18,rank:12.764,time:95.434,distance:1601.067,blocked:2.352,oldWin:.32,newWin:.16},{n:15,name:"ホウキフジ",places:[20],win:.2,pair:.74,place:1.67,rank:13.296,time:95.577,distance:1609.105,blocked:.434,oldWin:.2,newWin:.12},{n:16,name:"レッドレヴェリー",places:[4],win:.04,pair:.11,place:.37,rank:15.246,time:95.911,distance:1606.912,blocked:.409,oldWin:.04,newWin:.03}]},{title:"重・標準",median:95.286,range:[94.501,95.987],run:20261788,order:[11,4,2,8,13,12,17,7,10,3,5,9,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2159],win:21.59,pair:37.82,place:50.5,rank:4.708,time:96.18,distance:1605.723,blocked:.108,oldWin:21.59,newWin:24.29},{n:4,name:"サトノハクマイ",places:[1812],win:18.12,pair:31.15,place:42.42,rank:5.481,time:96.298,distance:1602.856,blocked:1.645,oldWin:18.12,newWin:18.36},{n:2,name:"ブルージェイ",places:[1534],win:15.34,pair:30.04,place:41.92,rank:5.316,time:96.328,distance:1601.21,blocked:.708,oldWin:15.34,newWin:15.94},{n:8,name:"イッペイ",places:[970],win:9.7,pair:20.7,place:30.67,rank:6.462,time:96.535,distance:1605.971,blocked:1.371,oldWin:9.7,newWin:9.47},{n:13,name:"シェフザーデ",places:[781],win:7.81,pair:16.33,place:25.08,rank:7.405,time:96.732,distance:1609.5,blocked:.193,oldWin:7.81,newWin:7.92},{n:12,name:"ラスゲアード",places:[601],win:6.01,pair:13.14,place:20.69,rank:8.271,time:96.896,distance:1607.993,blocked:.154,oldWin:6.01,newWin:5.32},{n:17,name:"レッチュベルク",places:[516],win:5.16,pair:10.73,place:16.74,rank:8.693,time:96.944,distance:1612.517,blocked:.436,oldWin:5.16,newWin:3.83},{n:7,name:"ティフォシ",places:[435],win:4.35,pair:9.68,place:16.47,rank:8.331,time:96.909,distance:1604.853,blocked:.819,oldWin:4.35,newWin:4.13},{n:10,name:"トウシンマジック",places:[213],win:2.13,pair:4.65,place:8.15,rank:10.545,time:97.26,distance:1605.992,blocked:1.344,oldWin:2.13,newWin:1.68},{n:3,name:"レゾルーティオ",places:[203],win:2.03,pair:5.16,place:9.06,rank:10.665,time:97.316,distance:1601.521,blocked:.755,oldWin:2.03,newWin:1.99},{n:5,name:"ブレイクソロ",places:[201],win:2.01,pair:4.59,place:8.44,rank:10.386,time:97.214,distance:1602.835,blocked:1.88,oldWin:2.01,newWin:1.72},{n:9,name:"カレンハウ",places:[169],win:1.69,pair:4.49,place:8.25,rank:10.279,time:97.258,distance:1606.51,blocked:.426,oldWin:1.69,newWin:1.83},{n:18,name:"ディープリメンバー",places:[128],win:1.28,pair:3.36,place:6.25,rank:10.997,time:97.354,distance:1612.663,blocked:.378,oldWin:1.28,newWin:1.32},{n:6,name:"ロンドンガーズ",places:[113],win:1.13,pair:3.16,place:5.84,rank:11.314,time:97.459,distance:1603.394,blocked:.095,oldWin:1.13,newWin:1.06},{n:14,name:"ボーデコール",places:[70],win:.7,pair:2.23,place:4.41,rank:11.49,time:97.44,distance:1608.745,blocked:.595,oldWin:.7,newWin:.55},{n:1,name:"ニシノフランケン",places:[48],win:.48,pair:1.59,place:2.94,rank:12.323,time:97.532,distance:1601.254,blocked:2.706,oldWin:.48,newWin:.3},{n:15,name:"ホウキフジ",places:[39],win:.39,pair:.92,place:1.73,rank:13.142,time:97.744,distance:1608.834,blocked:.402,oldWin:.39,newWin:.24},{n:16,name:"レッドレヴェリー",places:[8],win:.08,pair:.26,place:.44,rank:15.19,time:98.171,distance:1606.652,blocked:.356,oldWin:.08,newWin:.05}]},{title:"稍重・先行争い",median:94.445,range:[93.688,95.141],run:20267025,order:[11,4,2,8,13,17,12,7,10,5,3,9,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[1932],win:19.32,pair:34.06,place:45.34,rank:5.268,time:95.378,distance:1605.879,blocked:.133,oldWin:19.32,newWin:21.82},{n:4,name:"サトノハクマイ",places:[1834],win:18.34,pair:31.41,place:42.03,rank:5.708,time:95.402,distance:1602.868,blocked:1.942,oldWin:18.34,newWin:18.78},{n:2,name:"ブルージェイ",places:[1396],win:13.96,pair:27.36,place:38.81,rank:5.809,time:95.496,distance:1601.202,blocked:.771,oldWin:13.96,newWin:14.45},{n:8,name:"イッペイ",places:[974],win:9.74,pair:20.1,place:29.41,rank:6.827,time:95.65,distance:1605.965,blocked:1.658,oldWin:9.74,newWin:9.4},{n:13,name:"シェフザーデ",places:[763],win:7.63,pair:15.97,place:24.01,rank:7.764,time:95.834,distance:1609.777,blocked:.246,oldWin:7.63,newWin:7.85},{n:17,name:"レッチュベルク",places:[551],win:5.51,pair:11.43,place:17.73,rank:8.912,time:96.002,distance:1612.848,blocked:.551,oldWin:5.51,newWin:4.06},{n:12,name:"ラスゲアード",places:[539],win:5.39,pair:11.52,place:18.23,rank:8.992,time:96.05,distance:1608.203,blocked:.169,oldWin:5.39,newWin:4.89},{n:7,name:"ティフォシ",places:[373],win:3.73,pair:8.45,place:14.3,rank:9.02,time:96.037,distance:1604.874,blocked:1.026,oldWin:3.73,newWin:3.8},{n:10,name:"トウシンマジック",places:[326],win:3.26,pair:6.95,place:11.65,rank:9.765,time:96.119,distance:1606.156,blocked:1.965,oldWin:3.26,newWin:2.51},{n:5,name:"ブレイクソロ",places:[314],win:3.14,pair:7.11,place:11.92,rank:9.809,time:96.105,distance:1602.894,blocked:2.668,oldWin:3.14,newWin:2.67},{n:3,name:"レゾルーティオ",places:[220],win:2.2,pair:5.14,place:8.74,rank:11.063,time:96.368,distance:1601.515,blocked:.928,oldWin:2.2,newWin:2.1},{n:9,name:"カレンハウ",places:[205],win:2.05,pair:5.49,place:9.68,rank:10.188,time:96.233,distance:1606.723,blocked:.604,oldWin:2.05,newWin:2.4},{n:18,name:"ディープリメンバー",places:[147],win:1.47,pair:3.85,place:7.24,rank:11.031,time:96.346,distance:1613.032,blocked:.494,oldWin:1.47,newWin:1.74},{n:6,name:"ロンドンガーズ",places:[131],win:1.31,pair:3,place:6,rank:11.624,time:96.502,distance:1603.459,blocked:.126,oldWin:1.31,newWin:1.2},{n:14,name:"ボーデコール",places:[118],win:1.18,pair:3.36,place:6.11,rank:10.952,time:96.33,distance:1609.127,blocked:.892,oldWin:1.18,newWin:1.07},{n:1,name:"ニシノフランケン",places:[118],win:1.18,pair:2.98,place:5.42,rank:11.188,time:96.297,distance:1601.181,blocked:4.18,oldWin:1.18,newWin:.82},{n:15,name:"ホウキフジ",places:[47],win:.47,pair:1.39,place:2.63,rank:12.738,time:96.62,distance:1609.17,blocked:.59,oldWin:.47,newWin:.34},{n:16,name:"レッドレヴェリー",places:[12],win:.12,pair:.43,place:.75,rank:14.342,time:96.873,distance:1606.913,blocked:.669,oldWin:.12,newWin:.1}]},{title:"稍重・オッズ不使用",median:94.494,range:[93.745,95.173],run:20268072,order:[11,2,4,8,13,7,17,12,3,6,5,9,10,18,1,14,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2300],win:23,pair:38.71,place:50.68,rank:4.724,time:95.335,distance:1605.89,blocked:.119,oldWin:23,newWin:25.7},{n:2,name:"ブルージェイ",places:[1718],win:17.18,pair:32.77,place:45.27,rank:5.051,time:95.424,distance:1601.195,blocked:.691,oldWin:17.18,newWin:17.91},{n:4,name:"サトノハクマイ",places:[1576],win:15.76,pair:27.84,place:38.27,rank:5.846,time:95.525,distance:1602.817,blocked:1.532,oldWin:15.76,newWin:15.73},{n:8,name:"イッペイ",places:[840],win:8.4,pair:18.43,place:27.73,rank:6.829,time:95.741,distance:1605.917,blocked:1.289,oldWin:8.4,newWin:8.17},{n:13,name:"シェフザーデ",places:[818],win:8.18,pair:16.54,place:24.82,rank:7.502,time:95.87,distance:1609.634,blocked:.198,oldWin:8.18,newWin:7.7},{n:7,name:"ティフォシ",places:[496],win:4.96,pair:11.31,place:18.55,rank:8.05,time:95.973,distance:1604.853,blocked:.872,oldWin:4.96,newWin:5.15},{n:17,name:"レッチュベルク",places:[449],win:4.49,pair:9.43,place:15.13,rank:9.285,time:96.152,distance:1612.626,blocked:.415,oldWin:4.49,newWin:3.08},{n:12,name:"ラスゲアード",places:[427],win:4.27,pair:9.66,place:15.39,rank:9.307,time:96.189,distance:1608.146,blocked:.124,oldWin:4.27,newWin:3.71},{n:3,name:"レゾルーティオ",places:[258],win:2.58,pair:6.15,place:10.28,rank:10.158,time:96.319,distance:1601.531,blocked:.75,oldWin:2.58,newWin:2.57},{n:6,name:"ロンドンガーズ",places:[242],win:2.42,pair:6.29,place:11.5,rank:9.702,time:96.273,distance:1603.423,blocked:.125,oldWin:2.42,newWin:2.35},{n:5,name:"ブレイクソロ",places:[218],win:2.18,pair:5.38,place:9.82,rank:10.102,time:96.261,distance:1602.88,blocked:1.894,oldWin:2.18,newWin:1.89},{n:9,name:"カレンハウ",places:[213],win:2.13,pair:5.61,place:10.14,rank:9.835,time:96.271,distance:1606.614,blocked:.462,oldWin:2.13,newWin:2.32},{n:10,name:"トウシンマジック",places:[161],win:1.61,pair:3.65,place:6.76,rank:10.962,time:96.415,distance:1605.815,blocked:1.283,oldWin:1.61,newWin:1.34},{n:18,name:"ディープリメンバー",places:[108],win:1.08,pair:3,place:5.46,rank:11.395,time:96.495,distance:1612.842,blocked:.371,oldWin:1.08,newWin:1.16},{n:1,name:"ニシノフランケン",places:[68],win:.68,pair:1.96,place:3.51,rank:12.206,time:96.571,distance:1601.205,blocked:2.757,oldWin:.68,newWin:.34},{n:14,name:"ボーデコール",places:[59],win:.59,pair:1.9,place:3.96,rank:11.9,time:96.58,distance:1608.726,blocked:.582,oldWin:.59,newWin:.49},{n:15,name:"ホウキフジ",places:[43],win:.43,pair:1.15,place:2.34,rank:12.856,time:96.743,distance:1609.204,blocked:.438,oldWin:.43,newWin:.34},{n:16,name:"レッドレヴェリー",places:[6],win:.06,pair:.22,place:.39,rank:15.292,time:97.201,distance:1606.731,blocked:.359,oldWin:.06,newWin:.05}]}],start:[{title:"稍重・標準",median:94.471,range:[93.713,95.162],run:20262803,order:[11,2,4,13,8,12,7,17,9,3,5,6,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2688],win:26.88,pair:44.21,place:56.92,rank:4.14,time:95.221,distance:1605.203,blocked:.102,oldWin:23.98,newWin:26.88},{n:2,name:"ブルージェイ",places:[1797],win:17.97,pair:34.77,place:47.78,rank:4.748,time:95.392,distance:1601.109,blocked:.589,oldWin:17.31,newWin:17.97},{n:4,name:"サトノハクマイ",places:[1709],win:17.09,pair:30.67,place:42.53,rank:5.415,time:95.467,distance:1602.772,blocked:1.558,oldWin:16.96,newWin:17.09},{n:13,name:"シェフザーデ",places:[806],win:8.06,pair:17.56,place:26.6,rank:7.052,time:95.828,distance:1609.32,blocked:.196,oldWin:8.22,newWin:8.06},{n:8,name:"イッペイ",places:[712],win:7.12,pair:15.98,place:25.35,rank:6.978,time:95.803,distance:1605.759,blocked:1.318,oldWin:7.37,newWin:7.12},{n:12,name:"ラスゲアード",places:[539],win:5.39,pair:12.36,place:20.2,rank:8.264,time:96.047,distance:1608.086,blocked:.152,oldWin:6.33,newWin:5.39},{n:7,name:"ティフォシ",places:[338],win:3.38,pair:8.05,place:14.01,rank:8.648,time:96.121,distance:1604.628,blocked:.781,oldWin:3.33,newWin:3.38},{n:17,name:"レッチュベルク",places:[308],win:3.08,pair:7.21,place:11.79,rank:9.63,time:96.259,distance:1611.863,blocked:.498,oldWin:4.39,newWin:3.08},{n:9,name:"カレンハウ",places:[202],win:2.02,pair:5.47,place:9.96,rank:9.692,time:96.299,distance:1606.477,blocked:.435,oldWin:1.73,newWin:2.02},{n:3,name:"レゾルーティオ",places:[196],win:1.96,pair:5.14,place:8.88,rank:10.368,time:96.409,distance:1601.41,blocked:.687,oldWin:2.03,newWin:1.96},{n:5,name:"ブレイクソロ",places:[175],win:1.75,pair:4.23,place:8.07,rank:10.408,time:96.366,distance:1602.683,blocked:1.954,oldWin:1.85,newWin:1.75},{n:6,name:"ロンドンガーズ",places:[159],win:1.59,pair:4.32,place:7.97,rank:10.397,time:96.435,distance:1603.428,blocked:.118,oldWin:1.91,newWin:1.59},{n:10,name:"トウシンマジック",places:[152],win:1.52,pair:3.5,place:6.44,rank:10.888,time:96.457,distance:1605.533,blocked:1.421,oldWin:1.97,newWin:1.52},{n:18,name:"ディープリメンバー",places:[116],win:1.16,pair:3.24,place:6.1,rank:11.014,time:96.492,distance:1612.179,blocked:.374,oldWin:1.06,newWin:1.16},{n:14,name:"ボーデコール",places:[53],win:.53,pair:1.86,place:3.99,rank:11.404,time:96.557,distance:1608.517,blocked:.635,oldWin:.82,newWin:.53},{n:1,name:"ニシノフランケン",places:[28],win:.28,pair:.85,place:1.9,rank:13.061,time:96.786,distance:1601.275,blocked:2.328,oldWin:.41,newWin:.28},{n:15,name:"ホウキフジ",places:[17],win:.17,pair:.45,place:1.28,rank:13.55,time:96.931,distance:1607.781,blocked:.47,oldWin:.28,newWin:.17},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.13,place:.23,rank:15.344,time:97.29,distance:1606.304,blocked:.366,oldWin:.05,newWin:.05}]},{title:"良・緩い流れ",median:93.286,range:[92.512,93.992],run:20263711,order:[11,2,4,13,12,6,8,9,7,3,17,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[3345],win:33.45,pair:52.69,place:65.55,rank:3.445,time:93.92,distance:1605.146,blocked:.091,oldWin:30.37,newWin:33.45},{n:2,name:"ブルージェイ",places:[2375],win:23.75,pair:44.68,place:59.92,rank:3.676,time:94.059,distance:1601.083,blocked:.453,oldWin:22.98,newWin:23.75},{n:4,name:"サトノハクマイ",places:[1229],win:12.29,pair:25.27,place:37.36,rank:5.453,time:94.439,distance:1602.728,blocked:1.075,oldWin:12.5,newWin:12.29},{n:13,name:"シェフザーデ",places:[824],win:8.24,pair:18.54,place:28.7,rank:6.514,time:94.651,distance:1609.113,blocked:.169,oldWin:8.25,newWin:8.24},{n:12,name:"ラスゲアード",places:[634],win:6.34,pair:14.39,place:23.55,rank:7.317,time:94.812,distance:1607.869,blocked:.14,oldWin:7.34,newWin:6.34},{n:6,name:"ロンドンガーズ",places:[437],win:4.37,pair:10.66,place:18.72,rank:7.534,time:94.898,distance:1603.39,blocked:.133,oldWin:4.75,newWin:4.37},{n:8,name:"イッペイ",places:[260],win:2.6,pair:7.51,place:14.02,rank:8.188,time:94.987,distance:1605.444,blocked:.828,oldWin:3.06,newWin:2.6},{n:9,name:"カレンハウ",places:[192],win:1.92,pair:5.63,place:10.82,rank:9.013,time:95.146,distance:1606.382,blocked:.328,oldWin:2.02,newWin:1.92},{n:7,name:"ティフォシ",places:[171],win:1.71,pair:4.98,place:9.74,rank:9.037,time:95.163,distance:1604.364,blocked:.45,oldWin:1.78,newWin:1.71},{n:3,name:"レゾルーティオ",places:[151],win:1.51,pair:5.04,place:9.84,rank:9.355,time:95.231,distance:1601.365,blocked:.392,oldWin:1.61,newWin:1.51},{n:17,name:"レッチュベルク",places:[148],win:1.48,pair:3.84,place:6.92,rank:10.589,time:95.394,distance:1611.523,blocked:.346,oldWin:2.35,newWin:1.48},{n:5,name:"ブレイクソロ",places:[67],win:.67,pair:2.09,place:4.56,rank:10.853,time:95.452,distance:1602.638,blocked:1.164,oldWin:.92,newWin:.67},{n:10,name:"トウシンマジック",places:[66],win:.66,pair:1.51,place:3.21,rank:11.945,time:95.652,distance:1605.421,blocked:.856,oldWin:.82,newWin:.66},{n:18,name:"ディープリメンバー",places:[56],win:.56,pair:1.55,place:3.43,rank:11.744,time:95.596,distance:1611.926,blocked:.24,oldWin:.53,newWin:.56},{n:14,name:"ボーデコール",places:[35],win:.35,pair:1.13,place:2.5,rank:11.661,time:95.594,distance:1608.535,blocked:.411,oldWin:.47,newWin:.35},{n:1,name:"ニシノフランケン",places:[6],win:.06,pair:.19,place:.42,rank:14.736,time:96.185,distance:1601.16,blocked:.941,oldWin:.11,newWin:.06},{n:15,name:"ホウキフジ",places:[4],win:.04,pair:.22,place:.61,rank:13.902,time:96.018,distance:1607.74,blocked:.313,oldWin:.14,newWin:.04},{n:16,name:"レッドレヴェリー",places:[0],win:0,pair:.08,place:.13,rank:16.038,time:96.529,distance:1606.289,blocked:.171,oldWin:0,newWin:0}]},{title:"重・先行争い",median:95.183,range:[94.415,95.892],run:20267338,order:[4,11,2,8,13,7,17,12,5,10,3,9,18,14,1,6,15,16],rows:[{n:4,name:"サトノハクマイ",places:[1978],win:19.78,pair:32.99,place:43.89,rank:5.535,time:96.155,distance:1602.812,blocked:1.963,oldWin:19.32,newWin:19.78},{n:11,name:"ブラッドバローズ",places:[1925],win:19.25,pair:34.64,place:46.6,rank:5.098,time:96.141,distance:1605.237,blocked:.108,oldWin:17.01,newWin:19.25},{n:2,name:"ブルージェイ",places:[1271],win:12.71,pair:25.56,place:36.8,rank:5.974,time:96.324,distance:1601.12,blocked:.714,oldWin:11.85,newWin:12.71},{n:8,name:"イッペイ",places:[1224],win:12.24,pair:23.87,place:33.99,rank:6.256,time:96.342,distance:1605.947,blocked:1.728,oldWin:12.18,newWin:12.24},{n:13,name:"シェフザーデ",places:[740],win:7.4,pair:15.61,place:23.48,rank:7.651,time:96.639,distance:1609.443,blocked:.219,oldWin:7.08,newWin:7.4},{n:7,name:"ティフォシ",places:[482],win:4.82,pair:10.51,place:17.93,rank:8.369,time:96.76,distance:1604.804,blocked:1.071,oldWin:4.69,newWin:4.82},{n:17,name:"レッチュベルク",places:[474],win:4.74,pair:10.24,place:16.1,rank:8.953,time:96.842,distance:1612.083,blocked:.665,oldWin:6.44,newWin:4.74},{n:12,name:"ラスゲアード",places:[457],win:4.57,pair:10.32,place:16.54,rank:9.152,time:96.912,distance:1608.237,blocked:.179,oldWin:4.97,newWin:4.57},{n:5,name:"ブレイクソロ",places:[284],win:2.84,pair:6.41,place:10.76,rank:10.002,time:96.978,distance:1602.724,blocked:2.647,oldWin:3.18,newWin:2.84},{n:10,name:"トウシンマジック",places:[251],win:2.51,pair:6.02,place:10.01,rank:10.058,time:97.005,distance:1605.573,blocked:1.998,oldWin:3.28,newWin:2.51},{n:3,name:"レゾルーティオ",places:[213],win:2.13,pair:5.04,place:8.91,rank:10.972,time:97.205,distance:1601.44,blocked:.96,oldWin:2.24,newWin:2.13},{n:9,name:"カレンハウ",places:[206],win:2.06,pair:5.21,place:9.37,rank:10.217,time:97.086,distance:1606.534,blocked:.565,oldWin:1.88,newWin:2.06},{n:18,name:"ディープリメンバー",places:[187],win:1.87,pair:4.64,place:8.59,rank:10.402,time:97.097,distance:1612.338,blocked:.519,oldWin:1.71,newWin:1.87},{n:14,name:"ボーデコール",places:[95],win:.95,pair:2.94,place:5.51,rank:11.121,time:97.212,distance:1608.503,blocked:.849,oldWin:1.27,newWin:.95},{n:1,name:"ニシノフランケン",places:[94],win:.94,pair:2.58,place:4.8,rank:11.231,time:97.169,distance:1601.375,blocked:3.989,oldWin:1.43,newWin:.94},{n:6,name:"ロンドンガーズ",places:[72],win:.72,pair:2.07,place:3.98,rank:12.558,time:97.531,distance:1603.474,blocked:.123,oldWin:.77,newWin:.72},{n:15,name:"ホウキフジ",places:[40],win:.4,pair:1.09,place:2.14,rank:13.053,time:97.555,distance:1607.843,blocked:.658,oldWin:.54,newWin:.4},{n:16,name:"レッドレヴェリー",places:[7],win:.07,pair:.26,place:.6,rank:14.398,time:97.797,distance:1606.365,blocked:.626,oldWin:.16,newWin:.07}]},{title:"重・内荒れ",median:95.173,range:[94.38,95.905],run:20265542,order:[11,4,2,8,13,12,7,17,3,9,10,5,6,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2779],win:27.79,pair:44.37,place:56.39,rank:4.172,time:96.003,distance:1605.241,blocked:.055,oldWin:25.01,newWin:27.79},{n:4,name:"サトノハクマイ",places:[1766],win:17.66,pair:32.67,place:44.23,rank:5.147,time:96.211,distance:1603.042,blocked:.781,oldWin:17.48,newWin:17.66},{n:2,name:"ブルージェイ",places:[1595],win:15.95,pair:31.58,place:44.8,rank:5.07,time:96.233,distance:1601.409,blocked:.389,oldWin:15.57,newWin:15.95},{n:8,name:"イッペイ",places:[856],win:8.56,pair:19.03,place:29.99,rank:6.362,time:96.507,distance:1606.09,blocked:.792,oldWin:8.94,newWin:8.56},{n:13,name:"シェフザーデ",places:[779],win:7.79,pair:16.53,place:25.85,rank:7.148,time:96.673,distance:1609.426,blocked:.126,oldWin:7.63,newWin:7.79},{n:12,name:"ラスゲアード",places:[562],win:5.62,pair:12.59,place:19.97,rank:8.232,time:96.881,distance:1608.224,blocked:.106,oldWin:6.49,newWin:5.62},{n:7,name:"ティフォシ",places:[394],win:3.94,pair:9.07,place:15.83,rank:8.268,time:96.887,distance:1604.956,blocked:.432,oldWin:3.74,newWin:3.94},{n:17,name:"レッチュベルク",places:[329],win:3.29,pair:7.93,place:13.06,rank:9.223,time:97.038,distance:1612.058,blocked:.393,oldWin:4.65,newWin:3.29},{n:3,name:"レゾルーティオ",places:[172],win:1.72,pair:4.63,place:8.52,rank:10.609,time:97.294,distance:1601.678,blocked:.319,oldWin:1.7,newWin:1.72},{n:9,name:"カレンハウ",places:[154],win:1.54,pair:4.6,place:8.46,rank:10.073,time:97.219,distance:1606.653,blocked:.247,oldWin:1.61,newWin:1.54},{n:10,name:"トウシンマジック",places:[143],win:1.43,pair:3.37,place:6.03,rank:10.892,time:97.329,distance:1605.795,blocked:.84,oldWin:1.76,newWin:1.43},{n:5,name:"ブレイクソロ",places:[138],win:1.38,pair:3.74,place:7.49,rank:10.501,time:97.248,distance:1602.959,blocked:.964,oldWin:1.62,newWin:1.38},{n:6,name:"ロンドンガーズ",places:[132],win:1.32,pair:3.5,place:6.52,rank:11.079,time:97.419,distance:1603.586,blocked:.071,oldWin:1.48,newWin:1.32},{n:18,name:"ディープリメンバー",places:[114],win:1.14,pair:3.24,place:6.39,rank:10.715,time:97.314,distance:1612.346,blocked:.309,oldWin:1.02,newWin:1.14},{n:14,name:"ボーデコール",places:[41],win:.41,pair:1.67,place:3.48,rank:11.617,time:97.469,distance:1608.581,blocked:.428,oldWin:.64,newWin:.41},{n:1,name:"ニシノフランケン",places:[24],win:.24,pair:.76,place:1.57,rank:13.021,time:97.686,distance:1601.808,blocked:1.145,oldWin:.33,newWin:.24},{n:15,name:"ホウキフジ",places:[19],win:.19,pair:.6,place:1.15,rank:13.546,time:97.825,distance:1608.042,blocked:.309,oldWin:.29,newWin:.19},{n:16,name:"レッドレヴェリー",places:[3],win:.03,pair:.12,place:.27,rank:15.325,time:98.206,distance:1606.702,blocked:.218,oldWin:.04,newWin:.03}]},{title:"良・標準",median:93.265,range:[92.497,93.944],run:20261231,order:[11,2,4,13,12,8,6,9,17,7,3,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2972],win:29.72,pair:47.51,place:60.08,rank:3.962,time:93.941,distance:1605.255,blocked:.107,oldWin:26.31,newWin:29.72},{n:2,name:"ブルージェイ",places:[2085],win:20.85,pair:39.43,place:53.53,rank:4.242,time:94.065,distance:1601.084,blocked:.532,oldWin:20.5,newWin:20.85},{n:4,name:"サトノハクマイ",places:[1456],win:14.56,pair:28.46,place:40.02,rank:5.514,time:94.277,distance:1602.753,blocked:1.487,oldWin:14.84,newWin:14.56},{n:13,name:"シェフザーデ",places:[847],win:8.47,pair:18.07,place:27.58,rank:6.99,time:94.564,distance:1609.343,blocked:.203,oldWin:8.48,newWin:8.47},{n:12,name:"ラスゲアード",places:[553],win:5.53,pair:12.66,place:20.34,rank:8.272,time:94.787,distance:1608.086,blocked:.158,oldWin:6.66,newWin:5.53},{n:8,name:"イッペイ",places:[403],win:4.03,pair:10.35,place:17.77,rank:7.915,time:94.726,distance:1605.55,blocked:1.2,oldWin:4.29,newWin:4.03},{n:6,name:"ロンドンガーズ",places:[357],win:3.57,pair:7.98,place:14.2,rank:8.867,time:94.923,distance:1603.453,blocked:.149,oldWin:3.69,newWin:3.57},{n:9,name:"カレンハウ",places:[255],win:2.55,pair:6.65,place:11.89,rank:9.23,time:94.959,distance:1606.535,blocked:.47,oldWin:2.33,newWin:2.55},{n:17,name:"レッチュベルク",places:[223],win:2.23,pair:5.13,place:9.11,rank:10.49,time:95.125,distance:1611.778,blocked:.494,oldWin:3.15,newWin:2.23},{n:7,name:"ティフォシ",places:[215],win:2.15,pair:5.72,place:10.54,rank:9.319,time:94.974,distance:1604.456,blocked:.677,oldWin:2.19,newWin:2.15},{n:3,name:"レゾルーティオ",places:[174],win:1.74,pair:5.19,place:9.61,rank:9.99,time:95.091,distance:1601.364,blocked:.597,oldWin:1.9,newWin:1.74},{n:5,name:"ブレイクソロ",places:[151],win:1.51,pair:4.05,place:7.62,rank:10.184,time:95.061,distance:1602.678,blocked:1.997,oldWin:1.84,newWin:1.51},{n:10,name:"トウシンマジック",places:[121],win:1.21,pair:2.99,place:5.85,rank:10.993,time:95.19,distance:1605.537,blocked:1.485,oldWin:1.51,newWin:1.21},{n:18,name:"ディープリメンバー",places:[92],win:.92,pair:2.55,place:4.76,rank:11.581,time:95.296,distance:1612.229,blocked:.369,oldWin:.85,newWin:.92},{n:14,name:"ボーデコール",places:[65],win:.65,pair:2.01,place:4.27,rank:11.252,time:95.247,distance:1608.741,blocked:.68,oldWin:.9,newWin:.65},{n:1,name:"ニシノフランケン",places:[16],win:.16,pair:.63,place:1.43,rank:13.275,time:95.525,distance:1601.17,blocked:2.13,oldWin:.32,newWin:.16},{n:15,name:"ホウキフジ",places:[12],win:.12,pair:.49,place:1.14,rank:13.595,time:95.627,distance:1607.872,blocked:.485,oldWin:.2,newWin:.12},{n:16,name:"レッドレヴェリー",places:[3],win:.03,pair:.13,place:.26,rank:15.332,time:95.937,distance:1606.439,blocked:.405,oldWin:.04,newWin:.03}]},{title:"重・標準",median:95.253,range:[94.47,95.965],run:20269627,order:[11,4,2,8,13,12,7,17,3,9,5,10,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2429],win:24.29,pair:41.25,place:54.36,rank:4.347,time:96.082,distance:1605.143,blocked:.1,oldWin:21.59,newWin:24.29},{n:4,name:"サトノハクマイ",places:[1836],win:18.36,pair:31.7,place:42.87,rank:5.389,time:96.262,distance:1602.779,blocked:1.627,oldWin:18.12,newWin:18.36},{n:2,name:"ブルージェイ",places:[1594],win:15.94,pair:31.2,place:44.09,rank:5.126,time:96.275,distance:1601.121,blocked:.642,oldWin:15.34,newWin:15.94},{n:8,name:"イッペイ",places:[947],win:9.47,pair:20.36,place:30.66,rank:6.363,time:96.506,distance:1605.841,blocked:1.322,oldWin:9.7,newWin:9.47},{n:13,name:"シェフザーデ",places:[792],win:7.92,pair:16.71,place:25.61,rank:7.177,time:96.683,distance:1609.255,blocked:.185,oldWin:7.81,newWin:7.92},{n:12,name:"ラスゲアード",places:[532],win:5.32,pair:12.28,place:19.67,rank:8.338,time:96.899,distance:1608.067,blocked:.157,oldWin:6.01,newWin:5.32},{n:7,name:"ティフォシ",places:[413],win:4.13,pair:9.59,place:16.44,rank:8.227,time:96.883,distance:1604.695,blocked:.859,oldWin:4.35,newWin:4.13},{n:17,name:"レッチュベルク",places:[383],win:3.83,pair:8.3,place:13.6,rank:9.146,time:97.022,distance:1611.837,blocked:.511,oldWin:5.16,newWin:3.83},{n:3,name:"レゾルーティオ",places:[199],win:1.99,pair:5.21,place:9.03,rank:10.491,time:97.282,distance:1601.436,blocked:.741,oldWin:2.03,newWin:1.99},{n:9,name:"カレンハウ",places:[183],win:1.83,pair:4.84,place:8.99,rank:10.012,time:97.207,distance:1606.407,blocked:.429,oldWin:1.69,newWin:1.83},{n:5,name:"ブレイクソロ",places:[172],win:1.72,pair:4.38,place:7.81,rank:10.504,time:97.235,distance:1602.679,blocked:1.917,oldWin:2.01,newWin:1.72},{n:10,name:"トウシンマジック",places:[168],win:1.68,pair:4.02,place:6.94,rank:10.81,time:97.305,distance:1605.471,blocked:1.391,oldWin:2.13,newWin:1.68},{n:18,name:"ディープリメンバー",places:[132],win:1.32,pair:3.58,place:6.64,rank:10.691,time:97.301,distance:1612.093,blocked:.392,oldWin:1.28,newWin:1.32},{n:6,name:"ロンドンガーズ",places:[106],win:1.06,pair:2.88,place:5.73,rank:11.322,time:97.457,distance:1603.419,blocked:.109,oldWin:1.13,newWin:1.06},{n:14,name:"ボーデコール",places:[55],win:.55,pair:1.89,place:3.78,rank:11.543,time:97.447,distance:1608.337,blocked:.613,oldWin:.7,newWin:.55},{n:1,name:"ニシノフランケン",places:[30],win:.3,pair:1,place:2.11,rank:12.774,time:97.617,distance:1601.353,blocked:2.471,oldWin:.48,newWin:.3},{n:15,name:"ホウキフジ",places:[24],win:.24,pair:.66,place:1.33,rank:13.486,time:97.812,distance:1607.702,blocked:.459,oldWin:.39,newWin:.24},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.15,place:.34,rank:15.255,time:98.2,distance:1606.233,blocked:.343,oldWin:.08,newWin:.05}]},{title:"稍重・先行争い",median:94.416,range:[93.668,95.102],run:20262803,order:[11,4,2,8,13,12,17,7,5,10,9,3,18,6,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2182],win:21.82,pair:37.29,place:49.61,rank:4.857,time:95.275,distance:1605.302,blocked:.118,oldWin:19.32,newWin:21.82},{n:4,name:"サトノハクマイ",places:[1878],win:18.78,pair:32.29,place:43.21,rank:5.617,time:95.367,distance:1602.818,blocked:1.919,oldWin:18.34,newWin:18.78},{n:2,name:"ブルージェイ",places:[1445],win:14.45,pair:28.44,place:40.65,rank:5.583,time:95.439,distance:1601.097,blocked:.691,oldWin:13.96,newWin:14.45},{n:8,name:"イッペイ",places:[940],win:9.4,pair:19.75,place:29.12,rank:6.76,time:95.629,distance:1605.883,blocked:1.637,oldWin:9.74,newWin:9.4},{n:13,name:"シェフザーデ",places:[785],win:7.85,pair:16.56,place:24.78,rank:7.511,time:95.78,distance:1609.51,blocked:.224,oldWin:7.63,newWin:7.85},{n:12,name:"ラスゲアード",places:[489],win:4.89,pair:10.74,place:17.17,rank:9.087,time:96.057,distance:1608.29,blocked:.169,oldWin:5.39,newWin:4.89},{n:17,name:"レッチュベルク",places:[406],win:4.06,pair:8.8,place:14.19,rank:9.404,time:96.074,distance:1612.091,blocked:.624,oldWin:5.51,newWin:4.06},{n:7,name:"ティフォシ",places:[380],win:3.8,pair:8.86,place:15.24,rank:8.813,time:96,distance:1604.706,blocked:1.009,oldWin:3.73,newWin:3.8},{n:5,name:"ブレイクソロ",places:[267],win:2.67,pair:6.24,place:10.87,rank:9.949,time:96.123,distance:1602.714,blocked:2.71,oldWin:3.14,newWin:2.67},{n:10,name:"トウシンマジック",places:[251],win:2.51,pair:5.77,place:9.8,rank:10.12,time:96.168,distance:1605.626,blocked:2.048,oldWin:3.26,newWin:2.51},{n:9,name:"カレンハウ",places:[240],win:2.4,pair:6.06,place:10.67,rank:9.877,time:96.179,distance:1606.629,blocked:.576,oldWin:2.05,newWin:2.4},{n:3,name:"レゾルーティオ",places:[210],win:2.1,pair:5.27,place:8.93,rank:10.864,time:96.333,distance:1601.416,blocked:.921,oldWin:2.2,newWin:2.1},{n:18,name:"ディープリメンバー",places:[174],win:1.74,pair:4.21,place:7.68,rank:10.68,time:96.289,distance:1612.464,blocked:.48,oldWin:1.47,newWin:1.74},{n:6,name:"ロンドンガーズ",places:[120],win:1.2,pair:3.08,place:5.64,rank:11.666,time:96.502,distance:1603.488,blocked:.144,oldWin:1.31,newWin:1.2},{n:14,name:"ボーデコール",places:[107],win:1.07,pair:3.09,place:5.83,rank:10.996,time:96.328,distance:1608.694,blocked:.878,oldWin:1.18,newWin:1.07},{n:1,name:"ニシノフランケン",places:[82],win:.82,pair:2.29,place:3.95,rank:11.62,time:96.362,distance:1601.282,blocked:3.822,oldWin:1.18,newWin:.82},{n:15,name:"ホウキフジ",places:[34],win:.34,pair:.92,place:2.04,rank:13.139,time:96.681,distance:1607.916,blocked:.677,oldWin:.47,newWin:.34},{n:16,name:"レッドレヴェリー",places:[10],win:.1,pair:.34,place:.62,rank:14.459,time:96.898,distance:1606.432,blocked:.645,oldWin:.12,newWin:.1}]},{title:"稍重・オッズ不使用",median:94.458,range:[93.71,95.143],run:20268293,order:[11,2,4,8,13,7,12,17,3,6,9,5,10,18,14,1,15,16],rows:[{n:11,name:"ブラッドバローズ",places:[2570],win:25.7,pair:42.47,place:54.77,rank:4.328,time:95.232,distance:1605.33,blocked:.1,oldWin:23,newWin:25.7},{n:2,name:"ブルージェイ",places:[1791],win:17.91,pair:34.24,place:47.36,rank:4.832,time:95.365,distance:1601.108,blocked:.59,oldWin:17.18,newWin:17.91},{n:4,name:"サトノハクマイ",places:[1573],win:15.73,pair:28.36,place:39.16,rank:5.733,time:95.493,distance:1602.749,blocked:1.539,oldWin:15.76,newWin:15.73},{n:8,name:"イッペイ",places:[817],win:8.17,pair:17.59,place:26.99,rank:6.807,time:95.728,distance:1605.778,blocked:1.332,oldWin:8.4,newWin:8.17},{n:13,name:"シェフザーデ",places:[770],win:7.7,pair:16.96,place:25.99,rank:7.269,time:95.822,distance:1609.397,blocked:.199,oldWin:8.18,newWin:7.7},{n:7,name:"ティフォシ",places:[515],win:5.15,pair:11.68,place:19.06,rank:7.875,time:95.936,distance:1604.741,blocked:.833,oldWin:4.96,newWin:5.15},{n:12,name:"ラスゲアード",places:[371],win:3.71,pair:8.56,place:14.31,rank:9.388,time:96.196,distance:1608.199,blocked:.138,oldWin:4.27,newWin:3.71},{n:17,name:"レッチュベルク",places:[308],win:3.08,pair:6.91,place:11.73,rank:9.795,time:96.231,distance:1611.883,blocked:.52,oldWin:4.49,newWin:3.08},{n:3,name:"レゾルーティオ",places:[257],win:2.57,pair:6.36,place:10.95,rank:9.916,time:96.28,distance:1601.436,blocked:.711,oldWin:2.58,newWin:2.57},{n:6,name:"ロンドンガーズ",places:[235],win:2.35,pair:5.95,place:10.74,rank:9.73,time:96.271,distance:1603.46,blocked:.137,oldWin:2.42,newWin:2.35},{n:9,name:"カレンハウ",places:[232],win:2.32,pair:5.86,place:10.66,rank:9.544,time:96.219,distance:1606.539,blocked:.441,oldWin:2.13,newWin:2.32},{n:5,name:"ブレイクソロ",places:[189],win:1.89,pair:4.83,place:8.64,rank:10.278,time:96.285,distance:1602.707,blocked:1.961,oldWin:2.18,newWin:1.89},{n:10,name:"トウシンマジック",places:[134],win:1.34,pair:3.19,place:5.7,rank:11.269,time:96.463,distance:1605.292,blocked:1.349,oldWin:1.61,newWin:1.34},{n:18,name:"ディープリメンバー",places:[116],win:1.16,pair:3.28,place:6.28,rank:11.051,time:96.439,distance:1612.286,blocked:.37,oldWin:1.08,newWin:1.16},{n:14,name:"ボーデコール",places:[49],win:.49,pair:1.65,place:3.28,rank:11.919,time:96.583,distance:1608.304,blocked:.592,oldWin:.59,newWin:.49},{n:1,name:"ニシノフランケン",places:[34],win:.34,pair:1.1,place:2.3,rank:12.693,time:96.658,distance:1601.316,blocked:2.533,oldWin:.68,newWin:.34},{n:15,name:"ホウキフジ",places:[34],win:.34,pair:.85,place:1.75,rank:13.213,time:96.804,distance:1608.022,blocked:.488,oldWin:.43,newWin:.34},{n:16,name:"レッドレヴェリー",places:[5],win:.05,pair:.16,place:.33,rank:15.359,time:97.231,distance:1606.297,blocked:.351,oldWin:.06,newWin:.05}]}]};var Ts=new URLSearchParams(location.search),Es=["movie","start"].includes(Ts.get("edition"))?Ts.get("edition"):"forecast",Ni=Es!=="forecast",Ir=Es==="movie",As=Ir?"previous":"new",en=Ph[Es],Wo=en.length-1;Ni&&vc.horses.forEach((i,e)=>i.odds=Ih[e]);var zo=vc;function Y1(i,e){let t=(Math.imul(e+17,2135587861)^Math.imul(i,2571023037)^3876938921)>>>0;return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}var J1=zo.horses,yc=Math.PI,Ho=440,Oh=1126.4,Gn=.25,kh=1.24,Dh=1.2,mt=(i,e=0,t=1)=>i<e?e:i>t?t:i;function Fi(i){return i=mt(i),i*i*(3-2*i)}function Z1(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Lh(i){return 2.4-.24*mt((i-350)/650)-2.16*mt((i-1e3)/400)+1.8*mt((i-1400)/120)}function Uh(i){return(Lh(i+12)-Lh(i-12))/24}var Cs=Oh-Ho,Bi=72,Vo=yc/(Cs-Bi);function Nh(i){return Vo*mt(Math.min(i-Ho,Oh-i)/Bi)}function $1(i){let e=mt(i-Ho,0,Cs);return e<Bi?.5*Vo*e*e/Bi:e>Cs-Bi?yc-.5*Vo*(Cs-e)*(Cs-e)/Bi:Vo*(e-Bi*.5)}var Fh=[0],Bh=[0];for(let i=1;i<=Math.ceil(Cs*10);i++){let e=$1(Ho+(i-.5)*.1);Fh.push(Fh[i-1]+Math.cos(e)*.1),Bh.push(Bh[i-1]+Math.sin(e)*.1)}var Wh=[{title:"稍重・標準",wet:.6,tempo:0,rail:.16},{title:"良・緩い流れ",wet:0,tempo:-.36,rail:0},{title:"重・先行争い",wet:1,tempo:.33,rail:.24},{title:"重・内荒れ",wet:1,tempo:0,rail:.68},{title:"良・標準",wet:0,tempo:0,rail:0},{title:"重・標準",wet:1,tempo:0,rail:.24},{title:"稍重・先行争い",wet:.6,tempo:.33,rail:.16}];function j1(i){let e=0,t=0,n=0,s=0,r=0,a=0,o=0,c=0;i.runs.forEach((f,m)=>{let y=Math.pow(.66,m)*(f.surf==="芝"?1:.2);e+=y;let _=(f.pos-1)/(f.field-1),p=f.lap.slice(-3).reduce((S,v)=>S+v,0)-f.end;t+=y*mt((.27-_)*2.7+(1600-f.d)*85e-5,-1,1),n+=y*mt(.56-(f.rank-1)/(f.field-1)+.32*p,-.45,.75),s+=y*mt((f.d-1600)/250,-1,1),f.going!=="良"&&(r+=y*mt(1.05-.32*(f.fin-1)-.4*f.delta,-1,1),a+=y),f.track==="阪神"&&f.surf==="芝"&&f.d===1600&&f.fin<=3&&o++,f.d===1600&&f.surf==="芝"&&f.fin<=3&&c++}),t/=e,n/=e,s/=e,r/=a+.58;let l=mt(110-4.3*Math.log(i.odds/5),94,112),d=i.pr||mt((i.runs[0].grade==="GⅡ"?103:i.runs[0].grade==="1勝ク"?102:99.5)+n*3+(i.form[0]>1?1.7:0)-(i.runs[0].surf==="ダ"?4:0),94,105),h=.62*d+.38*l,u=.015*(h-105)+.022*Math.min(1,o)+.009*Math.min(2,c)-.016*(i.days>100)-.022*i.runs.every(f=>["中京","新潟","東京"].includes(f.track))+.024*n;return{...i,prCalc:d,lead:t,late:n,wet:r,dist:s,ability:u,level:h,sd:.118+.029/Math.sqrt(i.runs.length)+.015*(i.days>100)}}var K1=J1.map(j1);function Mc(i,e=0,t=!1,n={},s,r,a=!1){let o=Z1(i),c=()=>Math.sqrt(-2*Math.log(Math.max(1e-8,o())))*Math.cos(2*yc*o()),{wet:l,tempo:d,rail:h}={...Wh[e],...n},u=d+mt(c()*.17,-.4,.4),f=c()*.048-.34*l,m=K1.map((x,R)=>{let P=mt(x.lead+c()*.32,-1.26,1.26),D=c(),N=o(),X=Ss[R],G=N<.087?o():Y1(i,R),j=n.legacy?.087:n.rates?.[R]??X.rate,V=N<j,ee=n.legacy?1.1:n.taus?.[R]??X.tau,oe=mt(.21+D*.083+(V?.14+G*.3:0),.07,.72);return{id:R,n:R+1,s:0,x:Dh+s[R]*kh,lane:s[R],dest:s[R],u:0,m0:0,m1:0,m2:0,speed:0,level:x.ability+(n.noMarket?.015*(x.prCalc-x.level):0)+l*(.076*x.wet+.029*x.dist)+c()*x.sd+c()*l*(.052-.014*Math.abs(x.wet)),tactic:P,attack:mt(c()*39+985-26*P,870,1090),finish:c()*.132+.13*x.late-.145*P+.068*x.dist,burst:c()*.245,breaktime:oe,lateGate:V,launchTau:ee,paceNoise:o()*6.28,load:0,delay:0,metres:0,stamp:0,splits:[],previous:0,move:0,offset:o()*2*Math.PI,step:0,blocked:0,target:0,next:0,nextX:0,crit:0,phase:0,frames:t?[]:null}});function y(x,R){let P=R===0?x.m0++:R===1?x.m1++:x.m2++,D=(x.id*3+R)*512+P;if(a)return r[D]=o();if(r[D]>=0)return r[D];let N=(Math.imul(D+1,2654435761)^Math.imul(i,2246822507)^3495050663)>>>0;return N=Math.imul(N^N>>>16,2146121005),N=Math.imul(N^N>>>15,2221713035),r[D]=((N^N>>>16)>>>0)/4294967296}let _=[1e4,1e4,1e4],p=[1e4,1e4,1e4],S=[null,null,null],v=m.slice(),g=0,T=0,E=0,A=20;function I(){for(let x of m)x.frames.push(x.s,x.x,x.speed,x.phase,x.metres)}t&&I();for(let x=0;x<490;x++){let R=x*Gn;for(let P=1;P<18;P++){let D=v[P],N=P;for(;N>0&&v[N-1].s<D.s;)v[N]=v[N-1],N--;v[N]=D}for(let P=0;P<18;P++){let D=v[P],N=D.s,X=1-Fi((N-335)/280),G=Fi((N-D.attack)/205),j=Fi((N-1250)/155),V=h*mt((3.25-D.x)/2.2)*(.15+.85*j),ee=16.64+X*(.72+u)+G*1.23-.94*Fi((N-1380)/168);ee+=D.level*(.58+1.06*G)+f-V-32*Uh(N),ee+=X*(D.tactic*.47+D.burst*(1-Fi(N/360)))+D.tactic*.041,ee+=G*(D.finish-mt(D.load/36,-.26,.75)-u*.53*D.tactic-.08*l)+.042*Math.sin(.55*R+D.paceNoise),N>1600&&(ee=Math.max(6,ee-1.1*(R-D.stamp))),D.target=ee,D.speed+=mt((ee-D.speed)*(1-Math.exp(-mt(R+Gn-D.breaktime,0,Gn)/(N<55?D.launchTau:.62))),-.68,3.7)}for(let P=0;P<18;P++){let D=v[P],N=D.s,X=D.lane;if(N>40&&N<1550&&D.dest===X&&R>=D.delay){_[0]=_[1]=_[2]=p[0]=p[1]=p[2]=1e4,S[0]=S[1]=S[2]=null;for(let Se=0;Se<18;Se++){if(Se===P)continue;let Ne=v[Se],qe=Ne.s-N;if(qe<-10)break;if(!(qe>23||Ne.lane>X+2||Ne.lane<X-2))for(let ze=Math.min(Ne.lane,Ne.dest);ze<=Math.max(Ne.lane,Ne.dest);ze++){let Y=ze-X+1;if(Y<0||Y>2)continue;let $=qe+(Ne.speed-D.speed)*1.22;p[Y]=Math.min(p[Y],Math.abs(qe),Math.sign(qe)*$),Se<P&&qe<_[Y]&&(_[Y]=qe,S[Y]=Ne)}}let j=_[1]<6.4&&S[1]&&D.target>S[1].speed+.02,V=N>1040&&D.x<3.3&&h>.29,ee=X>0&&N<960,oe=0,ve=0;for(let Se=-1;Se<=1;Se+=2){if(X+Se<0||X+Se>=18||p[Se+1]<3.14)continue;let Ne=(j&&_[Se+1]>_[1]+.45?2.2:0)+(Se<0&&ee?.67:0)+(Se>0&&V?.8:0);_[Se+1]<3.5&&(Ne-=1.2),Ne>ve&&(ve=Ne,oe=Se)}oe&&(D.dest+=oe,D.move=.96+y(D,0)*.32,D.u=0),D.delay=R+.26+y(D,1)*.5}D.dest!==X&&(D.u=mt(D.u+Gn/D.move),D.u===1&&(D.lane=D.dest,D.delay=R+.03+y(D,2)*.15)),D.nextX=Dh+kh*(X+(D.dest-X)*Fi(D.u));let G=Math.sqrt(Math.max(0,(D.speed*Gn)**2-(D.nextX-D.x)**2))/(1+Nh(N+2)*((D.x+D.nextX)*.5-1));D.next=N+G;for(let j=0;j<P;j++){let V=v[j];if(Math.abs(V.nextX-D.nextX)>1.16)continue;let ee=V.next-2.82;if(D.next>ee){let oe=D.next-ee;D.next=Math.max(N,ee),D.speed=Math.max(.01,D.speed-oe/Gn),N<1600&&(D.blocked+=oe)}t&&D.next<1600&&(A=Math.min(A,V.next-D.next))}N>85&&N<1100&&(D.load+=Gn*(D.speed-(16.64+.72*(1-Fi((N-335)/280))+f+D.level*.58-32*Uh(N))))}for(let P of m){let D=P.next-P.s,N=P.nextX-P.x,X=D*(1+Nh(P.s+2)*((P.x+P.nextX)*.5-1)),G=N===0?Math.abs(X):Math.hypot(X,N);if(P.phase+=G/(5.45+.097*P.speed+(P.id%5-2)*.035),P.s<1600&&P.next>=(P.splits.length+1)*200){let j=((P.splits.length+1)*200-P.s)/D;P.splits.push(R+j*Gn),P.splits.length===8&&(P.stamp=P.splits[7],P.distance=P.metres+j*G,T++)}P.metres+=G,P.x=P.nextX,P.s=P.next}if(t&&I(),E++,T===18)break}if(T!==18)throw Error("Incomplete race "+i);let w=m.slice().sort((x,R)=>x.stamp-R.stamp).map(x=>x.id);return{runners:m,order:w,time:E*Gn,seed:i,scenario:e,pace:u,minGap:A}}Wh.push({title:"良・先行争い",wet:0,tempo:.33,rail:0});var Q1=zo.horses,zh=Math.PI,Ps=440,bc=1126.4,Sc=.25,ks=1.24,Vh=1.2,Ke=(i,e=0,t=1)=>i<e?e:i>t?t:i;function qo(i){return i=Ke(i),i*i*(3-2*i)}function Tc(i){let e=i|0;return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function wc(i){return 2.4-.24*Ke((i-350)/650)-2.16*Ke((i-1e3)/400)+1.8*Ke((i-1400)/120)}function Hh(i){return(wc(i+12)-wc(i-12))/24}var Rs=bc-Ps,Oi=72,Go=zh/(Rs-Oi);function Gh(i){return Go*Ke(Math.min(i-Ps,bc-i)/Oi)}function Xh(i){let e=Ke(i-Ps,0,Rs);return e<Oi?.5*Go*e*e/Oi:e>Rs-Oi?zh-.5*Go*(Rs-e)*(Rs-e)/Oi:Go*(e-Oi*.5)}var Is=[0],Xo=[0];for(let i=1;i<=Math.ceil(Rs*10);i++){let e=Xh(Ps+(i-.5)*.1);Is.push(Is[i-1]+Math.cos(e)*.1),Xo.push(Xo[i-1]+Math.sin(e)*.1)}function Ct(i,e=0){let t=Xh(i),n=Ke((i-Ps)*10,0,Is.length-1),s=Math.min(Is.length-2,Math.floor(n)),r=n-s;return{x:Math.min(i,Ps)+Is[s]*(1-r)+Is[s+1]*r-Math.max(0,i-bc)+Math.sin(t)*e,y:wc(i),z:Xo[s]*(1-r)+Xo[s+1]*r-Math.cos(t)*e,a:t}}var Pr=[{title:"稍重・標準",wet:.6,tempo:0,rail:.16},{title:"良・緩い流れ",wet:0,tempo:-.36,rail:0},{title:"重・先行争い",wet:1,tempo:.33,rail:.24},{title:"重・内荒れ",wet:1,tempo:0,rail:.68},{title:"良・標準",wet:0,tempo:0,rail:0},{title:"重・標準",wet:1,tempo:0,rail:.24},{title:"稍重・先行争い",wet:.6,tempo:.33,rail:.16}];function eg(i){let e=0,t=0,n=0,s=0,r=0,a=0,o=0,c=0;i.runs.forEach((f,m)=>{let y=Math.pow(.66,m)*(f.surf==="芝"?1:.2);e+=y;let _=(f.pos-1)/(f.field-1),p=f.lap.slice(-3).reduce((S,v)=>S+v,0)-f.end;t+=y*Ke((.27-_)*2.7+(1600-f.d)*85e-5,-1,1),n+=y*Ke(.56-(f.rank-1)/(f.field-1)+.32*p,-.45,.75),s+=y*Ke((f.d-1600)/250,-1,1),f.going!=="良"&&(r+=y*Ke(1.05-.32*(f.fin-1)-.4*f.delta,-1,1),a+=y),f.track==="阪神"&&f.surf==="芝"&&f.d===1600&&f.fin<=3&&o++,f.d===1600&&f.surf==="芝"&&f.fin<=3&&c++}),t/=e,n/=e,s/=e,r/=a+.58;let l=Ke(110-4.3*Math.log(i.odds/5),94,112),d=i.pr||Ke((i.runs[0].grade==="GⅡ"?103:i.runs[0].grade==="1勝ク"?102:99.5)+n*3+(i.form[0]>1?1.7:0)-(i.runs[0].surf==="ダ"?4:0),94,105),h=.62*d+.38*l,u=.015*(h-105)+.022*Math.min(1,o)+.009*Math.min(2,c)-.016*(i.days>100)-.022*i.runs.every(f=>["中京","新潟","東京"].includes(f.track))+.024*n;return{...i,prCalc:d,lead:t,late:n,wet:r,dist:s,ability:u,level:h,sd:.118+.029/Math.sqrt(i.runs.length)+.015*(i.days>100)}}var rt=Q1.map(eg);function Yo(i,e){let t=Ke(e/Sc,0,i.frames.length/5-1),n=Math.min(Math.floor(t),i.frames.length/5-2),s=t-n,r=i.frames;return[0,1,2,3,4].map(a=>r[n*5+a]*(1-s)+r[n*5+a+5]*s)}Pr.push({title:"良・先行争い",wet:0,tempo:.33,rail:0});var fi=18,Zx=fi*fi,Jh=fi*3*512,Ds=Array.from({length:fi},(i,e)=>e),qh=[Ds.slice()],Yh=Array.from({length:fi},()=>Array(fi).fill(0)),tg=[Ds];for(let i=0;i<fi;i++)for(let e=i+1;e<fi;e++){let t=Ds.slice();t[i]=e,t[e]=i,Yh[i][e]=Yh[e][i]=qh.length,qh.push(t),tg.push([i,e])}function Zh(i,e=0,t=!1,n={}){let s=Number(document.getElementById("subject").value||11)-1,r=Number(document.getElementById("slot").value||s+1)-1,a=document.getElementById("variant").value,o=new Float64Array(Jh).fill(-1),c=Ds.slice();c[s]=r,c[r]=s;let l=Mc(i,e,!1,{...n,legacy:!0},Ds,o,!0);if(a==="previous"&&(n={...n,legacy:!0}),a==="plain"||a==="late"){let h=Ss.map(u=>u.rate);h[s]=a==="late"?1:0,n={...n,rates:h}}let d=Mc(i,e,t,n,c,o);return d.mode=a,d.slot=r,d.who=s,d.gates=c,d.before=l,d}function jh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new vt,l=0;for(let d=0;d<i.length;++d){let h=i[d],u=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(h.morphAttributes[f])}if(e){let f;if(t)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(t){let d=0,h=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(let d in r){let h=$h(r[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(let d in a){let h=a[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){let f=[];for(let y=0;y<a[d].length;++y)f.push(a[d][y][u]);let m=$h(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(m)}}return c}function $h(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let d=i[l];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new bt(a,t,n),c=0;for(let l=0;l<i.length;++l){let d=i[l];if(d.isInterleavedBufferAttribute){let h=c/t;for(let u=0,f=d.count;u<f;u++)for(let m=0;m<t;m++){let y=d.getComponent(u,m);o.setComponent(u+h,m,y)}}else a.set(d.array,c);c+=d.count*t}return s!==void 0&&(o.gpuType=s),o}var gt=U,Ec=new gt(0,1,0),sv=new gt(1,0,0),Xn=Math.PI*2,kr=["#f7f5e8","#24283c","#ec3944","#2876df","#ffdd2f","#10a85d","#ff8126","#fb90c2"];function Nt(i,e){let t=new Un;return t.name=e||"",i?.add(t),t}var ng=new _r({vertexColors:!0,roughness:.77,metalness:.025,side:At});function qn(i,e,t,n){let s=new kt(e,t);return n&&(s.name=n),i?.add(s),s}var ig=new gt,sg=new an,rg=new gt(1,1,1),Kh=new et,Ut=class{constructor(){this.chunks=[]}add(e,t,n=0,s=0,r=0,a=0,o=0,c=0,l=1,d=1,h=1){let u=a?.isQuaternion?a:sg.setFromEuler(new qt(a,o,c,"YXZ"));Kh.compose(ig.set(n,s,r),u,rg.set(l,d,h)),e.applyMatrix4(Kh);for(let y in e.attributes)y!=="normal"&&y!=="position"&&e.deleteAttribute(y);e.index||e.setIndex(Array.from({length:e.attributes.position.count},(y,_)=>_)),e.attributes.normal||e.computeVertexNormals();let f=new Re(t),m=new Float32Array(e.attributes.position.count*3);for(let y=0;y<m.length;y+=3)m[y]=f.r,m[y+1]=f.g,m[y+2]=f.b;return e.setAttribute("color",new bt(m,3)),this.chunks.push(e),this}oval(e,t,n,s,r,a,o,c=0,l=12){return this.add(new Ai(1,l,Math.max(5,l*.64|0)),e,t,n,s,0,0,c,r,a,o)}box(e,t,n,s,r,a,o,c=0,l=0,d=0){return this.add(new oi(r,a,o),e,t,n,s,d,c,l)}rod(e,t,n,s,r=s,a=8){let o=new gt(...t),c=new gt(...n),l=o.clone().lerp(c,.5),d=o.distanceTo(c);return this.add(new Wn(r,s,d,a),e,l.x,l.y,l.z,new an().setFromUnitVectors(Ec,c.sub(o).normalize()))}tube(e,t,n,s=10,r=6){return this.add(new gr(new fs(t.map(a=>new gt(...a))),s,n,r),e)}loft(e,t,n=14){let s=[],r=[];for(let o=0;o<t.length;o++){let[c,l,d,h,u]=t[o],f=t[Math.max(0,o-1)],m=t[Math.min(t.length-1,o+1)],y=Math.atan2(m[1]-f[1],m[0]-f[0]);for(let _=0;_<n;_++){let p=_*Xn/n,S=h*Math.cos(p);s.push(c-S*Math.sin(y),l+S*Math.cos(y),d+u*Math.sin(p));let v=o*n+_,g=o*n+(_+1)%n;o&&r.push(v-n,g-n,v,v,g-n,g)}}let a=new vt;return a.setAttribute("position",new Je(s,3)),a.setIndex(r),a.computeVertexNormals(),this.add(a,e)}finish(e,t,n=ng){if(!this.chunks.length)return;let s=jh(this.chunks,!1);return this.chunks=[],qn(e,s,n,t)}};function Yn(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new cr(n);return s.colorSpace=Tt,s.anisotropy=4,s}function An(i,e,t,n=512,s=96,r=0){return Yn(n,s,a=>{a.fillStyle=e,a.fillRect(0,0,n,s),a.font="900 "+(r||s*.69)+'px "Arial","Meiryo",sans-serif',a.textAlign="center",a.textBaseline="middle",a.fillStyle=t,a.fillText(i,n*.5,s*.53,n*.93)})}function Wt(i,e,t,n,s,r,a,o=0,c=!1){let l=c?new On({map:e}):new Dt({map:e}),d=qn(i,new _n(r,a),l,"Sign");return d.position.set(t,n,s),d.rotation.y=o,d}var ag=["#116ba4","#129866","#d51c37","#047f76","#fff4cf","#2f3f80","#ccb251","#d44320","#cc1850","#096247","#e53a36","#28ab9a","#3555c2","#d79f20","#183c63","#f6f2ea","#ecbe28","#7f1688"],og=["#ffd766","#ffedb7","#fff3e0","#ffd156","#c71938","#e4493d","#192335","#ffd158","#52d5d5","#fcf5e3","#ffda38","#f2efe4","#eddfbe","#1e4e93","#d3402c","#1e51b1","#1f5647","#72e6b7"],lg="#211a23",cg="#392633",Dr="#1e1920",Ls="#fff8e3",dg="#dca456",hg=["#864629","#482924","#9a4e2b","#8b4024","#6b3622","#3f2525","#4d2923","#be6731","#4b2b20","#90422d","#864120","#ab5230","#452421","#ab5423","#683125","#b56238","#8d452b","#49251f"],ug=()=>Yn(128,128,i=>{let e=i.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"#000e"),e.addColorStop(.52,"#0008"),e.addColorStop(1,"#0000"),i.fillStyle=e,i.fillRect(0,0,128,128)}),Ac;function Jo(i,e,t,n,s=!1,r=1,a){let o=new Ut;return s?o.loft(e,[[0,-.09,0,.007,.007],[0,.03,0,t*.8,t*r*.84],[0,.21,0,t,t*r],[0,.48,0,t*.87,t*r*.87],[0,.92,0,n,n*r],[0,1.05,0,n*.63,n*.68],[0,1.1,0,.005,.005]],10):o.rod(e,[0,0,0],[0,1,0],t,n,8),o.oval(a||e,0,1,0,n*1.08,.1,n*1.05,0,8),o.finish(i,"Limb")}var Cc=new gt;function Zo(i,e,t,n,s,r,a){i.position.set(e,t,n),Cc.set(s-e,r-t,a-n),i.scale.y=Math.max(.001,Cc.length()),i.quaternion.setFromUnitVectors(Ec,Cc.normalize())}var fg=[[0,1.28,.065,.92,.58,.48,1.08],[.1,.57,.054,.55,.61,.32,.99],[.2,-.16,.066,.14,.57,.11,1.03],[.29,-.52,.21,-.09,.69,.08,1.1],[.42,-.29,.53,.23,.78,.18,1.08],[.58,.16,.65,.73,.77,.37,1.04],[.7,.64,.66,1.02,.86,.55,1.05],[.82,1.28,.53,1.1,.86,.62,1.09],[.9,1.53,.32,1.07,.73,.58,1.08],[1,1.28,.065,.92,.58,.48,1.08]],pg=[[0,.19,.065,-.3,.57,-.2,1.01],[.1,-.52,.054,-.69,.6,-.31,.95],[.2,-1.23,.066,-.97,.56,-.47,.96],[.31,-1.61,.28,-1.08,.64,-.54,1.04],[.43,-1.57,.48,-1.09,.78,-.52,1.07],[.57,-1.11,.55,-.92,.78,-.33,1.06],[.72,-.48,.49,-.7,.66,-.095,1.01],[.85,.16,.38,-.32,.64,-.04,1.03],[.93,.36,.2,-.21,.62,-.08,1.02],[1,.19,.065,-.3,.57,-.2,1.01]],Qh=[[.585,.061,.525,.6,.345,1.06],[-.55,.061,-.69,.59,-.275,1]];function mg(i,e,t){let n=0;for(;i[n+1][0]<e;)n++;let s=i[n],r=i[n+1],a=i[n?n-1:i.length-2],o=i[n+2]||i[1],c=(e-s[0])/(r[0]-s[0]);for(let l=1;l<=6;l++)t[l-1]=.5*(2*s[l]+(r[l]-a[l])*c+(2*a[l]-5*s[l]+4*r[l]-o[l])*c*c+(3*(s[l]-r[l])+o[l]-a[l])*c*c*c)}function eu(i,e){let t=e.n-1,n=hg[t],s=e.coat==="栗"?"#73341b":"#231b20",r=ag[t],a=og[t],o=kr[e.frame-1],c=Ke(Math.pow(e.kg/463,.27),.965,1.053),l=Nt(i,"Runner_"+e.n),d=Nt(l,"Barrel"),h=Nt(d,"Neck"),u=Nt(d,"Rider"),f=Nt(d,"Tail");l.scale.setScalar(c);let m=new Ut;m.loft(n,[[-1,1.3,0,.025,.032],[-.93,1.29,0,.185,.196],[-.82,1.286,0,.261,.268],[-.63,1.297,0,.303,.309],[-.46,1.29,0,.281,.284],[-.29,1.272,0,.267,.271],[-.1,1.258,0,.301,.305],[.14,1.255,0,.339,.321],[.32,1.28,0,.346,.313],[.48,1.29,0,.32,.286],[.63,1.276,0,.275,.25],[.738,1.28,0,.18,.172],[.8,1.31,0,.026,.024]],20);for(let g of[-1,1])m.oval(n,-.66,1.29,.132*g,.307,.3,.195,.13,16),m.oval(n,.5,1.274,.13*g,.224,.311,.163,-.47,16),m.oval("#251e37",-.102,1.312,.307*g,.38,.222,.02,0),m.box("#302550",-.073,1.356,.322*g,.689,.365,.036),m.box("#ecc476",-.073,1.176,.34*g,.68,.012,.008),m.tube("#4d2d22",[[.273,1.51,.232*g],[.29,1.25,.327*g],[.25,1,.238*g],[.23,.93,.02*g]],.027),m.rod(Dr,[.04,1.56,.22*g],[.19,1.2,.392*g],.018);m.oval(cg,-.05,1.564,0,.365,.07,.275,.03),m.oval("#201919",-.3,1.598,0,.12,.049,.28,-.17),m.finish(d,"Horse_"+e.n);let y=Yn(256,166,(g,T,E)=>{g.fillStyle="#302550",g.fillRect(0,0,T,E),g.fillStyle=Ls,g.textAlign="center",g.font="bold 159px Arial",g.fillText(""+e.n,T/2,136,T*.84)});for(let g of[-1,1])Wt(d,y,-.162,1.359,.343*g,.462,.32,g===1?0:Math.PI);h.position.set(.471,1.39,0),m.loft(n,[[-.15,.01,0,.184,.16],[0,0,0,.245,.197],[.18,.065,0,.268,.186],[.36,.152,0,.2,.136],[.56,.24,0,.15,.103],[.716,.275,0,.107,.09],[.79,.26,0,.026,.04]],16),m.loft(s,[[-.18,.21,0,.026,.039],[.05,.262,0,.064,.044],[.27,.323,0,.056,.043],[.5,.388,0,.05,.044],[.725,.415,0,.06,.031],[.8,.39,0,.01,.02]],10),m.oval(n,.78,.245,0,.194,.183,.121,-.4,16),m.loft(n,[[.675,.34,0,.09,.09],[.79,.29,0,.163,.124],[.91,.23,0,.141,.114],[1.042,.147,0,.11,.091],[1.16,.068,0,.094,.085],[1.216,.031,0,.071,.062],[1.24,.01,0,.02,.025]]),m.oval("#49312b",1.167,.039,0,.112,.081,.087,-.52),m.oval("#3b271f",1.133,-.006,0,.093,.048,.078,-.47),[1,3,7,9,10,13,16].includes(t)&&m.tube(Ls,[[.843,.445,0],[.96,.372,0],[1.078,.252,0],[1.201,.14,0]],t%2?.019:.031);for(let g of[-1,1])m.loft(n,[[.715,.35,.067*g,.04,.035],[.74,.459,.071*g,.046,.035],[.764,.537,.092*g,.013,.012],[.759,.557,.096*g,.001,.002]],9),m.oval("#241e22",.913,.295,.106*g,.035,.027,.014,-.08),m.oval("#f4ebe0",.93,.305,.12*g,.008,.007,.004,0,8),m.oval("#211819",1.206,.068,.075*g,.03,.019,.012,-.5),m.tube(Dr,[[.746,.41,.059*g],[.739,.29,.127*g],[.775,.115,.122*g],[.803,.078,0]],.014),m.tube(Dr,[[.75,.34,.12*g],[.82,.237,.144*g],[1.043,.067,.106*g],[1.125,.004,.09*g]],.012),m.tube(a,[[1.105,.196,.02*g],[1.068,.125,.099*g],[1.041,.015,.098*g],[1,-.018,.018*g]],.013),m.add(new mr(.037,.006,6,12),dg,1.093,.011,.1*g),m.tube("#352126",[[1.096,.015,.1*g],[.68,.03,.16*g],[.35,.19,.17*g],[.11,.325,.158*g]],.008);m.finish(h,"Head"),f.position.set(-.898,1.419,0);for(let g=-1;g<=1;g++)m.loft(s,[[0,0,g*.022,.047,.041],[-.194,-.052,.03*g,.061,.043],[-.39,-.13,.03*g,.071,.037],[-.66,-.17+.013*g,.038*g,.062,.034],[-.874,-.19+.04*g,.045*g,.038,.019],[-1.055+.074*g,-.15+.05*g,.063*g,.002,.004]],8);m.finish(f,"Tail hair"),u.position.set(-.067,1.704,0),m.oval(Ls,0,0,0,.161,.119,.17,.11),m.loft(r,[[-.048,.012,0,.088,.128],[.042,.064,0,.131,.139],[.24,.155,0,.137,.146],[.373,.182,0,.151,.166],[.458,.185,0,.127,.168],[.523,.176,0,.082,.117]],16),m.rod(a,[.164,.12,0],[.232,.148,0],.153,.158,14),m.rod(r,[.45,.178,0],[.562,.221,0],.087,.078),m.oval("#b77553",.587,.231,0,.114,.133,.102,-.35,14),m.oval(o,.554,.3,0,.157,.135,.137,-.24,16),m.oval(o,.681,.286,0,.101,.016,.116,-.31),m.oval(o,.54,.43,0,.025,.015,.025),m.oval("#161e2b",.625,.24,0,.104,.051,.115,-.25),m.oval("#24354c",.69,.228,0,.054,.045,.107,-.25);for(let g of[-1,1])m.rod(r,[.392,.183,.131*g],[.288,-.025,.208*g],.081,.053),m.rod(a,[.359,.12,.161*g],[.338,.072,.18*g],.078,.071),m.rod(r,[.291,-.033,.208*g],[.558,-.031,.174*g],.062,.042),m.oval(lg,.623,-.003,.165*g,.079,.041,.041,.26,10),m.rod(Dr,[.551,.219,.099*g],[.585,.132,.066*g],.009),m.rod(Ls,[.021,.025,.105*g],[.369,-.226,.303*g],.111,.066),m.oval(Ls,.373,-.222,.301*g,.075,.074,.064),m.rod(Dr,[.38,-.214,.308*g],[.219,-.478,.376*g],.069,.038),m.rod("#624233",[.356,-.26,.323*g],[.337,-.289,.33*g],.073,.071),m.oval("#17151b",.274,-.503,.382*g,.109,.04,.048,-.2,10),m.tube("#bba486",[[.304,-.438,.351*g],[.307,-.515,.435*g],[.243,-.536,.431*g],[.22,-.45,.398*g]],.008);m.finish(u,"Jockey");let _=[];for(let g=0;g<2;g++)for(let T of[-1,1]){let E=(t+g*2+T*3)%5===1||(t===3||t===10)&&T===1&&g,A=E?Ls:s,I=Jo(l,n,g?.185:.128,g?.116:.091,!0,.72),w=Jo(l,n,g?.112:.093,.052,!0,.79),x=Jo(l,A,.042,.037,!1,1,A),R=Jo(l,A,.036,.041),P=Nt(l,"Hoof");m.add(new Wn(.056,.074,.097,9),"#3a3030",0,0,0,0,0,.22,1.14,1,.92),m.oval(A,-.017,.055,0,.053,.041,.046,0,8),m.oval("#807668",.006,-.046,0,.082,.013,.065,0,9),m.finish(P,"Shoe"),_.push({a:I,l:w,t:x,p:R,foot:P,side:T,hindleg:g,off:(g?0:.328)+(T===1?.124:0),joints:[0,0,0,0,0,0]})}Ac||(Ac=ug());let p=qn(l,new _n(3.75,1.24),new On({map:Ac,transparent:!0,opacity:.67,depthWrite:!1}),"Contact shadow");p.rotation.x=-Math.PI/2,p.position.set(0,.028,.075);let S=new gt;function v(g,T){let[E,A,I,w]=Yo(g,T),x=Ke(I/12),R=w+g.offset/Xn,P=Xn*R,D=x*(.059*Math.cos(P+1.17)-.043),N=x*.068*Math.sin(P-.61),X=(Yo(g,T+.13)[1]-Yo(g,T-.13)[1])/(.26*Math.max(I,1)),G=1.719*c,j=Ct(E-G,A);l.position.set(j.x,j.y+.004,j.z),l.rotation.set(Gh(E)*I*I/9.81*.63,-j.a+Math.atan(X),Math.atan(Hh(E)),"YZX"),d.position.y=D,d.rotation.z=N,h.rotation.z=.055*Math.cos(P+.53)*x-.68*N+.052*(1-x),f.rotation.z=(1-x)*.94+.092*x*Math.sin(P-.9),f.rotation.y=.105*Math.sin(P*.52),u.position.y=1.716-D*.57+.022*x*Math.sin(P+.2),u.position.x=-.066+.034*x*Math.cos(P+.87),u.rotation.z=-.71*N-.068*x*Math.sin(P)+.19*(1-x);for(let V of _){let{a:ee,l:oe,t:ve,p:Se,foot:Ne,side:qe,hindleg:ze,off:Y,joints:$}=V,fe=(R+2-Y)%1;mg(ze?pg:fg,fe,$);for(let ot=0;ot<6;ot++)$[ot]=Qh[ze][ot]+x*($[ot]-Qh[ze][ot]);let[Ie,ye,He,_t,k,tt]=$,Le=ze?-.636:.528,Pe=1.33+D+Le*N,ue=qe*(ze?.154:.145);tt+=(D+Le*N)*.64,_t+=(D+Le*N)*.28;let nt=Ke((fe-.21)*5)*Ke((.91-fe)*4)*x,ge=Ie+(He-Ie)*.15-.078+.044*nt,Fe=ye+.12-.059*nt;Zo(ee,Le,Pe,ue,k,tt,ue),Zo(oe,k,tt,ue,He,_t,ue),Zo(ve,He,_t,ue,ge,Fe,ue),Zo(Se,ge,Fe,ue,Ie,ye+.034,ue),Ne.position.set(Ie,Math.max(ye,.062),ue),Ne.rotation.z=nt*(-.96+.93*qo((fe-.59)/.25))}return{s:E,d:A,v:I,phi:R}}return{root:l,pose:v,body:d,limbs:_,shadow:p}}var gi=Math.PI,$e=Tc(74649);var pi="#f7f7ed",gg="#ddf3ed",tn="#006c5c",Ur="#083934",_g="#db3c30",Lr="#f0c15a";function xg(){let i=Yn(1024,1024,(e,t,n)=>{e.fillStyle="#8ba64e",e.fillRect(0,0,t,n);for(let s=0;s<135e3;s++){let r=$e()*t,a=$e()*n;e.fillStyle=["#ffffa026","#183e1845","#e3ff9225","#00310033","#edd87538"][s%5],e.fillRect(r,a,.9+$e()*6,1+$e()*2.2)}for(let s=0;s<1400;s++)e.fillStyle=$e()<.45?"#d7bc583b":"#42332222",e.fillRect($e()*t,$e()*n,$e()*17,$e()*6)});return i.wrapS=i.wrapT=as,i}function Ns(i,e,t,n,s,r,a=[-54,1735],o=!1){let c=[],l=[],d=[],h=[],u=a[0],f=a[1],m=Math.ceil((f-u)/1);for(let _=0;_<=m;_++){let p=u+(f-u)*_/m;for(let S of[e,t]){let v=Ct(p,S);c.push(v.x,v.y+n,v.z),d.push(p/8,S/8);let g=(Math.floor(p/13)%2===0?.92:1)*(S<2.2?.82:1);h.push(g*.72,g*.93,g*.74)}if(_>0){let S=_*2;l.push(S-2,S,S-1,S-1,S,S+1)}}let y=new vt;return y.setAttribute("position",new Je(c,3)),y.setAttribute("uv",new Je(d,2)),y.setAttribute("color",new Je(h,3)),y.setIndex(l),y.computeVertexNormals(),s.side=At,qn(i,y,s,r)}var mi=(i,e,t,n)=>{let s=Ct(e,t),r=Nt(i,n);return r.position.set(s.x,s.y,s.z),r.rotation.y=-s.a,r},Us=(i,e,t)=>{let n=Ct(i,e);return[n.x,n.y+t,n.z]};function vg(i){for(let a of[1400,1200,1e3,800,600,400,300,200,100]){let o=mi(i,1600-a,-.75,"Distance "+a),c=new Ut,l=a%400===0?tn:_g;for(let m=0;m<7;m++)c.rod(m%2?pi:l,[0,m*.52,0],[0,(m+1)*.52,0],.102,.102,10);c.rod(l,[0,3.82,-.11],[0,3.82,.11],.61,.61,24),c.finish(o);let d=Yn(256,256,m=>{m.fillStyle=l,m.beginPath(),m.arc(128,128,128,0,Xn),m.fill(),m.fillStyle="white",m.beginPath(),m.arc(128,128,112,0,Xn),m.fill(),m.fillStyle=l,m.font="900 144px Arial",m.textAlign="center",m.fillText(String(a/100),128,178,200)}),h=Wt(o,d,0,3.82,.12,1.25,1.25);h.material.alphaTest=.5;let u=Wt(o,d,0,3.82,-.12,1.25,1.25,gi);u.material.alphaTest=.5;let f=mi(i,1600-a,25.65,"Marker "+a);c.box(tn,0,1.65,0,.17,3.3,.18),c.finish(f),Wt(f,An(a+" m",tn,pi,384,110),0,3,.115,2.6,.76)}let e=mi(i,1600,-1.6,"Finish"),t=new Ut;t.box("#f6f8e8",0,3.11,0,.94,6.22,.29),t.box(tn,0,1,0,2.34,2,.58),t.box(Lr,0,3.55,.17,.12,5,.082);for(let a of[-1,1])t.box(tn,a*.55,3.62,.03,.16,6.3,.26),t.rod(Lr,[0,6.45,.1],[a*1.19,5.1,.1],.097),t.rod(tn,[0,6.72,0],[a*1.22,5.34,0],.122),t.rod(tn,[a*1.22,5.34,0],[0,3.98,0],.122),t.rod(Lr,[0,4.18,.1],[a*1.19,5.1,.1],.09);t.rod(pi,[0,5.34,0],[0,5.34,.21],.75,.75,32);for(let a=0;a<40;a++)t.oval(["#ff7878","#e44e67","#faff9f","#f9eee2"][a%4],$e()*5-2.5,.64+$e()*.52,.24+$e()*.4,.18,.19,.18,0,8);t.finish(e),Wt(e,An("G I",Ur,Lr,220,158),0,5.34,.235,1.12,.77),Wt(e,An("HANSHIN",tn,pi),0,1.62,.327,2.25,.53),Wt(e,An("G I",Ur,Lr,220,158),0,5.34,-.32,1.12,.77,gi),Wt(e,An("HANSHIN",tn,pi),0,1.62,-.327,2.25,.53,gi);let n=mi(i,1600,0,"Line"),s=new Ut;s.box(pi,0,.014,-12.4,.1,.011,25),s.finish(n);let r=An("H  A  N  S  H  I  N",Ur,"#fff6d8",1024,128);for(let a=0;a<24;a++){let o=mi(i,1190+a*19,-3.2,"Home rail"),c=a%3===0?An("ASAHI HAI   /   1,600 m",tn,pi,1024,120):r;Wt(o,c,0,.85,.01,18.94,1.3,gi)}}function yg(i){let e=mi(i,0,0,"Start"),t=new Ut,n=[];t.box(Ur,-1.7,3.33,-11.74,3.56,.22,22.9),t.box(tn,.11,3.6,-11.74,.32,.68,22.9),t.box("#e4b94a",0,3.97,-11.74,.47,.07,22.9);for(let s=0;s<=18;s++){let r=Vh+(s-.5)*ks;if(t.box(tn,-1.72,1.2,-r,3.45,2.26,.083),t.box("#8bb3a3",-.07,1.7,-r,.113,3.29,.1),t.box("#8bb3a3",-3.35,1.7,-r,.113,3.29,.1),s===18)break;t.box("#20664e",-3.52,1.24,-(r+ks/2),.105,2,ks),Wt(e,An(String(s+1),"#085542","#ffeeb0",114,90,76),.277,3.59,-(r+ks/2),.75,.6,gi/2);for(let a of[-1,1]){let o=Nt(e,"Gate door"),c=new Ut;o.position.set(.01,0,-(r+ks/2)+a*.58),o.userData.side=a,c.box("#42805a",.04,1.13,-a*.292,.071,1.6,.55),c.box("#d9daca",.092,1.86,-a*.292,.044,.062,.56),c.box(tn,.04,1.42,-a*.56,.08,2.06,.06);for(let l=0;l<4;l++)c.box("#cee2d6",.053,2.15,-a*(l+1)*.117,.034,.55,.035);c.finish(o),n.push(o)}}for(let s of[-1,1])for(let r of[-3,-.62]){let a=s>0?.1:-23.56;t.rod("#1b232d",[r,.48,a-.18],[r,.48,a+.18],.5,.5,16),t.rod("#97abac",[r,.48,a-.2],[r,.48,a+.2],.3,.3,16)}return t.finish(e),n}function Mg(i){let e=Nt(i,"Grandstand and infield"),t=new Ut,n=Yn(2048,384,(a,o,c)=>{a.fillStyle="#484c55",a.fillRect(0,0,o,c);for(let l=0;l<16;l++)for(let d=0;d<165;d++){let h=d*o/165+$e()*3,u=l*24;if(d%30<2){a.fillStyle="#949899",a.fillRect(h,u,14,24);continue}a.fillStyle=["#423d55","#d4c0ac","#7c8d88","#2a3545","#ebc65d","#517898","#41645b","#e5dfd3","#be7365"][Math.floor($e()*9)],a.fillRect(h,u+8,11,17),a.fillStyle=$e()>.5?"#efd5b2":"#cab697",a.fillRect(h+2,u+3,7,7),a.fillStyle="#353439",a.fillRect(h+1,u,8,5)}}),s=An("HANSHIN    •    1 6 0 0",Ur,"#fbf4dd",960,90,64),r=Ct(1600).z;for(let a=0;a<7;a++){let o=210-a*43,c=r+50;t.box("#c0c9c9",o,10,c+23,43,22,22);for(let l=0;l<3;l++){let d=3.2+l*8,h=c+l*7.4;t.box("#65767e",o,d+3.05,h,42.9,6.85,6);let u=Wt(e,n,o,d+3.53,h-2.98,42.8,8,gi);u.rotation.order="YXZ",u.rotation.x=-.5,t.box(pi,o,d-.46,h-4.8,42.9,1.16,1.8),t.box("#266e69",o,d-.7,h-5.76,42.9,.41,.25);for(let f=-2;f<=2;f++)t.box("#899aa2",o+8*f,d+1.6,h+.1,.45,7.9,1)}t.box("#2e4853",o,29,c+18,42.8,5,10);for(let l=-6;l<=6;l++)t.box("#dde5df",o+3.45*l,29,c+12.7,.148,5,.4);t.box("#e0e5e6",o,33,c+7,42.9,1.1,39,0,0,-.085),t.box("#58717b",o,34.6,c-12.3,43,.67,.76);for(let l=-2;l<=2;l++)t.rod("#ced4d1",[o+9*l,29,c+13],[o+9*l,33.8,c-10],.38,.25);Wt(e,s,o,26.9,c+8,41,2.5,gi)}t.finish(e,"Stands");for(let a of[1310,1520]){let o=mi(e,a,-50,"Infield screen");t.box("#263940",0,12,0,31,13,1.1),t.box("#444f54",0,3,0,12,6,2),t.finish(o);let c=Yn(1024,432,(l,d,h)=>{let u=l.createLinearGradient(0,0,d,h);u.addColorStop(0,"#036e60"),u.addColorStop(1,"#0c2836"),l.fillStyle=u,l.fillRect(0,0,d,h),l.textAlign="center",l.fillStyle="#ffdc90",l.font="bold 65px Arial",l.fillText("HANSHIN   11R   /   GI",512,107),l.fillStyle="white",l.font="bold 109px Meiryo",l.fillText("朝日杯FS",512,268),l.font="bold 46px Arial",l.fillText("2026.12.20      TURF   1,600 m",512,366)});Wt(o,c,0,12,.66,30,12,0,!0)}}function wg(i){let e=new Ut,t=Ct(1600),n=t.z,s=qn(i,new _n(3800,3200),new Dt({color:"#719043"}),"Infield turf");s.rotation.x=-gi/2,s.position.set(200,-.5,n*.5);let r=Nt(i,"Perimeter"),a=new St,o=new li(new pr(1,1),new Dt({flatShading:!0}),1500),c=new li(new Wn(.16,.28,1,7),new Dt({color:"#624d38"}),1500),l=0;for(let p=0;p<1500;p++){let S=-38+$e()*1750,v=p<970?32+$e()*47:-31-$e()*112;if(S>1300&&v>0&&v<72||S>1140&&v<0&&v>-72)continue;let g=Ct(S,v),T=.8+$e()*3.4;a.position.set(g.x,T*1.32+.72,g.z),a.rotation.set(0,0,0),a.scale.set(1,T*2.72+2.52,1),a.updateMatrix(),c.setMatrixAt(l,a.matrix),a.position.y=2.15+T*1.7+g.y*.56,a.rotation.y=$e()*6,a.scale.set(T,T*(1+$e()*.83),T),a.updateMatrix(),o.setMatrixAt(l,a.matrix),o.setColorAt(l,new Re(["#336137","#2d512f","#658040","#7b873f","#4e7835","#7a642f","#c08244","#779242"][Math.floor($e()*8)])),l++}o.count=c.count=l;let d=new Map,h=new et,u=new Re;for(let p=0;p<l;p++){o.getMatrixAt(p,h);let S=Math.floor(h.elements[12]/84)+"/"+Math.floor(h.elements[14]/84);d.has(S)||d.set(S,[]),d.get(S).push(p)}for(let p of d.values()){let S=new li(o.geometry,o.material,p.length),v=new li(c.geometry,c.material,p.length);p.forEach((g,T)=>{o.getMatrixAt(g,h),S.setMatrixAt(T,h),c.getMatrixAt(g,h),v.setMatrixAt(T,h),o.getColorAt(g,u),S.setColorAt(T,u)}),S.name="Crown",v.name="Trunk",r.add(S,v)}for(let p=0;p<124;p++){let S=$e()*Xn,v=920+$e()*260;e.oval(["#829694","#8ca19d","#86959b"][p%3],200+v*Math.cos(S),-52,n/2+v*Math.sin(S),$e()*190+91,$e()*108+62,110,0,10)}for(let p=0;p<92;p++){let S=$e()*Xn,v=493+$e()*128,g=9+$e()*29,T=240+v*Math.cos(S),E=n*.5+v*Math.sin(S);if(!(E>-65&&E<n+65)){e.box("#a3b2ae",T,g/2-2,E,28,g,22);for(let A=5;A<g-1;A+=4)e.box("#6d8995",T,A,E,28.2,1.6,22.22)}}for(let p=0;p<11;p++){let S=p*145+21,v=Ct(S,41);e.rod("#7b8c94",[v.x,-1,v.z],[v.x,21,v.z],.22,.11),e.box("#819093",v.x,20.8,v.z,4.3,2,.3,-v.a)}e.finish(r,"Backdrop");let f=Ct(1735),m=Ct(-54),y=new ps(new gt(f.x,f.y,f.z),new gt(f.x-248,f.y,f.z),new gt(m.x-365,m.y,0),new gt(m.x,m.y,0));for(let[p,S,v]of[[-32,3,"#709544"],[3,12,"#b99c72"],[12,110,"#639443"]]){let g=[],T=[];for(let A=0;A<=130;A++){let I=y.getPointAt(A/130),w=y.getTangentAt(A/130);for(let R of[p,S])g.push(I.x-R*w.z,I.y-.1,I.z+R*w.x);let x=A*2;x&&T.push(x-2,x,x-1,x-1,x,x+1)}let E=new vt;E.setAttribute("position",new Je(g,3)),E.setIndex(T),E.computeVertexNormals(),qn(i,E,new Dt({side:At,color:v}),"Beyond course")}let _=new Ut;_.oval("#719698",235,1.93,n*.45,110,1.08,37,0,32),_.oval("#6f9c94",320,1.94,n*.5,92,.99,43,0,28),_.finish(i,"Water");for(let p=0;p<14;p++){let S=1100+35*p,v=mi(i,S,-6,"Garden"),g=new Ut;g.oval("#406536",0,.61,0,15,.83,1.35,0,16);for(let T=0;T<44;T++)g.oval(["#ffdf90","#ed759e","#fff4df"][p%3],(T-22)*.63,1.14+$e()*.32,-.67+$e()*.25,.53,.27,.39,0,6);g.finish(v,"Hedge")}for(let[p,S,v]of[[-14,11,"#b5976e"],[-22,2,"#95a58c"]])Ns(i,p-S/2,p+S/2,-.06,new Dt({color:v}),"Inner course")}function tu(i){let e=Nt(i,"Hanshin 1600"),t=xg(),n=new Dt({map:t,vertexColors:!0});Ns(e,-2,1.5,0,n,"Rail grass"),Ns(e,1.5,25,0,n,"Turf");let s=new Dt({color:"#548435"});Ns(e,-8,-2,-.004,s,"Apron"),Ns(e,25,57,-.004,s,"Apron"),Ns(e,-175,-23,-.105,s,"Infield");let r=Nt(e,"Rails");for(let o=-50;o<1735;o+=100){let c=new Ut,l=Math.min(1735,o+100);for(let d of[0,24.75])for(let h=o;h<l;h+=4){let u=Math.min(l,h+4);c.rod(gg,Us(h,d,1.05),Us(u,d,1.05),.061,.061,7),c.rod("#afc7b7",Us(h,d,.58),Us(u,d,.58),.022,.022,5),c.rod("#acbfb6",Us(h,d+(d>0?.46:-.46),-.08),Us(h,d,1.05),.045,.043,5)}c.finish(r,"Rail")}wg(e),Mg(e),vg(e);let a=yg(e);return e.traverse(o=>{o.isMesh&&["Turf","Rail grass","Apron","Rail","Line","Infield"].includes(o.name)&&(o.receiveShadow=!0),o.isMesh&&["Rail","Hedge","Gate door","Finish"].includes(o.name)&&(o.castShadow=!0)}),{track:e,doors:a}}function nu(i,e=.6){let t=new Re("#b3d6e9").lerp(new Re("#aebbc1"),e),n=new Re("#e6f0ef").lerp(new Re("#d6ddd9"),e);i.background=t,i.fog=new or(n,.0024+e*.00116);let s=qn(i,new Ai(1350,32,16),new Kt({side:Et,depthWrite:!1,uniforms:{topC:{value:t},baseC:{value:n}},vertexShader:"varying vec3 W;void main(){vec4 p=modelMatrix*vec4(position,1.); W=p.xyz-cameraPosition;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 W;uniform vec3 topC;uniform vec3 baseC;void main(){float h=clamp(normalize(W).y*2.,0.,1.);gl_FragColor=vec4(mix(baseC,topC,h),1.);
#include <colorspace_fragment>
}`}),"Sky"),r=new yr(16775924,10926223,1.85),a=new ms(16773589,2),o=new ms(14676223,.68);return a.castShadow=!0,a.shadow.mapSize.set(2048,1024),Object.assign(a.shadow.camera,{top:17,bottom:-17,left:-32,right:32,near:.2,far:135}),a.shadow.camera.updateProjectionMatrix(),a.shadow.bias=-16e-5,a.shadow.normalBias=.018,a.shadow.radius=2.3,a.shadow.intensity=.69,i.add(a.target),a.position.set(240,350,148),o.position.set(-90,65,-120),i.add(r,a,o),{skybox:s,sun:a,hemi:r,wet(c){t.copy(new Re("#85bfe2")).lerp(new Re("#a5b4bf"),c),n.copy(new Re("#e2f2ff")).lerp(new Re("#d4dedc"),c),i.fog.density=.00222+.00162*c,a.intensity=2.4-c*.93,r.intensity=1.76+c*.25}}}var Nr=(i,e,t,n)=>{let s=Ts.get(i);return s!==null&&/^\d{1,10}$/.test(s)&&+s>=e&&+s<=t?Number(s):n},bg=Nr("scenario",0,Wo,0),jo=document.getElementById("view"),cn=document.getElementById("hud"),Sg=cn.getContext("2d"),zi=new Fo({canvas:jo,antialias:!1,alpha:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});zi.outputColorSpace=Tt;var Vi=new lr,zt=new Pt(29,16/9,.24,2100),Os=nu(Vi),ou=tu(Vi),Pc=Nt(Vi,"18 Thoroughbreds"),lu=rt.map(i=>eu(Pc,i));zi.shadowMap.enabled=!1;zi.shadowMap.type=Ba;Pc.traverse(i=>{i.isMesh&&i.name!=="Contact shadow"&&(i.castShadow=!0,i.receiveShadow=!0)});var O={camera:zt,scene:Vi,renderer:zi,illum:Os,models:lu,field:Pc,track:ou,stats:en,profiles:rt,canvas:jo,screen:cn,time:0,mode:"auto",angle:-1.23,pitch:.25,radius:12,focus:10,labels:!0,scenario:0};function Ft(i,e,t){let n=Ct(i,e);return new gt(n.x,n.y+t,n.z)}function Jn(i,e,t,n,s){let r=Ct(i,e);return new gt(r.x+n*Math.cos(r.a)-s*Math.sin(r.a),r.y+t,r.z+n*Math.sin(r.a)+s*Math.cos(r.a))}function cu(i=0,e=en[i].run){O.scenario=i,O.race=Zh(e,i===Wo?0:i,!0,{noMarket:i===Wo}),O.first=O.race.runners[O.race.order[0]].stamp,O.total=O.race.time+3.6,O.time=0,Os.wet(Pr[O.race.scenario].wet);let t=O.race.runners;O.reserve=[];for(let n=0;n<t[0].frames.length;n+=5){let s=t.map(r=>[r.frames[n],r.frames[n+1]]).sort((r,a)=>a[0]-r[0]);O.reserve.push([s[0][0],s[17][0],...s.slice(0,6).reduce((r,a)=>[r[0]+a[0]/6,r[1]+a[1]/6],[0,0])])}}function Tg(i,e){let[t,n,s,r]=O.smoothed,a=t-n,o,c,l=O.mode,d=29,h=O.first-i,u=e[O.focus],f=(m,y,_,p,S=0)=>{o=Jn(s+S,r,_,m,y),c=Ft(s+S,r,1.22),d=p};if(l==="gate"&&i<=12){let m=Math.max(0,a-1),y=(t+n)/2-1.65;o=Jn(y,11.74,18+m*1.28,10+m*.6,0),c=Ft(y,11.74,.7),d=41}else if(l==="gate"&&i>12)f(4,-Math.max(23,a*.96),Math.max(12,a*.4),37,(t+n)*.5-s);else if(l==="auto")if(i<4.8)o=Jn(t-1,11.8,4.55+i*.55,24.5-i*1.65,-5.7-i*2.1),c=Ft(t-1,12.95,1.29),d=38;else if(i<14)f(12,-24,6.45,31,-1);else if(i<23)f(3-1.12*(i-14),-15,3.1,24,t-s-6);else if(i<35)f(-22+1.12*(i-23),-34,18,33,-9);else if(i<45)f(12-(i-35)*.95,-23,5.2,26,t-s-8.5);else if(i<55)f(4,16,4.35,23,t-s-3.8);else if(i<66)f(-12,-36,31,35,-9);else if(i<76)f(21-(i-66)*1.45,-16,4.5,26,t-s-6);else if(i<83)f(-4,17,4.4,23,t-s-3.3);else if(h>2.15)f(9-h*.92,-19,5.2,23,t-s-4.65);else if(h>-1.1){let m=Math.min(t-3,1601);o=Jn(m,4,6.3,Math.max(0,1599-m)*.22,-31),c=Ft(m,4,1.2),d=23}else o=Jn(1600,5,10,0,-45),c=Ft(1600,5,1.12),d=32;else if(l==="pack")f(3,-Math.max(23,a*.93),Math.max(11,a*.33),37,(t+n)*.5-s);else if(l==="chase")o=Jn(u.s-1.2,u.d,3.56,-6.6,-.52),c=Ft(u.s+4.9,u.d,1.3),d=43;else if(l==="orbit"){let m=O.radius*Math.cos(O.pitch);o=Jn(u.s-1.6,u.d,1.18+O.radius*Math.sin(O.pitch),Math.cos(O.angle)*m,Math.sin(O.angle)*m),c=Ft(u.s-1.6,u.d,1.18),d=30}else if(l==="rail"){let m=e[O.leader];o=Jn(m.s-1,m.d,3.9,1.1,11.5),c=Ft(m.s-2,m.d,1.15),d=22}else if(l==="aerial"){let m=Ct(1600).z*.5;o=new gt(166,957,m+96),c=new gt(166,0,m),d=42}else l==="finish"&&(o=Jn(1600,5,4.75,0,-37),c=Ft(1600,5,1.1),d=20);o&&(zt.position.copy(o),zt.fov=d,zt.lookAt(c),zt.updateProjectionMatrix(),zt.updateMatrixWorld(),Os.skybox.position.copy(o),Vi.fog.density=l==="aerial"?35e-5:.0022+.00165*Pr[O.race.scenario].wet)}function kc(i,e=!0){let t=O.race;i=Ke(i,0,O.total),O.time=i;let n=lu.map((l,d)=>{let h=t.runners[d];return{...l.pose(h,i),id:d,stamp:h.stamp}}),s=n.slice().sort((l,d)=>l.s>=1600&&d.s>=1600?l.stamp-d.stamp:d.s-l.s);O.positions=n,O.ranking=s,O.leader=s[0].id;let r=Ke(i/Sc,0,O.reserve.length-1),a=Math.floor(r),o=Math.min(a+1,O.reserve.length-1);O.smoothed=O.reserve[a].map((l,d)=>l+(O.reserve[o][d]-l)*(r-a));for(let l of ou.doors)l.rotation.y=-l.userData.side*1.543*qo(i/.25);let c=Ft(O.smoothed[2]-5,4,0);Os.sun.target.position.copy(c),Os.sun.position.copy(c).add(new gt(19,49,18)),Os.sun.shadow.intensity=.66-Pr[t.scenario].wet*.21,Tg(i,n),zi.render(Vi,zt),e&&Eg(i,s)}function du(i=1440,e=810){zi.setSize(i,e,!1),cn.width=i,cn.height=e,zt.aspect=i/e,zt.updateProjectionMatrix()}var yn=i=>(i>=60?Math.floor(i/60)+":":"")+(i%60).toFixed(2).padStart(i>=60?5:4,"0");function Eg(i,e){let t=Sg,n=cn.width/1440;if(t.save(),t.scale(n,n),t.clearRect(0,0,1440,810),!O.labels){t.restore();return}let s="rgba(6,29,31,.91)",r="#ffe08a",a="#83e6bd",o="#fff",c=e[0],l=Ke(c.s,0,1600),d=O.race.scenario;function h(v,g,T,E,A,I=6){t.fillStyle=A,t.beginPath(),t.roundRect(v,g,T,E,I),t.fill()}function u(v,g,T,E,A=o,I=700,w="left"){t.fillStyle=A,t.font=Math.round(I/100)*100+" "+Math.round(E)+'px "Segoe UI","Yu Gothic UI",Meiryo,sans-serif',t.textBaseline="middle",t.textAlign=w,t.fillText(v,g,T)}function f(v,g,T,E,A=!1){let I=kr[v.frame-1];A&&h(g-2,T-2,E+4,E+4,"#fff",E/2+2),h(g,T,E,E,I,A?E/2:5),u(v.n,g+E/2,T+E*.5,E*.62,[2,3,4,6].includes(v.frame)?o:"#142226",850,"center")}if(d===2||d===3||d===5||d===0||d===6){let v=d===0||d===6?60:215;t.beginPath();for(let g=0;g<v;g++){let T=(g*871.43+Math.sin(i*.2+g)*7+1550-i*57%1440)%1440,E=(g*367.23+i*(484+g%13*39))%818;t.moveTo(T,E),t.lineTo(T-1,E+8+g%6)}t.strokeStyle="rgba(245,252,255,.255)",t.lineWidth=.85,t.stroke()}let m=en[O.scenario].title,y=l>=1600?"GOAL":l>1399?"急坂・ゴール前":l>=1126.4?"最後の直線":l>783?"4コーナー":l>440?"3コーナー":i<1?"スタート":"向正面";if(O.compact){let v=l>=1600,g=["orbit","chase"].includes(O.mode),T=O.mode==="gate"&&i<=5,E=v?"ゴール":i<.75?"朝日杯FS":T?"発馬俯瞰":g?"追跡　"+(O.focus+1)+"番":y;if(h(22,21,Math.max(324,(E.length+1)*48),85,s,14),u(E,53,65,44,o,850),h(1008,21,408,85,s,14),u(v?yn(O.first):"残り "+Math.ceil(1600-l)+" m",1212,65,46,r,800,"center"),i>O.first+1.35&&O.mode==="auto")h(150,122,1140,638,"rgba(5,32,32,.95)",25),u("この試行の着順",215,196,54,o,850),u(m,1224,197,43,a,750,"right"),h(214,251,1012,3,"#457c6e",2),O.race.order.slice(0,5).forEach((A,I)=>{let w=O.race.runners[A],x=304+I*98;i<w.stamp||(u(I+1+"着",218,x,44,I===0?r:o),f(rt[A],346,x-35,70),u(rt[A].name,456,x,48),u(yn(w.stamp),1220,x,45,r,700,"right"))});else{if(T)for(let A of O.positions){let I=Ft(A.s-1.2,A.d,2.22).project(zt),w=(1+I.x)*720,x=Ke((1-I.y)*405-50,180,624),R=O.race.runners[A.id].lateGate&&i>.12;A.id===O.race.who&&h(w-36,x-36,72,72,r,36),f(rt[A.id],w-26,x-26,52,!0),R&&(h(w-26,x-81,52,48,"#b83919",7),u("遅",w,x-57,34,o,900,"center"))}else if(i>.75&&!v&&O.mode!=="aerial"){let A=[],I=g?[O.positions[O.focus],...e.slice(0,2)]:e.slice(0,4);for(let w of new Set(I)){let x=Ft(w.s-1.32,w.d,2.22).project(zt),R=(1+x.x)*720,P=(1-x.y)*405;if(x.z>1||R<48||R>1392||P<221||P>700)continue;let D=P-75;for(;A.some(N=>Math.abs(N.x-R)<76&&Math.abs(N.y-D)<76);)D-=78;D<151||P-D>310||(A.push({x:R,y:D}),t.strokeStyle="#ffffffe6",t.lineWidth=4,t.beginPath(),t.moveTo(R,D+22),t.lineTo(R,P-6),t.stroke(),g&&w.id===O.focus&&h(R-40,D-40,80,80,r,40),f(rt[w.id],R-32,D-32,64,!0))}}else if(O.mode==="aerial"){let A=Ft(c.s,c.d,3).project(zt);h((1+A.x)*720-17,(1-A.y)*405-17,34,34,r,18)}if(h(22,687,1396,102,s,14),T)u("黄色は対象馬　／　「遅」は出遅れ",720,738,43,r,760,"center");else if(i<.75)u("阪神11R　芝1,600m　／　"+m,720,738,42,o,750,"center");else{h(23,687,1394*l/1600,7,r,4),u(v?"着順":"先頭",54,741,44,v?r:a),f(rt[c.id],185,706,70),u(rt[c.id].name,292,743,46);for(let A=1;A<=3;A++){let I=e[A],w=840+(A-1)*188;v&&I.stamp>i||(u(A+1,w,742,39,"#c3d8d1",560),f(rt[I.id],w+45,711,62))}}}t.restore();return}h(25,23,364,80,s,8),h(25,23,6,80,r,3),u("阪神 11R",46,49,24,o,900),u("朝日杯FS",168,48,26,o,850),h(315,34,54,28,r,4),u("GⅠ",342,48,20,"#263328",900,"center"),u("芝 1,600m   /   "+m,46,81,18,a),h(403,23,247,36,s,6),u("3D シミュレーション",526,41,18,r,800,"center"),!O.video&&O.mode!=="auto"&&(h(403,65,247,36,s,6),u(["orbit","chase"].includes(O.mode)?"追跡  "+(O.focus+1)+" "+rt[O.focus].name:O.mode==="gate"?i<=12?"発馬俯瞰":"馬群俯瞰":O.mode==="finish"?"決勝線":O.mode==="aerial"?"コース全景":O.mode==="pack"?"馬群俯瞰":"先頭追従",526,82,18,o,600,"center")),h(1033,23,382,119,s,9),u(y,1055,50,18,a),u(l>=1600?"FINISH":"残り "+Math.ceil(1600-l)+" m",1055,86,25,o,800),u(yn(Math.min(i,O.first)),1055,119,18,r,700);let _=v=>{let g=Ct(v);return[1248+g.x*.205,40+g.z*.203]};t.lineJoin="round",t.lineCap="round";for(let[v,g]of[[1600,"#557471"],[l,a]]){t.beginPath(),t.moveTo(..._(0));for(let T=0;T<v;T+=8)t.lineTo(..._(T));t.lineTo(..._(v)),t.strokeStyle=g,t.lineWidth=5,t.stroke()}let[p,S]=_(l);if(h(1238,110,5,17,o,1),h(p-7,S-7,14,14,r,8),O.mode==="gate"&&i<=5){for(let v of O.positions){let g=Ft(v.s-1.2,v.d,2.22).project(zt),T=(1+g.x)*720,E=Ke((1-g.y)*405-54,182,623),A=O.race.runners[v.id];v.id===O.race.who&&h(T-23,E-23,46,46,r,23),f(rt[v.id],T-17,E-17,34,!0),A.lateGate&&i>.12&&(h(T-16,E-39,32,19,"#bb4619",3),u("遅",T,E-29,15,o,800,"center"))}h(359,657,722,47,s,9),u("黄色の輪は対象馬　｜　「遅」はこの試行で出遅れを設定した馬",720,680,20,r,700,"center")}else if(i>.75&&i<O.first+1.5&&O.mode!=="aerial"){let v=[],g=O.mode==="orbit"||O.mode==="chase"?[O.positions[O.focus],...e.slice(0,3)]:e.slice(0,6);for(let T of[...new Set(g)]){let E=Ft(T.s-1.32,T.d,2.22).project(zt),A=(1+E.x)*720,I=(1-E.y)*405;if(E.z>1||A<30||A>1410||I<202||I>690)continue;let w=I-47;for(;v.some(x=>Math.abs(x.x-A)<40&&Math.abs(x.y-w)<39);)w-=41;w<160||I-w>150||(v.push({x:A,y:w}),t.strokeStyle="#ffffffe0",t.lineWidth=1.6,t.beginPath(),t.moveTo(A,w+13),t.lineTo(A,I-6),t.stroke(),f(rt[T.id],A-16,w-16,32,!0))}}else if(O.mode==="aerial"){let v=Ft(c.s,c.d,3).project(zt);h((1+v.x)*720-11,(1-v.y)*405-11,22,22,"#ffb832",12)}if(i>O.first+1.35&&O.mode==="auto"){let v=Ke((i-O.first-1.35)*2.8);t.globalAlpha=v,h(368,133,704,516,"rgba(10,35,39,.957)",14),u("この試行の着順",408,183,32),u(m,1032,184,21,r,700,"right"),h(410,219,620,2,"#3c6867",1);let g=O.race.order;for(let T=0;T<5;T++){let E=g[T],A=O.race.runners[E],I=264+66*T;A.stamp>i||(u(T+1+" 着",410,I,24,T===0?r:o),f(rt[E],496,I-21,42),u(rt[E].name,562,I,27),u(yn(A.stamp),1028,I,27,r,700,"right"))}u("シミュレーション結果    /    試行番号 "+O.race.seed,719,607,19,a,600,"center"),t.globalAlpha=1}if(i<.75)h(403,699,634,64,s,10),u("第78回 朝日杯フューチュリティステークス",720,730,26,o,800,"center");else{let v=26;h(25,716,1390,68,s,9),h(25,716,1390*Ke(l/1600),4,r,2),l>1599.95?u("着順",50,752,21,r):u("先頭",50,752,21,a);for(let g=0;g<5;g++){let T=v+96+g*259,E=e[g],A=rt[E.id];l>=1600&&E.stamp>i||(u(g+1,T,752,18,"#c7e1dd"),f(A,T+25,733,38),u(A.name,T+73,752,20))}}t.restore()}Object.assign(O,{frame:kc,size:du,loadRace:cu});window.sim=O;var Q=i=>document.getElementById(i);Q("edition").value=Es;Q("edition").onchange=i=>{let e=new URL("./",location.href),t=i.target.value;t!=="forecast"&&e.searchParams.set("edition",t),location.assign(e.href)};var Ag=new Dt({vertexColors:!0,side:mn}),Cg=new Dt({vertexColors:!0,side:At}),hu=[];Vi.traverse(i=>{i.isMesh&&i.material.isMeshStandardMaterial&&i.material.vertexColors&&hu.push([i,i.material,i.name==="Rail"||i.name==="Limb"||i.name==="Shoe"?Ag:Cg])});var $n=!1,Ko=0,Dc=0,Yt="summary",Ic="",iu=0,Bs=null,uu=i=>'<span class="num" style="background:'+kr[i.frame-1]+";color:"+([2,3,4,6].includes(i.frame)?"#fff":"#16282b")+'">'+i.n+"</span>",Fs=i=>'<button data-id="'+(i.n-1)+'">'+uu(i)+i.name+"</button>",Zn=i=>i.toFixed(2)+"%",fu=i=>Math.floor(i/60)+":"+(Math.floor(i*100)%6e3/100).toFixed(2).padStart(5,"0");Q("scenario").innerHTML=(Ni?[0,6,5,2,4,1,3,7]:[0,6,5,2,4,7,1,3,8]).map(i=>'<option value="'+i+'">'+en[i].title+"</option>").join("");Q("focus").innerHTML=rt.map((i,e)=>'<option value="'+e+'">'+i.n+" "+i.name+"</option>").join("");Q("focus").value=String(O.focus);function Lc(){let i=en[O.scenario],e=O.race,t,n,s,r,a;if(Yt==="start")a="この試行の発馬と200m通過",t=["馬番・馬名","発走位置","出遅れ設定率","加速指数","この試行","反応時間","200m通過","200m順位","着順","一律の勝率","個別の勝率"],n=e.runners.map((o,c)=>{let l=Ss[c],d=i.rows.find(f=>f.n===o.n),h=e.who===c,u=e.mode==="previous"?8.7:h&&e.mode==="late"?100:h&&e.mode==="plain"?0:100*l.rate;return[Fs(rt[c]),e.gates[c]+1+"番",Zn(u),(110/o.launchTau).toFixed(1),o.lateGate?'<b style="color:#a84220">出遅れ</b>':o.breaktime<.13?"好反応":"通常",o.breaktime.toFixed(2)+"秒",o.splits[0].toFixed(2)+"秒",1+e.runners.filter(f=>f.splits[0]<o.splits[0]).length,1+e.order.indexOf(c),Zn(d.oldWin),'<b class="em">'+Zn(d.newWin)+"</b>"]}),s="対象馬の発馬設定と発走位置を変えると、同じ試行番号のまま全馬が再び走ります。右端の勝率2列は実際の馬番で各1万回の固定集計です。",r="反応時間は仮想値です。出遅れ以外で反応が0.13秒未満を便宜上「好反応」と表示。加速指数は100が基準で、大きいほど発馬後の加速が速い設定です。";else if(Yt==="summary")a=i.title+"　10,000回の集計",t=["馬番・馬名","1着回数","1着率","連対率","3着内率","平均着順","平均タイム","走行距離","進路ロス"],n=i.rows.map(o=>[Fs(rt[o.n-1]),o.places[0].toLocaleString(),'<b class="em">'+Zn(o.win)+"</b>",Zn(o.pair),Zn(o.place),o.rank.toFixed(2),yn(o.time),o.distance.toFixed(1)+" m",o.blocked.toFixed(2)+" m"]),s="モデル内の1着率上位　"+i.rows.slice(0,3).map(o=>"<b>"+o.n+" "+o.name+" "+Zn(o.win)+"</b>").join("　／　")+"<br>勝ち時計の中央値 "+yn(i.median)+"　・　中央80%の範囲 "+yn(i.range[0])+" 〜 "+yn(i.range[1]),r="連対率は2着以内。進路ロスは前が詰まったときに減った進行距離の平均です。ここでの頻度は実際の的中確率とは異なります。";else if(Yt==="compare"){a="条件を替えたときの1着率";let o=Ni?[4,1,0,6,5,2,3,7]:[4,1,7,0,6,5,2,3,8];t=["馬番・馬名",...o.map(c=>en[c].title)],n=i.rows.map(c=>[Fs(rt[c.n-1]),...o.map(l=>{let d=en[l].rows.find(h=>h.n===c.n);return en[l].order[0]===c.n?'<b class="em">'+Zn(d.win)+"</b>":Zn(d.win)})]),s="各条件の1着率首位を緑で表示。各1万回に同じ試行番号を使用し、馬場・ペースの仮定を変えています。",r="行の順序は選択中の条件での1着率順。最後の列はオッズによる能力補正を外した場合の比較です。"}else if(Yt==="result"||Yt==="laps"){let o=Yt==="result";a=i.title+"　試行 "+e.seed,t=o?["着順・馬名","タイム","首位差","上がり3F","走行距離","進路ロス","400m順","800m順","1200m順","1400m順"]:["馬番・馬名",...Array.from({length:8},(c,l)=>(l+1)*200+"m"),"計"],n=e.order.map((c,l)=>{let d=rt[c],h=e.runners[c];return o?[l+1+"着　"+Fs(d),yn(h.stamp),l?"+"+(h.stamp-O.first).toFixed(3):"—",(h.stamp-h.splits[4]).toFixed(2),h.distance.toFixed(1)+" m",h.blocked.toFixed(2)+" m",...[1,3,5,6].map(u=>e.runners.filter(f=>f.splits[u]<h.splits[u]).length+1)]:[Fs(d),...h.splits.map((u,f)=>(u-(h.splits[f-1]||0)).toFixed(2)),yn(h.stamp)]}),s=o?"この1回の入線順　<b>"+e.order.slice(0,3).map(c=>c+1+" "+rt[c].name).join(" → ")+"</b>":"先頭の通過に基づく区間時計　<b>"+Array.from({length:8},(c,l)=>Math.min(...e.runners.map(d=>d.splits[l]))-(l?Math.min(...e.runners.map(d=>d.splits[l-1])):0)).map(c=>c.toFixed(2)).join("　")+"</b>",r=o?"上がり3Fは最後の600mに要した秒数。細かい差は計算上のもので写真判定の精度はありません。":"区間ごとの所要秒数。各馬が200mを通過した時刻の差から計算しています。"}else a="18頭の入力データ",t=["馬番・馬名","騎手","毛色","前走馬体重","前日単勝","PR","戦績","前走4角","前走上がり","父","前走成績"],n=rt.map(o=>[Fs(o),o.jockey,o.coat+"毛",o.kg+" kg",o.odds.toFixed(1),o.pr||"—",o.form.join(" - "),o.runs[0].pos+"/"+o.runs[0].field,o.runs[0].end.toFixed(1),o.sire,'<a href="'+o.runs[0].url+'" target="_blank" rel="noopener">'+o.runs[0].name+" "+o.runs[0].fin+"着</a>"]),s="18頭・過去52走のデータから脚質・末脚・距離と馬場の経験を反映。前走成績のリンクはJRAの公式結果。",r="戦績は1着、2着、3着、着外の順。PRはJRAのプレレーティング。騎手⑥は変更後の川田将雅騎手です。";(Yt==="summary"||Yt==="compare")&&(s="実際の馬番・"+(Ir?"全馬一律":"馬ごとの発馬設定")+"での集計です。手動で替えた発走条件は含みません。<br>"+s),Q("statTitle").textContent=a,Q("descript").innerHTML=s,Q("legend").textContent=r,Q("stats").innerHTML="<table><thead><tr>"+t.map(o=>"<th>"+o+"</th>").join("")+"</tr></thead><tbody>"+n.map(o=>"<tr>"+o.map(c=>"<td>"+c+"</td>").join("")+"</tr>").join("")+"</tbody></table>",Q("stats").scrollTop=0,Q("stats").scrollLeft=0,document.querySelectorAll("[data-pane]").forEach(o=>{o.classList.toggle("selected",Yt===o.dataset.pane),o.setAttribute("aria-pressed",String(Yt===o.dataset.pane))})}function $o(i=!1){let e=O.time,t=O.race,n=e>=O.first;if(Q("centerPlay").hidden=$n||e>0,Q("range").value=e,Q("now").textContent=fu(e),Q("status").textContent="試行 "+t.seed+"　"+(t.seed===en[O.scenario].run&&t.mode===As&&t.slot===t.who?"代表レース":"再計算")+"　"+Math.round(O.positions[O.focus].v*3.6)+" km/h（注目馬）",!i&&Math.abs(e-iu)<.15)return;iu=e,Q("listTitle").textContent=e<.1?"出走馬":n?"入線順・タイム":"通過順・先頭差";let s=O.ranking[0].s,r=O.ranking.map(a=>a.id).join("-");if(Ic!==r){for(let a of O.ranking)Q("order").appendChild(Q("rn"+a.id));Ic=r}O.ranking.forEach((a,o)=>{let c=Q("rn"+a.id);c.firstElementChild.textContent=e<.1?"":o+1,c.lastElementChild.textContent=e<.1?"—":a.stamp<=e?yn(a.stamp):o===0?(a.v*3.6).toFixed(0)+" km/h":(s-a.s).toFixed(1)+" m",c.classList.toggle("chosen",O.focus===a.id);let l=t.runners[a.id].lateGate&&e<=4;c.classList.toggle("behind",l),l&&e>.12&&(c.lastElementChild.textContent="出遅れ")})}var Ws=!1;function Vt(){Ws&&(Q("speed").value="1"),Ws=!1,$n=!1,Q("centerPlay").hidden=O.time>0,cancelAnimationFrame(Dc),Q("play").textContent=O.time>=O.total?"▶ 再走":"▶ 再生"}function Hi(){$n||(O.time>=O.total-.001&&(O.time=0),$n=!0,Q("centerPlay").hidden=!0,Q("play").textContent="Ⅱ 一時停止",Ko=performance.now(),Dc=requestAnimationFrame(pu))}function pu(i){if(!$n)return;let e=Ke((i-Ko)*.001,0,.75);if(Ko=i,kc(Math.min(Ws?4:O.total,O.time+e*Number(Q("speed").value))),$o(),Ws&&O.time>=4){Vt(),Q("speed").value="1",$o(!0);return}O.time>=O.total?(Vt(),$o(!0)):Dc=requestAnimationFrame(pu)}function dn(i){kc(i),$o(!0),$n||Vt(),Ko=performance.now()}function Cn(i){O.mode=i,Q("cam").value=i,dn(O.time)}function Uc(i){O.focus=i,Q("focus").value=i,Cn(O.mode==="chase"?"chase":"orbit")}function Gi(i,e,t){Vt(),cu(i,e);let n=O.race,s=n.who,r=n.runners[s],a=rt[s],o=n.gates,c=n.before.runners[s],l=r.splits[0]-c.splits[0],d=n.mode==="new"?"個別設定":n.mode==="previous"?"全馬一律設定":n.mode==="late"?"出遅れを指定":"通常発馬を指定",h=Ir?"初回動画版":Ni?"発馬検証版":"公開予想版",u=Ir&&i===0&&n.seed===20266979&&n.mode==="previous"&&n.slot===s?"初回の動画と同じ試行です。":"着順はこの試行の一例です。";Q("description").textContent=h+"　｜　19日"+(Ni?"20:26":"22:42")+"時点　｜　"+d+"　｜　"+u+" 操作版は無音です。",Q("summaryNow").innerHTML="<b>"+a.n+" "+a.name+"</b>　"+d+"　"+(o[s]+1)+"番から発走"+(o[s]===s?"":"（"+(o[s]+1)+"番の馬と交換）")+"　／　"+(r.lateGate?"<strong>出遅れ</strong>":r.breaktime<.13?"好反応":"通常")+"　反応 "+r.breaktime.toFixed(2)+"秒　200m "+r.splits[0].toFixed(2)+"秒（全馬一律・実際の馬番比 "+(l>0?"+":"")+l.toFixed(2)+"秒）",Q("seed").value=O.race.seed,Q("scenario").value=O.scenario,Q("duration").textContent=fu(O.total),Q("range").max=O.total,Q("speed").value="1",Q("cam").value=O.mode="auto",Ic="",Lc(),dn(0),t&&Hi()}function Fr(){let i=document.querySelector(".transport");i&&Q("player").style.setProperty("--deck",Math.ceil(i.getBoundingClientRect().height+2)+"px"),O.compact=jo.parentElement.clientWidth<700;let e=Q("high").checked?1920:Math.min(1120,Math.max(768,Math.round(jo.parentElement.clientWidth/16)*16));for(let[t,n,s]of hu)t.material=Q("high").checked?n:s;zi.shadowMap.enabled=Q("high").checked,du(e,e*9/16),cn.width=1440,cn.height=810,dn(O.time)}Q("order").innerHTML=rt.map((i,e)=>'<button class="runner" data-id="'+e+'" id="rn'+e+'"><small></small>'+uu(i)+"<span>"+i.name+"</span><span></span></button>").join("");Q("subject").innerHTML=rt.map(i=>'<option value="'+i.n+'">'+i.n+" "+i.name+"</option>").join("");Q("subject").value=String(Nr("horse",1,18,11));Q("slot").innerHTML+=rt.map(i=>'<option value="'+i.n+'">'+i.n+"番</option>").join("");function Nc(){O.focus=+Q("subject").value-1,Q("focus").value=O.focus,Gi(O.scenario,O.race.seed,!1),Yt="start",Lc(),Cn("gate")}Q("slot").onchange=Q("variant").onchange=Nc;Q("subject").onchange=()=>{Q("slot").value="",Nc()};Q("revert").onclick=()=>{Q("slot").value="",Q("variant").value=As,Nc()};Q("slow").onclick=()=>{Vt(),Q("speed").value=".25",Cn("gate"),dn(0),Ws=!0,Hi()};Q("early").onclick=()=>{Vt(),Cn("pack"),Q("speed").value="1",dn(O.race.runners[O.race.who].splits[0])};Q("scenario").onchange=i=>Gi(Number(i.target.value),void 0,!1);Q("centerPlay").onclick=Q("play").onclick=()=>$n?Vt():Hi();Q("range").oninput=i=>{Ws&&Vt(),dn(Number(i.target.value))};Q("reset").onclick=()=>{Vt(),Q("speed").value="1",Cn("auto"),dn(0)};Q("last600").onclick=()=>{Vt(),Cn("auto"),Q("speed").value="1",dn(Math.min(...O.race.runners.map(i=>i.splits[4]))),Hi()};Q("photo").onclick=()=>{Vt(),Cn("finish"),Q("speed").value=".125",dn(O.first-.57),Hi()};Q("labels").onchange=i=>{O.labels=i.target.checked,dn(O.time)};Q("high").onchange=Fr;Q("cam").onchange=i=>Cn(i.target.value);Q("focus").onchange=i=>Uc(Number(i.target.value));var Wi=!1;function Qo(){let i=Wi||!!document.fullscreenElement;document.body.classList.toggle("cinema",i),Q("player").classList.toggle("expanded",Wi),Q("full").textContent=i?"戻る":"全画面",requestAnimationFrame(Fr)}Q("full").onclick=async()=>{if(Wi){Wi=!1,Qo();return}if(document.fullscreenElement){await document.exitFullscreen();return}try{await Q("player").requestFullscreen()}catch{Wi=!0,Qo()}};document.onfullscreenchange=Qo;document.addEventListener("keydown",i=>{i.key==="Escape"&&Wi&&(Wi=!1,Qo())});Q("generate").onclick=()=>Gi(O.scenario,1+Math.floor(Math.random()*4294967294),!0);Q("represent").onclick=()=>{Q("slot").value="",Q("variant").value=As,Yt="summary",Gi(O.scenario,void 0,!1)};Q("rerun").onclick=()=>{if(!Q("seed").value||!Q("seed").checkValidity()){Q("seed").value=O.race.seed;return}Gi(O.scenario,Number(Q("seed").value),!1)};Q("pills").onclick=i=>{i.target.dataset.pane&&(Yt=i.target.dataset.pane,Lc())};Q("export").onclick=()=>{let i=[...Q("stats").querySelectorAll("tr")].map(n=>[...n.cells].map(s=>'"'+s.textContent.replaceAll('"','""')+'"').join(",")),e=URL.createObjectURL(new Blob(["\uFEFF"+i.join(`\r
`)],{type:"text/csv;charset=utf-8"})),t=document.createElement("a");t.download="朝日杯FS_"+en[O.scenario].title+"_"+Yt+"_"+O.race.seed+".csv",t.href=e,t.click(),setTimeout(()=>URL.revokeObjectURL(e),4e3)};document.addEventListener("click",i=>{let e=i.target.closest("[data-id]");e&&(Uc(Number(e.dataset.id)),(e.closest("#stats")||innerWidth<1060)&&Q("player").scrollIntoView({block:"nearest"}))});cn.addEventListener("pointerdown",i=>{Bs={x:i.clientX,y:i.clientY},cn.setPointerCapture(i.pointerId)});cn.addEventListener("pointermove",i=>{if(!Bs)return;let e=i.clientX-Bs.x,t=i.clientY-Bs.y;!e&&!t||(O.angle+=e*.012,O.pitch=Ke(O.pitch+t*.007,.065,1.53),Bs={x:i.clientX,y:i.clientY},Cn("orbit"))});cn.addEventListener("lostpointercapture",()=>Bs=null);cn.addEventListener("wheel",i=>{i.preventDefault(),O.radius=Ke(O.radius*Math.exp(i.deltaY*.0015),5.8,75),Cn("orbit")},{passive:!1});document.addEventListener("keydown",i=>{i.target.matches("input,select,button,summary")||(i.code==="Space"&&(i.preventDefault(),$n?Vt():Hi()),(i.key==="ArrowRight"||i.key==="ArrowLeft")&&(i.preventDefault(),dn(O.time+(i.key==="ArrowRight"?5:-5))))});document.addEventListener("visibilitychange",()=>{document.hidden&&$n&&Vt()});var su;window.addEventListener("resize",()=>{clearTimeout(su),su=setTimeout(Fr,170)});Object.assign(O,{go:Hi,stop:Vt,jump:dn,reset:Gi,focusOn:Uc,resize:Fr});var ru=Ts.get("mode");Q("variant").value=["new","previous","plain","late"].includes(ru)?ru:As;Q("slot").value=String(Nr("slot",1,18,""));O.focus=Nr("focus",1,18,11)-1;Q("focus").value=String(O.focus);var Rg=Nr("seed",1,4294967295,void 0);Gi(bg,Rg,!1);var Rc=Ts.get("cam");["gate","pack","rail","orbit","chase","aerial","finish"].includes(Rc)&&(O.mode=Rc,Q("cam").value=Rc);Fr();var au;function Ig(){let i=new URLSearchParams,e=O.race;Ni&&i.set("edition",Es),O.scenario&&i.set("scenario",O.scenario),e.seed!==en[O.scenario].run&&i.set("seed",e.seed),e.mode!==As&&i.set("mode",e.mode),e.who!==10&&i.set("horse",e.who+1),e.slot!==e.who&&i.set("slot",e.slot+1),O.focus!==10&&i.set("focus",O.focus+1),O.mode!=="auto"&&O.mode!=="finish"&&i.set("cam",O.mode);let t=new URL("./",location.href);return t.search=i.toString(),t.href}Q("copy").onclick=async()=>{let i=Q("shareNote"),e=Ig();clearTimeout(au),i.hidden=!1;try{await navigator.clipboard.writeText(e),i.textContent="このレースの設定を含むリンクをコピーしました。",au=setTimeout(()=>{i.hidden=!0},3500)}catch{i.textContent="リンクを選択してコピーしてください。";let t=document.createElement("input");t.value=e,t.readOnly=!0,t.onfocus=()=>t.select(),t.onblur=()=>i.hidden=!0,i.appendChild(t),t.focus()}};window.addEventListener("pagehide",Vt);Q("copy").hidden=!1;Q("failure").hidden=!0;})();
