import{n as e}from"./scene-Ceg4NvNz.js";import{D as t,Ft as n,I as r,It as i,J as a,Lt as o,N as s,Pt as c,bt as l,dt as u,ft as d,h as f,lt as p,mt as m,ot as h,rt as g}from"./three.core-xn72rMvi.js";import{n as _}from"./common-TM8wKvZD.js";import{a as v,i as y,m as b,r as x,u as S}from"./gl-okQCt6kw.js";import{a as C}from"./lyrics-CubJYGBD.js";import{B as w,i as T,p as E}from"./util-Dhhm2zbT.js";import{s as D,u as O,w as k}from"./_page-DKr8VcYd.js";import{i as A,o as j}from"./epigone-ish-BGPJp589.js";var M=24,N=24,P=12,F=S/N,I=y/P,L=1.3,R=.2,z=81,B=.125,V=.28,H=1/24,U=16,W=`0.83, 0.83, 0.83`,G=[270,250,1280,500],K=[[270,530,1110,750],[270,750,1e3,820]],q=(e,t,[n,r,i,a])=>e*F<i&&(e+1)*F>n&&t*I<a&&(t+1)*I>r,J=3,Y=8e3,X=`precision highp float;
in vec3 position; in vec2 uv; in mat4 instanceMatrix; in vec4 aRect; in float aLift;
uniform mat4 projectionMatrix; uniform mat4 viewMatrix; uniform mat4 modelMatrix;
out vec2 vQ; out vec2 vTex; out float vLift;
void main() {
  vQ = uv;
  vTex = vec2(mix(aRect.x, aRect.z, uv.x), mix(aRect.y, aRect.w, uv.y));
  vLift = aLift;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.0);
}`,Z=`
uniform vec4 uRect[${U}];
uniform int uN;
vec3 strip(vec2 uv, vec3 c) {
  vec2 p = vec2(uv.x * ${S}.0, (1.0 - uv.y) * ${y}.0);
  float on = 0.0;
  for (int i = 0; i < ${U}; i++) {
    if (i >= uN) break;
    vec4 r = uRect[i];
    on = max(on, float(p.x > r.x && p.y > r.y && p.x < r.z && p.y < r.w));
  }
  ${[G,...K].map(([e,t,n,r])=>`on *= 1.0 - float(p.x > ${e}.0 && p.y > ${t}.0 && p.x < ${n}.0 && p.y < ${r}.0);`).join(`
  `)}
  float dark = 1.0 - smoothstep(0.25, 0.75, dot(c, vec3(0.2126, 0.7152, 0.0722)));
  return mix(c, vec3(${W}), on * dark);
}`,Q=`precision highp float;
${Z}
uniform sampler2D src;
uniform vec2 uTile;
in vec2 vQ; in vec2 vTex; in float vLift;
out vec4 fragColor;
void main() {
  vec3 c = strip(vTex, texture(src, vTex).rgb);
  // the ink border of a card
  vec2 d = min(vQ, 1.0 - vQ) * uTile;
  float ink = (1.0 - smoothstep(3.0, 4.5, min(d.x, d.y))) * vLift;
  fragColor = vec4(mix(c, vec3(0.04), ink), 1.0);
}`,$=`precision highp float;
in vec2 vQ; in vec2 vTex; in float vLift;
out vec4 fragColor;
void main() {
  vec2 d = abs(vQ - 0.5);
  float a = 1.0 - smoothstep(0.34, 0.5, max(d.x, d.y));
  fragColor = vec4(0.0, 0.0, 0.0, a * 0.32 * vLift);
}`,ee=`${Z}
uniform sampler2D src;     // the page of epigone: as it plays before the cut, as it stood on the cut after it
uniform sampler2D dst;     // the page of last: live before the cut, last itself after it
uniform sampler2D mask;    // one texel per tile: 1 where the tile has been stamped up
uniform vec2 uGrid;
void main() {
  ivec2 g = ivec2(floor(vUv.x * uGrid.x), floor((1.0 - vUv.y) * uGrid.y));
  float m = texelFetch(mask, g, 0).r;
  vec3 pg = strip(vUv, texture(src, vUv).rgb);
  fragColor = vec4(mix(pg, texture(dst, vUv).rgb, step(0.5, m)), 1.0);
}`,te=`
uniform sampler2D ov;      // the kick chimeras of epigone, in ink on clear
void main() {
  fragColor = texture(ov, vUv);
}`,ne=`
uniform sampler2D src;     // the page of epigone
uniform sampler2D mask;    // G: 1 on the tiles of the sung text that have not been stamped up
uniform vec2 uGrid;
void main() {
  ivec2 g = ivec2(floor(vUv.x * uGrid.x), floor((1.0 - vUv.y) * uGrid.y));
  fragColor = vec4(texture(src, vUv).rgb, step(0.5, texelFetch(mask, g, 0).g));
}`,re=class extends e{handlesTransition=!0;pass;keep;next=b();shot=b();cut=0;tiles=[];kicked=[];l61=0;frozen=[];strips={uRect:{value:Array.from({length:U},()=>new i)},uN:{value:0}};ov=new v(S,y,_,{gpu:!0});over;mask;scene=new l;cam=new h(0,S,0,y,-1,1);cards;shadows;tileMat;rects;lifts;shadowLifts;m=new a;q=new u;v=new n;s=new n;zero=new a().makeScale(0,0,0);async init(){let e=this.ctx.params;if(typeof e.at!=`number`)throw Error(`peel: no resolved at`);if(typeof e.epigone!=`number`)throw Error(`peel: params.epigone (the beat epigone starts on) is missing`);this.cut=e.at;let n=this.ctx.audio.events(`kick`,this.cut-L,this.cut-R).map(([e])=>e);if(n.length<2)throw Error(`peel: ${n.length} kicks before the cut, want at least 2`);let i=this.ctx.audio.events(`hat`,this.cut-.15,this.cut-.05).map(([e])=>e).at(-1)??this.cut-.1,a=n.at(-1);for(let e=0;e<P;e++)for(let t=0;t<N;t++){let r=e*N+t,o=.6*E(r,1)+.4*(1-(e+.5)/P),s=K.some(n=>q(t,e,n)),c=s||q(t,e,G),l=s?i:c?a:n[Math.min(n.length-1,Math.floor(o*n.length))];this.tiles.push({cx:(t+.5)*F,cy:(e+.5)*I,lift:l,fall:l+J/M,keep:c,vx:(E(r,3)-.5)*(c?100:420),vy:-150-250*E(r,2),r0:(E(r,4)-.5)*.08,spin:(E(r,5)-.5)*3.6})}let l=this.ctx.audio.events(`kick`,this.ctx.audio.timeOfBeat(e.epigone)-1,this.cut+1).map(([e])=>e);l.forEach((e,t)=>{e<this.cut-L-1||e>=this.cut||this.kicked.push({k:t,tk:e,hold:T((l[t+1]??e+.6)-e-.12,.12,.4)})}),this.l61=C(this.ctx.lyrics,61).start,this.mask=new f(new Uint8Array(1152),N,P,d),this.mask.minFilter=this.mask.magFilter=g,this.mask.needsUpdate=!0,this.pass=new x(ee,{src:{value:null},dst:{value:null},mask:{value:this.mask},uGrid:{value:new c(N,P)},...this.strips}),this.keep=new x(ne,{src:{value:null},mask:{value:this.mask},uGrid:{value:new c(N,P)}},{transparent:!0,blending:1}),this.over=new x(te,{ov:{value:this.ov.texture}},{transparent:!0,blending:1}),this.tileMat=new m({glslVersion:t,vertexShader:X,fragmentShader:Q,uniforms:{src:{value:null},uTile:{value:new c(F,I)},...this.strips},transparent:!0,depthTest:!1,depthWrite:!1,side:2});let u=new m({glslVersion:t,vertexShader:X,fragmentShader:$,transparent:!0,depthTest:!1,depthWrite:!1,side:2});this.rects=new s(new Float32Array(1152),4),this.lifts=new s(new Float32Array(288),1),this.shadowLifts=new s(new Float32Array(288),1);for(let e=0;e<P;e++)for(let t=0;t<N;t++)this.rects.setXYZW(e*N+t,t/N,1-e/P,(t+1)/N,1-(e+1)/P);let h=(e,t,n)=>{let i=new p(1,1);i.setAttribute(`aRect`,this.rects),i.setAttribute(`aLift`,t);let a=new r(i,e,288);return a.frustumCulled=!1,a.renderOrder=n,this.scene.add(a),a};this.shadows=h(u,this.shadowLifts,0),this.cards=h(this.tileMat,this.lifts,1),await Promise.all([this.ctx.ensureClip(`epigone`),this.ctx.ensureClip(`last`)]),this.frozen=this.chimeras(this.cut-1/60,this.ctx.audio.sample(this.cut-1/60).bass??0).flatMap(e=>e.boxes),k(this.ctx,()=>{this.ctx.renderClip(`epigone`,this.cut-1/60,this.shot),this.ctx.renderClip(`last`,this.cut,this.next)});let _=this.ctx.renderer;await Promise.all([this.pass,this.keep,this.over].map(e=>_.compileAsync(e.scene,e.cam)).concat(_.compileAsync(this.scene,this.cam)));let v=new o(1,1);this.pass.render(this.ctx.renderer,v),this.keep.render(this.ctx.renderer,v),this.over.render(this.ctx.renderer,v),this.ctx.renderer.setRenderTarget(v),this.ctx.renderer.render(this.scene,this.cam),v.dispose()}pose(e,t){let n=this.tiles[e],r=()=>{this.cards.setMatrixAt(e,this.zero),this.shadows.setMatrixAt(e,this.zero),this.lifts.setX(e,0),this.shadowLifts.setX(e,0)},i=w(t,M);if(i/M<n.lift)return r(),!1;let a=i-w(n.lift,M,0),o=n.cx,s=n.cy,c=0,l=1;if(a<J)l=a===0?1.16:1.1,c=n.r0*(a===0?.5:1);else{let e=(i-w(n.fall,M,0))/M;if(o+=n.vx*e,s+=n.vy*e+.5*Y*e*e,c=n.r0+n.spin*e,l=1.1,s-I>1180)return r(),!1}return this.q.setFromAxisAngle(this.v.set(0,0,1),c),this.v.set(o,s,0),this.s.set(F*l,I*l,1),this.cards.setMatrixAt(e,this.m.compose(this.v,this.q,this.s)),this.v.set(o+8,s+14,0),this.s.set(F*l*1.06,I*l*1.06,1),this.shadows.setMatrixAt(e,this.m.compose(this.v,this.q,this.s)),this.lifts.setX(e,1),this.shadowLifts.setX(e,1),!0}chimeras(e,t){let n=w(e,M)/M,r=[];for(let{k:e,tk:i,hold:a}of this.kicked){if(n<i-B||n>=i+a+V)continue;let o=A(z,e),s=(150+E(e,2)*80)*(1+.3*t),c=e%2?S-170-E(e,3)*50:170+E(e,3)*50,l=200+E(e,4)*680,u=i>=this.l61?[280,740]:null;u&&l>u[0]-s/2&&l<u[1]+s/2&&(l=E(e,6)<.5||u[1]+s/2>960?Math.max(130,u[0]-s/2):u[1]+s/2);let[d,f]=o.mode===`lr`?[1,0]:[0,1],p=E(e,5)<.5?500:800,m=[0,0,0],h=[0,0,0],g=s;if(n<i){let e=(n-(i-B))/B,t=(1-e)*(1-e)*s*.9;m=[-d*t,-f*t,-(1-e)*.35],h=[d*t,f*t,(1-e)*.35]}else if(n<i+a)n-i<H&&(g=s*1.14);else{let e=(n-i-a)/V,t=s*1.1*e;m=[-d*t-f*s*.3*e,e*e*s*1.6,-e*.9],h=[d*t+f*s*.3*e,e*e*s*2,e*1.1]}let _=.85*s+14,v=e=>[c+e[0]-_,l+e[1]-_,c+e[0]+_,l+e[1]+_];r.push({g:o,x:c,y:l,s:g,w:p,pa:m,pb:h,boxes:[v(m),v(h)]})}return r}render(e,t){if(!e.under)throw Error(`peel: nothing under the transition`);let n=this.ctx.renderer,r=this.pass.u,i=e.t>=this.cut,a=i?this.shot.texture:e.under;r.src.value=a,r.dst.value=i?e.under:this.next.texture;let o=this.mask.image.data;o.fill(0);let s=!1,c=w(e.t,M)/M;this.tiles.forEach((e,t)=>{c>=e.lift?(o[t*4]=255,s=!0):e.keep&&(o[t*4+1]=255)}),this.mask.needsUpdate=!0;let l=this.chimeras(e.t,e.a.bass??0),u=l.flatMap(e=>e.boxes);i&&u.push(...this.frozen);let d=Math.min(u.length,U);this.strips.uN.value=d;for(let e=0;e<d;e++)this.strips.uRect.value[e].set(...u[e]);if(this.pass.render(n,t),s){this.tileMat.uniforms.src.value=a;for(let t=0;t<this.tiles.length;t++)this.pose(t,e.t);this.cards.instanceMatrix.needsUpdate=!0,this.shadows.instanceMatrix.needsUpdate=!0,this.lifts.needsUpdate=!0,this.shadowLifts.needsUpdate=!0,n.setRenderTarget(t),n.render(this.scene,this.cam),this.keep.u.src.value=a,this.keep.render(n,t)}if(l.length){this.ov.clear(),this.ov.ctx.fillStyle=D;for(let e of l)j(this.ov.ctx,e.g,e.x,e.y,e.s,e.w,e.pa,e.pb);this.ov.upload(),this.over.render(n,t)}return O}dispose(){this.pass.dispose(),this.keep.dispose(),this.over.dispose(),this.ov.dispose(),this.next.dispose(),this.shot.dispose(),this.mask.dispose(),this.cards.geometry.dispose(),this.shadows.geometry.dispose(),this.tileMat.dispose()}};export{re as default};