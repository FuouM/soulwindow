import{n as e}from"./scene-Ceg4NvNz.js";import{Ft as t,It as n,Pt as r}from"./three.core-xn72rMvi.js";import{a as i,i as a,m as o,r as s,u as c}from"./gl-okQCt6kw.js";import{t as l}from"./post-CeXCAqwe.js";import{t as u}from"./leftturn-CZOUuY_W.js";import{o as d}from"./lyrics-CubJYGBD.js";import{d as f,l as p,s as m,t as h,u as g}from"./type-ntSXTVii.js";import{o as _,t as v}from"./stroke-BdvR5PzK.js";import{S as y,c as b,d as x,i as S,j as C,k as w,n as T,p as E,y as D}from"./util-Dhhm2zbT.js";import{r as O,t as k}from"./pdoom-QN7T-vVN.js";var A=(e=1)=>`rgba(255,0,0,${e})`,j=(e=1)=>`rgba(0,255,0,${e})`,M=(e=1)=>`rgba(0,0,255,${e})`,N={x:0,y:0},P={x:0,y:1500},F={x:0,y:3e3},I=-625,L={slideK:1.25,wake:.5,wakeLen:700},R=`
uniform sampler2D inkTex;
uniform vec3 camA; uniform vec3 camB;     // screen px (y down) -> page px
uniform vec2 blurV;                        // motion blur (screen px)
uniform vec4 st0; uniform vec4 st0b;       // stamp 0: centre.xy, half.xy | angle, strength, seed, -
uniform vec4 st1; uniform vec4 st1b;
uniform float zoom;
uniform float sheetTop;                    // page y of the appendix sheet's top edge (in the hand-off only)

float fibres(vec2 p, float cs) {
  float acc = 0.0;
  vec2 cell = floor(p / cs);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 c = cell + vec2(float(i), float(j));
    vec2 h = hash22(c);
    vec2 o = (c + h) * cs;
    float a = hash12(c + 7.1) * TAU;
    float L = cs * (0.3 + 1.1 * hash12(c + 3.3));
    vec2 d = vec2(cos(a), sin(a));
    float dist = sdSegment(p, o - d * L * 0.5, o + d * L * 0.5);
    float s = hash12(c + 9.9) - 0.5;
    acc += s * (1.0 - smoothstep(0.25, 0.9 + 0.4 / zoom, dist));
  }
  return acc;
}

float stampMask(vec2 p, vec4 s, vec4 sb) {
  if (sb.y <= 0.0) return 0.0;
  vec2 q = rot2(-sb.x) * (p - s.xy);
  vec2 d = abs(q) - s.zw;
  return (d.x < 0.0 && d.y < 0.0) ? 1.0 : 0.0;
}
// rubber-stamp ink: voids, mottling, heavier near shape edges
float stampInk(vec2 p, float cov, float edge, float seed, float strength) {
  float n = snoise(p * 0.07 + seed) * 0.45 + snoise(p * 0.23 + seed * 2.0) * 0.35 + snoise(p * 0.9 - seed) * 0.2;
  float press = smoothstep(-0.9, 0.3, snoise(p * 0.0045 + seed * 3.0));
  float voids = smoothstep(-0.58, -0.36, n + (strength - 1.0) * 0.8 + 0.25 * press);
  float mott = 0.72 + 0.28 * press;
  return sat(cov * voids * mott * 1.25 + edge * 0.5);
}

vec4 inkAt(vec2 uv) {
  return texture(inkTex, uv);
}

void main() {
  vec2 sp = vec2(vUv.x * 1920.0, (1.0 - vUv.y) * 1080.0);
  vec2 pp = vec2(dot(camA, vec3(sp, 1.0)), dot(camB, vec3(sp, 1.0)));

  // ---- paper
  float cloud = fbm(pp * 0.0021, 4);
  float mid = snoise(pp * 0.018);
  float fib = fibres(pp, 22.0) + 0.6 * fibres(pp * 1.7 + 31.0, 22.0);
  float speck = step(0.99965, hash12(floor(pp * 0.5)));
  vec3 paper = C_BONE * (0.975 + 0.028 * cloud + 0.008 * mid + 0.05 * fib);
  paper *= 1.0 - speck * 0.35;
  // gentle raking light across the sheet
  paper *= 0.97 + 0.03 * (1.0 - vUv.y * 0.6 - vUv.x * 0.4);

  // ---- inks (with optional motion blur along blurV)
  vec4 ink = vec4(0.0);
  float bl = length(blurV);
  if (bl > 1.0) {
    const int N = 32;
    float j = hash12(sp) ;
    for (int i = 0; i < N; i++) {
      float k = (float(i) + j) / float(N) - 0.5;
      ink += inkAt(vUv + vec2(blurV.x, -blurV.y) * k / vec2(1920.0, 1080.0));
    }
    ink /= float(N);
  } else ink = inkAt(vUv);

  float sm0 = stampMask(pp, st0, st0b), sm1 = stampMask(pp, st1, st1b);
  // edge estimate for stamps (coverage minus local blur)
  float edgeB = 0.0, edgeG = 0.0;
  if (sm0 + sm1 > 0.0) {
    vec2 px = vec2(3.0) / vec2(1920.0, 1080.0);
    vec4 blur4 = (inkAt(vUv + vec2(px.x, 0.0)) + inkAt(vUv - vec2(px.x, 0.0)) + inkAt(vUv + vec2(0.0, px.y)) + inkAt(vUv - vec2(0.0, px.y))) * 0.25;
    edgeB = sat((ink.b - blur4.b) * 2.0);
    edgeG = sat((ink.g - blur4.g) * 2.0);
  }
  float dType = ink.r * (0.86 + 0.14 * smoothstep(-0.5, 0.6, snoise(pp * 0.35))) * (1.0 - 0.18 * sat(fib * 4.0));
  float dPrint = ink.g;
  float dOr = ink.b * (0.92 + 0.08 * snoise(pp * 0.25));
  if (sm0 > 0.0) dOr = stampInk(pp, ink.b, edgeB, st0b.z, st0b.y);
  if (sm1 > 0.0) dPrint = stampInk(pp, ink.g, edgeG, st1b.z, st1b.y) * 0.92;

  // Beer-Lambert overprint: transmission^density
  vec3 col = paper;
  vec3 tOr = clamp(C_SIGNAL / C_BONE, 0.004, 1.0);
  vec3 tInk = clamp(C_INK / C_BONE * 1.25, 0.004, 1.0);
  vec3 tType = clamp(vec3(0.03, 0.028, 0.03) / C_BONE, 0.004, 1.0);
  col *= pow(tOr, vec3(sat(dOr)));
  col *= pow(tInk, vec3(sat(dPrint)));
  col *= pow(tType, vec3(sat(dType)));

  // binder punch holes: see-through to the dark desk, with a lit lower rim
  {
    float hd = min(length(pp - vec2(-770.0, -250.0)), length(pp - vec2(-770.0, 250.0))) - 17.0;
    float w = max(fwidth(hd), 1e-3);
    float inside = 1.0 - smoothstep(-w, w, hd);
    col = mix(col, C_INK * 0.6, inside);
    col *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 6.0, hd)) * (1.0 - inside);
  }
  // slight vignette on the sheet
  vec2 dc = vUv - 0.5;
  col *= 1.0 - 0.16 * pow(length(dc * vec2(1.0, 0.85)) * 1.5, 2.6);
  // in the hand-off the appendix is a sheet of its own, lying on the next plate's drawing: its top edge was
  // torn off at the perforation (the bridges between the slots stand proud) and slides into view in the chase
  float sheet = 1.0;
  if (sheetTop > -1e8) {
    float f = fract((pp.x + 1400.0) / 18.0);
    float edge = sheetTop - 2.2 * smoothstep(0.42, 0.5, f) * smoothstep(1.0, 0.92, f) - 0.5 * snoise(vec2(pp.x * 0.35, 4.0));
    float w = 0.7 / (zoom * PX_SCALE);
    sheet = smoothstep(edge - w, edge + w, pp.y);
  }
  fragColor = vec4(col, sheet);
}`,z=`
uniform sampler2D page;
uniform float on;          // 0: the page as it is (opaque); 1: the hand-off, composited over the next plate
uniform float lineX;       // screen x of the next plate's critical path, where its spark runs
uniform float slide;       // how far the page has slid down the screen in the chase (px)
uniform float front;       // the burn front, in page coordinates (screen y before the slide)
uniform vec2 spark;        // the spark head on screen
uniform float open;        // the halves' swing (rad) once the page is in two
uniform float wake;        // their lift behind the spark while the page still holds (rad)
uniform float wakeLen;     // over what length behind it (px)
uniform float glow;        // its light through the page, faded in from the start of the hand-off (0..1)
uniform float flare;       // the flash of light as it flares up through the page (0..1)
uniform float time;

const float CAMD = 2200.0;   // camera distance (px): the halves' perspective as they swing up
const float HINGE = 1250.0;  // the sheet's outer edges, off frame: each half swings about its own

// One half of the page (side -1: left, 1: right) seen at screen px sp: colour + coverage.
vec4 pageHalf(vec2 sp, float side) {
  // the half is a plane hinged on the vertical through h, swung up toward the camera by th (which grows
  // behind the spark while the page holds together): find the page point under this pixel
  float h = lineX + side * HINGE;
  float yf = sp.y, u = 0.0, th = 0.0, z = 0.0;
  for (int i = 0; i < 5; i++) {
    th = open + wake * smoothstep(0.0, wakeLen, yf - slide - front);
    float den = side * CAMD * cos(th) - (sp.x - 960.0) * sin(th);
    u = CAMD * (h - sp.x) / den;
    z = u * sin(th);
    yf = 540.0 + (sp.y - 540.0) * (CAMD - z) / CAMD;
  }
  float xf = h - side * u;
  if (u < 0.0 || z > CAMD * 0.85 || side * (xf - lineX) < 0.0) return vec4(0.0);
  vec4 pg = texture(page, vec2(xf / 1920.0, 1.0 - yf / 1080.0));
  vec2 q = vec2(xf, yf - slide);           // page coordinates
  float r = abs(xf - lineX), dist = q.y - front, back = max(dist, 0.0);

  // the burnt gap: a pointed tip at the spark, burning back behind it, ragged
  float rag = 1.5 * snoise(vec2(q.y * 0.045, side * 3.1)) + 0.7 * snoise(vec2(q.y * 0.21, side * 7.3));
  // (less a px, so that ahead of the tip, where it is 0, the page is whole)
  float hw = dist < 0.0 ? 5.0 * sqrt(max(0.0, 1.0 - dist * dist / 81.0)) : 5.0 + 11.0 * (1.0 - exp(-back / 180.0));
  hw += rag * smoothstep(0.0, 50.0, back) * (1.0 + back / 400.0) - 1.0;
  float e = r - hw;                         // px into the paper from the burnt edge
  float cover = smoothstep(-0.7 / PX_SCALE, 0.7 / PX_SCALE, e) * pg.a;
  if (cover <= 0.0) return vec4(0.0);
  vec3 col = pg.rgb;

  // the edge cools behind the spark, like the trail it rides
  float heat = exp(-back / 300.0) * smoothstep(-12.0, 0.0, dist);
  // scorch: browned paper, wider further back, and a bow wave just ahead of the tip
  float sw = 5.0 + 18.0 * (1.0 - exp(-back / 260.0));
  float sc = exp(-max(e, 0.0) / sw) * smoothstep(-30.0, 5.0, dist);
  sc = max(sc, exp(-r / 12.0) * exp(min(dist, 0.0) / 20.0));
  col *= mix(vec3(1.0), vec3(0.58, 0.40, 0.27), sat(sc) * 0.95);
  // char: a crumbly black band along the edge
  float cw = 1.6 + 3.4 * (1.0 - exp(-back / 220.0));
  float ch = (1.0 - smoothstep(0.0, cw, e + 0.8 * snoise(vec2(q.y * 0.6, side * 5.0)))) * smoothstep(-9.0, -3.0, dist);
  col = mix(col, C_INK * 0.4, ch);
  // the glowing rim: white-hot at the tip, signal, blood, out
  float rim = exp(-max(e, 0.0) / 1.2);
  float flick = 0.6 + 0.4 * snoise(vec2(q.y * 0.07 + side * 11.0, time * 6.0));
  vec3 rc = mix(C_BLOOD * 0.8, C_SIGNAL * 1.6, smoothstep(0.05, 0.4, heat));
  rc = mix(rc, C_EMBER * 3.2, smoothstep(0.6, 1.0, heat));
  col += rc * rim * smoothstep(0.02, 0.12, heat) * flick;

  // the spark's light: through the paper while it is still underneath (the ink stops it), on the paper
  // around the hole
  float d = length(sp - spark);
  float ahead = smoothstep(-2.0, -30.0, dist);
  float clear = sat(luma(pg.rgb) / luma(C_BONE)) * (1.0 - ch);
  float fl = 1.0 + 1.5 * flare;
  col += C_SIGNAL * (0.9 * exp(-d / 80.0) + 0.3 * exp(-d / (260.0 * fl))) * fl * ahead * clear * glow;
  col *= 1.0 + C_EMBER * (1.4 * exp(-d / 30.0) + 0.25 * exp(-d / (120.0 * fl))) * fl * (1.0 - ahead);

  // the half turns away from the raking light (from the upper left) as it swings up
  col *= clamp(mix(1.0, cos(th) - 0.5 * side * sin(th), 0.85), 0.15, 1.2);
  return vec4(col, cover);
}

void main() {
  vec2 sp = vec2(vUv.x * 1920.0, (1.0 - vUv.y) * 1080.0);
  if (on < 0.5) { fragColor = vec4(texture(page, vUv).rgb, 1.0); return; }
  vec4 a = pageHalf(sp, -1.0), b = pageHalf(sp, 1.0);
  float al = a.a + b.a;
  fragColor = vec4((a.rgb * a.a + b.rgb * b.a) / max(al, 1e-4), sat(al));
}`;function B(e,t=0,n=0){let r=Math.cos(e.r)*e.z,i=Math.sin(e.r)*e.z,o=r,s=i,l=-i,u=r;return{a:o,b:s,c:l,d:u,e:c/2+t-(o*e.x+l*e.y),f:a/2+n-(s*e.x+u*e.y)}}function V(e){let t=e.a*e.d-e.b*e.c,n=e.d/t,r=-e.b/t,i=-e.c/t,a=e.a/t;return{a:n,b:r,c:i,d:a,e:-(n*e.e+i*e.f),f:-(r*e.e+a*e.f)}}var H=(e,t,n)=>({x:e.a*t+e.c*n+e.e,y:e.b*t+e.d*n+e.f}),U=(e,t,n)=>({x:D(e.x,t.x,n),y:D(e.y,t.y,n),z:Math.exp(D(Math.log(e.z),Math.log(t.z),n)),r:D(e.r,t.r,n)}),W=class extends e{ink=new i;pageRT=o();paper=new s(R,{inkTex:{value:null},camA:{value:new t},camB:{value:new t},blurV:{value:new r},zoom:{value:1},st0:{value:new n},st0b:{value:new n},st1:{value:new n},st1b:{value:new n},sheetTop:{value:-1e9}});burnPass=new s(z,{page:{value:null},on:{value:0},lineX:{value:c/2},slide:{value:0},front:{value:1e4},spark:{value:new r},open:{value:0},wake:{value:0},wakeLen:{value:1},glow:{value:0},flare:{value:0},time:{value:0}},{blending:1,transparent:!0});pdoom;next;L1;L2;L3;wEnough;wWe;wReck;wFwd;wMLP;wBack;wRep;wNow;wVon;wNeu;wObs;syl=[];beatLen=.4645;T0=0;tCR=0;tStamp=0;tSig=0;tFiled=0;tWhipB=0;tFwd=0;tBack0=0;tBack1=0;tRep0=0;tRep1=0;tNow=0;tReveal=0;tPunch=0;tObs=0;tStrike2=0;tEnd=0;tGlow=0;tBurst=0;tFree=0;qTop=0;findings=[];conclusion=[];pdoomField=[];pdoomSize=38;typeSize=50;sig;obsHand;obsCharTimes=[];layers=[];async init(){let{lyrics:e,audio:t}=this.ctx;this.pdoom=new k(e),this.ink.texture.colorSpace=``;let n=(e,t,n=0)=>e.words.slice(n).find(e=>d(e.w).startsWith(d(t)))??e.words[Math.min(n,e.words.length-1)];this.L1=e.get(`safe enough`),this.L2=e.get(`Forward MLP`),this.L3=e.get(`Neumann`),this.wEnough=n(this.L1,`enough`),this.wWe=n(this.L1,`we`,4),this.wReck=n(this.L1,`reckon`),this.wFwd=n(this.L2,`forward`),this.wMLP=n(this.L2,`mlp`),this.wBack=n(this.L2,`backward`),this.wRep=n(this.L2,`repeat`),this.wNow=this.L3.words[0],this.wVon=n(this.L3,`von`),this.wNeu=n(this.L3,`neumann`),this.wObs=n(this.L3,`obsolete`);let r=this.wMLP;this.syl=r.syl&&r.syl.length===3?r.syl.map(e=>[e[0],e[1]]):[0,1,2].map(e=>[D(r.start,r.end,e/3),D(r.start,r.end,(e+1)/3)]);let i=t,a=Math.floor(i.beatAt(this.ctx.start));this.beatLen=i.timeOfBeat(a+1)-i.timeOfBeat(a);let o=e=>i.downbeats.find(t=>t>=e-.001)??e,s=e=>i.timeOfBeat(Math.round(i.beatAt(e)));this.T0=this.ctx.start,this.tEnd=this.ctx.end,this.tCR=this.wWe.start-.03,this.tStamp=this.wReck.start,this.tFwd=this.wFwd.start,this.tFiled=o(this.tStamp+1.4),this.tFiled>this.tFwd-.7&&(this.tFiled=this.tStamp+1.6),this.tSig=s(D(this.tStamp,this.tFiled,.5)),(this.tSig<this.tStamp+.4||this.tSig>this.tFiled-.5)&&(this.tSig=D(this.tStamp,this.tFiled,.5)),this.tWhipB=this.tFwd-Math.min(.46,this.beatLen),this.tBack0=this.wBack.start,this.tBack1=this.wBack.end,this.tRep0=this.wRep.start,this.tRep1=Math.max(this.wRep.end,this.tRep0+.45),this.tNow=Math.min(this.wNow.start,this.L3.start),this.tObs=this.wObs.start,this.tStrike2=this.tObs+Math.min(.22,this.beatLen*.5),this.tReveal=i.downbeats.find(e=>e>this.wVon.end-.15&&e<this.tObs-.6)??D(this.wNeu.start,this.tObs,.2),this.tPunch=s(D(this.tReveal,this.tObs,.5));let l=this.typeSize*.6,f=(e,t,n,r)=>{let i=[],a=t;return e.forEach((t,o)=>{let s=Array.from(t.w),c=Math.min(.07,(t.end-t.start)/Math.max(1,s.length));s.forEach((e,o)=>{let s=i.length+r*100;i.push({ch:e,t:t.start+o*c,x:a,y:n,dens:.8+.2*E(s,1),jx:(E(s,2)-.5)*1.6,jy:(E(s,3)-.5)*2.4,rot:(E(s,4)-.5)*.02}),a+=l}),o<e.length-1&&(a+=l)}),i},p=this.L1.words.indexOf(this.wWe);this.findings=f(this.L1.words.slice(0,p),N.x-520,N.y-118,1),this.conclusion=f(this.L1.words.slice(p),N.x-520,N.y+142,2);{let e=this.conclusion[this.conclusion.length-1]?.t??this.tStamp,t=Math.max(e+.14,this.tStamp+.3),n=O(this.pdoom.value(t)),r=S((this.tSig-.1-t)/Math.max(1,n.length),.035,.07),i=this.pdoomSize*.6;this.pdoomField=Array.from(n).map((e,n)=>{let a=300+n;return{ch:e,t:t+n*r,x:N.x+488+n*i,y:N.y+458,dens:.82+.18*E(a,1),jx:(E(a,2)-.5)*1.4,jy:(E(a,3)-.5)*2,rot:(E(a,4)-.5)*.02}})}this.sig=_(`We`,`script`,120),this.obsHand=_(`obsolete`,`hscript`,124,1);let m=e.get(`Gato`).words[0].start;this.next=new u({...this.ctx,id:`leftturn`,params:{},start:this.ctx.end,end:i.timeOfBeat(Math.floor(i.beatAt(m+.02)))}),this.next.embedded=!0,await this.next.init(),this.tBurst=this.next.T.burst,this.tGlow=this.tBurst-this.beatLen;let h=Math.min(this.wObs.end,this.tBurst-.12),g=this.obsHand.charRange.length;this.obsCharTimes=Array.from({length:g},(e,t)=>[D(this.tObs+.03,h,t/g),D(this.tObs+.03,h,(t+1)/g)]);let v=[4,6,6,3],y=[-600,-200,200,600];this.layers=v.map((e,t)=>({x:y[t],ys:Array.from({length:e},(t,n)=>(n-(e-1)/2)*78)}));let b=B(this.camAt(this.tGlow));this.qTop=H(b,H(V(b),c/2,0).x,F.y+I).y;let x=this.tBurst,C=this.tEnd;for(let e=0;e<30;e++){let e=(x+C)/2;this.frontAt(e)>this.qTop?x=e:C=e}this.tFree=C}frontAt(e){return this.next.sparkScreen(e).y-L.slideK*this.next.slide(e)}remapB(e){if(e<this.tRep0||e>=this.tNow)return{tr:e,loop:-1};let t=this.tBack0-.03,n=Math.max(this.tBack1+.06,this.tBack0+.4);if(e>=this.tRep1)return{tr:n,loop:3};let r=(this.tRep1-this.tRep0)/3,i=Math.min(2,Math.floor((e-this.tRep0)/r)),a=(e-this.tRep0-i*r)/r;return{tr:D(t,n,a),loop:i}}shake(e){let t=0;t+=30*C(e,this.tStamp,.07),t+=11*C(e,this.tFiled,.06),t+=14*C(e,this.tObs,.06)+9*C(e,this.tStrike2,.06);for(let n of this.syl)t+=5*C(e,n[0],.05);if(e>=this.tRep0&&e<this.tRep1+.2){let n=(this.tRep1-this.tRep0)/3;for(let r=0;r<3;r++)t+=9*C(e,this.tRep0+r*n,.04)}for(let n of this.findings)e>=n.t&&e<n.t+.1&&(t+=1.8*C(e,n.t,.025));for(let n of this.conclusion)e>=n.t&&e<n.t+.1&&(t+=1.8*C(e,n.t,.025));let n=x(e);return[t*(E(n,11)-.5)*2,t*(E(n,12)-.5)*2]}caretX(e,t){let n=e[0].x;for(let r of e){if(t<r.t)break;n=D(n,r.x+this.typeSize*.6,b.outCubic(w(t,r.t,r.t+.05)))}return n}cutBetween(e,t){return t>this.tRep0&&e<this.tRep1+.02||[this.tStamp,this.tNow,this.tRep0,this.tRep0+(this.tRep1-this.tRep0)/3,this.tRep0+2*(this.tRep1-this.tRep0)/3,this.tRep1].some(n=>n>e&&n<=t)}camAt(e){if(e<this.tStamp){let t=w(e,this.T0,this.T0+.6,b.outExpo),n=D(1.75,1.55,t),r=this.caretX(this.findings,e),i=this.caretX(this.conclusion,e),a=w(e,this.tCR,this.tCR+.17,b.inOutCubic),o=D(Math.max(r-200,N.x-330),Math.max(i-200,N.x-330),a),s=D(N.y-150,N.y+110,a);return{x:o-60*(1-t),y:s-190*(1-t),z:n,r:-.035-.025*(1-t)}}if(e<this.tWhipB){let t={x:N.x+40,y:N.y+12,z:D(.95,.985,w(e,this.tStamp,this.tSig,b.linear)),r:-.014},n={x:N.x-250,y:N.y+250,z:D(1.42,1.5,w(e,this.tSig,this.tFiled,b.linear)),r:-.03},r={x:N.x+70,y:N.y+2,z:D(.9,.93,w(e,this.tFiled,this.tWhipB,b.linear)),r:.01},i=U(t,n,w(e,this.tSig-.04,this.tSig+.26,b.outExpo));return i=U(i,r,w(e,this.tFiled-.2,this.tFiled,b.inOutCubic)),i}return e<this.tFwd?U(this.camAt(this.tWhipB-1e-4),this.camB(this.tFwd),w(e,this.tWhipB,this.tFwd,b.inOutExpo)):e<this.tNow?this.camB(this.remapB(e).tr):this.camC(e)}camB(e){let t=this.syl,n=n=>w(e,t[n][0]-.02,t[n][0]+.2,b.outExpo),r=[{x:-420,y:-60,z:1.42,r:.02},{x:-250,y:-30,z:1.25,r:.01},{x:-60,y:-10,z:1.12,r:-.004},{x:-110,y:5,z:.99,r:.006}],i=r[0];i={...i,z:i.z*(1-.04*w(e,this.tFwd,t[0][0],b.linear))};for(let e=0;e<3;e++)i=U(i,r[e+1],n(e));let a=w(e,this.tBack0-.03,this.tBack1+.05,b.inOutCubic);return a>0&&(i=U(i,U({x:90,y:20,z:1.06,r:-.02},{x:-170,y:20,z:1.01,r:-.03},a),w(e,this.tBack0-.03,this.tBack0+.12,b.outCubic))),{x:P.x+i.x,y:P.y+i.y,z:i.z,r:i.r}}camC(e){let t=w(e,this.tReveal-.04,this.tReveal+.34,b.outExpo),n=U({x:F.x-460+260*w(e,this.tNow,this.tReveal,b.linear),y:F.y-370,z:1.7,r:-.025},{x:F.x-10,y:F.y-40,z:.9,r:.01},t),r={x:F.x+10,y:F.y-20,z:.99,r:-.004};return n=U(n,r,w(e,this.tPunch-.03,this.tPunch+.25,b.outExpo)),n.z*=1+.031*S(Math.min(e,this.tGlow)-this.tPunch,0,2),n.z*=1+.04*C(e,this.tObs,.08)+.03*C(e,this.tStrike2,.08),n}render(e,t){let{renderer:n}=this.ctx,r=e.t,i=r>=this.tGlow,o=i?this.next.render(e,t)??{}:{},s=this.camAt(r);s.z*=1+.05*C(r,this.tStamp,.09)+.018*C(r,this.tFiled,.07);let[l,u]=this.shake(r),d=B(s,l,u),f=i?L.slideK*this.next.slide(r):0;d.f+=f;let p=V(d),m=[0,0],h=1/60;if(!i&&!this.cutBetween(r-h,r)){let e=B(this.camAt(r-h)),t=H(p,c/2+l,a/2+u),n=H(e,t.x,t.y),i=n.x-c/2,o=n.y-a/2,s=Math.hypot(i,o),d=s>40?Math.min(1,(s-40)/30)*Math.min(170,s*.5)/s:0;m=[i*d,o*d]}let g=this.ink;g.clear(`#000`);let _=g.ctx;_.globalCompositeOperation=`lighter`,_.setTransform(d.a,d.b,d.c,d.d,d.e,d.f);let v=this.viewRect(p);if(v.y0<N.y+800&&v.y1>N.y-800&&this.drawForm(_,r),v.y0<N.y+800&&v.y1>N.y+700&&this.drawPerforation(_,N.y+760),!i&&v.y0<P.y+800&&v.y1>P.y-800){let e=this.remapB(r);this.drawAnnex(_,e.tr,r,e.loop)}!i&&v.y0<P.y+800&&v.y1>P.y+700&&this.drawPerforation(_,P.y+760),v.y0<F.y+800&&v.y1>F.y-800&&this.drawAppendix(_,r),_.setTransform(1,0,0,1,0,0),_.globalCompositeOperation=`source-over`;let y=this.paper.u;y.inkTex.value=g.upload(),y.camA.value.set(p.a,p.c,p.e),y.camB.value.set(p.b,p.d,p.f),y.blurV.value.set(m[0],m[1]),y.zoom.value=s.z,y.sheetTop.value=i?F.y+I:-1e9;let S=this.stampSafe(r),T=this.stampFiled(r);y.st0.value.set(S.x,S.y,S.hw*1.12,S.hh*1.12),y.st0b.value.set(S.rot,S.on?S.strength:0,3.7,0),y.st1.value.set(T.x,T.y,T.hw*1.12,T.hh*1.12),y.st1b.value.set(T.rot,+!!T.on,9.1,0),this.paper.render(n,this.pageRT);let D=this.burnPass.u;if(D.page.value=this.pageRT.texture,D.on.value=+!!i,i){let e=this.next.sparkScreen(r);D.lineX.value=e.x,D.slide.value=f,D.front.value=e.y-f,D.spark.value.set(e.x,e.y),D.open.value=1.35*b.inQuad(w(r,this.tFree,this.tEnd-.01)),D.wake.value=L.wake,D.wakeLen.value=L.wakeLen,D.glow.value=w(r,this.tGlow,this.tGlow+.25,b.inQuad),D.flare.value=C(r,this.tBurst,.07),D.time.value=r}this.burnPass.render(n,t);let O={hud:1,paper:1,bloom:.2,bloomThreshold:1.8,halation:.04,vignette:.18,grain:.045,ca:.5};if(!i)return O;this.next.renderSpark(t,r);let k=w(r,this.tFree-.05,this.tEnd-.03,b.inOutQuad),A=G(O,o,k),j=(6*C(r,this.tBurst,.05)+5*C(r,this.tFree,.05))*(1-k),M=x(r);return A.shake=[A.shake[0]+j*(E(M,21)-.5)*2,A.shake[1]+j*(E(M,22)-.5)*2],A}viewRect(e){let t=[[0,0],[c,0],[0,a],[c,a]].map(([t,n])=>H(e,t,n));return{x0:Math.min(...t.map(e=>e.x)),x1:Math.max(...t.map(e=>e.x)),y0:Math.min(...t.map(e=>e.y)),y1:Math.max(...t.map(e=>e.y))}}stampSafe(e){let t=e>=this.tStamp,n=w(e,this.tStamp,this.tStamp+.05,b.outQuad);return{x:N.x+385,y:N.y+262,hw:330,hh:122,rot:-.12,on:t,strength:1+.5*(1-n),scale:D(1.07,1,n)}}stampFiled(e){let t=w(e,this.tFiled,this.tFiled+.05,b.outQuad);return{x:N.x+520,y:N.y-330,hw:190,hh:66,rot:.085,on:e>=this.tFiled,scale:D(1.06,1,t)}}drawForm(e,t){let n=N.x-700,r=N.x+700,i=N.y-470;e.save(),e.textBaseline=`alphabetic`;for(let t of[N.y-250,N.y+250])e.strokeStyle=j(.18),e.lineWidth=1,e.beginPath(),e.arc(n-70,t,27,0,T),e.stroke();e.fillStyle=j(1),e.fillRect(n,i,r-n,92),e.globalCompositeOperation=`difference`,e.fillStyle=j(1),e.font=m(h.archivo(125,900),58),e.fillText(`FORM 7-B`,n+26,i+68),e.font=m(h.mono(600),19),e.letterSpacing=`4px`,e.fillText(`SAFETY EVALUATION OF A FRONTIER SYSTEM`,n+470,i+42),e.font=m(h.mono(400),15),e.letterSpacing=`3px`,e.fillText(`ABRIDGED EDITION  ·  PLEASE TYPE OR PRINT CLEARLY`,n+470,i+70),e.globalCompositeOperation=`lighter`;let a=[[`ISSUED BY`,`DEPT. OF REASONABLE ASSURANCES`],[`REF.`,`7B-0042/∞`],[`REVIEW TIME`,`11 MIN`],[`PAGE`,`1 OF 1`]],o=n,s=[520,280,320,280];e.letterSpacing=`2px`,a.forEach(([t,n],r)=>{e.fillStyle=j(.55),e.font=m(h.mono(500),12),e.fillText(t,o+10,i+122),e.fillStyle=j(.95),e.font=m(h.mono(500),17),e.fillText(n,o+10,i+148),o+=s[r],r<a.length-1&&(e.fillStyle=j(.6),e.fillRect(o,i+104,1.2,56))}),e.fillStyle=j(.8),e.fillRect(n,i+164,r-n,1.5),e.letterSpacing=`0px`;let c=(t,r,i)=>{e.fillStyle=j(1),e.font=m(h.mono(700),16),e.letterSpacing=`3px`,e.fillText(t,n+10,i),e.fillText(r,n+52,i),e.letterSpacing=`0px`};c(`1.`,`FINDINGS`,N.y-210),e.fillStyle=j(.3);for(let t=0;t<2;t++)e.fillRect(n+160,N.y-105+t*64,r-n-180,1.2);e.fillStyle=j(.5),e.font=m(h.mono(400),13),e.fillText(`(describe observed behaviour; attach additional sheets if the system asks you to)`,n+160,N.y-205),c(`2.`,`RISK LEVEL`,N.y-10);let l=[`LOW`,`MODERATE`,`HIGH`,`SAFE ENOUGH`],u=n+290;e.font=m(h.mono(500),21),e.letterSpacing=`2px`,l.forEach((n,r)=>{e.strokeStyle=j(.95),e.lineWidth=2,e.strokeRect(u,N.y-34,30,30),e.fillStyle=j(.95),e.fillText(n,u+44,N.y-10),r===3&&t>=this.wEnough.start&&(e.save(),e.fillStyle=A(.95),e.font=m(h.mono(600),40),e.fillText(`X`,u+3,N.y-6),e.restore()),u+=44+f(n,h.mono(500),21,2)+70}),e.letterSpacing=`0px`,c(`3.`,`CONCLUSION`,N.y+90),e.fillStyle=j(.3),e.fillRect(n+160,N.y+155,760,1.2),c(`4.`,`SIGNATURE OF EVALUATOR(S)`,N.y+250),e.fillStyle=j(.6),e.fillRect(n+160,N.y+360,520,1.2),e.font=m(h.mono(400),12),e.letterSpacing=`2px`,e.fillText(`SIGN HERE`,n+160,N.y+380),e.letterSpacing=`0px`,e.fillStyle=j(.8),e.fillRect(n,N.y+415,r-n,1),e.fillStyle=j(.75),e.font=m(h.mono(400),14),e.fillText(`* “Safe enough” is defined in Form 7-C, which has not been drafted. Do not detach.`,n+10,N.y+445);{let t=N.x+230,n=N.y+452;e.fillStyle=j(1),e.font=m(h.mono(700),16),e.letterSpacing=`3px`,e.fillText(`5.`,t,n),e.fillText(`EST. P(DOOM)`,t+34,n),e.fillStyle=j(.55),e.font=m(h.mono(400),12),e.letterSpacing=`2px`,e.fillText(`(ROUND DOWN)`,t+34,n+22),e.letterSpacing=`0px`,e.fillStyle=j(.55),e.fillRect(N.x+470,n+12,r-20-(N.x+470),1.2)}if(e.restore(),this.drawTyped(e,this.findings,t),this.drawTyped(e,this.conclusion,t),this.drawTyped(e,this.pdoomField,t,this.pdoomSize,.12),t>=this.tSig){let r=w(t,this.tSig,this.tSig+.4,b.inOutQuad);if(e.save(),e.translate(n+200,N.y+345),e.rotate(-.06),e.strokeStyle=A(.95),e.lineWidth=3.4,e.lineCap=`round`,e.lineJoin=`round`,v(e,this.sig,this.sig.total*S(r/.85)),r>.85){let t=(r-.85)/.15;e.beginPath(),e.moveTo(-10,14),e.quadraticCurveTo(120,30,D(-10,260,t),D(14,4,t)),e.stroke()}e.restore()}this.drawSafeStamp(e,t),this.drawFiledStamp(e,t)}drawTyped(e,t,n,r=this.typeSize,i=.7){if(!t.length)return;e.save(),e.font=m(h.mono(500),r),e.textBaseline=`alphabetic`;for(let r of t){if(n<r.t)break;let t=C(n,r.t,.04);e.save(),e.translate(r.x+r.jx,r.y+r.jy-4*t),e.rotate(r.rot),e.fillStyle=A(r.dens),e.fillText(r.ch,0,0),e.restore()}let a=t.find(e=>e.t>n);if(a&&n>t[0].t-i){e.fillStyle=M(1);let t=a.x+r*.3,n=r/this.typeSize;e.beginPath(),e.moveTo(t-8*n,a.y+20*n),e.lineTo(t+8*n,a.y+20*n),e.lineTo(t,a.y+9*n),e.closePath(),e.fill()}e.restore()}drawSafeStamp(e,t){let n=this.stampSafe(t);if(!n.on)return;e.save(),e.translate(n.x,n.y),e.rotate(n.rot),e.scale(n.scale,n.scale);let r=n.hw-12,i=n.hh-12;e.strokeStyle=M(1),e.lineWidth=12,e.strokeRect(-r,-i,r*2,i*2),e.lineWidth=3.5,e.strokeRect(-r+18,-i+18,r*2-36,i*2-36),e.fillStyle=M(1),e.textAlign=`center`;let a=h.archivo(75,900),o=Math.min(112,100*(r*2-70)/f(`SAFE ENOUGH`,a,100));e.font=m(a,o),e.fillText(`SAFE ENOUGH`,0,o*.36),e.font=m(h.mono(700),16),e.letterSpacing=`6px`,e.fillText(`EVALUATED · WE RECKON`,0,-i+46),e.fillText(`DEPT. OF REASONABLE ASSURANCES`,0,i-30),e.letterSpacing=`0px`,e.restore()}drawFiledStamp(e,t){let n=this.stampFiled(t);if(!n.on)return;e.save(),e.translate(n.x,n.y),e.rotate(n.rot),e.scale(n.scale,n.scale),e.strokeStyle=j(1),e.lineWidth=7;let r=n.hw-10,i=n.hh-10;e.beginPath(),e.roundRect(-r,-i,r*2,i*2,20),e.stroke(),e.fillStyle=j(1),e.textAlign=`center`,e.font=m(h.archivo(125,900),62),e.fillText(`FILED`,0,12),e.font=m(h.mono(600),13),e.letterSpacing=`4px`,e.fillText(`NO FURTHER ACTION`,0,i-14),e.letterSpacing=`0px`,e.restore()}drawPerforation(e,t){e.save(),e.fillStyle=j(.4);for(let n=-1400;n<1400;n+=18)e.fillRect(n,t,9,1.4);e.font=m(h.mono(500),13),e.letterSpacing=`4px`,e.fillStyle=j(.6),e.fillText(`   DETACH HERE — RETAIN LOWER PORTION FOR YOUR RECORDS`,-440,t-12),e.letterSpacing=`0px`;let n=t-16.5;e.strokeStyle=j(.6),e.lineWidth=1.1,e.beginPath(),e.arc(-437.8,n-3,2.2,0,Math.PI*2),e.moveTo(-435.6,n+3),e.arc(-437.8,n+3,2.2,0,Math.PI*2),e.moveTo(-436,n-1.8),e.lineTo(-427.5,n+2.4),e.moveTo(-436,n+1.8),e.lineTo(-427.5,n-2.4),e.stroke(),e.restore()}pulsePos(e){let t=this.syl;if(e<this.tBack0){let n=0;for(let r=0;r<3;r++)n+=w(e,t[r][0],Math.min(t[r][1],t[r][0]+.3),b.inOutCubic);return{pos:n,dir:1}}return{pos:3-3*w(e,this.tBack0,Math.max(this.tBack1,this.tBack0+.35),b.inOutQuad),dir:-1}}drawAnnex(e,t,n,r){e.save(),e.translate(P.x,P.y),e.textBaseline=`alphabetic`,e.fillStyle=j(1),e.font=m(h.mono(700),17),e.letterSpacing=`4px`,e.fillText(`ANNEX B — TRAINING PROCEDURE`,-880,-540),e.font=m(h.mono(400),13),e.letterSpacing=`2px`,e.fillStyle=j(.6),e.fillText(`SCHEMATIC · NOT TO SCALE · DO NOT OPERATE UNSUPERVISED`,-880,-516),e.letterSpacing=`0px`,e.fillStyle=j(.9),e.fillRect(-880,-500,1760,1.5);let i=this.layers,a=this.pulsePos(t),o=this.syl,s=w(t,this.tFwd,this.tFwd+.3,b.outCubic);for(let r=0;r<3;r++){let s=i[r],c=i[r+1],l=a.dir>0?S(a.pos-r):1,u=a.dir<0?S(r+1-a.pos):0;for(let i=0;i<s.ys.length;i++)for(let d=0;d<c.ys.length;d++){let f=s.x+22+3,p=s.ys[i],m=c.x-22-3,h=c.ys[d],g=E(r,i,d);if(e.strokeStyle=j(.2+.25*g),e.lineWidth=1.1,e.beginPath(),e.moveTo(f,p),e.lineTo(m,h),e.stroke(),a.dir>0&&l>0){if(l<1){let t=b.outCubic(l),n=Math.max(0,t-.3);e.strokeStyle=M(.95),e.lineWidth=1.2+2.2*g,e.beginPath(),e.moveTo(D(f,m,n),D(p,h,n)),e.lineTo(D(f,m,t),D(p,h,t)),e.stroke()}else if(g>.45){let n=1-w(t,o[r][1],o[r][1]+.5);n>0&&(e.strokeStyle=M(.9*n),e.lineWidth=1.3,e.beginPath(),e.moveTo(f,p),e.lineTo(m,h),e.stroke())}}if(a.dir<0&&u>0&&g>.25){let t=1-b.outCubic(u);e.setLineDash([9,7]),e.lineDashOffset=n*140,e.strokeStyle=M(.95),e.lineWidth=u<1?1.2+1.8*g:1.2,e.beginPath(),e.moveTo(m,h),e.lineTo(D(f,m,t),D(p,h,t)),e.stroke(),e.setLineDash([])}}}i.forEach((t,n)=>{let r=!1;r=a.dir>0?n===0?s>.5:a.pos>=n-.05:a.pos<=n+.05,t.ys.forEach((i,o)=>{let s=r&&(a.dir>0?E(n,o,5)>.3||n===0:E(n,o,6)>.4);s&&(e.fillStyle=M(1),e.beginPath(),e.arc(t.x,i,22,0,T),e.fill()),e.strokeStyle=j(1),e.lineWidth=2.4,e.beginPath(),e.arc(t.x,i,22,0,T),e.stroke(),a.dir<0&&s&&(e.fillStyle=j(1),e.font=m(h.mono(600),22),e.textAlign=`center`,e.fillText(`∂`,t.x,i+8),e.textAlign=`left`)}),e.fillStyle=j(.8),e.font=m(h.mono(500),14),e.letterSpacing=`3px`,e.textAlign=`center`,e.fillText([`INPUT x`,`HIDDEN h₁`,`HIDDEN h₂`,`OUTPUT ŷ`][n],t.x,262),e.textAlign=`left`,e.letterSpacing=`0px`}),e.fillStyle=j(.75),e.font=m(h.serif(400,!0),32),e.textAlign=`center`,[`W₁`,`W₂`,`W₃`].forEach((t,n)=>e.fillText(t,(i[n].x+i[n+1].x)/2,240)),e.fillStyle=j(1),e.font=m(h.serif(400,!0),40),e.fillText(`L`,730,12),e.textAlign=`left`;for(let t of i[3].ys)e.strokeStyle=j(.5),e.lineWidth=1.1,e.beginPath(),e.moveTo(i[3].x+22+3,t),e.lineTo(708,0),e.stroke();e.font=m(h.mono(500),14),e.letterSpacing=`3px`,e.fillStyle=j(.75),e.fillText(`FORWARD PASS  →`,-470,-226),e.textAlign=`right`,e.fillText(`←  BACKWARD PASS  (∂L/∂w)`,860,-160),e.textAlign=`left`,e.letterSpacing=`0px`;let c=n>=this.tRep1-.02,l=n<this.tBack0?41:42+Math.max(0,r),u=c?1e-4:.693*.9**(l-41);e.fillStyle=j(.95),e.font=m(h.mono(500),18),e.letterSpacing=`2px`,e.textAlign=`right`,e.fillText(`EPOCH ${c?`1,000,000`:String(l).padStart(6,`0`)}`,860,-236),e.fillStyle=j(.6),e.fillText(`LOSS ${u.toFixed(4)}`,860,-210),e.textAlign=`left`,e.letterSpacing=`0px`,this.drawAnnexLyric(e,n,r),e.restore()}drawAnnexLyric(e,t,n){let r=this.layers,i=h.archivo(100,900),a=-292;e.save(),e.textBaseline=`alphabetic`,e.font=m(i,132);let o=g(`Forward`,i,132),s=r[0].x-o.width/2,c=Math.min(.06,(this.wFwd.end-this.wFwd.start)/o.glyphs.length);for(let n of o.glyphs)t>=this.wFwd.start+n.i*c&&(e.fillStyle=j(1),e.fillText(n.ch,s+n.x,a));if([`M`,`L`,`P`].forEach((n,o)=>{let s=this.syl[o][0];if(t<s)return;let c=f(n,i,132),l=o===2?p(n+`,`,1,i,132):c,u=C(t,s,.06),d=r[o+1].x;e.save(),e.translate(d,a),e.scale(1+.1*u,1+.1*u),e.fillStyle=j(1),e.fillText(n,-c/2,0),o===2&&e.fillText(`,`,-c/2+l,0),e.restore();let m=w(t,s,s+.14,b.outCubic)*(1-w(t,this.syl[o][1]+.1,this.syl[o][1]+.2));m>0&&(e.fillStyle=M(1),e.fillRect(d-c/2,-274,l*m,9))}),t>=this.tBack0){let n=g(this.wBack.w,i,116),a=Math.min(.05,(this.wBack.end-this.wBack.start)/n.glyphs.length);e.font=m(i,116);let o=r[3].x+70,s=o-n.width;for(let r of n.glyphs)t>=this.tBack0+r.i*a&&(e.save(),e.translate(o-r.x,372),e.scale(-1,1),e.fillStyle=j(1),e.fillText(r.ch,0,0),e.restore());let c=w(t,this.tBack0,this.tBack1,b.linear);c>0&&c<1&&(e.fillStyle=M(1),e.fillRect(o-(o-s)*c,390,12,9))}if(t>=this.tRep0){e.font=m(i,116);let r=(this.tRep1-this.tRep0)/3,a=n<0?0:Math.min(2,n),o=t<this.tRep1?C(t,this.tRep0+a*r,.05):0;e.save(),e.translate(-360,372),e.scale(1+.14*o,1+.14*o),e.fillStyle=j(1),e.fillText(`repeat`,-200,0),e.restore(),n>=0&&n<3&&(e.fillStyle=M(1),e.font=m(h.mono(700),24),e.letterSpacing=`3px`,e.fillText(`×${n+1}`,-560+f(`repeat`,i,116)+24,372),e.letterSpacing=`0px`)}e.restore()}drawAppendix(e,t){e.save(),e.translate(F.x,F.y),e.textBaseline=`alphabetic`,e.fillStyle=j(.7),e.font=m(h.mono(500),16),e.letterSpacing=`4px`,e.fillText(`APPENDIX C — LEGACY ARCHITECTURES (FOR REFERENCE ONLY)`,-820,-482),e.letterSpacing=`0px`,e.fillStyle=j(.9),e.fillRect(-820,-467,1640,1.5);let n=h.archivo(100,900);e.font=m(n,112);let r=-820,i=[this.wNow,this.wVon,this.wNeu],a=i.map(e=>e.w).join(` `),o=0,s=0,c=``;for(let l of i){if(/[vwyVWY]$/.test(c)&&/^[vwyVWYAT]/.test(l.w)&&(s+=.07*112),c=l.w,t>=l.start){let i=w(t,l.start,l.start+.07,b.outCubic);e.save(),e.translate(r+s+p(a,o,n,112),-340+10*(1-i)),e.fillStyle=j(i),e.fillText(l.w,0,0),e.restore()}o+=Array.from(l.w).length+1}let l=r+s+f(a+` `,n,112);this.drawVonNeumann(e,t);let u=(n,r,i,a,o,s)=>{let c=w(t,o,o+.1,b.outQuad);if(!(c<=0)){e.save(),e.strokeStyle=M(.95),e.lineCap=`round`,e.lineJoin=`round`;for(let t=0;t<3;t++){e.lineWidth=17-t*4,e.beginPath();for(let o=0;o<=30*c;o++){let c=o/30,l=D(n,i,c)+y(c*6+s+t,3)*5,u=D(r,a,c)+y(c*5+s*2+t,4)*6+Math.sin(c*3.1)*16;o===0?e.moveTo(l,u):e.lineTo(l,u)}e.stroke()}e.restore()}};u(-660,-230,680,370,this.tObs,1),u(-620,380,660,-250,this.tStrike2,5),t>=this.tObs&&(e.save(),e.translate(l+6,-328),e.rotate(-.07),e.strokeStyle=M(1),e.lineWidth=7,e.lineCap=`round`,e.lineJoin=`round`,v(e,this.obsHand,K(this.obsHand,this.obsCharTimes,t)),e.restore()),e.restore()}drawVonNeumann(e,t){let n=(t,n,r,i,a=13)=>{e.save(),e.beginPath(),e.rect(t+a,n+a,r,i),e.rect(t,n,r,i),e.clip(`evenodd`),e.strokeStyle=j(.5),e.lineWidth=1.2,e.beginPath();for(let o=0;o<r+i+a;o+=8)e.moveTo(t+a+o,n+a),e.lineTo(t+a+o-i,n+a+i);e.stroke(),e.restore()},r=(t,n,r,i,a,o,s=0)=>{e.strokeStyle=j(1),e.lineWidth=2.6,e.strokeRect(t,n,r,i),s>0&&(e.fillStyle=j(.08*s),e.fillRect(t+6,n+6,r-12,i-12)),e.fillStyle=j(1),e.textAlign=`center`,e.font=m(h.mono(600),19),e.letterSpacing=`3px`,e.fillText(a,t+r/2,n+i/2+(o?-4:7)),o&&(e.font=m(h.mono(400),14),e.fillStyle=j(.65),e.fillText(o,t+r/2,n+i/2+22)),e.textAlign=`left`,e.letterSpacing=`0px`},i=(t,n,r,i,a=!1)=>{e.strokeStyle=j(1),e.fillStyle=j(1),e.lineWidth=2.4,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke();let o=(t,n,r,i)=>{let a=Math.atan2(i-n,r-t);e.beginPath(),e.moveTo(r,i),e.lineTo(r-18*Math.cos(a-.35),i-18*Math.sin(a-.35)),e.lineTo(r-18*Math.cos(a+.35),i-18*Math.sin(a+.35)),e.closePath(),e.fill()};o(t,n,r,i),a&&o(r,i,t,n)},a=this.ctx.audio.beatAt(t),o=(Math.floor(a)%4+4)%4,s=e=>o===e?1-(a-Math.floor(a))*.6:0,c=-330,l=-225;n(c,l,660,330,15),e.strokeStyle=j(1),e.lineWidth=3,e.strokeRect(c,l,660,330),e.fillStyle=j(1),e.font=m(h.mono(700),18),e.letterSpacing=`4px`,e.fillText(`CENTRAL PROCESSING UNIT`,-310,-191),e.letterSpacing=`0px`,r(-290,-155,270,100,`CONTROL UNIT`,`decode`,s(1)),r(20,-155,270,100,`ALU`,`arithmetic / logic`,s(2)),r(-290,-25,580,90,`REGISTERS`,`PC · IR · ACC · MAR · MDR`,s(3)),n(-330,225,660,115),r(-330,225,660,115,`MEMORY UNIT`,`instructions + data, one bus`,s(0)),n(-790,-135,260,150),r(-790,-135,260,150,`INPUT`,`device`),n(530,-135,260,150),r(530,-135,260,150,`OUTPUT`,`device`),i(-530,-60,-334,-60),i(334,-60,526,-60),i(-60,109,-60,221,!0),i(60,109,60,221,!0),e.fillStyle=j(.8),e.font=m(h.serif(400,!0),30),e.fillText(`the bottleneck`,100,180);let u=a-Math.floor(a),d=Math.floor(a)%2==0,f=d?D(215,118,b.inOutCubic(u)):D(118,215,b.inOutCubic(u));e.fillStyle=j(1),e.fillRect(d?-70:50,f-8,20,16),e.fillStyle=j(.85),e.font=m(h.serif(400,!0),30),e.fillText(`Fig. C.1 — The stored-program computer (1945).`,372,262),e.fillText(`One memory, one bus, one thing at a time.`,372,298)}dispose(){this.pageRT.dispose()}};function G(e,t,n){let r={};for(let i of new Set([...Object.keys(e),...Object.keys(t)])){let a=e[i]??l[i],o=t[i]??l[i];r[i]=typeof a==`number`&&typeof o==`number`?D(a,o,n):Array.isArray(a)&&Array.isArray(o)?[D(a[0],o[0],n),D(a[1],o[1],n)]:n<.5?a:o}return r.shake??=[0,0],r}function K(e,t,n){let r=0;for(let i=0;i<e.charRange.length;i++){let[a,o]=e.charRange[i],[s,c]=t[i]??[1/0,1/0];if(n>=c)r=o;else if(n>s){r=a+(o-a)*((n-s)/Math.max(.001,c-s));break}else break}return r}export{W as default};