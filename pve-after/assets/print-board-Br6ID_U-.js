import{n as e}from"./scene-Ceg4NvNz.js";import{a as t,f as n,m as r,r as i}from"./gl-okQCt6kw.js";import{Ft as a}from"./three.core-xn72rMvi.js";import{n as o}from"./post-CeXCAqwe.js";import{n as s}from"./palette-BZyMhlzY.js";import{s as c,t as l}from"./type-ntSXTVii.js";import{h as u}from"./util-Dhhm2zbT.js";import{n as d}from"./print-BzwvM2cm.js";var f={black:u(`#28262c`),blue:u(`#3255a4`),teal:u(`#00838a`),green:u(`#00a95c`),yellow:u(`#ffe800`),orange:u(`#ff6c2f`),red:u(`#f15060`),pink:u(`#ff48b0`)},p=[.262,1.309,0,.785],m=[[.8,-.6],[-.7,.7],[.25,.95],[-.2,-.3]],h=[1,1,1],g=.012,_=e=>`
#define N ${e}
uniform sampler2D src;
uniform vec3 uInk[N];
uniform vec3 uDen[N];    // -log(ink)
uniform vec3 uFit[N];    // uDen over its squared length
uniform vec3 uPlace[N];  // the offset (px), the angle
uniform vec3 uPaper, uWhite;
uniform float uCell, uSeed, uBleed, uWear, uAmount;
${d}
// how much of each ink makes colour c: the best fit of the sum of their densities, each from 0 to 1
void separate(vec3 c, out float a[N]) {
  vec3 r = -log(clamp(c, ${g}, 1.0));
  for (int i = 0; i < N; i++) a[i] = 0.0;
  // (one ink is exact after one round)
  for (int k = 0; k < (N > 1 ? 10 : 1); k++) for (int i = 0; i < N; i++) {
    float b = clamp(a[i] + dot(r, uFit[i]), 0.0, 1.0);
    r -= (b - a[i]) * uDen[i];
    a[i] = b;
  }
}
// the part of the paper that the dots cover for an ink at strength a, so that ink and open paper together are as light as
// a flat tint of it
float dotArea(float a, float ink) { return (1.0 - pow(ink, a)) / (1.0 - ink); }
// the threshold of screenAt under which the part c of the sheet lies
float level(float c, float soft) {
  float v = 2.0 * c - 1.0;
  float t = 0.5 + v * (0.20534 + 0.32171 * abs(v) - 0.02868 * v * v);
  // the soft edge must not touch bare paper or a solid: push only the two ends out
  float e = v * v * v;
  return t + soft * e * e * v;
}
void main() {
  vec2 px = FRAG_PX, size = vec2(1920.0, 1080.0);
  vec2 wob = printWander(px, uSeed, uBleed) * step(0.001, uBleed);
  // the edge of a dot is one device px wide
  float soft = min(0.8 / (uCell * PX_SCALE), 0.25);
  vec3 col = uPaper * (1.0 - uWear * (0.03 - 0.03 * fbm(px * 0.013 + 4.0, 2) + 0.03 * hash12(floor(px))));
  float a[N];
  for (int i = 0; i < N; i++) {
    separate(texture(src, (px + wob - uPlace[i].xy) / size).rgb / uWhite, a);
    float id = float(i), c = dotArea(a[i], max(luma(uInk[i]), 0.004));
    float cov = smoothstep(-soft, soft, level(c, soft) - screenAt(px - uPlace[i].xy, uCell, uPlace[i].z));
    // the ink of a drum is uneven: it thins in patches, and single grains stay open
    float mott = 0.5 + 0.5 * fbm(px * 0.012 + id * 7.3, 3);
    cov *= 1.0 - uWear * 0.22 * mott;
    cov *= 1.0 - uWear * step(1.0 - 0.05 * mott, hash12(floor(px / 1.5) + id * 41.7 + uSeed));
    col *= mix(vec3(1.0), uInk[i], cov);
  }
  fragColor = vec4(uAmount < 1.0 ? mix(texture(src, vUv).rgb, col, uAmount) : col, 1.0);
}`,v=class{pass;inks;constructor(e){let t=e.inks.length;if(t<1||t>4)throw Error(`PrintPass: ${t} inks. It takes 1 to 4`);let n=e.inks.map(e=>new a(...e.color.map(e=>-Math.log(Math.min(.999,Math.max(g,e))))));this.pass=new i(_(t),{src:{value:null},uInk:{value:e.inks.map(e=>new a(...e.color))},uDen:{value:n},uFit:{value:n.map(e=>e.clone().divideScalar(e.lengthSq()))},uPlace:{value:e.inks.map(()=>new a)},uPaper:{value:new a(...e.paper??u(`#f4efe2`))},uWhite:{value:new a(1,1,1)},uCell:{value:7},uSeed:{value:0},uBleed:{value:1},uWear:{value:1},uAmount:{value:1}}),this.inks=e.inks}warm(e){this.pass.warm(e)}render(e,t,n,r,i={}){let a=this.pass.u,o=i.register??2;a.src.value=t,this.inks.forEach((e,t)=>{let[n,r]=e.off??m[t];a.uPlace.value[t].set(n*o,r*o,e.angle??p[t])}),a.uWhite.value.set(...i.white??h),a.uCell.value=i.cell??7,a.uSeed.value=Math.floor(r*(i.boil??12)+1e-4)%97,a.uBleed.value=i.bleed??1,a.uWear.value=i.wear??1,a.uAmount.value=i.amount??1,this.pass.render(e,n)}dispose(){this.pass.dispose()}},y=`#e8e4da`,b=[`#ff3b30`,`#ff9500`,`#ffd60a`,`#34c759`,`#32ade6`,`#5856d6`,`#af52de`,`#8a5a34`,`#ffffff`,`#000000`],x=class extends e{layer=new t;rt=r();prints=[];init(){let e=(e,t={})=>({p:new v({inks:e.map(e=>({color:f[e]}))}),look:{white:u(y),...t}});this.prints=[e([`pink`,`yellow`,`blue`,`black`]),e([`red`,`teal`]),e([`blue`]),e([`black`],{cell:14,register:0,bleed:0,wear:0})];let t=this.layer.ctx;t.fillStyle=y,t.fillRect(0,0,1920,1080);let n=(e,n,r)=>{let i=t.createLinearGradient(80,0,1840,0);r.forEach((e,t)=>i.addColorStop(t/(r.length-1),e)),t.fillStyle=i,t.fillRect(80,e,1760,n)};n(60,120,[`#000`,`#fff`]),n(200,120,[`#f00`,`#ff0`,`#0f0`,`#0ff`,`#00f`,`#f0f`,`#f00`]),b.forEach((e,n)=>{t.fillStyle=e,t.fillRect(80+n*176,340,166,150)}),t.fillStyle=`#111`,t.font=c(l.archivo(100,700),150),t.fillText(`SARDINE`,80,680),t.font=c(l.serif(600),44),t.fillText(`Last service from platform 8, every night but Sunday`,84,770);let r=t.createRadialGradient(1480,640,20,1560,740,250);r.addColorStop(0,`#ffe9c9`),r.addColorStop(.45,`#ff7a45`),r.addColorStop(1,`#2b1a55`),t.fillStyle=r,t.beginPath(),t.arc(1560,760,240,0,7),t.fill()}render(e,t){let{renderer:r,comp:i}=this.ctx,a=Math.round(e.lt*5)-1,c=a<0?t:this.rt;n(r,c,s.ink),i.draw(r,this.layer.upload(),c);let l=this.prints[Math.min(a,3)];return l?.p.render(r,this.rt.texture,t,e.t,l.look),o}dispose(){this.layer.dispose(),this.rt.dispose();for(let e of this.prints)e.p.dispose()}};export{x as default};