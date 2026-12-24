import{r as e}from"./scene-Ceg4NvNz.js";import{ot as t}from"./three.core-xn72rMvi.js";import{r as n}from"./gl-okQCt6kw.js";import{t as r}from"./lines-Dl51iRj9.js";import{n as i}from"./palette-BZyMhlzY.js";import{a,n as o,r as s}from"./hbtext-DKDovh-b.js";var c=i.graphite,l=`
uniform float neg;   // 0 paper, 1 film negative
uniform float lamp;  // light table brightness
uniform float uvx;   // x of the UV lamp edge (px), < 0 off
uniform sampler2D under; // with useUnder: the frame not yet swept, right of the lamp
uniform float useUnder;
void main() {
  vec2 p = FRAG_PX;
  // crepe exam paper: fine horizontal creases and fibre
  float crease = fbm(vec2(p.x * 0.0025, p.y * 0.045), 3) * 0.5 + 0.5;
  float fibre = hash12(floor(p * 0.75)) - 0.5;
  vec3 paper = C_BONE * (0.955 + 0.04 * crease + 0.014 * fibre);
  // light table: a little brighter in the middle
  vec2 q = (p - vec2(960.0, 540.0)) / vec2(1100.0, 760.0);
  paper *= 1.0 - 0.06 * dot(q, q);
  vec3 film = vec3(0.010, 0.012, 0.014) * (0.8 + 0.4 * crease) + 0.004 * fibre;
  vec3 col = mix(paper * lamp, film, neg);
  if (uvx >= 0.0) {
    float d = p.x - uvx;
    if (useUnder > 0.5 && d > 0.0) col = texture(under, vUv).rgb;
    // the violet light of the lamp, on both sides of its edge
    col += C_ACID * 0.35 * exp(-abs(d) * 0.02);
  }
  fragColor = vec4(col, 1.0);
}`,u=class{hb;atlas;sans;serif;dot;calls;paper=new n(l,{neg:{value:0},lamp:{value:1},uvx:{value:-1},under:{value:null},useUnder:{value:0}});lines=new r(2e4,{screen2D:!0,blend:`normal`});over=new r(4e4,{screen2D:!0,blend:`normal`});cuts;ink;top;constructor(e,n,r,i,a,o){this.hb=e,this.atlas=n,this.sans=r,this.serif=i,this.dot=a,this.calls=o,this.cuts=new s(n,4e3),this.ink=new s(n,16e3),this.top=new s(n,4e3);for(let e of[this.lines,this.over,this.cuts,this.ink,this.top])e.cam2D=new t(-1,1,1,-1,-1,1)}begin(e={}){this.paper.u.neg.value=e.neg??0,this.paper.u.lamp.value=e.lamp??1,this.paper.u.uvx.value=e.uvx??-1,this.paper.u.under.value=e.under??null,this.paper.u.useUnder.value=+!!e.under,this.lines.clear(),this.over.clear(),this.cuts.clear(),this.ink.clear(),this.top.clear()}end(e,t,n={}){(n.paper??!0)&&this.paper.render(e,t),this.cuts.render(e,t),this.lines.render(e,t),this.ink.render(e,t),this.over.render(e,t),this.top.render(e,t)}rule(e,t,n,r,i=1,a=c,o=1){this.lines.seg2(e,t,n,r,i,a,o)}},d={sans:`noto-sans-jp-wght`,serif:`noto-serif-jp-wght`,dot:`fusion-pixel12-ja`,latin:`noto-sans-wght`},f=e(async e=>{let t=await a(e.asset(`igaku-hb`)),[n,r,i,s]=await Promise.all([t.font(e.asset(d.sans)),t.font(e.asset(d.serif)),t.font(e.asset(d.dot)),fetch(e.asset(`calls`)).then(e=>e.json())]),c=new o(e.renderer);return c.varStep=25,new u(t,c,n,r,i,s)});export{u as n,f as r,d as t};