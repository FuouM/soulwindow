import{Nt as e,ft as t,h as n,rt as r}from"./three.core-xn72rMvi.js";import{m as i,r as a}from"./gl-okQCt6kw.js";var o=640,s=360,c=240,l=[`........................O...........`,`......................O.O...........`,`............OO......OO............OO`,`...........O...O....OO............OO`,`OO........O.....O...OO..............`,`OO........O...O.OO....O.O...........`,`..........O.....O.......O...........`,`...........O...O....................`,`............OO......................`],u=[`OO..`,`O.O.`,`..O.`,`..OO`],d=[`..OOO...OOO..`,`.............`,`O....O.O....O`,`O....O.O....O`,`O....O.O....O`,`..OOO...OOO..`,`.............`,`..OOO...OOO..`,`O....O.O....O`,`O....O.O....O`,`O....O.O....O`,`.............`,`..OOO...OOO..`],f=[`..O....O..`,`OO.OOOO.OO`,`..O....O..`],p=[`OOO`],m=[`.OOO`,`OOO.`],h=[`OO..`,`OO..`,`..OO`,`..OO`],g=[`.........O............`,`.......O.O............`,`......O.O.............`,`OO...O..O...........OO`,`OO....O.O...........OO`,`.......O.O............`,`.........O............`];function _(e){let t=[];return e.forEach((e,n)=>{for(let r=0;r<e.length;r++)e[r]===`O`&&t.push([r,n])}),t}var v=[([e,t])=>[e,t],([e,t])=>[-e,t],([e,t])=>[e,-t],([e,t])=>[-e,-t],([e,t])=>[t,e],([e,t])=>[-t,e],([e,t])=>[t,-e],([e,t])=>[-t,-e]];function y(e,t,n,r,i){let a=t.map(v[n]),o=1/0,s=1/0;for(let[e,t]of a)o=Math.min(o,e),s=Math.min(s,t);for(let[t,n]of a){let a=((t-o+r)%640+640)%640,c=((n-s+i)%360+360)%360;e[c*640+a]=1}}function b(e){return[..._(l),..._(u).map(([t,n])=>[t+57+e,n+43+e])]}function x(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263)|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296}var S=80,C=90;function w(e,t={}){let n=new Uint8Array(230400),r=t.guns??.35,i=t.osc??.5,a=[d,f,g,p,m,h];for(let t=0;t<4;t++)for(let o=0;o<8;o++){let s=t*8+o,c=x(e,s*3),l=o*80+3,u=t*90+3;if(c<r){let t=2+Math.floor(x(e,s*3+1)*8),r=Math.floor(x(e,s*3+2)*8);y(n,b(t),r,l,u)}else if(x(e,s*3+1)<i){let t=a[Math.floor(x(e,s*3+2)*a.length)],r=l+Math.floor(x(e,s*7)*50),i=u+Math.floor(x(e,s*11)*70);y(n,_(t),Math.floor(x(e,s*13)*4)*2%8,r,i)}}return n}function T(e,t,n=640,r=360){for(let i=0;i<r;i++){let a=(i+r-1)%r*n,o=i*n,s=(i+1)%r*n;for(let r=0;r<n;r++){let i=(r+n-1)%n,c=(r+1)%n,l=e[a+i]+e[a+r]+e[a+c]+e[o+i]+e[o+c]+e[s+i]+e[s+r]+e[s+c];t[o+r]=+(l===3||e[o+r]===1&&l===2)}}}var E=class{w;h;rts=[];rtGens=new Int32Array(8).fill(-1);head=0;stepPass;seedPass;seedTex;gen=-1;constructor(o,s,c){this.w=o,this.h=s;let l={pxScale:1,type:e,minFilter:r,magFilter:r,depthBuffer:!1};for(let e=0;e<8;e++)this.rts.push(i(o,s,l));let u=new Uint8Array(o*s*4);for(let e=0;e<s;e++)for(let t=0;t<o;t++)u[((s-1-e)*o+t)*4]=c[e*o+t]*255;this.seedTex=new n(u,o,s,t,e),this.seedTex.minFilter=this.seedTex.magFilter=r,this.seedTex.needsUpdate=!0,this.stepPass=new a(`
      uniform sampler2D uPrev;
      void main() {
        ivec2 size = textureSize(uPrev, 0);
        ivec2 coord = ivec2(gl_FragCoord.xy);
        int s = 0;
        for (int dy = -1; dy <= 1; dy++) {
          int y = (coord.y + dy + size.y) % size.y;
          for (int dx = -1; dx <= 1; dx++) {
            if (dx == 0 && dy == 0) continue;
            int x = (coord.x + dx + size.x) % size.x;
            s += int(texelFetch(uPrev, ivec2(x, y), 0).r > 0.5);
          }
        }
        float alive = texelFetch(uPrev, coord, 0).r;
        float next = (s == 3 || (alive > 0.5 && s == 2)) ? 1.0 : 0.0;
        fragColor = vec4(next, next, next, 1.0);
      }
    `,{uPrev:{value:null}}),this.seedPass=new a(`
      uniform sampler2D uSeedTex;
      void main() {
        float v = texelFetch(uSeedTex, ivec2(gl_FragCoord.xy), 0).r > 0.5 ? 1.0 : 0.0;
        fragColor = vec4(v, v, v, 1.0);
      }
    `,{uSeedTex:{value:this.seedTex}})}reseed(e){this.seedPass.render(e,this.rts[0]),this.rtGens.fill(-1),this.rtGens[0]=0,this.head=0,this.gen=0}at(e,t){for(let e=0;e<8;e++)if(this.rtGens[e]===t)return this.rts[e].texture;for((this.gen<0||t<this.gen)&&this.reseed(e);this.gen<t;){let t=this.rts[this.head],n=(this.head+1)%8,r=this.rts[n];this.stepPass.u.uPrev.value=t.texture,this.stepPass.render(e,r),this.head=n,this.gen++,this.rtGens[this.head]=this.gen}return this.rts[this.head].texture}dispose(){for(let e of this.rts)e.dispose();this.seedTex.dispose()}};export{C as a,T as c,c as i,s as n,S as o,o as r,w as s,E as t};