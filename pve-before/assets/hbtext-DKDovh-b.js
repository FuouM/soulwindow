import{D as e,F as t,It as n,J as r,L as i,N as a,P as o,Pt as s,R as c,Y as l,b as u,bt as d,h as f,mt as p,ot as m,pt as h,r as g,rt as _,wt as v}from"./three.core-xn72rMvi.js";import{g as y,i as b,u as x}from"./gl-okQCt6kw.js";import{c as S}from"./type-ntSXTVii.js";var C={M:0,L:1,Q:2,C:3,Z:4},w=class{e;glsl;fonts=new Map;families=new Map;scratch=0;scratchLen=0;constructor(e){this.e=e,this.glsl={fragment:this.cstr(e.hbg_shader(0)),vertex:this.cstr(e.hbg_shader(1)),draw:this.cstr(e.hbg_shader(2))}}cstr(e){let t=new Uint8Array(this.e.memory.buffer),n=e;for(;t[n];)n++;return new TextDecoder().decode(t.subarray(e,n))}buf(e){return e>this.scratchLen&&(this.scratch&&this.e.hbg_free(this.scratch),this.scratchLen=Math.max(e,2*this.scratchLen,4096),this.scratch=this.e.hbg_malloc(this.scratchLen)),this.scratch}font(e){let t=this.fonts.get(e);return t||(t=(async()=>{let t=await fetch(e);if(!t.ok)throw Error(`hb font ${e}: ${t.status}`);return this.open(new Uint8Array(await t.arrayBuffer()))})(),this.fonts.set(e,t)),t}family(e){let t=this.families.get(e);return t||this.families.set(e,t=this.open(new Uint8Array(S(e)))),t}open(e){let t=this.e.hbg_malloc(e.length);return new Uint8Array(this.e.memory.buffer).set(e,t),new E(this,this.e.hbg_font_create(t,e.length))}readExt(e){let t=new Int32Array(this.e.memory.buffer,e,4);return{x0:t[0],y0:t[1]+t[3],x1:t[0]+t[2],y1:t[1]}}blob(e){let t=this.e,n=t.hbg_gpu_data();return{data:new Int16Array(e?t.memory.buffer.slice(n,n+e):new ArrayBuffer(0)),ext:this.readExt(t.hbg_gpu_extents())}}encodePath(e,t){let n=[];for(let t of e)n.push(C[t[0]],...t.slice(1));let r=this.buf(n.length*4);return new Float32Array(this.e.memory.buffer,r,n.length).set(n),this.blob(this.e.hbg_gpu_path(r,n.length,t))}},T=0,E=class{hb;ptr;upem;id=T++;varsKey=``;constructor(e,t){this.hb=e,this.ptr=t,this.upem=e.e.hbg_font_upem(t)}setVars(e){let t=e?Object.keys(e).sort():[],n=t.map(t=>`${t}=${e[t]}`).join(`,`);if(n===this.varsKey)return;this.varsKey=n;let r=this.hb.buf(t.length*8+8),i=new DataView(this.hb.e.memory.buffer);t.forEach((t,n)=>{i.setUint32(r+n*8,(t.charCodeAt(0)<<24|t.charCodeAt(1)<<16|t.charCodeAt(2)<<8|t.charCodeAt(3))>>>0,!0),i.setFloat32(r+n*8+4,e[t],!0)}),this.hb.e.hbg_font_set_variations(this.ptr,r,t.length)}shape(e,t={}){let n=this.hb.e;this.setVars(t.vars);let r=t.features?new TextEncoder().encode(t.features+`\0`):null,i=e.length*2+2,a=this.hb.buf(i+(r?r.length:0)),o=new Uint16Array(n.memory.buffer,a,e.length);for(let t=0;t<e.length;t++)o[t]=e.charCodeAt(t);r&&new Uint8Array(n.memory.buffer).set(r,a+i);let s=n.hbg_shape(this.ptr,a,e.length,r?a+i:0,+(t.dir===`ttb`)),c=new Int32Array(n.memory.buffer,n.hbg_shape_out(),s*6),l=[],u=0,d=0;for(let e=0;e<s;e++){let t=e*6;l.push({gid:c[t],cluster:c[t+1],x:u+c[t+2],y:d+c[t+3],ax:c[t+4],ay:c[t+5]}),u+=c[t+4],d+=c[t+5]}return{glyphs:l,advance:t.dir===`ttb`?-d:u}}outline(e,t){let n=this.hb.e;this.setVars(t);let r=n.hbg_outline(this.ptr,e),i=new Float32Array(n.memory.buffer,n.hbg_path_out(),r),a=[];for(let e=0;e<r;){let t=i[e];t===0?(a.push([`M`,i[e+1],i[e+2]]),e+=3):t===1?(a.push([`L`,i[e+1],i[e+2]]),e+=3):t===2?(a.push([`Q`,i[e+1],i[e+2],i[e+3],i[e+4]]),e+=5):t===3?(a.push([`C`,i[e+1],i[e+2],i[e+3],i[e+4],i[e+5],i[e+6]]),e+=7):(a.push([`Z`]),e+=1)}return a}contours(e,t){let n=[];for(let r of this.outline(e,t))r[0]===`M`&&n.push([]),n[n.length-1].push(r);return n}extents(e,t){return this.setVars(t),this.hb.readExt(this.hb.e.hbg_extents(this.ptr,e))}encode(e,t){return this.setVars(t),this.hb.blob(this.hb.e.hbg_gpu_glyph(this.ptr,e))}},D=new Map,O=null;function k(e=`hb/pve-hb.wasm`){let t=D.get(e);return t||(t=(async()=>{let t=await fetch(e);if(!t.ok)throw Error(`hb wasm: ${t.status}`);let{instance:n}=await WebAssembly.instantiate(await t.arrayBuffer(),{}),r=n.exports;return r._initialize(),O=new w(r),O})(),D.set(e,t)),t}function A(){if(!O)throw Error(`hbtext: await loadHb() first`);return O}var j=4096,M=class{texture;used=0;varStep=1;encoded=0;onGrow=[];data;refs=new Map;full=!0;constructor(e,t=64){this.data=new Int16Array(j*t*4),this.makeTexture()}get rows(){return this.data.length/4/j}get bytes(){return this.used*8}makeTexture(){let e=new f(this.data,j,this.rows,h,v);e.internalFormat=`RGBA16I`,e.minFilter=_,e.magFilter=_,e.generateMipmaps=!1,e.flipY=!1,e.unpackAlignment=1,e.onUpdate=()=>{this.full=!1},e.needsUpdate=!0,this.full=!0,this.texture=e}put(e,t){let n=e.data.length/4;if(n===0)return{loc:-1,upem:t,...e.ext};let r=this.used;if(r+n>j*this.rows){let e=this.rows;for(;r+n>j*e;)e*=2;let t=new Int16Array(j*e*4);t.set(this.data),this.data=t,this.texture.dispose(),this.makeTexture();for(let e of this.onGrow)e()}if(this.data.set(e.data,r*4),this.used+=n,!this.full)for(let e=r;e<r+n;){let t=Math.min(r+n,(Math.floor(e/j)+1)*j);this.texture.addUpdateRange(e*4,(t-e)*4),e=t}return this.texture.needsUpdate=!0,{loc:r,upem:t,...e.ext}}ref(e,t,n){let r,i=``;if(n){r={};for(let e of Object.keys(n).sort())r[e]=Math.round(n[e]/this.varStep)*this.varStep,i+=`${e}=${r[e]},`}let a=`${e.id}:${t}:${i}`,o=this.refs.get(a);return o||(o=this.put(e.encode(t,r),e.upem),this.encoded++,this.refs.set(a,o)),o}refPath(e,t,n=1e3){let r=this.refs.get(`path:${e}`);return r||(r=this.put(A().encodePath(t,n),n),this.refs.set(`path:${e}`,r)),r}},N=`
uniform mat4 uMvp;
uniform vec2 uViewport;
uniform float uYSign;
in vec3 position;
in vec4 iPos;    // x, y, object units per font unit, rotation
in vec2 iXf;     // skewX, scaleX
in vec4 iExt;    // encoded extents x0, y0, x1, y1 (font units, y up)
in vec4 iColor;  // linear rgb, alpha
in uint iLoc;
#ifdef HB_WORLD
in vec4 iM0; in vec4 iM1; in vec4 iM2; in vec4 iM3; // the model matrix of the plane (columns): its x, y are the text's x, y
#endif
out vec2 vTex;
flat out uint vLoc;
out vec4 vColor;
void main() {
#ifdef HB_WORLD
  mat4 mvp = uMvp * mat4(iM0, iM1, iM2, iM3);
#else
  mat4 mvp = uMvp;
#endif
  vec2 c = position.xy;                      // the corner, 0 or 1
  vec2 em = mix(iExt.xy, iExt.zw, c);
  float s = iPos.z, cr = cos(iPos.w), sr = sin(iPos.w) * uYSign;
  // em -> object: scaleX and skew in em space, y flipped for a y-down target, then the rotation
  mat2 M = mat2(cr, sr, -sr, cr) * mat2(s * iXf.y, 0.0, s * iXf.x, -s * uYSign);
  mat2 Mi = inverse(M);
  vec2 pos = iPos.xy + M * em;
  // outward normal of the corner: the sum of the unit normals of its two edges (the demo's (+-1, +-1))
  mat2 Mt = transpose(Mi);
  vec2 sx = vec2(c.x > 0.5 ? 1.0 : -1.0, 0.0), sy = vec2(0.0, c.y > 0.5 ? 1.0 : -1.0);
  vec2 n = normalize(Mt * sx) + normalize(Mt * sy);
  vec2 tex = em;
  hb_gpu_dilate(pos, tex, n, vec4(Mi[0][0], Mi[1][0], Mi[0][1], Mi[1][1]), mvp, uViewport);
  gl_Position = mvp * vec4(pos, 0.0, 1.0);
  vTex = tex;
  vLoc = iLoc;
  vColor = iColor;
}`,P=`
uniform float uStemDarken;
uniform float uGamma;
uniform vec4 uOverride; // a > 0: every glyph in this colour (rgb), e.g. type inside an X-ray band
in vec2 vTex;
flat in uint vLoc;
in vec4 vColor;
out vec4 fragColor;
void main() {
  float cov = hb_gpu_draw(vTex, vLoc);
  if (uStemDarken > 0.0) {
    // uniform branch: the ppem fwidth stays in uniform control flow
    float ppem = hb_gpu_ppem(vTex, vLoc);
    if (cov > 0.0 && cov < 1.0) cov = hb_gpu_stem_darken(cov, clamp(dot(vColor.rgb, vec3(1.0 / 3.0)), 0.0, 1.0), ppem);
  }
  if (uGamma != 1.0 && cov > 0.0 && cov < 1.0) cov = pow(cov, uGamma);
  float a = cov * vColor.a;
  if (a <= 0.0) discard;
  vec3 rgb = uOverride.a > 0.0 ? uOverride.rgb : vColor.rgb;
  fragColor = vec4(rgb * a, a);
}`,F=class{atlas;capacity;mesh;scene=new d;cam2D=new m(0,x,0,b,-1,1);count=0;stemDarken=!1;gamma=1;override=null;depth=!0;geo;mat;pos;xf;ext;col;loc;attrs;mvp=new r;mats=null;matBuf=null;world;constructor(r,d,f={}){this.atlas=r,this.capacity=d,this.world=f.world??!1;let m=A();this.geo=new o,this.geo.setAttribute(`position`,new g(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3)),this.geo.setIndex([0,1,2,0,2,3]),this.pos=new Float32Array(d*4),this.xf=new Float32Array(d*2),this.ext=new Float32Array(d*4),this.col=new Float32Array(d*4),this.loc=new Uint32Array(d);let h=new a(this.loc,1);if(h.gpuType=i,this.attrs=[new a(this.pos,4),new a(this.xf,2),new a(this.ext,4),new a(this.col,4),h],this.attrs.forEach(e=>e.setUsage(u)),[`iPos`,`iXf`,`iExt`,`iColor`,`iLoc`].forEach((e,t)=>this.geo.setAttribute(e,this.attrs[t])),this.world){this.mats=new Float32Array(d*16),this.matBuf=new t(this.mats,16,1),this.matBuf.setUsage(u);for(let e=0;e<4;e++)this.geo.setAttribute(`iM${e}`,new c(this.matBuf,4,e*4))}let _=`precision highp float;\nprecision highp int;\n#define HB_GPU_ATLAS_2D\n${this.world?`#define HB_WORLD
`:``}`;this.mat=new p({glslVersion:e,vertexShader:`${_}${m.glsl.vertex}\n${N}`,fragmentShader:`${_}${m.glsl.fragment}\n${m.glsl.draw}\n${P}`,uniforms:{hb_gpu_atlas:{value:r.texture},hb_gpu_atlas_width:{value:j},uMvp:{value:this.mvp},uViewport:{value:new s(x,b)},uYSign:{value:1},uStemDarken:{value:0},uGamma:{value:1},uOverride:{value:new n(0,0,0,0)}},transparent:!0,depthTest:this.world,depthWrite:!1,side:this.world?2:0,polygonOffset:this.world,polygonOffsetFactor:-1,polygonOffsetUnits:-4,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}),r.onGrow.push(()=>{this.mat.uniforms.hb_gpu_atlas.value=r.texture}),this.mesh=new l(this.geo,this.mat),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}clear(){this.count=0}add(e,t){if(e.loc<0||this.count>=this.capacity)return;let n=this.count++;if(this.pos[n*4]=t.x,this.pos[n*4+1]=t.y,this.pos[n*4+2]=t.size/e.upem,this.pos[n*4+3]=t.rot??0,this.xf[n*2]=t.skewX??0,this.xf[n*2+1]=t.scaleX??1,this.ext[n*4]=e.x0,this.ext[n*4+1]=e.y0,this.ext[n*4+2]=e.x1,this.ext[n*4+3]=e.y1,this.col[n*4]=t.color[0],this.col[n*4+1]=t.color[1],this.col[n*4+2]=t.color[2],this.col[n*4+3]=t.alpha??1,this.loc[n]=e.loc,this.mats){if(!t.m)throw Error("GlyphBatch: a world batch needs the plane matrix `m` in every add");this.mats.set(t.m.elements,n*16)}}render(e,t,n){for(let e of this.attrs)e.needsUpdate=!0,e.clearUpdateRanges(),e.addUpdateRange(0,this.count*e.itemSize);this.matBuf&&(this.matBuf.needsUpdate=!0,this.matBuf.clearUpdateRanges(),this.matBuf.addUpdateRange(0,this.count*16)),this.geo.instanceCount=this.count;let r=this.mat.uniforms;r.uStemDarken.value=+!!this.stemDarken,r.uGamma.value=this.gamma,this.mat.depthTest=this.world&&this.depth,r.uOverride.value.set(this.override?.[0]??0,this.override?.[1]??0,this.override?.[2]??0,+!!this.override);let i=y(t);if(r.uViewport.value.set(t?t.width:x*i,t?t.height:b*i),n)n.updateMatrixWorld(),this.mvp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.uYSign.value=-1;else{if(this.world)throw Error(`GlyphBatch: a world batch renders through a camera`);this.mvp.set(2/x,0,0,-1,0,-2/b,0,1,0,0,1,0,0,0,0,1),r.uYSign.value=1}e.setRenderTarget(t),e.render(this.scene,n??this.cam2D)}dispose(){this.geo.dispose(),this.mat.dispose()}},I=.45;function L(e,t,n,r){let{glyphs:i,advance:a}=t.shape(n,r),o=r.size/t.upem,s=r.tracking??0,c=r.dir===`ttb`,l=r.scaleX??1,u=a*o*(c?1:l)+s*Math.max(0,i.length-1),d=r.align===`center`?-u/2:r.align===`right`?-u:0;return i.forEach((n,i)=>{let a=d+i*s,u={x:r.x+n.x*o*l+(c?0:a),y:r.y-n.y*o+(c?a:0),size:r.size,color:r.color,alpha:r.alpha,skewX:r.skewX,scaleX:r.scaleX};r.each?.(u,{i:n.cluster,n:i,w:Math.abs(c?n.ay:n.ax)*o})!==!1&&e.add(e.atlas.ref(t,n.gid,r.vars),u)}),u}export{k as a,L as i,M as n,F as r,I as t};