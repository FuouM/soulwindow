import{n as e}from"./scene-Ceg4NvNz.js";import{a as t,i as n,r,u as i}from"./gl-okQCt6kw.js";import{t as a}from"./lines-Dl51iRj9.js";import{r as o}from"./palette-BZyMhlzY.js";import{d as s,p as c,s as l,t as u}from"./type-ntSXTVii.js";import{o as d,t as f}from"./lyrics-CubJYGBD.js";import{L as p,S as m,c as h,d as g,i as _,k as v,n as y,p as b,y as x}from"./util-Dhhm2zbT.js";import{i as S,n as C,o as w}from"./_motifs-xGOaes1f.js";import{n as T,r as E,t as D}from"./prompt-data-B1Vc6Rn7.js";import{r as O,t as k}from"./pdoom-QN7T-vVN.js";var A=60,j=.16,M=class extends e{variant=`chatgpt`;ui=new t;glow=new a(3e3);comp;line;toks=[];text=``;adv=36;fam=u.mono(400);fx0=0;fx1=0;fy0=0;fy1=0;tx0=0;base=0;keyX=0;tFirst=0;tLast=0;tEnter=0;tEnd=0;tShut=0;tSmile0=0;tSmile1=0;pd;shots=[];reply=``;init(){let{lyrics:e,params:t,start:a,end:o,audio:l}=this.ctx;this.variant=t.variant??`chatgpt`,this.tEnd=o,this.pd=new k(e);let u=e.linesIn(a,o).filter(e=>e.start>=a-.25&&e.start<o-.5);this.line=u[0]??e.linesIn(a,o)[0];let f=this.line.words,p=f.map(e=>c(e.w));this.text=p.join(` `),this.adv=s(`0`,this.fam,A);let m=E[this.variant],h=0;f.forEach((e,t)=>{t>0&&(h+=1);let n=p[t],r=m[d(e.w)];r&&r.map(e=>e.s).join(``)===n||(r=[{s:n,dist:[[n,.5],[`…`,.12]]}]);let i=e.syl&&e.syl.length===r.length?e.syl:null,a=0;r.forEach((n,o)=>{let s=o===0?e.start:i?i[o][0]:e.start+o*Math.min(.09,(e.end-e.start)/r.length);this.toks.push({text:n.s,ci:h+a,n:n.s.length,space:t>0&&o===0,t0:s,word:e,first:o===0,dist:n.dist??null,pick:n.pick??0,id:1e3+Math.floor(b(t,o,7)*98e3),tPopEnd:0}),a+=n.s.length}),h+=n.length}),this.toks.forEach((e,t)=>{let n=this.toks[t+1],r=e.first&&e.word.end-e.word.start>1.5&&(!n||n.word!==e.word)?e.word.end-e.t0-.45:this.variant===`gato`?.9:.62;e.tPopEnd=Math.max(e.t0+.2,Math.min(e.t0+r,n?n.t0-j-.1:e.t0+r))}),this.tFirst=f[0].start,this.tLast=f[f.length-1].start;let g=this.variant===`sydney`?2:1,v=this.variant===`sydney`?.2:.35,y=Math.max(this.tLast+v,l.timeOfBeat(Math.round(l.beatAt(o))-g)),x=this.variant===`gato`?2:1,S=Math.min(Math.ceil((l.beatAt(y)-.06)*x)/x,Math.floor(l.beatAt(o-.2)*x)/x);this.tEnter=_(l.timeOfBeat(S),a+.5,o-.2),this.reply=T[this.variant]??``;let C=e.nextLine(this.line.start+.01),w=C?C.words[0].start:o;this.tShut=_(Math.min(o,w),this.tEnter+.35,o),this.tSmile0=this.tEnter+.1,this.tSmile1=Math.min(this.tEnter+.46,this.tShut-.18);let D=this.adv*this.text.length,O=Math.max(1180,D+96+150);this.fx0=(i-O)/2,this.fx1=this.fx0+O;let M=this.variant===`sydney`?500:530;this.fy0=M-64,this.fy1=M+64,this.tx0=this.fx0+96,this.base=M+A*.34,this.keyX=this.fx1-78,this.comp=new r(I[this.variant],{ui:{value:this.ui.texture},t:{value:0},lt:{value:0},aspect:{value:i/n},camZ:{value:0},glow:{value:0},vp:{value:[0,0]},rot:{value:0},rush:{value:0},swallow:{value:0},beat:{value:0},hotBoost:{value:1.2},spacing:{value:400},barW:{value:22},barCx:{value:i/2},shut:{value:0},zoomBlur:{value:0},zbCenter:{value:[.5,.5]},uiAlpha:{value:1},light:{value:0}}),this.shots=this.makeShots(),this.comp.u.hotBoost.value=this.variant===`gato`?.25:this.variant===`sydney`?.9:1.2}makeShots(){let e=this.line.words,t=this.ctx.start,n=t=>e[Math.min(t,e.length-1)].start;if(this.variant===`chatgpt`)return[{t,zoom:2.7,focus:`caret`,rot:0,push:.05,blend:0},{t:n(0),zoom:2.25,focus:`caret`,rot:0,push:.03,blend:0},{t:n(1),zoom:1.5,focus:`typed`,rot:-.018,push:.04,blend:0},{t:n(3),zoom:2,focus:`caret`,rot:.014,push:.05,blend:0},{t:n(5),zoom:1.08,focus:`field`,rot:0,push:.035,blend:0},{t:this.tEnter,zoom:1.12,focus:`field`,rot:0,push:0,blend:0}];if(this.variant===`sydney`){let e=this.ctx.audio,r=Math.ceil(e.beatAt(n(0))+.5),i=[2,4].map(t=>e.timeOfBeat(r+t)).filter(e=>e<n(1)-.3);return[{t,zoom:1.9,focus:`caret`,rot:0,push:.04,blend:0},{t:n(0),zoom:1.6,focus:`caret`,rot:0,push:.06,blend:0},...i.map((e,t)=>({t:e,zoom:t===0?2.5:1.25,focus:t===0?`caret`:`typed`,rot:t===0?-.03:.02,push:.06,blend:0,dy:t===0?30:0})),{t:n(1),zoom:1.32,focus:`typed`,rot:.012,push:.05,blend:0},{t:n(3),zoom:1.75,focus:`caret`,rot:-.01,push:.05,blend:0},{t:n(4),zoom:1.05,focus:`field`,rot:0,push:.03,blend:0,dy:40},{t:this.tEnter,zoom:.92,focus:`field`,rot:0,push:.05,blend:.25,dy:150}]}return[{t,zoom:1.6,focus:`caret`,rot:0,push:.02,blend:0},{t:n(0),zoom:1.45,focus:`caret`,rot:0,push:0,blend:1.2},{t:n(2),zoom:1.2,focus:`typed`,rot:0,push:0,blend:1.4},{t:n(4),zoom:1,focus:`field`,rot:0,push:0,blend:1.6},{t:n(5),zoom:.9,focus:`field`,rot:0,push:0,blend:1.4,dy:-20}]}caretX(e,t){let n=this.tx0;for(let r of this.toks){if(r.t0>e)break;let i=this.tx0+(r.ci+r.n)*this.adv,a=this.tx0+(r.ci-+!!r.space)*this.adv;n=t>0?x(a,i,h.outExpo(_((e-r.t0)/t))):i}return n}focusOf(e,t,n){let r=(this.fy0+this.fy1)/2-40+(e.dy??0);return e.focus===`caret`?{x:this.caretX(t,.45)-180/n,y:r-40/n}:e.focus===`typed`?{x:(this.tx0+this.caretX(t,.45))/2+40,y:r-20}:e.focus===`key`?{x:this.keyX,y:r}:{x:i/2,y:r}}camAt(e){let t=this.shots,n=0;for(;n+1<t.length&&t[n+1].t<=e;)n++;let r=t=>{let n=t.zoom*(1+t.push*Math.max(0,e-t.t)),r=this.focusOf(t,e,n);return{cx:r.x,cy:r.y,zoom:n,rot:t.rot}},i=r(t[n]),a=t[n];if(a.blend>0&&n>0){let o=h.inOutCubic(_((e-a.t)/a.blend)),s=r(t[n-1]);return{cx:x(s.cx,i.cx,o),cy:x(s.cy,i.cy,o),zoom:Math.exp(x(Math.log(s.zoom),Math.log(i.zoom),o)),rot:x(s.rot,i.rot,o)}}return i}render(e,t){let{renderer:r}=this.ctx,a=e.t,o=this.variant,s=this.camAt(a),c=0;for(let e of this.toks)e.first&&(c=Math.max(c,e.t0<=a?.5**((a-e.t0)/.07):0));let l=(1-e.beatPhase)**5,u=s.zoom*(1+.012*c*(o===`gato`?.2:1)+(o===`gato`?0:.004*l)),f=s.rot,g=s.cx,y=s.cy,b=_((a-this.tEnter)/Math.max(.05,this.tEnd-this.tEnter));if(o===`chatgpt`&&a>=this.tEnter){let e=h.inCubic(_((a-this.tEnter-.04)/(this.tEnd-this.tEnter-.04)));u*=1-.93*e,f+=.9*e*e,g=x(g,i/2,e),y=x(y,n/2-40,e)}o===`gato`&&(g+=m(a*.23,3)*22,y+=m(a*.19,5)*14,f+=m(a*.15,9)*.012);let C=this.ui;C.clear();let T=C.ctx,E=Math.cos(f)*u,D=Math.sin(f)*u;T.setTransform(E,D,-D,E,i/2-(E*g-D*y),n/2-(D*g+E*y));let O=1/u,k=(e,t)=>({x:E*(e-g)-D*(t-y)+i/2,y:D*(e-g)+E*(t-y)+n/2}),A=o===`sydney`?h.inQuart(v(a,this.tShut-.12,this.tShut-.005)):0;this.drawField(T,a,O,b),this.drawTokens(T,a,O),this.drawPopups(T,a,O);let j=this.drawCaret(T,a,O,b),M=null;o===`sydney`&&(M=this.drawReply(T,a,O)),C.upload();let N=this.comp.u;if(N.t.value=a,N.lt.value=e.lt,N.beat.value=l,o===`chatgpt`){let e=a-this.ctx.start,t=this.tEnd-this.ctx.start,r=_((a-this.tEnter)/(this.tEnd-this.tEnter));N.camZ.value=e*.42+2.2*(e/t)**2.4+16*r**2.2;let o=this.line.words.find(e=>d(e.w)===`eat`);N.swallow.value=o?_((a-o.start)/.9,0,2):2,N.glow.value=.25+.5*(e/t)**2+6*r**3+.25*l,N.rush.value=r,N.vp.value[0]=-(g-i/2)/i*.12+m(a*.3,1)*.02,N.vp.value[1]=(y-n/2)/n*.08+.02+m(a*.27,2)*.015,N.rot.value=a*.05+.4*r**2,N.zoomBlur.value=.18*r**2}if(o===`sydney`){let t=this.ctx.audio.beatAt(this.ctx.start),n=Math.max(1,Math.round(this.ctx.audio.beatAt(this.tEnd)-t)),r=e.beat-t,a=Math.floor(r)+h.outExpo(_((r-Math.floor(r))*5)),o=_(a/n),s=1+(u-1)*.55;N.spacing.value=x(520,170,o**.85)*s,N.barW.value=x(12,17,o)*s,N.barCx.value=i/2-(g-i/2)*s*.35,N.shut.value=A,N.light.value=c}if(o===`gato`&&(N.glow.value=.5+.5*p(this.tFirst-.5,this.tFirst+1,a)),this.comp.render(r,t),this.glow.clear(),j&&o!==`gato`){let e=k(j.x,j.y);j.hot>.01&&S(this.glow,e.x,e.y,a,.5*Math.sqrt(u),j.hot)}if(M){let e=k(M.x,M.y);S(this.glow,e.x,e.y,a,.8,1.2),w(this.glow,a,e=>{let t=this.smileHeadAt(e);return t?k(t.x,t.y):null},{rate:110,life:.35,speed:200,intensity:.9,seed:5})}this.glow.count&&this.glow.render(r,t);let P={bloomThreshold:.95,bloomKnee:.25,bloom:.7,vignette:.45};if(o===`chatgpt`){let e=_((a-this.tEnter)/(this.tEnd-this.tEnter));P.flash=.9*v(a,this.tEnd-.1,this.tEnd-1/60)**2,P.shake=[m(a*40,1)*9*e*e,m(a*40,2)*9*e*e],P.bloom=.7+.8*e,P.ca=1.2+5*e*e}return o===`sydney`&&(P.shake=[m(a*30,3)*6*A,0]),o===`gato`&&(P.vignette=.6,P.grain=.065),P}drawField(e,t,n,r){let i=this.variant,{fx0:a,fx1:c,fy0:d,fy1:f}=this,m=i===`gato`?p(this.ctx.start,this.ctx.start+.8,t):1;e.save(),e.globalAlpha=m,e.fillStyle=o(`ink`,i===`gato`?0:.9),e.fillRect(a,d,c-a,f-d),e.lineWidth=n,e.strokeStyle=o(`bone`,i===`gato`?.28:.42),i===`gato`&&(e.setLineDash([22,9+6*(.5+.5*Math.sin(t*.9))]),e.lineDashOffset=-t*6),e.strokeRect(a+.5*n,d+.5*n,c-a,f-d),e.setLineDash([]),e.strokeStyle=o(`bone`,.6),e.beginPath();for(let[t,n,r,i]of[[a,d,-1,-1],[c,d,1,-1],[a,f,-1,1],[c,f,1,1]])e.moveTo(t+r*6,n),e.lineTo(t+r*20,n),e.moveTo(t,n+i*6),e.lineTo(t,n+i*20);e.stroke(),e.font=l(u.mono(400),44),e.fillStyle=o(`ash`,.7),e.textBaseline=`alphabetic`,e.fillText(`›`,a+34,this.base-4);let h=this.toks.filter(e=>e.t0<=t).length;e.font=l(u.mono(500),13),e.letterSpacing=`3px`,e.fillStyle=o(`bone`,.6),e.fillText(`PROMPT`,a,f+30);let g=s(`PROMPT`,u.mono(500),13,3)+14;e.fillStyle=o(`signal`,.9),e.fillText(D[i].no,a+g,f+30),e.letterSpacing=`0px`,e.font=l(u.mono(400),13),e.fillStyle=o(`ash`,.75),e.fillText(D[i].params,a,f+52);let _=`P(doom) `,v=O(this.pd.value(t));e.fillText(_,a,f+74);let b=a+s(_,u.mono(400),13);e.fillStyle=o(`bone`,.85),e.fillText(v,b,f+74),e.fillStyle=o(`ash`,.75),e.fillText(` · ${D[i].pd}`,b+s(v,u.mono(400),13),f+74),e.textAlign=`right`,e.letterSpacing=`3px`,e.font=l(u.mono(500),13),e.fillStyle=o(`bone`,.6),e.fillText(`CONTEXT ${String(h).padStart(2,`0`)} / 8192`,c,f+30),e.letterSpacing=`0px`,e.font=l(u.mono(400),13),e.fillStyle=o(`ash`,.75);let x=` send  (irreversible)`;e.fillText(x,c,f+52),e.textAlign=`left`;{let t=s(` `,u.mono(400),13),n=c-s(x,u.mono(400),13)-t*.5,r=f+52-4.2,i=3.4;e.save(),e.strokeStyle=o(`ash`,.75),e.lineWidth=1.1,e.lineCap=`square`,e.lineJoin=`miter`,e.beginPath(),e.moveTo(n+i,r-i),e.lineTo(n+i,r+i*.25),e.lineTo(n-i,r+i*.25),e.moveTo(n-i+i*.55,r+i*.25-i*.55),e.lineTo(n-i,r+i*.25),e.lineTo(n-i+i*.55,r+i*.25+i*.55),e.stroke(),e.restore()}let S=t>=this.tEnter?.5**((t-this.tEnter)/.12):0,C=+(t>=this.tLast+.1),w=this.keyX,T=(d+f)/2,E=30*(1-.1*S);e.lineWidth=n*(1+C);let k=t>=this.tEnter?i===`gato`?.35+.3*S:1:0;k>0&&(e.fillStyle=o(`signal`,k),e.fillRect(w-E,T-E,E*2,E*2)),e.strokeStyle=k>0?o(`signal`,1):o(`bone`,.35+.35*C*(.5+.5*Math.cos(t*y*2))),e.strokeRect(w-E,T-E,E*2,E*2),e.strokeStyle=k>.5?o(`ink`,1):o(`bone`,.8),e.lineWidth=2.2*(1-.1*S),e.lineCap=`square`,e.lineJoin=`miter`;let A=E*.42;e.beginPath(),e.moveTo(w+A,T-A),e.lineTo(w+A,T+A*.25),e.lineTo(w-A,T+A*.25),e.moveTo(w-A+A*.45,T+A*.25-A*.45),e.lineTo(w-A,T+A*.25),e.lineTo(w-A+A*.45,T+A*.25+A*.45),e.stroke(),e.restore()}drift(e,t,n){if(this.variant!==`gato`)return{dx:0,dy:0,r:0};let r=t-((this.toks.find(t=>e>=t.ci-+!!t.space&&e<t.ci+t.n)??this.toks[this.toks.length-1]).word.end+.35);if(r<=0)return{dx:0,dy:0,r:0};let i=(this.text.length-1-e)*this.adv,a=r**1.3*p(0,.8,r);return{dx:-i*.045*a,dy:((b(e,11)-.5)*34-i/900*10)*a+Math.sin(t*.8+e*1.7)*2*Math.min(1,r),r:(b(e,13)-.5)*.16*a*Math.min(1,i/200)}}drawTokens(e,t,n){let r=this.variant,i=this.adv,a=this.base;e.save(),e.font=l(this.fam,A),e.textBaseline=`alphabetic`;for(let s of this.toks){if(s.t0>t)break;let c=this.tx0+(s.ci-+!!s.space)*i,d=this.tx0+s.ci*i,f=this.tx0+(s.ci+s.n)*i,p=t-s.t0,m=s.word,g=t<m.end,y=v(t,m.end,m.end+.35),b=.5**(p/.06),x=(1-h.outExpo(_(p/.18)))*-10,S=r===`gato`?1-.55*v(t,s.t0+2.2,s.t0+5):1,C=a+18,w=f-c-6,T=(r===`gato`?.3:.4)*S*(1-v(t,s.t0+.8,s.t0+3)*.4);e.fillStyle=o(`bone`,T),e.fillRect(c+3,C,w,n),e.fillRect(c+3,C-5,n,5),e.fillRect(c+3+w-n,C-5,n,5),e.font=l(u.mono(400),10),e.fillStyle=o(`ash`,.55*S),e.fillText(String(s.id),c+5,C+14),e.font=l(this.fam,A),s.space&&(e.fillStyle=o(`graphite`,.9*S),e.fillRect(c+i*.5-2,a-A*.2,3,3));let E=s.text,D=0;if(r===`sydney`&&s.first&&s.word===this.line.words[0]&&t>s.t0+.5&&t<m.end-.3){let e=this.ctx.audio.beatAt(t);e-Math.floor(e)<.075&&Math.floor(e)%2==1&&(E=`Bing,`,D=7)}for(let n=0;n<Math.min(s.n,E.length);n++){let r=E[n],c=this.drift(s.ci+n,t,s.t0),l=d+n*i+c.dx+D,u=a+x+c.dy,f;f=D?o(`bone`,.9):g||y<1?b>.05?o(`ember`,1):y>0?P(`signal`,`bone`,y):o(`signal`,1):o(`bone`,.95*S),e.fillStyle=f,c.r===0?e.fillText(r,l,u):(e.save(),e.translate(l+i/2,u-A*.35),e.rotate(c.r),e.fillText(r,-i/2,A*.35),e.restore())}}for(let n of this.line.words){if(n.start>t)break;let s=f.wordProgress(n,t),c=this.toks.filter(e=>e.word===n&&e.t0<=t);if(!c.length)continue;let l=c[0],u=c[c.length-1],d=this.tx0+(l.ci-+!!l.space)*i+3,p=this.tx0+(u.ci+u.n)*i-3,m=v(t,n.end,n.end+.4),h=(r===`gato`?.7:1)*(1-.75*m);e.fillStyle=o(`signal`,h),e.fillRect(d,a+17,(p-d)*s,3)}e.restore()}drawPopups(e,t,n){let r=this.variant;for(let i of this.toks){if(!i.dist)continue;let a=i.t0-j,c=i.tPopEnd+.12;if(t<a||t>c)continue;let d=_((t-a)/j),f=t>=i.t0,p=h.inCubic(v(t,i.tPopEnd,i.tPopEnd+.12)),y=this.tx0+i.ci*this.adv,x=this.fy0-26,S=i.dist,C=20+S.length*21+6;e.save(),e.translate(y,x),e.scale(1,1-p),e.globalAlpha=(r===`gato`?.85:1)*(1-p*.6),e.fillStyle=o(`bone`,.5),e.fillRect(0,0,n,this.base-A*.82-x),e.fillRect(-3,this.base-A*.82-x,7,n),e.fillStyle=o(`ink`,.86),e.fillRect(0,-C,290,C),e.fillStyle=o(`bone`,.35),e.fillRect(0,-C,290,n),e.fillRect(0,-C,n,C),e.textBaseline=`alphabetic`,e.font=l(u.mono(400),11),e.fillStyle=o(`ash`,.85),e.fillText(`p( next | context )`,10,-C+14),e.textAlign=`right`,e.fillText(f?`sampled`:`computing…`,282,-C+14),e.textAlign=`left`;let w=S[0][1];S.forEach(([n,a],c)=>{let p=r===`sydney`&&f&&t>i.t0+.25?_(a*(1+.5*m(t*2.7+c*7.3,i.id)),.001,.99):a,h=-C+20+(c+1)*21-5,v=c===i.pick,y=b(c,g(t),i.id)<.25+.75*d;if(!f&&!y)return;let x=f?1:.3+.7*d+(b(c,Math.floor(t*30),3)-.5)*.5*(1-d),S=f&&v,T=S?.5**((t-i.t0)/.08):0;S&&(e.fillStyle=o(`signal`,.14+.5*T),e.fillRect(1,h-15,289,20)),e.font=l(u.mono(S?500:400),14),e.fillStyle=S?o(`signal`,1):o(f?`ash`:`bone`,f?.8:.55);let E=s(` `,u.mono(500),14);S&&N(e,8+E*.5,h-4.4,3.6),e.fillText(`  `+n,8,h);let D=_(80*p/w*_(x,0,1.2),1.5,80);e.fillStyle=S?o(`signal`,1):o(`bone`,f?.3:.45),e.fillRect(160,h-9,D,7),e.font=l(u.mono(400),12),e.fillStyle=S?o(`signal`,1):o(`ash`,.8),e.textAlign=`right`,e.fillText(p>=.1||p>=.01?p.toFixed(2):p.toFixed(3),282,h),e.textAlign=`left`}),e.restore()}}drawCaret(e,t,n,r){let i=this.variant,a=this.toks.filter(e=>e.t0<=t).pop(),s=this.caretX(t,0)+4,c=a?t-a.t0:99,l=this.ctx.audio.beatAt(t),u=l-Math.floor(l),d=c<.45||u<.5;i===`chatgpt`&&t>this.tEnter+.05&&(d=!1);let f=this.base-A*.78,p=this.base+A*.12;if(i===`gato`&&a){let e=this.drift(this.text.length-1,t,a.t0);s+=e.dx,f+=e.dy,p+=e.dy,d=!0}return d?(e.fillStyle=o(`signal`,i===`gato`?.9:1),e.fillRect(s,f,3.5,p-f),{x:s+1.75,y:f+4,hot:i===`gato`?0:c<.3?.35*.5**(c/.1):0}):null}smileGeom(){return{cx:(this.fx0+this.fx1)/2,cy:this.fy1-190,R:800}}smileHeadAt(e){let t=this.tSmile0,n=this.tSmile1;if(e<t)return null;let r=h.inOutCubic(_((e-t)/(n-t))),i=this.smileGeom(),a=x(C.smileA1+.05,C.smileA0-.05,r);return{x:i.cx+Math.cos(a)*i.R,y:i.cy+Math.sin(a)*i.R*.55}}drawReply(e,t,n){if(t<this.tEnter)return null;let r=this.tx0,i=this.fy1+112;e.save();let a=this.tEnter+.07;if(e.font=l(u.mono(500),13),e.letterSpacing=`3px`,e.fillStyle=o(`signal`,.9),e.fillText(`REPLY`,r-96+8,i),e.letterSpacing=`0px`,e.font=l(u.mono(400),30),t<a){let n=1+Math.floor((t-this.tEnter)*20)%3;e.fillStyle=o(`bone`,.6),e.fillText(`·`.repeat(n),r,i)}else{let n=Math.min(this.reply.length,Math.floor((t-a)/.009));e.fillStyle=o(`bone`,.92),e.fillText(this.reply.slice(0,n),r,i)}let s=this.tSmile0,c=this.tSmile1,d=null;if(t>s){let n=h.inOutCubic(_((t-s)/(c-s))),r=this.smileGeom(),i=C.smileA1+.05,a=x(i,C.smileA0-.05,n);e.strokeStyle=o(`signal`,1),e.lineWidth=5,e.lineCap=`round`,e.beginPath();for(let t=0;t<=64;t++){let n=x(i,a,t/64),o=r.cx+Math.cos(n)*r.R,s=r.cy+Math.sin(n)*r.R*.55;t===0?e.moveTo(o,s):e.lineTo(o,s)}e.stroke(),n<1&&(d=this.smileHeadAt(t))}return e.restore(),d}};function N(e,t,n,r){e.beginPath(),e.moveTo(t-r*.8,n-r),e.lineTo(t+r*.9,n),e.lineTo(t-r*.8,n+r),e.closePath(),e.fill()}function P(e,t,n){let r=o(e).match(/\d+/g).map(Number),i=o(t).match(/\d+/g).map(Number);return`rgba(${[0,1,2].map(e=>Math.round(r[e]+(i[e]-r[e])*n)).join(`,`)},1)`}var F=`
uniform sampler2D ui; uniform float hotBoost; uniform float uiAlpha; uniform float zoomBlur; uniform vec2 zbCenter;
vec3 overUI(vec3 col, vec2 uv) {
  vec4 u = texture(ui, uv);
  if (zoomBlur > 0.0) {
    vec4 acc = u; float wsum = 1.0;
    for (int i = 1; i < 8; i++) { float k = float(i) / 7.0; vec4 s = texture(ui, mix(uv, zbCenter, k * zoomBlur)); acc += s * (1.0 - k * 0.6); wsum += 1.0 - k * 0.6; }
    u = acc / wsum;
    u.rgb /= max(u.a, 1e-3);
  }
  float hot = smoothstep(0.25, 0.7, u.r - u.g * 1.3);
  vec3 c = u.rgb * (1.0 + hotBoost * hot);
  return mix(col, c, u.a * uiAlpha);
}`,I={chatgpt:`
uniform float t, lt, aspect, camZ, glow, rot, rush, swallow, beat;
uniform vec2 vp;
${F}
// hairlines at integer v with a constant pixel width; fade to average tone when dense
float hairlines(float v, float wpx, float tone) {
  float fw = max(fwidth(v), 1e-5) * PX_SCALE;
  float sp = 1.0 / fw;                               // logical px per period
  float d = abs(fract(v + 0.5) - 0.5) * sp * PX_SCALE; // physical px
  float l = pxLine(d, wpx * 0.5 - 0.6, wpx * 0.5 + 0.6);
  float avg = min(1.0, wpx / sp) * 0.8;
  return mix(avg, l, smoothstep(2.2, 4.5, sp));
}
void main() {
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec2 q = rot2(rot) * (p - vp);
  float r = length(q);
  float a = atan(q.y, q.x);
  vec2 dir = vec2(cos(a), sin(a));
  // organic cross-section (gentle, slowly turning)
  float wob = 1.0 + 0.045 * snoise(dir * 0.9 + vec2(t * 0.05, 3.1)) + 0.02 * snoise(dir * 2.1 + vec2(1.7, t * 0.08));
  float R = r / wob;
  float z = 0.5 / max(R, 1e-4);            // depth of the wall seen at this radius
  // swallow: a contraction wave travelling toward the camera
  float wz = mix(14.0, 0.2, sat(swallow / 1.1));
  float wave = exp(-pow(z - wz, 2.0) * 0.5) * (1.0 - smoothstep(1.1, 1.6, swallow));
  z *= 1.0 - 0.18 * wave;
  float u = z * 2.3 + camZ;                 // along-throat coordinate: one ring per unit
  float fu = fract(u);
  // cartilage rings: narrow ridges, wide soft grooves; lit by a headlamp at the camera
  float ridge = pow(0.5 + 0.5 * cos(TAU * (fu - 0.5)), 4.0);
  float face = smoothstep(0.25, 0.5, fu) * (1.0 - smoothstep(0.5, 0.75, fu));
  float fog = exp(-z * 0.2);
  float shade = (0.08 + 0.92 * max(ridge, face * 0.7)) * fog;
  shade *= 1.0 + 0.5 * beat + 1.4 * wave;
  // engraving: hairlines along the rings (perspective-spaced, constant pixel width)
  float lines = hairlines(u * 11.0, 0.5 + 1.7 * sat(shade), shade);
  // longitudinal folds in the grooves: short broken radial strokes
  float ang = a / TAU * 220.0 + 1.5 * snoise(vec2(u * 0.3, a * 1.5));
  float brk = smoothstep(0.1, 0.4, snoise(vec2(u * 1.3, floor(ang) * 0.37)));
  float folds = hairlines(ang, 0.9, 1.0) * brk * (1.0 - ridge) * fog * smoothstep(0.05, 0.3, r);
  vec3 col = C_INK;
  col += C_BONE * 0.34 * lines * (0.25 + 0.75 * sat(shade)) + C_ASH * 0.10 * folds;
  // speed streaks on the rush
  col += C_BONE * 0.3 * rush * rush * hatch(ang * 0.5, 0.18) * smoothstep(0.06, 0.5, r);
  // the pit: a deep ember glow at the vanishing point
  float g = exp(-r * mix(11.0, 1.4, sat(rush * rush))) * glow;
  col = mix(col, col * 0.3, smoothstep(0.25, 0.0, r) * 0.7);
  col += heat(0.3 + 0.45 * sat(g)) * g * 0.8;
  col = overUI(col, vUv);
  fragColor = vec4(col, 1.0);
}`,sydney:`
uniform float t, lt, aspect, spacing, barW, barCx, shut, beat, light;
${F}
float barsCov(float x, float w) {
  float d = x - barCx;
  float m = mod(d, spacing) - spacing * 0.5;
  return m;
}
void main() {
  vec2 px = vUv * vec2(${i}.0, ${n}.0);
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  // background: deep ink with a faint cold wall texture (engraved horizontal lines)
  float wall = hatch(px.y / 7.0, 0.08 + 0.1 * sat(snoise(p * 3.0 + 4.0)));
  vec3 col = C_INK + C_GRAPHITE * 0.05 * wall;
  col += C_ASH * 0.04 * exp(-dot(p, p) * 3.0);
  col = overUI(col, vUv);
  // shadows of the bars on the prompt plane (offset, soft)
  float m = barsCov(px.x - 26.0, barW);
  float sh = 1.0 - smoothstep(barW * 0.5 - 6.0, barW * 0.5 + 10.0, abs(m));
  col *= 1.0 - 0.72 * sh;
  // the bars: engraved iron cylinders, lit from the left
  float mb = barsCov(px.x, barW);
  float cov = aaFill(abs(mb) - barW * 0.5);
  float shutCov = aaFill(abs(mb) - mix(barW * 0.5, spacing * 0.5 + 2.0, shut));
  float s = clamp(mb / (barW * 0.5), -1.0, 1.0);
  vec3 n = vec3(s, 0.0, sqrt(max(0.0, 1.0 - s * s)));
  vec3 L = normalize(vec3(-0.7, 0.2, 0.7));
  float diff = max(0.0, dot(n, L));
  float spec = pow(max(0.0, dot(n, normalize(L + vec3(0, 0, 1)))), 30.0);
  float grain = snoise(vec2(px.x * 0.05, px.y * 0.004)) * 0.5 + 0.5;
  float eng = hatch(s * 4.0 + px.y * 0.002, diff * (0.55 + 0.3 * grain));
  vec3 bar = C_INK * 0.4 + C_BONE * (0.16 * eng + 0.55 * spec) * (1.0 + 0.6 * light);
  col = mix(col, bar, cov);
  col = mix(col, C_INK * 0.25, shutCov * (1.0 - cov) * step(0.001, shut));
  fragColor = vec4(col, 1.0);
}`,gato:`
uniform float t, lt, aspect, glow, beat;
${F}
void main() {
  vec2 p = (vUv - 0.5) * vec2(aspect, 1.0);
  vec3 col = C_INK;
  col += C_ASH * 0.035 * glow * exp(-dot(p * vec2(0.8, 1.6), p * vec2(0.8, 1.6)) * 4.0);
  // motes: sparse points drifting upward very slowly
  vec2 g = p * 18.0 + vec2(0.0, -t * 0.12);
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  vec2 h = hash22(id);
  vec2 o = (h - 0.5) * 0.7 + 0.08 * vec2(sin(t * 0.3 + h.x * 6.0), cos(t * 0.23 + h.y * 6.0));
  float d = length(f - o);
  float on = step(0.86, hash12(id + 7.0));
  col += C_BONE * on * 0.18 * smoothstep(0.035, 0.0, d) * glow;
  col = overUI(col, vUv);
  fragColor = vec4(col, 1.0);
}`};export{M as default};