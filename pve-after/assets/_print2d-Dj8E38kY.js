import{n as e,r as t}from"./scene-Ceg4NvNz.js";import{Ft as n,Lt as r,Nt as i,U as a,a as o,ft as s,u as c}from"./three.core-xn72rMvi.js";import{n as l}from"./post-CeXCAqwe.js";import{n as u}from"./common-TM8wKvZD.js";import{a as d,i as f,m as p,r as m,u as h}from"./gl-okQCt6kw.js";import{t as g}from"./jpeg-D4GV9Gmv.js";import{B as _,V as v,a as y}from"./util-Dhhm2zbT.js";import{a as b}from"./draw2d-CPnaKm9x.js";import{t as x}from"./print-BzwvM2cm.js";import{t as S}from"./_rig3d-CH8JHEA8.js";import{i as C,n as w,o as T,r as E,s as D,t as O}from"./_textmask-CfJfqtEz.js";import{t as k}from"./_stage-CylaLC5B.js";var A=e=>{let t=e=>Math.round(255*(e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055));return`rgb(${t(e[0])},${t(e[1])},${t(e[2])})`},j={ink:`#000000`,paper:`#ffffff`,red:A(S.red),green:A(S.green)};function M(e){let t=Math.round(255*Math.min(1,Math.max(0,e)));return`rgb(${t},${t},${t})`}var N={ink:.0035,paper:.89},P={gothic:`IgSans`,mincho:`IgSerif`,mono:`IgDot`,latin:`IgLatin`};D(P.mono);var F=`
uniform sampler2D tSheet;
uniform sampler2D tUnder;
uniform float uUseUnder;
uniform float uGround;  // 0 paper, 1 ink, 2 none (clean only: transparent)
uniform float uSeed;    // boil field (12 fps), wrapped
uniform float uGrainF;  // grain field (8 fps), wrapped
uniform float uNoise;   // scratch field (17 fps), wrapped
uniform float uBleed;   // px of ink-edge wander
uniform float uCell;    // halftone cell px
uniform float uGrain;   // grain and scratch amount
uniform vec3 uGrainIn; // grain only inside this circle (x, y in px from the bottom, radius); radius < 0: everywhere
uniform vec2 uReg;      // px the spot plate sits off the black plate (riso registration)
uniform float uClean;   // 1: the sheet as drawn over a flat grey, without the print (lab boards)
uniform sampler2D tCrisp; // a: where a crisp GPU figure shows (SheetFigures.crisp): no ink-edge wander there
uniform float uUseCrisp;
uniform sampler2D tText;  // a: where the sheet's text lies (_textmask.ts): no ink-edge wander there
uniform float uUseText;

// The sheet arrives as the canvas holds it: rows top down, premultiplied, sRGB bytes (the fast upload path). Turn it
// into straight linear colour here. PRINT_GLSL reads the picture it prints through printSrc.
vec4 sheetAt(vec2 uv) {
  vec4 v = texture(tSheet, vec2(uv.x, 1.0 - uv.y));
  vec3 c = v.a > 0.0 ? clamp(v.rgb / v.a, 0.0, 1.0) : vec3(0.0);
  c = mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
  return vec4(c, v.a);
}
vec4 printSrc(vec2 uv) { return sheetAt(uv); }

${x}

void main() {
  if (uClean > 0.5) {
    vec4 v = sheetAt(vUv);
    fragColor = uGround > 1.5 ? v : vec4(mix(vec3(uGround > 0.5 ? 0.0 : 0.45), v.rgb, v.a), 1.0);
    return;
  }
  vec2 px = FRAG_PX;
  float s = uSeed;
  // the shared print (PRINT_GLSL, the same as the 3D rig's): the edges wander, bone paper, spot drums, a screen
  vec2 off = printWander(px, s, uBleed) / vec2(1920.0, 1080.0);
  // a crisp figure and the text keep their edges: no wander where they show, here or where the wander would read from
  // (a soft-printed figure like the passport mugshot writes a fractional alpha into tCrisp, keeping partial boil/print)
  float crisp = 0.0, fig = 0.0, txt = 0.0;
  vec2 at = vec2(vUv.x, 1.0 - vUv.y), from = vec2(vUv.x + off.x, 1.0 - vUv.y - off.y);
  vec2 e = 1.5 / vec2(1920.0, 1080.0);
  if (uUseCrisp > 0.5) {
    fig = max(texture(tCrisp, at).a, max(
      max(texture(tCrisp, at + vec2(e.x, 0.0)).a, texture(tCrisp, at - vec2(e.x, 0.0)).a),
      max(texture(tCrisp, at + vec2(0.0, e.y)).a, texture(tCrisp, at - vec2(0.0, e.y)).a)));
    crisp = max(fig, texture(tCrisp, from).a);
  }
  // text under a crisp figure is hidden by it: the figure shows there, so the text mask counts only where no crisp
  // figure covers it (a canvas layer drawn over a figure takes it out of tCrisp, so text over her keeps its mask)
  float figHere = uUseCrisp > 0.5 ? texture(tCrisp, at).a : 0.0;
  if (uUseText > 0.5) {
    txt = max(texture(tText, at).a, max(
      max(texture(tText, at + vec2(e.x, 0.0)).a, texture(tText, at - vec2(e.x, 0.0)).a),
      max(texture(tText, at + vec2(0.0, e.y)).a, texture(tText, at - vec2(0.0, e.y)).a)));
    txt *= 1.0 - smoothstep(0.0, 0.15, figHere);
    crisp = max(crisp, smoothstep(0.0, 0.15, max(txt, texture(tText, from).a * (1.0 - figHere))));
  }
  off *= 1.0 - crisp;
  vec2 regOff = uReg / vec2(1920.0, 1080.0);
  if (uUseCrisp > 0.5 || uUseText > 0.5) {
    vec2 atReg = vec2(vUv.x + off.x + regOff.x, 1.0 - vUv.y - off.y - regOff.y);
    float noReg = 0.0;
    if (uUseCrisp > 0.5) noReg = max(noReg, max(fig, texture(tCrisp, atReg).a));
    if (uUseText > 0.5) noReg = max(noReg, max(txt, texture(tText, atReg).a));
    regOff *= 1.0 - smoothstep(0.0, 0.15, noReg);
  }
  vec4 sh = sheetAt(vUv + off);
  vec4 sp = sheetAt(vUv + off + regOff);
  vec3 paperCol = printPaper(px);
  float soft = PRINT_SOFT;

  // crisp anti-aliased ink coverage (crisp figures keep their full AA alpha and zero spot bleed/white-edge halftone)
  float figMask = smoothstep(0.0, 0.15, fig);
  float txtMask = smoothstep(0.0, 0.15, txt);
  float cleanMask = figMask;
  float cov = mix(smoothstep(0.18, 0.72, sh.a + 0.03 * uBleed * (1.0 - crisp) * snoise(px * 0.3 + s * 5.0)), sh.a, cleanMask);
  vec3 rgb = sh.rgb;

  // tone: the shared halftone, a thin grey flat (printToneAt)
  float paper = printToneAt(vUv + off, sh, px, uCell);
  vec3 ground = mix(paperCol, C_INK, uGround);
  if (uUseUnder > 0.5) ground = texture(tUnder, vUv).rgb;
  vec3 col = mix(ground, mix(C_INK, paperCol, paper), cov);

  // spot ink, as the rig prints it: the black plate is knocked out to paper where the colour is a spot colour, and
  // the spot drum screens onto it. Full red prints solid; at the soft edge of a fill (and in a fade) the spot thins
  // and the paper rim shows round it. Crisp figures blend spot cleanly from ink without misregistration or paper rim
  vec4 spot = printSpot(sp.rgb, px);
  float spotCov = printSpotCov(sp.rgb, sp.a, px, uCell);
  vec3 spotCol = mix(mix(paperCol, spot.rgb, spotCov), mix(C_INK, spot.rgb, clamp(max(sp.r, max(sp.g, sp.b)) * 1.4, 0.0, 1.0)), cleanMask);
  float spotA = spot.a * mix(smoothstep(0.02, 0.15, sp.a), sp.a, cleanMask);
  col = mix(col, spotCol, spotA);

  // text prints flat (printText): its rim goes straight from the ink or spot of the glyph to its ground, with no grey
  // of a fading spot and no halftone dots. A pixel face (black in the mask, _textmask.ts pixelFont) has hard edges: a
  // rim pixel takes the sheet of its most covered neighbour (of 8) or of its least, the one it is nearer to. Only where
  // the sheet is a blend of the two: a mask also keeps text that a fill later painted over. The sheet's colour decides
  // the side, not the mask's cover, so a pixel only ever takes the colour of the glyph or of its ground
  vec4 tx = sh;
  // the mask is premultiplied: its green over its alpha is the green of the text (0 for a pixel face)
  vec4 mk = texture(tText, at);
  if (uUseText > 0.5 && mk.a > 0.004 && mk.a < 0.996 && mk.g < 0.5 * mk.a * mk.a) {
    vec2 tp = 1.0 / vec2(textureSize(tText, 0));
    float mIn = mk.a, mOut = mk.a;
    vec4 sIn = sh, sOut = sh;
    for (int i = 0; i < 9; i++) {
      if (i == 4) continue;
      vec2 d = vec2(float(i % 3 - 1), float(i / 3 - 1)) * tp;
      float m = texture(tText, at + vec2(d.x, -d.y)).a;
      if (m > mIn) { mIn = m; sIn = sheetAt(vUv + off + d); }
      if (m < mOut) { mOut = m; sOut = sheetAt(vUv + off + d); }
    }
    // the sheet as canvas bytes, premultiplied (the canvas blends there): how far the pixel is along the line from the
    // ground to the glyph, and how far it is off that line
    vec4 bIn = vec4(pow(sIn.rgb, vec3(1.0 / 2.2)) * sIn.a, sIn.a), bOut = vec4(pow(sOut.rgb, vec3(1.0 / 2.2)) * sOut.a, sOut.a);
    vec4 b = vec4(pow(sh.rgb, vec3(1.0 / 2.2)) * sh.a, sh.a), span = bIn - bOut;
    float len2 = dot(span, span), k = dot(b - bOut, span) / max(len2, 1e-6);
    vec4 e = abs(bOut + span * k - b);
    if (mIn - mOut > 0.5 && len2 > 0.04 && abs(k - 0.5) < 0.6 && max(max(e.r, e.g), max(e.b, e.a)) < 0.08) tx = k >= 0.5 ? sIn : sOut;
  }
  col = mix(col, mix(ground, printText(tx.rgb, px, paperCol, 1.0), tx.a), txtMask);

  // grain and scratches, as the rig's: paper on ink and ink on paper
  float grainIn = uGrainIn.z < 0.0 ? 1.0 : step(length(px - uGrainIn.xy), uGrainIn.z);
  col = mix(col, luma(col) > 0.3 ? C_INK : paperCol, printSpeck(px, uGrainF, uNoise, uGrain) * 0.85 * grainIn);
  fragColor = vec4(col, 1.0);
}`,I=`uniform sampler2D src; void main() { fragColor = texture(src, vUv); }`,L=`uniform float uCut; void main() { fragColor = vec4(0.0, 0.0, 0.0, uCut); }`;function R(e){let t=[],n={clipped:!1,box:null,drawn:!1},r=null,i=!0,a=e,o=(t,n)=>{let r=a[t];a[t]=function(){return n(),r.apply(e,arguments)}};for(let e of[`fill`,`stroke`,`fillRect`,`strokeRect`,`fillText`,`strokeText`,`drawImage`,`putImageData`])o(e,()=>{n.drawn=!0});for(let e of[`moveTo`,`lineTo`,`bezierCurveTo`,`quadraticCurveTo`,`arc`,`arcTo`,`ellipse`,`closePath`,`roundRect`])o(e,()=>{i=!1});o(`beginPath`,()=>{r=null,i=!0});let s=e.rect.bind(e),c=e.save.bind(e),l=e.restore.bind(e),u=e.clip.bind(e);return e.rect=(t,n,a,o)=>{let c=e.getTransform();if(i&&!r&&Math.abs(c.b)<1e-9&&Math.abs(c.c)<1e-9){let e=c.a*t+c.e,i=c.a*(t+a)+c.e,s=c.d*n+c.f,l=c.d*(n+o)+c.f;r=[Math.min(e,i),Math.min(s,l),Math.max(e,i),Math.max(s,l)]}else i=!1;s(t,n,a,o)},e.save=()=>{t.push({clipped:n.clipped,box:n.box}),c()},e.restore=()=>{let e=t.pop();n.clipped=e?.clipped??!1,n.box=e?.box??null,l()},e.clip=(...e)=>{let t=r,a=n.box;typeof e[0]==`object`||!i||!t?n.clipped=!0:n.box=a?[Math.max(a[0],t[0]),Math.max(a[1],t[1]),Math.min(a[2],t[2]),Math.min(a[3],t[3])]:t,u(...e)},{state:n,stack:t,reset(){t.length=0,n.clipped=!1,n.box=null,n.drawn=!1}}}var z=`fillStyle.strokeStyle.lineWidth.lineCap.lineJoin.miterLimit.lineDashOffset.font.textAlign.textBaseline.direction.letterSpacing.wordSpacing.fontKerning.fontStretch.fontVariantCaps.textRendering.globalAlpha.globalCompositeOperation.imageSmoothingEnabled.imageSmoothingQuality.shadowBlur.shadowColor.shadowOffsetX.shadowOffsetY.filter`.split(`.`);function B(e,t){let n=e,r=()=>({props:z.map(e=>n[e]),dash:e.getLineDash(),m:e.getTransform(),box:t.state.box}),i=[r()];for(;t.stack.length;)e.restore(),i.push(r());e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,e.canvas.width,e.canvas.height);for(let t=i.length-1;t>=0;t--){let r=i[t];t<i.length-1&&e.save(),r.box&&r.box!==i[t+1]?.box&&(e.setTransform(1,0,0,1,0,0),e.beginPath(),e.rect(r.box[0],r.box[1],r.box[2]-r.box[0],r.box[3]-r.box[1]),e.clip()),z.forEach((e,t)=>{n[e]=r.props[t]}),e.setLineDash(r.dash),e.setTransform(r.m)}}var V=new WeakMap,H=e=>V.get(e),U=class{renderer;sheet=new d(h,f,u,{readback:!1});pass=new m(F,{tSheet:{value:null},tUnder:{value:null},uUseUnder:{value:0},uGround:{value:0},uSeed:{value:0},uGrainF:{value:0},uNoise:{value:0},uBleed:{value:2.2},uCell:{value:4.5},uGrain:{value:1},uGrainIn:{value:new n(0,0,-1)},uReg:{value:[0,0]},uClean:{value:0},tCrisp:{value:null},uUseCrisp:{value:0},tText:{value:null},uUseText:{value:0}});printTex=W(this.sheet.canvas);last=null;next=null;cuts=[];nCuts=0;comp=new r(this.sheet.canvas.width,this.sheet.canvas.height,{type:i,format:s,samples:4,depthBuffer:!0,stencilBuffer:!0,resolveStencilBuffer:!1});over=new m(I,{src:{value:null}},{blending:5,transparent:!0});crisp=new r(this.sheet.canvas.width,this.sheet.canvas.height,{type:i,format:s,depthBuffer:!0,stencilBuffer:!0});erase=new m(I,{src:{value:null}},{blending:5,transparent:!0});dim=new m(L,{uCut:{value:0}},{blending:5,transparent:!0});crispUsed=!1;uncover=w(this.sheet.ctx);track=R(this.sheet.ctx);gpu=!1;constructor(e){this.renderer=e,V.set(this.sheet.ctx,this),E(this.sheet.canvas),T(this.comp.texture,this.sheet.canvas,!0);let t=this.over.mat;t.blendSrc=201,t.blendDst=205,t.blendSrcAlpha=201,t.blendDstAlpha=205;let n=this.erase.mat;n.blendSrc=n.blendSrcAlpha=200,n.blendDst=n.blendDstAlpha=205;let r=this.dim.mat;r.blendSrc=r.blendSrcAlpha=200,r.blendDst=r.blendDstAlpha=205;for(let t of[this.over,this.dim])t.warm(e);this.jpegPass.warm(e)}sync(){this.track.state.drawn&&(this.printTex.needsUpdate=!0),this.composite()}cut(e,t=!!e.crisp){let n=this.track.state,r=n.box;if(n.clipped||r&&(this.track.stack.length?this.track.stack[0].box:r))return-1;let i=this.cuts[this.nCuts];if(i||this.cuts.push(i={tex:W(this.sheet.canvas),drawn:!1,box:null,figures:null,crisp:0}),n.drawn){i.tex.needsUpdate=!0,this.renderer.initTexture(i.tex);let e=this.sheet.ctx;r?B(e,this.track):(e.save(),e.setTransform(1,0,0,1,0,0),e.globalAlpha=1,e.globalCompositeOperation=`source-over`,e.clearRect(0,0,this.sheet.canvas.width,this.sheet.canvas.height),e.restore())}return i.figures=e,i.crisp=typeof t==`number`?y(t):+!!t,i.drawn=n.drawn,i.box=r,n.drawn=!1,this.nCuts++}composite(){let e=this.renderer,t=this.comp,n=e.getClearAlpha(),r=new c;e.getClearColor(r),e.setClearColor(0,0),e.setRenderTarget(t),e.clear(!0,!0,!0),this.crispUsed=this.cuts.slice(0,this.nCuts).some(e=>e.crisp>0),this.crispUsed&&(e.setRenderTarget(this.crisp),e.clear(!0,!0,!0)),e.setClearColor(r,n);let i=!1;for(let n=0;n<=this.nCuts;n++){let r=n<this.nCuts?this.cuts[n]:null;if(r?r.drawn:this.track.state.drawn){let n=r?r.tex:this.printTex;this.over.u.src.value=n,this.over.render(e,t),i&&(this.erase.u.src.value=n,this.erase.render(e,this.crisp))}if(r){let a=r.crisp>0?[t,this.crisp]:[t];for(let t of a){if(r.box){let e=Math.max(0,Math.floor(r.box[0])),n=Math.max(0,Math.floor(r.box[1]));t.scissor.set(e,n,Math.max(0,Math.ceil(r.box[2])-e),Math.max(0,Math.ceil(r.box[3])-n)),t.scissorTest=!0}r.figures.render(t,n,t===this.crisp),t===this.crisp&&r.crisp<.999&&(this.dim.u.uCut.value=1-r.crisp,this.dim.render(e,this.crisp)),t.scissorTest=!1}i||=r.crisp>0}}return t.texture}again(e,t,n){let r=this.last;return r&&r.owner===e&&r.t===t?(this.print(n,t,r.o,!0),!0):(this.next={owner:e,t},!1)}begin(){this.last=null;for(let e of new Set(this.cuts.slice(0,this.nCuts).map(e=>e.figures)))e?.clear();this.nCuts=0,this.sheet.clear(),this.track.reset(),this.uncover(),O(this.sheet.canvas);let e=this.sheet.ctx;return e.lineCap=`round`,e.lineJoin=`round`,e}get ctx(){return this.sheet.ctx}surface(e){return this.surfaces[+!!e]??={begin:()=>{let t=this.begin();return this.gpu=e,t},end:(e,t)=>this.print(e,t,{clean:!0,ground:`none`})}}surfaces=[];print(e,t,n={},r=!1){let i=this.pass.u,a=e=>_(t,e,0)%997;r||(this.printTex.needsUpdate=!0),i.tSheet.value=this.nCuts?r?this.comp.texture:this.composite():this.printTex;let o=this.nCuts>0&&this.crispUsed;i.tCrisp.value=o?this.crisp.texture:null,i.uUseCrisp.value=+!!o;let s=C(this.sheet.canvas,!1);if(i.tText.value=s,i.uUseText.value=+!!s,r||(this.last=this.next?{...this.next,o:n}:null,this.next=null),i.tUnder.value=n.under??null,i.uUseUnder.value=+!!n.under,n.ground===`none`&&!n.clean)throw Error(`print: ground none takes clean`);i.uGround.value=n.ground===`ink`?1:n.ground===`none`?2:0,i.uSeed.value=a(12),i.uGrainF.value=a(8),i.uNoise.value=a(17),i.uBleed.value=n.bleed??2.2,i.uCell.value=n.cell??4.5,i.uGrain.value=n.grain??1;let c=n.grainIn;i.uGrainIn.value.set(c?c[0]:0,c?f-c[1]:0,c?c[2]:-1),i.uClean.value=+!!n.clean;let l=n.reg??[0,0];i.uReg.value=[Math.max(-2,Math.min(2,l[0])),Math.max(-2,Math.min(2,l[1]))],n.jpeg?(this.jpegMid??=p(),this.pass.render(this.renderer,this.jpegMid),this.jpegPass.render(this.renderer,this.jpegMid.texture,e,n.jpeg)):this.pass.render(this.renderer,e)}jpegMid=null;jpegPass=new g};function W(e){let t=new o(e);return t.premultiplyAlpha=!0,t.flipY=!1,t.minFilter=a,t.generateMipmaps=!1,t}var G=class{renderer;crisp=!0;sheet=new d(h,f,u,{readback:!1});tex=W(this.sheet.canvas);pass;layer=-1;amount=1;constructor(e,t){if(this.renderer=e,!t.length)throw Error(`CanvasFigure: the palette has no inks`);this.pass=new m(`
uniform sampler2D src;
uniform float uK;
uniform float uSnap;
uniform vec3 uPal[${t.length}];
void main() {
  vec4 v = texture(src, vUv);
  if (v.a > 0.0 && uSnap > 0.0) {
    vec3 c = v.rgb / v.a, best = uPal[0];
    for (int i = 1; i < ${t.length}; i++) if (distance(c, uPal[i]) < distance(c, best)) best = uPal[i];
    v.rgb = mix(v.rgb, best * v.a, uSnap);
  }
  fragColor = v * uK;
}`,{src:{value:null},uK:{value:1},uSnap:{value:0},uPal:{value:t.map(e=>new n(e[0],e[1],e[2]))}},{blending:5,transparent:!0});let r=this.pass.mat;r.blendSrc=r.blendSrcAlpha=201,r.blendDst=r.blendDstAlpha=205,this.pass.warm(e)}draw(e,t,n){let r=e.cut(this);if(r<0){n(e.ctx);return}this.layer=r,this.amount=y(t),this.sheet.clear();let i=this.sheet.ctx;i.save(),i.lineCap=`round`,i.lineJoin=`round`,n(i),i.restore(),this.tex.needsUpdate=!0}render(e,t,n){t===this.layer&&(this.pass.u.src.value=this.tex,this.pass.u.uSnap.value=this.amount,this.pass.u.uK.value=n?this.amount:1,this.pass.render(this.renderer,e))}clear(){this.layer=-1}},K=(e,t)=>Math.max(t,Q(e,30)),q=[],J=[];function Y(e){q.push(e);for(let t of J)e(t)}var X=t(async e=>{let t=[new FontFace(P.gothic,`url(${e.asset(k.sans)})`,{weight:`100 900`}),new FontFace(P.mincho,`url(${e.asset(k.serif)})`,{weight:`200 900`}),new FontFace(P.mono,`url(${e.asset(k.dot)})`),new FontFace(P.latin,`url(${e.asset(k.latin)})`,{weight:`100 900`})];for(let e of await Promise.all(t.map(e=>e.load())))document.fonts.add(e);let n=new U(e.renderer);for(let e of q)e(n);return J.push(n),n}),Z=class extends e{p;L=[];gpuTeto=!0;async init(){this.p=await X(this.ctx),this.L=this.ctx.lyrics.lines,await this.setup()}setup(){}render(e,t){let n=K(e.t,this.ctx.start);return this.p.again(this,n,t)?l:(this.p.gpu=this.gpuTeto,this.plate(this.p.begin(),n,t))}},Q=(e,t)=>v(e,t,0);function $(e,t,n,r,i={}){b(e,t,n,r,{...i,family:P[i.font??`mono`],color:i.color??j.ink})}export{Z as a,Q as c,H as d,M as f,N as i,$ as l,P as n,U as o,Y as p,j as r,K as s,G as t,X as u};