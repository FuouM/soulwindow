import{m as e}from"./lit-B2htJ9Xm.js";import{Ft as t,I as n,It as r,J as i,Y as a,ft as o,h as s,i as c,q as l,r as u,rt as d,w as f}from"./three.core-xn72rMvi.js";import{F as p,o as m}from"./util-Dhhm2zbT.js";import{r as h}from"./_outro-iqiBHWfN.js";import{c as g,h as _,l as v}from"./_c3stage-1vH5XA_N.js";var y=class{x;z;x0;nix;niz;iz0;pivotY;check;key;constructor(e){this.x=e.x,this.z=e.z,this.x0=e.x0,this.nix=e.nix,this.niz=e.niz,this.iz0=e.iz0,this.pivotY=e.pivotY,this.check=e.check,this.key=[e.x,e.z,e.x0,e.nix,e.niz,e.iz0,e.pivotY,e.check].join(`|`)}ixOf(e){return m(Math.floor((e-this.x0)/this.x),0,this.nix-1)}izOf(e){return m(Math.floor(e/this.z+.5),-this.iz0,this.niz-this.iz0-1)}cxOf(e){return this.x0+(e+.5)*this.x}czOf(e){return e*this.z}},b=[17.13,31.71,53.97],x=[71.29,89.57,113.11],S=137.47,C=e=>e-Math.floor(e),w=new i,T=new i,E=new i,D=class{grid;tex;uT={value:0};data;constructor(e,t,n,r){this.grid=e;let{nix:i,niz:a,iz0:c}=e;this.data=new Float32Array(i*a*4);for(let o=-c;o<a-c;o++)for(let a=0;a<i;a++){let s=((o+c)*i+a)*4,l=e.cxOf(a),u=e.czOf(o);this.data[s]=t(l,u),this.data[s+1]=n(l,u),this.data[s+2]=Math.fround(C(Math.sin(a*12.9898+o*78.233)*43758.5453)),this.data[s+3]=r(l,u)}this.tex=new s(this.data,i,a,o,f),this.tex.minFilter=this.tex.magFilter=d,this.tex.needsUpdate=!0}at(e,t){return((this.grid.izOf(t)+this.grid.iz0)*this.grid.nix+this.grid.ixOf(e))*4}age(e,t,n,r=!1){return n-this.data[this.at(e,t)+ +!!r]}xf(e,t,n,r,i=!1){let a=this.grid,o=this.age(e,t,n,i);if(r.identity(),o<=a.check)return o;let s=o-a.check,c=this.at(e,t),l=this.data[c+2],u=b.map(e=>C(l*e)),d=x.map(e=>C(l*e)),f=1+3*u[0],p=16+10*u[1],m=a.ixOf(e),h=a.izOf(t),g=a.cxOf(m),_=a.czOf(h),v=m>0&&m<a.nix-1&&h>-a.iz0&&h<a.niz-a.iz0-1?s:0,y=(u[2]-.5)*1*v,D=(d[0]-.5)*1.4*v,O=(d[1]-.5)*.9*v,k=(d[2]-.5)*3*v,A=(C(l*S)-.5)*3*v;return r.makeTranslation(g+k,a.pivotY-f*s-.5*p*s*s,_+A),r.multiply(E.makeRotationZ(O)).multiply(T.makeRotationY(D)).multiply(w.makeRotationX(y)),r.multiply(w.makeTranslation(-g,-a.pivotY,-_)),o}},O=`
attribute vec3 aChunk;
uniform sampler2D uUn;
uniform float uUnT;
uniform vec3 uLoad;
flat varying float vUn;
varying vec3 vLoc;
varying vec3 vNrm;
vec3 unRotX(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(v.x, c * v.y - s * v.z, s * v.y + c * v.z); }
vec3 unRotY(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x + s * v.z, v.y, -s * v.x + c * v.z); }
vec3 unRotZ(vec3 v, float a) { float c = cos(a), s = sin(a); return vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z); }`;function k(e){return`
vec4 unTex = texelFetch(uUn, ivec2(int(aChunk.x), int(aChunk.y) + ${e.iz0}), 0);
float unAge = uUnT - (aChunk.z < 0.5 ? unTex.r : (aChunk.z < 1.5 ? unTex.g : unTex.a));
vUn = unAge >= 0.0 ? 1.0 : 0.0;
vLoc = position;
vNrm = normal;
if (unAge > ${e.check.toFixed(3)}) {
  float a = unAge - ${e.check.toFixed(3)};
  float s = unTex.b;
  vec3 r1 = fract(s * vec3(${b.join(`, `)}));
  vec3 r2 = fract(s * vec3(${x.join(`, `)}));
  float up = 1.0 + 3.0 * r1.x;
  float acc = 16.0 + 10.0 * r1.y;
  float unIn = (aChunk.x > 0.5 && aChunk.x < ${(e.nix-1.5).toFixed(1)} && aChunk.y > ${(-e.iz0+.5).toFixed(1)} && aChunk.y < ${(e.niz-e.iz0-1.5).toFixed(1)}) ? a : 0.0;
  vec3 ang = vec3(r1.z - 0.5, r2.x - 0.5, r2.y - 0.5) * vec3(1.0, 1.4, 0.9) * unIn;
  vec3 drift = vec3(r2.z - 0.5, 0.0, fract(s * ${S}) - 0.5) * 3.0 * unIn;
  vec3 piv = vec3(${e.x0.toFixed(1)} + (aChunk.x + 0.5) * ${e.x.toFixed(1)}, ${e.pivotY.toFixed(1)}, aChunk.y * ${e.z.toFixed(1)});
  vec3 q = transformed - piv;
  q = unRotX(q, ang.x);
  q = unRotY(q, ang.y);
  q = unRotZ(q, ang.z);
  transformed = piv + q - vec3(0.0, up * a + 0.5 * acc * a * a, 0.0) + drift;
}
// the load wave: a chunk west of uLoad.x comes up from below as the checker, half a second before its time, and takes its place
float unLd = uLoad.y + (uLoad.x - (${e.x0.toFixed(1)} + (aChunk.x + 0.5) * ${e.x.toFixed(1)})) / max(uLoad.z, 1.0) - uUnT;
if (uLoad.z > 0.0 && unLd > 0.0) {
  vUn = 1.0;
  transformed.y -= unLd > 0.5 ? 4000.0 : 48.0 * unLd * unLd;
}`}var A=`
flat varying float vUn;
varying vec3 vLoc;
varying vec3 vNrm;`,j=`
if (vUn > 0.5) {
  vec3 unAb = abs(vNrm);
  vec2 unUv = (unAb.y >= unAb.x && unAb.y >= unAb.z) ? vLoc.xz : (unAb.x >= unAb.z ? vLoc.zy : vLoc.xy);
  float unCell = abs(vLoc.z) < 40.0 ? 1.0 : (abs(vLoc.z) < 120.0 ? 3.0 : 8.0);
  vec2 unC = floor(unUv / unCell);
  float unChk = mod(unC.x + unC.y, 2.0) < 0.5 ? 0.0 : 1.0;
  diffuseColor.rgb = vec3(0.0);
  totalEmissiveRadiance = vec3(unChk, 0.0, unChk);
}`;function M(t,n,r){let i=e(t),a=i.onBeforeCompile,o=k(n.grid);return i.onBeforeCompile=(e,t)=>{a.call(i,e,t),e.uniforms.uUn={value:n.tex},e.uniforms.uUnT=n.uT,e.uniforms.uLoad={value:r},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>${O}`).replace(`vACell = aCell;`,`vACell = aCell;${o}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>${A}`).replace(`totalEmissiveRadiance += litEmit;`,`totalEmissiveRadiance += litEmit;${j}`)},i.customProgramCacheKey=()=>`lit-unload|${n.grid.key}`,i}function N(e,t,n){let r=[],i=[];for(let a=0;a<e.length;a++){let o=e[a],s=e[(a+1)%e.length],c=o[t]-n,l=s[t]-n;if(c<=0&&r.push(o),c>=0&&i.push(o),c<0&&l>0||c>0&&l<0){let e=c/(c-l),a=o.map((t,n)=>t+(s[n]-t)*e);a[t]=n,r.push(a),i.push(a)}}return[r,i]}function P(e,t,n,r,i,a){let o=[t];for(let t=Math.floor((n-e.x0)/e.x)+1;e.x0+t*e.x<r;t++){let n=e.x0+t*e.x;o=o.flatMap(e=>{let[t,r]=N(e,0,n);return[t,r].filter(e=>e.length>=3)})}for(let t=Math.floor(i/e.z-.5)+1;(t+.5)*e.z<a;t++){let n=(t+.5)*e.z;o=o.flatMap(e=>{let[t,r]=N(e,2,n);return[t,r].filter(e=>e.length>=3)})}return o}function F(e,t,n,r,i){return I(L(e,t,n,r,i))}function I(e){let t=new c;return t.setAttribute(`position`,new u(e.pos,3)),t.setAttribute(`normal`,new u(e.nrm,3)),t.setAttribute(`aUv`,new u(e.uv,2)),t.setAttribute(`aCell`,new u(e.cel,4)),t.setAttribute(`aChunk`,new u(e.chk,3)),t.computeBoundingSphere(),t}function L(e,n,i,a,o){let s=n.getAttribute(`position`),c=n.getAttribute(`normal`),u=n.getAttribute(`aUv`),d=n.getAttribute(`aCell`);if(n.index)throw Error(`chunkGeometry: the geometry must not be indexed`);let f=new l().getNormalMatrix(i),p=[],m=[],h=[],g=[],_=[],v=new t,y=(t,n)=>{let r=0,i=0;for(let e of t)r+=e[0],i+=e[2];if(o&&!o(r/t.length,i/t.length))return;let s=e.ixOf(r/t.length),c=e.izOf(i/t.length);for(let e=1;e+1<t.length;e++)for(let r of[t[0],t[e],t[e+1]])p.push(r[0],r[1],r[2]),m.push(r[3],r[4],r[5]),h.push(r[6],r[7]),g.push(n.x,n.y,n.z,n.w),_.push(s,c,a)},b=new r;for(let n=0;n+2<s.count;n+=3){let r=[];for(let e=0;e<3;e++){v.fromBufferAttribute(s,n+e).applyMatrix4(i);let a=new t().fromBufferAttribute(c,n+e).applyMatrix3(f).normalize();r.push([v.x,v.y,v.z,a.x,a.y,a.z,u.getX(n+e),u.getY(n+e)])}b.set(d.getX(n),d.getY(n),d.getZ(n),d.getW(n));let a=r.map(e=>e[0]),o=r.map(e=>e[2]),l=Math.min(...a),p=Math.max(...a),m=Math.min(...o),h=Math.max(...o);if(p-l<=e.x&&h-m<=e.z)y(r,b);else for(let t of P(e,r,l,p,m,h))y(t,b)}return{pos:new Float32Array(p),nrm:new Float32Array(m),uv:new Float32Array(h),cel:new Float32Array(g),chk:new Float32Array(_)}}function R(e,t,r,i,o){t.updateMatrixWorld(!0);let s=[];t.traverse(e=>{e instanceof a&&!(e instanceof n)&&e.geometry.getAttribute(`aChunk`)===void 0&&s.push(e)}),r.updateMatrixWorld(!0);let c=r.matrixWorld.clone().invert();for(let t of s){if(!t.visible){t.removeFromParent();continue}let n=F(e,t.geometry,t.matrixWorld.clone().premultiply(c),o(t),null),s=new a(n,i);s.castShadow=t.castShadow,s.receiveShadow=t.receiveShadow,s.frustumCulled=!1,t.removeFromParent(),t.geometry.dispose(),r.add(s)}}var z=new y({x:6,z:12,x0:-1200,nix:266,niz:48,iz0:24,pivotY:2,check:.55}),B=v-3.6,V=170,H=e=>210-158*p((e-g)/(v+1.5-g))-26*Math.min(1,Math.max(0,(e-146)/(160.9-146)));function U(e){let t=g-30,n=h+5;for(let r=0;r<40;r++){let r=(t+n)/2;_(r)+H(r)>e?t=r:n=r}return(t+n)/2}var W=(e,t)=>U(e-.12*Math.abs(t)),G=e=>g+1.2+2.6*Math.min(1,Math.max(0,(400-e)/1500));function K(){return new D(z,W,e=>U(e),e=>G(e))}function q(e,t,n){let r=z.cxOf(e),i=z.czOf(t);return n===0?W(r,i):n===1?U(r):G(r)}var J=class{times;sums;total;constructor(e){let t=[...e].sort((e,t)=>e.t-t.t);this.times=Float64Array.from(t.map(e=>e.t)),this.sums=new Float64Array(t.length);let n=0;t.forEach((e,t)=>{n+=e.n,this.sums[t]=n}),this.total=n}share(e){let t=0,n=this.times.length;for(;t<n;){let r=t+n>>1;this.times[r]<=e?t=r+1:n=r}return t===0?0:this.sums[t-1]/this.total}};export{K as a,G as c,R as d,I as f,J as i,W as l,V as n,q as o,M as p,B as r,U as s,z as t,L as u};