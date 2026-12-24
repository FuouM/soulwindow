import{It as e,J as t,K as n,Lt as r,Pt as i,U as a,ct as o,ft as s,k as c,rt as l,u,w as d}from"./three.core-xn72rMvi.js";import{n as f}from"./common-TM8wKvZD.js";import{i as p,r as m,u as h}from"./gl-okQCt6kw.js";import{r as g}from"./post-CeXCAqwe.js";import{l as _,n as v,r as y}from"./lit-B2htJ9Xm.js";import{t as b}from"./textlayer-6anRNiM-.js";var x=`
uniform mat4 uInvProj;
uniform mat4 uCamWorld;
uniform float uOrtho;
uniform vec3 uZenith, uHorizon, uGround;
uniform float uStars;
uniform float uBand;
uniform vec4 uBody; // dir, angular radius
uniform vec3 uBodyCol;
uniform float uBodyGlow;
uniform vec3 uCoronaCol;
uniform vec2 uPixAng;
void main() {
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir;
  if (uOrtho > 0.5) dir = normalize((uCamWorld * vec4(0.0, 0.0, -1.0, 0.0)).xyz);
  else {
    vec4 v = uInvProj * vec4(ndc, 1.0, 1.0);
    dir = normalize((uCamWorld * vec4(v.xyz / v.w, 0.0)).xyz);
  }
  float e = dir.y;
  vec3 c = e >= 0.0 ? mix(uHorizon, uZenith, uBand > 0.0 ? 1.0 - exp(-e / uBand) : pow(sat(e), 0.55)) : mix(uHorizon, uGround, sat(-e * 6.0));
  if (uStars > 0.0 && e > 0.02) {
    // a star field fixed to the sky: one cell per pixel of angle, a few cells lit
    vec2 sph = vec2(atan(dir.z, dir.x), asin(clamp(e, -1.0, 1.0)));
    vec2 cell = floor(sph / uPixAng);
    float h = hash12(cell);
    float lit = step(1.0 - 0.005 * uStars, h) * sat(e * 4.0);
    c += vec3(0.9, 0.92, 1.0) * lit * (0.6 + 1.4 * hash12(cell + 17.0));
  }
  if (uBody.w > 0.0) {
    vec3 bd = normalize(uBody.xyz);
    float a = acos(clamp(dot(dir, bd), -1.0, 1.0)) / uBody.w;
    if (a < 1.0) c = uBodyCol;
    else c += uBodyCol * 0.08 * exp(-(a - 1.0) * 3.0 / max(uBodyGlow, 1e-3));
    if (a >= 1.0 && dot(uCoronaCol, uCoronaCol) > 0.0) {
      // the corona: a thin bright ring on the rim, a halo and streamers that reach out along seven rays
      vec3 bu = normalize(cross(bd, vec3(0.0, 1.0, 0.0)));
      vec3 bv = cross(bd, bu);
      float ang = atan(dot(dir, bv), dot(dir, bu));
      float ray = 0.55 + 0.45 * sin(ang * 7.0 + 0.8) * sin(ang * 3.0 + 2.1);
      float ring = exp(-(a - 1.0) * 14.0);
      float halo = exp(-(a - 1.0) * 2.2) * ray;
      c += uCoronaCol * (1.4 * ring + 0.55 * halo + 0.18 * halo * halo);
    }
  }
  fragColor = vec4(c, 1.0);
}`,S=`
uniform sampler2D uSrc;
uniform vec2 uTexel;
uniform float uThreshold; // < 0: no threshold
void main() {
  vec3 c = texture(uSrc, vUv).rgb * 4.0;
  c += texture(uSrc, vUv + vec2(-1.0, -1.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2( 1.0, -1.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2(-1.0,  1.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2( 1.0,  1.0) * uTexel).rgb;
  c /= 8.0;
  if (uThreshold >= 0.0) c = max(c - uThreshold, 0.0);
  fragColor = vec4(c, 1.0);
}`,C=`
uniform sampler2D uSrc;
uniform sampler2D uBase;
uniform vec2 uTexel;
void main() {
  vec3 c = vec3(0.0);
  c += texture(uSrc, vUv + vec2(-2.0, 0.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2( 2.0, 0.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2(0.0, -2.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2(0.0,  2.0) * uTexel).rgb;
  c += texture(uSrc, vUv + vec2(-1.0, -1.0) * uTexel).rgb * 2.0;
  c += texture(uSrc, vUv + vec2( 1.0, -1.0) * uTexel).rgb * 2.0;
  c += texture(uSrc, vUv + vec2(-1.0,  1.0) * uTexel).rgb * 2.0;
  c += texture(uSrc, vUv + vec2( 1.0,  1.0) * uTexel).rgb * 2.0;
  fragColor = vec4(c / 12.0 + texture(uBase, vUv).rgb, 1.0);
}`,w=`
// the inverse of the engine's tone shoulder below its white blend, so the frame arrives on screen as written here
vec3 unshoulder(vec3 y) {
  const float k = 0.72;
  vec3 x = k - (1.0 - k) * log(max(1.0 - (y - k) / (1.0 - k), 1e-4));
  return mix(y, x, step(k, y));
}`,T=`
${g}
uniform sampler2D uHdr, uBloom, uText, uOver, uTop;
uniform vec4 uRect;
uniform float uExposure, uBloomK, uLevels, uCrt, uFade, uScreen;
vec3 aces(vec3 x) { return sat((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)); }
${w}
void main() {
  vec2 q = (gl_FragCoord.xy - uRect.xy) / uRect.zw;
  float edge = 1.0;
  if (uCrt > 0.0) {
    vec2 c = q * 2.0 - 1.0;
    c *= 1.0 + uCrt * vec2(0.035, 0.05) * (c.yx * c.yx);
    q = c * 0.5 + 0.5;
    vec2 d = min(q, 1.0 - q);
    edge = sat(min(d.x * 640.0, d.y * 360.0) / (8.0 * uCrt + 1e-3));
    if (q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) edge = 0.0;
  }
  q = clamp(q, 0.0, 0.99999);
  ivec2 t = ivec2(floor(q * vec2(${y}.0, ${v}.0)));
  vec2 tc = (vec2(t) + 0.5) / vec2(${y}.0, ${v}.0);
  vec3 hdr = texelFetch(uHdr, t, 0).rgb + texture(uBloom, tc).rgb * uBloomK;
  vec3 s = toSRGB(aces(hdr * uExposure));
  vec4 tx = texelFetch(uText, t, 0);
  s = mix(s, tx.rgb, tx.a);
  // the overlay: a 3D layer over the interface (an object on a window's title bar), alpha 0 where it is empty
  vec4 ov = texelFetch(uOver, t, 0);
  s = mix(s, toSRGB(aces(ov.rgb * uExposure)), step(0.5, ov.a));
  // the top layer: over the overlay too
  vec4 tp = texelFetch(uTop, t, 0);
  s = mix(s, tp.rgb, tp.a);
  if (uScreen < 0.5) {
    // the dither: quantize every channel with an ordered threshold
    s = sat(floor(s * uLevels + bayer4(vec2(t))) / uLevels);
  }
  if (uCrt > 0.0) {
    float row = fract(q.y * ${v}.0);
    s *= mix(1.0, 0.72 + 0.28 * smoothstep(0.0, 0.5, row) * smoothstep(1.0, 0.5, row), uCrt);
    vec2 c = q * 2.0 - 1.0;
    s *= mix(1.0, 1.0 - 0.35 * dot(c * c, vec2(0.5)), uCrt);
  }
  s *= edge * (1.0 - uFade);
  vec3 lin = toLinear(s);
  fragColor = vec4(uScreen > 0.5 ? lin : unshoulder(min(lin, vec3(0.99))), 1.0);
}`,E=typeof location<`u`&&new URLSearchParams(location.search).get(`hdr`)===`float`?d:c,D=class{w;h;rt;full;screenRT=null;overRT=null;overOn=!1;get screen(){return this.screenRT??=new r(y,v,{type:c,format:s,minFilter:l,magFilter:l,depthBuffer:!1,generateMipmaps:!1})}mips=[];ups=[];skyPass=new m(x,{uInvProj:{value:new t},uCamWorld:{value:new t},uOrtho:{value:0},uZenith:{value:new u},uHorizon:{value:new u},uGround:{value:new u},uStars:{value:0},uBand:{value:0},uBody:{value:new e},uBodyCol:{value:new u},uBodyGlow:{value:1},uCoronaCol:{value:new u(0,0,0)},uPixAng:{value:new i(.001,.001)}});down=new m(S,{uSrc:{value:null},uTexel:{value:new i},uThreshold:{value:-1}});up=new m(C,{uSrc:{value:null},uBase:{value:null},uTexel:{value:new i}});out=new m(T,{uHdr:{value:null},uBloom:{value:null},uText:{value:null},uOver:{value:null},uTop:{value:null},uRect:{value:new e},uExposure:{value:1},uBloomK:{value:.6},uLevels:{value:24},uCrt:{value:0},uFade:{value:0},uScreen:{value:0}});blank=new b;constructor(e=y,t=v){if(this.w=e,this.h=t,this.full=e===y&&t===v,this.rt=new r(e,t,{type:E,format:s,minFilter:l,magFilter:l,depthBuffer:!0,generateMipmaps:!1}),!this.full)return;let n=(e,t)=>new r(e,t,{type:c,format:s,minFilter:a,magFilter:a,depthBuffer:!1,generateMipmaps:!1});for(let e=1;e<=5;e++)this.mips.push(n(Math.max(1,y>>e),Math.max(1,v>>e)));for(let e=1;e<=4;e++)this.ups.push(n(Math.max(1,y>>e),Math.max(1,v>>e)));this.blank.commit()}renderOver(e,t,n){this.overRT??=new r(this.w,this.h,{type:E,format:s,minFilter:l,magFilter:l,depthBuffer:!0,generateMipmaps:!1});let i=e.getClearColor(new u),a=e.getClearAlpha();e.setRenderTarget(this.overRT),e.setClearColor(0,0),e.clear(!0,!0,!1),e.render(t,n),e.setClearColor(i,a),this.overOn=!0}render(e,t,r,i){r.updateMatrixWorld();let a=this.skyPass.u;if(r instanceof o){r.updateProjectionMatrix(),a.uInvProj.value.copy(r.projectionMatrixInverse);let e=n.degToRad(r.fov)/this.h;a.uPixAng.value.set(e,e),a.uOrtho.value=0}else a.uOrtho.value=1;a.uCamWorld.value.copy(r.matrixWorld),a.uZenith.value.copy(_(i.zenith)),a.uHorizon.value.copy(_(i.horizon)),a.uGround.value.copy(_(i.ground)),a.uStars.value=i.stars??0,a.uBand.value=i.glowBand??0;let s=i.body;s?(a.uBody.value.set(s.dir.x,s.dir.y,s.dir.z,s.r),a.uBodyCol.value.copy(_(s.colour)).multiplyScalar(s.strength),a.uBodyGlow.value=s.glow??1,a.uCoronaCol.value.copy(_(s.corona?.colour??0)).multiplyScalar(s.corona?.strength??0)):(a.uBody.value.set(0,1,0,0),a.uCoronaCol.value.setRGB(0,0,0)),this.skyPass.render(e,this.rt);let c=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),e.clearDepth(),e.render(t,r),e.autoClear=c}renderInFront(e,t,n){let r=e.autoClear;e.autoClear=!1,e.setRenderTarget(this.rt),e.clearDepth(),e.render(t,n),e.autoClear=r}bloom(e,t){let n=this.rt.texture,r=y,i=v;this.mips.forEach((a,o)=>{this.down.u.uSrc.value=n,this.down.u.uTexel.value.set(1/r,1/i),this.down.u.uThreshold.value=o===0?t:-1,this.down.render(e,a),n=a.texture,r=a.width,i=a.height});for(let t=this.ups.length-1;t>=0;t--){let n=this.ups[t],r=t===this.ups.length-1?this.mips[t+1]:this.ups[t+1];this.up.u.uSrc.value=r.texture,this.up.u.uBase.value=this.mips[t].texture,this.up.u.uTexel.value.set(1/r.width,1/r.height),this.up.render(e,n)}return this.ups[0].texture}setOut(e,t,n){if(!this.full)throw Error(`lit view: a sized view (a window) has no output pass: blit its target into a full view`);let r=this.out.u;r.uHdr.value=this.rt.texture,r.uBloom.value=this.bloom(e,t.threshold??1),r.uText.value=(n??this.blank).tex,r.uOver.value=this.overOn&&this.overRT?this.overRT.texture:this.blank.tex,this.overOn=!1,r.uTop.value=t.top===void 0?this.blank.tex:t.top.tex,r.uExposure.value=t.exposure??1,r.uBloomK.value=t.bloom??.35,r.uLevels.value=t.levels??24,r.uCrt.value=t.crt??0,r.uFade.value=t.fade??0}present(e,t,n={},r=null,i=0,a=0,o=h,s=p){this.setOut(e,n,r);let c=t.height,l={x:i*f,y:c-(a+s)*f,w:o*f,h:s*f};this.out.u.uScreen.value=0,this.out.u.uRect.value.set(l.x,l.y,l.w,l.h),this.out.render(e,t,!1,l)}toScreen(e,t={},n=null){return this.setOut(e,t,n),this.out.u.uScreen.value=1,this.out.u.uRect.value.set(0,0,y,v),this.out.render(e,this.screen),this.screen.texture}dispose(){this.rt.dispose(),this.overRT?.dispose(),this.screenRT?.dispose();for(let e of[...this.mips,...this.ups])e.dispose();this.skyPass.dispose(),this.down.dispose(),this.up.dispose(),this.out.dispose(),this.blank.dispose()}};function O(e,t,n){let r=t.matrixWorldAutoUpdate,i=e.shadowMap.autoUpdate;t.updateMatrixWorld(),t.matrixWorldAutoUpdate=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;try{n()}finally{t.matrixWorldAutoUpdate=r,e.shadowMap.autoUpdate=i,e.shadowMap.needsUpdate=!1}}export{w as n,O as r,D as t};