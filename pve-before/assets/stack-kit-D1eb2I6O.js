import{s as e}from"./type-ntSXTVii.js";import{D as t,Ft as n,U as r,W as i,Y as a,a as o,lt as s,mt as c}from"./three.core-xn72rMvi.js";import{o as l}from"./stroke-BdvR5PzK.js";import{n as u}from"./palette-BZyMhlzY.js";import{n as d,t as f}from"./common-TM8wKvZD.js";var p=(e,t=1)=>[u[e][0]*t,u[e][1]*t,u[e][2]*t],m=`
out vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,h=`
precision highp float;
in vec2 vUv;
out vec4 fragColor;
uniform sampler2D map;
uniform float prog;      // 0..1 sung progress
uniform float dir;       // +1 left->right, -1 right->left
uniform float feather;   // wipe softness (fraction of word)
uniform float u0, u1;    // text extent in uv.x
uniform vec3 cDim, cSung, cDone;
uniform float aDim;      // opacity of unsung outline
uniform float fillDim;   // opacity of unsung fill (ghost)
uniform float done;      // 0..1 cooling from cSung to cDone
uniform float opacity;
uniform float flash;     // additive white-hot boost on the sung fill
void main() {
  vec4 tx = texture(map, vUv);
  float fill = tx.r, line = tx.g;
  float u = clamp((vUv.x - u0) / max(1e-4, u1 - u0), 0.0, 1.0);
  if (dir < 0.0) u = 1.0 - u;
  float e = prog * (1.0 + feather);
  float sung = 1.0 - smoothstep(e - feather, e, u);
  if (prog <= 0.0) sung = 0.0;
  vec3 cs = mix(cSung, cDone, done) + flash * vec3(1.0, 0.42, 0.13);
  vec3 rgb = fill * sung * cs + (line * aDim * cDim + fill * fillDim * cDim) * (1.0 - sung);
  float a = fill * sung + max(line * aDim, fill * fillDim) * (1.0 - sung);
  fragColor = vec4(rgb, a) * opacity;
}`,g=class{mesh;mat;tex;w;h;em;inkX;text;constructor(l,f,p){this.text=l;let g=(p.px??220)*d,_=(p.tracking??0)*g,v=(p.outline??.018)*g,y=document.createElement(`canvas`),b=y.getContext(`2d`);b.font=e(f,g),b.letterSpacing=`${_}px`;let x=b.measureText(l),S=b.measureText(`H`).actualBoundingBoxAscent,C=Math.max(x.actualBoundingBoxAscent,S),w=Math.max(0,x.actualBoundingBoxDescent),T=-x.actualBoundingBoxLeft,E=x.actualBoundingBoxRight,D=Math.ceil(v*2+g*.04),O=Math.ceil(E-T+D*2),k=Math.ceil(C+w+D*2);y.width=O,y.height=k;let A=y.getContext(`2d`);A.fillStyle=`#000`,A.fillRect(0,0,O,k),A.font=e(f,g),A.letterSpacing=`${_}px`,A.textBaseline=`alphabetic`;let j=D-T,M=D+C;A.globalCompositeOperation=`lighter`,A.fillStyle=`#f00`,A.fillText(l,j,M),v>0&&(A.strokeStyle=`#0f0`,A.lineWidth=v,A.lineJoin=`round`,A.strokeText(l,j,M)),this.tex=new o(y),this.tex.colorSpace=``,this.tex.generateMipmaps=!0,this.tex.minFilter=i,this.tex.magFilter=r,this.tex.anisotropy=p.anisotropy??8;let N=p.capH/S;this.w=(E-T)*N,this.h=p.capH,this.em=g*N,this.inkX=T*N;let P=O*N,F=k*N,I=new s(P,F),L=p.ax??.5,R=p.ay??.5,z=D+(E-T)*L,B=M-S*R;I.translate(P/2-z*N,-(F/2-B*N),0),this.mat=new c({glslVersion:t,vertexShader:`precision highp float;\nin vec3 position; in vec2 uv; uniform mat4 projectionMatrix; uniform mat4 modelViewMatrix;\n${m}`,fragmentShader:h,uniforms:{map:{value:this.tex},prog:{value:0},dir:{value:1},feather:{value:.08},u0:{value:D/O},u1:{value:(O-D)/O},cDim:{value:new n(...u.bone)},cSung:{value:new n(...u.signal)},cDone:{value:new n(...u.bone)},aDim:{value:.35},fillDim:{value:0},done:{value:0},opacity:{value:1},flash:{value:0}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),this.mesh=new a(I,this.mat),this.mesh.frustumCulled=!1}get u(){return this.mat.uniforms}set(e){let t=this.mat.uniforms;e.prog!==void 0&&(t.prog.value=e.prog),e.dir!==void 0&&(t.dir.value=e.dir),e.opacity!==void 0&&(t.opacity.value=e.opacity),e.done!==void 0&&(t.done.value=e.done),e.aDim!==void 0&&(t.aDim.value=e.aDim),e.fillDim!==void 0&&(t.fillDim.value=e.fillDim),e.flash!==void 0&&(t.flash.value=e.flash),e.feather!==void 0&&(t.feather.value=e.feather),e.cSung&&t.cSung.value.set(...e.cSung),e.cDim&&t.cDim.value.set(...e.cDim),e.cDone&&t.cDone.value.set(...e.cDone)}};function _(e,t,n,r=0){let i=l(e,t,n,r);return{strokes:i.strokes,width:i.width,cap:i.capHeight}}function v(e,t,n){let r=[],i=Math.ceil(e.beatAt(t)-1e-6);for(let a=i;;a++){let i=e.timeOfBeat(a);if(i>=n||(i>=t-1e-6&&r.push(i),r.length>400))break}return r}function y(e,t,n=.12){return e.timeOfBeat(Math.floor(e.beatAt(t+n)))}function b(e,t,n){let r=e.events(`snare`,t,n).map(e=>e[0]);if(r.length>=2)return r;let i=[];for(let r of v(e,t,n)){let t=e.barAt(r+.001),n=Math.round((t-Math.floor(t))*4)%4;(n===1||n===3)&&i.push(r)}return i}var x=(()=>{let e=f.indexOf(`/** Anti-aliased coverage`),t=f.indexOf(`// ---- colour ----`);return e>0&&t>e?f.slice(0,e)+f.slice(t):f})();export{p as a,y as i,g as n,b as o,v as r,_ as s,x as t};