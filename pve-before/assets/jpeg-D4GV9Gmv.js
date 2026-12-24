import{i as e,m as t,r as n,u as r}from"./gl-okQCt6kw.js";import{Pt as i}from"./three.core-xn72rMvi.js";import{y as a}from"./util-Dhhm2zbT.js";var o=[16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99],s=[17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99,...Array(32).fill(99)],c=e=>`float[64](${e.map(e=>e.toFixed(1)).join(`,`)})`,l=`
uniform sampler2D tex;
uniform vec2 uOff;       // block grid offset, logical px (whole numbers)
uniform float uQ;        // quantization table scale (quality 50 = 1)
uniform float uInFrame;  // 1: tex is the 1920x1080 frame (clamped at its edges), else a padded intermediate
uniform float uOutFrame; // 1: this pass writes the 1920x1080 frame, else a padded intermediate
const float QL[64] = ${c(o)};
const float QC[64] = ${c(s)};
// The intermediates are the frame with PAD px on every side, so the blocks at the edges (shifted grid, partial
// 16 px chroma blocks) read replicated edge pixels, as a real encoder pads, instead of missing coefficients.
const float PAD = 16.0;
const vec2 RES = vec2(1920.0, 1080.0);
const vec2 PRES = RES + 2.0 * PAD;
// pixel index in the padded, shifted grid
vec2 LP() { return floor(FRAG_PX + uOutFrame * PAD - uOff); }
vec4 at(vec2 q) {
  vec2 P = q + uOff;
  // (level 0: no derivatives, so D3D does not have to unroll the loops around it)
  return textureLod(tex, uInFrame > 0.5 ? (P - PAD + 0.5) / RES : (P + 0.5) / PRES, 0.0);
}
float Ck(float k) { return k < 0.5 ? 0.70710678 : 1.0; }
float cosT(float x, float k) { return cos((2.0 * x + 1.0) * k * PI / 16.0); }
vec3 ycc(vec3 lin) {
  vec3 s = toSRGB(clamp(lin, 0.0, 1.0)) * 255.0;
  return vec3(dot(s, vec3(0.299, 0.587, 0.114)) - 128.0,
              dot(s, vec3(-0.168736, -0.331264, 0.5)),
              dot(s, vec3(0.5, -0.418688, -0.081312)));
}
float quant(float v, float q) { q = max(1.0, floor(q * uQ + 0.5)); return floor(v / q + 0.5) * q; }
`,u=l+`
void main() {
  vec2 p = LP();
  float n = mod(p.x, 8.0), bx = p.x - n;
  float Y = 0.0;
  for (int i = 0; i < 8; i++) { float x = float(i); Y += ycc(at(vec2(bx + x, p.y)).rgb).x * cosT(x, n); }
  vec2 s = floor(p / 2.0);
  float m = mod(s.x, 8.0), cbx = s.x - m;
  vec2 C = vec2(0.0);
  for (int i = 0; i < 8; i++) {
    float x = float(i);
    vec2 q = vec2(2.0 * (cbx + x), 2.0 * s.y);
    vec3 avg = (at(q).rgb + at(q + vec2(1.0, 0.0)).rgb + at(q + vec2(0.0, 1.0)).rgb + at(q + vec2(1.0, 1.0)).rgb) * 0.25;
    C += ycc(avg).yz * cosT(x, m);
  }
  fragColor = vec4(Y * 0.5 * Ck(n), C * 0.5 * Ck(m), 1.0);
}`,d=l+`
void main() {
  vec2 p = LP();
  float l = mod(p.y, 8.0), by = p.y - l, k = mod(p.x, 8.0);
  float Y = 0.0;
  for (int i = 0; i < 8; i++) { float y = float(i); Y += at(vec2(p.x, by + y)).x * cosT(y, l); }
  Y = quant(Y * 0.5 * Ck(l), QL[int(l) * 8 + int(k)]);
  vec2 s = floor(p / 2.0);
  float lm = mod(s.y, 8.0), cby = s.y - lm, km = mod(s.x, 8.0);
  vec2 C = vec2(0.0);
  for (int i = 0; i < 8; i++) { float y = float(i); C += at(vec2(2.0 * s.x, 2.0 * (cby + y))).yz * cosT(y, lm); }
  C *= 0.5 * Ck(lm);
  float qc = QC[int(lm) * 8 + int(km)];
  fragColor = vec4(Y, quant(C.x, qc), quant(C.y, qc), 1.0);
}`,f=l+`
void main() {
  vec2 p = LP();
  float j = mod(p.y, 8.0), by = p.y - j;
  float Y = 0.0;
  for (int i = 0; i < 8; i++) { float l = float(i); Y += 0.5 * Ck(l) * at(vec2(p.x, by + l)).x * cosT(j, l); }
  vec2 s = floor(p / 2.0);
  float jm = mod(s.y, 8.0), cby = s.y - jm;
  vec2 C = vec2(0.0);
  for (int i = 0; i < 8; i++) { float l = float(i); C += 0.5 * Ck(l) * at(vec2(2.0 * s.x, 2.0 * (cby + l))).yz * cosT(jm, l); }
  fragColor = vec4(Y, C, 1.0);
}`,p=l+`
void main() {
  vec2 p = LP();
  float i0 = mod(p.x, 8.0), bx = p.x - i0;
  float Y = 0.0;
  for (int i = 0; i < 8; i++) { float k = float(i); Y += 0.5 * Ck(k) * at(vec2(bx + k, p.y)).x * cosT(i0, k); }
  vec2 s = floor(p / 2.0);
  float im = mod(s.x, 8.0), cbx = s.x - im;
  vec2 C = vec2(0.0);
  for (int i = 0; i < 8; i++) { float k = float(i); C += 0.5 * Ck(k) * at(vec2(2.0 * (cbx + k), 2.0 * s.y)).yz * cosT(im, k); }
  float y = Y + 128.0;
  vec3 rgb = vec3(y + 1.402 * C.y, y - 0.344136 * C.x - 0.714136 * C.y, y + 1.772 * C.x) / 255.0;
  fragColor = vec4(toLinear(clamp(rgb, 0.0, 1.0)), 1.0);
}`;function m(e){let t=Math.max(1,Math.min(100,e));return(t<50?5e3/t:200-2*t)/100}function h(e,t,n,r){let i;for(let r of n)for(let[n,o]of[[r+3*t,2],[r+3.5*t,4]]){let r=(e-n)/(.5*t-.01);r>=0&&r<1&&(i={quality:Math.round(a(o,40,Math.floor(r*4)/4)),passes:r<.5?3:2,shift:[3,5]})}if(r!==void 0){let n=(e-r-2*t)/t;n>=0&&n<1?i={quality:Math.floor(n*4)%2?4:2,passes:3,shift:[3,5]}:n>=1&&n<2-.03/t&&(i={quality:Math.round(a(6,60,Math.floor((n-1)*4)/4)),passes:n<1.5?2:1,shift:[3,5]})}return i}var g=()=>({tex:{value:null},uOff:{value:new i},uQ:{value:1},uInFrame:{value:0},uOutFrame:{value:0}}),_=class{fr=new n(u,g());fc=new n(d,g());ic=new n(f,g());ir=new n(p,g());a=t(r+32,e+32,{depthBuffer:!1});b=t(r+32,e+32,{depthBuffer:!1});r=t(r+32,e+32,{depthBuffer:!1});render(e,t,n,r){let i=m(r.quality),a=Math.max(1,Math.round(r.passes)),[o,s]=r.shift??[3,5],c=t;for(let t=0;t<a;t++){let r=(t*o%8+8)%8,l=(t*s%8+8)%8,u=t===a-1,d=(t,n,a,o,s)=>{t.u.tex.value=n,t.u.uOff.value.set(r,l),t.u.uQ.value=i,t.u.uInFrame.value=+!!o,t.u.uOutFrame.value=+!!s,t.render(e,a)};d(this.fr,c,this.a,t===0,!1),d(this.fc,this.a.texture,this.b,!1,!1),d(this.ic,this.b.texture,this.a,!1,!1),d(this.ir,this.a.texture,u?n:this.r,!1,u),c=this.r.texture}}warm(e){for(let t of[this.fr,this.fc,this.ic,this.ir])t.warm(e)}async warmAsync(e){await Promise.all([this.fr,this.fc,this.ic,this.ir].map(t=>e.compileAsync(t.scene,t.cam))),this.warm(e)}dispose(){for(let e of[this.fr,this.fc,this.ic,this.ir])e.dispose();for(let e of[this.a,this.b,this.r])e.dispose()}};export{h as n,_ as t};