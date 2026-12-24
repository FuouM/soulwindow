import{n as e}from"./scene-Ceg4NvNz.js";import{Ft as t,It as n}from"./three.core-xn72rMvi.js";import{n as r}from"./common-TM8wKvZD.js";import{a as i,i as a,m as o,p as s,r as c,u as l}from"./gl-okQCt6kw.js";import{a as u,r as d}from"./marks-Fws7UG1l.js";import{s as f,t as p}from"./type-ntSXTVii.js";import{B as m}from"./util-Dhhm2zbT.js";import{a as h,f as g,u as _}from"./lyrics-CubJYGBD.js";import{t as v}from"./jpeg-D4GV9Gmv.js";var y=`#000000`,b=`#ffffff`,x=`#ff0000`,S=`#ff00ff`,C=(e,t=1)=>{let n=Math.round(255*Math.max(0,Math.min(1,e)));return`rgba(${n},${n},${n},${t})`},w={bloom:0,halation:0,ca:0,vignette:0,grain:0},T=`GodSerif`,E=`GodSans`,D=`GodFraktur`,O=`GodGloss`,k=p.mono(400),A={fraktur:{label:`Fraktur`,asset:`unifraktur-maguntia`},pirata:{label:`Pirata One`,asset:`pirata-one`},fell:{label:`IM Fell English`,asset:`im-fell-english`}},j=`fraktur`,M=null;async function N(e,t){j=t;let n=new FontFace(O,`url(${e(A[t].asset)})`);document.fonts.add(await n.load()),M&&document.fonts.delete(M),M=n}var P=null;function F(e){return P??=(async()=>{let t=[new FontFace(T,`url(${e(`noto-serif-jp`)})`,{weight:`200 900`}),new FontFace(E,`url(${e(`noto-sans-jp`)})`,{weight:`100 900`}),new FontFace(D,`url(${e(`unifraktur-maguntia`)})`)];for(let e of t)document.fonts.add(await e.load());M||await N(e,j)})(),P}var I=(e,t,n=400)=>`${n} ${t}px "${e}"`;function L(e,t,n=[]){let r=[...n];for(let n of t){let t=h(e,n);r.push(t.start,...g(t).map(e=>e.start),..._(t).map(e=>e.start),...t.written.phrases.map(e=>e.start))}return[...new Set(r)].sort((e,t)=>e-t)}function R(e,t){let n=h(e,t),r=n.written.ghosts;return _(n).filter((e,t)=>!r.includes(t)).map(e=>e.start)}var z=[{id:`ohmygod`,text:`Oh my God`,start:6.76,end:7.47},{id:`gott1`,text:`Gott ist tot`,start:49.87,end:51.19},{id:`mygod1`,text:`My God`,start:54.28,end:54.98},{id:`mygod2`,text:`My God`,start:61.04,end:61.74},{id:`doyouknow`,text:`Do you know?`,start:109.26,end:109.97},{id:`gott2`,text:`Gott ist tot`,start:146.3,end:147.62},{id:`mygod3`,text:`My God`,start:150.72,end:151.42},{id:`mygod4`,text:`My God`,start:157.48,end:158.19}],B=e=>e>=4&&e<=36||e>=41&&e<=69;function V(e){let t=h(e,3),n=g(t),r=[n[n.length-2].start];for(let t of e.lines)B(t.i)&&r.push(_(t)[0].start);for(let e of z)e.id!==`ohmygod`&&r.push(e.start);return r.sort((e,t)=>e-t)}var H=e=>h(e,70).start-.4;function U(e,t,n){if(n>=H(t))return 0;let r=0;for(let t of e)t<=n&&r++;return r}var W=a-34,G=64,K=l-64;function q(e,t,n,r,i=`left`,a=y){e.font=f(k,12),e.textAlign=i,e.textBaseline=`middle`,e.fillStyle=a,e.fillText(t,n,r)}function J(e,t,n,r=``,i=``,a=y,o=!1){let s=`GEN ${String(t).padStart(2,`0`)}${r?` · ${r}`:``}`,c=`${i?`${i} · `:``}${n.toFixed(2)} s`;if(o){e.font=f(k,12);let t=e.measureText(s).width,n=e.measureText(c).width;e.fillStyle=b,e.fillRect(56,W-11,t+16,22),e.fillRect(K-n-8,W-11,n+16,22)}q(e,s,64,W,`left`,a),q(e,c,K,W,`right`,a)}function Y(e,t,n,r,i,a=T){e.save(),i===`hole`&&(e.globalCompositeOperation=`destination-out`),e.fillStyle=x,e.strokeStyle=x,e.lineWidth=r*.09,e.beginPath(),e.arc(t,n,r*.93,0,Math.PI*2),e.stroke(),e.font=I(a,r*1.15,700),e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`神`,t,n+r*.04),e.restore()}var X=`
uniform sampler2D src;
uniform float uGen;    // copies since the original (adds the loss of the era)
uniform float uSeed;   // ink boil, 12 fps
uniform float uGrainF; // grain field, 8 fps
uniform float uBleed;  // px of edge wander
uniform float uReg;    // px of misregistration of the red plate
uniform vec4 uP;       // free parameters of the era
const vec2 RES = vec2(1920.0, 1080.0);
// The page texture (a gpu Layer2D, premultiplied) is the canvas colour as it holds it, premultiplied, each sRGB byte
// decoded to linear, the right way up: logical px over RES is its uv. pageAt divides alpha in sRGB.
// The texture has one level, so level 0 is what texture() reads. But texture() takes derivatives, and D3D (Windows) then
// unrolls each loop and runs both sides of each branch around a tap, which makes the compile slow.
vec4 pageAt(vec2 lp) {
  vec4 c = textureLod(src, lp / RES, 0.0);
  if (c.a <= 0.0) return vec4(0.0);
  if (c.a >= 1.0) return c;
  return vec4(toLinear(toSRGB(c.rgb) / c.a), c.a);
}
// Second impressions (SurfaceOpts.imp, eras with imp only: IMP): the sheet prints again over itself, off register
// by uImpN.xy, inside uImpRect (logical px, origin bottom left), as canvas 'darken' does: a hole takes the copy, a
// hole in the copy keeps the page, else the darker of the two. Cut codes on the canvas: pure blue is a hole cut after
// the first impression, cyan a hole cut after the second (so the second impression closes the first cut a little).
uniform vec3 uImp0;
uniform vec3 uImp1;
uniform vec4 uImpRect;
#ifdef IMP
float cutOf(vec4 c) { return c.a > 0.5 && c.r < 0.5 && c.b > 0.5 ? (c.g > 0.5 ? 2.0 : 1.0) : 0.0; }
vec4 dk(vec4 a, vec4 b) {
  if (a.a < 0.5) return b;
  if (b.a < 0.5) return a;
  return vec4(min(a.rgb, b.rgb), 1.0);
}
// the sheet before any impression: a cut is still the paper under it
vec4 imp0(vec2 x) { vec4 c = pageAt(x); return cutOf(c) > 0.0 ? vec4(1.0) : c; }
// after the first impression and its cut
vec4 imp1(vec2 x) {
  if (cutOf(pageAt(x)) == 1.0) return vec4(0.0);
  return dk(imp0(x), imp0(x - uImp0.xy));
}
vec4 tapL(vec2 lp) {
  vec4 c = pageAt(lp);
  if (uImp0.z > 0.5 && lp.x >= uImpRect.x && lp.y >= uImpRect.y && lp.x <= uImpRect.z && lp.y <= uImpRect.w) {
    float cut = cutOf(c);
    if (uImp1.z < 0.5) c = cut > 0.0 ? vec4(0.0) : dk(imp0(lp), imp0(lp - uImp0.xy));
    else c = cut == 2.0 ? vec4(0.0) : dk(imp1(lp), imp1(lp - uImp1.xy));
  }
  return c;
}
#else
vec4 tapL(vec2 lp) { return pageAt(lp); }
#endif
float toneOf(vec4 c) { return c.a > 0.0 ? luma(toSRGB(c.rgb)) : 1.0; }
float redOf(vec4 c) { return smoothstep(0.05, 0.55, c.r - max(c.g, c.b)) * clamp(c.a, 0.0, 1.0); }
// colours are mixed in sRGB (as ink on paper looks), then turned linear once at the end
vec3 S(float r, float g, float b) { return vec3(r, g, b) / 255.0; }
vec3 RED() { return toSRGB(C_SIGNAL); }
// the red substrate as pigment
vec3 SUB(vec2 p) { return RED() * (0.92 + 0.08 * fbm(p * 0.004 + 2.0, 3)); }
// sparse 2 px specks, a new field 8 times a second
float GRAIN(vec2 p) { return step(0.9993, hash12(floor(p / 2.0) + uGrainF * 7.31)); }
// coverage contrast around p at radius r: 0 inside a flat area, up to 1 on an edge
float edgeAt(vec2 p, float r) {
  float t0 = toneOf(tapL(p));
  float e = 0.0;
  e = max(e, abs(toneOf(tapL(p + vec2(r, 0.0))) - t0));
  e = max(e, abs(toneOf(tapL(p - vec2(r, 0.0))) - t0));
  e = max(e, abs(toneOf(tapL(p + vec2(0.0, r))) - t0));
  e = max(e, abs(toneOf(tapL(p - vec2(0.0, r))) - t0));
  return e;
}
// the darkest tone within r (darks spread when a copy is made)
float minTone(vec2 p, float r) {
  float m = toneOf(tapL(p));
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    m = min(m, toneOf(tapL(p + r * vec2(cos(a), sin(a)))));
  }
  return m;
}
// 1 where every tap within r is a hole
float holeAt(vec2 p, float r) {
  float h = step(tapL(p).a, 0.5);
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398;
    h *= step(tapL(p + r * vec2(cos(a), sin(a))).a, 0.5);
  }
  return h;
}
`,Z=`
void main() {
  vec2 p = FRAG_PX;
  float s = uSeed;
  vec2 warp = vec2(fbm(p * 0.03 + vec2(s * 1.7, 3.1), 3), fbm(p * 0.03 + vec2(31.0, s * 1.3), 3)) * uBleed;
  fragColor = vec4(toLinear(clamp(surface(p, warp), 0.0, 1.0)), 1.0);
}`,ee=`#0000ff`,te=`#00ffff`;function ne(e,t){let n=!1;e.beforeFrame(()=>(n||(n=!0,t()),null))}var Q=new WeakMap;function $(e){let t=Q.get(e);if(!t){let n=new v;Q.set(e,t={jpeg:n,mid:o(l,a,{depthBuffer:!1}),ready:n.warmAsync(e)})}return t}var re=class o extends e{layer=new i(l,a,r,{gpu:!0,premultiplied:!0});surfaces=new Map;lastKey=NaN;lastOpts=null;cachedMarks=[];changes=null;continuousLive=!1;still=null;shown=-1;hasLive=!1;live(e,t){}react(e,t){return t.p}async init(){this.hasLive=this.live!==o.prototype.live,await F(this.ctx.asset)}async warm(e,t=!1){let n=this.ctx.renderer,r=e.map(e=>this.surfaceOf(e));await Promise.all(r.map(e=>n.compileAsync(e.scene,e.cam))),this.layer.upload();for(let e of r)e.u.src.value=this.layer.texture,e.warm(n);t&&await $(n).ready}surfaceOf(e){let r=this.surfaces.get(e.name);return r||(r=new c((e.imp?`#define IMP
`:``)+X+e.glsl+Z,{src:{value:null},uGen:{value:0},uSeed:{value:0},uGrainF:{value:0},uBleed:{value:1},uReg:{value:0},uP:{value:new n},uImp0:{value:new t},uImp1:{value:new t},uImpRect:{value:new n}}),this.surfaces.set(e.name,r)),r}render(e,t){let n=e.ft??e.t,i=this.continuousLive?Math.round(n*1e3):m(e.t,24);if(i!==this.lastKey||!this.lastOpts){this.lastKey=i;let t=n===e.t?e:{...e,t:n},a=this.changes,o=0;if(a)for(let e=0,t=a.length;e<t;){let r=e+t>>1;a[r]<=n?e=o=r+1:t=r}if(a&&o===this.shown&&this.lastOpts&&!this.hasLive)this.cachedMarks.length&&u(this.cachedMarks);else{let e=this.layer.ctx;if(!a||o!==this.shown||!this.lastOpts){this.shown=o;let n=d().length;if(this.layer.clear(),this.lastOpts=this.draw(e,t),this.cachedMarks=d().slice(n),a&&this.hasLive){if(!this.still){let{c:e}=s(this.layer.w,this.layer.h,r,{readback:!1});this.still=e,this.still.globalCompositeOperation=`copy`}this.still.drawImage(this.layer.canvas,0,0)}}else e.save(),e.setTransform(1,0,0,1,0,0),e.globalCompositeOperation=`copy`,e.drawImage(this.still.canvas,0,0),e.restore(),this.cachedMarks.length&&u(this.cachedMarks);a&&this.live(e,t),this.layer.upload()}}else this.cachedMarks.length&&u(this.cachedMarks);let o=this.lastOpts,c=this.surfaceOf(o.era),l=c.u;l.src.value=this.layer.texture,l.uGen.value=o.gen??0,l.uSeed.value=m(e.t,12)%997,l.uGrainF.value=m(e.t,8)%997,l.uBleed.value=o.bleed??o.era.bleed,l.uReg.value=o.reg??0,l.uP.value.fromArray(this.react(e,o)??[0,0,0,0]);let[f,p]=o.imp??[];if(f&&!o.era.imp)throw Error(`page: the ${o.era.name} era has no impressions (EraDef.imp)`);l.uImp0.value.set(f?.[0]??0,-(f?.[1]??0),+!!f),l.uImp1.value.set(p?.[0]??0,-(p?.[1]??0),+!!p);let h=o.impRect??[0,0,1920,1080];l.uImpRect.value.set(h[0],a-h[3],h[2],a-h[1]);let g=this.ctx.renderer;if(o.jpeg){let{mid:e,jpeg:n}=$(g);c.render(g,e),n.render(g,e.texture,t,o.jpeg)}else c.render(g,t);return w}dispose(){this.layer.dispose();for(let e of this.surfaces.values())e.dispose()}};export{R as A,H as C,Y as D,q as E,N as O,U as S,F as T,W as _,O as a,V as b,k as c,re as d,x as f,K as g,G as h,D as i,C as j,J as k,b as l,T as m,te as n,A as o,E as p,S as r,y as s,ee as t,w as u,z as v,ne as w,I as x,L as y};