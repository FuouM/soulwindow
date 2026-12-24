import{Ft as e,Pt as t}from"./three.core-xn72rMvi.js";import{n}from"./scene-Ceg4NvNz.js";import{n as r}from"./post-CeXCAqwe.js";import{a as i,f as a,i as o,m as s,r as c,u as l}from"./gl-okQCt6kw.js";import{s as u,t as d}from"./type-ntSXTVii.js";function f(e){let t=t=>.5-.5*Math.cos(Math.PI*t/e),n=new Float32Array(e),r=new Float32Array(e),i=new Float32Array(e);for(let a=0;a<e;a++){let e=Math.tan(t(a+.5)*Math.PI/4);n[a]=e,r[a]=Math.hypot(1,e),i[a]=t(a+1)-t(a)}return{slope:n,path:r,weight:i}}function p(e,t,n,r){let i=Math.ceil(e/r)-1;return{states:i,w:t,h:Math.max(1,Math.ceil(i/2))*4*n}}var m=`
uniform sampler2D emit, walls;
uniform bool uWalls, uPremult;
uniform float uGain, uThreshold, uSolid;
uniform vec2 uGrid;
void main() {
  vec4 e = vec4(0.0);
  float w = 0.0;
  for (int j = 0; j < 4; j++) for (int i = 0; i < 4; i++) {
    vec2 uv = vUv + (vec2(i, j) - 1.5) * 0.25 / uGrid;
    vec4 c = texture(emit, uv);
    if (uPremult) c.rgb *= c.a;
    float l = max(c.r, max(c.g, c.b));
    c.rgb *= max(0.0, l - uThreshold) / max(l, 1e-5);
    e += c;
    if (uWalls) w += texture(walls, uv).a;
  }
  float open = (1.0 - sat(e.a / 16.0) * uSolid) * (1.0 - sat(w / 16.0));
  fragColor = vec4(clamp(e.rgb / 16.0 * uGain, 0.0, 4000.0), 1.0 - open);
}`;function h(e,t){return`
#define DIRS ${e}
#define BLOCK ${t}
uniform sampler2D cells;
uniform float slope[DIRS], path[DIRS];
uniform vec3 uSky;
uniform ivec2 uGrid;
ivec2 span(int axis) { return axis == 0 ? uGrid : uGrid.yx; }
// 1 inside the picture, down to 0 half a cell outside: what a read between two rows gives when nothing lies outside
float inside(float row, float rows) { return sat(min(row, rows - row) + 0.5); }
vec4 cellAt(int axis, int back, int col, float row) {
  ivec2 n = span(axis);
  float c = float(back == 1 ? n.x - 1 - col : col) + 0.5;
  vec2 p = axis == 0 ? vec2(c, row) : vec2(row, c);
  return texture(cells, p / vec2(uGrid)) * inside(row, float(n.y));
}
// a slanted path through a cell is longer: the factor on the light and the cover of the cell, (1 - (1 - a)^len) / a.
// The polynomial is within 1.3 % of it for the lengths 1 to 1.42, with no pow.
float slant(float a, float len) { return len + (1.0 - len) * a * (0.5 + 0.5 * a); }
vec4 through(vec4 cell, float len) { return cell * slant(cell.a, len); }
// the light that entered block b (b > 0): state b - 1 lies in the texture of its parity
vec3 entered(sampler2D states, int axis, int b, int g, int k, float row) {
  ivec2 n = span(axis);
  float y = float(((b - 1) / 2) * 4 * DIRS + g * DIRS + k) + 0.5;
  vec3 v = texture(states, vec2(row / float(n.y), y / float(textureSize(states, 0).y))).rgb;
  return mix(uSky, v, inside(row, float(n.y)));
}
// the light that arrives at a cell from direction k of group g
vec3 arrive(sampler2D even, sampler2D odd, int axis, int g, int k, int col, float row) {
  int back = g & 1, b = col / BLOCK, s = col - b * BLOCK;
  float m = (g & 2) == 0 ? slope[k] : -slope[k], open = 1.0;
  vec3 light = vec3(0.0);
  for (int q = 1; q <= s; q++) {
    vec4 c = through(cellAt(axis, back, col - q, row + m * float(q)), path[k]);
    light += open * c.rgb;
    open *= 1.0 - c.a;
  }
  float r = row + m * float(s + 1);
  vec3 far = uSky;
  if (b > 0) far = ((b - 1) & 1) == 0 ? entered(even, axis, b, g, k, r) : entered(odd, axis, b, g, k, r);
  return light + open * far;
}`}var g=(e,t)=>`
${h(e,t)}
uniform sampler2D before;
uniform int uAxis, uBlock;
uniform float weight[DIRS], uSpread;
vec3 leave(int g, int k, int col, float row) {
  vec3 light = arrive(before, before, uAxis, g, k, col, row);
  vec4 c = through(cellAt(uAxis, g & 1, col, row), path[k]);
  return c.rgb + (1.0 - c.a) * light;
}
void main() {
  int y = int(gl_FragCoord.y) % (4 * DIRS), g = y / DIRS, k = y - g * DIRS;
  int col = (uBlock + 1) * BLOCK - 1;
  float row = gl_FragCoord.x;
  vec3 v = leave(g, k, col, row);
  if (uSpread > 0.0) {
    // light leaks to the directions next to it, by the width that they share
    float f = uSpread * 0.125 * float(DIRS);
    vec3 a = v;
    if (k > 0) v += f * (weight[k - 1] + weight[k]) * (leave(g, k - 1, col, row) - a);
    if (k < DIRS - 1) v += f * (weight[k + 1] + weight[k]) * (leave(g, k + 1, col, row) - a);
  }
  fragColor = vec4(v, 1.0);
}`,_=(e,t)=>`
${h(e,t)}
uniform sampler2D evenX, oddX, evenY, oddY;
uniform float weight[DIRS];
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  vec3 sum = vec3(0.0);
  for (int g = 0; g < 4; g++) {
    ivec2 col = (g & 1) == 1 ? uGrid - 1 - p : p;
    for (int k = 0; k < DIRS; k++) {
      sum += weight[k] * arrive(evenX, oddX, 0, g, k, col.x, gl_FragCoord.y);
      sum += weight[k] * arrive(evenY, oddY, 1, g, k, col.y, gl_FragCoord.x);
    }
  }
  fragColor = vec4(sum / 8.0, 1.0);
}`,v=`
uniform sampler2D picture, light;
uniform float uAmbient, uAmount, uHaze;
void main() {
  vec4 p = texture(picture, vUv);
  vec3 l = texture(light, vUv).rgb;
  fragColor = vec4(p.rgb * (uAmbient + uAmount * l) + uHaze * l, p.a);
}`,y=class{light;shapes;states;count;cells;state;sum;look;rows;constructor(n={}){let{cell:r=4,dirs:i=16,block:a=8,spread:u=.03}=n;if(!(r>=1))throw Error(`Radiance: cell must be 1 px or more, got ${r}`);if(!Number.isInteger(i)||i<2||i>64)throw Error(`Radiance: dirs must be a whole number from 2 to 64, got ${i}`);if(!Number.isInteger(a)||a<1||a>32)throw Error(`Radiance: block must be a whole number from 1 to 32, got ${a}`);let d=Math.round(l/r),h=Math.round(o/r),y={pxScale:1,depthBuffer:!1};this.rows=4*i,this.shapes=s(d,h,y),this.light=s(d,h,y),this.states=[],this.count=[];for(let[e,t]of[[d,h],[h,d]]){let n=p(e,t,i,a);this.count.push(n.states),this.states.push([s(n.w,n.h,y),s(n.w,n.h,y)])}let b=f(i),x=new t(d,h),S={cells:{value:this.shapes.texture},slope:{value:b.slope},path:{value:b.path},weight:{value:b.weight},uSky:{value:new e},uGrid:{value:x}};this.cells=new c(m,{emit:{value:null},walls:{value:null},uWalls:{value:!1},uPremult:{value:!0},uGain:{value:1},uThreshold:{value:0},uSolid:{value:1},uGrid:{value:x}}),this.state=new c(g(i,a),{...S,before:{value:null},uAxis:{value:0},uBlock:{value:0},uSpread:{value:1-(1-u)**a}});let[C,w]=this.states;this.sum=new c(_(i,a),{...S,evenX:{value:C[0].texture},oddX:{value:C[1].texture},evenY:{value:w[0].texture},oddY:{value:w[1].texture}}),this.look=new c(v,{picture:{value:null},light:{value:this.light.texture},uAmbient:{value:0},uAmount:{value:1},uHaze:{value:0}})}solve(e,t){let n=this.cells.u;n.emit.value=t.emit,n.walls.value=t.walls??null,n.uWalls.value=!!t.walls,n.uPremult.value=t.premult??!0,n.uGain.value=t.gain??1,n.uThreshold.value=t.threshold??0,n.uSolid.value=t.solid??1,this.sum.u.uSky.value.set(...t.sky??[0,0,0]),this.cells.render(e,this.shapes);let r=this.state.u;for(let t=0;t<2;t++){r.uAxis.value=t;let n=this.states[t],i=this.count[t];for(let t=0;t<i;t++){let i=n[t&1];r.uBlock.value=t,r.before.value=n[t+1&1].texture,this.state.render(e,i,!1,{x:0,y:(t>>1)*this.rows,w:i.width,h:this.rows})}}return this.sum.render(e,this.light),this.light.texture}apply(e,t,n,r={}){let i=this.look.u;i.picture.value=t,i.uAmbient.value=r.ambient??0,i.uAmount.value=r.amount??1,i.uHaze.value=r.haze??0,this.look.render(e,n)}dispose(){for(let e of[this.cells,this.state,this.sum,this.look])e.dispose();for(let e of[this.shapes,this.light,...this.states.flat()])e.dispose()}},b=8,x=`
uniform sampler2D cells;
void main() {
  vec2 grid = vec2(textureSize(cells, 0));
  vec3 sum = vec3(0.0);
  const int RAYS = 512;
  for (int i = 0; i < RAYS; i++) {
    float a = 6.28318530718 * (float(i) + 0.5) / float(RAYS), open = 1.0;
    vec2 dir = vec2(cos(a), sin(a)), p = gl_FragCoord.xy + dir * 0.75;
    for (int s = 0; s < 1200 && open > 1e-3; s++) {
      vec2 edge = min(p, grid - p) + 0.5;
      if (min(edge.x, edge.y) <= 0.0) break;
      vec4 c = texture(cells, p / grid) * sat(edge.x) * sat(edge.y);
      float k = c.a > 1e-4 ? (1.0 - pow(1.0 - min(c.a, 1.0), 0.5)) / c.a : 0.5;
      sum += open * c.rgb * k;
      open *= 1.0 - c.a * k;
      p += dir * 0.5;
    }
  }
  fragColor = vec4(sum / float(RAYS), 1.0);
}`,S=`
uniform sampler2D a, b;
uniform float uDiff;
void main() {
  vec3 v = texture(a, vUv).rgb;
  if (uDiff > 0.0) v = abs(v - texture(b, vUv).rgb) * uDiff;
  fragColor = vec4(v, 1.0);
}`,C=class extends n{look=new y({cell:4});check=new y({cell:b});emit=new i;walls=new i;note=new i;paper=s();truth=s(this.check.light.width,this.check.light.height,{pxScale:1,depthBuffer:!1});march=new c(x,{cells:{value:null}});show=new c(S,{a:{value:null},b:{value:null},uDiff:{value:0}});disc(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,Math.PI*2),e.fill()}lamps(){this.emit.clear(),this.walls.clear();let e=this.emit.ctx,t=this.walls.ctx;this.disc(e,440,360,36,`#ff9a3c`),this.disc(e,1480,760,56,`#46a6ff`),this.disc(e,1e3,160,16,`#fff4e0`),t.fillStyle=`#000`,t.fillRect(704,360,32,240),t.fillRect(936,588,208,24),t.fillRect(1248,288,64,64),t.fillRect(1672,320,16,320);for(let e=0;e<9;e++)t.fillRect(552+e*56,732,16,16);this.disc(t,800,860,64,`#000`),this.disc(t,1320,940,44,`rgba(0,0,0,0.4)`)}type(){this.emit.clear(),this.walls.clear();let e=this.emit.ctx,t=this.walls.ctx;e.textAlign=`center`,e.font=u(d.archivo(100,700),250),e.fillStyle=`#ff5a36`,e.fillText(`LIGHT`,l/2,520),t.fillStyle=`#000`;for(let e=0;e<22;e++)t.fillRect(60+e*84,640,22,40)}error(e){let{width:t,height:n}=this.truth,r=t*n*4,i=i=>{let a=new Uint16Array(r);return e.readRenderTargetPixels(i,0,0,t,n,a),a},a=e=>{let t=e>>10&31,n=e&1023;return t?2**(t-15)*(1+n/1024):n*2**-24},o=i(this.check.light),s=i(this.truth),c=i(this.check.shapes),l=0,u=0,d=0,f=0;for(let e=0;e<r;e++){if(e%4==3||a(c[e|3])>.05)continue;let t=a(o[e]),n=a(s[e]);l+=(t-n)**2,u+=n*n,d+=t,f+=n}return{rms:Math.sqrt(l/u),energy:d/f}}render(e,t){let n=this.ctx.renderer,i=Math.min(4,Math.floor(e.lt*5+1e-6));i===1?this.type():this.lamps();let o=this.emit.upload(),s=this.walls.upload(),c=``;if(i<2)this.look.solve(n,{emit:o,walls:s,gain:i?1.3:7}),a(n,this.paper,[.62,.6,.56]),this.look.apply(n,this.paper.texture,t,{ambient:.02,amount:1}),this.ctx.comp.draw(n,s,t),this.ctx.comp.draw(n,o,t);else if(this.check.solve(n,{emit:o,walls:s,gain:7}),i>2&&(this.march.u.cells.value=this.check.shapes.texture,this.march.render(n,this.truth)),this.show.u.a.value=i===3?this.truth.texture:this.check.light.texture,this.show.u.b.value=this.truth.texture,this.show.u.uDiff.value=i===4?8:0,this.show.render(n,t),c=i===2?`sweep`:`march, 512 rays`,i===4){let e=this.error(n);c=`difference x 8   rms ${(100*e.rms).toFixed(2)} %   energy ${(100*e.energy).toFixed(2)} %`}return c&&(this.note.clear(),this.note.ctx.font=u(d.mono(500),40),this.note.ctx.fillStyle=`#fff`,this.note.ctx.fillText(c,48,1040),this.ctx.comp.draw(n,this.note.upload(),t)),r}dispose(){this.look.dispose(),this.check.dispose(),this.emit.dispose(),this.walls.dispose(),this.note.dispose(),this.paper.dispose(),this.truth.dispose(),this.march.dispose(),this.show.dispose()}};export{C as default};