import{r as e}from"./gl-okQCt6kw.js";import{Ft as t,It as n,Nt as r,Pt as i,U as a,W as o,a as s,ft as c,h as l,yt as u}from"./three.core-xn72rMvi.js";import{n as d}from"./common-TM8wKvZD.js";import{r as f}from"./palette-BZyMhlzY.js";import{s as p,t as m}from"./type-ntSXTVii.js";import{n as h}from"./_motifs-xGOaes1f.js";var g={size:4096,PX:3e3,Y0:3900,TURN_Y:2800,RT:60,ms:[{code:`SRR`,name:`System Requirements Review`,y:3580,date:`T−120 d`},{code:`PDR`,name:`Preliminary Design Review`,y:3200,date:`T−90 d`},{code:`CDR`,name:`Critical Design Review`,y:2440,date:`T−45 d`},{code:`TRR`,name:`Test Readiness Review`,y:1900,date:`T−14 d`},{code:`LAUNCH`,name:``,y:1300,date:`T−0`}],SHARP_Y:3390,LEFT_Y:2990,TURN_X:2560,AND_X:2035,THERE_X:1872},_={x:1350,y:g.TURN_Y-h.eyeY*1e3,r:1e3},v={x:_.x+h.eyeX*_.r,y:_.y+h.eyeY*_.r},y={x:_.x-h.eyeX*_.r,y:_.y+h.eyeY*_.r};function b(e){let{PX:t,Y0:n,TURN_Y:r,RT:i}=g,a=n-(r+i),o=i*Math.PI/2;if(e<=a)return{x:t,y:n-e,a:-Math.PI/2};if(e<=a+o){let n=(e-a)/i;return{x:t-i+i*Math.cos(n),y:r+i-i*Math.sin(n),a:-Math.PI/2-n}}return{x:t-i-(e-a-o),y:r,a:Math.PI}}var x=g.Y0-(g.TURN_Y+g.RT),S=g.RT*Math.PI/2,C=x+S+(g.PX-g.RT-v.x);function w(e){let t=document.createElement(`canvas`);return t.width=e,t.height=e,t}function T(){let e=g.size,t=w(e),n=t.getContext(`2d`);n.clearRect(0,0,e,e);let{PX:r,Y0:i,ms:a}=g;n.strokeStyle=f(`ash`,.55),n.lineWidth=2,n.setLineDash([3,12]);for(let e of[-110,110])n.beginPath(),n.moveTo(r+e,i+60),n.lineTo(r+e,900),n.stroke();n.setLineDash([]),n.save(),n.translate(r+128,2150),n.rotate(-Math.PI/2),n.font=p(m.mono(500),20),n.fillStyle=f(`ash`,.75),n.letterSpacing=`4px`,n.fillText(`±3σ SCHEDULE ENVELOPE`,0,0),n.restore(),n.strokeStyle=f(`bone`,.85),n.lineWidth=5,n.setLineDash([46,30]),n.beginPath(),n.moveTo(r,i),n.lineTo(r,1050),n.stroke(),n.setLineDash([]),n.fillStyle=f(`bone`,.85),n.beginPath(),n.moveTo(r,990),n.lineTo(r-22,1050),n.lineTo(r+22,1050),n.closePath(),n.fill();for(let e of a){let t=e.y;n.save(),n.translate(r,t),e.code===`LAUNCH`?(n.strokeStyle=f(`bone`,1),n.lineWidth=4,n.beginPath(),n.moveTo(0,-40),n.lineTo(36,26),n.lineTo(-36,26),n.closePath(),n.stroke()):(n.fillStyle=f(`ink`,1),n.strokeStyle=f(`bone`,1),n.lineWidth=4,n.beginPath(),n.moveTo(0,-34),n.lineTo(34,0),n.lineTo(0,34),n.lineTo(-34,0),n.closePath(),n.fill(),n.stroke(),n.fillStyle=f(`bone`,1),n.beginPath(),n.arc(0,0,8,0,Math.PI*2),n.fill()),n.strokeStyle=f(`ash`,.8),n.lineWidth=2,n.beginPath(),n.moveTo(44,0),n.lineTo(150,0),n.lineTo(170,-30),n.stroke(),n.font=p(m.mono(600),64),n.fillStyle=f(`bone`,1),n.textBaseline=`alphabetic`,n.fillText(e.code,180,-40),n.font=p(m.mono(400),26),n.fillStyle=f(`ash`,1),e.name&&n.fillText(e.name,182,2),n.font=p(m.mono(500),22),n.fillStyle=f(`graphite`,1),n.fillText(e.date,182,36),n.strokeStyle=f(`bone`,.9),n.lineWidth=3,n.strokeRect(-158,-26,52,52),n.font=p(m.mono(500),16),n.fillStyle=f(`graphite`,1),n.fillText(`STATUS`,-166,50),n.restore()}n.save(),n.translate(r,i),n.strokeStyle=f(`bone`,.9),n.lineWidth=3,n.beginPath(),n.arc(0,0,22,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(-180,0),n.lineTo(-40,0),n.stroke(),n.beginPath(),n.moveTo(-40,0),n.lineTo(-58,-10),n.lineTo(-58,10),n.closePath(),n.fillStyle=f(`bone`,.9),n.fill(),n.font=p(m.mono(600),26),n.fillStyle=f(`bone`,.95),n.textAlign=`right`,n.fillText(`YOU ARE HERE`,-196,9),n.restore(),n.fillStyle=f(`ash`,.6);let o=[`JAN`,`FEB`,`MAR`,`APR`,`MAY`,`JUN`,`JUL`,`AUG`,`SEP`,`OCT`,`NOV`,`DEC`];for(let e=i,t=0;e>1e3;e-=50,t++){let i=t%6==0;n.fillRect(r-300,e,i?40:18,2),i&&(n.font=p(m.mono(500),20),n.fillText(o[t/6%12],r-250,e+7))}n.fillRect(r-300,1e3,2,i-1e3),n.font=p(m.mono(400,!0),24),n.fillStyle=f(`ash`,.9),n.textAlign=`left`,n.fillText(`critical path (do not deviate)`,r+190,2800),n.strokeStyle=f(`ash`,.7),n.lineWidth=2,n.beginPath(),n.moveTo(r+185,2792),n.lineTo(r+30,2792),n.stroke(),n.save(),n.translate(3700,1500),n.strokeStyle=f(`bone`,.8),n.lineWidth=2,n.beginPath(),n.arc(0,0,70,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,0),n.lineTo(0,95),n.lineTo(-14,0),n.closePath(),n.stroke(),n.fillStyle=f(`bone`,.9),n.beginPath(),n.moveTo(0,-95),n.lineTo(14,0),n.lineTo(-14,0),n.closePath(),n.fill(),n.font=p(m.serif(600),44),n.textAlign=`center`,n.fillText(`N`,0,-110),n.restore(),n.save(),n.translate(3330,3620),n.strokeStyle=f(`bone`,.9),n.lineWidth=3,n.strokeRect(0,0,640,330),n.lineWidth=1.5;for(let e of[70,130,190,250])n.beginPath(),n.moveTo(0,e),n.lineTo(640,e),n.stroke();n.beginPath(),n.moveTo(320,130),n.lineTo(320,330),n.stroke(),n.font=p(m.mono(600),30),n.fillStyle=f(`bone`,1),n.textAlign=`left`,n.fillText(`ROADMAP — AGI, v1.0`,18,46),n.font=p(m.mono(400),20),n.fillStyle=f(`ash`,1),n.fillText(`REV C · SUPERSEDES REV B (ALSO FINE)`,18,108);for(let[e,t,r,i]of[[`DRAWN`,`ALIGNMENT TEAM`,18,168],[`CHECKED`,`—`,338,168],[`APPROVED`,`PENDING`,18,228],[`SCALE`,`NOT TO SCALE`,338,228],[`SHEET`,`1 OF 1`,18,300],[`DATE`,`SOON`,338,300]])n.font=p(m.mono(500),14),n.fillStyle=f(`graphite`,1),n.fillText(e,r,i-26),n.font=p(m.mono(500),22),n.fillStyle=f(`bone`,.95),n.fillText(t,r,i);return n.restore(),t}function E(){let e=4096,t=e/g.size,n=w(e).getContext(`2d`);n.scale(t,t);let i=m.archivo(62,900),s=(e,t,r,a,o,s=118,c=2.3)=>{n.save(),n.translate(t,r),n.rotate(a),n.scale(1,c),n.font=p(i,s),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=o,n.fillText(e,0,0),n.restore()};n.globalCompositeOperation=`lighter`,s(`SHARP`,g.PX,g.SHARP_Y,0,`rgb(255,0,0)`),s(`LEFT`,g.PX,g.LEFT_Y,0,`rgb(0,255,0)`),n.save(),n.strokeStyle=`rgb(0,255,0)`,n.fillStyle=`rgb(0,255,0)`,n.lineWidth=26,n.lineCap=`butt`;let u=g.PX,d=g.LEFT_Y-190;n.beginPath(),n.moveTo(u,d+80),n.lineTo(u,d-20),n.arc(u-70,d-20,70,0,-Math.PI/2,!0),n.lineTo(u-120,d-90),n.stroke(),n.beginPath(),n.moveTo(u-190,d-90),n.lineTo(u-120,d-140),n.lineTo(u-120,d-40),n.closePath(),n.fill(),n.restore(),s(`TURN`,g.TURN_X,g.TURN_Y,-Math.PI/2,`rgb(0,0,255)`),s(`AND`,g.AND_X,g.TURN_Y,-Math.PI/2,`rgb(0,0,255)`,100,1.75),s(`THERE`,g.THERE_X,g.TURN_Y,-Math.PI/2,`rgb(0,255,0)`,100,1.75);let f=n.getImageData(0,0,e,e).data,h=w(e).getContext(`2d`);h.scale(t,t);for(let e of g.ms.slice(0,2))h.save(),h.translate(g.PX-132,e.y),h.strokeStyle=`#fff`,h.lineWidth=11,h.lineCap=`round`,h.lineJoin=`round`,h.beginPath(),h.moveTo(-26,0),h.lineTo(-6,22),h.lineTo(34,-34),h.stroke(),h.restore();let _=h.getImageData(0,0,e,e).data,v=new Uint8Array(e*e*4);for(let e=0;e<v.length;e+=4)v[e]=f[e],v[e+1]=f[e+1],v[e+2]=f[e+2],v[e+3]=_[e+3];let y=new l(v,e,e,c,r);return y.colorSpace=``,y.generateMipmaps=!0,y.minFilter=o,y.magFilter=a,y.flipY=!1,y.needsUpdate=!0,y}var D=null;function O(){return D??={map:k(T(),!0),marks:E()},D}function k(e,t){let n=new s(e);return n.colorSpace=t?u:``,n.generateMipmaps=!0,n.minFilter=o,n.magFilter=a,n.anisotropy=8,n.flipY=!1,n.premultiplyAlpha=!1,n.needsUpdate=!0,n}var A=class e{w;h;static S=1.2*d;cv=document.createElement(`canvas`);c;tex;cam={x:0,y:0,rot:0,zoom:1};constructor(e=2880*d,t=1620*d){this.w=e,this.h=t,this.cv.width=e,this.cv.height=t,this.c=this.cv.getContext(`2d`),this.tex=new s(this.cv),this.tex.colorSpace=u,this.tex.generateMipmaps=!1,this.tex.minFilter=a,this.tex.magFilter=a,this.tex.flipY=!1}begin(e){let t=this.c;this.cam={...e},t.setTransform(1,0,0,1,0,0),t.globalAlpha=1,t.globalCompositeOperation=`source-over`,t.shadowBlur=0,t.setLineDash([]),t.clearRect(0,0,this.w,this.h),this.world()}world(){let{x:t,y:n,rot:r,zoom:i}=this.cam,a=e.S*i,o=Math.cos(r)*a,s=Math.sin(r)*a;this.c.setTransform(o,s,-s,o,this.w/2-(o*t-s*n),this.h/2-(s*t+o*n))}get px(){return 1/this.cam.zoom}upload(){return this.tex.needsUpdate=!0,this.tex}},j=`
uniform vec2 uRes;
uniform sampler2D uMap, uMarks, uOv;
uniform vec4 uCamA, uCamB;   // (x, y, rot, zoom) at t and at t - shutter
uniform float uTaps, uK, uReveal, uT, uTrail, uHeat, uHaze, uDim, uTopo, uPool;
uniform vec4 uMarkOn, uMarkHot;
uniform vec2 uMarkOn2, uMarkHot2; // AND, THERE
uniform vec2 uChecks;        // SRR, PDR check visibility
uniform vec4 uOvCam;         // overlay canvas camera
uniform vec2 uOvSize;
uniform float uOvS;
uniform vec3 uFace;          // centre, radius (world)
uniform vec2 uEye;           // right / left eye glow
uniform float uEyePulse;
uniform vec4 uWave;          // origin, radius, amplitude (contour shockwave)
uniform vec4 uRip;           // beat ripples from the face centre: (radius, amp) x 2
const float MAPN = ${g.size.toFixed(1)};
const float PX = ${g.PX.toFixed(1)};
const float Y0 = ${g.Y0.toFixed(1)};
const float TY = ${g.TURN_Y.toFixed(1)};
const float RT = ${g.RT.toFixed(1)};
const float CHECK_SPLIT = ${((g.ms[0].y+g.ms[1].y)/2).toFixed(1)};
const float WEST_SPLIT = ${((g.TURN_X+g.AND_X)/2).toFixed(1)};
const float EX = ${h.eyeX.toFixed(4)};
const float EY = ${h.eyeY.toFixed(4)};
const float ER = ${h.eyeR.toFixed(4)};
const float SCY = ${h.smileCY.toFixed(4)};
const float SR = ${h.smileR.toFixed(4)};
const float SA0 = ${h.smileA0.toFixed(5)};
const float SA1 = ${h.smileA1.toFixed(5)};
const float SW = ${h.smileW.toFixed(4)};

vec2 toWorld(vec2 fc, vec4 cam) {
  vec2 s = vec2(fc.x, uRes.y - fc.y) - 0.5 * uRes;   // centred, y down
  float fy = s.y / (1.0 + uK * s.y);
  float fx = s.x * (1.0 - uK * fy);
  vec2 f = vec2(fx, fy) / cam.w;
  float c = cos(cam.z), sn = sin(cam.z);
  // inverse of R(rot): R(-rot)
  vec2 w = vec2(c * f.x + sn * f.y, -sn * f.x + c * f.y);
  return cam.xy + w;
}

// distance to the route and arc length at the closest point (negative south of YOU ARE HERE: the run-in
// from under the bureau's page)
vec2 route(vec2 p) {
  float LA = Y0 - (TY + RT);
  float LC = RT * 1.5707963;
  float yA = clamp(p.y, TY + RT, Y0 + 4000.0);
  float dA = length(p - vec2(PX, yA));
  float sA = Y0 - yA;
  vec2 cc = vec2(PX - RT, TY + RT);
  vec2 q = p - cc;
  float phi = clamp(atan(-q.y, q.x), 0.0, 1.5707963);
  vec2 pa = cc + RT * vec2(cos(phi), -sin(phi));
  float dC = length(p - pa);
  float sC = LA + phi * RT;
  float xB = min(p.x, PX - RT);
  float dB = length(p - vec2(xB, TY));
  float sB = LA + LC + (PX - RT - xB);
  vec2 r = vec2(dA, sA);
  if (dC < r.x) r = vec2(dC, sC);
  if (dB < r.x) r = vec2(dB, sB);
  return r;
}

// ---- the terrain: gentle noise + the mask as relief (heights in contour intervals)
float smileDist(vec2 p) {
  vec2 q = p - vec2(0.0, SCY);
  float a = atan(q.y, q.x);
  if (a > SA0 && a < SA1) return abs(length(q) - SR);
  vec2 c0 = vec2(cos(SA0), sin(SA0)) * SR, c1 = vec2(cos(SA1), sin(SA1)) * SR;
  return min(length(q - c0), length(q - c1));
}
float faceH(vec2 p) {
  float r = length(p);
  float edge = smoothstep(1.0, 0.9, r);
  float dome = sqrt(max(0.0, 1.0 - r * r * 0.8));
  float h = (2.6 + 4.4 * dome) * edge;
  float e = min(length(p - vec2(EX, EY)), length(p - vec2(-EX, EY)));
  h -= 4.6 * sqrt(max(0.0, 1.0 - pow(e / (ER * 1.45), 2.0)));
  float s = smileDist(p);
  h -= 3.4 * exp(-pow(s / (SW * 0.95), 2.0));
  return h;
}
float terrain(vec2 w) {
  vec2 q = w + 260.0 * vec2(snoise(w * 0.0007 + vec2(1.3, 9.1)), snoise(w * 0.0007 + vec2(5.2, 0.4)));
  return dot(q, vec2(-0.0042, 0.0052)) + 1.1 * snoise(q * 0.0011 + vec2(3.1, 1.7)) + 0.35 * snoise(w * 0.003 + vec2(7.7, 2.3));
}

float gridCov(float d, float wpx) {
  // d: distance to the line in px; lines never thinner than ~0.8 px (alpha takes over)
  float w = max(wpx, 0.8);
  return (1.0 - smoothstep(w * 0.5 - 0.5, w * 0.5 + 0.5, d)) * min(1.0, wpx / 0.8);
}

vec3 shade(vec2 w, float zoom) {
  vec3 col = C_INK;
  // reveal: the drawing appears from the south
  float rev = smoothstep(uReveal - 40.0, uReveal + 40.0, w.y);
  // drafting grid (40 / 200 units)
  vec2 dmin = abs(fract(w / 40.0 + 0.5) - 0.5) * 40.0 * zoom;
  vec2 dmaj = abs(fract(w / 200.0 + 0.5) - 0.5) * 200.0 * zoom;
  float wmin = min(1.0 * zoom, 1.2), wmaj = min(1.5 * zoom, 1.7);
  float gmin = max(gridCov(dmin.x, wmin), gridCov(dmin.y, wmin));
  float gmaj = max(gridCov(dmaj.x, wmaj), gridCov(dmaj.y, wmaj));
  col = mix(col, C_GRAPHITE, max(0.12 * gmin, 0.3 * gmaj) * rev);

  // terra incognita: contours of the relief
  float region = uTopo * smoothstep(2620.0, 2380.0, w.x) * smoothstep(1500.0, 1760.0, w.y) * rev;
  vec2 p = (w - uFace.xy) / uFace.z;
  float fr = length(p);
  float fm = smoothstep(1.03, 0.97, fr);
  if (uTopo > 0.0) { // uniform branch: fwidth stays defined
    float fh = faceH(p);
    float dw = length(w - uWave.xy);
    float wave = uWave.w * exp(-pow((dw - uWave.z) / 90.0, 2.0));
    float dc = fr * uFace.z;
    float ripF = uRip.y * exp(-pow((dc - uRip.x) / 80.0, 2.0)) + uRip.w * exp(-pow((dc - uRip.z) / 80.0, 2.0));
    wave += ripF;
    float h = terrain(w) * (1.0 - 0.85 * fm) + fh + wave;
    float fwP = max(fwidth(h), 1e-4), fw = fwP * PX_SCALE; // contour interval per physical / logical px
    float f = abs(fract(h + 0.5) - 0.5);
    float lw = mix(1.0, 1.5, fm);
    float line = pxLine(f / fwP, lw * 0.5 - 0.5, lw * 0.5 + 0.5);
    // fine engraved sub-contours on the face (quarter interval)
    float f4 = abs(fract(h * 4.0 + 0.5) - 0.5);
    float fine = pxLine(f4 / (fwP * 4.0), 0.0, 1.0) * sat(1.6 - fw * 9.0) * fm;
    // index contour every 5th interval
    float idx = step(abs(mod(floor(h + 0.5), 5.0)), 0.5);
    float dens = sat(1.7 - fw * 2.2);            // fade where contours get denser than ~2 px
    // hillshade of the face (light from the north-west)
    vec2 e = vec2(0.004, 0.0);
    vec2 g = vec2(faceH(p + e.xy) - faceH(p - e.xy), faceH(p + e.yx) - faceH(p - e.yx)) / (2.0 * e.x);
    vec3 n = normalize(vec3(-g * 0.045, 1.0));
    float lam = dot(n, normalize(vec3(-0.55, -0.7, 0.55)));
    vec3 lineCol = mix(C_GRAPHITE * 0.85, mix(C_ASH * 0.8, C_BONE * 0.75, idx), fm);
    lineCol *= mix(1.0, 0.55 + 0.75 * sat(lam + 0.25), fm);
    // the beat's wavefront lights the contours it passes
    float front = sat(ripF * 1.2) * fm;
    lineCol = mix(lineCol, mix(C_BONE, C_EMBER, 0.35) * 1.1, front);
    float lineA = line * dens * mix(0.7, 1.0, max(idx, sat(ripF * 1.2) * fm));
    col = mix(col, C_INK2 * (0.5 + 1.3 * sat(lam)), 0.85 * fm * region);
    col = mix(col, C_GRAPHITE * (0.45 + 0.6 * sat(lam)), 0.55 * fine * region);
    col = mix(col, lineCol, lineA * region);
    col = mix(col, C_GRAPHITE * 0.5, (1.0 - dens) * 0.6 * region * fm);
  }

  vec2 uv = w / MAPN;
  if (uv.x >= 0.0 && uv.x <= 1.0 && uv.y >= 0.0 && uv.y <= 1.0) {
    vec4 m = texture(uMap, uv);
    col = mix(col, m.rgb, m.a * rev);
    // road markings
    vec4 mk = texture(uMarks, uv);
    vec3 paintCol = C_BONE * 0.95;
    vec3 hotCol = C_SIGNAL * 0.95;
    bool west = w.x < WEST_SPLIT;
    float onG = west ? uMarkOn2.y : uMarkOn.g, hotG = west ? uMarkHot2.y : uMarkHot.g;
    float onB = west ? uMarkOn2.x : uMarkOn.b, hotB = west ? uMarkHot2.x : uMarkHot.b;
    float pr = mk.r * uMarkOn.r, pg = mk.g * onG, pb = mk.b * onB;
    float wear = 0.8 + 0.2 * snoise(w * 0.05);
    col = mix(col, mix(paintCol, hotCol, uMarkHot.r) * wear, pr);
    col = mix(col, mix(paintCol, hotCol, hotG) * wear, pg);
    col = mix(col, mix(paintCol, hotCol, hotB) * wear, pb);
    float chk = mk.a * (w.y > CHECK_SPLIT ? uChecks.x : uChecks.y);
    col = mix(col, C_SIGNAL * 1.3, chk);
  }

  // the eye pits: molten when the face looks at you
  if (fm > 0.0) {
    float d1 = length(p - vec2(EX, EY)) / ER, d2 = length(p - vec2(-EX, EY)) / ER;
    float k1 = uEye.x, k2 = uEye.y;
    float pit1 = smoothstep(1.02, 0.88, d1), pit2 = smoothstep(1.02, 0.88, d2);
    vec3 m1 = heat(0.5 + 0.28 * k1 * (1.0 - d1 * d1)) * (1.0 + 0.5 * uEyePulse);
    vec3 m2 = heat(0.5 + 0.28 * k2 * (1.0 - d2 * d2)) * (1.0 + 0.5 * uEyePulse);
    col = mix(col, m1, pit1 * k1);
    col = mix(col, m2, pit2 * k2);
    col += C_SIGNAL * (0.18 + 0.2 * uEyePulse) * (k1 * exp(-max(d1 - 1.0, 0.0) * 1.6) * (1.0 - pit1) + k2 * exp(-max(d2 - 1.0, 0.0) * 1.6) * (1.0 - pit2));
  }

  col = mix(C_INK, col, uDim);

  // the overlay (labels, schedule), drawn in the flat camera view of uOvCam
  {
    vec2 d = w - uOvCam.xy;
    float c = cos(uOvCam.z), s = sin(uOvCam.z);
    vec2 f = vec2(c * d.x - s * d.y, s * d.x + c * d.y) * uOvCam.w;
    vec2 ouv = (f * uOvS + 0.5 * uOvSize) / uOvSize;
    if (ouv.x > 0.0 && ouv.x < 1.0 && ouv.y > 0.0 && ouv.y < 1.0) {
      vec4 o = texture(uOv, ouv);
      col = mix(col, o.rgb, o.a);
    }
  }

  // the spark's trail along the route (world width ~7px), hot near the head
  vec2 rt = route(w);
  if (rt.y <= uTrail && rt.x < 30.0) {
    float age = (uTrail - rt.y);
    float heat_ = exp(-age / 420.0);
    float wdt = 3.2 + 2.0 * heat_;
    float core = 1.0 - smoothstep(wdt - 1.2 / zoom, wdt + 1.2 / zoom, rt.x);
    vec3 tc = mix(C_BLOOD * 0.9, C_SIGNAL * 1.2, smoothstep(0.0, 0.3, heat_));
    tc = mix(tc, C_EMBER * 2.6, smoothstep(0.55, 1.0, heat_));
    col = mix(col, tc * uHeat, core);
    col += C_SIGNAL * 0.25 * exp(-rt.x / 16.0) * heat_ * uHeat;
  }
  return col;
}

void main() {
  int taps = int(uTaps);
  vec3 acc = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    if (i >= taps) break;
    float k = taps > 1 ? float(i) / float(taps - 1) : 0.0;
    vec4 cam = mix(uCamA, uCamB, k);
    acc += shade(toWorld(FRAG_PX, cam), cam.w);
  }
  vec3 col = acc / float(max(taps, 1));
  // falloff toward the far (top) edge: depth haze into ink
  float top = FRAG_PX.y / uRes.y;
  col = mix(col, C_INK, smoothstep(0.55, 1.05, top) * uHaze);
  // the next plate's field (the lone prompt's pool of light and motes), faded in during the drain
  if (uPool > 0.0) {
    float glow = 0.5 * uPool;
    vec2 p = (vUv - 0.5) * vec2(uRes.x / uRes.y, 1.0);
    col += C_ASH * 0.035 * glow * exp(-dot(p * vec2(0.8, 1.6), p * vec2(0.8, 1.6)) * 4.0);
    vec2 g = p * 18.0 + vec2(0.0, -uT * 0.12);
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    vec2 h = hash22(id);
    vec2 o = (h - 0.5) * 0.7 + 0.08 * vec2(sin(uT * 0.3 + h.x * 6.0), cos(uT * 0.23 + h.y * 6.0));
    float d = length(f - o);
    float on = step(0.86, hash12(id + 7.0));
    col += C_BONE * on * 0.18 * smoothstep(0.035, 0.0, d) * glow;
  }
  fragColor = vec4(col, 1.0);
}`;function M(r,a,o){return new e(j,{uRes:{value:new i(1920,1080)},uMap:{value:r},uMarks:{value:a},uOv:{value:o.tex},uCamA:{value:new n(g.PX,g.Y0,0,1)},uCamB:{value:new n(g.PX,g.Y0,0,1)},uTaps:{value:1},uK:{value:35e-5},uReveal:{value:0},uT:{value:0},uTrail:{value:0},uHeat:{value:1},uHaze:{value:.55},uDim:{value:1},uTopo:{value:1},uPool:{value:0},uMarkOn:{value:new n},uMarkHot:{value:new n},uMarkOn2:{value:new i},uMarkHot2:{value:new i},uChecks:{value:new i},uOvCam:{value:new n(0,0,0,1)},uOvSize:{value:new i(o.w,o.h)},uOvS:{value:A.S},uFace:{value:new t(_.x,_.y,_.r)},uEye:{value:new i},uEyePulse:{value:0},uRip:{value:new n},uWave:{value:new n(0,0,0,0)}})}export{j as a,S as c,T as d,M as f,b as h,g as i,A as l,O as m,v as n,C as o,E as p,_ as r,x as s,y as t,k as u};