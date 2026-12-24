import{D as e,Ft as t,J as n,U as r,Y as i,a,b as o,i as s,n as c,r as l,xt as u}from"./three.core-xn72rMvi.js";import{v as d,x as f}from"./puppet-DZFKqyv2.js";var p=e=>Number.isInteger(e)?e.toFixed(1):String(e),m=`
in vec3 tint;
in vec4 aux;
in vec4 aux2;
in vec4 aux3;
out vec3 vTint;
out vec4 vAux;
out vec4 vAux2;
out vec4 vAux3;
out float vDz;
void main() {
  vTint = tint;
  vAux = aux;
  vAux2 = aux2;
  vAux3 = aux3;
  mat4 pm = projectionMatrix * modelViewMatrix;
  vec4 p0 = pm * vec4(position, 1.0), p1 = pm * vec4(position + vec3(0.0, 0.0, 1.0), 1.0);
  vDz = 0.5 * (p1.z / p1.w - p0.z / p0.w);
  gl_Position = p0;
}`,h=`
in vec3 vTint;
out vec4 fragColor;
void main() { fragColor = vec4(vTint, 1.0); }`,g=`
uniform vec3 uBack;
in vec3 vTint;
out vec4 fragColor;
void main() { fragColor = vec4(gl_FrontFacing ? vTint : uBack, 1.0); }`,_=e=>`
out vec4 fragColor;
void main() { fragColor = vec4(${e.bytes.ink.map(p).join(`, `)}, 1.0); }`,v=`
uniform sampler2D uPic;
in vec4 vAux;
out vec4 fragColor;
void main() {
  vec4 pic = texture(uPic, vAux.xy);
  if (pic.a < 0.5) discard;
  fragColor = vec4(pic.rgb / pic.a, 1.0);
}`,y={plain:0,dash:9,ellipse:10},b=(e,t)=>`
uniform float uG;
uniform float uLv;
uniform vec3 uAccent;
in vec3 vTint;
in vec4 vAux;
in vec4 vAux2;
in vec4 vAux3;
in float vDz;
out vec4 fragColor;
${e.glsl.dots}
float sdCap(vec2 p, float r1, float r2, float h) {
  p.x = abs(p.x);
  if (h <= abs(r1 - r2) + 1e-3) return r1 >= r2 ? length(p) - r1 : length(p - vec2(0.0, h)) - r2;
  float b = (r1 - r2) / h, a = sqrt(1.0 - b * b), k = dot(p, vec2(-b, a));
  if (k < 0.0) return length(p) - r1;
  if (k > a * h) return length(p - vec2(0.0, h)) - r2;
  return dot(p, vec2(a, b)) - r1;
}
bool dash(float s, float on, float off) { return mod(s, on + off) < on; }
void main() {
  float x = vAux.x, y = vAux.y, dz = vAux.z;
  float ra = vAux2.x, rb = vAux2.y, L = vAux2.z, ink = vAux2.w;
  float f = floor(vAux.w + 0.5), part = mod(f, 16.0), fl = floor(f / 16.0);
  bool flatEnd = mod(fl, 2.0) > 0.5, rim = mod(floor(fl / 8.0), 2.0) > 0.5;
  float d;
  if (part == 10.0) d = (length(vec2(x / ra, y / rb)) - 1.0) * min(ra, rb);
  else {
    d = sdCap(vec2(x, y), ra, rb, L);
    if (flatEnd) d = max(d, y - L);
  }
  float rimW = rim ? 1.7 * uG : 0.0;
  if (d > ink + rimW) discard;
  float Ls = max(L, 1e-3), t = part == 10.0 ? 0.0 : clamp(y / Ls, 0.0, 1.0);
  float h = 0.0, G = uG;
  vec3 col = vTint;
  if (d > 0.0) {
    col = d > ink ? vec3(${e.bytes.paper.map(p).join(`, `)}) : vec3(${e.bytes.ink.map(p).join(`, `)});
    h = -0.5;
  } else {
    float r = mix(ra, rb, t);
    if (part != 10.0) h = sqrt(max(r * r - x * x, 0.0));
    if (part == 9.0) {
      if (!dash(y + vAux3.z, vAux3.x, vAux3.y)) discard;
    } else {
${t}
    }
  }
  gl_FragDepth = gl_FragCoord.z + vDz * (h + dz * (t - y / Ls));
  fragColor = vec4(col, 1.0);
}`,x=(t,n,r={})=>new u({glslVersion:e,vertexShader:m,fragmentShader:t,side:n,uniforms:r}),S=e=>{let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0},C=(e,t)=>(e.userData.rank=t,e);function w(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;let n=e.material.userData.rank??1e6,r=t.material.userData.rank??1e6;return n===r?e.z===t.z?e.object.userData.ord-t.object.userData.ord:e.z-t.z:n-r}var T=class{n;geo=new s;pos;tint;aux;aux2;aux3;mesh;hull=null;hullPos=null;constructor(e,t,n,r,a=``){this.n=e,this.pos=new Float32Array(e*3),this.tint=new Float32Array(e*3),this.aux=new Float32Array(e*4),this.aux2=new Float32Array(e*4),this.aux3=new Float32Array(e*4),this.geo.setIndex(t);let c=(e,t)=>new l(e,t).setUsage(o);if(this.geo.setAttribute(`position`,c(this.pos,3)),this.geo.setAttribute(`tint`,c(this.tint,3)),this.geo.setAttribute(`aux`,c(this.aux,4)),this.geo.setAttribute(`aux2`,c(this.aux2,4)),this.geo.setAttribute(`aux3`,c(this.aux3,4)),this.mesh=new i(this.geo,n),this.mesh.frustumCulled=!1,this.mesh.userData.ord=S(`${a}|mesh`),r){this.hullPos=new Float32Array(e*3);let n=new s;n.setIndex(t),n.setAttribute(`position`,c(this.hullPos,3)),this.hull=new i(n,r),this.hull.frustumCulled=!1,this.hull.userData.ord=S(`${a}|hull`)}}get meshes(){return[this.mesh,...this.hull?[this.hull]:[]]}p(e,t,n,r){let i=e*3;this.pos[i]=t,this.pos[i+1]=n,this.pos[i+2]=r}c(e,t){let n=e*3;this.tint[n]=t[0],this.tint[n+1]=t[1],this.tint[n+2]=t[2]}a(e,t,n,r,i,a=this.aux){let o=e*4;a[o]=t,a[o+1]=n,a[o+2]=r,a[o+3]=i}h(e,t,n,r){let i=e*3,a=this.hullPos;a[i]=t,a[i+1]=n,a[i+2]=r}done(e){for(let e of[`position`,`tint`,`aux`,`aux2`,`aux3`])this.geo.attributes[e].needsUpdate=!0;this.hull&&(this.hull.geometry.attributes.position.needsUpdate=!0),this.geo.setDrawRange(0,e??1/0),this.hull?.geometry.setDrawRange(0,e??1/0)}show(e){this.mesh.visible=e,this.hull&&(this.hull.visible=e)}},E=(e,t)=>{let n=[];for(let r=0;r+1<t;r++)for(let t=0;t+1<e;t++){let i=r*e+t,a=i+1,o=a+e,s=i+e;n.push(i,a,o,i,o,s)}return n},D=e=>{let t=[];for(let n=0;n<e;n++)t.push(4*n,4*n+1,4*n+2,4*n,4*n+2,4*n+3);return t},ee=e=>{let t=[];for(let n=0;n+1<e;n++)t.push(2*n,2*n+1,2*n+3,2*n,2*n+3,2*n+2);return t},O=e=>{let t=[];for(let n=1;n+1<e;n++)t.push(0,n,n+1,e,e+n,e+n+1);return t},k=(e,t=-Math.PI,n=Math.PI,r=[])=>{let i=[];for(let r=0;r<=e;r++)i.push(t+(n-t)*r/e);return[...i,...r].sort((e,t)=>e-t)},A=class{cv=document.createElement(`canvas`);g=this.cv.getContext(`2d`);tex=new a(this.cv);key=``;constructor(){this.tex.flipY=!1,this.tex.minFilter=r,this.tex.generateMipmaps=!1}paint(e,t,n,r){if(n===this.key)return;this.key=n;let i=Math.max(8,Math.ceil(e[2]*t)),a=Math.max(8,Math.ceil(e[3]*t));(this.cv.width!==i||this.cv.height!==a)&&(this.cv.width=i,this.cv.height=a,this.tex.dispose());let o=this.g;o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,i,a),o.setTransform(i/e[2],0,0,a/e[3],-e[0]*(i/e[2]),-e[1]*(a/e[3])),o.lineJoin=`round`,o.lineCap=`round`,r(o),this.tex.needsUpdate=!0}};function j(e,t){let n=e.length,r=t=>e[(t+n)%n],i=e=>e[2]===1,a=[];for(let e=0;e<n;e++){let n=r(e-1),o=r(e),s=r(e+1),c=r(e+2),l=i(o)?0:1/6,u=i(s)?0:1/6,d=[o[0]+(s[0]-n[0])*l,o[1]+(s[1]-n[1])*l],f=[s[0]-(c[0]-o[0])*u,s[1]-(c[1]-o[1])*u];for(let e=0;e<t;e++){let n=e/t,r=1-n,i=r*r*r,c=3*r*r*n,l=3*r*n*n,u=n*n*n;a.push([i*o[0]+c*d[0]+l*f[0]+u*s[0],i*o[1]+c*d[1]+l*f[1]+u*s[1]])}}return a}function M(e,t){let n=e.length,r=0;for(let t=0;t<n;t++){let i=e[t],a=e[(t+1)%n];r+=i[0]*a[1]-a[0]*i[1]}let i=r>=0?1:-1;return e.map((r,a)=>{let o=e[(a-1+n)%n],s=e[(a+1)%n],c=[r[0]-o[0],r[1]-o[1]],l=[s[0]-r[0],s[1]-r[1]],u=Math.hypot(c[0],c[1])||1,d=Math.hypot(l[0],l[1])||1,f=(c[1]/u+l[1]/d)*i,p=(-c[0]/u-l[0]/d)*i,m=Math.hypot(f,p)||1;return f/=m,p/=m,[r[0]+f*t,r[1]+p*t]})}var N=`void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;function P(e,t){let n=e instanceof u?e:new u({side:e.side,uniforms:{uC:{value:e.color.clone()}},vertexShader:N,fragmentShader:`uniform vec3 uC;
void main() { gl_FragColor = vec4(uC, 1.0); }`});return n.userData.sheet||(n.userData.sheet=!0,n.vertexShader=n.vertexShader.replace(/(vN|vViewN) = normalize\(normalMatrix \* (normal|aShadeN)\);/g,`$& $1.y = -$1.y;`),n.fragmentShader=n.fragmentShader.replace(/gl_FrontFacing \? normalize\(vN\) : -normalize\(vN\)/g,`normalize(vN) * (vN.z < 0.0 ? -1.0 : 1.0)`).replace(`void main()`,`void pieceMain()`)+t.glsl.sheetOut,n.needsUpdate=!0),n}function F(e){if(e.length===1)return e[0];let t=new s;for(let n of[`position`,`normal`,`uv`,`aRest`].filter(t=>e.every(e=>e.getAttribute(t)))){let r=e[0].getAttribute(n).itemSize,i=new Float32Array(e.reduce((e,t)=>e+t.getAttribute(n).count*r,0)),a=0;for(let t of e){let e=t.getAttribute(n);i.set(e.array.subarray(0,e.count*r),a),a+=e.count*r}t.setAttribute(n,new l(i,r))}let n=[],r=0;for(let t of e){let e=t.getIndex();if(e)for(let t=0;t<e.count;t++)n.push(e.getX(t)+r);else for(let e=0;e<t.getAttribute(`position`).count;e++)n.push(e+r);r+=t.getAttribute(`position`).count}return t.setIndex(n),t}function I(e,t){e.updateMatrixWorld(!0);let r=e.matrixWorld.clone().invert(),a=new Map,o=new Map,s=new Set,c=[];e.traverse(e=>{e.isMesh&&c.push(e)});for(let e of c){let i=e.material,c=o.get(i);c||(o.set(i,c=P(i,t)),i instanceof u&&s.add(c));let l=e.geometry.clone().applyMatrix4(new n().multiplyMatrices(r,e.matrixWorld));a.set(c,[...a.get(c)??[],l])}return e.clear(),[...a].map(([t,n])=>{let r=new i(F(n),t);return e.add(r),{mesh:r,cel:s.has(t)}})}var L=(e,t)=>new u({side:+(e>0),uniforms:{uW:{value:0}},vertexShader:`uniform float uW;
void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position + normalize(normal) * uW, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(${t.bytes.ink.map(p).join(`, `)}, 1.0); }`});function R(e,t){let n=e.geometry,r=n.getAttribute(`position`),a=n.getAttribute(`normal`),o=[0,0,0];for(let e=0;e<r.count;e++)for(let t=0;t<3;t++)o[t]+=r.getComponent(e,t)/r.count;let s=0;for(let e=0;e<r.count;e++)for(let t=0;t<3;t++)s+=a.getComponent(e,t)*(r.getComponent(e,t)-o[t]);e.add(new i(n,t[s>=0?0:1]))}function z(e,t,n=0){let r=t.m,i=t.t;e.matrix.set(r[0],r[1],r[2],i[0]+r[1]*n,r[3],r[4],r[5],i[1]+r[4]*n,r[6],r[7],r[8],i[2]+r[7]*n,0,0,0,1),e.matrixWorldNeedsUpdate=!0,e.visible=!0}function B(e,t,n,r,a,o,s){let l=new i(new c(r,a,o),s);return l.position.set(e,t,n),l}function V(e,n){e.traverse(e=>{let r=e.material;if(!r?.userData?.sheet)return;let i=`PIECE_TINT`in r.defines;n?((r.uniforms.uTint??={value:new t}).value.set(n[0],n[1],n[2]),i||(r.defines.PIECE_TINT=``,r.needsUpdate=!0)):i&&(delete r.defines.PIECE_TINT,r.needsUpdate=!0)})}function H(e,t,n,r,i,a=!1){let o=n.length,s=e.pos,c=Math.abs(n[o-1]-n[0]-Math.PI*2)<1e-6,l=[0,0,0],u=(e,t)=>{let n=Math.max(0,t-1)*o,i=Math.min(r-1,t+1)*o,a=(e>0?e-1:c?o-2:0)+t*o,u=(e<o-1?e+1:c?1:o-1)+t*o,d=s[u*3]-s[a*3],f=s[u*3+1]-s[a*3+1],p=s[u*3+2]-s[a*3+2],m=s[(i+e)*3]-s[(n+e)*3],h=s[(i+e)*3+1]-s[(n+e)*3+1],g=s[(i+e)*3+2]-s[(n+e)*3+2];l[0]=f*g-p*h,l[1]=p*m-d*g,l[2]=d*h-f*m},d=e=>{let r=t.dir([Math.sin(n[e]),0,Math.cos(n[e])]);return l[0]*r[0]+l[1]*r[1]+l[2]*r[2]},f=0;if(a)for(let e=0;e<r;e++)for(let t=0;t<o;t++)u(t,e),f+=Math.sign(d(t));for(let t=0;t<r;t++)for(let n=0;n<o;n++){let p=t*o+n,m=p*3;u(n,t);let h=(Math.hypot(l[0],l[1],l[2])||1)*((a?f:d(n))<0?-1:1),g=l[0]/h,_=l[1]/h,v=l[2]/h,y=!c&&(n===0||n===o-1)||t===r-1,b=a&&!y?Math.max(0,Math.min(1,1+v*4)):1;e.h(p,s[m]+g*i*b,s[m+1]+_*i*b,s[m+2]+v*i*b-(1-b)*i)}}function U(e,t){let n=2**(Math.round(Math.log2(e)*3)/3);return{gq:n,sR:n>1.0001?.5/n:n<.9999?1.8/n:1,res:t<=.7?1:t<=1.6?2:t<=2.6?3:4,ck:Math.min(4,Math.max(1,Math.round(t*1.25)))}}var W=e=>`vec3(${e.map(p).join(`, `)})`;function G(e,t=`          `){if(e.kind===`light`){let n=e.rimAt,r=typeof n==`number`?`if (rim > ${p(n)}) col = ink;`:`float rimCut = vUv.y < ${p(n.lo[0])} ? ${p(n.lo[1])} : (vUv.y > ${p(n.hi[0])} ? ${p(n.hi[1])} : ${p(n.mid)});\n${t}if (rim > rimCut) col = ink;`;return[`vec3 lit = ${W(e.lit)};`,`vec3 shd = ${W(e.shade)};`,`vec3 col = ndl > ${p(e.step)} ? lit : shd;`,r,`gl_FragColor = vec4(col, 1.0);`].join(`\n${t}`)}return[`vec3 base = ${W(e.base)};`,`vec3 mid  = ${W(e.mid)};`,`vec3 hi   = ${W(e.hi)};`,`vec3 rimC = ${W(e.rim)};`,`vec3 col = base;`,`if (ndl > ${p(e.steps[0])}) col = hi;`,`else if (ndl > ${p(e.steps[1])}) col = mid;`,`if (rim > ${p(e.rimAt)}) col = max(col, rimC);`,`gl_FragColor = vec4(col, 1.0);`].join(`\n${t}`)}var K=(e,t)=>({g:d(t),px:t,style:e}),q=(e,t)=>t*e.g,J=e=>({name:e}),Y=class{m=new Map;put(e,t){this.m.set(e.name,t)}get(e){return this.m.get(e.name)}},X=J(`faceOutline`),Z=J(`topOutline`),Q=J(`cloth`),te=J(`armHand`),ne=J(`headMeshes`),re=J(`headDepth`),$=J(`hairDepth`);function ie(e,t,n,r){let i=e.ch.get($);return t===3&&i?Math.max(0,i.front+1-(Math.min(n[2],r[2])-30)):0}function ae(e,t,n,r,i){let a=[];for(let o=0;o<i;o++)a.push({a:f(e,t,o/i),b:f(e,t,(o+1)/i),ra:n+(r-n)*o/i,rb:n+(r-n)*(o+1)/i});return a}export{_ as A,P as B,O as C,H as D,p as E,L as F,ee as H,z as I,D as L,S as M,F as N,E as O,R as P,C as R,G as S,I as T,V as U,j as V,W,A as _,$ as a,B as b,Z as c,K as d,q as f,g,h,X as i,U as j,M as k,ie as l,v as m,Q as n,re as o,y as p,Y as r,ne as s,te as t,ae as u,T as v,w,b as x,k as y,x as z};