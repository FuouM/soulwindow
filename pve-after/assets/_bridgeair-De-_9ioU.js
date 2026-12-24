import{F as e,x as t}from"./util-Dhhm2zbT.js";import{$ as n,Ft as r,O as i,X as a,Y as o,d as s,dt as c,it as l,n as u,u as d,xt as f,y as p}from"./three.core-xn72rMvi.js";import{l as m,p as h,w as g}from"./lit-B2htJ9Xm.js";import{_,o as v,s as y}from"./_bridgepath-TfGK1Rey.js";var b=150,x=4,S=90,C=55,w=2.7,T=_+.6,E=73,D=m(`#b8d0ff`),O=m(`#e4f6ff`),k=class{path;mesh;lanes=[];dist;o=new l;a=new r;b=new r;c=new d;x=new r(1,0,0);constructor(e){this.path=e,this.mesh=h(new u(1,1,1),new a({toneMapped:!1,fog:!1}),600);let n=t(797);for(let e=0;e<b;e++)this.lanes.push({d:n()*S,r:.6+10.5*n()**1.4,th:n()*Math.PI*2});let r=Math.ceil((y-56)*72)+2;this.dist=new Float32Array(r);for(let t=1;t<r;t++)this.dist[t]=this.dist[t-1]+e.speed(56+(t-.5)/72)/72}gone(e){let t=Math.max(0,(e-56)*72),n=Math.min(this.dist.length-2,Math.floor(t));return this.dist[n]+(this.dist[n+1]-this.dist[n])*(t-n)}point(t,n,r,i,a){let o=e((17-r)/8)*(1-e((-10-r)/9)),s=Math.hypot(t,w*o);return a.set(r,1.85+.85*s*Math.sin(n)-i,s*Math.cos(n))}pose(t){let n=t>=56.4&&t<85.1;if(this.mesh.visible=n,!n)return;let r=t>=68.9&&t<E,i=r?Math.min(t,T):t,a=this.path.matrix(i),o=this.path.speed(Math.min(i,_)),s=r?e((t-_)/.5):0,c=Math.min(4.5,.11*o)*(t>=E?e((t-E)/.7):1),l=.04+.05*s,u=this.gone(i);this.c.copy(D).lerp(O,s).multiplyScalar(1.2+.5*s);let d=0;for(let e of this.lanes){let t=C-((u-e.d)%S+S)%S;for(let n=0;n<x;n++){let r=s*.35*Math.sin(Math.PI*n/x),i=s*.35*Math.sin(Math.PI*(n+1)/x);this.point(e.r,e.th,t+c*n/x,r,this.a).applyMatrix4(a),this.point(e.r,e.th,t+c*(n+1)/x,i,this.b).applyMatrix4(a);let o=this.o;o.position.copy(this.a).add(this.b).multiplyScalar(.5);let u=this.b.sub(this.a),f=u.length();o.quaternion.setFromUnitVectors(this.x,u.divideScalar(f||1)),o.scale.set(Math.max(1e-4,f),l,l),o.updateMatrix(),this.mesh.setMatrixAt(d,o.matrix),this.mesh.setColorAt(d,this.c),d++}}this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},A={L:20.1,H:3.5,W:2.96,y0:.32},j=.08,M=.2,N=6,P=.12,F=.25,I=420,L=1.8,R=2.2,z=9.8,B=64,V=`
float icH(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float icN(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(icH(i), icH(i + vec3(1, 0, 0)), f.x), mix(icH(i + vec3(0, 1, 0)), icH(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(icH(i + vec3(0, 0, 1)), icH(i + vec3(1, 0, 1)), f.x), mix(icH(i + vec3(0, 1, 1)), icH(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
// the rounded normal of the coat box at a point: one value for each point, so the faces of the box move together at their edges
vec3 icNormal(vec3 p) {
  vec3 q = (p - vec3(0.0, ${(A.y0+A.H/2).toFixed(3)}, 0.0)) / vec3(${(A.L/2).toFixed(3)}, ${(A.H/2).toFixed(3)}, ${(A.W/2).toFixed(3)});
  return normalize(sign(q) * pow(abs(q), vec3(8.0)));
}
// how far the frost covers the point: 0 ahead of the front, 1 behind it. The front is ragged
float icMask(vec3 p, float front) { return smoothstep(-0.35, 0.35, p.x - front + 1.1 * (icN(p * 0.9) - 0.5)); }`;function H(t,n){let r=A.L/2+.6,i=-A.L/2-.6;if(t<68.9)return r;let a=r-N*e((t-_)/(n[0]-_));return n.forEach((o,s)=>{let c=r-N+(i-r+N)*s/n.length,l=r-N+(i-r+N)*(s+1)/n.length;t>=o&&(a=c+(l-c)*e((t-o)/(2/36)))}),a}var U=e=>v+P+F*(A.L/2-e)/A.L,W=class a{hits;root=new i;shards;coat;coatMat;icicles;icicleData=[];shardData=[];iceMat=new n({color:m(`#e4f6ff`),emissive:m(`#4a7ca8`),flatShading:!0});o=new l;q=new c;p=new r;constructor(e,n){this.hits=e,this.coatMat=a.coatMaterial();let r=new u(A.L,A.H,A.W,110,22,18).translate(0,A.y0+A.H/2,0);this.coat=new o(r,this.coatMat),this.coat.frustumCulled=!1,this.root.add(this.coat);let i=t(462);this.icicles=this.buildIcicles(i),this.root.add(this.icicles),this.shards=this.buildShards(i,n),this.shards.count=0}buildIcicles(e){let t=new s(.12,1,5).rotateX(Math.PI).translate(0,-.5,0),n=h(t,this.iceMat,B);for(let t=0;t<B;t++){let n=t%3!=0;this.icicleData.push({x:(e()-.5)*(A.L-.6),y:n?A.y0+A.H-.25:A.y0+.05,z:(e()<.5?-1:1)*(A.W/2+.05),len:(n?.5:.3)+e()*(n?1.4:.8)})}return n}buildShards(e,t){let n=new p(1,0),r=h(n,this.iceMat,I),i=[{a:A.L*A.H,n:g(0,0,1)},{a:A.L*A.H,n:g(0,0,-1)},{a:A.L*A.W,n:g(0,1,0)},{a:A.W*A.H,n:g(1,0,0)},{a:A.W*A.H,n:g(-1,0,0)}],a=i.reduce((e,t)=>e+t.a,0),o=g(0,1,0);for(let n=0;n<I;n++){let n=e()*a,r=i[0];for(let e of i){if(n<e.a){r=e;break}n-=e.a}let s=e()-.5,l=e()-.5,u=r.n,d=u.y>0?g(s*A.L,A.y0+A.H,l*A.W):u.z===0?g(u.x*A.L/2,A.y0+(l+.5)*A.H,s*A.W):g(s*A.L,A.y0+(l+.5)*A.H,u.z*A.W/2);d.addScaledVector(u,.1);let f=U(d.x),p=t.matrix(f),m=new c().setFromRotationMatrix(p),h=u.clone().applyQuaternion(m),_=t.at(f).v.clone().addScaledVector(h,2+5*e()).add(g(e()-.5,e()-.2,e()-.5).multiplyScalar(3)),v=m.clone().multiply(new c().setFromUnitVectors(o,u)).multiply(new c().setFromAxisAngle(o,e()*6.28)),y=.18+.4*e()*e();this.shardData.push({tb:f,p0:d.applyMatrix4(p),v0:_,q0:v,ax:g(e()-.5,e()-.5,e()-.5).normalize(),w:4+10*e(),s:g(y*(1+e()),y*.3,y*(.8+.6*e()))})}return r}static coatMaterial(){return new f({uniforms:{uFront:{value:A.L},uThick:{value:0},uTime:{value:0},uCrack:{value:0}},vertexShader:`
        uniform float uFront, uThick;
        varying vec3 vP;
        varying vec3 vN;
        varying vec3 vView;
        varying float vM;
        ${V}
        void main() {
          vec3 p = position;
          vec3 n = icNormal(p);
          float m = icMask(p, uFront);
          // the coat rises out of the car: lumps of frost and crystals that stand up from them
          float spike = pow(icN(p * 3.3), 5.0);
          p += n * (0.02 + m * (uThick * (0.4 + icN(p * 1.6)) + ${M.toFixed(2)} * spike * smoothstep(0.3, 1.0, m)));
          vP = position;
          vM = m;
          vN = normalize(normalMatrix * n);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vView = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime, uCrack;
        varying vec3 vP;
        varying vec3 vN;
        varying vec3 vView;
        varying float vM;
        ${V}
        void main() {
          if (vM < 0.02) discard;
          // the coat is gone where it has burst
          if (uTime >= ${v.toFixed(3)} + ${P.toFixed(3)} + ${F.toFixed(3)} * (${(A.L/2).toFixed(3)} - vP.x) / ${A.L.toFixed(3)}) discard;
          // the facets of the moved surface light the crystals: the normal of the drawn triangle, in view space
          vec3 n = normalize(cross(dFdx(vView), dFdy(vView)));
          if (dot(n, vView) < 0.0) n = -n;
          float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vView))), 2.0);
          float lit = clamp(dot(n, normalize(vec3(0.35, 0.8, 0.5))), 0.0, 1.0);
          // feathers of frost: ridged noise
          float fe = 1.0 - abs(2.0 * icN(vP * 3.0 + 2.0 * icN(vP * 9.0)) - 1.0);
          vec3 c = mix(vec3(0.16, 0.36, 0.56), vec3(0.72, 0.86, 0.95), clamp(0.5 * fe + 0.5 * fres, 0.0, 1.0));
          c *= 0.45 + 0.75 * lit;
          // glints: single grains that flash
          vec3 g = floor(vP * 11.0);
          float h = icH(g);
          c += vec3(2.2) * step(0.993, h) * max(0.0, sin(uTime * 18.0 + h * 80.0));
          // the cracks: the edges of cells of ice, from the nose back, as the fall starts
          vec3 cp = vP * 1.4, ci = floor(cp);
          float f1 = 9.0, f2 = 9.0;
          for (int k = 0; k < 27; k++) {
            vec3 o = vec3(float(k % 3) - 1.0, float((k / 3) % 3) - 1.0, float(k / 9) - 1.0);
            vec3 r = ci + o + vec3(icH(ci + o), icH(ci + o + 7.1), icH(ci + o + 13.3)) - cp;
            float d = dot(r, r);
            if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
          }
          float edge = 1.0 - smoothstep(0.0, 0.06, sqrt(f2) - sqrt(f1));
          float run = step((${(A.L/2).toFixed(3)} - vP.x) / ${A.L.toFixed(3)}, uCrack * 1.3);
          c += vec3(0.7, 0.95, 1.0) * 2.5 * edge * run;
          // thin frost where the feathers are thin: the car shows through; the crystals and the rim are thick
          gl_FragColor = vec4(c, vM * clamp(0.35 + 0.45 * fe + 0.3 * fres, 0.0, 0.92));
        }`,transparent:!0,depthWrite:!1})}pose(t){let n=H(t,this.hits),r=(A.L/2+.6-n)/(A.L+1.2),i=this.coatMat.uniforms;i.uFront.value=n,i.uThick.value=j*e(r/.6),i.uTime.value=t,i.uCrack.value=Math.min(1,Math.max(0,(t-v)/P));let a=t>=68.9&&t<U(-A.L/2)+.01;this.coat.visible=a,this.icicles.visible=a,a&&(this.icicleData.forEach((r,i)=>{let a=t<U(r.x)?e((r.x-n-.5)/2.5):0;this.o.position.set(r.x,r.y,r.z),this.o.quaternion.identity(),this.o.scale.set(Math.max(1e-4,a),Math.max(1e-4,r.len*a),Math.max(1e-4,a)),this.o.updateMatrix(),this.icicles.setMatrixAt(i,this.o.matrix)}),this.icicles.instanceMatrix.needsUpdate=!0);let o=0;for(let n of this.shardData){let r=t-n.tb;if(r<0||r>=L)continue;let i=(1-Math.exp(-2.2*r))/R,a=z/R;this.p.copy(n.p0).addScaledVector(n.v0,i),this.p.y+=a*i-a*r,this.o.position.copy(this.p),this.o.quaternion.copy(n.q0).premultiply(this.q.setFromAxisAngle(n.ax,n.w*r)),this.o.scale.copy(n.s).multiplyScalar(1-e((r-L+.4)/.4)),this.o.updateMatrix(),this.shards.setMatrixAt(o++,this.o.matrix)}this.shards.count=o,this.shards.instanceMatrix.needsUpdate=!0}dispose(){this.coat.geometry.dispose(),this.coatMat.dispose(),this.icicles.geometry.dispose(),this.shards.geometry.dispose(),this.iceMat.dispose()}};export{W as n,k as t};