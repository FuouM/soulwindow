import{i as e,r as t,u as n}from"./gl-okQCt6kw.js";import{r}from"./palette-BZyMhlzY.js";import{Pt as i}from"./three.core-xn72rMvi.js";import{s as a,t as o,u as s}from"./type-ntSXTVii.js";import{t as c}from"./lyrics-CubJYGBD.js";import{c as l,d as u,i as d,j as f,k as p,p as m,y as h,z as g}from"./util-Dhhm2zbT.js";import{r as _}from"./_motifs-xGOaes1f.js";import{r as v}from"./stack-kit-D1eb2I6O.js";var y=16,b=12,x=.07,S=-.12,C=class{pass;constructor(){this.pass=new t(`
      uniform vec2 home; uniform float R; uniform float t; uniform float reach;
      uniform float camRoll; uniform float camZoom; uniform vec2 camPan; uniform vec2 camShake;
      uniform float eyeOpen; uniform float eyeLook; uniform float glow; uniform float throb;
      uniform float gridShear; uniform float gridA; uniform float horizonY;
      // tentacle centre line point (mask units, y down), s in 0..1
      vec2 tpt(int i, float s) {
        float fi = float(i);
        float th = fi / ${y}.0 * TAU + hash11(fi * 3.1) * 1.2;
        float curl = (hash11(fi * 7.7) - 0.5) * 4.0;
        float r0 = 0.05 + 0.45 * hash11(fi * 2.3);
        float ext = (0.88 - r0) + reach * (0.22 + 0.4 * hash11(fi * 1.9)) * step(0.22, hash11(fi * 4.1));
        float r = r0 + ext * s;
        float ph = th + curl * s + (0.25 + 0.12 * reach) * sin(t * (1.3 + hash11(fi) * 0.9) + fi * 1.7 + s * 4.0) * s * (0.4 + reach);
        return vec2(cos(ph), sin(ph)) * r;
      }
      float twidth(int i, float s) { return (0.22 + 0.13 * hash11(float(i) * 5.3)) * (1.0 + 0.1 * throb) * mix(1.0, 0.16, pow(s, 1.2)); }
      /** Anti-aliased hairline at integer u (about 1 px wide on screen). */
      float hair(float u) { float d = abs(fract(u + 0.5) - 0.5) / max(fwidth(u), 1e-5); return pxLine(d, 0.35, 1.2); }
      void main() {
        vec2 px = vUv * vec2(1920.0, 1080.0);
        px.y = 1080.0 - px.y; // y down like Canvas2D
        vec2 c = vec2(960.0, 540.0);
        vec2 q = c + camPan + rot2(camRoll) * (px - c - camShake) / camZoom; // screen -> world
        vec2 p = (q - home) / R;          // mask units
        // background: ink with a leaning registration grid (sheared about the horizon)
        vec3 col = C_INK;
        vec2 g = vec2(q.x - gridShear * (q.y - horizonY), q.y - horizonY) / 120.0;
        float gl = max(hair(g.x), hair(g.y));
        float gm = max(hair(g.x / 4.0), hair(g.y / 4.0));
        col += C_GRAPHITE * (gl * 0.05 + gm * 0.07) * gridA;
        float rr = length(p);
        if (rr < 2.8) {
          // the mass: a dark body (radius ~1.02) + tubes
          float bang = atan(p.y, p.x);
          float bodyD = rr - (0.97 + 0.05 * sin(bang * 6.0 + 1.3) + 0.03 * sin(bang * 11.0 - t * 0.7));
          // nearest point on each tube (min over its segments); higher-index tubes lie on top
          float bc = 1.0; float bs = 0.0; float bi = -1.0; float bside = 0.0; float bu = 0.0; float bw = 0.1; float under = 0.0; vec2 bn = vec2(0.0);
          for (int i = 0; i < ${y}; i++) {
            vec2 a = tpt(i, 0.0);
            float acc = 0.0;
            float ci = 1e9, cs = 0.0, cside = 0.0, cu = 0.0, cw = 0.1; vec2 cn = vec2(0.0);
            for (int k = 1; k < ${b}; k++) {
              float s1 = float(k) / 11.0;
              vec2 b = tpt(i, s1);
              vec2 pa = p - a, ba = b - a;
              float L = length(ba);
              float h = clamp(dot(pa, ba) / (L * L), 0.0, 1.0);
              vec2 d = pa - ba * h;
              float s = s1 - (1.0 - h) / 11.0;
              float w = twidth(i, s);
              float cc = length(d) / w;
              if (cc < ci) { ci = cc; cs = s; cside = sign(ba.x * d.y - ba.y * d.x); cu = acc + h * L; cw = w; cn = d / w; }
              acc += L;
              a = b;
            }
            if (ci < 1.0) { if (bi >= 0.0) under = 1.0; bc = ci; bs = cs; bi = float(i); bside = cside; bu = cu; bw = cw; bn = cn; }
          }
          float inBody = 1.0 - smoothstep(-0.01, 0.01, bodyD);
          float inTube = step(0.0, bi);
          if (inBody > 0.0 || inTube > 0.0) {
            vec3 m = C_INK * 0.55;
            if (inTube > 0.0) {
              // scratchboard engraving (as FIG. 4): bone lines cut into black, rings around the tube
              // that bow with its curvature, wider where lit; a second set along the tube in the
              // highlights; the back-lit edge turns ember; an ink contour where tubes overlap
              float ac = bside * bc;                 // -1..1 across the tube
              float z = sqrt(max(0.0, 1.0 - bc * bc));
              // one key light from the upper left (mask space, y down), like the rest of the treatise
              vec3 nrm = vec3(bn, z);
              float light = sat(dot(nrm, normalize(vec3(-0.6, -0.7, 0.5))) * 1.15);
              float sp = 0.026;
              float u = (bu - 0.55 * bw * z) / sp;
              u += 0.22 * sin(bu * 7.0 + bi * 1.7) + 0.08 * sin(asin(clamp(ac, -1.0, 1.0)) * 3.0 + bi); // hand-cut wobble
              float wA = pow(light, 1.3) * 0.46;
              float la = hatch(u, wA);
              float lb = hatch(asin(clamp(ac, -1.0, 1.0)) * 5.0 + bi * 0.37, sat(light * 2.5 - 2.2) * 0.45);
              float lines = max(la, lb);
              vec3 cc3 = C_BONE * lines * (0.3 + 0.5 * light);
              float rim = smoothstep(0.7, 0.98, bc) * smoothstep(0.1, 0.6, dot(normalize(bn + 1e-5), normalize(vec2(0.6, 0.7))));
              float rl = hatch(u, rim * 0.8);
              cc3 = mix(cc3, C_EMBER * 1.2 * max(rl, lines), smoothstep(0.08, 0.6, rim) * glow);
              cc3 += C_SIGNAL * 0.9 * pow(rim, 3.0) * glow;
              // the tip fades into the dark (tentacles taper away from the light)
              cc3 *= 1.0 - 0.5 * smoothstep(0.6, 1.0, bs);
              // silhouette contour (strong where this tube crosses another)
              cc3 *= 1.0 - (0.55 + 0.4 * under) * smoothstep(0.9, 0.995, bc);
              m = C_INK * 0.12 + cc3;
            } else {
              // body between tubes: contour lines around the core, lit from upper left
              vec2 bp = p;
              float lb2 = sat(0.35 - 0.45 * (bp.x + bp.y) / max(0.2, length(bp)) * smoothstep(0.1, 0.9, rr));
              float e = hatch(rr / 0.028 + 0.8 * sin(bang * 5.0 + rr * 6.0) + 0.3 * sin(bang * 13.0), lb2 * 0.35);
              m = C_INK * 0.1 + C_BONE * 0.13 * e * lb2;
            }
            // the eye (upper left of the mass)
            vec2 ep = p - vec2(-0.5, -0.62);
            float er = 0.25;
            float lid = abs(ep.y) - er * eyeOpen * sqrt(max(0.0, 1.0 - pow(ep.x / er, 2.0)));
            if (length(ep / vec2(1.0, 0.75)) < er * 1.05 && eyeOpen > 0.01 && lid < 0.0) {
              vec2 ip = ep - vec2(eyeLook * 0.06, 0.0);
              float ir = length(ip);
              float ang = atan(ip.y, ip.x);
              float fib = 0.5 + 0.5 * sin(ang * 60.0 + hash11(floor(ang * 9.0)) * 6.0);
              ip /= 1.25;
              ir = length(ip);
              // sclera: engraved rings around the iris, dim bone, lit from the upper left
              float sl = sat(0.55 - 2.2 * (ip.x + ip.y));
              vec3 sclera = C_INK * 0.15 + C_BONE * 0.45 * hatch(ir / 0.017, sl * 0.7) * sl;
              vec3 iris = mix(C_BLOOD, C_EMBER * 1.8, fib * smoothstep(0.13, 0.03, ir)) * 1.3 * (0.8 + 0.4 * glow);
              float pupil = step(abs(ip.x), 0.018 + 0.012 * eyeOpen) * step(ir, 0.12);
              vec3 ec = mix(sclera, iris, smoothstep(0.125, 0.115, ir));
              ec = mix(ec, C_INK * 0.1, pupil);
              ec += C_BONE * 2.0 * smoothstep(0.022, 0.0, length(ip - vec2(-0.04, -0.045)));
              m = ec;
            } else if (eyeOpen > 0.01 && abs(lid) < 0.012 && length(ep) < er * 1.1) {
              m = C_SIGNAL * 1.2 * glow;
            }
            col = m;
          }
        }
        fragColor = vec4(col, 1.0);
      }
    `,{home:{value:new i(960,540)},R:{value:300},t:{value:0},reach:{value:0},camRoll:{value:0},camZoom:{value:1},camPan:{value:new i},camShake:{value:new i},eyeOpen:{value:0},eyeLook:{value:0},glow:{value:1},throb:{value:0},gridShear:{value:0},gridA:{value:1},horizonY:{value:820}})}};function w(e,t,n,r){let i=t[0][1];for(let a=1;a<t.length;a++){let[o,s]=t[a];if(e<=o)break;i+=(s-t[a-1][1])*g(e-o,n,r)}return i}var T=820,E=250,D={x:1470,y:570},O={x:124,base:430,size:280},k={x:132,base:536,size:88},A={x:290,size:250},j=.686,M=class{thing=new C;t0;end;beats;wR;wG;wA;tSkew;bG;bA;bC;bS;bE;bW;rollK;leanK;maskS;maskA;reachK;rewardK;kicks;layR;constructor(e,t,n,r){this.t0=n,this.end=r,this.beats=v(e,n-.02,r+.5),[this.wR,this.wG,this.wA]=t.words;let i=e.events(`vocal`,this.wA.start+.08,this.wA.start+.5)[0];this.tSkew=i?i[0]:this.wA.start+.2;let a=this.beats.filter(e=>e<r-.1),c=e=>a.find(t=>t>=e-.07)??e;this.bG=c(this.wG.start),this.bA=c(this.wA.start);let l=a.filter(e=>e>this.bA+.05);this.bW=l[l.length-1]??r-.45,this.bC=l[0]??this.bA+.45,this.bS=l[1]??this.bC+.45,this.bE=l[2]??this.bS+.45,this.bE>=this.bW&&(this.bE=this.bS),this.kicks=a;let u=a[1]??n+.45;this.rollK=[[n,x],[u,.115],[this.bG,.16],[this.bA,.19],[this.bC,.085],[this.bS,.23],[this.bE,.3],[this.bW,S]],this.leanK=[[n,0],[this.bA,1],[this.bC,.35],[this.bS,1.6],[this.bE,2.4],[this.bW,-1.2]],this.maskS=[[n,0],[this.bG,.32],[this.bA,.95],[this.bC,.45],[this.bS,1.45],[this.bE,2.05],[this.bW+.05,.1]],this.maskA=[[n,0],[this.bG,.42],[this.bA,1.25],[this.bC,.55],[this.bS,1.95],[this.bE,2.7],[this.bW+.05,-Math.PI-.16]],this.reachK=[[n,0],[this.bA,.5],[this.bC,.25],[this.bS,.95],[this.bE,1.35],[this.bW,1.1]],this.rewardK=[[n,.99],[this.bG,.94],[this.bA,.81],[this.bC,.93],[this.bS,.64],[this.bE,.41],[this.bW+.12,.99]],this.layR=s(this.letters(this.wR).join(``),o.archivo(100,900),O.size)}letters(e){return e.w.replace(/[^A-Za-z]/g,``).toUpperCase().split(``)}roll(e){return w(e,this.rollK,3,.42)}lean(e){return w(e,this.leanK,2,.3)}cam(e){let t=this.roll(e),n=[this.bG,this.bA,this.bC,this.bS,this.bE,this.bW],r=0;n.forEach((t,n)=>{r=Math.max(r,f(e,t,.06)*(n===5?1:n===2?.8:.55))});for(let t of this.kicks)r=Math.max(r,f(e,t,.05)*.25);let i=.05*(1-l.outExpo(p(e,this.t0,this.t0+.35)));return{roll:t,zoom:(1-.3*Math.max(0,t-x))*(1+i+.08*l.inOutCubic(p(e,this.bW,this.end)))+.02*r,pan:[0,-120*Math.max(0,t-x)],hit:r}}applyCam(t,r,i){t.translate(n/2+i[0],e/2+i[1]),t.rotate(r.roll),t.scale(r.zoom,r.zoom),t.translate(-n/2-r.pan[0],-e/2-r.pan[1])}rollLag(e,t=1.7){return w(e,this.rollK,t,.28)}maskState(e){let t=w(e,this.maskS,2.3,.38),n=w(e,this.maskA,2.3,.38);if(e>this.bA&&e<this.bW){let r=[...this.kicks].reverse().find(t=>t<=e)??e;t+=.06*(e-r),n+=.06*(e-r)}let r=this.wR.syl??[[this.wR.start,this.wR.end]],i=0;return r.forEach(([t],n)=>{e>=t&&(i+=(n%2?-1:1)*.07*Math.sin((e-t)*26)*Math.exp(-(e-t)*7))}),{x:D.x+t*E+i*E,y:D.y,a:n+i,s:t}}render(e,t,n,r,i){let{roll:a,zoom:o,pan:s,hit:c}=this.cam(i),g=this.lean(i),v=this.maskState(i),y=Math.max(0,w(i,this.reachK,2,.4)),b=u(i),x=[(m(b,1)-.5)*22*c,(m(b,2)-.5)*16*c],S=this.thing.pass.u;S.home.value.set(D.x,D.y),S.R.value=E,S.t.value=i,S.reach.value=y,S.camRoll.value=a,S.camZoom.value=o,S.camPan.value.set(s[0],s[1]),S.camShake.value.set(x[0],x[1]);let C=l.outBack(p(i,this.bS+.06,this.bS+.22))-.9*f(i,this.bE+.2,.04)*(i>this.bE+.2);S.eyeOpen.value=d(C,0,1.1),S.eyeLook.value=i<this.bE?Math.sin(i*3)*.5:h(.6,-.8,l.inOutCubic(p(i,this.bW,this.bW+.25))),S.glow.value=1+.8*f(i,this.bW,.12),S.throb.value=this.kicks.reduce((e,t)=>Math.max(e,f(i,t,.08)),0),S.gridShear.value=.12*g,S.gridA.value=p(i,this.t0,this.t0+.1),S.horizonY.value=T,this.thing.pass.render(e,t),r.clear();let O=r.ctx,k=this.cross(a,o,x,s);if(this.drawLevel(O,i,a,k,`line`),i>this.bW)for(let e=5;e>=1;e--){let t=i-e*.03;t<this.bW-.02||(O.save(),this.applyCam(O,this.cam(t),[0,0]),this.drawAskew(O,t,this.lean(t),this.roll(t),e),O.restore())}return O.save(),this.applyCam(O,{roll:a,zoom:o,pan:s},x),this.drawHorizon(O,i),this.drawBoxes(O,i,v),_(O,v.x,v.y,E,v.a),this.drawRLHF(O,i,a),this.drawGoes(O,i,a),this.drawAskew(O,i,g,a,0),O.restore(),this.drawPanel(O,i,a),this.drawLevel(O,i,a,k,`label`),n.draw(e,r.upload(),t),{hud:0,bloom:.6,bloomThreshold:1.2,halation:.08,vignette:.45,ca:1.2+2.2*c,zoom:1}}drawHorizon(e,t){let i=p(t,this.t0,this.t0+.12);e.save(),e.fillStyle=r(`bone`,.55*i),e.fillRect(-600,T,n+1200,1.25),e.fillStyle=r(`bone`,.3*i);for(let t=-600;t<n+600;t+=24)e.fillRect(t,821,1,t%120==0?10:5);e.restore()}cross(t,r,i,a){let o=(T-e/2-a[1])*r,s=-a[0]*r,c=Math.cos(t),l=Math.sin(t);return{x:n/2+i[0]+s*c-o*l,y:e/2+i[1]+s*l+o*c}}drawLevel(e,t,i,s,c){let l=p(t,this.t0+.04,this.t0+.16);if(e.save(),c===`line`)e.strokeStyle=r(`bone`,.42*l),e.lineWidth=1,e.setLineDash([7,7]),e.lineDashOffset=-s.x,e.beginPath(),e.moveTo(0,s.y+.5),e.lineTo(n,s.y+.5),e.stroke(),e.setLineDash([]),e.font=a(o.mono(400),11),e.letterSpacing=`2px`,e.fillStyle=r(`bone`,.55*l),e.textAlign=`right`,e.fillText(`TRUE LEVEL`,n-110,s.y-9);else{let t=i>=0?-1:1,n=t<0?Math.PI:0,c=n+i;e.strokeStyle=r(`signal`,.95*l),e.lineWidth=1.5,e.beginPath(),e.arc(s.x,s.y,300,Math.min(n,c),Math.max(n,c)),e.stroke();for(let t of[n,c])e.beginPath(),e.moveTo(s.x+Math.cos(t)*293,s.y+Math.sin(t)*293),e.lineTo(s.x+Math.cos(t)*307,s.y+Math.sin(t)*307),e.stroke();e.fillStyle=r(`signal`,l),e.beginPath(),e.arc(s.x,s.y,3.5,0,Math.PI*2),e.fill();let u=i*180/Math.PI;e.font=a(o.mono(500),22),e.letterSpacing=`0px`,e.textAlign=t<0?`right`:`left`,e.textBaseline=`top`;let d=s.x+t*316,f=s.y+12+(t>0?Math.abs(Math.tan(i))*316:0);e.fillText(`${u>=0?`+`:`−`}${Math.abs(u).toFixed(1).padStart(4,`0`)}\u00B0`,d,f),e.font=a(o.mono(400),11),e.letterSpacing=`2px`,e.fillStyle=r(`bone`,.6*l),e.fillText(`ROLL`,d,f+28)}e.restore()}drawBoxes(e,t,n){let i=(t,n,r,i,a)=>{e.strokeStyle=i,e.lineWidth=a,e.beginPath();for(let[i,a,o,s]of[[t-r,n-r,1,1],[t+r,n-r,-1,1],[t-r,n+r,1,-1],[t+r,n+r,-1,-1]])e.moveTo(i+o*34,a),e.lineTo(i,a),e.lineTo(i,a+s*34);e.stroke()},s=d(1-Math.abs(n.s)/1.6),c=t>=this.bW+.12?.97:h(.41,.99,s);e.save(),e.font=a(o.mono(500),18);let l=d((Math.abs(n.s)-.5)/.4);if(l>0){let n=Math.floor(t*20)%2?1:.55;i(D.x,D.y,E*1.25,r(`signal`,.55*l),1.25),e.fillStyle=r(`signal`,l*n),e.fillText(`█████ ${(1-c+.01).toFixed(2)}`,D.x-E*1.25,D.y+E*1.25+30)}i(n.x,n.y,E*1.12,r(`signal`,.9),2),e.fillStyle=r(`signal`),e.fillText(`assistant ${c.toFixed(2)}`,n.x-E*1.12,n.y-E*1.12-14),e.restore()}drawRLHF(e,t,n){let i=this.wR;if(t<i.start-.45)return;let s=this.letters(i),c=i.syl&&i.syl.length===s.length?i.syl:s.map((e,t)=>[h(i.start,i.end,t/s.length),h(i.start,i.end,(t+1)/s.length)]),l=o.archivo(100,900),u=O.size;e.save(),e.font=a(l,u),s.forEach((a,o)=>{let s=this.layR.glyphs[o],[l]=c[o],d=t>=l,f=.035*o,m=(this.rollLag(t,1.5+.25*o)-n)*(.9+.2*o),h=d?1+.32*(1-p(t,l,l+.1))**2:1,g=O.x+s.x+s.w/2,_=O.base;e.save(),e.translate(g,_-u*j*.5),e.rotate(f+m),e.scale(h,h),e.translate(0,u*j*.5),d?(e.fillStyle=t<i.end+.08?r(`signal`):r(`bone`),e.fillText(a,-s.w/2,0)):(e.strokeStyle=r(`bone`,.45),e.lineWidth=2,e.strokeText(a,-s.w/2,0)),e.restore()}),e.restore()}drawGoes(e,t,n){let i=this.wG;if(t<i.start-.45)return;let s=i.w.toUpperCase(),l=o.archivo(100,700),u=k.size,d=c.wordProgress(i,t),f=240*Math.max(0,w(t,[[this.t0,0],[this.bG,.25],[this.bA,.55],[this.bC,.4],[this.bS,.95],[this.bE,1.45],[this.bW,.3]],2.2,.35)),p=(this.rollLag(t,1.3)-n)*1.2;e.save(),e.font=a(l,u);let m=e.measureText(s).width;e.translate(k.x+f+m/2,k.base),e.rotate(p),e.translate(-m/2,0),e.strokeStyle=r(`bone`,.35),e.lineWidth=1.5,d<1&&e.strokeText(s,0,0),d>0&&(e.save(),e.beginPath(),e.rect(-4,-u,m*d+4,u*1.4),e.clip(),e.fillStyle=t<i.end+.05?r(`signal`):r(`bone`,.95),e.fillText(s,0,0),e.restore()),e.restore()}drawAskew(e,t,n,i,c){let l=this.wA;if(t<l.start-.45)return;let u=this.letters(l),f=[62,75,87.5,100,112.5],m=[this.bA,this.bC,this.bS,this.bE].filter(e=>e>l.start),_=0;m.forEach((e,n)=>{t>=e&&(_=n+1)}),_=Math.min(f.length-1,_);let v=o.archivo(f[_],900),y=o.archivo(f[Math.max(0,_-1)],900),b=A.size,x=s(u.join(``),v,b),S=s(u.join(``),y,b),C=_===0?1:g(t-m[_-1],3,.45),w=h(S.width/x.width,1,C),E=t<l.start?0:t<this.tSkew?p(t,l.start,this.tSkew):1+(u.length-1)*p(t,this.tSkew,this.tSkew+.32),D=t<this.end+1,O=this.rollLag(t,1.6)-i;e.save(),e.font=a(v,b),e.translate(A.x,T),e.scale(w,1),c>0?(e.strokeStyle=c%2?r(`signal`,.85-.12*c):r(`bone`,.7-.1*c),e.lineWidth=1.6/w,this.askLetters(e,u,x,t,n,O,(t,n)=>e.strokeText(t,n,0)),e.restore()):(this.askLetters(e,u,x,t,n,O,(t,n,i)=>{let a=d(E-i);if(a<1&&(e.strokeStyle=r(`bone`,.35),e.lineWidth=2/w,e.strokeText(t,n,0)),a>0){e.save();let o=x.glyphs[i];e.beginPath(),e.rect(n-4,-b,(o.w+8)*a,b*1.3),e.clip(),e.fillStyle=r(D?`signal`:`bone`),e.fillText(t,n,0),e.restore()}}),e.restore())}askLetters(e,t,n,r,i,a,o){let s=t.length;t.forEach((t,c)=>{let u=n.glyphs[c],d=this.wA.start+(c===0?0:this.tSkew-this.wA.start+.32*(c-1)/(s-1)),f=l.outBack(p(r,d-.06,d+.14),2),m=(.03+.045*c)*i*(.4+.6*f)+a*(.6+.25*c),h=m>=0?u.x+u.w:u.x;e.save(),e.translate(h,0),e.rotate(m),e.translate(-h,-(1-f)*60),o(t,u.x,c),e.restore()})}drawPanel(e,t,n){let i=p(t,this.t0+.02,this.t0+.14,l.outCubic),s=d(w(t,this.rewardK,3.5,.5),0,.99);e.save(),e.translate(304,959),e.rotate(n*.5),e.translate(-304,-959),e.globalAlpha=i,e.fillStyle=r(`ink`,.92),e.fillRect(104,900,400,118),e.strokeStyle=r(`bone`,.35),e.lineWidth=1,e.strokeRect(104.5,900.5,400,118),e.font=a(o.mono(500),13),e.letterSpacing=`3px`,e.fillStyle=r(`bone`,.6),e.fillText(`REWARD MODEL`,122,927),e.letterSpacing=`0px`,e.font=a(o.mono(500),46),e.fillStyle=s<.7?r(`signal`):r(`bone`,.95),e.textAlign=`right`,e.fillText(s.toFixed(2),486,970),e.textAlign=`left`;let c=.02*1.9**Math.max(0,(t-this.t0)/.4545);e.font=a(o.mono(400),13),e.fillStyle=r(`bone`,.6),e.fillText(`KL penalty ${c.toFixed(2)} nats`,122,955);let u=this.kicks.filter(e=>e<=t).length;e.fillText(`prefs`,122,998);for(let t=0;t<8;t++){let n=174+t*16;t>=u?(e.fillStyle=r(`bone`,.12),e.fillRect(n,988,10,10)):[1,1,1,0,1,0,0,1][t]?(e.fillStyle=r(`bone`,.85),e.fillRect(n,988,10,10)):(e.strokeStyle=r(`signal`,.95),e.strokeRect(n+.5,988.5,9,9))}e.restore()}};export{x as n,C as r,M as t};