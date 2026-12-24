import{n as e}from"./scene-Ceg4NvNz.js";import{Lt as t}from"./three.core-xn72rMvi.js";import{i as n,m as r,r as i,u as a}from"./gl-okQCt6kw.js";import{B as o}from"./util-Dhhm2zbT.js";import{S as s,b as c,d as l,u}from"./_page-DKr8VcYd.js";import{t as d}from"./_era_riso-DlIndY03.js";import{n as f,t as p}from"./riso-drums-BriLH0se.js";import{n as m}from"./riso-C4i8MZ8-.js";var h=12,g=120,_=a+480,v=8,y=60,b=class extends l{edge=0;drums=new p;copies=[];async init(){await super.init(),await this.warm([d]),this.copies=c(this.ctx.lyrics)}draw(e,t){let r=this.drums;r.begin(e);let i=e=>this.edge-e*g;return e.fillStyle=f(`yellow`),e.fillRect(i(1),0,g,n),e.fillStyle=f(`pink`),e.fillRect(i(2),0,g,n),e.fillStyle=f(`blue`),e.fillRect(i(3),0,g,n),r.black.fillStyle=`#ffffff`,r.black.fillRect(i(4),0,g,n),r.end(e),{era:d,gen:s(this.copies,this.ctx.lyrics,t.t),reg:3.5,p:[1,0,0,0]}}react(e,t){return m(this.ctx.audio,e.t,.5,t.p?.[0]??0)}},x=`
uniform sampler2D under;   // entries, as it plays
uniform sampler2D next;    // riso on the cut
uniform sampler2D printed; // the four bands, printed
uniform float uEdge;       // frame px: the leading edge of the first band; -1: after the cut
const float GAP = ${g.toFixed(1)};
const float PAD = ${v.toFixed(1)};
// the riso sheet leaves its foot unprinted (the marks margin): the bands are taken from above it, stretched down
const float MARGIN = ${y.toFixed(1)};
const float H = ${n.toFixed(1)};
void main() {
  float x = FRAG_PX.x;
  vec3 col;
  if (uEdge < 0.0 || x >= uEdge + PAD) col = texture(under, vUv).rgb;
  else if (x >= uEdge - 4.0 * GAP - PAD) col = texture(printed, vec2(vUv.x, (MARGIN + vUv.y * (H - MARGIN)) / H)).rgb;
  else col = texture(next, vUv).rgb;
  fragColor = vec4(col, 1.0);
}`,S=class extends e{handlesTransition=!0;pass;next=r();printed=r();bands;cut=0;async init(){let e=this.ctx.params;if(typeof e.at!=`number`)throw Error(`drums: no resolved at`);this.cut=e.at,this.pass=new i(x,{under:{value:null},next:{value:this.next.texture},printed:{value:this.printed.texture},uEdge:{value:0}}),this.bands=new b({...this.ctx,id:`drums-bands`,params:{},start:this.ctx.start,end:this.ctx.end}),await Promise.all([this.ctx.ensureClip(`riso`),this.bands.init()]);let n=new t(1,1);this.pass.render(this.ctx.renderer,n),n.dispose()}render(e,t){if(!e.under)throw Error(`drums: nothing under the transition`);let n=this.pass.u;if(n.under.value=e.under,e.t>=this.cut)n.uEdge.value=-1;else{this.ctx.renderClip(`riso`,e.t,this.next,e.dt);let t=Math.max(1,Math.round((this.cut-this.ctx.start)*h)),r=Math.min(1,Math.max(0,(o(e.t,h)-(o(this.cut,h)-t))/t));this.bands.edge=r*_,this.bands.render(e,this.printed),n.uEdge.value=this.bands.edge}return this.pass.render(this.ctx.renderer,t),u}dispose(){this.pass.dispose(),this.next.dispose(),this.printed.dispose(),this.bands.dispose()}};export{S as default};