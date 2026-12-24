import{n as e}from"./scene-Ceg4NvNz.js";import{Lt as t}from"./three.core-xn72rMvi.js";import{r as n}from"./gl-okQCt6kw.js";import{B as r,i}from"./util-Dhhm2zbT.js";import{u as a}from"./_page-DKr8VcYd.js";var o=24,s=6,c=e=>{let t=i(e);return t*t*t*(t*(6*t-15)+10)},l=`
uniform sampler2D under;   // bored before the cut, tiny after it
uniform float uTheme;      // p: 0 dark .. 1 light
uniform float uAfter;      // 1 after the cut
void main() {
  vec3 c = texture(under, vUv).rgb;
  float lum = dot(c, vec3(0.299, 0.587, 0.114));
  // grays flip, colours keep their hue
  float sat = max(max(c.r, c.g), c.b) - min(min(c.r, c.g), c.b);
  float w = 1.0 - smoothstep(0.12, 0.35, sat);
  // bored is dark and goes to light with p; tiny is light and comes from dark: its lightness at p is bored's at 1 - p
  float lum2 = uAfter > 0.5 ? mix(1.0 - lum, lum, uTheme * w + (1.0 - w)) : mix(lum, 1.0 - lum, uTheme * w);
  fragColor = vec4(clamp(c + (lum2 - lum), 0.0, 1.0), 1.0);
}`,u=class extends e{handlesTransition=!0;pass;cut=0;async init(){let e=this.ctx.params;if(typeof e.at!=`number`)throw Error(`theme: no resolved at`);this.cut=e.at,this.pass=new n(l,{under:{value:null},uTheme:{value:0},uAfter:{value:0}});let r=new t(1,1);this.pass.render(this.ctx.renderer,r),r.dispose()}render(e,t){if(!e.under)throw Error(`theme: nothing under the transition`);let n=this.pass.u;n.under.value=e.under;let i=r(e.t,o)-r(this.cut,o),l=e.t<this.cut;return n.uTheme.value=c(.5+(l?Math.min(i,-1)+1:i)/s),n.uAfter.value=+!l,this.pass.render(this.ctx.renderer,t),a}dispose(){this.pass.dispose()}};export{u as default};