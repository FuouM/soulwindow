import{i as e,u as t}from"./gl-okQCt6kw.js";import{D as n,Ft as r,It as i,Pt as a,U as o,a as s,mt as c}from"./three.core-xn72rMvi.js";import{n as l,t as u}from"./common-TM8wKvZD.js";import{r as d}from"./util-Dhhm2zbT.js";import{m as f,x as p}from"./_page-DKr8VcYd.js";var m=30,h=d(30),g=48,_=2,v=(n,r,i)=>[(n-t/2)*(h-i)/h,(e/2-r)*(h-i)/h],y=64,b=80,x=8,S=16,C=class{tex;grid;at=new Map;constructor(e){for(let[t,n]of e){let e=`${t}|${n}`;this.at.has(e)||this.at.set(e,this.at.size)}let t=Math.ceil(this.at.size/S),n=document.createElement(`canvas`);n.width=1280*l,n.height=t*b*l;let r=n.getContext(`2d`,{willReadFrequently:!0});r.scale(l,l),r.fillStyle=`#ffffff`,r.textAlign=`center`,r.textBaseline=`middle`;for(let[e,t]of this.at){let[n,i]=e.split(`|`);r.font=p(f,y,Number(i)),r.fillText(n,t%S*b+b/2,Math.floor(t/S)*b+b/2)}this.tex=new s(n),this.tex.flipY=!1,this.tex.generateMipmaps=!1,this.tex.minFilter=o,this.grid=new a(S,t)}of(e,t){let n=this.at.get(`${e}|${t}`);if(n===void 0)throw Error(`forme atlas: no glyph "${e}" at ${t}`);return n}},w=`precision highp float;
precision highp int;
${u}
uniform sampler2D uAtlas;
uniform vec2 uAtlasN;
/** The impression cylinder's shadow: world X from x to y is darkened by z. */
uniform vec3 uShade;
const vec3 LDIR = vec3(-0.4706, 0.5752, 0.6693);
/** Coverage of glyph \`cell\` at q (0..1 across its em, y down). */
float glyphA(float cell, vec2 q) {
  if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) return 0.0;
  vec2 c = vec2(mod(cell, uAtlasN.x), floor(cell / uAtlasN.x));
  return texture(uAtlas, (c + ${(x/b).toFixed(4)} + q * ${(y/b).toFixed(4)}) / uAtlasN).a;
}
float shade(float X) { return X > uShade.x && X < uShade.y ? 1.0 - uShade.z : 1.0; }
out vec4 fragColor;
`,T=`precision highp float;
in vec3 position; in vec3 normal; in vec2 uv; in mat4 instanceMatrix;
in float aCell; in float aInk;
uniform mat4 modelMatrix; uniform mat4 viewMatrix; uniform mat4 projectionMatrix;
out vec3 vObj; out vec3 vN; out vec3 vW; out vec2 vUv; out float vCell; out float vInk;
void main() {
  vObj = position; vUv = uv; vCell = aCell; vInk = aInk;
  mat4 m = modelMatrix * instanceMatrix;
  vec4 w = m * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(m) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,E=`precision highp float;
in vec3 position; in vec3 normal; in vec2 uv;
uniform mat4 modelMatrix; uniform mat4 viewMatrix; uniform mat4 projectionMatrix;
out vec3 vObj; out vec3 vN; out vec3 vW; out vec2 vUv;
void main() {
  vObj = position; vUv = uv;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,D=`${w}
uniform sampler2D under;
uniform vec2 uSpan;
in vec3 vW;
void main() {
  if (vW.x < uSpan.x || vW.x > uSpan.y) discard;
  vec2 res = vec2(${t.toFixed(1)}, ${e.toFixed(1)});
  vec2 uv = clamp((vW.xy + res * 0.5) / res, 0.5 / res, 1.0 - 0.5 / res);
  fragColor = vec4(texture(under, uv).rgb * shade(vW.x), 1.0);
}`,O=`${w}
uniform vec2 uSpan;
in vec3 vW; in vec2 vUv; in float vCell; in float vInk;
void main() {
  if (vW.x < uSpan.x || vW.x > uSpan.y) discard;
  vec3 col;
  if (vInk < 0.5) {
    if (glyphA(vCell, vec2(vUv.x, 1.0 - vUv.y)) < 0.5) discard;
    col = C_SIGNAL * (0.92 + 0.08 * fbm((vW.xy + vec2(960.0, -540.0)) * vec2(0.004, -0.004) + 2.0, 3));
  } else col = toLinear(vec3(0.02));
  fragColor = vec4(col * shade(vW.x), 1.0);
}`,k=`${w}
in vec3 vObj; in vec3 vN; in vec3 vW; in float vCell; in float vInk;
void main() {
  vec3 n = normalize(vN);
  float lam = max(dot(n, LDIR), 0.0);
  float c;
  if (vObj.z > 0.499) {
    // the face: reversed glyph on the shoulder; ink from the roller
    float g = glyphA(vCell, vec2(0.5 - vObj.x, 0.5 - vObj.y));
    float rim = step(0.45, max(abs(vObj.x), abs(vObj.y)));
    float shoulder = 0.32 + 0.12 * rim;
    float relief = mix(0.88, 0.015, vInk);
    c = mix(shoulder, relief, step(0.5, g)) * (0.6 + 0.5 * lam);
  } else if (vObj.z < -0.499) {
    c = (abs(vObj.y) < 0.05 ? 0.14 : 0.42) * (0.6 + 0.5 * lam);
  } else {
    float nick = vObj.y > 0.499 && vObj.z > -0.2 && vObj.z < -0.08 ? 0.45 : 1.0;
    c = 0.36 * nick * (0.25 + 0.95 * lam);
  }
  fragColor = vec4(toLinear(vec3(c)) * shade(vW.x), 1.0);
}`,A=`${w}
in vec3 vW;
void main() { fragColor = vec4(0.0, 0.0, 0.0, 0.3); }`,j=`${w}
uniform float uShift;
uniform float uRoll;
uniform float uQuoin;
uniform float uSealCell;
uniform vec4 uSheet;      // the chase's inner edge, frame px
uniform vec4 uRules[12];  // brass rules x, y, w, h
uniform int uNRules;
uniform vec4 uFurn[4];    // furniture blocks
uniform vec2 uTierX;      // the body area
uniform vec3 uSeal;       // seal centre and radius
in vec3 vW;
float inR(vec2 p, vec4 r) { return step(r.x, p.x) * step(p.x, r.x + r.z) * step(r.y, p.y) * step(p.y, r.y + r.w); }
float inB(vec2 p, vec4 b) { return step(b.x, p.x) * step(p.x, b.z) * step(b.y, p.y) * step(p.y, b.w); }
void main() {
  vec2 p = vec2(vW.x + 960.0 - uShift, 540.0 - vW.y);
  float c;
  bool inked = p.x > uRoll;
  vec4 outer = uSheet + vec4(-34.0, -34.0, 34.0, 34.0);
  if (p.x < -70.0) {
    // the leading end of the bed: a lit iron edge
    c = 0.30 + 0.20 * step(-74.0, p.x);
  } else if (inB(p, outer) < 0.5) {
    // the press bed
    c = 0.035 + 0.02 * fbm(p * 0.01, 3) + 0.35 * step(0.9965, hash12(floor(p / 2.0)));
  } else if (inB(p, uSheet) < 0.5) {
    // the chase: iron bars, a lit inner bevel; the quoins (wedge pairs) in the right bar and the foot
    c = 0.22 + 0.06 * fbm(vec2(p.x * 0.02, p.y * 0.02), 3);
    float bev = min(min(p.x - outer.x, outer.z - p.x), min(p.y - outer.y, outer.w - p.y));
    c += 0.12 * step(bev, 3.0);
    float ib = min(min(p.x - uSheet.x, uSheet.z - p.x), min(p.y - uSheet.y, uSheet.w - p.y));
    c += 0.18 * step(-3.0, ib) * step(ib, 0.0);
    float q = 0.0;
    for (int k = 0; k < 2; k++) {
      float qy = k == 0 ? 300.0 : 780.0;
      vec2 a = vec2(p.x - uSheet.z - 17.0, p.y - qy);
      if (abs(a.x) < 13.0 && abs(a.y) < 40.0) q = a.x * 3.0 + a.y > uQuoin * 14.0 - 7.0 ? 1.0 : 0.7;
      float qx = k == 0 ? 520.0 : 1280.0;
      vec2 b = vec2(p.x - qx, p.y - uSheet.w - 17.0);
      if (abs(b.y) < 13.0 && abs(b.x) < 40.0) q = b.y * 3.0 + b.x > uQuoin * 14.0 - 7.0 ? 1.0 : 0.7;
    }
    if (q > 0.0) c = 0.42 * q + 0.04 * hash12(floor(p));
  } else {
    // inside the chase: furniture where nothing is set, a dark recess of spacing between the body columns
    c = 0.26 + 0.05 * fbm(vec2(p.x * 0.004, p.y * 0.06), 3);
    c *= 0.85 + 0.15 * step(4.0, mod(p.y - uSheet.y, 150.0));
    for (int k = 0; k < 4; k++) if (inB(p, uFurn[k]) > 0.5) c = 0.34 + 0.06 * fbm(vec2(p.x * 0.05, p.y * 0.003), 3);
    if (p.x > uTierX.x && p.x < uTierX.y) {
      float body = 0.0;
      for (int k = 0; k < 6; k++) body = max(body, step(72.0 + float(k) * 156.0, p.y) * step(p.y, 222.0 + float(k) * 156.0));
      bool furn = false;
      for (int k = 0; k < 4; k++) furn = furn || inB(p, uFurn[k]) > 0.5;
      if (body > 0.5 && !furn) c = 0.10 + 0.06 * step(mod(p.x, 20.0), 1.5);
    }
    // the brass rules, type-high: they take ink
    for (int k = 0; k < 12; k++) {
      if (k >= uNRules) break;
      if (inR(p, uRules[k]) > 0.5) c = inked ? 0.03 : 0.66;
    }
    // the 神 seal block in red: a ring and the glyph, reversed
    vec2 s = p - uSeal.xy;
    float r = length(s);
    if (r < uSeal.z) {
      float ring = step(uSeal.z - 9.0, r);
      float g = glyphA(uSealCell, vec2(0.5 - s.x / (uSeal.z * 1.5), 0.5 + s.y / (uSeal.z * 1.5)));
      if (ring + step(0.5, g) > 0.5) {
        fragColor = vec4(C_SIGNAL * (inked ? 0.8 : 1.0) * shade(vW.x), 1.0);
        return;
      }
      c = 0.06;
    }
  }
  fragColor = vec4(toLinear(vec3(c)) * shade(vW.x), 1.0);
}`,M=`${w}
in vec3 vN; in vec3 vW;
uniform vec3 uCam;
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(uCam - vW);
  float lam = max(dot(n, LDIR), 0.0);
  float spec = pow(max(dot(reflect(-LDIR, n), v), 0.0), 24.0);
  float c = 0.03 + 0.10 * lam + 0.55 * spec;
  fragColor = vec4(toLinear(vec3(c)) * shade(vW.x), 1.0);
}`,N=`${w}
in vec3 vObj; in vec3 vN; in vec3 vW;
uniform vec3 uCam;
uniform float uTurn;
uniform float uHalf;
void main() {
  vec3 n = normalize(vN);
  vec3 v = normalize(uCam - vW);
  float lam = max(dot(n, LDIR), 0.0);
  float spec = pow(max(dot(reflect(-LDIR, n), v), 0.0), 18.0);
  float a = mod(atan(vObj.z, vObj.x) + uTurn, 6.28318);
  float c;
  if (abs(vObj.y) > uHalf) c = 0.30 + 0.25 * lam + 0.5 * spec;
  else {
    c = (0.80 + 0.04 * fbm(vec2(a * 40.0, vObj.y * 0.01), 3)) * (0.5 + 0.6 * lam);
    // the gripper bar, and the edges of the tympan sheets every sixth of a turn
    if (a < 0.16) c = 0.10 + 0.35 * spec;
    else if (fract(a / 1.0472) < 0.025) c *= 0.55;
  }
  fragColor = vec4(toLinear(vec3(c)), 1.0);
}`,P=class{common;paper;hole;sort;shadow;bed;roller;print;cylinder;constructor(e){this.common={uAtlas:{value:e.tex},uAtlasN:{value:e.grid},uShade:{value:new r(0,0,0)}};let t=(e,t,r={},i={})=>new c({glslVersion:n,vertexShader:e,fragmentShader:t,uniforms:{...this.common,...r},...i});this.paper=t(E,D,{under:{value:null},uSpan:{value:new a(-1e9,1e9)}}),this.hole=t(T,O,{uSpan:this.paper.uniforms.uSpan}),this.print=t(E,D,{under:this.paper.uniforms.under,uSpan:{value:new a(1e9,1e9)}},{depthTest:!1,depthWrite:!1}),this.sort=t(T,k),this.shadow=t(T,A,{},{transparent:!0,depthWrite:!1}),this.bed=t(E,j,{uShift:{value:0},uRoll:{value:1e9},uQuoin:{value:0},uSealCell:{value:0},uSheet:{value:new i},uRules:{value:Array.from({length:12},()=>new i)},uNRules:{value:0},uFurn:{value:Array.from({length:4},()=>new i(-1,-1,-1,-1))},uTierX:{value:new a},uSeal:{value:new r}}),this.roller=t(E,M,{uCam:{value:new r}}),this.cylinder=t(E,N,{uCam:this.roller.uniforms.uCam,uTurn:{value:0},uHalf:{value:0}})}dispose(){for(let e of[this.paper,this.hole,this.sort,this.shadow,this.bed,this.roller,this.print,this.cylinder])e.dispose();this.common.uAtlas.value.dispose()}};export{P as a,m as i,_ as n,g as o,h as r,v as s,C as t};