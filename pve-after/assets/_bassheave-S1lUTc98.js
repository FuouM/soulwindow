import{l as e,m as t}from"./lit-B2htJ9Xm.js";import{It as n,u as r}from"./three.core-xn72rMvi.js";import{F as i}from"./util-Dhhm2zbT.js";import{s as a}from"./_bridgepath-TfGK1Rey.js";import{i as o}from"./_bridgelights-Bkn--0QA.js";var s=5,c=8,l=.12,u=.75,d=.1,f=450,p=160,m=.9,h=.35,g=36,_=`#ff4a1a`,v=`#ffc23a`,y=.12;function b(e,t){let n=u+.8500000000000001*Math.exp(-e/l);return i(e/.02)*n*(1-i((e-t)/d))}var x=class{mat;hits=[];hit=Array.from({length:c},()=>new n);hitCol=Array.from({length:c},()=>new r);constructor(n,r,i){let o=i.notes.filter(e=>e.track===s&&e.start>=56-1e-6&&e.start<a),l=Math.min(...o.map(e=>e.pitch)),u=Math.max(...o.map(e=>e.pitch));for(let t of o){let n=u>l?(t.pitch-l)/(u-l):.5,i=r.at(t.start).p;this.hits.push({t:t.start,dur:t.end-t.start,x:i.x,z:i.z,s:1.25-.5*n,c:e(_).lerp(e(v),n)})}this.hits.sort((e,t)=>e.t-t.t),this.mat=t(n,{extra:{key:`bass-rumble`,uniforms:{uHit:{value:this.hit},uHitCol:{value:this.hitCol}},vertHead:`uniform vec4 uHit[${c}];
uniform vec3 uHitCol[${c}];
varying vec3 vRumbleGlow;
float rbHash(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }`,vertBody:`
vec3 rbP = (modelMatrix * vec4(transformed, 1.0)).xyz;
// the key of the vertex: its place at rest, so the faces that share a vertex jump together
vec3 rbK = floor(rbP * 4.0 + 0.5) / 4.0;
vec3 rbD = vec3(0.0);
vRumbleGlow = vec3(0.0);
for (int i = 0; i < ${c}; i++) {
  vec4 h = uHit[i];
  if (h.w <= 0.0) continue;
  float age = h.z, d = length(rbP.xz - h.xy);
  // the front spreads out from the train; the shake is weaker far from it
  float a = h.w * smoothstep(0.0, 25.0, ${f.toFixed(1)} * age - d + 25.0) * exp(-d / ${p.toFixed(1)});
  float f = floor(age * ${g.toFixed(1)}) + float(i) * 17.0;
  rbD += a * vec3(${h.toFixed(2)} * (rbHash(rbK + f) - 0.5), ${m.toFixed(2)} * (2.0 * rbHash(rbK + f + 3.1) - 1.0), ${h.toFixed(2)} * (rbHash(rbK + f + 7.3) - 0.5));
  vRumbleGlow += uHitCol[i] * a * ${y.toFixed(2)};
}
transformed += rbD;`,fragHead:`varying vec3 vRumbleGlow;`,emit:`vRumbleGlow`}})}pose(e){let t=0;for(let n=this.hits.length-1;n>=0&&t<c;n--){let r=this.hits[n];if(r.t>e)continue;let i=o(r.t,e);i>=r.dur+d||(this.hit[t].set(r.x,r.z,i,r.s*b(i,r.dur)),this.hitCol[t].copy(r.c),t++)}for(;t<c;t++)this.hit[t].w=0}dispose(){this.mat.dispose()}};export{x as t};