import{r as e}from"./gl-okQCt6kw.js";import{Lt as t,U as n,k as r}from"./three.core-xn72rMvi.js";import{n as i,r as a}from"./lit-B2htJ9Xm.js";import{t as o}from"./textlayer-6anRNiM-.js";import{m as s}from"./util-Dhhm2zbT.js";var c=60;function l(e,t){let n=s,r=(t,n,r)=>{t>=0&&n>=0&&t<a&&n<i&&e.rect(t,n,1,1,r)},o=(e,t,n,i)=>{let a=Math.max(Math.abs(n-e),Math.abs(i-t),1);for(let o=0;o<=a;o++){let s=Math.round(e+(n-e)*o/a),c=Math.round(t+(i-t)*o/a);r(s+1,c+1,`#10141c`),r(s,c,`#e8f2ff`)}};for(let e=0;e<13;e++){let r=(e+.35*n(e,3))/13*Math.PI*2,s=t[0],c=t[1];for(let t=0;t<40;t++){let l=10+16*n(e,t);r+=(n(e,t+50)-.5)*.5;let u=s+Math.cos(r)*l,d=c+Math.sin(r)*l;if(o(Math.round(s),Math.round(c),Math.round(u),Math.round(d)),n(e,t+90)<.22){let i=r+(n(e,t+7)<.5?-1:1)*(.5+.4*n(t,e));o(Math.round(u),Math.round(d),Math.round(u+Math.cos(i)*14),Math.round(d+Math.sin(i)*14))}if(s=u,c=d,s<-10||c<-10||s>a+10||c>i+10)break}}for(let e of[9,22])for(let r=0;r<13;r++){if(n(r,e)<.35)continue;let i=r/13*Math.PI*2,a=(r+1)/13*Math.PI*2,s=e*(.85+.3*n(r,e+1));o(Math.round(t[0]+Math.cos(i)*s),Math.round(t[1]+Math.sin(i)*s),Math.round(t[0]+Math.cos(a)*s),Math.round(t[1]+Math.sin(a)*s))}}var u=`
uniform sampler2D uGame, uTitle;
uniform float uPower, uShow, uLinear, uFit, uFitE;
vec3 invAces(vec3 y) {
  y = min(y, vec3(0.9999));
  vec3 A = 2.43 * y - 2.51, B = 0.59 * y - 0.03, C = 0.14 * y;
  return (-B - sqrt(max(B * B - 4.0 * A * C, 0.0))) / (2.0 * A);
}
// the engine's tone shoulder (the inverse of \`unshoulder\` of the output pass of LitView)
vec3 shoulder(vec3 x) {
  const float k = 0.72;
  return mix(x, k + (1.0 - k) * (1.0 - exp(-(x - k) / (1.0 - k))), step(k, x));
}
void main() {
  ivec2 p = ivec2(floor(vUv * vec2(640.0, 480.0)));
  ivec2 g = ivec2(p.x, p.y - ${c});
  vec3 c = vec3(0.0);
  if (g.y >= 0 && g.y < 360) {
    // the picture is the 640 x 360 render at x3: its pixel centres are exact
    vec3 px = texture(uGame, (vec2(g) + 0.5) / vec2(640.0, 360.0)).rgb;
    c = mix(toLinear(px), px, uLinear) * uShow;
    // the picture of a finished render target is pre-shoulder: the engine's tone shoulder turns it into the displayed light
    vec3 lit = mix(shoulder(px), px, uLinear) * uShow;
    c = mix(c, invAces(lit) / uFitE, uFit);
    vec4 tx = texelFetch(uTitle, g, 0);
    c = mix(c, toLinear(tx.rgb), tx.a);
  }
  // the tube warms up: a bright line that opens into the picture
  float band = step(abs(vUv.y - 0.5) * 2.0, max(uPower, 0.008));
  c = c * band + vec3(0.9, 0.95, 1.0) * band * (1.0 - smoothstep(0.0, 0.3, uPower)) * 1.5;
  fragColor = vec4(c, 1.0);
}`,d={linear:!1,title:null,power:1,show:1,fit:{weight:0,exposure:1}},f=class{screen=new t(640,480,{type:r,minFilter:n,magFilter:n,depthBuffer:!1,generateMipmaps:!1});comp=new e(u,{uGame:{value:null},uTitle:{value:null},uPower:{value:1},uShow:{value:1},uLinear:{value:0},uFit:{value:0},uFitE:{value:1}});none=new o;constructor(){this.none.commit()}draw(e,t,n){let{title:r,power:i,show:a,linear:o,fit:s}=n,c=this.comp.u;c.uGame.value=t,c.uTitle.value=r===null?this.none.tex:r,c.uPower.value=i,c.uShow.value=a,c.uLinear.value=+!!o,c.uFit.value=s.weight,c.uFitE.value=s.exposure,this.comp.render(e,this.screen)}dispose(){this.screen.dispose(),this.comp.dispose(),this.none.dispose()}};export{d as n,l as r,f as t};