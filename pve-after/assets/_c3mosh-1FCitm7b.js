import{It as e,J as t,Lt as n,Nt as r,k as i,rt as a,u as o,xt as s}from"./three.core-xn72rMvi.js";import{i as c,m as l,r as u,t as d,u as f}from"./gl-okQCt6kw.js";import{c as p,n as m,r as h}from"./lit-B2htJ9Xm.js";import{n as g}from"./litview-CTBH5mgZ.js";import{i as _,r as v}from"./_time-DpCub2Tc.js";import{n as y}from"./_bsod-DB3FPbUq.js";import{c as b}from"./_c3stage-1vH5XA_N.js";var x=`
uniform sampler2D uPrev, uPos; uniform mat4 uPrevVP, uInvVP; uniform vec4 uRect;
void main() {
  vec2 px = vUv * vec2(${h}.0, ${m}.0);
  vec2 l = (px - uRect.xy) / uRect.zw;
  // outside the window nothing moves
  if (l.x < 0.0 || l.y < 0.0 || l.x > 1.0 || l.y > 1.0) { fragColor = texelFetch(uPrev, ivec2(px), 0); return; }
  vec4 P = texelFetch(uPos, ivec2(px), 0);
  vec3 w;
  if (P.a > 0.5) w = P.xyz;
  else { vec4 h = uInvVP * vec4(l * 2.0 - 1.0, 1.0, 1.0); w = h.xyz / h.w; }
  vec4 c = uPrevVP * vec4(w, 1.0);
  vec2 q = c.xy / c.w * 0.5 + 0.5;
  // a point that was not in the frame before: the chain holds nothing there (alpha 0), the clean picture shows
  if (c.w <= 0.0 || q.x < 0.0 || q.y < 0.0 || q.x > 1.0 || q.y > 1.0) { fragColor = vec4(0.0); return; }
  fragColor = texelFetch(uPrev, ivec2(uRect.xy + q * uRect.zw), 0);
}`,S=`
${g}
uniform sampler2D uSrc, uPic; uniform float uU;
float h1(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
void main() {
  vec4 m = texture(uSrc, vUv);
  vec3 pic = texture(uPic, vUv).rgb;
  float keep = m.a * step(uU, h1(floor(vUv * vec2(${h}.0, ${m}.0))));
  fragColor = vec4(mix(pic, unshoulder(min(toLinear(m.rgb), vec3(0.99))), keep), 1.0);
}`,C=e=>new n(h,m,{type:e,minFilter:a,magFilter:a,depthBuffer:e!==r,generateMipmaps:!1}),w=class{pos=C(i);frames=[C(r),C(r)];cur=0;posMat=new s({vertexShader:`
      varying vec3 vW;
      void main() {
        vec4 p = vec4(position, 1.0);
        #ifdef USE_INSTANCING
        p = instanceMatrix * p;
        #endif
        vec4 w = modelMatrix * p;
        vW = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,fragmentShader:`
      varying vec3 vW;
      void main() { gl_FragColor = vec4(vW, 1.0); }`,side:2});warp=new u(x,{uPrev:{value:null},uPos:{value:null},uPrevVP:{value:new t},uInvVP:{value:new t},uRect:{value:new e}});copy=new u(d,{src:{value:null}});out=new u(S,{uSrc:{value:null},uPic:{value:null},uU:{value:0}});start(e,t){this.cur=0,this.copy.u.src.value=t,this.copy.render(e,this.frames[0])}step(e,t,n,r,i){let[a,s,c,l]=i,u=m-(s+l),d=new o,f=e.getClearAlpha(),p=e.shadowMap.autoUpdate;e.getClearColor(d),e.shadowMap.autoUpdate=!1,e.setRenderTarget(this.pos),e.setClearColor(0,0),e.clear(!0,!0,!1),this.pos.viewport.set(a,u,c,l);let g=t.overrideMaterial,_=t.background;t.overrideMaterial=this.posMat,t.background=null,e.render(t,n),t.overrideMaterial=g,t.background=_,this.pos.viewport.set(0,0,h,m),e.setClearColor(d,f),e.shadowMap.autoUpdate=p;let v=this.warp.u,y=this.frames[this.cur],b=this.frames[1-this.cur];v.uPrev.value=y.texture,v.uPos.value=this.pos.texture,v.uPrevVP.value.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),v.uInvVP.value.multiplyMatrices(n.matrixWorld,n.projectionMatrixInverse),v.uRect.value.set(a,u,c,l),this.warp.render(e,b),this.cur=1-this.cur}present(e,t,n,r){this.out.u.uSrc.value=this.frames[this.cur].texture,this.out.u.uPic.value=n,this.out.u.uU.value=r,this.out.render(e,t)}dispose(){this.pos.dispose();for(let e of this.frames)e.dispose();this.posMat.dispose(),this.warp.dispose(),this.copy.dispose(),this.out.dispose()}},T=b-_,E=class{mosh=new w;picRT=l(f,c);cam=p(52,.2,6e3);prev=p(52,.2,6e3);n=-1;restart(){this.n=-1}frame(e,t,n,r){r.view.present(e,this.picRT,r.drawGame(n),r.text);let i=Math.round((n-T)/v);(this.n<0||i<this.n)&&(r.text.clear(),y(r.text,r.fonts,T-v),r.text.commit(),this.mosh.start(e,r.text.tex),this.n=0);for(let t=this.n+1;t<=i;t++){let n=T+t*v,i=r.rig.state(n).windows.find(e=>e.id===`ride`);if(!i)throw Error(`chorus3: no ride window at ${n}`);let a=r.rig.aspect(i);r.poseWorld(n);for(let[e,t]of[[this.cam,n],[this.prev,n-v]])r.aim(e,t,a),e.updateProjectionMatrix(),e.updateMatrixWorld(!0);this.mosh.step(e,r.scene,this.cam,this.prev,i.content)}this.n=i,this.mosh.present(e,t,this.picRT.texture,Math.min(1,(n-T)/(b-v-T)))}dispose(){this.mosh.dispose(),this.picRT.dispose()}};export{T as n,E as t};