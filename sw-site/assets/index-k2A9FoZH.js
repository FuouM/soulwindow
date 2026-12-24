var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=class extends Error{constructor(e){let t=Error,n=t.stackTraceLimit;n&&(t.stackTraceLimit=0),super(),n&&(t.stackTraceLimit=n),this.source=e}},r=class extends Error{constructor(e,t){try{var n=String(t instanceof Error?t.message:t)}catch{}super(n,{cause:t}),this.source=e}};function i(e){return e instanceof r?e.cause:e}var a=1024,o=2048,s=4096,c=8192,l=16384,u=1<<17,d=1<<18,f=1<<19,p=1<<22,m=1<<23,h=1<<20,g=1024,_=4096,v=1<<18,y=1<<21,b=1<<22,x={},S={},C=Symbol(`refresh`),w=Set;function T(e){let t=e.pe;for(;t;)t.R|=32,T(t),t=t.Ge}var E;function ee(e){try{e()}catch(e){E||=[e],ht()}}function te(e){let t=E;if(E=void 0,t&&!e)throw t[0]}function ne(e,t=!1,n){let r=e.R;if(r&64)return;t&&(n||e.T===null||e.T.me===null&&e.T.Le===null||ne(e,!1,!0),e.R=r|64,e.X&&(cn(e),(e.m&1&&e.T?.Re!=null||r&2048||Tt.length)&&ht()));let i=n?e.T.me:e.pe;for(n?e.T.me=null:e.pe=null;i;)i.l&=-33,Ht(i,ot),Qt(i),i.Me=i,ne(i,!0),i=i.Ge;if(n||(e.be=0),t&&!n&&!(r&32)&&e._parent!==null&&!(e._parent.R&64)){let t=e.Me,n=e.Ge;t===null?e._parent.pe=n:t.Ge=n,n!==null&&(n.Me=t),e.Me=null}if(ie(e,n),t&&e.ze){let t=e.ze;e.ze=void 0,ee(t)}}function re(e,t){let n=e.pe;t.Me=null,t.Ge=n,n!==null&&(n.Me=t),e.pe=t}function ie(e,t){let n=t?e.T.Le:e.ke;if(n){if(t?e.T.Le=null:e.ke=null,Array.isArray(n))for(let e=n.length-1;e>=0;e--)ee(n[e]);else ee(n)}}function ae(e,t){for(;e.l&4&&e._parent;)e=e._parent;if(e.id!=null)return ce(e.id,t?e.be++:e.be);throw Error()}function oe(e){return ae(e,!0)}function se(e,t,n){return e?.id??(t?n?.id:n?.id==null?void 0:oe(n))}function ce(e,t){let n=t.toString(36),r=n.length-1;return e+(r?String.fromCharCode(64+r):``)+n}function le(){return On?k:null}function ue(){return k}function de(e,t=k){return t&&(t.ke?Array.isArray(t.ke)?t.ke.push(e):t.ke=[t.ke,e]:t.ke=e),e}function fe(e){return!!(e.R&64)}function pe(e=!0){ne(this,e),E&&!O.Y&&te()}function me(e){let t=k,n=e?.transparent??!1,r={id:se(e,n,t),l:n?4:0,R:0,Qe:!0,Ke:t?.Qe?t.Ke:t,pe:null,Ge:null,Me:null,ke:null,A:t?.A||S,be:0,T:null,_parent:t,dispose:pe};return t&&re(t,r),r}function he(e,t){let n=me(t);return yr(n,()=>e(pe.bind(n,!0)))}var ge=null,_e=null,ve=null,ye=null,be=null,xe=null,Se=null,Ce=null,we=null,Te=null,Ee=null,De=null,Oe=null,ke=null;function Ae(e,t){Oe=e,ke=t}var je=null,Me=null,Ne=null,Pe=null,Fe=null,Ie=null,Le=void 0,Re=[];function ze(e,t=null){let n={ln:[],rn:[[],[]],fn:[],eo:null,_parent:t,P:e,Pe:null,tt:0,nt:!1,nn:null,Ue:!1,un:!1,I:null};return e||Re.push(n),n}var Be=null,Ve=null,He=null;function Ue(e,t){if(O.Y&&!t||Ve!==null)return Ke(e);He===null?He=Ge(e):qe(Ge(e),He),ht()}function D(e){return e.T.Re=Ge(e.T.Re)}function We(e){return e=Ge(e),Re.indexOf(e)===-1?null:e}function Ge(e){for(;e.eo!==null;)e=e.eo;return e}function Ke(e){let t=e&&We(e),n=Ve;n===null?(e===null||t)&&(Ve=t||ze(!1)):t&&qe(t,n),O.Y||ht()}function qe(e,t){e=Ge(e),t=Ge(t),e===t||e.P||t.P||(e.eo=t,t.tt+=e.tt,t.nt||=e.nt,wt(t.ln,e.ln),wt(t.rn[0],e.rn[0]),wt(t.rn[1],e.rn[1]),wt(t.fn,e.fn),e.I!==null&&wt(t.I??=[],e.I),Re.splice(Re.indexOf(e),1))}function Je(e){return e.tt!==0||Xe(e.ln,e)||!!be?.(e)}var Ye=null;function Xe(e,t,n){for(let r=0;r<e.length;r++){let i=e[r];if(!(!(i.m&1)||i.R&64||i.l&8192||i.T.Re!==null&&D(i)!==t||n&&!n(i,t))){if(i.i===1){if(Ze(i,Ye??t))return!0}else for(let e=i.o;e!==null;e=e.t){let n=e.u;if((n.i===1&&n.m&1||n.R&2048||n.l&16384&&n.m===1)&&(e.Ne===n.de||n.T?.U!=null)&&!(n.R&64)&&Ze(n,Ye??t))return!0}}}return!1}function Ze(e,t){return!Te?.(e)&&!(e.R&32&&Qe(e,t))}function Qe(e,t){for(;e?.R&32;)e=e._parent;return e?.l&256&&e.T?.Re!=null&&D(e)===Ge(t)}var $e=[];function et(e){$e.push(e)}var tt=[];function nt(e){Ht(e,ot),e.R&=-4,tt.push(e)}function rt(e,t){e.l|=256,it(e,t)}function it(e,t){let n=Nn(e);n.Re!==t&&(n.Re=t,t.ln.push(e))}function at(e,t){for(let n=e.pe;n!==null;n=n.Ge)n.T?.Re?.P||(n.X!==void 0&&(n.l&256||rt(n,t),n.l|=h),at(n,t))}var ot={et:Array(2e3).fill(void 0),p:!1,Fe:0,Et:0},st=0,ct=!1,lt=!1,ut=!1,dt=0,ft=0,pt=0;function mt(e){pt=e}function ht(){lt?yt():ct||(ct=!0,!dt&&!O.Y&&queueMicrotask(It))}var gt=Symbol.for(`solid-js/root-error-hook`),_t=`[REACTIVITY_HALTED]`;function vt(e){if(lt)return;lt=!0,te(!0);let t=_t,n=e!==void 0&&globalThis.reportError;n||e===void 0?console.error(t):console.error(t,e),n&&n(e)}function yt(){ut||(ut=!0,console.error(_t))}var bt=class e{rn=[[],[]];Y=!1;flush(){if(!this.Y){this.Y=!0,or(),Be=null,He=null;try{rn(),Gt(ot,e._e),this.settle(),st++,ct=ot.Et>=ot.Fe||Tt.length!==0,this.run(1),this.run(2)}finally{this.Y=!1,He=null}}}settle(){ve?.()&&Gt(ot,e._e);let t=Ve;Ve=null,_e?.(t);let n=t!==null&&!t.P?Ge(t):null;if(n!==null){let e=Tt.length;for(let t=0;t<e;t++){let e=Tt[t];if(!(e.l&2304)&&(e.T===null||e.T.Re===null||!e.T.Re.P)){if(e.ue===x&&e.m&4&&e.i!==1)continue;if(e.ue!==x&&!(e.m&5)&&e.T?.me==null&&e.T?.Le==null&&!e.T?.Te&&gr(e,e.le,e.ue)){e.ue=x,e.l&=-129;continue}rt(e,n)}e.l&128&&at(e,n)}Tt.length=0,Oe?.(n),tt.splice(0)}else{Ft();for(let e=0;e<$e.length;e++){let t=$e[e];t.T?.U==null&&!t.Ae&&Zt(t)}}$e.length&&=0;let r=this.rn;this.rn=[[],[]];for(let e=Re.length-1;e>=0;e--){let t=Re[e];Je(t)||(Re.splice(e,1),ye?.(t),St(t),e=Re.length)}ke?.();let i=n&&We(n);je?.(i);let a=i!==null;for(let e=0;e<2;e++)a&&wt(i.rn[e],r[e]),this.rn[e]=a||this.rn[e].length?[].concat(a?[]:r[e],this.rn[e]):r[e];if(tt.length!==0){let e=tt.splice(0).sort((e,t)=>e.he-t.he);for(let t=0;t<e.length;t++)e[t].R&64||An(e[t])}Ee?.()}run(e){let t=this.rn[e-1];t.length&&(this.rn[e-1]=[],Lt(t,e))}enqueue(e,t,n=Be){e&&(n?.P?n:this).rn[e-1].push(t),ht()}notify(e,t,n,r){return Ce?.(e,n&t,r)?!0:t&1?(n&1&&Be===null&&Ke(null),!0):!1}};function xt(e){let t;for(let n=0;n<e.fn.length;n++){let r=e.fn[n],i=r.T?.U?.source;if(!(r.R&64||r.m&2&&(r.i||!(r.l&8388608))&&i!==r&&(i?.m??2)&2)&&r.R&2048){t=1,e.P||(r.R&=~o),r.Ae=!1;for(let e=r.pe;e!==null;e=e.Ge)e.i&&(e.Ae=!1);xe?.(r),Rt(r)}}return e.fn.length=0,t}function St(e){let t=xt(e);for(let t=0;t<e.ln.length;t++){let n=e.ln[t];n.T.Re!==null&&D(n)===e&&(n.T.Re=null,Pt(n))}t?O.rn[1].push(()=>Ct(e)):Ct(e)}function Ct(e){for(let t=0;t<2;t++)wt(O.rn[t],e.rn[t]),e.rn[t]=[]}function wt(e,t){for(let n=0;n<t.length;n++)e.push(t[n])}var Tt=[];function Et(e,t){t.fn.push(e),e.R|=o}function Dt(e){Tt.push(e),O.Y||tr()}var Ot=0;function kt(){Ot++}function At(e){e.we=Ot;let t=!!(e.l&512)&&e.T?.De!==void 0;for(let n=e.o;n!==null;n=n.t){let r=n.u;r.R&4&&n.Ne===r.de&&(n!==r._||!e.X)&&(r.R|=s),t&&r.l&8?r.R|=256:(Rt(r),r.R&8388608&&Wt(r._parent,1))}}function jt(e){e.Ae=!0,O.enqueue(e.i,e.W??=bt.q.bind(null,e))}function Mt(e){return e.ue!==x&&(e.le=e.ue,e.ue=x)}function Nt(e){return!(e.m&4)&&!!e.T?.Ee&&!e.T.Ve&&(e.ue=x,!0)}function Pt(e){if(!e.X){e.l&=-385,Mt(e);return}let t=!!(e.m&1)&&(e.ue===x||Nt(e)),n=e.l&y;if(!t&&e.T&&(e.T.Te=null),e.l=t?e.l&-1048833|g:e.l&-3147137,n){let t=e.ue;e.ue=x,e.ie=st+1,En(e,2,t)}else Mt(e)&&(e.m&=-5,e.T!=null&&(e.T.Ve=!1,e.T.je=x),e.i&&e.i!==3&&jt(e));e.Ie=!1,e.R&=~a,e.T?.U??Zt(e),e.m&1||(e.m&=-5),t||e.T==null||e.T.me===null&&e.T.Le===null||bt.Ce(e,!1,!0)}function Ft(){for(let e=0;e<Tt.length;e++){let t=Tt[e];t.l&2304||Pt(t)}Tt.length=0}var O=new bt;function It(e){if(ft>0)return e?e():void 0;if(e){dt++;try{return e()}finally{try{It()}finally{dt--}}}if(!O.Y&&!lt){for(;ct;)O.flush();te()}}function Lt(e,t){for(let n=0;n<e.length;n++)e[n](t)}function Rt(e){ot.Fe>e.he&&(ot.Fe=e.he),Bt(e,ot)}function zt(e,t){let n=(e._parent?.Qe?e._parent.Ke?.he:e._parent?.he)??-1;n>=e.he&&(e.he=n+1);let r=e.he,i=t.et[r];if(i===void 0)t.et[r]=e;else{let t=i.We;t.ve=e,e.We=t,i.We=e}r>t.Et&&(t.Et=r)}function Bt(e,t){let n=e.R;n&12||(n&1?e.R=n&-4|10:(e.R=n|8,t.p&&Wt(e)),n&16||zt(e,t))}function Vt(e,t){let n=e.R;n&28||(e.R=n|16,zt(e,t))}function Ht(e,t){let n=e.R;if(!(n&24))return;e.R=n&-25;let r=e.he;if(e.We===e)t.et[r]=void 0;else{let n=e.ve,i=t.et[r],a=n??i;e===i?t.et[r]=n:e.We.ve=n,a.We=e.We}e.We=e,e.ve=void 0}function Ut(e){if(!e.p){e.p=!0;for(let t=0;t<=e.Et;t++)for(let n=e.et[t];n!==void 0;n=n.ve)n.R&8&&Wt(n)}}function Wt(e,t=2){let n=e.R;if(!((n&3)>=t)){e.R=n&-4|t;for(let t=e.o;t!==null;t=t.t)Wt(t.u,1)}}function Gt(e,t){for(e.p=!1,e.Fe=0;e.Fe<=e.Et;e.Fe++){let n=e.et[e.Fe];for(;n!==void 0;)n.R&8?t(n):Kt(n,e),n=e.et[e.Fe]}e.Et=0}function Kt(e,t){Ht(e,t);let n=e.he;for(let t=e.C;t;t=t.G){let e=t.S;e.X&&e.he>=n&&(n=e.he+1)}if(e.he!==n){e.he=n,qt(e,n);for(let n=e.o;n!==null;n=n.t)n.u!==e._parent&&Vt(n.u,t)}}function qt(e,t){for(let n=e.pe;n;n=n.Ge)if(n.Qe)qt(n,t);else if(n.he<=t){let e=n.R&24;Ht(n,ot),n.he=t+1,e&&(e&8?Bt:Vt)(n,ot),qt(n,t+1)}}var Jt;function Yt(e){Jt=e}function Xt(e){let t=e.S,n=e.G,r=e.t,i=e.en;return r===null?t.Ze=i:r.en=i,i===null?(t.o=r,r===null&&(t.l&4096?Jt(t):t.T?.Ye&&ee(t.T.Ye),t.X&&t.l&32&&!(t.R&32)&&!(t.m&1)&&($t?$t.push(t):tn(t)))):i.t=r,n}function Zt(e){let t=e._,n=t===null?e.C:t.G;if(n!==null){do n=Xt(n);while(n!==null);t===null?e.C=null:t.G=null}}function Qt(e){e.C&&(e._=null,Zt(e))}var $t=null,en=e=>$t=e;function tn(e){Ht(e,ot),Qt(e),ne(e,!0)}var nn=new w;function rn(){if(nn.size!==0){for(let e of nn)!e.o&&e.l&32&&!(e.m&1)&&!(e.R&96)&&tn(e);nn.clear()}}function an(e,t){let n=t._;if(n!==null&&n.S===e)return;let r=null,i=t.R&4;if(i&&(r=n===null?t.C:n.G,r!==null&&r.S===e))return r.Ne=t.de,t._=r;let a=e.Ze;if(a!==null&&a.u===t&&(!i||a.Ne===t.de))return;let o=t._=e.Ze={S:e,u:t,G:r,en:a,t:null,Ne:t.de};n===null?t.C=o:n.G=o,a===null?e.o=o:a.t=o,kt()}function on(e,t){return!e.T?.se?.has(t)&&((Nn(e).se??=new w).add(t),!0)}function sn(e,t){let n=e.T?.se;return n?.delete(t)?(n.size||(e.T.se=void 0),!0):!1}function cn(e){e.T!==null&&(e.T.Ee=null)}function ln(e){e.T!==null&&(e.T.se=void 0)}function un(e,t){for(let n=e.C;n;n=n.G){let e=n.S;if(!(e.R&64)&&(e===t?e.m&1:e.T?.se?.has(t)))return!0}return!1}function dn(e,t){Nn(e).fe=!0,t.source&&on(e,t.source),e.m&2||fn(e,t.source,t)}function fn(e,t,r){if(!t){e.T!==null&&(e.T.U=null);return}let i=r instanceof n&&r.source===t?r:e.T?.U;Nn(e).U=i instanceof n&&i.source===t?i:new n(t)}function pn(e,t){for(let n=e.o;n!==null;n=n.t)t(n.u,n)}function mn(e,t){let n=new w,r=e=>{let i=n.has(e);t(e,i)!==!1&&!i&&(n.add(e),pn(e,r))};pn(e,r)}function hn(e){e.X&&e.l&32&&!e.o&&!(e.R&32)&&!(e.m&1)&&(e.R&8?e.R|=p:tn(e))}function gn(e){let t;if(mn(e,(e,n)=>{!n&&!e.o&&e.l&32&&(t??=[]).push(e)}),t)for(let e of t)hn(e)}function _n(e,t,n){return!(e.l&256||n&&e.R&16384&&O.Y&&!e.rr)||Be?!1:(ln(e),e.T&&(e.T.fe=!1),(e.m&=6)&2||fn(e),e.ue=t instanceof r?t:new r(e,t),e.l|=128|y,yn(e),ht(),!0)}function vn(e,t){let n=!1;mn(e,(e,r)=>{!r&&e.T?.U===t&&(Rt(e),n=!0)}),n&&ht()}function yn(e,t=e){sn(e,t);let n=!1,r;if(mn(e,(i,a)=>{if(a||t!==e&&un(i,t)||!sn(i,t))return!1;i.ie=st;let o=i.T?.se?.values().next().value,s=i.m&2;o?s||fn(i,o):(i.m&=-2,s||fn(i),i.l&256&&!(t.m&1)&&Ke(D(i)),i.T?.fe?(Rt(i),n=!0):Oe&&i.rr?.st(),i.T!==null&&(i.T.fe=!1),!i.o&&i.l&32&&(r??=[]).push(i),Pe?.(i,e))}),r)for(let e of r)hn(e);n&&ht()}function bn(e){return typeof e==`object`&&!!e&&typeof e.then==`function`}function xn(e){let t=e.T?.Se;t!=null&&(e.T.Se=null,t())}function Sn(e,t,n,r,i){try{n(t)}catch(e){return i(e),!1}return e.l&256||(e.T.Te=null,e.l&=~g),r&&Tn(e,!0),!0}function Cn(e,t,r,i){let a=!1,o=!1;if(typeof t==`object`&&t&&Yn(()=>{a=t[Symbol.asyncIterator],o=!a&&bn(t)}),!o&&!a)return e.T!==null&&(e.T.Ee=null),e.Ie=!1,t;Nn(e).Ee=t,e.T.ce=pt||0x7fffffff,e.T.se=void 0;let s,c=r=>{if(e.T?.Ee!==t)return;let a=r instanceof n;a&&e.Ie?(cn(e),dn(e,r),e.ie=st):((a||!_n(e,r))&&(En(e,a?1:2,r),a||ne(e,!1,!0)),a&&yn(e),e.ie=st,a||gn(e),i?.(r,a))},l=(n,i)=>{if(e.T?.Ee!==t||e.R&2)return;let a=Ne&&Tt.some(e=>e.ue!==x),o=e.m&4;if(Tn(e),r){if(!r(n,o,c))return}else _r(e,()=>n);e.ue===x&&(e.Ie=!1,Zt(e)),yn(e),ht(),(i||!a)&&It(),i?.()},u=()=>e.l&32&&!e.o&&!(e.m&1)?(tn(e),!0):!1,d=(n,r)=>{let i=n[Symbol.asyncIterator](),a=!1,o=!1,d=!r,f=()=>{if(!o){o=!0;try{let e=i.return?.();bn(e)&&e.then(void 0,()=>{})}catch{}}};de(f,r),Nn(e).Se=f;let p=()=>{try{u()||m()}catch(e){c(e)}},m=()=>{let n,r,f=!1,h=!1,g=!0,_=i.next();if((bn(_)?_:{then:e=>void e(_)}).then(r=>{if(g&&d)n=r,f=!0,r.done&&(o=!0);else if(e.T?.Ee!==t)return;else r.done?(o=!0,a?(ht(),It()):l(void 0),u()):(a=!0,l(r.value,p))},n=>{g&&d?(r=n,h=!0):e.T?.Ee===t&&(o=!0,c(n),u())}),g=!1,h){if(o=!0,c(r),d)throw r;return!0}return f&&!n.done?(s=n.value,a=!0,m()):f&&n.done},h=m();return d=!1,a||h},f=null,p=(e,t)=>{let n=!1;if(typeof e==`object`&&e&&Yn(()=>{n=e[Symbol.asyncIterator]}),!n)return!1;s=void 0;let r=d(e,t);return t||(f=r),!0};if(o){let n=!1,r=!1,i,a=!0;if(t.then(r=>{if(a)s=r,n=!0;else{try{if(e.T?.Ee===t&&!(e.R&64)&&p(r,e))return;l(r)}catch(e){c(e)}u()}},e=>{a?(i=e,r=!0):(c(e),u())}),a=!1,r)throw c(i),i;n?p(s)||(e.Ie=!1):f=!1}if(a&&p(t),f!==null){if(!f){if(e.Ie)return e.le;throw new n(k)}e.Ie=!1}return s}function wn(e,t=!1){e.T?.se&&ln(e),e.T?.fe&&(e.T.fe=!1),e.m=t?0:e.m&4,e.T?.U&&fn(e);let n=Hn(e);n&&n.call(e)}function Tn(e,t=!1){let n=e.T?.se;n&&(n.delete(e),n.size)?(e.T.fe=!1,t&&(e.m=1),fn(e,n.values().next().value)):wn(e,t)}function En(e,t,i){t===2&&!(i instanceof r)&&!(i instanceof n)&&(i=new r(e,i));let a=t===1&&i instanceof n&&i.source;a?(e.m&2&&(e.T.Te=e.T.U),on(e,a)):ln(e),e.m=t|(t===2?e.m&12?8:0:t===1&&e.m&8?4:e.m&4),a?fn(e,a,i):Nn(e).U=i;let o=Hn(e);o?o.call(e):Dn(e,t,i)}function Dn(e,t,r){let i=t===1&&r instanceof n&&r.source;pn(e,(n,a)=>{n.ie=st,n.l&16384||t===1&&a.Ne!==n.de?(t!==1&&sn(n,e)&&yn(n,e),Rt(n),ht()):i&&n.T?.se?.has(i)?Be===null&&(n.l&2304)==256&&O.Y&&!we?.(n,i.ie===st)&&Ke(D(n)):(i||t!==1&&(n.T?.U!==r||n.T?.se))&&(Dt(n),t!==1||(n.l&2304)!=256||n.i||Ke(D(n)),En(n,t,r),n.rr?.st(t,r))})}bt._e=e=>{e.i===3?(Ht(e,ot),e.Ae=!0,O.enqueue(2,e.Z)):e.R&32&&!(e.R&65536)?nt(e):An(e)},bt.Ce=ne;var On=!1,k=null,kn;function An(e,t=!1){kt();let r=e.i,i,a=Be,m=ge&&(kn=t&&(a||kn)),h=e.l&y;if(!t){if(Ht(e,ot),e.T!==null&&(e.T.Ee=null,xn(e)),e.l&256){let t=D(e);t.P||e.l&524288||(e.l&8421376?t!==Ve&&!(e.m&4||e.l&1048576)&&(e.ue!==x&&At(e),e.ue=x,e.l&=-257):Ue(t,we?.(e,e.m&4)))}if(r===3||e.l&128){let t=$t;en(i=[]),ne(e),en(t)}else(e.pe!==null||e.ke!==null)&&Rn(e);e.l&2097152&&(e.ue=x,e.l^=y)}let g=e.m&4,_=e.m&2&&e.T?.U,v=!!(e.m&1)&&e.T?.se,b=e.T?.se?.has(e),S=!1,C=!!(e.R&8192)&&!(e.T!==null&&!e.T.Ve&&(e.m&1||e.ue!==x&&!e.T.Ht&&!(e.R&1024))),w=k;k=e,e._=null,e.de++;let T=e.R&p;e.R=4|e.R&(32|c),e.ie=st;let E=e.ue===x?e.le:e.ue,ee=e.he,te=!1,re=!1,ie=On;On=!0;try{if(e.l&64)E=e.X(E),e.T!==null&&(e.T.Ee=null),e.Ie=!1;else{let t=e.T?.Ee,n=e.X(E),r=typeof n==`object`&&!!n,i=e.T?.Ee!==t;E=i||!r?n:Cn(e,n),!i&&!r&&(e.T!==null&&(e.T.Ee=null),e.Ie=!1)}e.m===0&&e.T===null||wn(e,t)}catch(t){let r=t instanceof n;if(r&&e.Ie)dn(e,t);else if((r||!(S=_n(e,t,!0)))&&(r&&(Nn(e).fe=!0),En(e,r?1:2,t),r&&b&&!e.T?.Ee&&yn(e)),(r||S)&&v)for(let t of v)t!==e&&!(e.T?.se?.has(t)&&(t.m&1||un(e,t)))&&yn(e,t)}finally{if(On=ie,te=(e.R&s)!==0,re=!!(e.R&(m?a||r||!(e.m&1)?128|l:0:128)),e.R=e.R&(96|o|l|u|d|f)|(t?e.R&256:0),k=w,i)for(let e of i)hn(e);e.T!==null&&(e.T.Ve=C&&!!(e.m&1))}if(e.R&64){Qt(e),cn(e);return}let ae=!!e.T?.U||S;if(!ae){let n=e.ue===x,i=n?e.le:e.ue,a=Ve??He,o=n&&g&&!r||!!e.T?.Te||!!(_&&a)||!!h||!gr(e,i,E);if(r&&o&&!(e.R&262144&&!e.Ae&&Object.is(e.ge,E))&&n&&(e.Ae=!e.T?.U,t||O.enqueue(r,e.W??=bt.q.bind(null,e),null)),!ae){if(o)(t?!(a!==null&&(re||Ln(w)?.R&128)):r&&e.ue===x)?e.le=E:(e.ue=E,_&&(e.T.Te=_),t&&(rt(e,a),e.m|=4,we?.(e,!m&&Ve))),e.o!==null&&At(e);else if(e.he!=ee)for(let t=e.o;t!==null;t=t.t)Vt(t.u,ot)}if(!o&&!e.T?.U&&(_&&vn(e,_),v))for(let t of v)t!==e&&yn(e,t);b&&!(e.m&5)&&yn(e)}if(t&&re&&e.m&1){let t=Ve??He;t&&!t.P&&(r&&we?.(e)===2||rt(e,t))}e.T?.U||e.ue!==x||r&&e.Ae||(t||r===3?Zt(e):et(e)),(e.ue!==x||e.T!==null&&(e.T.me!==null||e.T.Le!==null)||e.m&5&&(!t||e.m&1))&&(e.l|=128,Dt(e)),te&&(Rt(e),ht()),T&&hn(e)}function jn(e){if(!(e.R&68)){if(e.R&1)for(let t=e.C;t;t=t.G){let n=t.S;if(n.X&&jn(n),e.R&2)break}(e.R&2||e.T?.U&&e.ie<st&&!e.T?.Ee)&&An(e),e.R&=376|a|o|l|u|d|f}}function Mn(e,t){let n=t?.transparent??!1,r=typeof t==`object`&&!!t&&`loadingValue`in t,i={id:se(t,n,k),l:(n?4:0)|!!t?.ownedWrite|(!k||t?.lazy?32:0)|(t?.sync?64:0)|(t?.ae?2:0)|(t?.xe??0),ye:t?.equals??Kn,ke:null,A:k?.A??S,be:0,X:e,le:r?t.loadingValue:void 0,he:0,ve:void 0,We:null,C:null,_:null,de:0,o:null,Ze:null,_parent:k,Ge:null,Me:null,pe:null,R:t?.lazy?512:0,m:r?0:4,ie:st,ue:x,we:-1,Ie:r,T:null};return t?.unobserved&&(Nn(i).Ye=t.unobserved),Wn(i,t),i}function Nn(e){return e.T??={Ee:null,Se:null,U:void 0,fe:void 0,se:void 0,Ye:void 0,De:void 0,me:null,Le:null,Re:null,Ve:!1,je:x,Be:-1,ce:0,Ue:!1,I:0,Te:null}}function Pn(e,t){e.R|=128,(t.m&4||e.i!==1)&&Ue(D(t),!e.i&&e.m&4||we?.(e))}function Fn(e,t){let n=Me&&e.l&32768,r=ge&&Be!==null;if(!(n&&Ie(e,t))&&!((!r||e.m&4&&t.m&1)&&!n&&(!(e.l&1<<23)||t.l&1024))){let i=D(t);if(r&&Be.over&&Ge(Be.over)===i&&!n)return!1;if(!(!r&&i===Ve&&!n||In(e,i)))return Et(e,i),(r||n)&&Se(e,t),!0}return Pn(e,t),!1}function In(e,t){return(e.m&4||e.l&1048576)&&e.l&256&&D(e)===t}function Ln(e){return e!==null&&e.Qe?e.Ke:e}function Rn(e){T(e);let t=Nn(e);t.Le=e.ke,t.me=e.pe,e.ke=null,e.pe=null,e.be=0}function zn(e,t,n,r,i){let a=i?.transparent??!1,o={id:se(i,a,k),l:r<<23|(a?4:0)|!!i?.ownedWrite|(i?.sync?64:0)|(i?.xe??0),ye:!1,ke:null,A:k?.A??S,be:0,X:e,le:void 0,he:0,ve:void 0,We:null,C:null,_:null,de:0,o:null,Ze:null,_parent:k,Ge:null,Me:null,pe:null,R:512,m:4,ie:st,ue:x,we:-1,Ie:!1,Ae:!1,ge:void 0,qe:t,Je:n,ze:void 0,i:r,T:null};return i?.unobserved&&(Nn(o).Ye=i.unobserved),Wn(o,Un),o}var Bn=null;function Vn(e){Bn=e}function Hn(e){return e.i?Bn:null}var Un={lazy:!0};function Wn(e,t){e.We=e;let n=k?.Qe?k.Ke:k;k&&re(k,e),n&&(e.he=n.he+1),Le?.(e),!t?.lazy&&An(e,!0)}function Gn(e,t){let n={ye:t?.equals??Kn,l:+!!t?.ownedWrite|(t?.ae?2:0),le:e,o:null,Ze:null,ie:st,ue:x,we:-1,T:null};return t?.unobserved&&(Nn(n).Ye=t.unobserved),n}function Kn(e,t){return e===t}function qn(e,t,n,r,i){return{ye:t,l:1|_,le:e,o:null,Ze:null,ie:st,ue:x,we:-1,T:null,O:n,Xe:r,acc:i,px:void 0,pxv:void 0}}var Jn=null;function Yn(e,t){let n=On;On=!1;try{return e()}finally{On=n}}var Xn=0;function Zn(e){Xn++;try{Yn(e)}finally{Xn--}}function Qn(e,t){if(e.R&512)e.R&=-513,An(e,!0);else if(e.R&64&&e.l&32){let t=e._parent;if(t!==null){if(t.R&64){e.l&=-33;return}e.R&32||re(t,e)}An(e,!0)}}function $n(e,t){return!t||e.ue===x||t.l&16}var er=!1;function tr(){er=!0}function nr(e){return O.Y||e.ue===x||e.l&4194304?x:e.l&256?e.T.Be===st?e.T.je:x:e.le}function rr(e){let t=e.T;t.Be!==st&&(t.je=e.ue,t.Be=st,er=!0)}var ir=[];function ar(e){return e.R|=s,!0}function or(){if(er=!1,ir.length!==0){for(let e of ir)e.l&=~b;ir.length=0}}function sr(e,t){e.he>=ot.Fe||e.R&1?(Wt(t),Ut(ot),jn(e)):t.l&65536&&jn(e);let n=e.he;e._parent===t?e.R|=m:n>=t.he&&qt(t,t.he=n+1)}function cr(){return k.R&o}function lr(e){let t=k;if(t?.Qe&&(t=t.Ke),Jn!==null)return Jn(e,t);if(typeof e.X==`function`&&Qn(e),!e.X&&e.T?.De===void 0&&(!er||e.ue===x)&&!(e.l&2048))return t&&(On&&an(e,t),e.l&256&&!(t.l&16)&&Fn(t,e))||!t||e.ue===x||t.l&16||e.ue===e.le&&Object.is(e.ue,e.le)?e.le:(fr(t),e.ue);let n=!1,r;if(t&&(On&&(r=an(e,t),e.X&&sr(e,t)),e.l&256&&!(e.l&2048)&&!(t.l&16)&&(e.m&4?Pn(t,e):n=Fn(t,e))),e.m&1&&!n){if(t){if(!(t.l&16||Xn&&!On)||e.m&4)throw!On&&e!==t&&an(e,t),e.T?.U}else if(e.m&4)throw e.T?.U}if(e.X&&e.m&2){if(r&&e.ie<st&&!(e.R&32))return An(e),lr(e);throw!n&&e.l&2097152&&dr(e,t),e.T?.U}(n||!t)&&ur(e);let i=dr(e,n?null:t);return!t&&typeof e.X==`function`&&e.l&32&&!(e.m&1)&&!e.o&&(nn.add(e),ht()),i}function ur(e){if(e.T?.Te)throw e.T.Te}function dr(e,t){if(e.ue!==x&&e.m&4&&(!t||t.l&16)){if(Xn>0){let t=Ln(k);if(t&&e.l&256&&In(t,D(e)))return e.ue}throw new n(null)}let r=t&&er?nr(e):x;if(r!==x)return ar(t),r;if($n(e,t))return e.le;if(fr(t,e),e.l&2097152)throw e.ue;return e.ue}function fr(e,t){t?.m&4||(e.R|=l)}function pr(e,t){return Ve===null||In(e,Ve)||(t?.l&2304)==256?!1:(Et(e,Ve),!0)}function mr(e){O.Y||e.l&4194304||(e.l|=b,ir.push(e))}var hr=null;function gr(e,t,r){if(e.ye===Kn)return t===r;try{return e.ye&&e.ye(t,r)}catch(t){if(!(t instanceof n))return En(e,2,t),!0}}function _r(e,t){hr!==null&&hr(e);let n=e.ue===x?e.le:e.ue;if(typeof t==`function`&&(t=t(n)),e.l&256&&Ke(D(e)),!(e.m&4||e.T?.Te||!gr(e,n,t)))return t;let r=e.ue!==x;return r?e.l&256&&!O.Y&&rr(e):Dt(e),e.ue=t,k!==null&&mr(e),e.X!==void 0&&(e.ie=st),r&&e.we===Ot||(At(e),ht()),t}function vr(e,t){let n=e.l&256&&!(e.R&1024)&&D(e)!==Ve;if(n&&typeof t==`function`){let n=t(e.le);t=()=>n}return e.m&2&&(e.T.Te=e.T.U,En(e,0)),t=_r(e,t),e.l&=~y,n?(e.R=e.R&-2|2,Bt(e,ot),ht()):e.ue!==x&&(e.R|=a),t}function yr(e,t){let n=k,r=On;k=e,On=!1;try{return t()}finally{k=n,On=r}}function br(e,t=!0){try{return e()}finally{}}var xr=null;function Sr(e,t,n,r){let i=zn(e,t,n,r?.user?2:1,r);An(i,!0),r?.defer?Mt(i):i.ue===x&&(i.T?.Re?.P||i.i===2||r?.schedule?O.enqueue(i.i,Tr.bind(null,i),i.T?.Re):Tr(i,0))}function Cr(){let e=this.m,t=this.T?.U;if(e&2){if(O.notify(this,1,0),this.i===2){this.m&2&&jt(this);return}wr(this,i(t))}else this.i===2?e&1&&this.Ae&&!t?.source?.T?.Ve&&(Nn(this).fe=!(this.Ae=!1)):this.i===1&&O.notify(this,3,e,t)}function wr(e,t,n){if(!O.notify(e,2,2))throw vt(t),t}function Tr(e,t){if(!e.Ae||e.R&64||t&&De?.(e)||t&&Fe?.(e))return;if(e.m&2&&e.i===2){let t=i(e.T?.U);e.ge=e.le,e.Ae=!1;try{e.Je?e.Je(t,()=>{let t=e.ze;e.ze=void 0,t?.()}):console.error(t)}catch(t){wr(e,t)}return}let n=e.T?.U==null,a=e.ze;e.ze=void 0;try{a?.(),e.ze=e.qe(e.le,e.ge)}catch(t){Nn(e).U=new r(e,t),e.m|=2,wr(e,t)}finally{e.ge=e.le,e.Ae=!1,n&&Zt(e)}}bt.q=Tr;function Er(e,t){let n=!1,r,i=()=>{if(!a.Ae||a.R&64||De?.(a))return;let e=Ot;n=!1;try{a.Ae=!1,An(a)}finally{}for(let t=a.C;t!==null;t=t.G){let o=t.S;if(o.ue!==x&&!(o.l&2048)&&(o.ue!==o.le||!Object.is(o.ue,o.le))){if(o.l&256)n||(n=!0,D(o).rn[1].push(r||=()=>{n&&(a.Ae=!0,i())}));else if(o.we<=e||o.X){Rt(a),ht();break}}}},a=Mn(()=>{let t=a.ze;a.ze=void 0,t?.();let n=br(e);a.ze=n},{...t,lazy:!0});a.ze=void 0,a.l=a.l&-33|16,a.Ae=!0,a.i=3,a.Z=i,Rt(a),ht()}Vn(Cr);var Dr=Symbol(0),Or=Symbol(0),A=Symbol(0),kr=Symbol(0),Ar=Symbol(0),jr=new WeakSet,Mr=!1;function Nr(e){return Mr&&jr.has(e)}function Pr(e){if(Rr(e)){if(e[A]!==void 0)return;Mr=!0,jr.add(e)}}function Fr(e){if(Array.isArray(e))for(let t=0,n=e.length;t<n;t++)Pr(e[t]);else for(let t in e)Pr(e[t])}var Ir=Object.prototype,Lr=new WeakMap;function Rr(e){if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);if(t===Ir||t===null||Array.isArray(e))return!0;let n=Lr.get(t);return n===void 0&&(n=Object.prototype.toString.call(e)===`[object Object]`&&(typeof Node>`u`||!(e instanceof Node))&&Rr(t),Lr.set(t,n)),n}var zr=!1;function Br(e){zr=e}var Vr=null;function Hr(e){Vr=e}function Ur(e){return de(e)}function Wr(e){let t=lr.bind(null,e);return t[C]=e,t}function Gr(e,t){if(typeof e==`function`){let n=Mn(e,t);return n.l&=-33,[Wr(n),vr.bind(null,n)]}let n=Gn(e,t);return xr!==null&&xr(n),[Wr(n),_r.bind(null,n)]}function Kr(e,t){return Wr(Mn(e,t))}function qr(e,t,n){Sr(e,t.effect||t,t.error,{user:!0,...n})}function Jr(e,t,n){Sr(e,t,void 0,n)}function Yr(e){let t=ue();t&&!(t.l&16)?Er(()=>Yn(e),void 0):O.enqueue(2,function t(){if(ot.Et>=ot.Fe)return O.enqueue(2,t);e()})}function Xr(e){ht(),queueMicrotask(()=>{e(),It()})}function Zr(e,t,n){let r=typeof n?.keyed==`function`?n.keyed:void 0,i=t.length>1,a=t,o={H:me(),it:0,st:e,ot:[],ft:a,ht:[],ln:[],Xe:r,ct:r||n?.keyed===!1?[]:void 0,lt:i&&n?.keyed!==!1?[]:void 0,ut:n?.keyed===!1,L:n?.fallback},s=Mn(ii.bind(o),void 0);return s.l&=-33,Wr(s)}var Qr={ownedWrite:!0};function $r(e,t,n,r){let i=e.ot,a=e.it-1,o=[],s=[],c=[],l=256,u=r,d=r;for(;u<=a&&d<=n-1;){let e=i[u],r=t[d];if(e===r){let e=u;do d++;while(++u<=a&&d<n&&i[u]===t[d]);c.push(e,d-u+e,u-e);continue}let f=-1,p=Math.min(32-o.length,a-u,l);for(let e=1;e<=p;e++)if(i[u+e]===r){f=e;break}l-=f===-1?p:f;let m=-1;p=Math.min(32-s.length,n-1-d,l);for(let n=1;n<=p;n++)if(t[d+n]===e){m=n;break}if(l-=m===-1?p:m,f!==-1&&(m===-1||f<=m))for(;f-->0;)o.push(u++);else if(m!==-1)for(;m-->0;)s.push(d++);else{if(l<=0||o.length===32||s.length===32)return!1;o.push(u++),s.push(d++)}}for(;u<=a;u++){if(o.length===32)return!1;o.push(u)}for(;d<=n-1;d++){if(s.length===32)return!1;s.push(d)}return ei(e,t,n,r,o,s,c)}function ei(e,t,n,r,i,a,o){let s=e.ot,c,l,u;if(a.length!==0)for(u=Array(i.length),l=0;l<a.length;l++){let e=-1;for(c=0;c<i.length;c++)if(!u[c]&&s[i[c]]===t[a[l]]){e=c;break}if(e===-1)return!1;u[e]=!0,a[l]=a[l]<<6|e}for(c=0;c<i.length;c++){let e=s[i[c]];if(e===void 0)return!1;for(l=r-1;(l=s.indexOf(e,l+1))!==-1;)if(!i.includes(l))return!1}let d=e.ht,f=e.ln,p=d.slice(0,n),m=f.slice(0,n);for(let e=0;e<o.length;e+=3){let t=o[e],n=o[e+1];if(t!==n)for(let r=0;r<o[e+2];r++)p[n+r]=d[t+r],m[n+r]=f[t+r]}for(l=0;l<a.length;l++){let e=a[l]>>6,t=i[a[l]&63];p[e]=d[t],m[e]=f[t]}for(e.ht=p,e.ln=m,e.it=n,e.ot=t,c=0;c<i.length;c++)u!==void 0&&u[c]||f[i[c]].dispose();return!0}function ti(e,t,n,r,i,a,o,s,c){let l=e.Xe,u=e.ot,d=e.ln,f=[],p=n;for(let m=n;m<=i;p++,m++){let i=l?l(t[m]):t[m];for(;p<=r&&(l?l(u[p]):u[p])!==i;)f.push(d[p++]);if(p>r)return o.fill(void 0),null;a[m]=e.ht[p],o[m-n]=d[p],s&&(s[m-n]=e.ct[p]),c&&(c[m-n]=e.lt[p])}for(;p<=r;p++)f.push(d[p]);return f}function ni(e,t,n,r,i,a,o,s,c){let l=e.ln,u=e.ct,d=e.lt,f=e.it,p=n-f,m,h;if(p>0)for(l.length=n,u&&(u.length=n),d&&(d.length=n),m=f-1,h=n-1;m>i;m--,h--)l[h]=l[m],u&&(u[h]=u[m]),d&&(d[h]=d[m]);else if(p<0){for(m=i+1,h=a+1;m<f;m++,h++)l[h]=l[m],u&&(u[h]=u[m]),d&&(d[h]=d[m]);l.length=n,u&&(u.length=n),d&&(d.length=n)}for(h=r;h<=a;h++)l[h]=o[h-r],u&&ri(u[h]=s[h-r],t[h]),d&&_r(d[h]=c[h-r],h);for(h=a+1;h<n;h++)u&&ri(u[h],t[h]),d&&p!==0&&_r(d[h],h)}var ri=(e,t)=>e.le===t&&e.ue===x||_r(e,t);function ii(){this.H.Ke=ue();let e=this.st()||[];e[Dr],e=Vr?.(e[A])??e;let t=e.length;return yr(this.H,ai.bind(this,e,t)),this.ht}function ai(e,t){let n=e.slice(0),r,i,a,o,s,c=this.ct?this.ut?()=>(o[a]=Gn(n[i],Qr),this.ft(Wr(o[a]),i)):()=>(o[a]=Gn(n[i],Qr),s&&(s[a]=Gn(i,Qr)),this.ft(Wr(o[a]),s?Wr(s[a]):void 0)):this.lt?()=>{let e=n[i];return s[a]=Gn(i,Qr),this.ft(e,Wr(s[a]))}:()=>{let e=n[i];return this.ft(e)};if(t===0)this.it!==0&&(this.H.dispose(!1),this.ln=[],this.ot=[],this.ht=[],this.it=0,this.ct&&=[],this.lt&&=[]),this.L&&!this.ht.length&&(this.ln[0]?.dispose(),this.ht[0]=yr(this.ln[0]=me(),this.L));else if(this.it===0){let e=Array(t),l=Array(t);o=this.ct&&Array(t),s=this.lt&&Array(t);try{for(i=0;i<t;i++)a=i,e[i]=yr(l[i]=me(),c)}catch(e){for(r=0;r<=i;r++)l[r]?.dispose();throw e}this.ln[0]&&this.ln[0].dispose(),this.ht=e,this.ln=l,o&&(this.ct=o),s&&(this.lt=s),this.ot=n,this.it=t}else{let e,l,u,d,f,p,m,h,g;for(e=0,l=Math.min(this.it,t);e<l&&(this.ot[e]===n[e]||this.ct&&oi(this.Xe,this.ot[e],n[e]));e++)this.ct&&ri(this.ct[e],n[e]);for(l=this.it-1,u=t-1;l>=e&&u>=e&&(this.ot[l]===n[u]||this.ct&&oi(this.Xe,this.ot[l],n[u]));l--,u--);if(e===t&&this.it===t){this.ot=n;return}if(t<=this.it&&l-e>64&&this.ct===void 0&&this.lt===void 0){let r=e+(u-e>>1),i=n[r],a=Math.min(l,r+32),o=Math.max(e,r-32);for(;o<=a&&this.ot[o]!==i;)o++;if(o<=a&&$r(this,n,t,e))return}let _=t-this.it,v=u-e+1,y=Array(t),b=Array(v);o=this.ct?Array(v):void 0,s=this.lt?Array(v):void 0;let x=_<0?ti(this,n,e,l,u,y,b,o,s):null;if(x!==null)x.length!==0&&(h=x);else{for(p=new Map,m=Array(v),i=u;i>=e;i--)d=n[i],f=this.Xe?this.Xe(d):d,r=p.get(f),m[i-e]=r===void 0?-1:r,p.set(f,i);for(r=e;r<=l;r++)d=this.ot[r],f=this.Xe?this.Xe(d):d,i=p.get(f),i!==void 0&&i!==-1?(y[i]=this.ht[r],b[i-e]=this.ln[r],o&&(o[i-e]=this.ct[r]),s&&(s[i-e]=this.lt[r]),i=m[i-e],p.set(f,i)):(h??=[]).push(this.ln[r]);try{for(i=e;i<=u;i++)b[i-e]===void 0&&((g??=[]).push(b[i-e]=me()),a=i-e,y[i]=yr(b[i-e],c))}catch(e){if(g)for(r=0;r<g.length;r++)g[r].dispose();throw e}}for(r=0;r<e;r++)y[r]=this.ht[r];for(i=u+1;i<t;i++)y[i]=this.ht[i-_];if(ni(this,n,t,e,l,u,b,o,s),this.ht=y,this.it=t,this.ot=n,h)for(r=0;r<h.length;r++)h[r].dispose()}}function oi(e,t,n){return!e||e(t)===e(n)}var si=Symbol(0),ci=new WeakMap;function li(e,t){(t.rr?.map??ci).set(e,t)}function ui(e){return e[si]!==void 0}function di(e,t){let n=e[si];return n!==void 0&&n.rr===t?n:(t?.map??ci).get(e)}function fi(e){let t=e;for(;t&&!t.d;)t.d=!0,t=t.u}var j=null,pi=null,mi=Symbol(0);function hi(e,t,n,r){this.v=e,this.ch=e[A]!==void 0,this.pb=null,this.n=null,this.h=null,this.k=null,this.dk=null,this.u=t,this.pk=n,this.px=null,this.d=!1,this.a=!1,this.sc=0,this.kc=0,this.nc=0,this.hc=0,this.rr=r,this.o=r!==null&&r.opt===!0,this.s=!1,this.ovl=!1,this.del=null,this.wk=null}function gi(e,t,n,r=t?.rr??null){let i=new hi(e,t,n,r);return i.px=new Proxy(Array.isArray(e)?[]:{},i),li(e,i),i}function _i(e,t=null,n=null,r=t?.rr??null){if(Mr&&Nr(e))return e;let i=di(e,r);if(i!==void 0)return i.px;let a=e[A];return a?.px===e&&(r===null||a.rr===r)?e:gi(e,t,n,r).px}function vi(e){if(typeof e!=`object`||!e)return e;let t=e[A];return t!==void 0&&(t.px===e||di(e,t.rr)===t)&&t.v!==void 0?(t.ovl&&$i(t),t.pb??t.v):e}var yi=function(e,t){return Kn(e,t)||Si(this.O,e,t)};function bi(e,t){return e===t||e!==e&&t!==t}var xi=function(e,t){return e===t};function Si(e,t,n){if(typeof t!=`object`||!t||typeof n!=`object`||!n)return!1;let r=di(t,e.rr);return r!==void 0&&r===di(n,e.rr)}var Ci=new Set;function wi(e){let t=e.O,n=e.Xe;if(n===Dr)t.k===e&&(t.k=null);else if(n===Or)return;else n===mi?t.dk===e&&(t.dk=null):t.n?.[n]===e?(delete t.n[n],--t.nc===0&&(t.n=null)):t.h?.[n]===e&&(delete t.h[n],--t.hc===0&&(t.h=null));t.rr!==null&&t.nc===0&&t.k===null&&t.dk===null&&t.h===null&&t.rr.live.delete(t)}function Ti(e,t,n){e.rr!==null&&e.rr.live.add(e),fi(e),pi!==null&&pi.ro(e,t,n)}var Ei=e=>e.ue!==x||e.l&2048||e.O.k?.l&256;Yt(e=>{Ei(e)?Ci.add(e):wi(e)});function Di(e,t,n,r){if(t.ye&&t.ye(t.le,n))return;Dt(t),t.ue=n;let i=e.k;if(i!==null){if(i.l&256&&Wa(e,r)){let e=D(i);(!(i.l&2048)||e.folded)&&rt(t,Ge(e._parent??e))}i.l&4194304&&mr(t)}}function Oi(e,t,n=-1){let r=e.n??=Object.create(null),i=r[t];if(i===void 0){let a=e.pb,o=i=qn(Va(e)[t],yi,e,t,n===-1?Hi(a??e.v,t):n===1);a!==null&&!o.acc&&Di(e,o,e.del?.has(t)?void 0:a[t],t),r[t]=i,e.nc++,Ti(e,o,t)}return i}function ki(e,t){let n=e.h??=Object.create(null),r=n[t];if(r===void 0){let i=r=qn(t in Va(e),Kn,e,t,!1),a=e.pb;a!==null&&Di(e,i,t in a&&!e.del?.has(t),t),n[t]=r,e.hc++,Ti(e,i,t)}return r}function Ai(e){let t=e.k;return t===null&&(t=e.k=qn(e.v,xi,e,Dr,!1),Ti(e,t,Dr),e.pb!==null&&!ma&&(t.le=fa(e),t.ue=e.pb,Dt(t))),t}function ji(e,t){if(e.k===null&&Be===null&&(k===null||O.Y)&&!Mi(e))return;let n=Ai(e);n.ue===x&&Dt(n),n.ue=t,k!==null&&mr(n),e.rr!==null&&!va&&ro(e,n)}function Mi(e){let t=e.rr?.node;return t!=null&&!va&&!!(t.l&256)}var Ni=e=>{for(let t=0;t<oa.length;t++){let n=oa[t];n.k===null&&n.pb!==null&&rt(Ai(n),e)}j?.park(e)};function Pi(e,t){(e.l&10240)==10240?_r(e,t):(e.l&256&&Ke(D(e)),At(e),ht())}var Fi=Object.prototype.hasOwnProperty,Ii=Object.getPrototypeOf,Li=Object.setPrototypeOf,Ri=Object.prototype.__lookupGetter__,zi=Object.prototype.__lookupSetter__,Bi=Object.prototype.propertyIsEnumerable;function Vi(e,t){return Fi.call(e,t)&&(Ri.call(e,t)!==void 0||zi.call(e,t)!==void 0)}function Hi(e,t){return Vi(e,t)||t!==`__proto__`&&!Fi.call(e,t)&&Ri.call(e,t)!==void 0}function Ui(e,t){if(t.sc||Ki(t),t.sc===2){let n={...e};return n[si]=t,n}let n;if(!t.a&&t.kc<=e.length+1&&Ii(e)===Array.prototype)n=e.slice();else{let r=Object.getOwnPropertyDescriptors(e);for(let n of Reflect.ownKeys(r)){let i=r[n];n===`length`&&Array.isArray(e)||(i.configurable=!0,!i.get&&!i.set?i.writable=!0:t.a=!0)}n=Object.defineProperties(Array.isArray(e)?Li([],Ii(e)):Object.create(Ii(e)),r)}return n[si]=t,n}function Wi(e,t){let n=Object.create(null);for(let t of Reflect.ownKeys(e))n[t]=e[t];return Li(n,Object.prototype),n[si]=t,n}function Gi(e,t,n){let r=Object.getOwnPropertyDescriptor(t,n);r.get||r.set||!r.enumerable||!r.writable||!r.configurable?Object.defineProperty(e,n,r):e[n]=r.value}function Ki(e){let t=e.v,n=Reflect.ownKeys(t),r=Ii(t)===Object.prototype;for(let i of n){if(Vi(t,i)){e.a=!0,r=!1;break}r&&!Bi.call(t,i)&&(r=!1)}return e.sc=r?2:1,e.kc=n.length,!e.a}var qi=32,Ji=1024,Yi=16,Xi=new Set,Zi=e=>{let t=Ii(e);return t===Object.prototype||t===Array.prototype||t===null};function Qi(e,t){if(e.kc>Ji)return!1;if(e.del?.size)return!0;let n=e.wk;if(n!==null&&n!==Xi&&n.u===void 0&&n.size<=Yi)return!1;let r=e.v,i=0;for(let e of Reflect.ownKeys(t))if(!Fi.call(r,e)&&++i>Yi)return!0;return!1}function $i(e){let t=e.pb;if(!e.ovl)return t;let n=ia(e,e.sc===2?Wi(e.v,e):Ui(e.v,e),t);return e.pb=n,e.k?.ue===t&&(e.k.ue=n),n}function ea(e){let t=e.pb;if(j!==null&&e.o&&va&&!Ia.has(e))return e.pb=j.draft(e);if(t!==null&&!ui(t)){t=e.pb=Ui(t,e);let n=e.k;n===null||n.l&256&&D(n)!==Ve||(n.ue=t)}else if(t===null){let r=e.v;if(ma||da(e),!e.ch&&!Array.isArray(r)&&(e.sc===0?Ki(e):!e.a)&&e.kc>qi&&ui(r))t=e.pb=Object.create(r),e.ovl=!0;else try{t=e.pb=Ui(r,e)}catch(e){if(!(e instanceof n))throw e;return{}}ma||ji(e,t)}return t}function ta(e){if(ui(e.v))return;let t=e.v;if(e.v=Ui(t,e),e.ch=!1,e.u){ta(e.u);let n=e.u.v,r=na(e,t);n[r]===t&&(n[r]=e.v)}}function na(e,t){let n=e.pk,r=e.u.v;if(r[n]===t||r[n]===e.v||!Array.isArray(r))return n;let i=r.indexOf(t);return i===-1?n:(e.pk=i,i)}function ra(e,t){ta(e),ia(e,e.v,t)}function ia(e,t,n){for(let r of Reflect.ownKeys(n))e.sc===2?t[r]=n[r]:Gi(t,n,r);if(e.del!==null){for(let n of e.del)delete t[n];e.kc-=e.del.size,e.del=null}return e.ovl=!1,t}function aa(e,t,n=!0){ma||da(e);let r;if(e.pb===null?r=e.v:(e.ovl&&$i(e),r=e.pb),va&&e.k?.l&256&&!Array.isArray(r))for(let n in{...r,...t})Ci.add(Oi(e,n));ma?(e.pb=null,e.k!==null&&(e.k.le=t)):(e.pb=t,ji(e,t)),e.v=t,e.ch=t[A]!==void 0,e.ovl=!1,e.del=null,e.sc=0,e.a=!1,e.wk=null,t[si]?.rr===e.rr?t[si]=e:li(t,e),j!==null&&e.o&&j.judge(e,t),n&&r!==t&&Na(e,r,t)}var oa=[],sa=[],ca=[],la=[],ua=null;function da(e){e.pb===null&&(ht(),ua!==null&&ua.set(e,oa.length),oa.push(e),sa.push(e.v))}function fa(e){if(ua===null){ua=new Map;for(let e=0;e<oa.length;e++)ua.set(oa[e],e)}let t=ua.get(e);return t===void 0?e.v:sa[t]}function pa(){if(oa.length!==0){let e=oa,t=sa;oa=ca,sa=la,ca=e,la=t,ua=null;for(let n=0;n<e.length;n++){let r=e[n];if(r.pb===null)continue;let i=r.k;i!==null&&i.ue!==x?(oa.push(r),sa.push(t[n])):ga(r,t[n])}e.length=0,t.length=0}if(Ci.size!==0)for(let e of Ci)e.o===null&&!Ei(e)&&(Ci.delete(e),wi(e))}bt.k=e=>!!((e.O?.rr)?.node?.m&1),Ae(Ni,()=>{pa(),j?.sweep()}),bt.so=Oi,bt.fo=Rr;var ma=!1;function ha(e){let t=ma;ma=!0;try{e()}finally{ma=t}}function ga(e,t){{let n=e.k,r=e.pb;if(r!==null){if(r!==e.v){if(e.ovl&&(e.v!==t||!Qi(e,r)&&n?.T?.De!==t))ra(e,r);else if(e.v!==t){ta(e);let n=e.v,i=e.wk;if(i!==null&&i!==Xi)for(let e=i;e!==void 0;e=e.u)for(let t of e)Fi.call(r,t)?Gi(n,r,t):delete n[t];else{for(let e of Reflect.ownKeys(r))e!==si&&Gi(n,r,e);for(let e of Reflect.ownKeys(t))e!==si&&!Fi.call(r,e)&&delete n[e]}}else e.v=e.ovl?$i(e):r,e.ch=e.v[A]!==void 0}e.pb=null,e.wk=null}if(n!==null&&(n.o===null?e.k=null:n.le=e.v),e.v!==t&&e.u){let n=na(e,t);e.u.v[n]===t&&(ta(e.u),e.u.v[n]=e.v)}}}var _a=!1,va=!1,ya=null;function ba(){return va}function xa(e,t,n){if(e.rr===null||!va)return!1;if(t!==void 0)return(t.l&262400)==256&&D(t)!==Ve;let r=e.k;return r!==null&&!!(r.l&256)&&D(r)!==Ve&&Wa(e,n)}function Sa(e){let t=e.pb;if(t===null)return;if(j!==null&&e.o){if(va){e.pb=null,e.wk=null,e.pb=j.writes(e,t);return}j.pair(e,t),j.judge(e,t)}let n=e.v,r=e.n,i=e.wk,a=i===Xi||e.a===!0||!Zi(e.ovl?e.v:t)?null:i;if(e.rr!==null&&!_a&&a!==null){for(let t of a)if(xa(e,r?.[t],t)){_a=!0;break}}if(r!==null){let i=a??Reflect.ownKeys(r);for(let a of i){let i=r[a];if(i===void 0)continue;let o=!1;if(i.acc===!0||(o=Fi.call(t,a))&&Ri.call(t,a)!==void 0){i.acc=Hi(t,a);let e=Object.getOwnPropertyDescriptor(n,a),r=Object.getOwnPropertyDescriptor(t,a);if(!r||r.get||r.set){(e?.get!==r?.get||e?.set!==r?.set||e?.value!==r?.value)&&_r(i,()=>wa);continue}(e?.get||e?.set||!Kn(e?.value,r.value))&&_r(i,()=>r.value);continue}let s=o||!(e.del?.has(a)||a===`__proto__`)?t[a]:void 0;j!==null&&e.o&&j.covers(e,a,!1)?Ca(i,s):(_r(i,()=>s),e.rr!==null&&(va?i.l|=v:(i.l&=~v,ro(e,i))))}}let o=e.h;if(o!==null){let n=a??Reflect.ownKeys(o);for(let r of n){let n=o[r];if(n!==void 0){if(j!==null&&e.o&&j.covers(e,r,!0)){Ca(n,r in t&&!e.del?.has(r));continue}_r(n,r in t&&!e.del?.has(r)),e.rr!==null&&!va&&ro(e,n)}}}let s=e.k;if(s!==null&&(s.o!==null||s.l&2048)){let r;if(e.ovl){if(r=!!e.del?.size,!r){for(let e of Reflect.ownKeys(t))if(!Fi.call(n,e)){r=!0;break}}}else r=Array.isArray(t)&&Array.isArray(n)?Ea(n,t):Da(n,t);r&&Pi(s,t)}}function Ca(e,t){e.le=t,e.ue!==x&&(e.ue=t)}var wa=Symbol();function Ta(e,t){if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;let n=di(e,null);return n!==void 0&&n===di(t,null)}function Ea(e,t){if(e.length!==t.length)return!0;for(let n=0;n<t.length;n++){let r=e[n],i=t[n];if(!Kn(r,i)&&!Ta(r,i))return!0}return!1}function Da(e,t){let n=Reflect.ownKeys(t);if(Reflect.ownKeys(e).length-+ui(e)!=n.length-+ui(t))return!0;for(let t of n)if(t!==si&&!(t in e))return!0;return!1}function Oa(e,t){let n=e.O;j!==null&&n.o&&j.covers(n,e.Xe,n.h?.[e.Xe]===e)?Ca(e,typeof t==`function`?t():t):(_r(e,t),Be!==null&&!va&&e.O.rr!==null&&ro(e.O,e))}function ka(e,t,n,r,i=!0){if(e.acc===!0||i&&Fi.call(r,t)&&Ri.call(r,t)!==void 0){e.acc=Hi(r,t);let i=Object.getOwnPropertyDescriptor(n,t),a=Object.getOwnPropertyDescriptor(r,t);if(!a||a.get||a.set){(i?.get!==a?.get||i?.set!==a?.set||i?.value!==a?.value)&&Oa(e,()=>wa);return}let o=i?.value,s=a?.value;(i?.get||i?.set||!Kn(o,s)&&!Ta(o,s))&&Oa(e,typeof s==`function`?()=>s:s)}else{let i=n[t],a=r[t];(n[A]||!Kn(i,a)&&!Ta(i,a))&&Oa(e,typeof a==`function`?()=>a:a)}}function Aa(e){return e.acc===!0}function ja(e,t,n,r,i,a){e.acc===!0?ka(e,t,i,a,!1):!Kn(n,r)&&!Ta(n,r)&&Oa(e,typeof r==`function`?()=>r:r)}function Ma(e,t,n){let r=e.h,i=t[A];if(r!==null)for(let e of Reflect.ownKeys(r))(i||e in t!=e in n)&&Oa(r[e],e in n);let a=e.k;a!==null&&(a.o!==null||a.l&2048)&&(i||(Array.isArray(n)&&Array.isArray(t)?Ea(t,n):Da(t,n)))&&Pi(a,n)}function Na(e,t,n){let r=e.n;if(r!==null)for(let e of Reflect.ownKeys(r))ka(r[e],e,t,n);Ma(e,t,n)}var Pa=0,Fa=null,Ia=new Set;function La(e){if(e.rr!==null)return e.rr;let t=e;for(;t.u!==null;)t=t.u;return t}function Ra(e){return Fa!==null&&Fa.has(La(e))}function za(e,t,n){return typeof n==`object`&&n&&n[A]!==void 0?Ba(e,_i(n,e,t)):n}function Ba(e,t){if(Fa!==null&&Ra(e)){let e=t?.[A];e?.v!==void 0&&Fa.add(La(e))}return t}function Va(e){let t=e.k;return t===null?e.pb===null?e.v:fa(e):t.ue===x?e.v:t.le}function Ha(){let e=k;return e===null?null:(e.Qe&&(e=e.Ke??null),e===null||e.l&16?null:e)}function Ua(e,t,n=!1){if(j!==null&&va&&e.o&&!Ia.has(e)&&Ra(e)){let t=ea(e);return Ia.add(e),t}let r=e.pb;if(r===null)return e.v;if(Ra(e)||zr){if(va!==zr){let n=t===void 0?void 0:e.n?.[t],r=n??e.k;r!=null&&(r.l&2304)==256&&(n!==void 0||t===void 0||Wa(e,t))&&(va?ya=D(r):Ue(D(r)))}return r}let i=e.k;if(t!==void 0){let n=e.n?.[t];if(n?.l&2048&&i?.T?.Re!==(n.T.Re||0))return Va(e)}let a=i!==null&&!!(i.l&256);if(a&&t!==void 0&&!Wa(e,t,n))return r;let o=Ha();if(o===null)return le()!==null||Ya(e)?r:Jn===null||!a&&t!==void 0&&!Xa(e,t,n)?a?i.le:e.v:i===null?Va(e):lr(i);if(!a){if(o.R&16384&&!(o.l&32784))return r;if(t!==void 0&&!Xa(e,t,n))return Va(e);if(i===null)return o.l&32768&&pr(o)?Va(e):(fr(o),r)}return Yn(()=>lr(i))}function Wa(e,t,n=!0){return Za(e,e.k.le,e.k.ue,t,n)&&!Ja(e,t)}var Ga=new WeakMap;function Ka(e){let t=Ga.get(e);return t===void 0&&Ga.set(e,t=new Set(Object.values(e))),t}function qa(e,t,n){return typeof e==`object`&&!!e&&typeof t==`object`&&!!t&&(n===null||bi(n(e),n(t)))}function Ja(e,t){let n=e.k,r=n.le,i=r[t],a=n.ue[t],o=Array.isArray(r)?e.rr?.key:null;if(e.s||o===void 0||!qa(i,a,o)||!Rr(i)||!Rr(a)||Array.isArray(i)!==Array.isArray(a)||di(i,e.rr)!==void 0||di(a,e.rr)!==void 0||Ka(r).has(a)||Ka(n.ue).has(i))return!1;let s=_i(i,e,t)[A];return s?.v===i&&(aa(s,a,!1),rt(Ai(s),D(n)),!0)}function Ya(e){return e.rr!==null&&k===null&&!(e.k?.l&256)}function Xa(e,t,n=!0){return Za(e,Va(e),e.pb,t,n)}function Za(e,t,n,r,i){if(e.ch||n[A]!==void 0||Ii(n)!==Ii(t)||!Zi(t))return!0;if(e.del?.has(r))return r in t;let a=Fi.call(n,r)||e.ovl&&Fi.call(e.v,r);if(a!==Fi.call(t,r))return!0;if(!a)return!1;if((i||e.a)&&(Vi(t,r)||Vi(n,r)||Bi.call(t,r)!==Bi.call(n,r)))return!0;let o=n[r],s=t[r];return!Kn(s,o)&&!Si(e,s,o)}function Qa(e,t,n){let r;return e.ue!==x&&!(e.l&256)&&n.rr!==null&&(k===null||n.rr.node?.m&4)?(k!==null&&On&&an(e,k),r=e.ue):r=lr(e),r===wa?t:r}function $a(e,t,n,r,i,a=-1){let o=e.ch&&r===e.v,s=n;if(!Ra(e)&&!zr&&(i===void 0&&le()!==null&&(i=Oi(e,t,a)),i!==void 0)){let t=Qa(i,n,e);o?i.le=n:s=t}if(e.ch&&!o&&typeof s==`object`&&s&&s[A]?.px!==s&&(s=io(e,t,s)),e.s)return za(e,t,s);if(i!==void 0){if(i.pxv===s&&s!==void 0)return Ba(e,i.px);if(!Rr(s))return s;let n=_i(s,e,t);return i.px=n,i.pxv=s,Ba(e,n)}return Rr(s)?Ba(e,_i(s,e,t)):s}function eo(e,t){for(let n=t.o;n!==null;n=n.t)if(n.u===e)return!0;return!1}function to(e,t){for(let n=e.C;n;n=n.G){let e=n.S;if(e===t||e.he>t.he&&to(e,t))return!0}return!1}function no(e){let t=e.rr.node;if(t===null||zr||Ra(e))return;let n=k;if(!(n?.o&&to(t,n))){if(t.m&3||t.l&2097152){if(Jn===null&&t.m&1&&j?.stands(e)||n!==null&&n.i===1&&t.m&1&&t.l&256&&Ve!==D(t)&&!eo(n,t))return;n?.C!==void 0&&t.l&2097152&&an(t,n),lr(t)}else{let e=k;e?.Qe&&(e=e.Ke),e&&sr(t,e),Yn(()=>lr(t))}}}function ro(e,t,n=Be){let r=e.rr?.node;r!=null&&r.l&256&&t.ue!==x&&!(t.l&2304)&&(rt(t,D(r)),t.T.Ve=r.T.Ve)}function io(e,t,n){let r=e.v[A];if(r.ch){let e=io(r,t,n);return e===n?n:_i(e,r,t)}let i=di(n,r.rr);return i===void 0?(r.v[t]===n||r.pb?.[t]===n)&&Rr(n)?_i(n,r,t):n:i.px}function ao(e){if(!Ra(e)&&!zr&&le()!==null){let t=lr(Ai(e));if(j!==null&&e.o){let t=j.frame(e);if(t!==x)return t}return t}let t=Ua(e);return oo(e)?j.view(e,t):t}function oo(e){return j!==null&&e.o&&!Ra(e)&&!zr}var so=new Set([`__proto__`,`prototype`,`constructor`]);function co(e,t){let n=e.wk;Ia.has(e)||(Ia.add(e),n!==null&&n!==Xi&&(n=new Set,n.u=e.wk,e.wk=n)),n!==Xi&&(e.wk??=new Set).add(t)}hi.prototype={get(e,t,n){let r=this;if(typeof t!=`string`){if(t===A)return r;if(t===kr)return n;if(t===si||t===Ar)return;if(t===C)return r.rr?.node??void 0;if(t===Dr){if(r.rr!==null&&no(r),!Ra(r)&&le()!==null){lr(Ai(r)),j!==null&&r.o&&!zr&&j.frame(r);let e=Ua(r);e[A]!==void 0&&e[Dr]}return}}if(Jn!==null&&pi!==null&&le()===null&&pi.io(r,t),r.rr!==null&&no(r),j!==null&&r.o&&!zr){if(Ra(r))j.drafted(r,t);else{let e=j.read(r,t);if(e!==x)return e}}let i=r.n?.[t];if(Fa===null&&!zr){let e=i;if(e!==void 0&&e.acc!==!0&&!r.ch){let n=Qa(e,void 0,r);if(typeof n!=`object`||!n)return n;if(r.s)return za(r,t,n);if(e.pxv===n)return e.px;if(Rr(n)){let i=_i(n,r,t);return e.px=i,e.pxv=n,i}return n}}let a=Ua(r,t);if(a===r.pb&&r.del?.has(t)){!Ra(r)&&le()!==null&&lr(Oi(r,t));return}let o=-1;{let e;if(i===void 0?!Ra(r)&&le()!==null?(e=Hi(a,t),a===(r.pb??r.v)&&(o=+!!e)):e=!1:e=i.acc===!0,e){!Ra(r)&&le()!==null&&lr(i??Oi(r,t,o));let e=Reflect.get(a,t,n);return r.s?za(r,t,e):Rr(e)?Ba(r,_i(e,r,t)):e}}let s=r.ovl&&a===r.pb;if((t===`constructor`?zr||Ra(r):t===`__proto__`||t===`prototype`)&&!Fi.call(a,t)&&!(s&&Fi.call(r.v,t)))return;let c=a[t];if(c===void 0&&!Fi.call(a,t)&&!(s&&Fi.call(r.v,t))){if(c=Reflect.get(a,t,n),typeof c==`function`)return c;if(r.ch&&a===r.v)return $a(r,t,c,a,i,o);if(c===void 0&&!Ra(r)){le()!==null&&Oi(r,t,o);let e=r.n?.[t];if(e){let n=Qa(e,void 0,r);return r.s?za(r,t,n):Rr(n)?Ba(r,_i(n,r,t)):n}}return r.s?za(r,t,c):Rr(c)?Ba(r,_i(c,r,t)):c}return typeof c==`function`&&!Fi.call(a,t)&&!(s&&Fi.call(r.v,t))?c:$a(r,t,c,a,i,o)},has(e,t){let n=this;if(t===A||t===kr||t===Dr)return!0;if(t===si||t===Ar)return!1;if(Jn!==null&&pi!==null&&le()===null&&pi.io(n,t),n.rr!==null&&no(n),j!==null&&n.o&&!zr&&Ra(n)&&j.drafted(n,t,!0),oo(n)){let e=j.has(n,t);if(e!==void 0)return e}let r=Ua(n,t);if(!Ra(n)&&!zr&&le()!==null){let e=ki(n,t),i=lr(e);if(!n.ch||r!==n.v)return!!i;let a=t in r;return e.le=a,a}return t in r&&!(r===n.pb&&n.del?.has(t))},ownKeys(){let e=this;return Jn!==null&&pi!==null&&le()===null&&pi.io(e,void 0),e.rr!==null&&no(e),j!==null&&e.o&&!zr&&Ra(e)&&j.drafted(e,void 0,!0),po(e,ao(e))},getOwnPropertyDescriptor(e,t){let n=this;if(t===si||t===Ar)return;let r=le();Jn!==null&&pi!==null&&r===null&&pi.io(n,t),n.rr!==null&&no(n);let i=r!==null&&!Ra(n)&&!zr,a=i&&lo(n,r);if(!a&&oo(n)){let r=j.descriptor(n,t,Array.isArray(e));if(r!==void 0)return r===null?void 0:r}let o;if(a)o=ao(n);else if(i){let e=lr(ki(n,t));if(o=Ua(n,t,!0),!e&&(!n.ch||!(t in o)))return}else o=Ua(n,t,!0);let s;if(s??=mo(n,o,t),s!==void 0)return t===`length`&&Array.isArray(e)?s.writable=!0:s.configurable=!0,s},set(e,t,n){let r=this,i=Ra(r);if(!i&&!zr||t===`__proto__`)return!0;let a=r.s||r.rr&&n?.[A]?.rr!==r.rr?n:vi(n),o=ea(r);va&&r.k?.l&256&&Ci.add(Oi(r,t)),Array.isArray(o)?(co(r,t),t===`length`?r.wk=Xi:co(r,`length`)):(co(r,t),t in o||r.kc++);let s=so.has(t);return s||r.ovl&&r.sc!==2&&!Fi.call(o,t)?Object.defineProperty(o,t,{value:a,writable:!0,enumerable:!0,configurable:!0}):o[t]=a,r.del?.delete(t),s||(r.s&&typeof a==`object`&&a&&Pr(a),i||Sa(r)),!0},defineProperty(e,t,n){let r=this,i=Ra(r);if(!i&&!zr||t===`__proto__`)return!0;(n.get||n.set)&&(r.a=!0),`value`in n&&(n={...n,value:vi(n.value)});let a=ea(r);return(r.a||!(n.enumerable&&n.writable&&n.configurable))&&(r.sc=1),co(r,t),Object.defineProperty(a,t,n),r.del?.delete(t),i||Sa(r),!0},deleteProperty(e,t){let n=this,r=Ra(n);if(!r&&!zr)return!0;let i=ea(n);co(n,t);let a=n.ovl&&Fi.call(n.v,t);return Fi.call(i,t)&&(delete i[t],a||n.kc--),a&&(n.del??=new Set).add(t),r||Sa(n),!0},getPrototypeOf(){return Ii(this.v)},preventExtensions:()=>!1,setPrototypeOf:()=>!1};function lo(e,t){let n=e.k;if(n===null)return!1;let r=n.Ze;return r!==null&&r.u===t&&(!(t.R&4)||r.Ne===t.de)}function uo(e,t,n=!0){hr!==null&&hr(e);let r=e[A],i=Fa;Fa=new Set,Fa.add(La(r));let a=va;va=n,Pa===0&&Ia.size&&Ia.clear(),Pa++;let o;try{o=t(e),j!==null&&n&&r.o&&!zr&&o!==void 0&&o!==e&&Rr(o)&&(j.reconcile(e,vi(o),r.rr?.key??null),o=void 0)}finally{if(Pa--,Fa=i,Pa===0&&Ia.size){ya!==null&&Ke(ya);let e=[...Ia];Ia.clear();for(let t of e)Sa(t);if(ma)for(let t of e)t.pb!==null&&ga(t,t.v)}va=a,Pa===0&&(ya=null)}if(o!==void 0&&o!==e&&Rr(o)&&aa(r,vi(o)),n&&_a){_a=!1;let e=r.rr.node;e.R&2||(e.R=e.R&-2|2,Bt(e,ot),ht())}}function fo(e,t){let n=t?.shallow===!0,r=_i(e);return xr!==null&&xr(r[A]),n&&(r[A].s=!0,Fr(e)),[r,e=>uo(r,e)]}Hr(e=>{if(e?.s&&!(e.ch||e.a||Fa||zr||e.rr?.opt))return e.rr&&no(e),Ua(e)});function po(e,t){let n;if(e.ovl&&t===e.pb){n=Reflect.ownKeys(e.v);let r=e.del;r?.size&&(n=n.filter(e=>!r.has(e)));for(let r of Reflect.ownKeys(t))Fi.call(e.v,r)||n.push(r)}else n=Reflect.ownKeys(t);for(let e=n.length-1;e>=0&&typeof n[e]==`symbol`;e--)if(n[e]===si){n.splice(e,1);break}return n}function mo(e,t,n){let r=Object.getOwnPropertyDescriptor(t,n);if(e.ovl&&t===e.pb){if(e.del?.has(n))return;r===void 0&&(r=Object.getOwnPropertyDescriptor(e.v,n))}return r}function ho(e,t,n,r=!1){if(t==null)throw Error(``);let i=t[A];if(i?.px!==t)throw Error(``);let a=n===null?null:typeof n==`string`?e=>e?.[n]:n;if(j!==null&&i.o&&ba()){j.reconcile(t,vi(e),a);return}if(r&&e!==t&&e?.[A]!==void 0){if((i.pb??i.v)===e)return;aa(i,e);return}let o=vi(e);if(a){let e=i.pb??i.v,t=a(e);if(t!==void 0&&!bi(a(o),t)){if(!r)throw Error(``);ui(e)?delete e[si]:(i.rr?.map??ci).delete(e),aa(i,o);return}}go(i,o,a,r)}function go(e,t,n,r=!1){let i=e.ovl?$i(e):e.pb??e.v;if(t===i&&!ui(i))return;let a=j!==null&&e.o?(j.pair(e,t,!0),j.view(e,i)):i,o=Array.isArray(t),s=e.s===!0;if(aa(e,t,!1),s&&Fr(t),e.dk,Array.isArray(a)!==o||i[A]){Na(e,i,t);return}if(o){let o=e.n,c=0;if(n&&!s){let s=a.length,l=t.length,u=0;for(let d=Math.min(s,l);u<d;u++){let s=t[u],l=a[u];if(l!==s&&!qa(l,s,n))break;if(typeof s==`object`&&s&&(l!==s||ui(s))&&vo(vi(l),s,n,r,e,u),o!==null){let e=o[u];e!==void 0&&(c++,ja(e,u,i[u],s,i,t))}}let d=u,f=null;for(;u<t.length;u++){let s=t[u];if(typeof s==`object`&&s){let t=n(s),i;if(t!==void 0){if(f===null){f=new Map;for(let e=d;e<a.length;e++){let t=vi(a[e]);if(typeof t==`object`&&t){let r=n(t);if(r===void 0)continue;let i=f.get(r);i===void 0?f.set(r,e):Array.isArray(i)?i.push(e):f.set(r,[i,e])}}}let e=f.get(t);e===void 0?i=void 0:Array.isArray(e)?(i=vi(a[e.shift()]),e.length===1&&f.set(t,e[0])):(i=vi(a[e]),f.delete(t))}else i=vi(a[u]);vo(i,s,n,r,e,u)}if(o!==null){let e=o[u];e!==void 0&&(c++,ka(e,u,i,t,!1))}}}else{let l=Math.min(a.length,t.length),u=t.length;for(let d=0;d<u;d++){let u=t[d];if(!s&&d<l&&typeof u==`object`&&u&&vo(vi(a[d]),u,n,r,e,d),o!==null){let e=o[d];e!==void 0&&(c++,ka(e,d,i,t,!1))}}}if(o!==null&&c<e.nc)for(let e of Reflect.ownKeys(o)){let n=typeof e==`string`?+e:NaN;n>=0&&n<t.length||ka(o[e],e,i,t,!1)}Ma(e,i,t);return}let c=e.n,l=0;for(let o in t){let u=t[o],d=i[o],f=typeof u==`object`&&!!u;if(d===u&&(!f||!ui(u))&&(c===null||c[o]===void 0||!Aa(c[o])))c?.[o]!==void 0&&l++;else if(f&&!s&&vo(vi(a[o]),u,n,r,e,o),c!==null){let e=c[o];e!==void 0&&(l++,ja(e,o,d,u,i,t))}}let u=Object.getOwnPropertySymbols(t);for(let a=0;a<u.length;a++){let o=u[a];if(o===si)continue;let d=t[o];if(!s&&typeof d==`object`&&d&&vo(vi(i[o]),d,n,r,e,o),c!==null){let e=c[o];e!==void 0&&(l++,ja(e,o,i[o],d,i,t))}}if(c!==null&&l<e.nc)for(let e of Reflect.ownKeys(c))_o.call(t,e)||ka(c[e],e,i,e===`__proto__`?Object.create(null):t,!1);Ma(e,i,t)}var _o=Object.prototype.hasOwnProperty;function vo(e,t,n,r,i,a){if(typeof e!=`object`||!e)return;let o=i.rr;t=vi(t);let s=di(e,o),c=di(t,o);if(s!==void 0&&s.pk!==a&&(s.pk!=a&&i.v[s.pk]===s.v?s=void 0:s.u===i&&(s.pk=a)),c!==void 0&&c!==s){if(c.v===t){c.u===i&&(c.pk=a);return}(o?.map??ci).delete(t)}if(s!==void 0&&Rr(t)&&!(Mr&&Nr(t))&&Array.isArray(e)===Array.isArray(t)){if(typeof a!=`number`&&n){let r=n(e),i=n(t);if(r!==void 0&&i!==void 0&&!bi(r,i))return}(r||n===null||s.d)&&go(s,t,n,r)}}function yo(e,t,n,r,i,a){let o=e=>{if(!t())return!0;Br(!0);let r=pt;a!==void 0&&mt(a());try{n?n(e):e()}finally{Br(!1),mt(r)}return i&&i(),!0},s=e=>{Br(!0);try{return e()}finally{Br(!1)}},c=new Proxy(Array.isArray(e)?[]:{},{get(o,c){let l=s(()=>e[c]);return!r&&typeof l==`object`&&l&&c!==A?yo(l,t,n,!1,i,a):l},has:(t,n)=>s(()=>n in e),set:(t,n,r)=>o(()=>{e[n]=r}),deleteProperty:(t,n)=>o(()=>{delete e[n]}),ownKeys:()=>s(()=>Reflect.ownKeys(e)),getPrototypeOf:()=>Ii(e),getOwnPropertyDescriptor(t,n){let r=s(()=>Reflect.getOwnPropertyDescriptor(e,n));return r&&(r.configurable=!0),r},defineProperty:(t,n,r)=>o(()=>{Reflect.defineProperty(e,n,r)})}),l=e[A];return l!==void 0&&li(c,l),c}function bo(e,t){return t?Array.isArray(e)?e.slice():{...e}:JSON.parse(JSON.stringify(e))}function xo(e){let t=e.node,r=new n(t);e.Tt=!0;let i=j?.ask(e);To(e,e=>{e.o===null||i?.(e)||(on(e,t),Dn(e,1,r))})}function So(e,t){To(e,e=>{e.o!==null&&pn(e,e=>{e.m&2&&e.T.U===t||Rt(e)})}),ht()}function Co(e){if(!e.Tt)return;e.Tt=!1;let t=e.node;To(e,e=>{e.o!==null&&yn(e,t)}),At(t)}function wo(e,t){e&1?xo(this):e?e&2&&So(this,t):Co(this)}function To(e,t){for(let n of e.live){let e=n.n;if(e!==null)for(let n of Reflect.ownKeys(e))t(e[n]);let r=n.h;if(r!==null)for(let e of Reflect.ownKeys(r))t(r[e]);n.k!==null&&t(n.k),n.dk!==null&&t(n.dk)}}function Eo(e,t,r,i,a){let o=ue(),s=e[A],c=s.rr,l=c.run=(c.run||0)+1,u,d=o.Ie?bo(s.v,s.s):null,f=()=>pt||(o.T!==null&&o.T.Ee!==null?o.T.ce:0),p=yo(e,()=>c.run===l&&!fe(o),a,s.s,()=>{!(o.m&1)&&!o.Ie&&ht()},f),m=l===1,h=()=>uo(p,n=>{u=t(d??n);let a=(t,a=1)=>{if(d&&(t===void 0||t===d)&&(t=bo(d,s.s)),t!==n&&t!==void 0){let n=()=>{let n=pt;mt(f());try{uo(e,e=>ho(t,e,r,!0),!1)}finally{mt(n)}};i?i(n,t):n()}m&&o.m&4||Co(c),a&&At(o)},l=Cn(o,u,(e,t,n)=>Sn(o,e,a,t,n),(e,t)=>{m&&o.m&4||(t?xo(c):So(c,e))});o.Ie||a(l,o.m&3)},!1);try{m?ha(h):h()}catch(e){throw m||(e instanceof n?xo(c):So(c,e)),e}return o.m&1&&o.T.Ee!==null&&!o.Ie&&!m&&xo(c),o}function Do(e,t,n,r){t||={};let i=n?.key===void 0?`id`:n.key,a={map:new WeakMap,node:null,live:new Set,st:wo,It:!!n?.shallow,opt:r,key:typeof i==`function`?i:i===null?null:e=>Rr(e)?e[i]:void 0},o=_i(t,null,null,a);a.It&&(o[A].s=!0,Fr(t));let s;if(n?.seedLoadingValue&&(s={loadingValue:void 0}),e){let t=Mn(()=>{a.node||=ue(),Eo(o,e,i)},s);t.l&=-33,a.node=t,t.rr=a}return o}function Oo(e,t,n){let r=Do(e,t,n);return[r,e=>uo(r,e)]}function ko(e,t,n){return typeof e==`function`?Oo(e,t,n):fo(e,t)}function Ao(e,t){if(typeof e==`function`&&!e.length){if(t?.doNotUnwrap)return e;do e=e();while(typeof e==`function`&&!e.length)}if(!t?.skipNonRendered||e!=null&&e!==!0&&e!==!1&&e!==``){if(Array.isArray(e)){let n=[];return jo(e,n,t)?()=>{let e=[];return jo(n,e,{...t,doNotUnwrap:!1}),e}:n}return e}}function jo(e,t=[],r){let i=null,a=!1;for(let o=0;o<e.length;o++)try{let n=e[o];if(typeof n==`function`&&!n.length){if(r?.doNotUnwrap){t.push(n),a=!0;continue}do n=n();while(typeof n==`function`&&!n.length)}Array.isArray(n)?a=jo(n,t,r)||a:r?.skipNonRendered&&(n==null||n===!0||n===!1||n===``)||t.push(n)}catch(e){if(!(e instanceof n))throw e;i=e}if(i)throw i;return a}var Mo=!1;function No(e){let t=Kr(e,{lazy:!0}),n=Kr(()=>Ao(t()),{lazy:!0,sync:!0});return n.toArray=()=>{let e=n();return Array.isArray(e)?e:e==null?[]:[e]},n}var Po={hydrating:!1,registry:void 0,done:!1},Fo,Io=(...e)=>Kr(...e),M=Gr,Lo=(...e)=>typeof e[0]==`function`&&Po.hydrating?Fo(ko,e[0],e[1]??{},e[2]):ko(...e),Ro=he,zo=Jr,Bo=(...e)=>qr(...e);function N(e,t,n,r){return Yn(()=>e(t||{}))}var Vo=0;function Ho(){return Po.hydrating?Po.getNextContextId():`cl-${Vo++}`}var Uo=e=>{throw`Stale read from <${e}>.`};function P(e){let t=`fallback`in e?{keyed:e.keyed,fallback:()=>e.fallback}:{keyed:e.keyed},n=ue(),r,i=()=>yr(n,()=>Zr(()=>e.each,e.children,t));return Po.hydrating&&(r=i()),()=>(r??=i())()}function Wo(e){let t=e.keyed,n=Kr(()=>e.when,void 0),r=t?n:Kr(n,{equals:(e,t)=>!e==!t,sync:!0});return Kr(()=>{let i=r();if(i){let a=e.children;return typeof a==`function`&&a.length>0?Yn(t?()=>a(i):()=>a(()=>(r()||Uo(`Show`),n())),Mo):a}return e.fallback},{sync:!0})}function Go(e){let t=No(()=>e.children),n=Kr(()=>{let e=t.toArray(),n=()=>void 0;for(let t=0;t<e.length;t++){let r=t,i=e[t];if(i==null)continue;let a=n,o=Kr(()=>a()?void 0:i.when,void 0),s=i.keyed?o:Kr(o,{equals:(e,t)=>!e==!t,sync:!0});n=()=>{let e=a();if(e)return e;let t=s();return t?[r,t,o,i]:void 0}}return n},{sync:!0});return Kr(()=>{let t=n()();if(!t)return e.fallback;let[r,i,a,o]=t,s=o.children;return typeof s==`function`&&s.length>0?o.keyed?Yn(()=>s(i),Mo):Yn(()=>s(()=>(Yn(n)()?.[0]===r||Uo(`Match`),a())),Mo):s},{sync:!0})}function Ko(e){return e}var qo=cr,Jo=Po,Yo=Symbol(`slot`),Xo=Symbol(`index`),Zo=Symbol(`host`),Qo={transparent:!0,sync:!0},$o={sync:!0};function F(e,t,n){zo(e,t,n?{sync:!0,...n,transparent:!n.scope}:Qo)}function I(e){return ue()?Io(()=>e(),$o):e}function es(e,t,n,r){let i=n.length,a=t.length,o=i,s=0,c=0,l,u,d,f;for(;s<a&&t[s]===n[c];)s++,c++;if(s===a&&c===o)return;let p=e.moveBefore&&e.isConnected,m=r||e,h=(t,n)=>{p&&t.isConnected?e.moveBefore(t,n):e.insertBefore(t,n),(r||t[Yo])&&(t[Yo]=m)};if(!a){for(let e of n)h(e,r);return}let g=t=>t&&t.parentNode===e&&(!(t=t[Yo])||t===m),_=t=>{for(;t<i&&!g(n[t]);)t++;return n[t]||(u&&u.parentNode!==e?r||null:u)};for(u=g(f=t[a-1])?f.nextSibling:r||null;s<a||c<o;)if(t[s]===n[c])s++,c++;else{for(;a>s&&o>c&&t[a-1]===n[o-1];)a--,o--;if(a===s)for(f=_(o);c<o;)h(n[c++],f);else if(!g(f=t[s]))s++;else if(n[c]===t[a-1]&&(f===n[o-1]||!l&&f===n[c+1]&&t[s+1]===n[c+2]))do h(t[--a],f),c++;while(s<a-1&&c<o&&f===n[o-1]&&n[c]===t[a-1]);else if(c<o&&f===n[o-1]&&t[s+1]!==n[o-2]&&g(n[c])&&g(t[a-1]))h(f,_(o)),s++,o--;else{if(!l)for(l=1,d=c;d<o;)n[d][Xo]=d++;if((d=f[Xo])>=0&&n[d]===f){if(c<d&&d<o){let i=s,l=1;for(;++i<a&&i<o&&t[i]===n[d+l];)l++;if(l>d-c)for(;c<d;)h(n[c++],f);else{let t=n[c++];s++,p?h(t,f):e.replaceChild(t,f),(r||t[Yo])&&(t[Yo]=m)}}else s++}else f.remove(),s++}}}var ts=`_$$`,ns=`_$SOLID_EVENT_OWNER`,rs=Object.prototype.hasOwnProperty,is={},as=new Set,os=new Map;function ss(e,t,n,r={}){let i;ls(t);try{Ro(a=>{i=a,r.onError&&(ue()[gt]=r.onError);let o=e();t===document?F(()=>Ao(o),()=>{}):U(t,()=>o,t.firstChild?null:void 0,n,{...r.insertOptions,schedule:!0})},{id:r.renderId}),It()}catch(e){throw i&&i(),us(t),e}return()=>{i(),us(t),t.textContent=``}}function cs(e,t,n){let r=document.createElement(`template`);r.innerHTML=e;let i=r.content.firstChild;return n===2?i.firstChild:i}function L(e,t){let n;return r=>(n||=cs(e,r,t),t===1?document.importNode(n,!0):n.cloneNode(!0))}function R(e){for(let t of e)as.has(t)||(as.add(t),os.forEach((e,n)=>ms(t,n,e)))}function ls(e){ds(e,e)}function us(e){fs(e,e)}function ds(e,t=e){if(!e||!t)return;let n=os.get(e);n||os.set(e,n={owners:new Map,handlers:new Map}),n.owners.set(t,(n.owners.get(t)||0)+1),as.forEach(t=>ms(t,e,n))}function fs(e,t=e){let n=os.get(e);if(!n)return;let r=n.owners.get(t);r>1?n.owners.set(t,r-1):n.owners.delete(t),n.owners.size||(n.handlers.forEach((t,n)=>{e.removeEventListener(n,ps,!0),e.removeEventListener(n,t)}),os.delete(e))}function ps(e){delete e[ns]}function ms(e,t,n){if(n.handlers.has(e))return;let r=e=>Is(e,t,n);n.handlers.set(e,r),t.addEventListener(e,ps,!0),t.addEventListener(e,r)}function hs(e){for(;e;){if(os.get(e)?.owners.has(e))return e;e=gs(e)}}var gs=e=>e._$host||e.parentNode||e.host;function _s(e,t){let n=0;for(;e;){if(t.owners.has(e))return{owner:e,distance:n};n++,e=gs(e)}}function vs(e,t,n){if(Ms(e))return;let r=e.nodeName;t===`value`&&r===`SELECT`?zs(e,n):(t===`value`||t===`defaultValue`)&&(r===`INPUT`||r===`TEXTAREA`)?n==null&&/^(checkbox|radio)$/.test(e.type)?e.removeAttribute(`value`):e[t]=n??``:e[t]=n,Ss(e,t)}var ys=null,bs=[];function xs(e,t){for(let n=0;n<e.length;n++)e[n](t)}function Ss(e,t){ys!==null&&e._$claimed&&bs.some(e=>e.includes(t.slice(t.indexOf(`:`)+1)))&&xs(ys,e)}function Cs(e,t){return ys!==null&&!e._$claimed&&(e._$claimed=!0,t===void 0?xs(ys,e):yr(t,()=>xs(ys,e))),e}function z(e,t,n){if(Ms(e))return;let r=t===`multiple`&&e.localName===`select`;if(n==null||n===!1)e.removeAttribute(t);else if(e.setAttribute(t,n===!0?``:n),r&&!e._$multiple){let t=e.options;for(let e=0;e<t.length;e++)t[e].defaultSelected&&(t[e].selected=!0)}r&&(e._$multiple=!0),Ss(e,t)}function B(e,t,n){if(typeof t==`number`&&(t=``+t),typeof n==`number`&&(n=``+n),Ms(e)){e._$classes=t&&typeof t==`object`?Ps(t):void 0;return}if(t==null||t===!1){(n||e._$classes)&&(e.removeAttribute(`class`),e._$classes=void 0);return}if(typeof t==`string`){e._$classes&&=void 0,t!==n&&e.setAttribute(`class`,t);return}let r;typeof n==`string`?(r={},e.removeAttribute(`class`)):r=e._$classes||Ps(n||{}),t=Ps(t);let i=Object.keys(t),a=Object.keys(r),o,s;for(o=0,s=a.length;o<s;o++){let n=a[o];n&&n!==`undefined`&&!t[n]&&e.classList.remove(n)}for(o=0,s=i.length;o<s;o++){let n=i[o],a=!!t[n];n&&n!==`undefined`&&r[n]!==a&&a&&e.classList.add(n)}e._$classes=t}function ws(e,t,n){if(Ms(e))return;if(!t){(n||e._$styles)&&(z(e,`style`),e._$styles=void 0);return}let r=e.style;if(typeof t==`string`)return e._$styles=void 0,r.cssText=t;typeof n==`string`&&(r.cssText=``,n=void 0);let i=e._$styles;i||=e._$styles=n?{...n}:{};let a,o;for(o in i)rs.call(t,o)&&t[o]!=null||(r.removeProperty(o),delete i[o]);for(o in t)rs.call(t,o)&&(a=t[o],a!=null&&a!==i[o]&&(r.setProperty(o,a),i[o]=a))}function V(e){if(typeof e!=`object`||!e)return e;if(Array.isArray(e))return e.map(V);if(e[kr]!==e)return e;let t=Reflect.ownKeys(e),n={};for(let r=0;r<t.length;r++){let i=t[r];typeof i==`string`&&(n[i]=e[i])}return n}function H(e,t,n){Ms(e)||(n==null?e.style.removeProperty(t):e.style.setProperty(t,n))}function Ts(e,t){Array.isArray(e)?e.flat(1/0).forEach(e=>e&&e(t)):e(t)}function Es(e,t){let n=Yn(e);Zn(()=>Ts(n,t))}var Ds={scope:!0},Os=null,ks=null,As=null;function js(){As=Us}function U(e,t,n,r,i){let a=n!==void 0;if(a&&!r&&(r=[]),Os!==null&&(r=Os.claimInitial(e,a,r)),typeof t!=`function`&&(t=Vs(t,r,a,!0),typeof t!=`function`)){Ls(e,t,r,n),As!==null&&i&&i.host&&As(t,i.host);return}if(a&&r.length===0){let t=document.createTextNode(``);e.insertBefore(t,n),r=[t]}let o=!1;F(()=>{Os!==null&&(r=Os.reclaimRegion(r,e,n));let s=Vs(t(),r,a,!0),c=o;return o=!0,typeof s==`function`?(F(()=>(Os!==null&&(r=Os.reclaimRegion(r,e,n)),Vs(s,r,a)),t=>{r=Ls(e,t,r,n),As!==null&&i&&i.host&&As(r,i.host)},c&&!(i&&i.schedule)?{...i,schedule:!0}:i),is):s},t=>{t!==is&&(r=Ls(e,t,r,n),As!==null&&i&&i.host&&As(r,i.host))},t.$s?i?{...i,scope:!0}:Ds:i)}function Ms(e){return!Jo.hydrating||Jo.isClaiming&&!Jo.isClaiming()?!1:!e||e.isConnected?!0:Ns!==null&&Ns.claimed(e)}var Ns=null;function Ps(e){if(Array.isArray(e)){let t={};Fs(e,t),e=t}if(e&&typeof e==`object`){let t={},n=Object.keys(e);for(let r=0,i=n.length;r<i;r++){let i=n[r];if(!e[i])continue;let a=i.trim().split(/\s+/);for(let e=0,n=a.length;e<n;e++)a[e]&&(t[a[e]]=!0)}return t}return e}function Fs(e,t){for(let n=0,r=e.length;n<r;n++){let r=e[n];Array.isArray(r)?Fs(r,t):typeof r==`object`&&r?Object.assign(t,r):typeof r!=`boolean`&&(r||r===0)&&(t[r]=!0)}}function Is(e,t,n){if(Os!==null&&Os.dedupEvent(e))return;let r=e[ns],i;if(r){if(r===!0||r===t||!t.contains(r))return;i=r}let a=n.owners.size===1&&n.owners.has(t)?t:_s(e.target,n)?.owner;if(!a||a===i)return;e[ns]=a;let o=i||e.target,s=ts+e.type,c=(t,n)=>Object.defineProperty(e,t,{configurable:!0,value:n}),l=()=>{let t=o[s];if(t&&!o.disabled){c(`currentTarget`,o);let n=o[`${s}Data`];if(n===void 0?typeof t==`function`?t.call(o,e):t.handleEvent(e):t.call(o,n,e),e.cancelBubble)return}return o.host&&typeof o.host!=`string`&&!o.host._$host&&o.contains(e.target)&&c(`target`,o.host),!0},u=()=>o===a||o.parentNode===a,d=()=>{for(;o&&l()&&!u();)o=gs(o)};if(i)i===e.target&&(o=gs(i)),o&&o!==a&&d();else if(e.composedPath){let t=e.composedPath();if(t.length){c(`target`,t[0]);for(let e=0;e<t.length&&(o=t[e],l());e++){if(o._$host){o=o._$host,d();break}if(u())break}}else d()}else d();delete e.target,delete e.currentTarget}function Ls(e,t,n,r){if(Os!==null&&Ms(e)){if(t&&t!==n){let e=Array.isArray(t);for(let r of e?t:[t])if(r&&r.nodeType){if(!Ms(r))return n}else if(e&&(typeof r==`string`||typeof r==`number`))return n}return t}if(t===n)return t;if(Os!==null&&Jo.hydrating&&t&&t.length!==0){let r=[].concat(n??[]);if([].concat(t).every(t=>(t===r[0]&&r.shift(),t?.parentNode===e))&&!r.length)return t}let i=typeof t;if(i===`string`||i===`number`){let r=typeof n;r===`string`||r===`number`?e.firstChild.data=t:Ws(e,n)?e.textContent=t:(Gs(e,n),e.insertBefore(document.createTextNode(t),e.firstChild))}else if(t===void 0)Ks(e,n,r);else if(t.nodeType)Array.isArray(n)?Ks(e,n,r??null,t):n!=null&&n.nodeType?n.parentNode===e?e.replaceChild(t,n):e.appendChild(t):n!=null&&e.firstChild?e.replaceChild(t,e.firstChild):e.appendChild(t),(r||t[Yo])&&(t[Yo]=r||e);else if(Array.isArray(t)){let i=Array.isArray(n);for(let e=0,r=t.length;e<r;e++){let r=t[e],a=typeof r;if(a===`string`||a===`number`){let a=i?n[e]:void 0;if(a&&a.nodeType===3){let n=a._$d;n!==r&&(n!==void 0||a.data!==``+r)&&(a.data=a._$d=r),t[e]=a}else t[e]=document.createTextNode(r)}}t.length===0?Ks(e,n,r):i?es(e,n,t,r):(n!=null&&Ks(e,n),es(e,[],t))}return ks&&ks(e),t}function Rs(e){(e=e.currentTarget||e)._$v=null,e.removeEventListener(`change`,Rs,!0)}function zs(e,t){let n=e._$v&&e._$v.map;t!=null&&t.map?n||e.addEventListener(`change`,Rs,!0):n&&e.removeEventListener(`change`,Rs,!0);let r=e._$n=(e._$n||0)+1;if(t==null)return e._$v=null,queueMicrotask(()=>e._$n===r&&(e.value=t))||(e.value=t);e._$v=t,(ks||=Bs)(e),queueMicrotask(()=>ks(e))}function Bs(e){e&&e._$v==null&&(e=e.parentNode);let t=e&&e._$v;if(t!=null){if(t.map){let n=[...e.options];for(let e=0;e<n.length;e++)n[e].selected=t.some(t=>t==n[e].value);t.every(e=>n.some(t=>t.value==e))&&Rs(e)}else e.value=t,e.selectedIndex>-1&&e.value==t&&(e._$v=null)}}function Vs(e,t,n,r){if(e=Ao(e,{skipNonRendered:!0,doNotUnwrap:r}),r&&typeof e==`function`)return e;if(n&&!Array.isArray(e)&&(e=[e??``]),Os!==null&&Jo.hydrating&&Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n],i=t&&t[n],a=typeof r;(a===`string`||a===`number`)&&i&&i.nodeType===3&&Ms(i)&&(e[n]=i)}return e}function Hs(){return this[Zo]()}function Us(e,t){if(Array.isArray(e))for(let n=0,r=e.length;n<r;n++)Us(e[n],t);else e&&e.nodeType&&e[Zo]!==t&&(e[Zo]=t,Object.defineProperty(e,"_$host",{get:Hs,configurable:!0}))}function Ws(e,t){if(t==null)return!0;if(Array.isArray(t))return t.length?e.firstChild===t[0]&&e.lastChild===t[t.length-1]:e.firstChild===null;if(t===``)return e.firstChild===null;if(t.nodeType)return e.firstChild===t&&e.lastChild===t;let n=e.firstChild;return n!==null&&n.nodeType===3&&e.lastChild===n}function Gs(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++){let r=t[n];r.parentNode===e&&r.remove()}else if(t.nodeType)t.parentNode===e&&t.remove();else{let t=e.firstChild;t&&t.nodeType===3&&t.remove()}}function Ks(e,t,n,r){if(n===void 0)return Ws(e,t)?e.textContent=``:Gs(e,t);if(t.length){let i=!1;for(let a=t.length-1;a>=0;a--){let o=t[a];if(r!==o){let t=o[Yo],s=o.parentNode===e&&(!t||t===(n||e));r&&!i&&!a?s?e.replaceChild(r,o):e.insertBefore(r,n):s&&o.remove()}else i=!0}}else r&&e.insertBefore(r,n);r&&(n||r[Yo])&&(r[Yo]=n||e)}function qs(e){return yr(me(),()=>Ys(e))}var Js;function Ys(e){let t=[],n=document.createTextNode(``),r=document.createTextNode(``),i=document.createTextNode(``),a=()=>e.mount||document.body,o=Io(()=>{let n=Js;t=[],Js=e=>t.push(e);try{return[r,e.children]}finally{Js=n}},{ssrSource:`client`,loadingValue:void 0});return Js&&Js(r),zo(()=>[a(),o(),ue()],([,e,o])=>{let s=Yn(a);s.insertBefore(i,t.find(e=>e.parentNode===s)||null);let c=yr(o,()=>Ro(t=>(js(),U(s,e,i,void 0,{host:()=>n.parentNode}),t)));return()=>{c();let e=r;for(;e;){let t=e.nextSibling;if(s.removeChild(e),e===i)break;e=t}}},{schedule:!0,ssrSource:`client`}),Bo(a,()=>{let e=Yn(a),t=hs(n);if(t&&!t.contains(e))return ds(e,t),()=>fs(e,t)},{ssrSource:`client`}),Jo.hydrating?Io(()=>n,{ssrSource:`client`,loadingValue:void 0}):n}function Xs(){for(var e=`#0078d4`,t=[{id:`default`,label:`Blue (Default)`,hex:`#0078d4`},{id:`purple`,label:`Purple`,hex:`#8b5cf6`},{id:`pink`,label:`Pink`,hex:`#ec4899`},{id:`red`,label:`Red`,hex:`#ef4444`},{id:`orange`,label:`Orange`,hex:`#f97316`},{id:`amber`,label:`Amber`,hex:`#d97706`},{id:`green`,label:`Green`,hex:`#10b981`},{id:`teal`,label:`Teal`,hex:`#06b6d4`},{id:`slate`,label:`Slate`,hex:`#64748b`},{id:`green-yuri`,label:`GreenYuri`,hex:`#b1fe00`}],n={},r=0;r<t.length;r++)n[t[r].id]=t[r].hex;function i(t){if(!t||t==="default")return e;var r=String(t).trim().toLowerCase();if(n[r])return n[r];var i=r.replace(`#`,``);return/^([0-9a-f]{3}|[0-9a-f]{6})$/.test(i)?(i.length===3&&(i=i[0]+i[0]+i[1]+i[1]+i[2]+i[2]),`#`+i):e}function a(e){var t=parseInt(i(e).slice(1),16);return[t>>16&255,t>>8&255,t&255]}function o(e,t,n){var r=function(e){return Math.max(0,Math.min(255,Math.round(e)))},i=(r(e)<<16|r(t)<<8|r(n)).toString(16);return`#`+`000000`.slice(i.length)+i}function s(e,t){var n=t/100,r=a(e);if(n>=0)return o(r[0]+(255-r[0])*n,r[1]+(255-r[1])*n,r[2]+(255-r[2])*n);var i=1+n;return o(r[0]*i,r[1]*i,r[2]*i)}function c(e,t,n){e/=255,t/=255,n/=255;var r=Math.max(e,t,n),i=Math.min(e,t,n),a=0,o=0,s=(r+i)/2;if(r!==i){var c=r-i;o=s>.5?c/(2-r-i):c/(r+i),a=r===e?(t-n)/c+(t<n?6:0):r===t?(n-e)/c+2:(e-t)/c+4,a/=6}return[a*360,o,s]}function l(e,t,n){if(e=e%360/360,e<0&&(e+=1),t===0)return[Math.round(n*255),Math.round(n*255),Math.round(n*255)];var r=function(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*(2/3-n)*6:e},i=n<.5?n*(1+t):n+t-n*t,a=2*n-i;return[Math.round(r(a,i,e+1/3)*255),Math.round(r(a,i,e)*255),Math.round(r(a,i,e-1/3)*255)]}function u(e){var t=a(e),n=function(e){return e/=255,e<=.04045?e/12.92:((e+.055)/1.055)**2.4};return .2126*n(t[0])+.7152*n(t[1])+.0722*n(t[2])}function d(e,t){var n=u(e),r=u(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)}function f(e,t,n){for(var r=d(t,`#000000`)>d(t,`#ffffff`)?-1:1,a=i(e),o=1;o<=100&&d(a,t)<n;o++)a=s(e,r*o);return a}function p(e){var t=d(e,`#ffffff`);return t>=4.5||t>=d(e,`#000000`)?`#ffffff`:`#000000`}function m(e){var t=i(e);return d(t,`#ffffff`)>=3.2?{bg:f(t,`#ffffff`,4.5),text:`#ffffff`}:{bg:t,text:`#000000`}}function h(e,t,n){t===void 0&&(t=.14),n===void 0&&(n=.75);var r=a(e),i=c(r[0],r[1],r[2]),s=i[0]>=45&&i[0]<=95,u=l(i[0],Math.min(i[1],n),s?Math.min(t,.11):t);return o(u[0],u[1],u[2])}function g(e,t){var n=a(e),r=c(n[0],n[1],n[2]),i=r[0],s=r[1],u,d;return t?(u=i>=45&&i<=95?.6:.7,d=l(i,Math.max(.65,Math.min(s,.9)),u),o(d[0],d[1],d[2])):(u=i>=45&&i<=95?.22:i>95&&i<190?.28:i>=190&&i<=250?.36:.34,d=l(i,Math.max(.6,Math.min(s,.95)),u),f(o(d[0],d[1],d[2]),`#ececec`,4.5))}function _(e){var t=function(t){return s(e,t)},n=h(e,.14,.75),r=a(e),i=(r[0]*299+r[1]*587+r[2]*114)/1e3>=125;return{"--sw-aero-light":t(25),"--sw-aero-mid":e,"--sw-aero-dark":g(e,!1),"--sw-aero-border":t(-32),"--sw-aero-pressed-1":t(90),"--sw-aero-pressed-2":t(77),"--sw-aero-pressed-3":t(60),"--sw-aero-pressed-4":t(41),"--sw-aero-pressed-border":t(-25),"--sw-aero-pressed-text":n,"--sw-aero-hover-1":t(92),"--sw-aero-hover-2":t(76),"--sw-aero-hover-3":t(66),"--sw-aero-hover-border":t(8),"--sw-aero-badge-bg":t(68),"--sw-aero-badge-border":t(38),"--sw-aero-badge-text":h(e,.16,.7),"--sw-aero-box-1":`#ffffff`,"--sw-aero-box-2":t(75),"--sw-aero-box-border":t(40),"--sw-aero-divider":t(45),"--sw-aero-wall-1":t(60),"--sw-aero-wall-2":t(42),"--sw-aero-wall-3":t(25),"--sw-aero-glass-1":t(32),"--sw-aero-glass-2":t(18),"--sw-aero-glass-3":e,"--sw-aero-glass-4":t(24),"--sw-aero-taskbar-1":t(35),"--sw-aero-taskbar-2":t(20),"--sw-aero-glass-text":i?h(e,.12,.75):`#ffffff`,"--sw-aero-glass-text-shadow":i?`0 0 8px rgba(255, 255, 255, 0.95), 0 0 3px #ffffff, 0 1px 0 #ffffff`:`0 1px 2px rgba(0, 0, 0, 0.65), 0 0 6px rgba(0, 0, 0, 0.35)`}}function v(e,t){var n=i(e),r=function(e){return s(n,e)},a=t===`dark`,o=t===`high-contrast`,c=t===`aero`,l=a||o,u=m(n),p=function(e){return s(u.bg,e)},h=l&&u.text===`#000000`?p(10):p(-8),v=g(n,l),y=n,b=r(10),x=r(-12),S=r(-22),C=n,w=r(90),T=r(78),E=l?s(v,15):s(v,-15);a?(y=r(18),b=r(28),x=r(5),S=r(-15),C=r(22),w=r(-72),T=r(-55),v=r(18),E=r(32),y=f(y,`#2d2d2d`,3)):o?(y=r(25),b=r(38),x=r(10),S=r(-10),C=r(30),w=r(-60),T=r(-45),v=r(25),E=r(40),y=f(y,`#000000`,4.5)):c&&(y=r(-5),b=r(14),x=r(-18),S=r(-25),C=r(10));var ee=p(-15);if(l&&d(u.bg,`#1e1e1e`)<2&&(S=ee=f(u.bg,`#2d2d2d`,3)),l){var te=a?`#2f3a44`:`#000000`,ne=a?4.5:7;v=f(v,te,ne),E=f(E,te,ne),w=f(w,`#e0e0e0`,4.5),T=f(T,`#e0e0e0`,4.5)}c||(C=f(C,a?`#2d2d2d`:o?`#000000`:`#ffffff`,3));var re={"--sys-accent":n,"--sys-primary":y,"--sys-primary-border":S,"--sys-primary-hover":b,"--sys-primary-active":x,"--sys-highlight-bg":u.bg,"--sys-highlight-text":u.text,"--sys-border-focus":C,"--sys-button-hover":w,"--sys-button-active":T,"--sys-button-primary-bg":u.bg,"--sys-button-primary-border":c?S:ee,"--sys-button-primary-hover":h,"--sys-button-primary-active":p(-15),"--sys-link":v,"--sys-link-hover":E},ie=_(n);for(var ae in ie)re[ae]=ie[ae];return re}return{DEFAULT_HEX:e,PRESETS:t,resolveHex:i,parseHex:a,toHex:o,adjust:s,rgbToHsl:c,hslToRgb:l,luminance:u,contrastRatio:d,ensureContrast:f,contrastText:p,accentFill:m,deepText:h,linkColor:g,accentPalette:v,aeroTints:_}}var Zs={light:{family:`light`,label:`Light`,meta:`#f5f5f5`,bg:`#ececec`,text:`#000000`},dark:{family:`dark`,label:`Dark`,meta:`#181818`,bg:`#1e1e1e`,text:`#e0e0e0`},"high-contrast":{family:`high-contrast`,label:`High Contrast`,meta:`#000000`,bg:`#000000`,text:`#ffffff`}},Qs={family:`aero`,label:`Aero`,meta:`#3a8bdc`,bg:`#d2e6f9`,text:`#162030`},$s=[`compact`,`comfortable`,`touch`],ec=[`auto`,`desktop`,`mobile`,`mobile-dense`];function tc(e){e||={};var t=e.themes||Zs;return{storagePrefix:e.storagePrefix==null?`sw-`:e.storagePrefix,themes:t,defaultTheme:e.defaultTheme&&(e.defaultTheme===`system`||t[e.defaultTheme])?e.defaultTheme:`system`,density:e.density||`comfortable`,layout:e.layout&&ec.indexOf(e.layout)>=0?e.layout:null,mobileQuery:e.mobileQuery||`(max-width: 768px), (max-height: 550px) and (orientation: landscape), (pointer: coarse) and (max-width: 1024px)`,autoMobile:e.autoMobile===`mobile-dense`?`mobile-dense`:`mobile`,layoutKey:e.layoutKey||`layout`,legacyLayoutKey:e.legacyLayoutKey===void 0?`ui-mode`:e.legacyLayoutKey,metaId:e.metaId||`sw-theme-color-meta`,themeAliases:e.themeAliases||{},legacyClassPrefix:e.legacyClassPrefix||null}}var nc=Xs();function rc(e){var t=tc(e),n=Object.keys(t.themes),r=new Set,i=typeof document<`u`,a=i?document.documentElement:null,o=null;function s(e){try{var n=window.localStorage.getItem(t.storagePrefix+e);if(n==null)return null;try{return JSON.parse(n)}catch{return n.replace(/^["']|["']$/g,``).trim().toLowerCase()}}catch{return null}}function c(e,n){try{window.localStorage.setItem(t.storagePrefix+e,JSON.stringify(n))}catch{}}function l(e){try{window.localStorage.removeItem(t.storagePrefix+e)}catch{}}function u(){return!!(typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-color-scheme: dark)`).matches)}function d(){return!!(typeof window<`u`&&window.matchMedia&&window.matchMedia(t.mobileQuery).matches)}function f(){var e=s(t.layoutKey);if(typeof e==`string`&&ec.indexOf(e)>=0)return e;var n=t.legacyLayoutKey?s(t.legacyLayoutKey):null;return n===`mobile`?`mobile-dense`:n===`auto`||n===`desktop`?n:t.layout||`auto`}function p(e){return e===`auto`?d()?t.autoMobile:`desktop`:e}function m(){return t.defaultTheme===`system`?u()&&t.themes.dark?`dark`:t.themes.light?`light`:n[0]:t.defaultTheme}function h(){var e=s(`theme`);return typeof e==`string`&&t.themeAliases[e]&&t.themes[t.themeAliases[e]]&&(e=t.themeAliases[e],c(`theme`,e)),e}var g=h(),_=!(typeof g==`string`&&t.themes[g]),v={theme:_?m():g,accent:(function(){var e=s(`accent-color`);return typeof e==`string`&&e?e.trim().toLowerCase():`default`})(),density:(function(){var e=t.density;return e===`auto`&&(e=typeof window<`u`&&window.matchMedia&&window.matchMedia(`(pointer: coarse)`).matches?`touch`:`comfortable`),e})(),layoutPref:t.layout?f():null,layout:`desktop`};v.layoutPref&&(v.layout=p(v.layoutPref));function y(){return t.themes[v.theme]}function b(){var e=y().family;return e===`dark`||e===`high-contrast`}function x(){var e={theme:v.theme,themePref:_?`system`:v.theme,accent:v.accent,density:v.density,layout:v.layout,layoutPref:v.layoutPref||`auto`};r.forEach(function(t){t(e)})}function S(){a&&(a.classList.add(`ds-disable-transitions`),a.offsetHeight,o!==null&&clearTimeout(o),requestAnimationFrame(function(){requestAnimationFrame(function(){o=setTimeout(function(){o=null,a.classList.remove(`ds-disable-transitions`)},150)})}))}function C(){if(a){var e=nc.accentPalette(nc.DEFAULT_HEX,`light`);if(v.accent==="default")for(var t in e)a.style.removeProperty(t);else for(var n in e=nc.accentPalette(v.accent,y().family),e)a.style.setProperty(n,e[n])}}function w(){if(a){var e=y();if(S(),a.style.removeProperty(`background-color`),a.style.removeProperty(`color`),a.style.colorScheme=b()?`dark`:`light`,a.setAttribute(`data-theme`,v.theme),t.legacyClassPrefix&&document.body){var r=t.legacyClassPrefix;n.forEach(function(e){document.body.classList.remove(r+e)}),document.body.classList.add(r+v.theme),document.body.classList.toggle(r+`dark`,b())}var i=document.getElementById(t.metaId);if(i&&i.setAttribute(`content`,e.meta),window.AndroidThemeBridge&&window.AndroidThemeBridge.updateTheme)try{window.AndroidThemeBridge.updateTheme(b(),e.meta)}catch{}C()}}function T(){a&&(v.density===`comfortable`?a.removeAttribute(`data-density`):a.setAttribute(`data-density`,v.density))}function E(){a&&v.layoutPref&&a.setAttribute(`data-layout`,v.layout)}function ee(){if(v.layoutPref){var e=p(v.layoutPref);e!==v.layout&&(v.layout=e,E(),x())}}if(i){if(w(),T(),E(),window.matchMedia){var te=window.matchMedia(t.mobileQuery);te.addEventListener&&te.addEventListener(`change`,ee)}if(window.matchMedia){var ne=window.matchMedia(`(prefers-color-scheme: dark)`);ne.addEventListener&&ne.addEventListener(`change`,function(){_&&(v.theme=m(),w(),x())})}window.addEventListener(`storage`,function(e){if(e.key===t.storagePrefix+`theme`||e.key===t.storagePrefix+`accent-color`){var n=h(),r=s(`accent-color`);typeof n==`string`&&t.themes[n]?(v.theme=n,_=!1):(_=!0,v.theme=m()),v.accent=typeof r==`string`&&r?r:`default`,w(),x()}else e.key===t.storagePrefix+t.layoutKey&&v.layoutPref&&(v.layoutPref=f(),v.layout=p(v.layoutPref),E(),x())})}return{kit:nc,themes:t.themes,theme:function(){return v.theme},themeDef:y,isDark:b,themePref:function(){return _?`system`:v.theme},setTheme:function(e){if(e===`system`)_=!0,v.theme=m(),l(`theme`);else{if(!t.themes[e])return;v.theme=e,_=!1,c(`theme`,e)}w(),x()},cycleTheme:function(){this.setTheme(n[(n.indexOf(v.theme)+1)%n.length])},accent:function(){return v.accent},setAccent:function(e){v.accent=String(e||`default`).trim().toLowerCase()||`default`,c(`accent-color`,v.accent),C(),x()},density:function(){return v.density},setDensity:function(e){$s.indexOf(e)<0||(v.density=e,T(),x())},layout:function(){return v.layout},layoutPref:function(){return v.layoutPref||`auto`},isMobile:function(){return v.layout!==`desktop`},setLayout:function(e){ec.indexOf(e)<0||(v.layoutPref=e,v.layout=p(e),c(t.layoutKey,e),E(),x())},subscribe:function(e){return r.add(e),function(){r.delete(e)}}}}function ic(e,t){var n=t||document.documentElement,r=getComputedStyle(n),i={},a=new Set,o=Array.prototype.slice.call(document.styleSheets),s=function(e){try{c(e.cssRules)}catch{}},c=function(t){for(var n=0;n<t.length;n++){var r=t[n];if(r.style)for(var i=0;i<r.style.length;i++){var o=r.style[i];o.indexOf(e)===0&&a.add(o)}r.cssRules&&c(r.cssRules),r.styleSheet&&s(r.styleSheet)}};return o.forEach(s),a.forEach(function(t){var n=t.slice(e.length).replace(/-([a-z0-9])/g,function(e,t){return t.toUpperCase()});i[n]=r.getPropertyValue(t).trim()}),i}var ac=[`a`,`b`,`c`,`d`,`e`,`f`,`g`],oc={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`,"-":`g`,"—":`g`," ":``};function sc(e,t,n){return e+`,`+n+` `+(e+1)+`,`+(n-1)+` `+(t-1)+`,`+(n-1)+` `+t+`,`+n+` `+(t-1)+`,`+(n+1)+` `+(e+1)+`,`+(n+1)}function cc(e,t,n){return e+`,`+t+` `+(e+1)+`,`+(t+1)+` `+(e+1)+`,`+(n-1)+` `+e+`,`+n+` `+(e-1)+`,`+(n-1)+` `+(e-1)+`,`+(t+1)}var lc={a:sc(1.6,10.4,1),b:cc(11,1.6,9.4),c:cc(11,10.6,18.4),d:sc(1.6,10.4,19),e:cc(1,10.6,18.4),f:cc(1,1.6,9.4),g:sc(1.6,10.4,10)};function uc(e,t,n){var r=t.length;if(!r)return-1;if(e===`ArrowDown`)return(n+1)%r;if(e===`ArrowUp`)return n<0?r-1:(n-1+r)%r;if(e===`Home`)return 0;if(e===`End`)return r-1;if(e.length!==1||e===` `)return-1;for(var i=e.toLowerCase(),a=1;a<=r;a++){var o=(Math.max(n,-1)+a)%r;if(t[o].trim().toLowerCase().indexOf(i)===0)return o}return-1}function dc(e,t,n,r){var i=t.length-1,a,o;if(e===`ArrowDown`)a=n+1,o=1;else if(e===`ArrowUp`)a=n<0?i:n-1,o=-1;else if(e===`PageDown`)a=Math.min(i,Math.max(n,0)+r),o=-1;else if(e===`PageUp`)a=Math.max(0,n-r),o=1;else if(e===`Home`)a=0,o=1;else if(e===`End`)a=i,o=-1;else return;for(var s=a;s>=0&&s<=i;s+=o)if(!t[s].disabled)return s;return-1}var fc=[1,3,6,8,10],pc=.62;function mc(e,t){var n=function(e){return fc.indexOf((e%12+12)%12)>=0};n(e)&&e--,n(t)&&t++;for(var r=[],i=[],a=e;a<=t;a++)n(a)?i.push({note:a,black:!0,x:r.length-pc/2,width:pc}):r.push({note:a,black:!1,x:r.length,width:1});return r.concat(i).map(function(e){return{note:e.note,black:e.black,x:e.x/r.length,width:e.width/r.length}})}function hc(e,t,n){return Math.round(Math.min(Math.max(e,t),Math.max(t,n)))}function gc(e,t,n){if(e===`Home`)return hc(n.min,n.min,n.max);if(e===`End`)return hc(n.max,n.min,n.max);var r=e===(n.vertical?`ArrowRight`:`ArrowDown`)?1:e===(n.vertical?`ArrowLeft`:`ArrowUp`)?-1:0;if(r)return hc(n.size+r*(n.before?-1:1)*(t?32:8),n.min,n.max)}function _c(e,t){t||={};var n=t.state||e,r=t.system!==!1,i=[],a=function(e,t,n){i.push({label:e,radio:!0,checked:t,action:n})},o=r?n.themePref():n.theme();if(r&&a(t.systemLabel||`System`,o===`system`,function(){e.setTheme(`system`)}),Object.keys(e.themes).forEach(function(t){a(e.themes[t].label,o===t,function(){e.setTheme(t)})}),t.layouts&&t.layouts.length){var s=n.layoutPref();i.push(`separator`),t.layouts.forEach(function(t){a(t.label,s===t.pref,function(){e.setLayout(t.pref)})})}return i}function vc(e){var t=Math.max(0,Math.floor(e)||0),n=t%60;return Math.floor(t/60)+`:`+(n<10?`0`:``)+n}function yc(e,t){for(var n,r=0;r<e.length;r++)e[r].start<=t&&(n=e[r]);return n}function bc(e,t){return`<svg width="`+e+`" height="`+e+`" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">`+t+`</svg>`}var xc=`<path d="M2 6v4h3l4 3V3L5 6H2z"/><path d="`,Sc=`" fill="none" stroke="currentColor" stroke-width="1.2"/>`,Cc={start:bc(12,`<path d="M4 4h2v8H4V4zm7.5 4L7 4.5v7l4.5-3.5z"/>`),prev:bc(12,`<path d="M10.5 4L6 8l4.5 4V4z"/>`),next:bc(12,`<path d="M5.5 4L10 8l-4.5 4V4z"/>`),frameBack:bc(12,`<path d="M4 4h1.5v8H4V4zm7 0L6.5 8l4.5 4V4z"/>`),frameFwd:bc(12,`<path d="M10.5 4H12v8h-1.5V4zM5 4l4.5 4L5 12V4z"/>`),play:bc(14,`<path d="M5 3.5v9l7-4.5-7-4.5z"/>`),pause:bc(14,`<path d="M4 3.5h3v9H4v-9zm5 0h3v9H9v-9z"/>`),loop:bc(12,`<path d="M11 1v2A5 5 0 0 0 6 8h2a3 3 0 0 1 3-3V7l4-3-4-3zm-6 8a3 3 0 0 1-3 3V10L1 13l4 3v-2a5 5 0 0 0 5-5H8z"/>`),vol:bc(12,xc+`M11 5.5a3.5 3.5 0 0 1 0 5`+Sc),mute:bc(12,xc+`M11 6l4 4m0-4l-4 4`+Sc),more:bc(12,`<path fill-rule="evenodd" d="M11.5 2a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.05 3a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0V3zM4.5 7a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M2.05 8a2.5 2.5 0 0 1 4.9 0H16v1H6.95a2.5 2.5 0 0 1-4.9 0H0V8zm9.45 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m-2.45 1a2.5 2.5 0 0 1 4.9 0H16v1h-2.05a2.5 2.5 0 0 1-4.9 0H0v-1z"/>`),fsOn:bc(12,`<path d="M1.5 1a.5.5 0 0 0-.5.5v4a.5.5 0 0 0 1 0V2h3.5a.5.5 0 0 0 0-1h-4zm13 0h-4a.5.5 0 0 0 0 1H14v3.5a.5.5 0 0 0 1 0v-4a.5.5 0 0 0-.5-.5zm-13 14a.5.5 0 0 0 .5.5h4a.5.5 0 0 0 0-1H2v-3.5a.5.5 0 0 0-1 0v4zm13.5 0v-4a.5.5 0 0 0-1 0V14h-3.5a.5.5 0 0 0 0 1h4a.5.5 0 0 0 .5-.5z"/>`),fsOff:bc(12,`<path d="M5.5 0a.5.5 0 0 1 .5.5v4A1.5 1.5 0 0 1 4.5 6h-4a.5.5 0 0 1 0-1h4a.5.5 0 0 0 .5-.5v-4a.5.5 0 0 1 .5-.5zm5 0a.5.5 0 0 1 .5.5v4a.5.5 0 0 0 .5.5h4a.5.5 0 0 1 0 1h-4A1.5 1.5 0 0 1 10 4.5v-4a.5.5 0 0 1 .5-.5zM0 10.5a.5.5 0 0 1 .5-.5h4A1.5 1.5 0 0 1 6 11.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 0-.5-.5h-4a.5.5 0 0 1-.5-.5zm10 1a1.5 1.5 0 0 1 1.5-1.5h4a.5.5 0 0 1 0 1h-4a.5.5 0 0 0-.5.5v4a.5.5 0 0 1-1 0v-4z"/>`)},wc=3e3,Tc=220,Ec=`(orientation: landscape) and (max-height: 550px) and (pointer: coarse)`;function Dc(e,t){var n=document,r=e.querySelector(`.daw-player-view`),i=e.querySelector(`.daw-player-controls`),a=e.querySelector(`.daw-player-more`),o=e.querySelector(`.daw-player-more-btn`),s=t.fullButton,c=Object.assign({fullscreen:`Fullscreen`,exitFullscreen:`Exit fullscreen`,settings:`Settings`,done:`Done`},t.labels),l=!1,u=!1,d=!1,f=!1,p=0,m=0,h=null,g=!1,_=null,v=!1,y=[],b=function(e,t,n,r){e.addEventListener(t,n,r),y.push(function(){e.removeEventListener(t,n,r)})},x=function(){return!t.wide||t.wide()},S=function(){return i.classList.contains(`is-shown`)},C=function(){clearTimeout(p),i.classList.remove(`is-shown`),u&&i.contains(n.activeElement)&&n.activeElement.blur()},w=function(){i.classList.add(`is-shown`),clearTimeout(p),l&&(p=setTimeout(function(){se()||i.classList.contains(`is-active`)||i.contains(n.activeElement)&&n.activeElement.tagName===`SELECT`?w():C()},wc))};b(i,`pointerdown`,function(e){u=e.pointerType!==`mouse`,S()&&w()});var T=function(){return n.fullscreenElement===e||e.classList.contains(`is-full`)},E=function(e){s&&(s.innerHTML=e?Cc.fsOff:Cc.fsOn,s.setAttribute(`aria-label`,e?c.exitFullscreen:c.fullscreen))},ee=T();E(ee);var te=function(){var e=T();e!==ee&&(ee=e,E(e),e?u&&w():(d=!1,f=ie.matches,screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock(),C()),t.onFullChange&&t.onFullChange(e))},ne=function(t){e.classList.toggle(`is-full`,t),te()},re=function(){if(n.fullscreenElement===e)return void n.exitFullscreen();if(T())return ne(!1);if(!e.requestFullscreen||n.fullscreenEnabled===!1)return ne(!0);e.requestFullscreen().then(function(){x()&&matchMedia(`(pointer: coarse)`).matches&&screen.orientation&&screen.orientation.lock&&screen.orientation.lock(`landscape`).catch(function(){})},function(){ne(!0)})};b(n,`fullscreenchange`,te),s&&b(s,`click`,re);var ie=matchMedia(Ec),ae=function(){ie.matches&&l&&!f&&!T()&&x()&&t.turnToFull!==!1&&(u=d=!0,ne(!0))};b(ie,`change`,function(){!ie.matches&&d&&ne(!1),f=!1,ae()});var oe=function(e){return e.target===r||e.target.parentNode===r&&/^(canvas|video)$/i.test(e.target.tagName)};b(r,`pointerdown`,function(e){u=e.pointerType!==`mouse`,g=h===e}),b(r,`click`,function(e){clearTimeout(m),oe(e)&&!g&&(u?T()?(S()&&t.onToggle(),w()):t.onToggle():m=setTimeout(t.onToggle,Tc))}),b(r,`dblclick`,function(e){clearTimeout(m),!u&&oe(e)&&re()});var se=function(){return!!a&&a.classList.contains(`is-open`)},ce=function(e){a.classList.toggle(`is-open`,e),o.setAttribute(`aria-expanded`,String(e)),!e&&S()&&w()};if(a&&o){var le=n.createElement(`div`),ue=n.createElement(`span`),de=n.createElement(`button`);le.className=`daw-player-more-head`,ue.textContent=c.settings,de.type=`button`,de.className=`win-button`,de.textContent=c.done,le.append(ue,de),a.prepend(le),y.push(function(){le.remove()}),o.firstChild||(o.innerHTML=Cc.more),o.getAttribute(`aria-label`)||o.setAttribute(`aria-label`,c.settings),ce(!1),b(de,`click`,function(){ce(!1)}),b(o,`click`,function(){ce(!se())}),b(n,`pointerdown`,function(e){!se()||a.contains(e.target)||o.contains(e.target)||(h=e,ce(!1))},!0)}b(n,`keydown`,function(t){if(t.key===`Escape`){if(se())ce(!1);else if(e.classList.contains(`is-full`))ne(!1);else return;t.preventDefault(),t.stopPropagation()}},!0);var fe=function(){var e=l&&!n.hidden;!e&&_?(_.release().catch(function(){}),_=null):e&&!_&&!v&&navigator.wakeLock&&(v=!0,navigator.wakeLock.request(`screen`).then(function(e){v=!1,_=e,e.addEventListener(`release`,function(){_===e&&(_=null)}),fe()},function(){v=!1}))};return b(n,`visibilitychange`,fe),{isFull:T,toggleFull:re,showControls:w,hideControls:C,setPlaying:function(e){e!==l&&(l=e,clearTimeout(p),S()&&w(),ae(),fe())},destroy:function(){l=!1,fe(),clearTimeout(p),clearTimeout(m),y.forEach(function(e){e()}),y=[]}}}var W=rc({storagePrefix:`sw-site-`,layout:`auto`,themes:{...Zs,aero:Qs}}),Oc=new URLSearchParams(location.search),kc=Oc.get(`theme`);kc&&kc in W.themes&&W.setTheme(kc);var Ac=Oc.get(`accent`);Ac&&W.setAccent(Ac);var jc=Oc.get(`density`);(jc===`compact`||jc===`comfortable`||jc===`touch`)&&W.setDensity(jc);var Mc=Oc.get(`layout`);(Mc===`auto`||Mc===`desktop`||Mc===`mobile`||Mc===`mobile-dense`)&&W.setLayout(Mc);var Nc=L(`<span><svg viewBox="0 0 24 24">`),Pc=L(`<i>`);function Fc(e){return String(e).replace(/&/g,`&amp;`).replace(/"/g,`&quot;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}function Ic(e){return e.map(([e,t])=>{let n=e.replace(/[^a-zA-Z0-9-]/g,``),r=Object.entries(t).map(([e,t])=>`${e.replace(/[^a-zA-Z0-9:-]/g,``)}="${Fc(t)}"`).join(` `);return`<${n}${r?` ${r}`:``}/>`}).join(``)}function G(e){let t=()=>e.size===void 0?{}:{"font-size":typeof e.size==`number`?`${e.size}px`:e.size};if(e.node){var n=Nc(),r=n.firstChild;return n._$$click=t=>e.onClick?.(t),F(()=>({e:`sw-icon-svg${e.struck?` sw-icon-svg--struck`:``}${e.spin?` ds-spin`:``}${e.class?` ${e.class}`:``}`,t:{...t(),...e.color?{color:e.color}:{},...e.style},a:e.title,o:e.title?void 0:`true`,i:V(e.strokeWidth===void 0?void 0:{"stroke-width":String(e.strokeWidth)}),n:Ic(e.node)}),({e,t,a:i,o:a,i:o,n:s},c)=>{B(n,e,c?.e),ws(n,t,c?.t),i!==c?.a&&z(n,`title`,i),a!==c?.o&&z(n,`aria-hidden`,a),ws(r,o,c?.i),s!==c?.n&&(r.innerHTML=s)}),n}var i=Pc();return i._$$click=t=>e.onClick?.(t),F(()=>({e:`bi bi-${e.name}${e.spin?` ds-spin`:``}${e.class?` ${e.class}`:``}`,t:{...t(),...e.color?{color:e.color}:{},...e.style},a:e.title,o:e.title?void 0:`true`}),({e,t,a:n,o:r},a)=>{B(i,e,a?.e),ws(i,t,a?.t),n!==a?.a&&z(i,`title`,n),r!==a?.o&&z(i,`aria-hidden`,r)}),i}R([`click`]);var[Lc,Rc]=Lo({close:`Close`,cancel:`Cancel`,dismiss:`Dismiss`,clear:`Clear`,browse:`Browse…`,retry:`Retry`,delete:`Delete`,confirm:`Click again to confirm`,expandSection:`Expand section`,collapseSection:`Collapse section`,loading:`Loading`,layout:`Layout`,layoutAuto:`Auto`,layoutDesktop:`Desktop`,layoutMobile:`Mobile`,layoutMobileDense:`Mobile dense`,back:`Back`,increase:`Increase`,decrease:`Decrease`,mute:`Mute`,muteShort:`M`,solo:`Solo`,soloShort:`S`,recordArm:`Record arm`,recordArmShort:`R`,monitor:`Input monitoring`,monitorShort:`I`});function K(e){return Lc[e]}function zc(){if(typeof document>`u`)return!1;let e=document.documentElement;return e.getAttribute(`data-density`)===`touch`||(e.getAttribute(`data-layout`)??``).startsWith(`mobile`)}function Bc(e){return e===void 0?void 0:e?`true`:`false`}var Vc=L(`<span class=ds-btn-icon-wrap><span class=ds-btn-spinner aria-hidden=true>`),Hc=L(`<span class=ds-btn-icon-wrap>`),Uc=L(`<span>`),Wc=L(`<button>`),Gc=L(`<span><span class=ds-icon-inline></span><span>`),Kc=L(`<div role=radiogroup>`),qc=L(`<button type=button role=switch><span class=ds-switch-track><span class=ds-switch-thumb>`),Jc=L(`<span class=ds-switch-label>`),Yc=L(`<select>`),Xc=L(`<option>`),Zc=L(`<div><span class=ds-stat-val></span><span class=ds-stat-lbl>`),Qc=/(?:^|\s)ds-(?:btn-(?:compact|sm|xs|icon|icon-sm)|segmented-btn|subtab|modal-close)(?:$|\s)/;function q(e){let t=()=>e.text!==void 0&&e.text!==``||e.children!==void 0,n=()=>e.class&&Qc.test(e.class)?``:`ds-btn-${e.size??(e.icon&&!t()?`icon`:`compact`)}`,r=()=>[`win-button`,n(),e.variant===`primary`?`primary`:``,e.variant===`danger`?`ds-btn-danger`:``,e.class??``].filter(Boolean).join(` `),i=()=>e.loading?Vc():e.icon?(()=>{var t=Hc();return U(t,()=>e.icon),t})():null,a=()=>t()?(()=>{var t=Uc();return U(t,()=>e.text??e.children),F(()=>V(e.textClass??`ds-btn-text`),(e,n)=>{B(t,e,n)}),t})():null;var o=Wc();o._$$click=t=>e.onClick?.(t);var s=e.ref;return typeof s==`function`||Array.isArray(s)?Es(()=>s,o):e.ref=o,U(o,(()=>{var t=I(()=>!!e.reverse);return()=>t()?[I(a),I(i)]:[I(i),I(a)]})()),F(()=>({e:e.type??`button`,t:e.id,a:V([r(),{active:!!e.active,"ds-btn-loading":!!e.loading},e.classList??{}]),o:V(e.style),i:zc()?void 0:e.title,n:e[`aria-label`]??(typeof e.text==`string`&&e.text?e.text:e.title),s:e.role,h:Bc(e[`aria-checked`]),r:Bc(e[`aria-pressed`]),d:Bc(e[`aria-selected`]),l:Bc(e[`aria-expanded`]),u:e[`aria-haspopup`],c:Bc(e.loading||void 0),w:e.disabled||e.loading}),({e,t,a:n,o:r,i,n:a,s,h:c,r:l,d:u,l:d,u:f,c:p,w:m},h)=>{e!==h?.e&&z(o,`type`,e),t!==h?.t&&z(o,`id`,t),B(o,n,h?.a),ws(o,r,h?.o),i!==h?.i&&z(o,`title`,i),a!==h?.n&&z(o,`aria-label`,a),s!==h?.s&&z(o,`role`,s),c!==h?.h&&z(o,`aria-checked`,c),l!==h?.r&&z(o,`aria-pressed`,l),u!==h?.d&&z(o,`aria-selected`,u),d!==h?.l&&z(o,`aria-expanded`,d),f!==h?.u&&z(o,`aria-haspopup`,f),p!==h?.c&&z(o,`aria-busy`,p),m!==h?.w&&z(o,`disabled`,m)}),o}function $c(e){let t,[n,r]=M(!1),[i,a]=M(!1),o,s=()=>{clearTimeout(o),r(!1)};Ur(()=>clearTimeout(o)),Bo(()=>n(),e=>{if(!e)return;let n=e=>{t&&!t.contains(e.target)&&s()};return document.addEventListener(`pointerdown`,n),()=>document.removeEventListener(`pointerdown`,n)}),Bo(()=>!!e.disabled,e=>{e&&s()});let c=()=>!e.text&&!e.children;return N(q,{ref:e=>t=e,get id(){return e.id},get class(){return e.class},get size(){return e.size},get style(){return e.style},get variant(){return n()?`danger`:`default`},get title(){return I(()=>!!n())()?K(`confirm`):e.title},get"aria-label"(){return e[`aria-label`]},get disabled(){return e.disabled},get loading(){return i()},get icon(){return I(()=>!!n())()?N(G,{name:`check-lg`}):e.icon},get text(){return I(()=>!!n())()?I(()=>!!c())()?void 0:e.confirmText??`${K(`delete`)}?`:e.text??e.children},get textClass(){return e.textClass},onClick:async t=>{if(t.stopPropagation(),!(i()||e.disabled)){if(!n())r(!0),o=setTimeout(()=>r(!1),3e3);else{s(),a(!0);try{await e.onConfirm()}finally{a(!1)}}}}})}function el(e){var t=Gc(),n=t.firstChild,r=n.nextSibling;return U(n,()=>e.icon),U(r,()=>e.children),F(()=>`ds-icon-text${e.class?` ${e.class}`:``}`,(e,n)=>{B(t,e,n)}),t}function tl(e){var t=Kc();return U(t,N(P,{get each(){return e.options},children:t=>N(q,{get id(){return t.id},role:`radio`,get"aria-checked"(){return e.value===t.value},get class(){return`ds-segmented-btn${e.value===t.value?` active`:``}`},get icon(){return t.icon},get text(){return t.text},get title(){return t.title},get disabled(){return t.disabled},onClick:()=>e.onChange?.(t.value)})})),F(()=>({e:`ds-segmented-switch${e.fill?` ds-segmented-switch--fill`:``}`,t:e.id,a:e[`aria-label`]}),({e,t:n,a:r},i)=>{B(t,e,i?.e),n!==i?.t&&z(t,`id`,n),r!==i?.a&&z(t,`aria-label`,r)}),t}function nl(e){var t=qc();return t._$$click=t=>{t.preventDefault(),e.disabled||e.onChange?.(!e.checked)},U(t,(()=>{var t=I(()=>!!e.label);return()=>t()?(()=>{var t=Jc();return U(t,()=>e.label),t})():e.label})(),null),F(()=>({e:e.id,t:`ds-switch${e.checked?` checked`:``}${e.class?` ${e.class}`:``}`,a:Bc(e.checked),o:e[`aria-label`]??(typeof e.label==`string`?e.label:void 0),i:e.disabled,n:e.title}),({e,t:n,a:r,o:i,i:a,n:o},s)=>{e!==s?.e&&z(t,`id`,e),B(t,n,s?.t),r!==s?.a&&z(t,`aria-checked`,r),i!==s?.o&&z(t,`aria-label`,i),a!==s?.i&&z(t,`disabled`,a),o!==s?.n&&z(t,`title`,o)}),t}function rl(e){var t=Yc();return t.addEventListener(`change`,t=>e.onChange?.(t.currentTarget.value)),U(t,N(P,{get each(){return e.options},children:t=>(()=>{var n=Xc();return U(n,()=>t.label),F(()=>({e:t.value,t:t.value===e.value,a:qo()}),({e,t,a:r},i)=>{e===i?.e&&r||(n.value=e),t===i?.t&&r||(n.selected=t)}),n})()})),F(()=>({e:e.id,t:`input-field ds-select${e.class?` ${e.class}`:``}`,a:V(e.style),o:e.value,i:e.disabled,n:e.title,s:e[`aria-label`],h:qo()}),({e,t:n,a:r,o:i,i:a,n:o,s,h:c},l)=>{e!==l?.e&&z(t,`id`,e),B(t,n,l?.t),ws(t,r,l?.a),i===l?.o&&c||vs(t,`value`,i),a!==l?.i&&z(t,`disabled`,a),o!==l?.n&&z(t,`title`,o),s!==l?.s&&z(t,`aria-label`,s)}),t}function il(e){var t=Zc(),n=t.firstChild,r=n.nextSibling;return U(n,()=>e.value),U(r,()=>e.label),F(()=>`ds-stat-card${e.variant?` ds-stat-card--${e.variant}`:``}`,(e,n)=>{B(t,e,n)}),t}R([`click`]);var al=L(`<div><div class=group-box-title><!><!></div><div>`),ol=L(`<button type=button class=group-box-collapse-btn><i class="bi bi-chevron-down">`),sl=L(`<div class=group-box-actions>`);function cl(e){let[t,n]=M(0),r=typeof ResizeObserver>`u`?void 0:new ResizeObserver(e=>{let t=e[e.length-1]?.target;t&&n(t.offsetWidth)});Ur(()=>r?.disconnect());let i=e=>{r?.disconnect(),r?.observe(e)};var a=al(),o=a.firstChild,s=o.firstChild,c=s.nextSibling,l=o.nextSibling;return o._$$click=()=>{e.collapsible&&e.onToggle?.()},U(o,()=>e.title,s),U(o,(()=>{var t=I(()=>!!e.collapsible);return()=>t()?(()=>{var t=ol();return t._$$click=t=>{t.stopPropagation(),e.onToggle?.()},F(()=>({e:e.collapsed?K(`expandSection`):K(`collapseSection`),t:Bc(!e.collapsed),a:e.collapsed?K(`expandSection`):K(`collapseSection`)}),({e,t:n,a:r},i)=>{e!==i?.e&&z(t,`aria-label`,e),n!==i?.t&&z(t,`aria-expanded`,n),r!==i?.a&&z(t,`title`,r)}),t})():void 0})(),c),U(a,(()=>{var t=I(()=>!!e.actions);return()=>t()?(()=>{var t=sl();return Es(()=>i,t),U(t,()=>e.actions),t})():void 0})(),l),U(l,()=>e.children),F(()=>({e:e.id,t:`group-box${e.collapsible&&e.collapsed?` collapsed`:``}${e.actions?` group-box--has-actions`:``}${e.flush?` group-box--flush`:``}${e.class?` ${e.class}`:``}`,a:V(t()>0?{"--ds-group-actions-w":`${t()+12}px`}:void 0),o:!!e.collapsible,i:`group-box-body${e.bodyClass?` ${e.bodyClass}`:``}`}),({e,t,a:n,o:r,i},s)=>{e!==s?.e&&z(a,`id`,e),B(a,t,s?.t),ws(a,n,s?.a),r!==s?.o&&o.classList.toggle(`group-box-title--collapsible`,r),B(l,i,s?.i)}),a}R([`click`]);var ll=L(`<div><input><!><!>`),ul=L(`<button type=button class=input-clear-btn tabindex=-1>`);function dl(e){let t,[n,r]=M(()=>e.value??``);var i=ll(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling;return a._$$keydown=t=>{e.onKeyDown?.(t),t.defaultPrevented||t.isComposing||(t.key===`Enter`?(t.preventDefault(),e.onEnter?.()):t.key===`Escape`&&e.onEscape?.())},a._$$input=t=>{r(t.currentTarget.value),e.onInput?.(t.currentTarget.value)},a.addEventListener(`blur`,()=>e.onBlur?.()),a.addEventListener(`focus`,()=>e.onFocus?.()),Es(()=>n=>{t=n,e.ref?.(n)},a),U(i,(()=>{var n=I(()=>!e.noClear);return()=>n()&&(()=>{var n=ul();return n._$$click=()=>{t&&(t.value=``),r(``),e.onInput?.(``),e.onClear?.(),t?.focus()},U(n,N(G,{name:`x-lg`})),F(()=>({e:K(`clear`),t:K(`clear`)}),({e,t},r)=>{e!==r?.e&&z(n,`title`,e),t!==r?.t&&z(n,`aria-label`,t)}),n})()})(),o),U(i,()=>e.dropdown,s),F(()=>({e:V([`input-wrapper`,e.wrapperClass,{"has-value":!e.noClear&&!e.disabled&&n().length>0}]),t:V(e.wrapperStyle),a:e.id,o:e.type??`text`,i:`input-field${e.noClear?``:` has-clear`}${e.class?` ${e.class}`:``}`,n:V(e.style),s:e.placeholder,h:e.title,r:e.autocomplete,d:e.autofocus,l:e.disabled,u:e.inputmode,c:e.enterkeyhint,w:e[`aria-label`]??e.placeholder,m:e.role,f:e[`aria-autocomplete`],y:Bc(e[`aria-expanded`]),g:e[`aria-controls`],p:e[`aria-activedescendant`],b:n(),T:qo()}),({e,t,a:n,o:r,i:o,n:s,s:c,h:l,r:u,d,l:f,u:p,c:m,w:h,m:g,f:_,y:v,g:y,p:b,b:x,T:S},C)=>{B(i,e,C?.e),ws(i,t,C?.t),n!==C?.a&&z(a,`id`,n),r!==C?.o&&z(a,`type`,r),B(a,o,C?.i),ws(a,s,C?.n),c!==C?.s&&z(a,`placeholder`,c),l!==C?.h&&z(a,`title`,l),u!==C?.r&&z(a,`autocomplete`,u),d!==C?.d&&z(a,`autofocus`,d),f!==C?.l&&z(a,`disabled`,f),p!==C?.u&&z(a,`inputmode`,p),m!==C?.c&&z(a,`enterkeyhint`,m),h!==C?.w&&z(a,`aria-label`,h),g!==C?.m&&z(a,`role`,g),_!==C?.f&&z(a,`aria-autocomplete`,_),v!==C?.y&&z(a,`aria-expanded`,v),y!==C?.g&&z(a,`aria-controls`,y),b!==C?.p&&z(a,`aria-activedescendant`,b),x===C?.b&&S||vs(a,`value`,x)}),i}R([`input`,`keydown`,`click`]);var fl=L(`<label><input type=checkbox class=sw-check-input>`),pl=L(`<span class=sw-check-text>`),ml=L(`<div role=radiogroup>`),hl=L(`<label class=sw-radio><input type=radio class=sw-radio-input><span class=sw-radio-text>`),gl=L(`<button type=button tabindex=-1>`),_l=L(`<div><input type=text class="input-field sw-spin-input"inputmode=decimal autocomplete=off role=spinbutton><span class=sw-spin-btns><!><!>`);function vl(e){let t;Bo(()=>!!e.indeterminate,e=>{t&&(t.indeterminate=e)});var n=fl(),r=n.firstChild;return r.addEventListener(`change`,t=>{let n=t.currentTarget,r=n.checked;n.checked=e.checked,n.indeterminate=!!e.indeterminate,e.onChange?.(r)}),Es(()=>e=>t=e,r),U(n,(()=>{var t=I(()=>e.text!==void 0);return()=>t()&&(()=>{var t=pl();return U(t,()=>e.text),t})()})(),null),F(()=>({e:V([`sw-check`,e.class,{"is-disabled":!!e.disabled}]),t:e.title,a:e.id,o:e.checked,i:e.disabled,n:e[`aria-label`],s:qo()}),({e,t,a:i,o:a,i:o,n:s,s:c},l)=>{B(n,e,l?.e),t!==l?.t&&z(n,`title`,t),i!==l?.a&&z(r,`id`,i),a===l?.o&&c||(r.checked=a),o!==l?.i&&z(r,`disabled`,o),s!==l?.n&&z(r,`aria-label`,s)}),n}function yl(e){let t,n=`sw-radio-${Ho()}`,r=n=>{t?.querySelectorAll(`.sw-radio-input`).forEach(t=>t.checked=t.value===e.value),e.onChange?.(n)};var i=ml();return Es(()=>e=>t=e,i),U(i,N(P,{get each(){return e.options},children:t=>(()=>{var i=hl(),a=i.firstChild,o=a.nextSibling;return a.addEventListener(`change`,()=>r(t.value)),U(o,()=>t.text),F(()=>({e:!!(e.disabled||t.disabled),t:e.name??n,a:t.value,o:e.value===t.value,i:e.disabled||t.disabled,n:qo()}),({e,t,a:n,o:r,i:o,n:s},c)=>{e!==c?.e&&i.classList.toggle(`is-disabled`,e),t!==c?.t&&z(a,`name`,t),n===c?.a&&s||vs(a,`value`,n),r===c?.o&&s||(a.checked=r),o!==c?.i&&z(a,`disabled`,o)}),i})()})),F(()=>({e:e.id,t:V([`sw-radio-group`,e.class,{"sw-radio-group--row":!!e.row}]),a:e[`aria-label`]}),({e,t,a:n},r)=>{e!==r?.e&&z(i,`id`,e),B(i,t,r?.t),n!==r?.a&&z(i,`aria-label`,n)}),i}var bl=400,xl=60,Sl=new Map([[`ArrowUp`,1],[`ArrowDown`,-1],[`PageUp`,10],[`PageDown`,-10]]);function Cl(e){let t=String(e),n=t.indexOf(`e-`);if(n>=0)return Number(t.slice(n+2))+Cl(Number(t.slice(0,n)));let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function wl(e){let t=()=>e.step!==void 0&&e.step>0?e.step:1,n=t=>t.toFixed(Math.max(0,e.decimals??0)),[r,i]=M(()=>n(e.value)),a=()=>r()!==n(e.value),o=e=>{let t=e.trim().replace(`,`,`.`),n=t===``?NaN:Number(t);return Number.isFinite(n)?n:void 0},s=n=>{let r=e.min??-1/0,i=e.max??1/0,a=Number.isFinite(r)?r:0,o=e.snap===!1?n:a+Math.round((n-a)/t())*t();o=Math.min(i,Math.max(r,o));let s=Math.min(15,Math.max(e.decimals??0,Cl(t()),Number.isFinite(r)?Cl(r):0));return Number(o.toFixed(s))},c=t=>{t===e.value?i(n(t)):e.onChange?.(t)},l=()=>{if(!a())return;let t=o(r());t===void 0?i(n(e.value)):c(s(t))},u=n=>{if(e.disabled)return!1;let i=(a()?o(r()):void 0)??e.value,l=s(i+n*t());return c(l),l!==i},d,f,p=()=>{clearTimeout(d),clearInterval(f),d=f=void 0,window.removeEventListener(`pointerup`,p),window.removeEventListener(`pointercancel`,p),window.removeEventListener(`blur`,p)};Ur(p);let m=(t,n)=>{t.button!==0||e.disabled||(t.preventDefault(),p(),u(n)&&(window.addEventListener(`pointerup`,p),window.addEventListener(`pointercancel`,p),window.addEventListener(`blur`,p),d=setTimeout(()=>{f=setInterval(()=>{u(n)||p()},xl)},bl)))},h=t=>(()=>{var n=gl();return n._$$click=e=>{e.detail===0&&u(t)},n._$$mousedown=e=>e.preventDefault(),n.addEventListener(`pointercancel`,p),n.addEventListener(`pointerleave`,p),n._$$pointerup=p,n._$$pointerdown=e=>m(e,t),F(()=>({e:`sw-spin-btn ${t>0?`sw-spin-up`:`sw-spin-down`}`,t:K(t>0?`increase`:`decrease`),a:e.disabled}),({e,t,a:r},i)=>{B(n,e,i?.e),t!==i?.t&&z(n,`aria-label`,t),r!==i?.a&&z(n,`disabled`,r)}),n})();var g=_l(),_=g.firstChild,v=_.nextSibling,y=v.firstChild,b=y.nextSibling;return _._$$keydown=t=>{if(t.isComposing)return;let r=Sl.get(t.key);r===void 0?t.key===`Enter`?(t.preventDefault(),l()):t.key===`Escape`&&a()&&(t.preventDefault(),t.stopPropagation(),i(n(e.value))):(t.preventDefault(),u(r))},_.addEventListener(`blur`,l),_._$$input=e=>i(e.currentTarget.value),U(v,()=>h(1),y),U(v,()=>h(-1),b),F(()=>({e:V([`sw-spin`,e.class,{"is-disabled":!!e.disabled}]),t:e.title,a:e.id,o:e[`aria-label`],i:e.value,n:e.min,s:e.max,h:e.disabled,r:r(),d:qo()}),({e,t,a:n,o:r,i,n:a,s:o,h:s,r:c,d:l},u)=>{B(g,e,u?.e),t!==u?.t&&z(g,`title`,t),n!==u?.a&&z(_,`id`,n),r!==u?.o&&z(_,`aria-label`,r),i!==u?.i&&z(_,`aria-valuenow`,i),a!==u?.n&&z(_,`aria-valuemin`,a),o!==u?.s&&z(_,`aria-valuemax`,o),s!==u?.h&&z(_,`disabled`,s),c===u?.r&&l||(_.value=c??``)}),g}R([`pointerdown`,`pointerup`,`mousedown`,`click`,`input`,`keydown`]);var Tl=L(`<div class=ds-subtabs><div class=ds-subtabs-left role=tablist>`),El=L(`<span class=ds-subtab-label>`),Dl=L(`<span class=ds-subtab-count>`),Ol=L(`<i>`),kl=L(`<div class=ds-subtabs-right>`);function Al(e){let t;Yr(()=>{let e=t;if(!e)return;let n=!1,r=!1,i=0,a=0,o=()=>e.scrollWidth>e.clientWidth,s=t=>{!o()||Math.abs(t.deltaY)<Math.abs(t.deltaX)||t.deltaY===0||(t.deltaY<0?e.scrollLeft>0:e.scrollLeft<e.scrollWidth-e.clientWidth)&&(t.preventDefault(),e.scrollLeft+=t.deltaY)},c=t=>{t.pointerType===`mouse`&&t.button===0&&o()&&(n=!0,r=!1,i=t.clientX,a=e.scrollLeft)},l=t=>{if(!n)return;let o=t.clientX-i;!r&&Math.abs(o)>3&&(r=!0,e.classList.add(`is-dragging`),e.setPointerCapture(t.pointerId)),r&&(e.scrollLeft=a-o)},u=()=>{n&&(n=!1,r&&(e.classList.remove(`is-dragging`),setTimeout(()=>r=!1,50)))},d=e=>{r&&(e.preventDefault(),e.stopPropagation())};return e.addEventListener(`wheel`,s,{passive:!1}),e.addEventListener(`pointerdown`,c),e.addEventListener(`pointermove`,l),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`click`,d,!0),()=>{e.removeEventListener(`wheel`,s),e.removeEventListener(`pointerdown`,c),e.removeEventListener(`pointermove`,l),e.removeEventListener(`pointerup`,u),e.removeEventListener(`pointercancel`,u),e.removeEventListener(`click`,d,!0)}}),Bo(()=>e.activeTab,()=>{let e=requestAnimationFrame(()=>{t?.querySelector(`.ds-subtab.active`)?.scrollIntoView({block:`nearest`,inline:`nearest`})});return()=>cancelAnimationFrame(e)});var n=Tl(),r=n.firstChild,i=t;return typeof i==`function`||Array.isArray(i)?Es(()=>i,r):t=r,U(r,N(P,{get each(){return e.tabs},children:t=>N(q,{get class(){return`ds-subtab${e.activeTab===t.id?` active`:``}`},role:`tab`,get"aria-selected"(){return e.activeTab===t.id},get title(){return I(()=>typeof t.count==`number`)()?`${t.label} (${t.count})`:t.label},onClick:()=>e.onSwitch(t.id),get children(){return[I(()=>I(()=>!!t.icon)()?(()=>{var e=Ol();return F(()=>`bi ${t.icon}`,(t,n)=>{B(e,t,n)}),e})():void 0),(()=>{var n=El();return U(n,(()=>{var n=I(()=>!!e.compact);return()=>n()?t.shortLabel??t.label:t.label})()),n})(),N(Wo,{get when(){return typeof t.count==`number`},get children(){var e=Dl();return U(e,()=>t.count),e}})]}})})),U(n,(()=>{var t=I(()=>!!e.right);return()=>t()?(()=>{var t=kl();return U(t,()=>e.right),t})():void 0})(),null),F(()=>e[`aria-label`],e=>{z(r,`aria-label`,e)}),n}var jl=L(`<div><div class=ds-modal-window role=dialog aria-modal=true tabindex=-1><!><!><!>`),Ml=L(`<div class=ds-modal-header><span class=ds-modal-title>`),Nl=L(`<div class=ds-modal-body>`),Pl=L(`<div class=ds-modal-footer>`),Fl=`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`;function Il(e){return Array.from(e.querySelectorAll(Fl)).filter(e=>e.getAttribute(`aria-hidden`)!==`true`&&(e.offsetParent!==null||e.getClientRects().length>0))}var Ll=80,Rl=[],zl=e=>Rl[Rl.length-1]===e;function Bl(e){let t,n,r=Ho(),i=()=>{(!e.canClose||e.canClose())&&e.onClose?.()},a=r=>{if(!e.sheet||!zc()||!n||r.button!==0||r.target.closest(`button`))return;let a=r.clientY,o=r.timeStamp,s=r.currentTarget,c=0;s.setPointerCapture(r.pointerId),n.classList.add(`sw-dragging`);let l=e=>{c=Math.max(0,e.clientY-a),n&&(n.style.transform=c?`translateY(${c}px)`:``),t&&(t.style.opacity=c?String(Math.max(.25,1-c/320)):``)},u=e=>{s.removeEventListener(`pointermove`,l),s.removeEventListener(`pointerup`,u),s.removeEventListener(`pointercancel`,u);let r=c>24&&c/Math.max(1,e.timeStamp-o)>.6;n&&(n.classList.remove(`sw-dragging`),n.style.transform=``),t&&(t.style.opacity=``),e.type===`pointerup`&&(c>Ll||r)&&i()};s.addEventListener(`pointermove`,l),s.addEventListener(`pointerup`,u),s.addEventListener(`pointercancel`,u)};return Bo(()=>!!e.open,e=>{if(!e)return;let t=document.activeElement instanceof HTMLElement?document.activeElement:null,r={};Rl.push(r);let a=e=>{if(!zl(r))return;if(e.key===`Escape`){e.preventDefault(),i();return}if(e.key!==`Tab`||!n)return;let t=Il(n),a=t[0],o=t[t.length-1];!a||!o?(e.preventDefault(),n.focus()):n.contains(document.activeElement)?e.shiftKey&&(document.activeElement===a||document.activeElement===n)?(e.preventDefault(),o.focus()):!e.shiftKey&&document.activeElement===o&&(e.preventDefault(),a.focus()):(e.preventDefault(),(e.shiftKey?o:a).focus())},o=e=>{zl(r)&&n&&!n.contains(e.target)&&(Il(n)[0]??n).focus()};return window.addEventListener(`keydown`,a),document.addEventListener(`focusin`,o),queueMicrotask(()=>{n&&!n.contains(document.activeElement)&&(n.querySelector(`[autofocus]`)??Il(n)[0]??n).focus()}),()=>{let e=zl(r);Rl.splice(Rl.indexOf(r),1),window.removeEventListener(`keydown`,a),document.removeEventListener(`focusin`,o),e&&t?.isConnected&&t.focus()}}),I(()=>I(()=>!!e.open)()?N(qs,{get mount(){return document.body},get children(){var o=jl(),s=o.firstChild,c=s.firstChild,l=c.nextSibling,u=l.nextSibling;o._$$click=e=>{e.target===t&&i()};var d=t;typeof d==`function`||Array.isArray(d)?Es(()=>d,o):t=o;var f=n;return typeof f==`function`||Array.isArray(f)?Es(()=>f,s):n=s,U(s,(()=>{var t=I(()=>e.title!==void 0);return()=>t()?(()=>{var t=Ml(),n=t.firstChild;return t._$$pointerdown=a,z(n,`id`,r),U(n,()=>e.title),U(t,N(q,{class:`ds-modal-close`,get title(){return`${K(`close`)} (Esc)`},get icon(){return N(G,{name:`x-lg`})},onClick:i}),null),t})():void 0})(),c),U(s,(()=>{var t=I(()=>e.children!==void 0);return()=>t()?(()=>{var t=Nl();return U(t,()=>e.children),t})():void 0})(),l),U(s,(()=>{var t=I(()=>e.footer!==void 0);return()=>t()?(()=>{var t=Pl();return U(t,()=>e.footer),t})():void 0})(),u),F(()=>({e:`ds-modal-backdrop${e.floating?` ds-modal--floating`:``}${e.sheet?` ds-modal--sheet`:``}${e.class?` ${e.class}`:``}`,t:e.id,a:e.title===void 0?void 0:r,o:V(e.width?{width:`${e.width}px`}:void 0)}),({e,t,a:n,o:r},i)=>{B(o,e,i?.e),t!==i?.t&&z(o,`id`,t),n!==i?.a&&z(s,`aria-labelledby`,n),ws(s,r,i?.o)}),o}}):void 0)}R([`click`,`pointerdown`]);var Vl=L(`<div><!><div class=ds-fill><!><!></div><!>`),Hl=L(`<div class=ds-item-corner-mark>`),Ul=L(`<div class=ds-item-actions>`);function Wl(e){var t=Vl(),n=t.firstChild,r=n.nextSibling,i=r.firstChild,a=i.nextSibling,o=r.nextSibling;return t._$$keydown=t=>{e.onClick&&t.target===t.currentTarget&&(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),e.onClick())},t._$$click=()=>e.onClick?.(),U(t,(()=>{var t=I(()=>!!e.followed);return()=>t()?(()=>{var t=Hl();return F(()=>e.followedTitle,e=>{z(t,`title`,e)}),t})():void 0})(),n),U(t,()=>e.leading,r),U(r,()=>e.title,i),U(r,()=>e.body,a),U(t,(()=>{var t=I(()=>!!e.actions);return()=>t()?(()=>{var t=Ul();return t._$$click=e=>e.stopPropagation(),U(t,()=>e.actions),t})():void 0})(),o),F(()=>({e:V([`ds-item`,e.class,{selected:!!e.selected,"ds-item-read":!!e.read,"ds-item-blacklisted":!!e.blacklisted,"ds-item-followed":!!e.followed}]),t:V(e.style),a:e.onClick?`button`:void 0,o:e.onClick?0:void 0,i:Bc(e.onClick&&e.selected!==void 0?e.selected:void 0),n:V(e.fillStyle)}),({e,t:n,a:i,o:a,i:o,n:s},c)=>{B(t,e,c?.e),ws(t,n,c?.t),i!==c?.a&&z(t,`role`,i),a!==c?.o&&z(t,`tabindex`,a),o!==c?.i&&z(t,`aria-pressed`,o),ws(r,s,c?.n)}),t}R([`click`,`keydown`]);var Gl=L(`<div class=ds-settings-row><div class=ds-settings-row-label><div class=ds-label></div></div><div class=ds-settings-row-control>`),Kl=L(`<div class="ds-muted ds-settings-row-desc">`);function ql(e){var t=Gl(),n=t.firstChild,r=n.firstChild,i=n.nextSibling;return U(r,()=>e.label),U(n,(()=>{var t=I(()=>!!e.desc);return()=>t()?(()=>{var t=Kl();return U(t,()=>e.desc),t})():e.desc})(),null),U(i,()=>e.children),F(()=>({e:!!e.divider,t:!!e.stacked,a:e.title}),({e,t:n,a:i},a)=>{e!==a?.e&&t.classList.toggle(`has-divider`,e),n!==a?.t&&t.classList.toggle(`is-stacked`,n),i!==a?.a&&z(r,`title`,i)}),t}function Jl(e){return N(ql,{get label(){return e.label},get desc(){return e.desc},get divider(){return e.divider},get children(){return N(nl,{get id(){return e.id},get checked(){return e.checked},get onChange(){return e.onChange},get disabled(){return e.disabled},get title(){return e.title},get"aria-label"(){return I(()=>typeof e.label==`string`)()?e.label:void 0}})}})}var Yl=L(`<div role=status aria-live=polite><svg class=ds-yinyang-spinner viewBox="0 0 100 100"width=18 height=18 aria-hidden=true><circle cx=50 cy=50 r=46 fill=#ffffff stroke=#c62828 stroke-width=4></circle><path d="M 50 4 A 46 46 0 0 1 50 96 A 23 23 0 0 1 50 50 A 23 23 0 0 0 50 4 Z"fill=#e53935></path><circle cx=50 cy=27 r=7.5 fill=#e53935></circle><circle cx=50 cy=73 r=7.5 fill=#ffffff></circle></svg><span class=ds-loading-text>…`),Xl=L(`<div class=ds-empty-state><!><!>`),Zl=L(`<div role=alert><span class=ds-muted>`),Ql=L(`<div><span></span><!>`),$l=L(`<span class=ds-banner-actions>`),eu=L(`<div role=progressbar aria-valuemin=0 aria-valuemax=100><div class=ds-progress-fill>`),tu=L(`<div><span class="sw-progress-line-text sw-tabular">`),nu=L(`<div><div class=ds-drop-icon></div><span>`),ru=L(`<div><span class=sw-toast-msg></span><!>`),iu=L(`<span class=sw-toast-actions><!><!>`),au=L(`<div>`),ou=L(`<div role=status aria-live=polite><div class=sw-busy-card><h3 class=sw-busy-title></h3><!><!>`),su=L(`<div class=sw-busy-actions>`);function cu(e,t=140){let[n,r]=M(!1);return Bo(()=>e(),e=>{if(!e){r(!1);return}let n=setTimeout(()=>r(!0),t);return()=>clearTimeout(n)}),n}function lu(e){var t=Yl(),n=t.firstChild.nextSibling;return U(n,()=>e.message??K(`loading`),n.firstChild),F(()=>`ds-loading-screen${e.inline?` ds-loading-screen--inline`:``}`,(e,n)=>{B(t,e,n)}),t}function uu(e){var t=Xl(),n=t.firstChild,r=n.nextSibling;return U(t,(()=>{var t=I(()=>!!e.icon);return()=>t()?N(G,{get name(){return e.icon}}):void 0})(),n),U(t,()=>e.children,r),F(()=>V(e.style),(e,n)=>{ws(t,e,n)}),t}function du(e){var t=Zl();return U(t.firstChild,()=>e.message),U(t,N(q,{get icon(){return N(G,{name:`arrow-clockwise`})},get text(){return e.retryText??K(`retry`)},onClick:()=>e.onRetry()}),null),F(()=>`ds-error-row${e.class?` ${e.class}`:``}`,(e,n)=>{B(t,e,n)}),t}function fu(e){var t=Ql(),n=t.firstChild,r=n.nextSibling;return U(t,(()=>{var t=I(()=>!!e.icon);return()=>t()?N(G,{get name(){return e.icon}}):void 0})(),n),U(n,()=>e.children),U(t,(()=>{var t=I(()=>!!e.actions);return()=>t()?(()=>{var t=$l();return U(t,()=>e.actions),t})():void 0})(),r),F(()=>({e:`ds-banner${e.tone&&e.tone!==`info`?` ds-banner--${e.tone}`:``}`,t:e.tone===`error`?`alert`:`status`}),({e,t:n},r)=>{B(t,e,r?.e),n!==r?.t&&z(t,`role`,n)}),t}function pu(e){let t=()=>e.value===void 0?void 0:Math.min(100,Math.max(0,e.value*100)),n=()=>`ds-progress-track`+(t()===void 0?` ds-progress-track--indeterminate`:``)+(e.thin?` ds-progress-track--thin`:``)+(e.error?` ds-progress-track--error`:``)+(e.class?` ${e.class}`:``);var r=eu(),i=r.firstChild;return F(()=>({e:V(n()),t:V(e.style),a:e[`aria-label`],o:t()===void 0?void 0:Math.round(t()),i:V(t()===void 0?void 0:`width: ${t()}%`)}),({e,t,a:n,o:a,i:o},s)=>{B(r,e,s?.e),ws(r,t,s?.t),n!==s?.a&&z(r,`aria-label`,n),a!==s?.o&&z(r,`aria-valuenow`,a),ws(i,o,s?.i)}),r}function mu(e){var t=tu(),n=t.firstChild;return U(t,N(pu,{get value(){return e.value},get error(){return e.error},get thin(){return e.thin},get"aria-label"(){return e[`aria-label`]}}),n),U(n,()=>e.children),F(()=>`sw-progress-line${e.class?` ${e.class}`:``}`,(e,n)=>{B(t,e,n)}),t}function hu(e){var t=nu(),n=t.firstChild,r=n.nextSibling;return U(n,N(G,{get name(){return e.icon??`image`}})),U(r,()=>e.children),F(()=>({e:`ds-drop-zone${e.active?` ds-drop-active`:``}${e.class?` ${e.class}`:``}`,t:V(e.style)}),({e,t:n},r)=>{B(t,e,r?.e),ws(t,n,r?.t)}),t}function gu(e){let t=()=>e.tone===`ok`?` sw-toast--ok`:e.tone===`warn`?` sw-toast--warn`:e.tone===`error`?` sw-toast--err`:``,n=()=>e.icon??(e.tone===`error`?`exclamation-circle`:e.tone===`ok`?`check-circle`:`info-circle`);var r=ru(),i=r.firstChild,a=i.nextSibling;return U(r,N(G,{get name(){return n()}}),i),U(i,()=>e.children),U(r,(()=>{var t=I(()=>!!(e.actions||e.onDismiss));return()=>t()?(()=>{var t=iu(),n=t.firstChild,r=n.nextSibling;return U(t,()=>e.actions,n),U(t,(()=>{var t=I(()=>!!e.onDismiss);return()=>t()?N(q,{size:`icon-sm`,get icon(){return N(G,{name:`x-lg`})},get title(){return K(`dismiss`)},onClick:()=>e.onDismiss?.()}):void 0})(),r),t})():void 0})(),a),F(()=>({e:`sw-toast${t()}${e.inline?` sw-toast--inline`:``}${e.class?` ${e.class}`:``}`,t:e.tone===`error`?`alert`:`status`}),({e,t},n)=>{B(r,e,n?.e),t!==n?.t&&z(r,`role`,t)}),r}function _u(e){var t=au();return U(t,()=>e.children),F(()=>`sw-toast-stack${e.class?` ${e.class}`:``}`,(e,n)=>{B(t,e,n)}),t}function vu(e){var t=ou(),n=t.firstChild,r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return U(r,()=>e.title),U(n,N(pu,{get value(){return e.progress},get"aria-label"(){return I(()=>typeof e.title==`string`)()?e.title:K(`loading`)}}),i),U(n,(()=>{var t=I(()=>!!e.onCancel);return()=>t()?(()=>{var t=su();return U(t,N(q,{size:`sm`,get text(){return e.cancelText??K(`cancel`)},onClick:()=>e.onCancel?.()})),t})():void 0})(),a),F(()=>`sw-busy${e.inline?` sw-busy--inline`:``}${e.class?` ${e.class}`:``}`,(e,n)=>{B(t,e,n)}),t}var yu=L(`<div class=sw-menu-backdrop>`),bu=L(`<div role=menu>`),xu=L(`<button type=button><span class=sw-menu-check></span><span class=sw-menu-label>`),Su=L(`<div class=sw-menu-sep role=separator>`),Cu=L(`<span class=sw-menu-shortcut>`);function wu(e){let t,n,r=()=>{if(!t)return;let n=t.offsetWidth,r=t.offsetHeight,i=Math.max(5,window.innerWidth-n-5),a=Math.max(5,window.innerHeight-r-5);t.style.left=`${Math.min(i,Math.max(5,e.x))}px`,t.style.top=`${Math.min(a,Math.max(5,e.y))}px`};Bo(()=>[e.x,e.y,e.items.length],()=>r()),Yr(()=>{let i=document.activeElement instanceof HTMLElement?document.activeElement:null;r(),t?.querySelector(`button:not(:disabled)`)?.focus();let a=r=>{t&&r.target!==n&&!t.contains(r.target)&&e.onClose()},o=t=>{t.key===`Escape`&&(t.preventDefault(),e.onClose())};return document.addEventListener(`pointerdown`,a),document.addEventListener(`keydown`,o),()=>{document.removeEventListener(`pointerdown`,a),document.removeEventListener(`keydown`,o);let e=document.activeElement;i?.isConnected&&(!e||e===document.body||t?.contains(e))&&i.focus()}});let i=e=>{if(!t||e.ctrlKey||e.altKey||e.metaKey)return;let n=[...t.querySelectorAll(`button:not(:disabled)`)],r=n.map(e=>e.querySelector(`.sw-menu-label`)?.textContent??``),i=uc(e.key,r,n.indexOf(document.activeElement));i<0||(e.preventDefault(),n[i]?.focus())};return[(()=>{var t=yu();t._$$click=()=>e.onClose();var r=n;return typeof r==`function`||Array.isArray(r)?Es(()=>r,t):n=t,t})(),(()=>{var n=bu();n._$$keydown=i;var r=t;return typeof r==`function`||Array.isArray(r)?Es(()=>r,n):t=n,U(n,N(P,{get each(){return e.items},children:t=>[I(()=>I(()=>!!t.separator)()?Su():void 0),(()=>{var n=xu(),r=n.firstChild,i=r.nextSibling;return n._$$click=()=>{e.onClose(),t.action()},U(r,(()=>{var e=I(()=>!!t.checked);return()=>e()?N(G,{name:`check2`}):N(Wo,{get when(){return t.icon},children:e=>N(G,{get name(){return e()}})})})()),U(i,()=>t.label),U(n,(()=>{var e=I(()=>!!t.shortcut);return()=>e()?(()=>{var e=Cu();return U(e,()=>t.shortcut),e})():void 0})(),null),F(()=>({e:t.checked===void 0?`menuitem`:t.radio?`menuitemradio`:`menuitemcheckbox`,t:`sw-menu-item${t.danger?` sw-menu-item--danger`:``}`,a:t.disabled,o:t.checked===void 0?void 0:Bc(t.checked)}),({e,t,a:r,o:i},a)=>{e!==a?.e&&z(n,`role`,e),B(n,t,a?.t),r!==a?.a&&z(n,`disabled`,r),i!==a?.o&&z(n,`aria-checked`,i)}),n})()]})),F(()=>({e:`sw-menu${e.class?` ${e.class}`:``}`,t:e[`aria-label`],a:`${e.x}px`,o:`${e.y}px`}),({e,t,a:r,o:i},a)=>{B(n,e,a?.e),t!==a?.t&&z(n,`aria-label`,t),r!==a?.a&&H(n,`left`,r),i!==a?.o&&H(n,`top`,i)}),n})()]}R([`click`,`keydown`]);var Tu=L(`<section><div class=sw-fold-header><button type=button class=sw-fold-toggle><span class=sw-fold-chevron></span><span class=sw-fold-title>`),Eu=L(`<div class=sw-fold-actions>`),Du=L(`<div>`);function Ou(e){let[t,n]=M(e.defaultOpen??!0),r=()=>e.open===void 0?t():e.open,i=()=>{let t=!r();e.open===void 0&&n(t),e.onToggle?.(t)};var a=Tu(),o=a.firstChild,s=o.firstChild,c=s.firstChild,l=c.nextSibling;return s._$$click=i,U(c,N(G,{name:`chevron-down`})),U(l,()=>e.title),U(o,(()=>{var t=I(()=>!!e.actions);return()=>t()?(()=>{var t=Eu();return U(t,()=>e.actions),t})():void 0})(),null),U(a,(()=>{var t=I(()=>!!r());return()=>t()?(()=>{var t=Du();return U(t,()=>e.children),F(()=>`sw-fold-body${e.bodyClass?` ${e.bodyClass}`:``}`,(e,n)=>{B(t,e,n)}),t})():void 0})(),null),F(()=>({e:`sw-fold${e.class?` ${e.class}`:``}`,t:Bc(r())}),({e,t},n)=>{B(a,e,n?.e),t!==n?.t&&z(s,`aria-expanded`,t)}),a}R([`click`]);var ku=L(`<li role=none><div role=treeitem class=sw-tree-row><!><span class=sw-tree-label></span><!>`),Au=L(`<button type=button class=sw-tree-toggle tabindex=-1><span class=sw-tree-chevron>`),ju=L(`<span class="sw-tree-toggle sw-tree-toggle--spacer"aria-hidden=true>`),Mu=L(`<span class=sw-tree-icon>`),Nu=L(`<span class=sw-tree-meta>`),Pu=L(`<ul class=sw-tree-children role=group>`),Fu=L(`<ul role=tree>`);function Iu(e){let t=()=>!!(e.node.children&&e.node.children.length>0),n=()=>e.expandedIds.has(e.node.id),r=()=>e.selectedId===e.node.id;var i=ku(),a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=s.nextSibling;return a._$$keydown=r=>{e.node.disabled||(r.key===`Enter`||r.key===` `?(r.preventDefault(),e.onSelect?.(e.node)):(r.key===`ArrowRight`&&t()&&!n()||r.key===`ArrowLeft`&&t()&&n())&&(r.preventDefault(),e.onToggle?.(e.node.id)))},a._$$click=()=>{e.node.disabled||e.onSelect?.(e.node)},U(a,(()=>{var r=I(()=>!!t());return()=>r()?(()=>{var t=Au(),r=t.firstChild;return t._$$click=t=>{t.stopPropagation(),e.onToggle?.(e.node.id)},U(r,N(G,{name:`chevron-down`})),F(()=>({e:Bc(n()),t:n()?`Collapse ${e.node.label}`:`Expand ${e.node.label}`}),({e,t:n},r)=>{e!==r?.e&&z(t,`aria-expanded`,e),n!==r?.t&&z(t,`aria-label`,n)}),t})():(()=>{var e=ju();return U(e,N(G,{name:`chevron-down`})),e})()})(),o),U(a,(()=>{var t=I(()=>!!e.node.icon);return()=>t()?(()=>{var t=Mu();return U(t,N(G,{get name(){return e.node.icon}})),t})():void 0})(),s),U(s,()=>e.node.label),U(a,(()=>{var t=I(()=>e.node.meta!==void 0);return()=>t()?(()=>{var t=Nu();return U(t,()=>e.node.meta),t})():void 0})(),c),U(i,(()=>{var r=I(()=>!!(t()&&n()));return()=>r()?(()=>{var t=Pu();return U(t,N(P,{get each(){return e.node.children},children:t=>N(Iu,{node:t,get depth(){return e.depth+1},get selectedId(){return e.selectedId},get tabId(){return e.tabId},get expandedIds(){return e.expandedIds},get onSelect(){return e.onSelect},get onToggle(){return e.onToggle}})})),t})():void 0})(),null),F(()=>({e:!!r(),t:String(e.depth),a:e.tabId===e.node.id?0:-1,o:Bc(r()),i:t()?Bc(n()):void 0,n:e.node.disabled?`true`:void 0}),({e,t,a:n,o:r,i,n:o},s)=>{e!==s?.e&&a.classList.toggle(`is-selected`,e),t!==s?.t&&H(a,`--sw-tree-depth`,t),n!==s?.a&&z(a,`tabindex`,n),r!==s?.o&&z(a,`aria-selected`,r),i!==s?.i&&z(a,`aria-expanded`,i),o!==s?.n&&z(a,`aria-disabled`,o)}),i}function Lu(e,t){return e.flatMap(e=>[e.id,...e.children&&t.has(e.id)?Lu(e.children,t):[]])}function Ru(e){let t=Io(()=>{let t=Lu(e.nodes,e.expandedIds);return e.selectedId!==void 0&&t.includes(e.selectedId)?e.selectedId:t[0]}),n=e=>{if(e.defaultPrevented)return;let t=[...e.currentTarget.querySelectorAll(`.sw-tree-row`)],n=e.target.closest(`.sw-tree-row`),r=n?t.indexOf(n):-1;if(!n||r<0)return;let i;if(e.key===`ArrowDown`)i=t[r+1];else if(e.key===`ArrowUp`)i=t[r-1];else if(e.key===`Home`)i=t[0];else if(e.key===`End`)i=t[t.length-1];else if(e.key===`ArrowRight`&&n.getAttribute(`aria-expanded`)===`true`)i=t[r+1];else if(e.key===`ArrowLeft`)i=n.parentElement?.parentElement?.closest(`li`)?.querySelector(`.sw-tree-row`);else return;e.preventDefault(),i?.focus()};var r=Fu();return r._$$keydown=n,U(r,N(P,{get each(){return e.nodes},children:n=>N(Iu,{node:n,depth:0,get selectedId(){return e.selectedId},get tabId(){return t()},get expandedIds(){return e.expandedIds},onSelect:t=>e.onSelect?.(t),onToggle:t=>e.onToggle?.(t)})})),F(()=>({e:`sw-tree${e.class?` ${e.class}`:``}`,t:e[`aria-label`]}),({e,t},n)=>{B(r,e,n?.e),t!==n?.t&&z(r,`aria-label`,t)}),r}R([`click`,`keydown`]);function zu(e){let[t,n]=M(e.theme()),[r,i]=M(e.themePref()),[a,o]=M(e.accent()),[s,c]=M(e.density()),[l,u]=M(e.layout()),[d,f]=M(e.layoutPref()),p=e.subscribe(e=>{n(e.theme),i(e.themePref),o(e.accent),c(e.density),u(e.layout),f(e.layoutPref)});return ue()&&Ur(p),{theme:t,themePref:r,accent:a,density:s,isDark:()=>(t(),e.isDark()),layout:l,layoutPref:d,isMobile:()=>l()!==`desktop`}}var Bu=L(`<header><div class=sw-appbar-leading></div><h1 class=sw-appbar-title></h1><div class=sw-appbar-actions>`),Vu=L(`<nav>`),Hu=L(`<button type=button><span class=sw-bottom-nav-icon><!><!></span><span class=sw-bottom-nav-text>`),Uu=L(`<span class=sw-bottom-nav-badge>`);function Wu(e){let t=zu(e.sw),n=(t,n,r)=>({value:t,id:e.id?`${e.id}-${t}`:void 0,icon:N(G,{name:n}),text:e.iconsOnly?void 0:K(r),title:K(r)});return N(tl,{get id(){return e.id},get fill(){return e.fill},get"aria-label"(){return K(`layout`)},get value(){return t.layoutPref()},onChange:t=>{e.sw.setLayout(t),e.onChange?.(t)},get options(){return[n(`auto`,`display`,`layoutAuto`),n(`desktop`,`pc-display`,`layoutDesktop`),n(`mobile`,`phone`,`layoutMobile`),n(`mobile-dense`,`grid-3x3-gap`,`layoutMobileDense`)]}})}function Gu(e){var t=Bu(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling;return U(n,(()=>{var t=I(()=>!!e.onBack);return()=>t()?N(q,{class:`sw-appbar-back`,size:`sm`,get icon(){return N(G,{name:`chevron-left`})},get text(){return e.backText??K(`back`)},onClick:t=>e.onBack?.(t)}):e.leading})()),U(r,()=>e.title),U(i,()=>e.actions),F(()=>({e:`sw-appbar${e.class?` ${e.class}`:``}`,t:e.id}),({e,t:n},r)=>{B(t,e,r?.e),n!==r?.t&&z(t,`id`,n)}),t}function Ku(e){var t=Vu();return U(t,N(P,{get each(){return e.items},children:t=>(()=>{var n=Hu(),r=n.firstChild,i=r.firstChild,a=i.nextSibling,o=r.nextSibling;return n._$$click=()=>e.onChange?.(t.value),U(r,()=>t.icon,i),U(r,(()=>{var e=I(()=>t.badge!==void 0&&t.badge!==0&&t.badge!==``);return()=>e()?(()=>{var e=Uu();return U(e,()=>t.badge),e})():void 0})(),a),U(o,()=>t.text),F(()=>({e:t.id,t:`sw-bottom-nav-item${e.value===t.value?` active`:``}`,a:e.value===t.value?`page`:void 0,o:t.disabled}),({e,t,a:r,o:i},a)=>{e!==a?.e&&z(n,`id`,e),B(n,t,a?.t),r!==a?.a&&z(n,`aria-current`,r),i!==a?.o&&z(n,`disabled`,i)}),n})()})),F(()=>({e:`sw-bottom-nav${e.class?` ${e.class}`:``}`,t:e.id,a:e[`aria-label`]}),({e,t:n,a:r},i)=>{B(t,e,i?.e),n!==i?.t&&z(t,`id`,n),r!==i?.a&&z(t,`aria-label`,r)}),t}R([`click`]);var qu=L(`<div role=listbox tabindex=0><!><!>`),Ju=L(`<div class=sw-list-empty>`),Yu=L(`<div class=sw-list-item role=option><span class=sw-list-label></span><!>`),Xu=L(`<span class=sw-list-index>`),Zu=L(`<span class=sw-list-meta>`);function Qu(e){let t,n=Ho(),r=()=>e.items.findIndex(t=>t.value===e.value),i=e=>`${n}-${e}`;Bo(()=>[r(),e.items.length],([e])=>{t&&e>=0&&$u(t,t.querySelectorAll(`.sw-list-item`)[e])});let a=n=>{if(n.ctrlKey||n.altKey||n.metaKey||!t)return;let i=r();if(n.key===`Enter`){let t=e.items[i];if(!t||t.disabled||!e.onActivate)return;n.preventDefault(),e.onActivate(t.value);return}let a=t.querySelector(`.sw-list-item`),o=Math.max(1,Math.floor(t.clientHeight/(a?.offsetHeight||1))-1),s=dc(n.key,e.items,i,o);s!==void 0&&(n.preventDefault(),s>=0&&s!==i&&e.onSelect(e.items[s].value))};var o=qu(),s=o.firstChild,c=s.nextSibling;return o._$$keydown=a,Es(()=>e=>t=e,o),U(o,(()=>{var t=I(()=>e.items.length===0&&e.empty!==void 0);return()=>t()?(()=>{var t=Ju();return U(t,()=>e.empty),t})():void 0})(),s),U(o,N(P,{get each(){return e.items},children:(t,n)=>(()=>{var r=Yu(),a=r.firstChild,o=a.nextSibling;return r._$$contextmenu=n=>!t.disabled&&e.onContextMenu?.(t.value,n),r._$$dblclick=()=>!t.disabled&&e.onActivate?.(t.value),r._$$click=()=>!t.disabled&&t.value!==e.value&&e.onSelect(t.value),U(r,(()=>{var e=I(()=>t.index!==void 0);return()=>e()?(()=>{var e=Xu();return U(e,()=>t.index),e})():void 0})(),a),U(a,()=>t.label),U(r,(()=>{var e=I(()=>t.meta!==void 0);return()=>e()?(()=>{var e=Zu();return U(e,()=>t.meta),e})():void 0})(),o),F(()=>({e:i(n()),t:t.value===e.value,a:!!t.dim,o:Bc(t.value===e.value),i:t.disabled?`true`:void 0}),({e,t,a:n,o:i,i:a},o)=>{e!==o?.e&&z(r,`id`,e),t!==o?.t&&r.classList.toggle(`is-selected`,t),n!==o?.a&&r.classList.toggle(`is-dim`,n),i!==o?.o&&z(r,`aria-selected`,i),a!==o?.i&&z(r,`aria-disabled`,a)}),r})()}),c),F(()=>({e:e.id,t:V([`sw-list`,e.class,{"sw-list--plain":!!e.plain}]),a:V(e.style),o:e[`aria-label`],i:r()>=0?i(r()):void 0}),({e,t,a:n,o:r,i},a)=>{e!==a?.e&&z(o,`id`,e),B(o,t,a?.t),ws(o,n,a?.a),r!==a?.o&&z(o,`aria-label`,r),i!==a?.i&&z(o,`aria-activedescendant`,i)}),o}function $u(e,t){if(!t)return;let n=t.offsetTop,r=n+t.offsetHeight;n<e.scrollTop?e.scrollTop=n:r>e.scrollTop+e.clientHeight&&(e.scrollTop=r-e.clientHeight)}R([`keydown`,`click`,`dblclick`,`contextmenu`]);var ed=L(`<div><label class=sw-field-label></label><!><!><!>`),td=L(`<output class=sw-field-value>`),nd=L(`<span class=sw-field-hint>`);function rd(e){var t=ed(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling;return U(n,()=>e.label),U(t,()=>e.children,r),U(t,(()=>{var t=I(()=>e.value!==void 0);return()=>t()?(()=>{var t=td();return U(t,()=>e.value),F(()=>e.for,e=>{z(t,`for`,e)}),t})():void 0})(),i),U(t,(()=>{var t=I(()=>e.hint!==void 0);return()=>t()?(()=>{var t=nd();return U(t,()=>e.hint),t})():void 0})(),a),F(()=>({e:V([`sw-field`,e.class,{"sw-field--inline":!!e.inline}]),t:e.title,a:e.for}),({e,t:r,a:i},a)=>{B(t,e,a?.e),r!==a?.t&&z(t,`title`,r),i!==a?.a&&z(n,`for`,i)}),t}var id=L(`<div>`);function ad(e){var t=id();return U(t,()=>e.children),F(()=>({e:V([`sw-inspector`,e.class]),t:V(e.style)}),({e,t:n},r)=>{B(t,e,r?.e),ws(t,n,r?.t)}),t}var od=L(`<div><span class=sw-path-text></span><!><!>`);function sd(e){var t=od(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling;return U(n,(()=>{var t=I(()=>!!e.path);return()=>t()?e.text??e.path:e.placeholder})()),U(t,N(q,{size:`xs`,get text(){return e.browseText??K(`browse`)},get disabled(){return e.disabled},onClick:()=>e.onBrowse()}),r),U(t,()=>e.actions,i),F(()=>({e:V([`sw-path`,e.class]),t:!e.path,a:e.path||void 0}),({e,t:r,a:i},a)=>{B(t,e,a?.e),r!==a?.t&&n.classList.toggle(`ds-muted`,r),i!==a?.a&&z(n,`title`,i)}),t}var cd=L(`<dl>`),ld=L(`<dt>`),ud=L(`<dd>`);function dd(e){var t=cd();return U(t,N(P,{get each(){return e.items},children:([e,t])=>[(()=>{var t=ld();return U(t,e),t})(),(()=>{var e=ud();return U(e,t),e})()]})),F(()=>({e:V([`sw-facts`,e.class]),t:e[`aria-label`]}),({e,t:n},r)=>{B(t,e,r?.e),n!==r?.t&&z(t,`aria-label`,n)}),t}var fd=L(`<kbd><!><!>`),pd=L(`<button type=button class=sw-kbd-remove>`);function md(e){var t=fd(),n=t.firstChild,r=n.nextSibling;return U(t,()=>e.keys,n),U(t,(()=>{var t=I(()=>!!e.onRemove);return()=>t()?(()=>{var t=pd();return t._$$click=()=>e.onRemove?.(),U(t,N(G,{name:`x-lg`})),F(()=>`${K(`delete`)} ${e.keys}`,e=>{z(t,`aria-label`,e)}),t})():void 0})(),r),F(()=>({e:V([`sw-kbd`,e.class,{"sw-kbd--conflict":!!e.conflict}]),t:e.title}),({e,t:n},r)=>{B(t,e,r?.e),n!==r?.t&&z(t,`title`,n)}),t}R([`click`]);var hd=()=>decodeURIComponent(location.hash.replace(/^#\/?/,``).split(/[?#]/)[0]??``),[gd,_d]=M(hd());window.addEventListener(`hashchange`,()=>_d(hd()));function vd(e){return e?`#/${e}`:`#/`}function yd(e){location.hash=vd(e)}var bd=L(`<div><pre><code>`),xd=L(`<p class=site-p>`),Sd=L(`<div class=site-demo>`),Cd=L(`<div><table class=site-table><thead><tr></tr></thead><tbody>`),wd=L(`<th scope=col>`),Td=L(`<tr>`),Ed=L(`<td>`),Dd=L(`<span class="ds-muted site-none">–`),Od=L(`<span class=site-props-title>`),kd=L(`<code>`),Ad=L(`<code class=site-type>`),jd=[{id:`start`,label:`Getting started`},{id:`foundations`,label:`Foundations`},{id:`controls`,label:`Controls`},{id:`containers`,label:`Containers`},{id:`feedback`,label:`Feedback`},{id:`mobile`,label:`Mobile layout`},{id:`pro`,label:`Editor layer (pro)`},{id:`vanilla`,label:`Without a framework`}];function Md(e){let[t,n]=M(!1),r,i=()=>{navigator.clipboard?.writeText(e.code).then(()=>{clearTimeout(r),n(!0),r=setTimeout(()=>n(!1),1500)})};var a=bd();return U(a.firstChild.firstChild,()=>e.code),U(a,N(q,{class:`site-code-copy`,size:`xs`,get icon(){return N(G,{get name(){return t()?`check-lg`:`clipboard`}})},get text(){return t()?`Copied`:`Copy`},title:`Copy the code`,onClick:i}),null),F(()=>`site-code${e.class?` ${e.class}`:``}`,(e,t)=>{B(a,e,t)}),a}function J(e){let[t,n]=M(!W.isMobile());return N(cl,{class:`site-example`,get title(){return e.title},get actions(){return N(q,{size:`xs`,get icon(){return N(G,{name:`code-slash`})},text:`Code`,get active(){return t()},get"aria-pressed"(){return t()},get title(){return t()?`Hide the code`:`Show the code`},onClick:()=>n(!t())})},get children(){return[N(Wo,{get when(){return e.desc},get children(){var t=xd();return U(t,()=>e.desc),t}}),(()=>{var t=Sd();return U(t,()=>e.children),t})(),N(Wo,{get when(){return t()},get children(){return N(Md,{get code(){return e.code}})}})]}})}function Nd(e){var t=Cd(),n=t.firstChild,r=n.firstChild,i=r.firstChild,a=r.nextSibling;return U(i,N(P,{get each(){return e.headers},children:e=>(()=>{var t=wd();return U(t,e),t})()})),U(a,N(P,{get each(){return e.rows},children:t=>(()=>{var n=Td();return U(n,N(P,{each:t,children:(t,n)=>(()=>{var r=Ed();return U(r,t),F(()=>e.headers[n()],e=>{z(r,`data-label`,e)}),r})()})),n})()})),F(()=>({e:`site-table-wrap${e.class?` ${e.class}`:``}`,t:e[`aria-label`]}),({e,t:r},i)=>{B(t,e,i?.e),r!==i?.t&&z(n,`aria-label`,r)}),t}var Pd=()=>Dd();function Y(e){return N(cl,{class:`site-props`,get title(){var t=Od();return U(t,()=>e.title),t},get children(){return N(Nd,{class:`site-table--props`,get"aria-label"(){return e.title},headers:[`Prop`,`Type`,`Default`,`Description`],get rows(){return e.rows.map(([e,t,n,r])=>[(()=>{var t=kd();return U(t,e),t})(),t?(()=>{var e=Ad();return U(e,t),e})():Pd(),n?(()=>{var e=kd();return U(e,n),e})():Pd(),r||Pd()])}})}})}function X(e){return N(cl,{class:`site-props`,get title(){return e.title??`CSS classes`},get children(){return N(Nd,{get"aria-label"(){return e.title??`CSS classes`},headers:[`Class`,`What it is`],get rows(){return e.rows.map(([e,t])=>[(()=>{var t=kd();return U(t,e),t})(),t])}})}})}function Z(e){var t=xd();return U(t,()=>e.children),t}function Fd(e){let t=new Map;for(let n of e.matchAll(/^[ \t]*\/\/ #region ([\w-]+)[^\n]*\n([\s\S]*?)^[ \t]*\/\/ #endregion/gm))t.set(n[1],Id(n[2]));return e=>{let n=t.get(e);if(n===void 0)throw Error(`No #region ${e} in the page source`);return n}}function Id(e){let t=e.replace(/\s+$/,``).split(`
`),n=t.filter(e=>e.trim()).map(e=>/^[ \t]*/.exec(e)[0].length),r=n.length?Math.min(...n):0;return t.map(e=>e.slice(r)).join(`
`)}var Ld=`import { createSignal, For } from "solid-js";
import { Button, FactList, Fold, GroupBox, Icon, IconText, InputField, Inspector, ListBox, ListItem, Modal, NumericUpDown, PathField, SegmentedSwitch, Select, SettingsRow, SettingsToggleRow, SubTabs, TreeView, type ListBoxItem, type TreeNode } from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./containers.tsx?raw";

const code = regions(source);

// #region list-box
const SAMPLES: ListBoxItem[] = [
  { value: "1", index: "01", label: "Kick", meta: "0:00.4" },
  { value: "2", index: "02", label: "Snare", meta: "0:00.6" },
  { value: "3", index: "03", label: "(empty)", dim: true },
  { value: "4", index: "04", label: "Hi-hat, closed", meta: "0:00.1" },
  { value: "5", index: "05", label: "Bass, fingered, sustained", meta: "0:02.8" },
  { value: "6", index: "06", label: "Missing file", disabled: true },
  { value: "7", index: "07", label: "Strings", meta: "0:05.0" },
  { value: "8", index: "08", label: "Pad", meta: "0:07.3" },
];

function ListBoxDemo() {
  const [sample, setSample] = createSignal<string | null>("2");
  const [played, setPlayed] = createSignal("–");
  return (
    <div class="site-col">
      <ListBox items={SAMPLES} value={sample()} onSelect={setSample} onActivate={setPlayed} aria-label="Samples" style={{ height: "124px" }} />
      <span class="ds-muted">
        Selected: {sample()}, played: {played()}
      </span>
    </div>
  );
}
// #endregion

// #region inspector
function InspectorDemo() {
  const [format, setFormat] = createSignal("wav");
  const [target, setTarget] = createSignal<"next" | "custom">("custom");
  const [folder, setFolder] = createSignal("/music/stems/2026");
  const [gain, setGain] = createSignal(0);
  return (
    <div class="site-frame">
      <Inspector>
        <GroupBox title={<IconText icon={<Icon name="file-earmark-music" />}>Output</IconText>}>
          <SettingsRow label="Folder" title="Next to each input, or one folder of your choice.">
            <SegmentedSwitch
              fill
              value={target()}
              options={[
                { value: "next", text: "Next to input" },
                { value: "custom", text: "Custom" },
              ]}
              onChange={setTarget}
              aria-label="Output folder"
            />
          </SettingsRow>
          <PathField
            path={target() === "custom" ? folder() : null}
            placeholder="Next to each input"
            disabled={target() !== "custom"}
            onBrowse={() => setFolder(folder() === "/music/stems/2026" ? "/music/a much longer folder name/stems/2026" : "/music/stems/2026")}
          />
          <SettingsRow label="Format">
            <Select
              value={format()}
              options={[
                { value: "wav", label: "WAV, 24-bit" },
                { value: "flac", label: "FLAC" },
              ]}
              onChange={setFormat}
              aria-label="Format"
            />
          </SettingsRow>
        </GroupBox>
        <GroupBox title={<IconText icon={<Icon name="sliders" />}>Level</IconText>}>
          <SettingsRow label="Gain" title="In decibels, before the limiter.">
            <NumericUpDown value={gain()} min={-24} max={24} onChange={setGain} aria-label="Gain" />
          </SettingsRow>
          <SettingsToggleRow label="Normalize" checked onChange={() => {}} />
        </GroupBox>
      </Inspector>
    </div>
  );
}
// #endregion

// #region facts
function Facts() {
  return (
    <FactList
      aria-label="Clip"
      items={[
        ["Source", "vocals_take_3.wav"],
        ["Length", "3:41, 48 kHz"],
        ["Folder", <code>/music/stems/2026</code>],
      ]}
    />
  );
}
// #endregion

// #region table
function TableDemo() {
  return (
    <div class="sw-table-wrap">
      <table class="sw-table sw-table--fill" aria-label="Channels">
        <thead>
          <tr>
            <th scope="col">Channel</th>
            <th scope="col">Name</th>
            <th scope="col">Colour</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">1</th>
            <td>Drums</td>
            <td>
              <input type="color" class="sw-color" value="#0078d4" aria-label="Colour of channel 1" />
            </td>
          </tr>
          <tr>
            <th scope="row">2</th>
            <td>Bass</td>
            <td>
              <input type="color" class="sw-color" value="#107c10" aria-label="Colour of channel 2" />
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
// #endregion

// #region fold-demo
function FoldDemo() {
  return (
    <div class="site-col">
      <Fold title="Clip" defaultOpen actions={<Button size="xs" text="Reset" />}>
        <SettingsToggleRow label="Reverse playback" checked={false} onChange={() => {}} />
      </Fold>
      <Fold title="Pitch & Formant" defaultOpen={false}>
        <span class="ds-muted">Collapsed by default.</span>
      </Fold>
    </div>
  );
}
// #endregion

// #region tree-demo
const TREE_NODES: TreeNode[] = [
  {
    id: "vocals",
    label: "Vocals",
    icon: "folder2",
    meta: "2",
    children: [
      { id: "lead", label: "Lead take 1", icon: "file-earmark-music", meta: "04.2s" },
      { id: "harm", label: "Harmony", icon: "file-earmark-music", meta: "03.8s" },
    ],
  },
  { id: "kick", label: "Kick.wav", icon: "file-earmark-music", meta: "00.4s" },
];

function TreeDemo() {
  const [selected, setSelected] = createSignal("lead");
  const [expanded, setExpanded] = createSignal(new Set(["vocals"]));
  const toggle = (id: string) => {
    const next = new Set(expanded());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setExpanded(next);
  };
  return <TreeView nodes={TREE_NODES} selectedId={selected()} expandedIds={expanded()} onSelect={(n) => setSelected(n.id)} onToggle={toggle} aria-label="Library" />;
}
// #endregion

// #region groupbox-basic
function GroupBoxBasic() {
  return (
    <GroupBox title={<IconText icon={<Icon name="folder2" />}>Library</IconText>}>
      <p class="site-p">A bordered box with its title on the top edge, the WinForms way. SoulWindow uses these instead of cards.</p>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-actions
function GroupBoxActions() {
  const [count, setCount] = createSignal(0);
  return (
    <GroupBox
      title={<IconText icon={<Icon name="download" />}>Downloads with a very long title that gets cut before the buttons</IconText>}
      actions={
        <>
          <Button size="xs" text="Clear" onClick={() => setCount(0)} />
          <Button size="xs" variant="primary" text="Add" onClick={() => setCount(count() + 1)} />
        </>
      }
    >
      <span class="ds-muted">{count()} downloads</span>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-flush
function GroupBoxFlush() {
  const [opened, setOpened] = createSignal("nothing yet");
  return (
    <GroupBox flush title={<IconText icon={<Icon name="collection" />}>Library ({opened()})</IconText>}>
      <For each={["Reading", "Finished", "On hold"]}>
        {(shelf) => (
          <ListItem
            title={<div class="ds-item-title">{shelf}</div>}
            body={<div class="ds-item-meta">Updated today</div>}
            actions={<Icon name="chevron-right" />}
            onClick={() => setOpened(shelf)}
          />
        )}
      </For>
    </GroupBox>
  );
}
// #endregion

// #region groupbox-collapsible
function GroupBoxCollapsible() {
  const [collapsed, setCollapsed] = createSignal(false);
  return (
    <GroupBox title="Advanced" collapsible collapsed={collapsed()} onToggle={() => setCollapsed(!collapsed())}>
      <SettingsToggleRow label="Prefetch next chapter" checked={true} onChange={() => {}} />
    </GroupBox>
  );
}
// #endregion

// #region subtabs-basic
function SubTabsBasic() {
  const [tab, setTab] = createSignal<"all" | "reading" | "done" | "dropped">("all");
  const [view, setView] = createSignal<"grid" | "list">("grid");
  return (
    <SubTabs
      aria-label="Shelves"
      tabs={[
        { id: "all", label: "All", icon: "bi-collection", count: 128 },
        { id: "reading", label: "Reading", icon: "bi-book", count: 7 },
        { id: "done", label: "Finished", icon: "bi-check2-all", count: 42 },
        { id: "dropped", label: "Dropped", icon: "bi-x-circle" },
      ]}
      activeTab={tab()}
      onSwitch={setTab}
      right={
        <SegmentedSwitch
          aria-label="View"
          value={view()}
          onChange={setView}
          options={[
            { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
            { value: "list", icon: <Icon name="list" />, title: "List" },
          ]}
        />
      }
    />
  );
}
// #endregion

// #region subtabs-compact
function SubTabsCompact() {
  const [tab, setTab] = createSignal("history");
  return (
    <SubTabs
      compact
      tabs={[
        { id: "history", label: "Reading history", shortLabel: "History", count: 31 },
        { id: "bookmarks", label: "Bookmarked chapters", shortLabel: "Bookmarks", count: 4 },
        { id: "notes", label: "Notes and highlights", shortLabel: "Notes" },
      ]}
      activeTab={tab()}
      onSwitch={setTab}
    />
  );
}
// #endregion

// #region listitem-basic
function ListItemBasic() {
  const [selected, setSelected] = createSignal(1);
  const rows = ["Chapter 12: The rain", "Chapter 11: Paper cranes", "Chapter 10: Lanterns"];
  return (
    <div class="site-col">
      <For each={rows}>
        {(title, i) => (
          <ListItem
            selected={selected() === i()}
            leading={<div class="site-cover" />}
            title={<div class="ds-item-title">{title}</div>}
            body={<div class="ds-item-meta">24 pages · added {i() + 2} days ago</div>}
            actions={
              <>
                <Button icon={<Icon name="bookmark" />} title="Bookmark" />
                <Button icon={<Icon name="download" />} text="Get" />
              </>
            }
            onClick={() => setSelected(i())}
          />
        )}
      </For>
    </div>
  );
}
// #endregion

// #region listitem-states
function ListItemStates() {
  return (
    <div class="site-col">
      <ListItem
        followed
        followedTitle="Followed"
        title={<div class="ds-item-title">Followed series</div>}
        body={
          <div class="site-row">
            <span class="tag-pill tag-character">character</span>
            <span class="tag-pill tag-artist">artist</span>
            <span class="tag-pill tag-status">ongoing</span>
          </div>
        }
      />
      <ListItem read title={<div class="ds-item-title">Read chapter</div>} body={<div class="ds-item-meta">Read 2 days ago</div>} />
      <ListItem blacklisted title={<div class="ds-item-title">Hidden by a blacklisted tag</div>} />
    </div>
  );
}
// #endregion

// #region settings-rows
function SettingsRows() {
  const [reader, setReader] = createSignal(true);
  const [dir, setDir] = createSignal("rtl");
  return (
    <>
      <SettingsToggleRow label="Open chapters in the reader" desc="Otherwise they open in the browser." checked={reader()} onChange={setReader} />
      <SettingsRow label="Reading direction" desc="Right to left for manga." divider>
        <SegmentedSwitch
          aria-label="Reading direction"
          value={dir()}
          onChange={setDir}
          options={[
            { value: "ltr", text: "LTR" },
            { value: "rtl", text: "RTL" },
            { value: "ttb", text: "Vertical" },
          ]}
        />
      </SettingsRow>
      <SettingsRow label="Download folder" desc="Where finished chapters are saved." divider stacked>
        <InputField value="~/Manga" noClear />
      </SettingsRow>
    </>
  );
}
// #endregion

// #region modal-basic
function ModalBasic() {
  const [open, setOpen] = createSignal(false);
  const [name, setName] = createSignal("Untitled");
  return (
    <>
      <Button variant="primary" text="Rename…" onClick={() => setOpen(true)} />
      <span class="ds-muted">Name: {name()}</span>
      <Modal
        open={open()}
        title={<IconText icon={<Icon name="pencil" />}>Rename</IconText>}
        width={380}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setOpen(false)} />
            <Button variant="primary" text="OK" onClick={() => setOpen(false)} />
          </>
        }
      >
        <SettingsRow label="Name" stacked>
          <InputField value={name()} onInput={setName} autofocus />
        </SettingsRow>
      </Modal>
    </>
  );
}
// #endregion

// #region modal-canclose
function ModalCanClose() {
  const [open, setOpen] = createSignal(false);
  const [dirty, setDirty] = createSignal(true);
  return (
    <>
      <Button text="Open editor" onClick={() => setOpen(true)} />
      <Modal
        open={open()}
        title="Unsaved changes"
        width={380}
        canClose={() => !dirty()}
        onClose={() => setOpen(false)}
        footer={<Button variant="primary" text="Save" onClick={() => setDirty(false)} />}
      >
        <SettingsToggleRow label="Has unsaved changes" desc="While on, Escape, the backdrop and × do nothing." checked={dirty()} onChange={setDirty} />
      </Modal>
    </>
  );
}
// #endregion

// #region modal-kinds
function ModalKinds() {
  const [kind, setKind] = createSignal<"floating" | "sheet" | null>(null);
  return (
    <>
      <Button text="Floating prompt" onClick={() => setKind("floating")} />
      <Button text="Bottom sheet" onClick={() => setKind("sheet")} />
      <Modal
        floating
        open={kind() === "floating"}
        title="Delete 3 chapters?"
        width={320}
        onClose={() => setKind(null)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setKind(null)} />
            <Button variant="danger" text="Delete" onClick={() => setKind(null)} />
          </>
        }
      >
        <p class="site-p">Stays a small centred window on phones too.</p>
      </Modal>
      <Modal sheet open={kind() === "sheet"} title="Chapter 12" width={360} onClose={() => setKind(null)}>
        <p class="site-p">On a phone this slides up from the bottom, sized to its content. Pull the header down to close it.</p>
      </Modal>
    </>
  );
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "group-box",
    title: "GroupBox",
    group: "containers",
    icon: "bounding-box",
    summary: "WinForms fieldset container with a top-edge title, optional header actions, and collapsible body. Turns into a clean grouped section on mobile.",
    imports: \`import { GroupBox, IconText, Icon } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Group box" code={code("groupbox-basic")}>
          <GroupBoxBasic />
        </Example>
        <Example title="With actions" desc="Small buttons sit on the right of the top edge. The title shrinks so it never runs under them." code={code("groupbox-actions")}>
          <GroupBoxActions />
        </Example>
        <Example title="Grouped list" desc="flush runs ListItem and SettingsRow children edge to edge, split by hairlines: the usual phone settings or library list." code={code("groupbox-flush")}>
          <GroupBoxFlush />
        </Example>
        <Example title="Collapsible" desc="Click the title or the chevron." code={code("groupbox-collapsible")}>
          <GroupBoxCollapsible />
        </Example>
        <PropsTable
          title="GroupBoxProps"
          rows={[
            ["title", "JSX.Element", "", <>Usually <code>{"<IconText icon={…}>Title</IconText>"}</code>.</>],
            ["actions", "JSX.Element", "", "Buttons on the top edge; use size xs."],
            ["flush", "boolean", "false", "Rows run edge to edge with hairlines between them: a grouped list."],
            ["collapsible", "boolean", "false", "Adds the chevron and makes the title clickable."],
            ["collapsed", "boolean", "false", "Controlled by the app."],
            ["onToggle", "() => void", "", "Title or chevron clicked."],
            ["class / bodyClass / id", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["group-box (.collapsed, .group-box--has-actions, .group-box--flush)", "The box."],
            ["group-box-title, group-box-actions, group-box-body", "Its parts."],
            ["ds-drop-active", "On the box while files are dragged over it."],
          ]}
        />
      </>
    ),
  },
  {
    id: "sub-tabs",
    title: "SubTabs",
    group: "containers",
    icon: "segmented-nav",
    summary: "Tab strip with optional item counts and a right-aligned toolbar slot. Scrolls horizontally when tabs overflow.",
    imports: \`import { SubTabs } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Tabs with counts and a right slot" code={code("subtabs-basic")}>
          <SubTabsBasic />
        </Example>
        <Example title="Compact labels" desc="compact swaps in each tab's shortLabel. When the row overflows, the mouse wheel scrolls it and the mouse can drag it." code={code("subtabs-compact")}>
          <SubTabsCompact />
        </Example>
        <PropsTable
          title="SubTabsProps<T>"
          rows={[
            ["tabs", "SubTab<T>[]", "", "{ id, label, shortLabel?, icon? (a bi-* class), count? }"],
            ["activeTab", "T", "", ""],
            ["onSwitch", "(id: T) => void", "", ""],
            ["compact", "boolean", "false", "Use shortLabel."],
            ["right", "JSX.Element", "", "Search, view switch…"],
            ["aria-label", "string", "", "Name of the tab list."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-subtabs, ds-subtabs-left, ds-subtabs-right", "The row and its two sides."],
            ["ds-subtab (.active), ds-subtab-count", 'Each tab (role="tab") and its count.'],
          ]}
        />
      </>
    ),
  },
  {
    id: "list-item",
    title: "ListItem",
    group: "containers",
    icon: "list-ul",
    summary: "Structured list row with leading media, title/meta body, trailing actions, and selected, read, followed, or blacklisted states.",
    imports: \`import { ListItem } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Rows" desc="Rows with onClick are buttons for the keyboard (Enter or Space). Clicks on the actions do not reach the row." code={code("listitem-basic")}>
          <ListItemBasic />
        </Example>
        <Example title="States" code={code("listitem-states")}>
          <ListItemStates />
        </Example>
        <PropsTable
          title="ListItemProps"
          rows={[
            ["title / body", "JSX.Element", "", <>In the fill column; use <code>ds-item-title</code> and <code>ds-item-meta</code>.</>],
            ["leading", "JSX.Element", "", "Cover, icon or avatar on the left."],
            ["actions", "JSX.Element", "", "Buttons at the end. In touch layouts they become square targets."],
            ["onClick", "() => void", "", "Makes the row a button."],
            ["selected", "boolean", "false", ""],
            ["read", "boolean", "false", "Dimmed, accent bar on the left."],
            ["followed / followedTitle", "boolean / string", "", "Accent corner mark and its tooltip."],
            ["blacklisted", "boolean", "false", ""],
            ["class / style / fillStyle", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-item (.selected, .ds-item-read, .ds-item-followed, .ds-item-blacklisted)", "The row."],
            ["ds-fill, ds-item-actions, ds-item-corner-mark", "Its parts."],
            ["ds-item-title, ds-item-meta", "Title and secondary line."],
          ]}
        />
      </>
    ),
  },
  {
    id: "settings-row",
    title: "SettingsRow",
    group: "containers",
    icon: "sliders",
    summary: "Two-column settings row with label and description on the left and a control on the right. Stacks automatically on mobile.",
    imports: \`import { SettingsRow, SettingsToggleRow } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Settings rows" desc="Rows stack (control under the label) in touch density and on phones." code={code("settings-rows")}>
          <SettingsRows />
        </Example>
        <PropsTable
          title="SettingsRowProps"
          rows={[
            ["label", "JSX.Element", "", ""],
            ["desc", "JSX.Element", "", "Muted line under the label."],
            ["title", "string", "", "Tooltip of the label."],
            ["divider", "boolean", "false", "Line above the row; leave it off the first row of a group."],
            ["stacked", "boolean", "false", "Control on its own line under the label."],
            ["children", "JSX.Element", "", "The control."],
          ]}
        />
        <PropsTable
          title="SettingsToggleRowProps"
          rows={[
            ["label / desc / divider", "", "", "As SettingsRow."],
            ["checked", "boolean", "", ""],
            ["onChange", "(next: boolean) => void", "", ""],
            ["disabled / title / id", "", "", "Passed to the Switch."],
          ]}
        />
        <ClassTable rows={[["ds-settings-row (.has-divider, .is-stacked)", "The row; parts are ds-settings-row-label and ds-settings-row-control."]]} />
      </>
    ),
  },
  {
    id: "inspector",
    title: "Inspector and PathField",
    group: "containers",
    icon: "layout-sidebar-inset-reverse",
    summary: "A dense property panel: group boxes in as many columns as fit, settings rows on one line, and a file or folder path with its Browse button.",
    imports: \`import { Inspector, PathField } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Inspector" desc="It fills its flex parent and scrolls. On phones the rows stack as usual." code={code("inspector")}>
          <InspectorDemo />
        </Example>
        <PropsTable title="InspectorProps" rows={[["children", "JSX.Element", "", "Group boxes with SettingsRow, SettingsToggleRow and PathField in them."], ["class / style", "", "", ""]]} />
        <PropsTable
          title="PathFieldProps"
          rows={[
            ["path", "string | null", "", "Full path; also the tooltip."],
            ["text", "string", "path", "Shown in place of the path, e.g. only the file name."],
            ["placeholder", "string", "", "Muted text while there is no path."],
            ["onBrowse", "() => void", "", "Opens the app's file or folder dialog."],
            ["browseText", "string", '"Browse…"', "Label browse in setLabels()."],
            ["disabled", "boolean", "false", ""],
            ["actions", "JSX.Element", "", "More buttons."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-inspector", "The panel; works on any element around .group-box and .ds-settings-row."],
            ["sw-path, sw-path-text", "The path line."],
          ]}
        />
      </>
    ),
  },
  {
    id: "fact-list",
    title: "FactList",
    group: "containers",
    icon: "card-list",
    summary: "Names and values in two columns: the details of a file, a selection or a result.",
    imports: \`import { FactList } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Fact list" code={code("facts")}>
          <Facts />
        </Example>
        <PropsTable title="FactListProps" rows={[["items", "[name: string, value: JSX.Element][]", "", ""], ["class / aria-label", "string", "", ""]]} />
        <ClassTable rows={[["sw-facts", "On a <dl>: names in the first column, values in the second. factList() in soulwindow/vanilla makes one."]]} />
      </>
    ),
  },
  {
    id: "modal",
    title: "Modal",
    group: "containers",
    icon: "window-stack",
    summary: "Accessible dialog portal with focus trapping, Escape/backdrop dismissal, and automatic full-screen or bottom-sheet presentation on mobile.",
    imports: \`import { Modal } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Dialog" code={code("modal-basic")}>
          <div class="site-row">
            <ModalBasic />
          </div>
        </Example>
        <Example title="Guarding unsaved changes" desc="canClose returning false keeps the dialog open." code={code("modal-canclose")}>
          <div class="site-row">
            <ModalCanClose />
          </div>
        </Example>
        <Example
          title="Floating prompt and bottom sheet"
          desc="On phones (touch density or a mobile layout) a dialog fills the screen. floating keeps small prompts centred; sheet slides up from the bottom instead. Switch the layout to Mobile to see the difference."
          code={code("modal-kinds")}
        >
          <div class="site-row">
            <ModalKinds />
          </div>
        </Example>
        <PropsTable
          title="ModalProps"
          rows={[
            ["open", "boolean", "", ""],
            ["onClose", "() => void", "", "Escape, the backdrop or ×."],
            ["title", "JSX.Element", "", "Header; leave out for no header."],
            ["footer", "JSX.Element", "", "Buttons, right-aligned (full width on phones)."],
            ["width", "number", "", "Window width in px on desktop."],
            ["canClose", "() => boolean", "", "Return false to keep it open."],
            ["floating", "boolean", "false", "Stay a centred window on phones."],
            ["sheet", "boolean", "false", "Bottom sheet on phones, pull down to close; centred on desktop."],
            ["id / class", "string", "", "On the backdrop."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-modal-backdrop (.ds-modal--floating, .ds-modal--sheet)", "The backdrop."],
            ["ds-modal-window, ds-modal-header, ds-modal-title, ds-modal-body, ds-modal-footer", "The window and its parts."],
          ]}
        />
        <P>Use Modal for every dialog rather than a custom one, so focus, Escape and the phone sheet behave the same everywhere.</P>
      </>
    ),
  },
  {
    id: "fold",
    title: "Fold",
    group: "containers",
    icon: "chevron-bar-contract",
    summary: "Compact collapsible inspector section with rotating chevron and optional header actions.",
    imports: \`import { Fold } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Inspector folds" code={code("fold-demo")}>
          <FoldDemo />
        </Example>
        <PropsTable
          title="FoldProps"
          rows={[
            ["title", "JSX.Element", "", "Header label."],
            ["open / defaultOpen", "boolean", "true", "Controlled or uncontrolled open state."],
            ["onToggle", "(open: boolean) => void", "", ""],
            ["actions", "JSX.Element", "", "Right-aligned compact controls."],
          ]}
        />
        <ClassTable rows={[["sw-fold, sw-fold-header, sw-fold-toggle, sw-fold-chevron, sw-fold-title, sw-fold-actions, sw-fold-body", "Collapsible section markup."]]} />
      </>
    ),
  },
  {
    id: "tree-view",
    title: "TreeView",
    group: "containers",
    icon: "diagram-3",
    summary: "Recursive folder and item tree with expand/collapse, selection, and arrow-key navigation.",
    imports: \`import { TreeView } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Library tree" code={code("tree-demo")}>
          <TreeDemo />
        </Example>
        <PropsTable
          title="TreeViewProps"
          rows={[
            ["nodes", "TreeNode[]", "", "Tree items with optional children, icon, meta."],
            ["selectedId", "string", "", "Currently selected node id."],
            ["expandedIds", "Set<string>", "", "Ids of expanded parent nodes."],
            ["onSelect / onToggle", "callback", "", "Selection and expand/collapse handlers."],
          ]}
        />
        <ClassTable rows={[["sw-tree, sw-tree-row (.is-selected, .is-drop-target), sw-tree-toggle, sw-tree-chevron, sw-tree-icon, sw-tree-label, sw-tree-meta", "Tree markup."]]} />
      </>
    ),
  },
  {
    id: "list-box",
    title: "ListBox",
    group: "containers",
    icon: "list-columns-reverse",
    summary: "Dense single-selection list with a slot number and a detail per row, for lists too plain for TreeView and too long for ListItem.",
    imports: \`import { ListBox } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Sample list" desc="Arrows, Page Up / Down, Home and End select. Enter or a double click activates." code={code("list-box")}>
          <ListBoxDemo />
        </Example>
        <PropsTable
          title="ListBoxProps"
          rows={[
            ["items", "ListBoxItem[]", "", "{ value, label, index?, meta?, dim?, disabled? }."],
            ["value", "string | null", "", "The selected item."],
            ["onSelect", "(value: string) => void", "", ""],
            ["onActivate", "(value: string) => void", "", "Enter or a double click."],
            ["onContextMenu", "(value: string, ev: MouseEvent) => void", "", ""],
            ["empty", "JSX.Element", "", "Shown while there are no items."],
            ["plain", "boolean", "false", "No frame and background, for a list that fills a panel."],
          ]}
        />
        <P>The list has the focus, not its rows, and leaves keys it does not use alone, so an app's shortcuts keep working. Set its height with a class or style.</P>
        <ClassTable
          rows={[
            ["sw-list (--plain), sw-list-item (.is-selected, .is-dim)", "The list and its rows; rows are --sw-list-row-h tall."],
            ["sw-list-index, sw-list-label, sw-list-meta", "Parts of a row."],
            ["sw-list-empty", "Text of an empty list."],
          ]}
        />
      </>
    ),
  },
  {
    id: "table",
    title: "Table and colour well",
    group: "containers",
    icon: "table",
    summary: "A list view in details mode for plain tables, with controls in its cells, and the native colour input as a WinForms swatch.",
    imports: \`import "soulwindow/css";\`,
    render: () => (
      <>
        <Example title="Table" desc="CSS only: write the table yourself. The header row sticks when the wrapper has a height." code={code("table")}>
          <TableDemo />
        </Example>
        <ClassTable
          rows={[
            ["sw-table-wrap", "The sunken frame; scrolls sideways instead of widening the page."],
            ["sw-table (--fill)", "The table; --fill takes the whole width."],
            ["sw-color", "On input[type=color]: a swatch of control height."],
          ]}
        />
      </>
    ),
  },
];
`,Rd=t({pages:()=>Nf}),zd=L(`<div class=site-col><span class=ds-muted>Selected: <!>, played: <!>`),Bd=L(`<div class=site-frame>`),Vd=L(`<code>/music/stems/2026`),Hd=L(`<div class=sw-table-wrap><table class="sw-table sw-table--fill"aria-label=Channels><thead><tr><th scope=col>Channel</th><th scope=col>Name</th><th scope=col>Colour</th></tr></thead><tbody><tr><th scope=row>1</th><td>Drums</td><td><input type=color class=sw-color value=#0078d4 aria-label="Colour of channel 1"></td></tr><tr><th scope=row>2</th><td>Bass</td><td><input type=color class=sw-color value=#107c10 aria-label="Colour of channel 2">`),Ud=L(`<span class=ds-muted>Collapsed by default.`),Wd=L(`<div class=site-col><!><!>`),Gd=L(`<p class=site-p>A bordered box with its title on the top edge, the WinForms way. SoulWindow uses these instead of cards.`),Kd=L(`<span class=ds-muted> downloads`),qd=L(`<div class=ds-item-title>`),Jd=L(`<div class=ds-item-meta>Updated today`),Yd=L(`<div class=site-col>`),Xd=L(`<div class=site-cover>`),Zd=L(`<div class=ds-item-meta>24 pages · added <!> days ago`),Qd=L(`<div class=site-col><!><!><!>`),$d=L(`<div class=ds-item-title>Followed series`),ef=L(`<div class=site-row><span class="tag-pill tag-character">character</span><span class="tag-pill tag-artist">artist</span><span class="tag-pill tag-status">ongoing`),tf=L(`<div class=ds-item-title>Read chapter`),nf=L(`<div class=ds-item-meta>Read 2 days ago`),rf=L(`<div class=ds-item-title>Hidden by a blacklisted tag`),af=L(`<span class=ds-muted>Name: `),of=L(`<p class=site-p>Stays a small centred window on phones too.`),sf=L(`<p class=site-p>On a phone this slides up from the bottom, sized to its content. Pull the header down to close it.`),cf=L(`<code>&lt;IconText icon={…}>Title&lt;/IconText>`),lf=L(`<code>ds-item-title`),uf=L(`<code>ds-item-meta`),df=L(`<div class=site-row>`),ff=Fd(Ld),pf=[{value:`1`,index:`01`,label:`Kick`,meta:`0:00.4`},{value:`2`,index:`02`,label:`Snare`,meta:`0:00.6`},{value:`3`,index:`03`,label:`(empty)`,dim:!0},{value:`4`,index:`04`,label:`Hi-hat, closed`,meta:`0:00.1`},{value:`5`,index:`05`,label:`Bass, fingered, sustained`,meta:`0:02.8`},{value:`6`,index:`06`,label:`Missing file`,disabled:!0},{value:`7`,index:`07`,label:`Strings`,meta:`0:05.0`},{value:`8`,index:`08`,label:`Pad`,meta:`0:07.3`}];function mf(){let[e,t]=M(`2`),[n,r]=M(`–`);var i=zd(),a=i.firstChild,o=a.firstChild.nextSibling,s=o.nextSibling.nextSibling;return U(i,N(Qu,{items:pf,get value(){return e()},onSelect:t,onActivate:r,"aria-label":`Samples`,style:{height:`124px`}}),a),U(a,e,o),U(a,n,s),i}function hf(){let[e,t]=M(`wav`),[n,r]=M(`custom`),[i,a]=M(`/music/stems/2026`),[o,s]=M(0);var c=Bd();return U(c,N(ad,{get children(){return[N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`file-earmark-music`})},children:`Output`})},get children(){return[N(ql,{label:`Folder`,title:`Next to each input, or one folder of your choice.`,get children(){return N(tl,{fill:!0,get value(){return n()},options:[{value:`next`,text:`Next to input`},{value:`custom`,text:`Custom`}],onChange:r,"aria-label":`Output folder`})}}),N(sd,{get path(){return I(()=>n()===`custom`)()?i():null},placeholder:`Next to each input`,get disabled(){return n()!==`custom`},onBrowse:()=>a(i()===`/music/stems/2026`?`/music/a much longer folder name/stems/2026`:`/music/stems/2026`)}),N(ql,{label:`Format`,get children(){return N(rl,{get value(){return e()},options:[{value:`wav`,label:`WAV, 24-bit`},{value:`flac`,label:`FLAC`}],onChange:t,"aria-label":`Format`})}})]}}),N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`sliders`})},children:`Level`})},get children(){return[N(ql,{label:`Gain`,title:`In decibels, before the limiter.`,get children(){return N(wl,{get value(){return o()},min:-24,max:24,onChange:s,"aria-label":`Gain`})}}),N(Jl,{label:`Normalize`,checked:!0,onChange:()=>{}})]}})]}})),c}function gf(){return N(dd,{"aria-label":`Clip`,get items(){return[[`Source`,`vocals_take_3.wav`],[`Length`,`3:41, 48 kHz`],[`Folder`,Vd()]]}})}function _f(){return Hd()}function vf(){var e=Wd(),t=e.firstChild,n=t.nextSibling;return U(e,N(Ou,{title:`Clip`,defaultOpen:!0,get actions(){return N(q,{size:`xs`,text:`Reset`})},get children(){return N(Jl,{label:`Reverse playback`,checked:!1,onChange:()=>{}})}}),t),U(e,N(Ou,{title:`Pitch & Formant`,defaultOpen:!1,get children(){return Ud()}}),n),e}var yf=[{id:`vocals`,label:`Vocals`,icon:`folder2`,meta:`2`,children:[{id:`lead`,label:`Lead take 1`,icon:`file-earmark-music`,meta:`04.2s`},{id:`harm`,label:`Harmony`,icon:`file-earmark-music`,meta:`03.8s`}]},{id:`kick`,label:`Kick.wav`,icon:`file-earmark-music`,meta:`00.4s`}];function bf(){let[e,t]=M(`lead`),[n,r]=M(new Set([`vocals`]));return N(Ru,{nodes:yf,get selectedId(){return e()},get expandedIds(){return n()},onSelect:e=>t(e.id),onToggle:e=>{let t=new Set(n());t.has(e)?t.delete(e):t.add(e),r(t)},"aria-label":`Library`})}function xf(){return N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`folder2`})},children:`Library`})},get children(){return Gd()}})}function Sf(){let[e,t]=M(0);return N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`download`})},children:`Downloads with a very long title that gets cut before the buttons`})},get actions(){return[N(q,{size:`xs`,text:`Clear`,onClick:()=>t(0)}),N(q,{size:`xs`,variant:`primary`,text:`Add`,onClick:()=>t(e()+1)})]},get children(){var t=Kd(),n=t.firstChild;return U(t,e,n),t}})}function Cf(){let[e,t]=M(`nothing yet`);return N(cl,{flush:!0,get title(){return N(el,{get icon(){return N(G,{name:`collection`})},get children(){return[`Library (`,I(()=>e()),`)`]}})},get children(){return N(P,{each:[`Reading`,`Finished`,`On hold`],children:e=>N(Wl,{get title(){var t=qd();return U(t,e),t},get body(){return Jd()},get actions(){return N(G,{name:`chevron-right`})},onClick:()=>t(e)})})}})}function wf(){let[e,t]=M(!1);return N(cl,{title:`Advanced`,collapsible:!0,get collapsed(){return e()},onToggle:()=>t(!e()),get children(){return N(Jl,{label:`Prefetch next chapter`,checked:!0,onChange:()=>{}})}})}function Tf(){let[e,t]=M(`all`),[n,r]=M(`grid`);return N(Al,{"aria-label":`Shelves`,tabs:[{id:`all`,label:`All`,icon:`bi-collection`,count:128},{id:`reading`,label:`Reading`,icon:`bi-book`,count:7},{id:`done`,label:`Finished`,icon:`bi-check2-all`,count:42},{id:`dropped`,label:`Dropped`,icon:`bi-x-circle`}],get activeTab(){return e()},onSwitch:t,get right(){return N(tl,{"aria-label":`View`,get value(){return n()},onChange:r,get options(){return[{value:`grid`,icon:N(G,{name:`grid`}),title:`Grid`},{value:`list`,icon:N(G,{name:`list`}),title:`List`}]}})}})}function Ef(){let[e,t]=M(`history`);return N(Al,{compact:!0,tabs:[{id:`history`,label:`Reading history`,shortLabel:`History`,count:31},{id:`bookmarks`,label:`Bookmarked chapters`,shortLabel:`Bookmarks`,count:4},{id:`notes`,label:`Notes and highlights`,shortLabel:`Notes`}],get activeTab(){return e()},onSwitch:t})}function Df(){let[e,t]=M(1),n=[`Chapter 12: The rain`,`Chapter 11: Paper cranes`,`Chapter 10: Lanterns`];var r=Yd();return U(r,N(P,{each:n,children:(n,r)=>N(Wl,{get selected(){return e()===r()},get leading(){return Xd()},get title(){var e=qd();return U(e,n),e},get body(){var e=Zd();return U(e,()=>r()+2,e.firstChild.nextSibling),e},get actions(){return[N(q,{get icon(){return N(G,{name:`bookmark`})},title:`Bookmark`}),N(q,{get icon(){return N(G,{name:`download`})},text:`Get`})]},onClick:()=>t(r())})})),r}function Of(){var e=Qd(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling;return U(e,N(Wl,{followed:!0,followedTitle:`Followed`,get title(){return $d()},get body(){return ef()}}),t),U(e,N(Wl,{read:!0,get title(){return tf()},get body(){return nf()}}),n),U(e,N(Wl,{blacklisted:!0,get title(){return rf()}}),r),e}function kf(){let[e,t]=M(!0),[n,r]=M(`rtl`);return[N(Jl,{label:`Open chapters in the reader`,desc:`Otherwise they open in the browser.`,get checked(){return e()},onChange:t}),N(ql,{label:`Reading direction`,desc:`Right to left for manga.`,divider:!0,get children(){return N(tl,{"aria-label":`Reading direction`,get value(){return n()},onChange:r,options:[{value:`ltr`,text:`LTR`},{value:`rtl`,text:`RTL`},{value:`ttb`,text:`Vertical`}]})}}),N(ql,{label:`Download folder`,desc:`Where finished chapters are saved.`,divider:!0,stacked:!0,get children(){return N(dl,{value:`~/Manga`,noClear:!0})}})]}function Af(){let[e,t]=M(!1),[n,r]=M(`Untitled`);return[N(q,{variant:`primary`,text:`Rename…`,onClick:()=>t(!0)}),(()=>{var e=af();return U(e,n,null),e})(),N(Bl,{get open(){return e()},get title(){return N(el,{get icon(){return N(G,{name:`pencil`})},children:`Rename`})},width:380,onClose:()=>t(!1),get footer(){return[N(q,{text:`Cancel`,onClick:()=>t(!1)}),N(q,{variant:`primary`,text:`OK`,onClick:()=>t(!1)})]},get children(){return N(ql,{label:`Name`,stacked:!0,get children(){return N(dl,{get value(){return n()},onInput:r,autofocus:!0})}})}})]}function jf(){let[e,t]=M(!1),[n,r]=M(!0);return[N(q,{text:`Open editor`,onClick:()=>t(!0)}),N(Bl,{get open(){return e()},title:`Unsaved changes`,width:380,canClose:()=>!n(),onClose:()=>t(!1),get footer(){return N(q,{variant:`primary`,text:`Save`,onClick:()=>r(!1)})},get children(){return N(Jl,{label:`Has unsaved changes`,desc:`While on, Escape, the backdrop and × do nothing.`,get checked(){return n()},onChange:r})}})]}function Mf(){let[e,t]=M(null);return[N(q,{text:`Floating prompt`,onClick:()=>t(`floating`)}),N(q,{text:`Bottom sheet`,onClick:()=>t(`sheet`)}),N(Bl,{floating:!0,get open(){return e()===`floating`},title:`Delete 3 chapters?`,width:320,onClose:()=>t(null),get footer(){return[N(q,{text:`Cancel`,onClick:()=>t(null)}),N(q,{variant:`danger`,text:`Delete`,onClick:()=>t(null)})]},get children(){return of()}}),N(Bl,{sheet:!0,get open(){return e()===`sheet`},title:`Chapter 12`,width:360,onClose:()=>t(null),get children(){return sf()}})]}var Nf=[{id:`group-box`,title:`GroupBox`,group:`containers`,icon:`bounding-box`,summary:`WinForms fieldset container with a top-edge title, optional header actions, and collapsible body. Turns into a clean grouped section on mobile.`,imports:`import { GroupBox, IconText, Icon } from "soulwindow/solid";`,render:()=>[N(J,{title:`Group box`,get code(){return ff(`groupbox-basic`)},get children(){return N(xf,{})}}),N(J,{title:`With actions`,desc:`Small buttons sit on the right of the top edge. The title shrinks so it never runs under them.`,get code(){return ff(`groupbox-actions`)},get children(){return N(Sf,{})}}),N(J,{title:`Grouped list`,desc:`flush runs ListItem and SettingsRow children edge to edge, split by hairlines: the usual phone settings or library list.`,get code(){return ff(`groupbox-flush`)},get children(){return N(Cf,{})}}),N(J,{title:`Collapsible`,desc:`Click the title or the chevron.`,get code(){return ff(`groupbox-collapsible`)},get children(){return N(wf,{})}}),N(Y,{title:`GroupBoxProps`,get rows(){return[[`title`,`JSX.Element`,``,[`Usually `,cf(),`.`]],[`actions`,`JSX.Element`,``,`Buttons on the top edge; use size xs.`],[`flush`,`boolean`,`false`,`Rows run edge to edge with hairlines between them: a grouped list.`],[`collapsible`,`boolean`,`false`,`Adds the chevron and makes the title clickable.`],[`collapsed`,`boolean`,`false`,`Controlled by the app.`],[`onToggle`,`() => void`,``,`Title or chevron clicked.`],[`class / bodyClass / id`,`string`,``,``]]}}),N(X,{rows:[[`group-box (.collapsed, .group-box--has-actions, .group-box--flush)`,`The box.`],[`group-box-title, group-box-actions, group-box-body`,`Its parts.`],[`ds-drop-active`,`On the box while files are dragged over it.`]]})]},{id:`sub-tabs`,title:`SubTabs`,group:`containers`,icon:`segmented-nav`,summary:`Tab strip with optional item counts and a right-aligned toolbar slot. Scrolls horizontally when tabs overflow.`,imports:`import { SubTabs } from "soulwindow/solid";`,render:()=>[N(J,{title:`Tabs with counts and a right slot`,get code(){return ff(`subtabs-basic`)},get children(){return N(Tf,{})}}),N(J,{title:`Compact labels`,desc:`compact swaps in each tab's shortLabel. When the row overflows, the mouse wheel scrolls it and the mouse can drag it.`,get code(){return ff(`subtabs-compact`)},get children(){return N(Ef,{})}}),N(Y,{title:`SubTabsProps<T>`,rows:[[`tabs`,`SubTab<T>[]`,``,`{ id, label, shortLabel?, icon? (a bi-* class), count? }`],[`activeTab`,`T`,``,``],[`onSwitch`,`(id: T) => void`,``,``],[`compact`,`boolean`,`false`,`Use shortLabel.`],[`right`,`JSX.Element`,``,`Search, view switch…`],[`aria-label`,`string`,``,`Name of the tab list.`]]}),N(X,{rows:[[`ds-subtabs, ds-subtabs-left, ds-subtabs-right`,`The row and its two sides.`],[`ds-subtab (.active), ds-subtab-count`,`Each tab (role="tab") and its count.`]]})]},{id:`list-item`,title:`ListItem`,group:`containers`,icon:`list-ul`,summary:`Structured list row with leading media, title/meta body, trailing actions, and selected, read, followed, or blacklisted states.`,imports:`import { ListItem } from "soulwindow/solid";`,render:()=>[N(J,{title:`Rows`,desc:`Rows with onClick are buttons for the keyboard (Enter or Space). Clicks on the actions do not reach the row.`,get code(){return ff(`listitem-basic`)},get children(){return N(Df,{})}}),N(J,{title:`States`,get code(){return ff(`listitem-states`)},get children(){return N(Of,{})}}),N(Y,{title:`ListItemProps`,get rows(){return[[`title / body`,`JSX.Element`,``,[`In the fill column; use `,lf(),` and `,uf(),`.`]],[`leading`,`JSX.Element`,``,`Cover, icon or avatar on the left.`],[`actions`,`JSX.Element`,``,`Buttons at the end. In touch layouts they become square targets.`],[`onClick`,`() => void`,``,`Makes the row a button.`],[`selected`,`boolean`,`false`,``],[`read`,`boolean`,`false`,`Dimmed, accent bar on the left.`],[`followed / followedTitle`,`boolean / string`,``,`Accent corner mark and its tooltip.`],[`blacklisted`,`boolean`,`false`,``],[`class / style / fillStyle`,``,``,``]]}}),N(X,{rows:[[`ds-item (.selected, .ds-item-read, .ds-item-followed, .ds-item-blacklisted)`,`The row.`],[`ds-fill, ds-item-actions, ds-item-corner-mark`,`Its parts.`],[`ds-item-title, ds-item-meta`,`Title and secondary line.`]]})]},{id:`settings-row`,title:`SettingsRow`,group:`containers`,icon:`sliders`,summary:`Two-column settings row with label and description on the left and a control on the right. Stacks automatically on mobile.`,imports:`import { SettingsRow, SettingsToggleRow } from "soulwindow/solid";`,render:()=>[N(J,{title:`Settings rows`,desc:`Rows stack (control under the label) in touch density and on phones.`,get code(){return ff(`settings-rows`)},get children(){return N(kf,{})}}),N(Y,{title:`SettingsRowProps`,rows:[[`label`,`JSX.Element`,``,``],[`desc`,`JSX.Element`,``,`Muted line under the label.`],[`title`,`string`,``,`Tooltip of the label.`],[`divider`,`boolean`,`false`,`Line above the row; leave it off the first row of a group.`],[`stacked`,`boolean`,`false`,`Control on its own line under the label.`],[`children`,`JSX.Element`,``,`The control.`]]}),N(Y,{title:`SettingsToggleRowProps`,rows:[[`label / desc / divider`,``,``,`As SettingsRow.`],[`checked`,`boolean`,``,``],[`onChange`,`(next: boolean) => void`,``,``],[`disabled / title / id`,``,``,`Passed to the Switch.`]]}),N(X,{rows:[[`ds-settings-row (.has-divider, .is-stacked)`,`The row; parts are ds-settings-row-label and ds-settings-row-control.`]]})]},{id:`inspector`,title:`Inspector and PathField`,group:`containers`,icon:`layout-sidebar-inset-reverse`,summary:`A dense property panel: group boxes in as many columns as fit, settings rows on one line, and a file or folder path with its Browse button.`,imports:`import { Inspector, PathField } from "soulwindow/solid";`,render:()=>[N(J,{title:`Inspector`,desc:`It fills its flex parent and scrolls. On phones the rows stack as usual.`,get code(){return ff(`inspector`)},get children(){return N(hf,{})}}),N(Y,{title:`InspectorProps`,rows:[[`children`,`JSX.Element`,``,`Group boxes with SettingsRow, SettingsToggleRow and PathField in them.`],[`class / style`,``,``,``]]}),N(Y,{title:`PathFieldProps`,rows:[[`path`,`string | null`,``,`Full path; also the tooltip.`],[`text`,`string`,`path`,`Shown in place of the path, e.g. only the file name.`],[`placeholder`,`string`,``,`Muted text while there is no path.`],[`onBrowse`,`() => void`,``,`Opens the app's file or folder dialog.`],[`browseText`,`string`,`"Browse…"`,`Label browse in setLabels().`],[`disabled`,`boolean`,`false`,``],[`actions`,`JSX.Element`,``,`More buttons.`]]}),N(X,{rows:[[`sw-inspector`,`The panel; works on any element around .group-box and .ds-settings-row.`],[`sw-path, sw-path-text`,`The path line.`]]})]},{id:`fact-list`,title:`FactList`,group:`containers`,icon:`card-list`,summary:`Names and values in two columns: the details of a file, a selection or a result.`,imports:`import { FactList } from "soulwindow/solid";`,render:()=>[N(J,{title:`Fact list`,get code(){return ff(`facts`)},get children(){return N(gf,{})}}),N(Y,{title:`FactListProps`,rows:[[`items`,`[name: string, value: JSX.Element][]`,``,``],[`class / aria-label`,`string`,``,``]]}),N(X,{rows:[[`sw-facts`,`On a <dl>: names in the first column, values in the second. factList() in soulwindow/vanilla makes one.`]]})]},{id:`modal`,title:`Modal`,group:`containers`,icon:`window-stack`,summary:`Accessible dialog portal with focus trapping, Escape/backdrop dismissal, and automatic full-screen or bottom-sheet presentation on mobile.`,imports:`import { Modal } from "soulwindow/solid";`,render:()=>[N(J,{title:`Dialog`,get code(){return ff(`modal-basic`)},get children(){var e=df();return U(e,N(Af,{})),e}}),N(J,{title:`Guarding unsaved changes`,desc:`canClose returning false keeps the dialog open.`,get code(){return ff(`modal-canclose`)},get children(){var e=df();return U(e,N(jf,{})),e}}),N(J,{title:`Floating prompt and bottom sheet`,desc:`On phones (touch density or a mobile layout) a dialog fills the screen. floating keeps small prompts centred; sheet slides up from the bottom instead. Switch the layout to Mobile to see the difference.`,get code(){return ff(`modal-kinds`)},get children(){var e=df();return U(e,N(Mf,{})),e}}),N(Y,{title:`ModalProps`,rows:[[`open`,`boolean`,``,``],[`onClose`,`() => void`,``,`Escape, the backdrop or ×.`],[`title`,`JSX.Element`,``,`Header; leave out for no header.`],[`footer`,`JSX.Element`,``,`Buttons, right-aligned (full width on phones).`],[`width`,`number`,``,`Window width in px on desktop.`],[`canClose`,`() => boolean`,``,`Return false to keep it open.`],[`floating`,`boolean`,`false`,`Stay a centred window on phones.`],[`sheet`,`boolean`,`false`,`Bottom sheet on phones, pull down to close; centred on desktop.`],[`id / class`,`string`,``,`On the backdrop.`]]}),N(X,{rows:[[`ds-modal-backdrop (.ds-modal--floating, .ds-modal--sheet)`,`The backdrop.`],[`ds-modal-window, ds-modal-header, ds-modal-title, ds-modal-body, ds-modal-footer`,`The window and its parts.`]]}),N(Z,{children:`Use Modal for every dialog rather than a custom one, so focus, Escape and the phone sheet behave the same everywhere.`})]},{id:`fold`,title:`Fold`,group:`containers`,icon:`chevron-bar-contract`,summary:`Compact collapsible inspector section with rotating chevron and optional header actions.`,imports:`import { Fold } from "soulwindow/solid";`,render:()=>[N(J,{title:`Inspector folds`,get code(){return ff(`fold-demo`)},get children(){return N(vf,{})}}),N(Y,{title:`FoldProps`,rows:[[`title`,`JSX.Element`,``,`Header label.`],[`open / defaultOpen`,`boolean`,`true`,`Controlled or uncontrolled open state.`],[`onToggle`,`(open: boolean) => void`,``,``],[`actions`,`JSX.Element`,``,`Right-aligned compact controls.`]]}),N(X,{rows:[[`sw-fold, sw-fold-header, sw-fold-toggle, sw-fold-chevron, sw-fold-title, sw-fold-actions, sw-fold-body`,`Collapsible section markup.`]]})]},{id:`tree-view`,title:`TreeView`,group:`containers`,icon:`diagram-3`,summary:`Recursive folder and item tree with expand/collapse, selection, and arrow-key navigation.`,imports:`import { TreeView } from "soulwindow/solid";`,render:()=>[N(J,{title:`Library tree`,get code(){return ff(`tree-demo`)},get children(){return N(bf,{})}}),N(Y,{title:`TreeViewProps`,rows:[[`nodes`,`TreeNode[]`,``,`Tree items with optional children, icon, meta.`],[`selectedId`,`string`,``,`Currently selected node id.`],[`expandedIds`,`Set<string>`,``,`Ids of expanded parent nodes.`],[`onSelect / onToggle`,`callback`,``,`Selection and expand/collapse handlers.`]]}),N(X,{rows:[[`sw-tree, sw-tree-row (.is-selected, .is-drop-target), sw-tree-toggle, sw-tree-chevron, sw-tree-icon, sw-tree-label, sw-tree-meta`,`Tree markup.`]]})]},{id:`list-box`,title:`ListBox`,group:`containers`,icon:`list-columns-reverse`,summary:`Dense single-selection list with a slot number and a detail per row, for lists too plain for TreeView and too long for ListItem.`,imports:`import { ListBox } from "soulwindow/solid";`,render:()=>[N(J,{title:`Sample list`,desc:`Arrows, Page Up / Down, Home and End select. Enter or a double click activates.`,get code(){return ff(`list-box`)},get children(){return N(mf,{})}}),N(Y,{title:`ListBoxProps`,rows:[[`items`,`ListBoxItem[]`,``,`{ value, label, index?, meta?, dim?, disabled? }.`],[`value`,`string | null`,``,`The selected item.`],[`onSelect`,`(value: string) => void`,``,``],[`onActivate`,`(value: string) => void`,``,`Enter or a double click.`],[`onContextMenu`,`(value: string, ev: MouseEvent) => void`,``,``],[`empty`,`JSX.Element`,``,`Shown while there are no items.`],[`plain`,`boolean`,`false`,`No frame and background, for a list that fills a panel.`]]}),N(Z,{children:`The list has the focus, not its rows, and leaves keys it does not use alone, so an app's shortcuts keep working. Set its height with a class or style.`}),N(X,{rows:[[`sw-list (--plain), sw-list-item (.is-selected, .is-dim)`,`The list and its rows; rows are --sw-list-row-h tall.`],[`sw-list-index, sw-list-label, sw-list-meta`,`Parts of a row.`],[`sw-list-empty`,`Text of an empty list.`]]})]},{id:`table`,title:`Table and colour well`,group:`containers`,icon:`table`,summary:`A list view in details mode for plain tables, with controls in its cells, and the native colour input as a WinForms swatch.`,imports:`import "soulwindow/css";`,render:()=>[N(J,{title:`Table`,desc:`CSS only: write the table yourself. The header row sticks when the wrapper has a height.`,get code(){return ff(`table`)},get children(){return N(_f,{})}}),N(X,{rows:[[`sw-table-wrap`,`The sunken frame; scrolls sideways instead of widening the page.`],[`sw-table (--fill)`,`The table; --fill takes the whole width.`],[`sw-color`,`On input[type=color]: a swatch of control height.`]]})]}],Pf=`import { createSignal, onSettled } from "solid-js";
import {
  Button,
  Checkbox,
  ConfirmDeleteButton,
  ContextMenu,
  FieldRow,
  Icon,
  IconText,
  InputField,
  Kbd,
  NumericUpDown,
  RadioGroup,
  SegmentedSwitch,
  Select,
  Switch,
} from "../../../solid";
import { ClassTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./controls.tsx?raw";

const code = regions(source);

// #region field-row
function FieldRowDemo() {
  const [volume, setVolume] = createSignal(48);
  const [channels, setChannels] = createSignal(16);
  const [format, setFormat] = createSignal("it");
  return (
    <div>
      <FieldRow label="Title" for="field-title">
        <input id="field-title" class="input-field" value="Untitled" />
      </FieldRow>
      <FieldRow label="Format" for="field-format" hint="Changing it can lose data.">
        <Select id="field-format" value={format()} onChange={setFormat} options={[{ value: "it", label: "Impulse Tracker" }, { value: "xm", label: "FastTracker 2" }]} />
      </FieldRow>
      <FieldRow label="Channels" for="field-channels">
        <NumericUpDown id="field-channels" value={channels()} min={1} max={64} onChange={setChannels} />
      </FieldRow>
      <FieldRow label="Volume" for="field-volume" value={\`\${volume()} / 64\`}>
        <input id="field-volume" type="range" class="daw-range" min="0" max="64" value={volume()} onInput={(ev) => setVolume(Number(ev.currentTarget.value))} />
      </FieldRow>
    </div>
  );
}
// #endregion

// #region kbd
function KbdDemo() {
  const [keys, setKeys] = createSignal(["Ctrl+S", "F2"]);
  return (
    <div class="site-row">
      <span>
        Press <Kbd keys="Ctrl+Z" /> to undo.
      </span>
      {keys().map((k) => (
        <Kbd keys={k} onRemove={() => setKeys(keys().filter((x) => x !== k))} />
      ))}
      <Kbd keys="Space" conflict title="Also used by Play" />
    </div>
  );
}
// #endregion

// #region context-menu
function ContextMenuDemo() {
  const [menu, setMenu] = createSignal<{ x: number; y: number } | undefined>(undefined);
  const [loop, setLoop] = createSignal(true);
  const [last, setLast] = createSignal("Right-click or press the button");
  return (
    <div class="site-row">
      <Button
        text="Open context menu"
        onClick={(ev) => {
          const r = (ev.currentTarget as HTMLElement).getBoundingClientRect();
          setMenu({ x: r.left, y: r.bottom + 4 });
        }}
      />
      <span class="ds-muted">{last()}</span>
      {menu() && (
        <ContextMenu
          x={menu()!.x}
          y={menu()!.y}
          aria-label="Clip actions"
          onClose={() => setMenu(undefined)}
          items={[
            { label: "Split at playhead", icon: "scissors", shortcut: "S", action: () => setLast("Split") },
            { label: "Loop region", checked: loop(), action: () => setLoop(!loop()) },
            { label: "Delete", icon: "trash", danger: true, shortcut: "Del", separator: true, action: () => setLast("Deleted") },
          ]}
        />
      )}
    </div>
  );
}
// #endregion

// #region button-variants
function ButtonVariants() {
  return (
    <div class="site-row">
      <Button text="Default" />
      <Button variant="primary" icon={<Icon name="save" />} text="Save" />
      <Button variant="danger" icon={<Icon name="trash" />} text="Delete" />
      <Button active text="Active" />
      <Button disabled text="Disabled" />
      <Button variant="primary" disabled text="Disabled primary" />
    </div>
  );
}
// #endregion

// #region button-sizes
function ButtonSizes() {
  return (
    <div class="site-row">
      <Button text="Compact (default)" />
      <Button size="sm" text="Small" />
      <Button size="xs" text="Extra small" />
      <Button icon={<Icon name="gear" />} title="Icon button" />
      <Button size="icon-sm" icon={<Icon name="x-lg" />} title="Small icon button" />
      <Button icon={<Icon name="box-arrow-up-right" />} text="Icon after" reverse />
    </div>
  );
}
// #endregion

// #region button-loading
function ButtonLoading() {
  const [busy, setBusy] = createSignal(false);
  const download = () => {
    setBusy(true);
    setTimeout(() => setBusy(false), 1500);
  };
  return (
    <div class="site-row">
      <Button loading={busy()} icon={<Icon name="cloud-arrow-down" />} text={busy() ? "Downloading" : "Download"} onClick={download} />
      <Button icon={<Icon name="arrow-clockwise" spin />} text="Checking" />
    </div>
  );
}
// #endregion

// #region confirm-delete
function ConfirmDelete() {
  const [count, setCount] = createSignal(3);
  return (
    <div class="site-row">
      <ConfirmDeleteButton icon={<Icon name="trash" />} text="Delete" disabled={count() === 0} onConfirm={() => void setCount(count() - 1)} />
      <ConfirmDeleteButton icon={<Icon name="trash" />} title="Delete" disabled={count() === 0} onConfirm={() => void setCount(count() - 1)} />
      <span class="ds-muted">{count()} items left</span>
      <Button size="xs" text="Reset" onClick={() => setCount(3)} />
    </div>
  );
}
// #endregion

// #region icon-text
function IconTextDemo() {
  return (
    <div class="site-row">
      <IconText icon={<Icon name="folder2-open" />}>Library</IconText>
      <IconText icon={<Icon name="clock-history" />}>History</IconText>
    </div>
  );
}
// #endregion

// #region segmented-text
function SegmentedText() {
  const [dir, setDir] = createSignal<"ltr" | "rtl" | "ttb">("rtl");
  return (
    <div class="site-row">
      <SegmentedSwitch
        aria-label="Reading direction"
        value={dir()}
        onChange={setDir}
        options={[
          { value: "ltr", text: "LTR" },
          { value: "rtl", text: "RTL" },
          { value: "ttb", text: "Vertical" },
        ]}
      />
      <span class="ds-muted">value: {dir()}</span>
    </div>
  );
}
// #endregion

// #region segmented-icons
function SegmentedIcons() {
  const [view, setView] = createSignal<"grid" | "list" | "table">("grid");
  return (
    <div class="site-row">
      <SegmentedSwitch
        aria-label="View"
        value={view()}
        onChange={setView}
        options={[
          { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
          { value: "list", icon: <Icon name="list" />, title: "List" },
          { value: "table", icon: <Icon name="table" />, title: "Table (not available)", disabled: true },
        ]}
      />
    </div>
  );
}
// #endregion

// #region segmented-fill
function SegmentedFill() {
  const [view, setView] = createSignal<"grid" | "list">("list");
  return (
    <SegmentedSwitch
      fill
      aria-label="View"
      value={view()}
      onChange={setView}
      options={[
        { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
        { value: "list", icon: <Icon name="list" />, text: "List" },
      ]}
    />
  );
}
// #endregion

// #region switch-basic
function SwitchBasic() {
  const [on, setOn] = createSignal(true);
  return (
    <div class="site-row">
      <Switch checked={on()} onChange={setOn} label="Open chapters in the reader" />
      <Switch checked={false} disabled label="Disabled" />
      <Switch checked={on()} onChange={setOn} aria-label="No visible label" title="No visible label" />
    </div>
  );
}
// #endregion

// #region checkbox-basic
function CheckboxBasic() {
  const [subs, setSubs] = createSignal(true);
  const [raw, setRaw] = createSignal(false);
  return (
    <div class="site-col">
      <Checkbox
        text="Export everything"
        checked={subs() && raw()}
        indeterminate={subs() !== raw()}
        onChange={(on) => {
          setSubs(on);
          setRaw(on);
        }}
      />
      <Checkbox text="Subtitles" checked={subs()} onChange={setSubs} />
      <Checkbox text="Raw audio" checked={raw()} onChange={setRaw} />
      <Checkbox text="Disabled" checked disabled />
    </div>
  );
}
// #endregion

// #region checkbox-html
function CheckboxHtml() {
  // The same markup from any framework (or none): the input is the box.
  return (
    <div class="site-row">
      <label class="sw-check">
        <input type="checkbox" class="sw-check-input" checked />
        <span class="sw-check-text">Plain HTML</span>
      </label>
      <label class="sw-check">
        <input type="checkbox" class="sw-check-input" disabled />
        <span class="sw-check-text">Disabled</span>
      </label>
      <input type="checkbox" class="sw-check-input" aria-label="A box without a label" />
    </div>
  );
}
// #endregion

// #region radio-basic
function RadioBasic() {
  const [quality, setQuality] = createSignal("high");
  return (
    <div class="site-col">
      <RadioGroup
        aria-label="Quality"
        value={quality()}
        onChange={setQuality}
        options={[
          { value: "low", text: "Low (smaller files)" },
          { value: "high", text: "High" },
          { value: "lossless", text: "Lossless" },
          { value: "raw", text: "Raw (not available)", disabled: true },
        ]}
      />
      <span class="ds-muted">value: {quality()}</span>
    </div>
  );
}
// #endregion

// #region radio-row
function RadioRow() {
  const [channel, setChannel] = createSignal<"left" | "right" | "both">("both");
  return (
    <RadioGroup
      row
      aria-label="Channel"
      value={channel()}
      onChange={setChannel}
      options={[
        { value: "left", text: "Left" },
        { value: "right", text: "Right" },
        { value: "both", text: "Both" },
      ]}
    />
  );
}
// #endregion

// #region numeric-basic
function NumericBasic() {
  const [copies, setCopies] = createSignal(4);
  const [gain, setGain] = createSignal(-1.5);
  return (
    <div class="site-col">
      <div class="site-row">
        <NumericUpDown aria-label="Copies" value={copies()} min={1} max={99} onChange={setCopies} />
        <span class="ds-muted">copies: {copies()}</span>
      </div>
      <div class="site-row">
        <NumericUpDown aria-label="Gain (dB)" value={gain()} min={-24} max={24} step={0.5} decimals={1} onChange={setGain} />
        <span class="ds-muted">gain: {gain()} dB</span>
      </div>
      <NumericUpDown aria-label="Disabled" value={3} disabled />
    </div>
  );
}
// #endregion

// #region select-basic
function SelectBasic() {
  const [lang, setLang] = createSignal("ja");
  return (
    <div class="site-row">
      <Select
        aria-label="Language"
        value={lang()}
        onChange={setLang}
        options={[
          { value: "en", label: "English" },
          { value: "ja", label: "日本語" },
          { value: "vi", label: "Tiếng Việt" },
        ]}
      />
      <Select aria-label="Disabled" value="a" disabled options={[{ value: "a", label: "Disabled" }]} />
      <span class="ds-muted">value: {lang()}</span>
    </div>
  );
}
// #endregion

// #region select-async
function SelectAsync() {
  // The value is set before its option exists; the select still shows it once the list arrives.
  const [folder, setFolder] = createSignal("archive");
  const [options, setOptions] = createSignal<{ value: string; label: string }[]>([]);
  const load = () => {
    setOptions([]);
    setTimeout(
      () =>
        setOptions([
          { value: "inbox", label: "Inbox" },
          { value: "archive", label: "Archive" },
          { value: "trash", label: "Trash" },
        ]),
      800,
    );
  };
  onSettled(load);
  return (
    <div class="site-row">
      <Select aria-label="Folder" value={folder()} onChange={setFolder} options={options()} />
      <Button size="sm" icon={<Icon name="arrow-clockwise" />} text="Reload list" onClick={load} />
    </div>
  );
}
// #endregion

// #region input-basic
function InputBasic() {
  const [query, setQuery] = createSignal("");
  const [last, setLast] = createSignal("nothing yet");
  return (
    <div class="site-col">
      <InputField
        placeholder="Search titles"
        value={query()}
        onInput={setQuery}
        onEnter={() => setLast(\`Enter: "\${query()}"\`)}
        onEscape={() => setLast("Escape")}
        onClear={() => setLast("Cleared")}
        enterkeyhint="search"
      />
      <span class="ds-muted">Last key: {last()}</span>
    </div>
  );
}
// #endregion

// #region input-variants
function InputVariants() {
  return (
    <div class="site-col">
      <InputField placeholder="No clear button" noClear />
      <InputField type="number" placeholder="Offset (s)" value="0.120" inputmode="decimal" noClear wrapperStyle={{ width: "140px" }} />
      <InputField placeholder="Disabled" value="Read only here" disabled />
    </div>
  );
}
// #endregion

const imports = \`import { Button, ConfirmDeleteButton, IconText, Icon } from "soulwindow/solid";\`;

export const pages: PageDef[] = [
  {
    id: "button",
    title: "Button",
    group: "controls",
    icon: "hand-index",
    summary: "Flat, 1px-bordered WinForms buttons with default, primary, and danger variants, five sizes, loading state, and two-click delete confirmation.",
    imports,
    render: () => (
      <>
        <Example title="Variants" code={code("button-variants")}>
          <ButtonVariants />
        </Example>
        <Example title="Sizes" desc="Icon-only buttons are square. Button heights scale automatically with the active density and layout." code={code("button-sizes")}>
          <ButtonSizes />
        </Example>
        <Example title="Loading and busy" desc="Setting loading replaces the icon with a spinner, sets aria-busy, and disables the button." code={code("button-loading")}>
          <ButtonLoading />
        </Example>
        <Example title="ConfirmDeleteButton" desc="First click arms the button in red; a second click within 3 seconds runs onConfirm. Clicking elsewhere disarms it." code={code("confirm-delete")}>
          <ConfirmDelete />
        </Example>
        <Example title="IconText" desc="An icon and a label inline, for group-box titles and labels." code={code("icon-text")}>
          <IconTextDemo />
        </Example>
        <PropsTable
          title="ButtonProps"
          rows={[
            ["text", "JSX.Element", "", "The label. Children work too."],
            ["icon", "JSX.Element", "", <>Usually <code>{"<Icon name=… />"}</code>. Without text the button is square.</>],
            ["variant", '"default" | "primary" | "danger"', '"default"', "Primary takes the accent colour."],
            ["size", '"compact" | "sm" | "xs" | "icon" | "icon-sm"', '"compact" / "icon"', "Icon-only buttons default to icon."],
            ["active", "boolean", "false", "Pressed / selected look."],
            ["loading", "boolean", "false", "Spinner in place of the icon; disables the button."],
            ["disabled", "boolean", "false", ""],
            ["reverse", "boolean", "false", "Icon after the text."],
            ["title", "string", "", "Tooltip (not shown on touch screens) and the accessible name of icon-only buttons."],
            ["aria-label", "string", "", "Accessible name when text and title are not enough."],
            ["onClick", "(ev: MouseEvent) => void", "", ""],
            ["type", '"button" | "submit" | "reset"', '"button"', ""],
            ["class / classList / style", "", "", "Extra classes and styles. A ds-btn-* class in class replaces size."],
            ["textClass", "string", '"ds-btn-text"', "Class of the text span."],
            ["role, aria-checked, aria-pressed, aria-selected, aria-expanded, aria-haspopup", "", "", "Passed to the <button>."],
          ]}
        />
        <PropsTable
          title="ConfirmDeleteButtonProps"
          rows={[
            ["onConfirm", "() => void | Promise<void>", "", "Runs on the second click; the button shows a spinner while a promise is pending."],
            ["confirmText", "string", '"Delete?"', "Text while armed (text buttons only)."],
            ["…", "ButtonProps", "", "Everything else from Button except onClick and variant."],
          ]}
        />
        <ClassTable
          rows={[
            ["win-button", "The button itself; works on any <button> or <a>."],
            ["primary / ds-btn-danger / active", "Variant and pressed state."],
            ["ds-btn-compact, ds-btn-sm, ds-btn-xs, ds-btn-icon, ds-btn-icon-sm", "Sizes."],
            ["ds-btn-loading, ds-btn-spinner", "Loading state and its spinner."],
            ["ds-icon-text", "IconText."],
          ]}
        />
      </>
    ),
  },
  {
    id: "segmented-switch",
    title: "SegmentedSwitch",
    group: "controls",
    icon: "toggles",
    summary: "Joined radio-group buttons for picking one option from a small set. Supports text, icons, or both.",
    imports: \`import { SegmentedSwitch, Icon } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Text options" code={code("segmented-text")}>
          <SegmentedText />
        </Example>
        <Example title="Icon options" desc="Give icon-only options a title: it is the tooltip and the accessible name. Options can be disabled." code={code("segmented-icons")}>
          <SegmentedIcons />
        </Example>
        <Example title="Fill the width" code={code("segmented-fill")}>
          <SegmentedFill />
        </Example>
        <PropsTable
          title="SegmentedSwitchProps<T>"
          rows={[
            ["value", "T", "", "The selected option's value."],
            ["options", "SegmentedOption<T>[]", "", "{ value, text?, icon?, title?, disabled?, id? }"],
            ["onChange", "(value: T) => void", "", ""],
            ["fill", "boolean", "false", "Stretch to the container with equal segments."],
            ["aria-label", "string", "", "Name of the group."],
            ["id", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-segmented-switch", 'The group (role="radiogroup").'],
            ["ds-segmented-switch--fill", "Equal segments across the width."],
            ["ds-segmented-btn (.active)", 'Each option (role="radio").'],
          ]}
        />
      </>
    ),
  },
  {
    id: "switch",
    title: "Switch",
    group: "controls",
    icon: "toggle-on",
    summary: "On/off toggle switch with a square WinForms track. For labelled rows, see SettingsToggleRow.",
    imports: \`import { Switch } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Switch" code={code("switch-basic")}>
          <SwitchBasic />
        </Example>
        <PropsTable
          title="SwitchProps"
          rows={[
            ["checked", "boolean", "", ""],
            ["onChange", "(next: boolean) => void", "", "Called with the new value."],
            ["label", "JSX.Element", "", "Text after the track; a string label is also the accessible name."],
            ["aria-label", "string", "", "Accessible name without a visible label."],
            ["disabled", "boolean", "false", ""],
            ["title", "string", "", "Tooltip."],
            ["id / class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-switch (.checked)", 'The button (role="switch").'],
            ["ds-switch-track, ds-switch-thumb, ds-switch-label", "Its parts."],
          ]}
        />
      </>
    ),
  },
  {
    id: "checkbox",
    title: "Checkbox",
    group: "controls",
    icon: "check2-square",
    summary: "Native checkbox styled with appearance: none, supporting checked and indeterminate states from any framework.",
    imports: \`import { Checkbox } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Checkbox" desc="The first box is indeterminate while only one of the others is ticked." code={code("checkbox-basic")}>
          <CheckboxBasic />
        </Example>
        <Example title="Plain HTML" desc="The input itself is the box (appearance: none), so this markup needs no component." code={code("checkbox-html")}>
          <CheckboxHtml />
        </Example>
        <P>
          The box is 13px on desktop. In touch density and <code>mobile-dense</code>, the label expands to a touch-friendly row; in{" "}
          <code>mobile</code>, the box scales to 22px inside a 44px row.
        </P>
        <PropsTable
          title="CheckboxProps"
          rows={[
            ["checked", "boolean", "", "The box shows this until the parent passes a new value."],
            ["indeterminate", "boolean", "false", "The dash state; wins over checked. Set as the DOM property."],
            ["onChange", "(checked: boolean) => void", "", "Called with the new value."],
            ["text", "JSX.Element", "", "Text after the box."],
            ["aria-label", "string", "", "Accessible name without text."],
            ["disabled", "boolean", "false", "Dims the box and its text."],
            ["title", "string", "", "Tooltip on the label."],
            ["id", "string", "", "On the <input>."],
            ["class", "string", "", "On the <label>."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-check (.is-disabled)", "The <label>: box and text in a row. Dims when its input is disabled, or with is-disabled."],
            ["sw-check-input", 'The <input type="checkbox">, drawn as the box; usable alone.'],
            ["sw-check-text", "The text (optional)."],
          ]}
        />
      </>
    ),
  },
  {
    id: "radio-group",
    title: "RadioGroup",
    group: "controls",
    icon: "ui-radios",
    summary: "Stacked or wrapping radio buttons built on native inputs with full arrow-key navigation.",
    imports: \`import { RadioGroup } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Stacked" code={code("radio-basic")}>
          <RadioBasic />
        </Example>
        <Example title="In a row" desc="Options wrap onto the next line when they do not fit." code={code("radio-row")}>
          <RadioRow />
        </Example>
        <P>
          For two to four short choices in a toolbar or settings row, a SegmentedSwitch takes less room. Plain HTML works too:{" "}
          <code>{'<label class="sw-radio"><input type="radio" class="sw-radio-input" name="q"><span class="sw-radio-text">High</span></label>'}</code>.
        </P>
        <PropsTable
          title="RadioGroupProps<T>"
          rows={[
            ["value", "T", "", "The selected option's value."],
            ["options", "RadioOption<T>[]", "", "{ value, text, disabled? }"],
            ["onChange", "(value: T) => void", "", ""],
            ["name", "string", "generated", "Shared input name."],
            ["row", "boolean", "false", "A wrapping row instead of a column."],
            ["disabled", "boolean", "false", "Disables every option."],
            ["aria-label", "string", "", "Name of the group."],
            ["id / class", "string", "", "On the group."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-radio-group (--row)", 'The group (role="radiogroup"): a column, or a wrapping row.'],
            ["sw-radio (.is-disabled)", "The <label> of one option."],
            ["sw-radio-input", 'The <input type="radio">, drawn as the round box.'],
            ["sw-radio-text", "The option's text."],
          ]}
        />
      </>
    ),
  },
  {
    id: "numeric-up-down",
    title: "NumericUpDown",
    group: "controls",
    icon: "123",
    summary: "Numeric input with up/down stepper buttons, clamping, step snapping, and press-and-hold repeat.",
    imports: \`import { NumericUpDown } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example
          title="NumericUpDown"
          desc="Type and press Enter (or leave the box) to commit; Escape puts the value back. ArrowUp / ArrowDown step, PageUp / PageDown step ten times. Hold a button to repeat."
          code={code("numeric-basic")}
        >
          <NumericBasic />
        </Example>
        <P>
          In the mobile layout, the up and down buttons sit side by side at 40px each inside a 44px-tall input. Override the default width with a
          class or <code>--sw-spin-w</code>.
        </P>
        <PropsTable
          title="NumericUpDownProps"
          rows={[
            ["value", "number", "", "Shown with decimals places."],
            ["onChange", "(value: number) => void", "", "Called with the clamped, snapped value."],
            ["min / max", "number", "unbounded", ""],
            ["step", "number", "1", "Per arrow or button press; typed values snap to it, counted from min."],
            ["snap", "boolean", "true", "false: typed values are kept, rounded to decimals; only the arrows step."],
            ["decimals", "number", "0", "Decimal places shown."],
            ["disabled", "boolean", "false", ""],
            ["aria-label", "string", "", "Accessible name of the input (role spinbutton)."],
            ["title", "string", "", "Tooltip on the box."],
            ["id", "string", "", "On the <input>."],
            ["class", "string", "", "On the .sw-spin box."],
          ]}
        />
        <ClassTable
          rows={[
            ["sw-spin (.is-disabled)", "The bordered box; shows focus while the input has it."],
            ["input-field sw-spin-input", 'The <input inputmode="decimal">, borderless inside the box.'],
            ["sw-spin-btns", "The two buttons: stacked, or side by side in the mobile layout."],
            ["sw-spin-btn sw-spin-up / sw-spin-down", "Each button (tabindex -1); the triangle is drawn in CSS."],
          ]}
        />
      </>
    ),
  },
  {
    id: "select",
    title: "Select",
    group: "controls",
    icon: "menu-down",
    summary: "Styled native <select> that preserves its selected value even when options load asynchronously.",
    imports: \`import { Select } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Select" code={code("select-basic")}>
          <SelectBasic />
        </Example>
        <Example
          title="Options that arrive later"
          desc="The value is set before its option exists. Each option carries selected, so the select still shows Archive once the list loads (a plain value would show the first option)."
          code={code("select-async")}
        >
          <SelectAsync />
        </Example>
        <PropsTable
          title="SelectProps<T>"
          rows={[
            ["value", "T", "", ""],
            ["options", "{ value: T; label: string }[]", "", "May change or arrive after value."],
            ["onChange", "(value: T) => void", "", ""],
            ["disabled", "boolean", "false", ""],
            ["aria-label / title", "string", "", ""],
            ["id / class / style", "", "", ""],
          ]}
        />
        <ClassTable rows={[["input-field ds-select", "The <select>; any native select with these classes matches."]]} />
      </>
    ),
  },
  {
    id: "input-field",
    title: "InputField",
    group: "controls",
    icon: "input-cursor-text",
    summary: "Text input with an inline clear button, Enter/Escape callbacks, and a slot for a typeahead dropdown.",
    imports: \`import { InputField } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Search field" desc="Type, then press Enter or Escape, or click the clear button." code={code("input-basic")}>
          <InputBasic />
        </Example>
        <Example title="Variants" code={code("input-variants")}>
          <InputVariants />
        </Example>
        <P>In the mobile layout inputs use 16px text, so iOS does not zoom the page when one gets focus.</P>
        <PropsTable
          title="InputFieldProps"
          rows={[
            ["value", "string", '""', "Follows the parent; typing updates it locally in between."],
            ["onInput", "(value: string) => void", "", "Every keystroke, and \\"\\" on clear."],
            ["onEnter / onEscape", "() => void", "", "Enter (not while composing IME text) and Escape."],
            ["onClear", "() => void", "", "After the clear button empties the field."],
            ["placeholder", "string", "", "Also the accessible name unless aria-label is given."],
            ["noClear", "boolean", "false", "No clear button."],
            ["type", "string", '"text"', ""],
            ["disabled / autofocus", "boolean", "false", ""],
            ["inputmode / enterkeyhint / autocomplete", "string", "", "Passed to the <input>; pick the phone keyboard."],
            ["dropdown", "JSX.Element", "", "Rendered inside the wrapper, e.g. a typeahead list."],
            ["onKeyDown / onFocus / onBlur", "", "", ""],
            ["role, aria-autocomplete, aria-expanded, aria-controls, aria-activedescendant", "", "", "For combobox use."],
            ["class / style / wrapperClass / wrapperStyle", "", "", "The input and its .input-wrapper."],
            ["ref", "(el: HTMLInputElement) => void", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["input-wrapper (.has-value)", "The box around the input and its clear button."],
            ["input-field (.has-clear)", "The input; usable on any <input>, <select> or <textarea>."],
            ["input-clear-btn", "The clear button."],
          ]}
        />
      </>
    ),
  },
  {
    id: "context-menu",
    title: "ContextMenu",
    group: "controls",
    icon: "menu-button-wide",
    summary: "Floating menu with arrow-key and first-letter navigation, checkmarks, icons, and shortcuts. Becomes a bottom action sheet in the mobile layout.",
    imports: \`import { ContextMenu } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Context menu" code={code("context-menu")}>
          <ContextMenuDemo />
        </Example>
        <PropsTable
          title="ContextMenuProps"
          rows={[
            ["x / y", "number", "", "Viewport coordinates; clamped inside the window."],
            ["items", "ContextMenuItem[]", "", "{ label, action, icon?, shortcut?, checked?, danger?, disabled?, separator? }. separator draws a line above the item."],
            ["onClose", "() => void", "", "Escape, outside click, or just before an item's action runs. Focus returns to the opener."],
          ]}
        />
        <ClassTable rows={[["sw-menu, sw-menu-item, sw-menu-check, sw-menu-label, sw-menu-shortcut, sw-menu-sep", "Floating menu markup."], ["sw-menu-item--danger", "A destructive item."], ["sw-menu-backdrop", "Dims the page behind the action sheet (mobile layout only)."]]} />
      </>
    ),
  },
  {
    id: "field-row",
    title: "FieldRow",
    group: "controls",
    icon: "input-cursor-text",
    summary: "Label, control and value on one line, with every control starting at the same edge: property sheets, inspectors and dialogs.",
    imports: \`import { FieldRow } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Property sheet" desc="In the mobile layout the label goes above the control." code={code("field-row")}>
          <FieldRowDemo />
        </Example>
        <PropsTable
          title="FieldRowProps"
          rows={[
            ["label", "JSX.Element", "", ""],
            ["for", "string", "", "Id of the control, so a click on the label focuses it."],
            ["value", "JSX.Element", "", "Text at the end, e.g. what a slider's position means."],
            ["hint", "JSX.Element", "", "Muted line under the control."],
            ["inline", "boolean", "false", "For toolbars: as wide as its content, label beside the control in every layout."],
          ]}
        />
        <P>
          Set <code>--sw-field-label-w</code> on a container to change the label column of a whole sheet. For settings with a description and a switch, use SettingsRow.
        </P>
        <ClassTable rows={[["sw-field (--inline), sw-field-label, sw-field-value, sw-field-hint", "The row and its parts."]]} />
      </>
    ),
  },
  {
    id: "kbd",
    title: "Kbd",
    group: "controls",
    icon: "keyboard",
    summary: "A key combination as a key cap, for shortcut lists and shortcut editors.",
    imports: \`import { Kbd } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Key caps" code={code("kbd")}>
          <KbdDemo />
        </Example>
        <PropsTable
          title="KbdProps"
          rows={[
            ["keys", "string", "", 'Text on the cap, e.g. "Ctrl+Shift+K".'],
            ["conflict", "boolean", "false", "Red: another command has the same keys."],
            ["onRemove", "() => void", "", "Shows a remove button."],
          ]}
        />
        <ClassTable rows={[["sw-kbd (--conflict), sw-kbd-remove", "Key cap and its remove button."]]} />
      </>
    ),
  },
];
`,Ff=t({pages:()=>Op}),If=L(`<input id=field-title class=input-field value=Untitled>`),Lf=L(`<input id=field-volume type=range class=daw-range min=0 max=64>`),Rf=L(`<div><!><!><!><!>`),zf=L(`<div class=site-row><span>Press <!> to undo.</span><!><!>`),Bf=L(`<div class=site-row><span class=ds-muted></span><!>`),Vf=L(`<div class=site-row><!><!><!><!><!><!>`),Hf=L(`<div class=site-row><!><!>`),Uf=L(`<div class=site-row><!><span class=ds-muted> items left</span><!>`),Wf=L(`<div class=site-row><span class=ds-muted>value: `),Gf=L(`<div class=site-row>`),Kf=L(`<div class=site-row><!><!><!>`),qf=L(`<div class=site-col><!><!><!><!>`),Jf=L(`<div class=site-row><label class=sw-check><input type=checkbox class=sw-check-input checked><span class=sw-check-text>Plain HTML</span></label><label class=sw-check><input type=checkbox class=sw-check-input disabled><span class=sw-check-text>Disabled</span></label><input type=checkbox class=sw-check-input aria-label="A box without a label">`),Yf=L(`<div class=site-col><span class=ds-muted>value: `),Xf=L(`<div class=site-col><div class=site-row><span class=ds-muted>copies: </span></div><div class=site-row><span class=ds-muted>gain: <!> dB`),Zf=L(`<div class=site-row><!><span class=ds-muted>value: `),Qf=L(`<div class=site-col><span class=ds-muted>Last key: `),$f=L(`<div class=site-col><!><!><!>`),ep=L(`<code>&lt;Icon name=… />`),tp=L(`<code>mobile-dense`),np=L(`<code>mobile`),rp=L(`<code>&lt;label class="sw-radio">&lt;input type="radio" class="sw-radio-input" name="q">&lt;span class="sw-radio-text">High&lt;/span>&lt;/label>`),ip=L(`<code>--sw-spin-w`),ap=L(`<code>--sw-field-label-w`),op=Fd(Pf);function sp(){let[e,t]=M(48),[n,r]=M(16),[i,a]=M(`it`);var o=Rf(),s=o.firstChild,c=s.nextSibling,l=c.nextSibling,u=l.nextSibling;return U(o,N(rd,{label:`Title`,for:`field-title`,get children(){return If()}}),s),U(o,N(rd,{label:`Format`,for:`field-format`,hint:`Changing it can lose data.`,get children(){return N(rl,{id:`field-format`,get value(){return i()},onChange:a,options:[{value:`it`,label:`Impulse Tracker`},{value:`xm`,label:`FastTracker 2`}]})}}),c),U(o,N(rd,{label:`Channels`,for:`field-channels`,get children(){return N(wl,{id:`field-channels`,get value(){return n()},min:1,max:64,onChange:r})}}),l),U(o,N(rd,{label:`Volume`,for:`field-volume`,get value(){return`${e()} / 64`},get children(){var n=Lf();return n._$$input=e=>t(Number(e.currentTarget.value)),F(()=>e(),e=>{n.value=e??``}),n}}),u),o}function cp(){let[e,t]=M([`Ctrl+S`,`F2`]);var n=zf(),r=n.firstChild,i=r.firstChild.nextSibling,a=r.nextSibling,o=a.nextSibling;return U(r,N(md,{keys:`Ctrl+Z`}),i),U(n,()=>e().map(n=>N(md,{keys:n,onRemove:()=>t(e().filter(e=>e!==n))})),a),U(n,N(md,{keys:`Space`,conflict:!0,title:`Also used by Play`}),o),n}function lp(){let[e,t]=M(void 0),[n,r]=M(!0),[i,a]=M(`Right-click or press the button`);var o=Bf(),s=o.firstChild,c=s.nextSibling;return U(o,N(q,{text:`Open context menu`,onClick:e=>{let n=e.currentTarget.getBoundingClientRect();t({x:n.left,y:n.bottom+4})}}),s),U(s,i),U(o,(()=>{var i=I(()=>!!e());return()=>i()?N(wu,{get x(){return e().x},get y(){return e().y},"aria-label":`Clip actions`,onClose:()=>t(void 0),get items(){return[{label:`Split at playhead`,icon:`scissors`,shortcut:`S`,action:()=>a(`Split`)},{label:`Loop region`,checked:n(),action:()=>r(!n())},{label:`Delete`,icon:`trash`,danger:!0,shortcut:`Del`,separator:!0,action:()=>a(`Deleted`)}]}}):e()})(),c),o}function up(){var e=Vf(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return U(e,N(q,{text:`Default`}),t),U(e,N(q,{variant:`primary`,get icon(){return N(G,{name:`save`})},text:`Save`}),n),U(e,N(q,{variant:`danger`,get icon(){return N(G,{name:`trash`})},text:`Delete`}),r),U(e,N(q,{active:!0,text:`Active`}),i),U(e,N(q,{disabled:!0,text:`Disabled`}),a),U(e,N(q,{variant:`primary`,disabled:!0,text:`Disabled primary`}),o),e}function dp(){var e=Vf(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return U(e,N(q,{text:`Compact (default)`}),t),U(e,N(q,{size:`sm`,text:`Small`}),n),U(e,N(q,{size:`xs`,text:`Extra small`}),r),U(e,N(q,{get icon(){return N(G,{name:`gear`})},title:`Icon button`}),i),U(e,N(q,{size:`icon-sm`,get icon(){return N(G,{name:`x-lg`})},title:`Small icon button`}),a),U(e,N(q,{get icon(){return N(G,{name:`box-arrow-up-right`})},text:`Icon after`,reverse:!0}),o),e}function fp(){let[e,t]=M(!1),n=()=>{t(!0),setTimeout(()=>t(!1),1500)};var r=Hf(),i=r.firstChild,a=i.nextSibling;return U(r,N(q,{get loading(){return e()},get icon(){return N(G,{name:`cloud-arrow-down`})},get text(){return e()?`Downloading`:`Download`},onClick:n}),i),U(r,N(q,{get icon(){return N(G,{name:`arrow-clockwise`,spin:!0})},text:`Checking`}),a),r}function pp(){let[e,t]=M(3);var n=Uf(),r=n.firstChild,i=r.nextSibling,a=i.firstChild,o=i.nextSibling;return U(n,N($c,{get icon(){return N(G,{name:`trash`})},text:`Delete`,get disabled(){return e()===0},onConfirm:()=>void t(e()-1)}),r),U(n,N($c,{get icon(){return N(G,{name:`trash`})},title:`Delete`,get disabled(){return e()===0},onConfirm:()=>void t(e()-1)}),i),U(i,e,a),U(n,N(q,{size:`xs`,text:`Reset`,onClick:()=>t(3)}),o),n}function mp(){var e=Hf(),t=e.firstChild,n=t.nextSibling;return U(e,N(el,{get icon(){return N(G,{name:`folder2-open`})},children:`Library`}),t),U(e,N(el,{get icon(){return N(G,{name:`clock-history`})},children:`History`}),n),e}function hp(){let[e,t]=M(`rtl`);var n=Wf(),r=n.firstChild;return U(n,N(tl,{"aria-label":`Reading direction`,get value(){return e()},onChange:t,options:[{value:`ltr`,text:`LTR`},{value:`rtl`,text:`RTL`},{value:`ttb`,text:`Vertical`}]}),r),U(r,e,null),n}function gp(){let[e,t]=M(`grid`);var n=Gf();return U(n,N(tl,{"aria-label":`View`,get value(){return e()},onChange:t,get options(){return[{value:`grid`,icon:N(G,{name:`grid`}),title:`Grid`},{value:`list`,icon:N(G,{name:`list`}),title:`List`},{value:`table`,icon:N(G,{name:`table`}),title:`Table (not available)`,disabled:!0}]}})),n}function _p(){let[e,t]=M(`list`);return N(tl,{fill:!0,"aria-label":`View`,get value(){return e()},onChange:t,get options(){return[{value:`grid`,icon:N(G,{name:`grid`}),text:`Grid`},{value:`list`,icon:N(G,{name:`list`}),text:`List`}]}})}function vp(){let[e,t]=M(!0);var n=Kf(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return U(n,N(nl,{get checked(){return e()},onChange:t,label:`Open chapters in the reader`}),r),U(n,N(nl,{checked:!1,disabled:!0,label:`Disabled`}),i),U(n,N(nl,{get checked(){return e()},onChange:t,"aria-label":`No visible label`,title:`No visible label`}),a),n}function yp(){let[e,t]=M(!0),[n,r]=M(!1);var i=qf(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling,c=s.nextSibling;return U(i,N(vl,{text:`Export everything`,get checked(){return I(()=>!!e())()?n():e()},get indeterminate(){return e()!==n()},onChange:e=>{t(e),r(e)}}),a),U(i,N(vl,{text:`Subtitles`,get checked(){return e()},onChange:t}),o),U(i,N(vl,{text:`Raw audio`,get checked(){return n()},onChange:r}),s),U(i,N(vl,{text:`Disabled`,checked:!0,disabled:!0}),c),i}function bp(){return Jf()}function xp(){let[e,t]=M(`high`);var n=Yf(),r=n.firstChild;return U(n,N(yl,{"aria-label":`Quality`,get value(){return e()},onChange:t,options:[{value:`low`,text:`Low (smaller files)`},{value:`high`,text:`High`},{value:`lossless`,text:`Lossless`},{value:`raw`,text:`Raw (not available)`,disabled:!0}]}),r),U(r,e,null),n}function Sp(){let[e,t]=M(`both`);return N(yl,{row:!0,"aria-label":`Channel`,get value(){return e()},onChange:t,options:[{value:`left`,text:`Left`},{value:`right`,text:`Right`},{value:`both`,text:`Both`}]})}function Cp(){let[e,t]=M(4),[n,r]=M(-1.5);var i=Xf(),a=i.firstChild,o=a.firstChild,s=a.nextSibling,c=s.firstChild,l=c.firstChild.nextSibling;return U(a,N(wl,{"aria-label":`Copies`,get value(){return e()},min:1,max:99,onChange:t}),o),U(o,e,null),U(s,N(wl,{"aria-label":`Gain (dB)`,get value(){return n()},min:-24,max:24,step:.5,decimals:1,onChange:r}),c),U(c,n,l),U(i,N(wl,{"aria-label":`Disabled`,value:3,disabled:!0}),null),i}function wp(){let[e,t]=M(`ja`);var n=Zf(),r=n.firstChild,i=r.nextSibling;return U(n,N(rl,{"aria-label":`Language`,get value(){return e()},onChange:t,options:[{value:`en`,label:`English`},{value:`ja`,label:`日本語`},{value:`vi`,label:`Tiếng Việt`}]}),r),U(n,N(rl,{"aria-label":`Disabled`,value:`a`,disabled:!0,options:[{value:`a`,label:`Disabled`}]}),i),U(i,e,null),n}function Tp(){let[e,t]=M(`archive`),[n,r]=M([]),i=()=>{r([]),setTimeout(()=>r([{value:`inbox`,label:`Inbox`},{value:`archive`,label:`Archive`},{value:`trash`,label:`Trash`}]),800)};Yr(i);var a=Hf(),o=a.firstChild,s=o.nextSibling;return U(a,N(rl,{"aria-label":`Folder`,get value(){return e()},onChange:t,get options(){return n()}}),o),U(a,N(q,{size:`sm`,get icon(){return N(G,{name:`arrow-clockwise`})},text:`Reload list`,onClick:i}),s),a}function Ep(){let[e,t]=M(``),[n,r]=M(`nothing yet`);var i=Qf(),a=i.firstChild;return U(i,N(dl,{placeholder:`Search titles`,get value(){return e()},onInput:t,onEnter:()=>r(`Enter: "${e()}"`),onEscape:()=>r(`Escape`),onClear:()=>r(`Cleared`),enterkeyhint:`search`}),a),U(a,n,null),i}function Dp(){var e=$f(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling;return U(e,N(dl,{placeholder:`No clear button`,noClear:!0}),t),U(e,N(dl,{type:`number`,placeholder:`Offset (s)`,value:`0.120`,inputmode:`decimal`,noClear:!0,wrapperStyle:{width:`140px`}}),n),U(e,N(dl,{placeholder:`Disabled`,value:`Read only here`,disabled:!0}),r),e}var Op=[{id:`button`,title:`Button`,group:`controls`,icon:`hand-index`,summary:`Flat, 1px-bordered WinForms buttons with default, primary, and danger variants, five sizes, loading state, and two-click delete confirmation.`,imports:`import { Button, ConfirmDeleteButton, IconText, Icon } from "soulwindow/solid";`,render:()=>[N(J,{title:`Variants`,get code(){return op(`button-variants`)},get children(){return N(up,{})}}),N(J,{title:`Sizes`,desc:`Icon-only buttons are square. Button heights scale automatically with the active density and layout.`,get code(){return op(`button-sizes`)},get children(){return N(dp,{})}}),N(J,{title:`Loading and busy`,desc:`Setting loading replaces the icon with a spinner, sets aria-busy, and disables the button.`,get code(){return op(`button-loading`)},get children(){return N(fp,{})}}),N(J,{title:`ConfirmDeleteButton`,desc:`First click arms the button in red; a second click within 3 seconds runs onConfirm. Clicking elsewhere disarms it.`,get code(){return op(`confirm-delete`)},get children(){return N(pp,{})}}),N(J,{title:`IconText`,desc:`An icon and a label inline, for group-box titles and labels.`,get code(){return op(`icon-text`)},get children(){return N(mp,{})}}),N(Y,{title:`ButtonProps`,get rows(){return[[`text`,`JSX.Element`,``,`The label. Children work too.`],[`icon`,`JSX.Element`,``,[`Usually `,ep(),`. Without text the button is square.`]],[`variant`,`"default" | "primary" | "danger"`,`"default"`,`Primary takes the accent colour.`],[`size`,`"compact" | "sm" | "xs" | "icon" | "icon-sm"`,`"compact" / "icon"`,`Icon-only buttons default to icon.`],[`active`,`boolean`,`false`,`Pressed / selected look.`],[`loading`,`boolean`,`false`,`Spinner in place of the icon; disables the button.`],[`disabled`,`boolean`,`false`,``],[`reverse`,`boolean`,`false`,`Icon after the text.`],[`title`,`string`,``,`Tooltip (not shown on touch screens) and the accessible name of icon-only buttons.`],[`aria-label`,`string`,``,`Accessible name when text and title are not enough.`],[`onClick`,`(ev: MouseEvent) => void`,``,``],[`type`,`"button" | "submit" | "reset"`,`"button"`,``],[`class / classList / style`,``,``,`Extra classes and styles. A ds-btn-* class in class replaces size.`],[`textClass`,`string`,`"ds-btn-text"`,`Class of the text span.`],[`role, aria-checked, aria-pressed, aria-selected, aria-expanded, aria-haspopup`,``,``,`Passed to the <button>.`]]}}),N(Y,{title:`ConfirmDeleteButtonProps`,rows:[[`onConfirm`,`() => void | Promise<void>`,``,`Runs on the second click; the button shows a spinner while a promise is pending.`],[`confirmText`,`string`,`"Delete?"`,`Text while armed (text buttons only).`],[`…`,`ButtonProps`,``,`Everything else from Button except onClick and variant.`]]}),N(X,{rows:[[`win-button`,`The button itself; works on any <button> or <a>.`],[`primary / ds-btn-danger / active`,`Variant and pressed state.`],[`ds-btn-compact, ds-btn-sm, ds-btn-xs, ds-btn-icon, ds-btn-icon-sm`,`Sizes.`],[`ds-btn-loading, ds-btn-spinner`,`Loading state and its spinner.`],[`ds-icon-text`,`IconText.`]]})]},{id:`segmented-switch`,title:`SegmentedSwitch`,group:`controls`,icon:`toggles`,summary:`Joined radio-group buttons for picking one option from a small set. Supports text, icons, or both.`,imports:`import { SegmentedSwitch, Icon } from "soulwindow/solid";`,render:()=>[N(J,{title:`Text options`,get code(){return op(`segmented-text`)},get children(){return N(hp,{})}}),N(J,{title:`Icon options`,desc:`Give icon-only options a title: it is the tooltip and the accessible name. Options can be disabled.`,get code(){return op(`segmented-icons`)},get children(){return N(gp,{})}}),N(J,{title:`Fill the width`,get code(){return op(`segmented-fill`)},get children(){return N(_p,{})}}),N(Y,{title:`SegmentedSwitchProps<T>`,rows:[[`value`,`T`,``,`The selected option's value.`],[`options`,`SegmentedOption<T>[]`,``,`{ value, text?, icon?, title?, disabled?, id? }`],[`onChange`,`(value: T) => void`,``,``],[`fill`,`boolean`,`false`,`Stretch to the container with equal segments.`],[`aria-label`,`string`,``,`Name of the group.`],[`id`,`string`,``,``]]}),N(X,{rows:[[`ds-segmented-switch`,`The group (role="radiogroup").`],[`ds-segmented-switch--fill`,`Equal segments across the width.`],[`ds-segmented-btn (.active)`,`Each option (role="radio").`]]})]},{id:`switch`,title:`Switch`,group:`controls`,icon:`toggle-on`,summary:`On/off toggle switch with a square WinForms track. For labelled rows, see SettingsToggleRow.`,imports:`import { Switch } from "soulwindow/solid";`,render:()=>[N(J,{title:`Switch`,get code(){return op(`switch-basic`)},get children(){return N(vp,{})}}),N(Y,{title:`SwitchProps`,rows:[[`checked`,`boolean`,``,``],[`onChange`,`(next: boolean) => void`,``,`Called with the new value.`],[`label`,`JSX.Element`,``,`Text after the track; a string label is also the accessible name.`],[`aria-label`,`string`,``,`Accessible name without a visible label.`],[`disabled`,`boolean`,`false`,``],[`title`,`string`,``,`Tooltip.`],[`id / class`,`string`,``,``]]}),N(X,{rows:[[`ds-switch (.checked)`,`The button (role="switch").`],[`ds-switch-track, ds-switch-thumb, ds-switch-label`,`Its parts.`]]})]},{id:`checkbox`,title:`Checkbox`,group:`controls`,icon:`check2-square`,summary:`Native checkbox styled with appearance: none, supporting checked and indeterminate states from any framework.`,imports:`import { Checkbox } from "soulwindow/solid";`,render:()=>[N(J,{title:`Checkbox`,desc:`The first box is indeterminate while only one of the others is ticked.`,get code(){return op(`checkbox-basic`)},get children(){return N(yp,{})}}),N(J,{title:`Plain HTML`,desc:`The input itself is the box (appearance: none), so this markup needs no component.`,get code(){return op(`checkbox-html`)},get children(){return N(bp,{})}}),N(Z,{get children(){return[`The box is 13px on desktop. In touch density and `,tp(),`, the label expands to a touch-friendly row; in`,` `,np(),`, the box scales to 22px inside a 44px row.`]}}),N(Y,{title:`CheckboxProps`,rows:[[`checked`,`boolean`,``,`The box shows this until the parent passes a new value.`],[`indeterminate`,`boolean`,`false`,`The dash state; wins over checked. Set as the DOM property.`],[`onChange`,`(checked: boolean) => void`,``,`Called with the new value.`],[`text`,`JSX.Element`,``,`Text after the box.`],[`aria-label`,`string`,``,`Accessible name without text.`],[`disabled`,`boolean`,`false`,`Dims the box and its text.`],[`title`,`string`,``,`Tooltip on the label.`],[`id`,`string`,``,`On the <input>.`],[`class`,`string`,``,`On the <label>.`]]}),N(X,{rows:[[`sw-check (.is-disabled)`,`The <label>: box and text in a row. Dims when its input is disabled, or with is-disabled.`],[`sw-check-input`,`The <input type="checkbox">, drawn as the box; usable alone.`],[`sw-check-text`,`The text (optional).`]]})]},{id:`radio-group`,title:`RadioGroup`,group:`controls`,icon:`ui-radios`,summary:`Stacked or wrapping radio buttons built on native inputs with full arrow-key navigation.`,imports:`import { RadioGroup } from "soulwindow/solid";`,render:()=>[N(J,{title:`Stacked`,get code(){return op(`radio-basic`)},get children(){return N(xp,{})}}),N(J,{title:`In a row`,desc:`Options wrap onto the next line when they do not fit.`,get code(){return op(`radio-row`)},get children(){return N(Sp,{})}}),N(Z,{get children(){return[`For two to four short choices in a toolbar or settings row, a SegmentedSwitch takes less room. Plain HTML works too:`,` `,rp(),`.`]}}),N(Y,{title:`RadioGroupProps<T>`,rows:[[`value`,`T`,``,`The selected option's value.`],[`options`,`RadioOption<T>[]`,``,`{ value, text, disabled? }`],[`onChange`,`(value: T) => void`,``,``],[`name`,`string`,`generated`,`Shared input name.`],[`row`,`boolean`,`false`,`A wrapping row instead of a column.`],[`disabled`,`boolean`,`false`,`Disables every option.`],[`aria-label`,`string`,``,`Name of the group.`],[`id / class`,`string`,``,`On the group.`]]}),N(X,{rows:[[`sw-radio-group (--row)`,`The group (role="radiogroup"): a column, or a wrapping row.`],[`sw-radio (.is-disabled)`,`The <label> of one option.`],[`sw-radio-input`,`The <input type="radio">, drawn as the round box.`],[`sw-radio-text`,`The option's text.`]]})]},{id:`numeric-up-down`,title:`NumericUpDown`,group:`controls`,icon:`123`,summary:`Numeric input with up/down stepper buttons, clamping, step snapping, and press-and-hold repeat.`,imports:`import { NumericUpDown } from "soulwindow/solid";`,render:()=>[N(J,{title:`NumericUpDown`,desc:`Type and press Enter (or leave the box) to commit; Escape puts the value back. ArrowUp / ArrowDown step, PageUp / PageDown step ten times. Hold a button to repeat.`,get code(){return op(`numeric-basic`)},get children(){return N(Cp,{})}}),N(Z,{get children(){return[`In the mobile layout, the up and down buttons sit side by side at 40px each inside a 44px-tall input. Override the default width with a class or `,ip(),`.`]}}),N(Y,{title:`NumericUpDownProps`,rows:[[`value`,`number`,``,`Shown with decimals places.`],[`onChange`,`(value: number) => void`,``,`Called with the clamped, snapped value.`],[`min / max`,`number`,`unbounded`,``],[`step`,`number`,`1`,`Per arrow or button press; typed values snap to it, counted from min.`],[`snap`,`boolean`,`true`,`false: typed values are kept, rounded to decimals; only the arrows step.`],[`decimals`,`number`,`0`,`Decimal places shown.`],[`disabled`,`boolean`,`false`,``],[`aria-label`,`string`,``,`Accessible name of the input (role spinbutton).`],[`title`,`string`,``,`Tooltip on the box.`],[`id`,`string`,``,`On the <input>.`],[`class`,`string`,``,`On the .sw-spin box.`]]}),N(X,{rows:[[`sw-spin (.is-disabled)`,`The bordered box; shows focus while the input has it.`],[`input-field sw-spin-input`,`The <input inputmode="decimal">, borderless inside the box.`],[`sw-spin-btns`,`The two buttons: stacked, or side by side in the mobile layout.`],[`sw-spin-btn sw-spin-up / sw-spin-down`,`Each button (tabindex -1); the triangle is drawn in CSS.`]]})]},{id:`select`,title:`Select`,group:`controls`,icon:`menu-down`,summary:`Styled native <select> that preserves its selected value even when options load asynchronously.`,imports:`import { Select } from "soulwindow/solid";`,render:()=>[N(J,{title:`Select`,get code(){return op(`select-basic`)},get children(){return N(wp,{})}}),N(J,{title:`Options that arrive later`,desc:`The value is set before its option exists. Each option carries selected, so the select still shows Archive once the list loads (a plain value would show the first option).`,get code(){return op(`select-async`)},get children(){return N(Tp,{})}}),N(Y,{title:`SelectProps<T>`,rows:[[`value`,`T`,``,``],[`options`,`{ value: T; label: string }[]`,``,`May change or arrive after value.`],[`onChange`,`(value: T) => void`,``,``],[`disabled`,`boolean`,`false`,``],[`aria-label / title`,`string`,``,``],[`id / class / style`,``,``,``]]}),N(X,{rows:[[`input-field ds-select`,`The <select>; any native select with these classes matches.`]]})]},{id:`input-field`,title:`InputField`,group:`controls`,icon:`input-cursor-text`,summary:`Text input with an inline clear button, Enter/Escape callbacks, and a slot for a typeahead dropdown.`,imports:`import { InputField } from "soulwindow/solid";`,render:()=>[N(J,{title:`Search field`,desc:`Type, then press Enter or Escape, or click the clear button.`,get code(){return op(`input-basic`)},get children(){return N(Ep,{})}}),N(J,{title:`Variants`,get code(){return op(`input-variants`)},get children(){return N(Dp,{})}}),N(Z,{children:`In the mobile layout inputs use 16px text, so iOS does not zoom the page when one gets focus.`}),N(Y,{title:`InputFieldProps`,rows:[[`value`,`string`,`""`,`Follows the parent; typing updates it locally in between.`],[`onInput`,`(value: string) => void`,``,`Every keystroke, and "" on clear.`],[`onEnter / onEscape`,`() => void`,``,`Enter (not while composing IME text) and Escape.`],[`onClear`,`() => void`,``,`After the clear button empties the field.`],[`placeholder`,`string`,``,`Also the accessible name unless aria-label is given.`],[`noClear`,`boolean`,`false`,`No clear button.`],[`type`,`string`,`"text"`,``],[`disabled / autofocus`,`boolean`,`false`,``],[`inputmode / enterkeyhint / autocomplete`,`string`,``,`Passed to the <input>; pick the phone keyboard.`],[`dropdown`,`JSX.Element`,``,`Rendered inside the wrapper, e.g. a typeahead list.`],[`onKeyDown / onFocus / onBlur`,``,``,``],[`role, aria-autocomplete, aria-expanded, aria-controls, aria-activedescendant`,``,``,`For combobox use.`],[`class / style / wrapperClass / wrapperStyle`,``,``,`The input and its .input-wrapper.`],[`ref`,`(el: HTMLInputElement) => void`,``,``]]}),N(X,{rows:[[`input-wrapper (.has-value)`,`The box around the input and its clear button.`],[`input-field (.has-clear)`,`The input; usable on any <input>, <select> or <textarea>.`],[`input-clear-btn`,`The clear button.`]]})]},{id:`context-menu`,title:`ContextMenu`,group:`controls`,icon:`menu-button-wide`,summary:`Floating menu with arrow-key and first-letter navigation, checkmarks, icons, and shortcuts. Becomes a bottom action sheet in the mobile layout.`,imports:`import { ContextMenu } from "soulwindow/solid";`,render:()=>[N(J,{title:`Context menu`,get code(){return op(`context-menu`)},get children(){return N(lp,{})}}),N(Y,{title:`ContextMenuProps`,rows:[[`x / y`,`number`,``,`Viewport coordinates; clamped inside the window.`],[`items`,`ContextMenuItem[]`,``,`{ label, action, icon?, shortcut?, checked?, danger?, disabled?, separator? }. separator draws a line above the item.`],[`onClose`,`() => void`,``,`Escape, outside click, or just before an item's action runs. Focus returns to the opener.`]]}),N(X,{rows:[[`sw-menu, sw-menu-item, sw-menu-check, sw-menu-label, sw-menu-shortcut, sw-menu-sep`,`Floating menu markup.`],[`sw-menu-item--danger`,`A destructive item.`],[`sw-menu-backdrop`,`Dims the page behind the action sheet (mobile layout only).`]]})]},{id:`field-row`,title:`FieldRow`,group:`controls`,icon:`input-cursor-text`,summary:`Label, control and value on one line, with every control starting at the same edge: property sheets, inspectors and dialogs.`,imports:`import { FieldRow } from "soulwindow/solid";`,render:()=>[N(J,{title:`Property sheet`,desc:`In the mobile layout the label goes above the control.`,get code(){return op(`field-row`)},get children(){return N(sp,{})}}),N(Y,{title:`FieldRowProps`,rows:[[`label`,`JSX.Element`,``,``],[`for`,`string`,``,`Id of the control, so a click on the label focuses it.`],[`value`,`JSX.Element`,``,`Text at the end, e.g. what a slider's position means.`],[`hint`,`JSX.Element`,``,`Muted line under the control.`],[`inline`,`boolean`,`false`,`For toolbars: as wide as its content, label beside the control in every layout.`]]}),N(Z,{get children(){return[`Set `,ap(),` on a container to change the label column of a whole sheet. For settings with a description and a switch, use SettingsRow.`]}}),N(X,{rows:[[`sw-field (--inline), sw-field-label, sw-field-value, sw-field-hint`,`The row and its parts.`]]})]},{id:`kbd`,title:`Kbd`,group:`controls`,icon:`keyboard`,summary:`A key combination as a key cap, for shortcut lists and shortcut editors.`,imports:`import { Kbd } from "soulwindow/solid";`,render:()=>[N(J,{title:`Key caps`,get code(){return op(`kbd`)},get children(){return N(cp,{})}}),N(Y,{title:`KbdProps`,rows:[[`keys`,`string`,``,`Text on the cap, e.g. "Ctrl+Shift+K".`],[`conflict`,`boolean`,`false`,`Red: another command has the same keys.`],[`onRemove`,`() => void`,``,`Shows a remove button.`]]}),N(X,{rows:[[`sw-kbd (--conflict), sw-kbd-remove`,`Key cap and its remove button.`]]})]}];R([`input`]);var kp=`import { createSignal, For, onSettled, Show } from "solid-js";
import { Banner, BusyOverlay, Button, DropZone, EmptyState, ErrorRetryRow, GroupBox, Icon, ListItem, Loading, ProgressBar, ProgressLine, StatCard, Toast, ToastStack, useDelayedSpinner } from "../../../solid";
import { ClassTable, Example, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./feedback.tsx?raw";

const code = regions(source);

// #region toast-busy
function ToastStackDemo() {
  const [messages, setMessages] = createSignal<number[]>([]);
  let n = 0;
  return (
    <>
      <Button text="Add a toast" onClick={() => setMessages([...messages(), ++n].slice(-3))} />
      <ToastStack>
        <For each={messages()}>
          {(m) => (
            <Toast inline onDismiss={() => setMessages(messages().filter((x) => x !== m))}>
              Message {m}
            </Toast>
          )}
        </For>
      </ToastStack>
    </>
  );
}

function ToastAndBusyDemo() {
  return (
    <div class="site-col">
      <Toast inline tone="ok">Saved locally.</Toast>
      <Toast inline tone="error" actions={<Button size="xs" text="Keep both" />} onDismiss={() => {}}>
        Autosave failed.
      </Toast>
      <BusyOverlay inline title="Rendering mix…" progress={0.62} onCancel={() => {}} />
    </div>
  );
}
// #endregion

// #region banner-tones
function BannerTones() {
  return (
    <div class="site-col">
      <Banner icon="info-circle">A new version is available.</Banner>
      <Banner tone="ok" icon="check-circle">
        Saved.
      </Banner>
      <Banner tone="warn" icon="exclamation-triangle" actions={<Button size="xs" text="Details" />}>
        WebGPU is not available; prepare runs on the CPU.
      </Banner>
      <Banner tone="error" icon="x-octagon">
        Access to the library was lost. Reopen it.
      </Banner>
    </div>
  );
}
// #endregion

// #region loading-states
function LoadingStates() {
  return (
    <div class="site-col">
      <Loading inline message="Extracting pitch contour" />
      <div class="site-frame">
        <Loading message="Downloading model" />
      </div>
    </div>
  );
}
// #endregion

// #region empty-error
function EmptyAndError() {
  const [tries, setTries] = createSignal(0);
  return (
    <div class="site-col">
      <EmptyState icon="inbox">Nothing here yet.</EmptyState>
      <ErrorRetryRow message={\`The server did not answer (\${tries()} retries).\`} onRetry={() => setTries(tries() + 1)} />
    </div>
  );
}
// #endregion

// #region delayed-spinner
function DelayedSpinner() {
  const [loading, setLoading] = createSignal(false);
  const spinner = useDelayedSpinner(loading); // true only after 140 ms of loading
  const load = (ms: number) => {
    setLoading(true);
    setTimeout(() => setLoading(false), ms);
  };
  return (
    <div class="site-row">
      <Button text="Fast load (80 ms)" onClick={() => load(80)} />
      <Button text="Slow load (1.5 s)" onClick={() => load(1500)} />
      <Show when={spinner()} fallback={<span class="ds-muted">{loading() ? "loading, no spinner yet" : "idle"}</span>}>
        <Loading inline />
      </Show>
    </div>
  );
}
// #endregion

// #region progress-line
function ProgressLines() {
  return (
    <div class="site-frame">
      <ListItem
        leading={<Icon name="arrow-repeat" spin />}
        title={<div class="sw-clamp-2">A very long file name that does not fit on one line and so takes two before it ends in an ellipsis.flac</div>}
        body={
          <ProgressLine thin value={0.25}>
            Separating 3/12
          </ProgressLine>
        }
      />
    </div>
  );
}
// #endregion

// #region progress-bars
function ProgressBars() {
  const [value, setValue] = createSignal(0.42);
  onSettled(() => {
    const timer = setInterval(() => setValue((v) => (v >= 1 ? 0 : Math.round((v + 0.02) * 100) / 100)), 200);
    return () => clearInterval(timer);
  });
  return (
    <div class="site-col">
      <div class="ds-progress-col">
        <div class="ds-progress-header">
          <span>Exporting matte</span>
          <span class="ds-progress-pct">{Math.round(value() * 100)}%</span>
        </div>
        <ProgressBar value={value()} aria-label="Export progress" />
      </div>
      <ProgressBar aria-label="Loading model" />
      <ProgressBar thin value={0.7} aria-label="Download progress" />
      <ProgressBar thin error value={0.35} aria-label="Failed download" />
    </div>
  );
}
// #endregion

// #region drop-zone
function DropZoneDemo() {
  const [over, setOver] = createSignal(false);
  return (
    <GroupBox
      class={over() ? "ds-drop-active" : undefined}
      title="Import"
      actions={<Button size="xs" active={over()} text="Simulate drag" onClick={() => setOver(!over())} />}
    >
      <DropZone icon="file-earmark-arrow-down" active={over()}>
        Drop an image here
      </DropZone>
    </GroupBox>
  );
}
// #endregion

// #region stat-cards
function StatCards() {
  return (
    <div class="site-row">
      <StatCard value="1,284" label="Chapters" />
      <StatCard value="12" label="Series" variant="primary" />
      <StatCard value="96%" label="Cached" variant="success" />
      <StatCard value="5" label="Stale" variant="warning" />
      <StatCard value="3" label="Failed" variant="danger" />
      <StatCard value="–" label="Unknown" variant="neutral" />
    </div>
  );
}
// #endregion

// #region tag-pills
function TagPills() {
  return (
    <div class="site-row">
      <For each={["character", "copyright", "meta", "artist", "pairing", "status", "rank-3"]}>
        {(kind) => <span class={\`tag-pill tag-\${kind}\`}>{kind}</span>}
      </For>
    </div>
  );
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "banner",
    title: "Banner",
    group: "feedback",
    icon: "exclamation-square",
    summary: "Full-width inline notice banner in four semantic tones (info, ok, warn, error) with optional trailing actions.",
    imports: \`import { Banner } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Tones" desc='Error banners are announced right away (role="alert"); the others politely (role="status").' code={code("banner-tones")}>
          <BannerTones />
        </Example>
        <PropsTable
          title="BannerProps"
          rows={[
            ["children", "JSX.Element", "", "The message, one line."],
            ["tone", '"info" | "ok" | "warn" | "error"', '"info"', ""],
            ["icon", "string", "", "Bootstrap Icons name without bi-."],
            ["actions", "JSX.Element", "", "Small buttons at the end."],
          ]}
        />
        <ClassTable rows={[["ds-banner (--ok, --warn, --error), ds-banner-actions", "The banner and its actions."]]} />
      </>
    ),
  },
  {
    id: "loading",
    title: "Loading, empty and error",
    group: "feedback",
    icon: "hourglass-split",
    summary: "Spinning yin-yang indicator, empty state placeholder, retryable error row, and a delayed spinner hook that prevents flicker on fast loads.",
    imports: \`import { Loading, EmptyState, ErrorRetryRow, useDelayedSpinner } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Loading" desc="Say what is happening as a gerund; the ellipsis is added." code={code("loading-states")}>
          <LoadingStates />
        </Example>
        <Example title="Empty and error" code={code("empty-error")}>
          <EmptyAndError />
        </Example>
        <Example title="useDelayedSpinner" desc="Fast loads never flash a spinner. Try both buttons." code={code("delayed-spinner")}>
          <DelayedSpinner />
        </Example>
        <PropsTable
          title="Loading"
          rows={[
            ["message", "JSX.Element", '"Loading"', "What is happening."],
            ["inline", "boolean", "false", "Small and left-aligned, for panels and rows."],
          ]}
        />
        <PropsTable
          title="EmptyState, ErrorRetryRow, useDelayedSpinner"
          rows={[
            ["EmptyState icon / children", "string / JSX.Element", "", "Icon name and the message."],
            ["ErrorRetryRow message", "JSX.Element", "", 'role="alert"'],
            ["ErrorRetryRow onRetry", "() => void", "", ""],
            ["ErrorRetryRow retryText", "string", '"Retry"', ""],
            ["useDelayedSpinner(loading, delayMs)", "(Accessor<boolean>, number) => Accessor<boolean>", "140", "True once loading has stayed true for delayMs."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-loading-screen (--inline), ds-yinyang-spinner, ds-loading-text", "Loading."],
            ["ds-empty-state", "Empty state."],
            ["ds-error-row", "Error with retry."],
          ]}
        />
      </>
    ),
  },
  {
    id: "progress",
    title: "ProgressBar, ProgressLine and DropZone",
    group: "feedback",
    icon: "bar-chart-steps",
    summary: "Determinate and indeterminate progress bars, thin row-level progress lines, and a dashed drag-and-drop file target.",
    imports: \`import { ProgressBar, ProgressLine, DropZone } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Progress bars" desc="Leave value out for a busy bar. thin is a 3px line for under a row; error turns it red." code={code("progress-bars")}>
          <ProgressBars />
        </Example>
        <Example title="Progress line" desc="A short bar with its text beside it, for the body of a list row. sw-clamp-2 keeps a long name to two lines." code={code("progress-line")}>
          <ProgressLines />
        </Example>
        <Example
          title="Drop zone"
          desc="To light up a whole panel while files are over it, put ds-drop-active on the panel. isPointOver() in soulwindow/runtime does the hit test."
          code={code("drop-zone")}
        >
          <DropZoneDemo />
        </Example>
        <PropsTable
          title="ProgressBarProps"
          rows={[
            ["value", "number", "", "0..1, clamped. Undefined: busy."],
            ["thin", "boolean", "false", ""],
            ["error", "boolean", "false", ""],
            ["aria-label", "string", "", "Give every bar a name."],
            ["class / style", "", "", ""],
          ]}
        />
        <PropsTable title="ProgressLineProps" rows={[["children", "JSX.Element", "", "What runs now."], ["value / thin / error / aria-label", "", "", "As ProgressBar."]]} />
        <PropsTable
          title="DropZoneProps"
          rows={[
            ["children", "JSX.Element", "", "The line of text."],
            ["icon", "string", '"image"', ""],
            ["active", "boolean", "false", "Files are being dragged over it."],
            ["class / style", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-progress-track (--indeterminate, --thin, --error), ds-progress-fill", "Progress bar."],
            ["ds-progress-col, ds-progress-header, ds-progress-pct", "A label and percentage over a bar."],
            ["sw-progress-line, sw-progress-line-text", "Bar and text on one line."],
            ["ds-drop-zone, ds-drop-icon, ds-drop-active", "Drop target."],
            ["sw-checker", "Transparency checkerboard behind images."],
          ]}
        />
      </>
    ),
  },
  {
    id: "stat-card",
    title: "StatCard and tag pills",
    group: "feedback",
    icon: "123",
    summary: "Compact metric card in five semantic tones, plus colour-coded tag pills.",
    imports: \`import { StatCard } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Stat cards" code={code("stat-cards")}>
          <StatCards />
        </Example>
        <Example title="Tag pills" desc="Plain CSS: .tag-pill plus a kind class." code={code("tag-pills")}>
          <TagPills />
        </Example>
        <PropsTable
          title="StatCardProps"
          rows={[
            ["value", "JSX.Element", "", ""],
            ["label", "JSX.Element", "", ""],
            ["variant", '"primary" | "success" | "warning" | "danger" | "neutral"', "", "Colour of the value."],
          ]}
        />
        <ClassTable
          rows={[
            ["ds-stat-card (--primary …), ds-stat-val, ds-stat-lbl", "Stat card."],
            ["tag-pill + tag-character, tag-copyright, tag-meta, tag-artist, tag-pairing, tag-status, tag-rank-3", "Tag pills."],
          ]}
        />
      </>
    ),
  },
  {
    id: "toast-busy",
    title: "Toast and BusyOverlay",
    group: "feedback",
    icon: "chat-square-text",
    summary: "Transient status toasts and blocking progress overlays for long-running operations.",
    imports: \`import { Toast, ToastStack, BusyOverlay } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Toasts and busy overlay" desc="Shown inline here; omit inline to float over the viewport." code={code("toast-busy")}>
          <ToastAndBusyDemo />
        </Example>
        <Example title="Several toasts" desc="ToastStack keeps them from covering each other." code={code("toast-busy")}>
          <ToastStackDemo />
        </Example>
        <ClassTable
          rows={[
            ["sw-toast (--inline, --ok, --warn, --err), sw-toast-msg, sw-toast-actions", "Toast notification."],
            ["sw-toast-stack", "ToastStack: holds several inline toasts at the bottom of the window, the newest last."],
            ["sw-busy (--inline), sw-busy-card, sw-busy-title, sw-busy-actions", "Blocking progress overlay."],
          ]}
        />
      </>
    ),
  },
];
`,Ap=t({pages:()=>tm}),jp=L(`<div class=site-col><!><!><!>`),Mp=L(`<div class=site-col><!><!><!><!>`),Np=L(`<div class=site-col><div class=site-frame>`),Pp=L(`<div class=site-col><!><!>`),Fp=L(`<div class=site-row><!><!><!>`),Ip=L(`<span class=ds-muted>`),Lp=L(`<div class=site-frame>`),Rp=L(`<div class=sw-clamp-2>A very long file name that does not fit on one line and so takes two before it ends in an ellipsis.flac`),zp=L(`<div class=site-col><div class=ds-progress-col><div class=ds-progress-header><span>Exporting matte</span><span class=ds-progress-pct>%</span></div></div><!><!><!>`),Bp=L(`<div class=site-row><!><!><!><!><!><!>`),Vp=L(`<div class=site-row>`),Hp=L(`<span>`),Up=Fd(kp);function Wp(){let[e,t]=M([]),n=0;return[N(q,{text:`Add a toast`,onClick:()=>t([...e(),++n].slice(-3))}),N(_u,{get children(){return N(P,{get each(){return e()},children:n=>N(gu,{inline:!0,onDismiss:()=>t(e().filter(e=>e!==n)),get children(){return[`Message `,n]}})})}})]}function Gp(){var e=jp(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling;return U(e,N(gu,{inline:!0,tone:`ok`,children:`Saved locally.`}),t),U(e,N(gu,{inline:!0,tone:`error`,get actions(){return N(q,{size:`xs`,text:`Keep both`})},onDismiss:()=>{},children:`Autosave failed.`}),n),U(e,N(vu,{inline:!0,title:`Rendering mix…`,progress:.62,onCancel:()=>{}}),r),e}function Kp(){var e=Mp(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling;return U(e,N(fu,{icon:`info-circle`,children:`A new version is available.`}),t),U(e,N(fu,{tone:`ok`,icon:`check-circle`,children:`Saved.`}),n),U(e,N(fu,{tone:`warn`,icon:`exclamation-triangle`,get actions(){return N(q,{size:`xs`,text:`Details`})},children:`WebGPU is not available; prepare runs on the CPU.`}),r),U(e,N(fu,{tone:`error`,icon:`x-octagon`,children:`Access to the library was lost. Reopen it.`}),i),e}function qp(){var e=Np(),t=e.firstChild;return U(e,N(lu,{inline:!0,message:`Extracting pitch contour`}),t),U(t,N(lu,{message:`Downloading model`})),e}function Jp(){let[e,t]=M(0);var n=Pp(),r=n.firstChild,i=r.nextSibling;return U(n,N(uu,{icon:`inbox`,children:`Nothing here yet.`}),r),U(n,N(du,{get message(){return`The server did not answer (${e()} retries).`},onRetry:()=>t(e()+1)}),i),n}function Yp(){let[e,t]=M(!1),n=cu(e),r=e=>{t(!0),setTimeout(()=>t(!1),e)};var i=Fp(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling;return U(i,N(q,{text:`Fast load (80 ms)`,onClick:()=>r(80)}),a),U(i,N(q,{text:`Slow load (1.5 s)`,onClick:()=>r(1500)}),o),U(i,(()=>{var t=I(()=>!!n());return()=>t()?N(lu,{inline:!0}):(()=>{var t=Ip();return U(t,()=>e()?`loading, no spinner yet`:`idle`),t})()})(),s),i}function Xp(){var e=Lp();return U(e,N(Wl,{get leading(){return N(G,{name:`arrow-repeat`,spin:!0})},get title(){return Rp()},get body(){return N(mu,{thin:!0,value:.25,children:`Separating 3/12`})}})),e}function Zp(){let[e,t]=M(.42);Yr(()=>{let e=setInterval(()=>t(e=>e>=1?0:Math.round((e+.02)*100)/100),200);return()=>clearInterval(e)});var n=zp(),r=n.firstChild,i=r.firstChild.firstChild.nextSibling,a=i.firstChild,o=r.nextSibling,s=o.nextSibling,c=s.nextSibling;return U(i,()=>Math.round(e()*100),a),U(r,N(pu,{get value(){return e()},"aria-label":`Export progress`}),null),U(n,N(pu,{"aria-label":`Loading model`}),o),U(n,N(pu,{thin:!0,value:.7,"aria-label":`Download progress`}),s),U(n,N(pu,{thin:!0,error:!0,value:.35,"aria-label":`Failed download`}),c),n}function Qp(){let[e,t]=M(!1);return N(cl,{get class(){return e()?`ds-drop-active`:void 0},title:`Import`,get actions(){return N(q,{size:`xs`,get active(){return e()},text:`Simulate drag`,onClick:()=>t(!e())})},get children(){return N(hu,{icon:`file-earmark-arrow-down`,get active(){return e()},children:`Drop an image here`})}})}function $p(){var e=Bp(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling,a=i.nextSibling,o=a.nextSibling;return U(e,N(il,{value:`1,284`,label:`Chapters`}),t),U(e,N(il,{value:`12`,label:`Series`,variant:`primary`}),n),U(e,N(il,{value:`96%`,label:`Cached`,variant:`success`}),r),U(e,N(il,{value:`5`,label:`Stale`,variant:`warning`}),i),U(e,N(il,{value:`3`,label:`Failed`,variant:`danger`}),a),U(e,N(il,{value:`–`,label:`Unknown`,variant:`neutral`}),o),e}function em(){var e=Vp();return U(e,N(P,{each:[`character`,`copyright`,`meta`,`artist`,`pairing`,`status`,`rank-3`],children:e=>(()=>{var t=Hp();return U(t,e),F(()=>`tag-pill tag-${e}`,(e,n)=>{B(t,e,n)}),t})()})),e}var tm=[{id:`banner`,title:`Banner`,group:`feedback`,icon:`exclamation-square`,summary:`Full-width inline notice banner in four semantic tones (info, ok, warn, error) with optional trailing actions.`,imports:`import { Banner } from "soulwindow/solid";`,render:()=>[N(J,{title:`Tones`,desc:`Error banners are announced right away (role="alert"); the others politely (role="status").`,get code(){return Up(`banner-tones`)},get children(){return N(Kp,{})}}),N(Y,{title:`BannerProps`,rows:[[`children`,`JSX.Element`,``,`The message, one line.`],[`tone`,`"info" | "ok" | "warn" | "error"`,`"info"`,``],[`icon`,`string`,``,`Bootstrap Icons name without bi-.`],[`actions`,`JSX.Element`,``,`Small buttons at the end.`]]}),N(X,{rows:[[`ds-banner (--ok, --warn, --error), ds-banner-actions`,`The banner and its actions.`]]})]},{id:`loading`,title:`Loading, empty and error`,group:`feedback`,icon:`hourglass-split`,summary:`Spinning yin-yang indicator, empty state placeholder, retryable error row, and a delayed spinner hook that prevents flicker on fast loads.`,imports:`import { Loading, EmptyState, ErrorRetryRow, useDelayedSpinner } from "soulwindow/solid";`,render:()=>[N(J,{title:`Loading`,desc:`Say what is happening as a gerund; the ellipsis is added.`,get code(){return Up(`loading-states`)},get children(){return N(qp,{})}}),N(J,{title:`Empty and error`,get code(){return Up(`empty-error`)},get children(){return N(Jp,{})}}),N(J,{title:`useDelayedSpinner`,desc:`Fast loads never flash a spinner. Try both buttons.`,get code(){return Up(`delayed-spinner`)},get children(){return N(Yp,{})}}),N(Y,{title:`Loading`,rows:[[`message`,`JSX.Element`,`"Loading"`,`What is happening.`],[`inline`,`boolean`,`false`,`Small and left-aligned, for panels and rows.`]]}),N(Y,{title:`EmptyState, ErrorRetryRow, useDelayedSpinner`,rows:[[`EmptyState icon / children`,`string / JSX.Element`,``,`Icon name and the message.`],[`ErrorRetryRow message`,`JSX.Element`,``,`role="alert"`],[`ErrorRetryRow onRetry`,`() => void`,``,``],[`ErrorRetryRow retryText`,`string`,`"Retry"`,``],[`useDelayedSpinner(loading, delayMs)`,`(Accessor<boolean>, number) => Accessor<boolean>`,`140`,`True once loading has stayed true for delayMs.`]]}),N(X,{rows:[[`ds-loading-screen (--inline), ds-yinyang-spinner, ds-loading-text`,`Loading.`],[`ds-empty-state`,`Empty state.`],[`ds-error-row`,`Error with retry.`]]})]},{id:`progress`,title:`ProgressBar, ProgressLine and DropZone`,group:`feedback`,icon:`bar-chart-steps`,summary:`Determinate and indeterminate progress bars, thin row-level progress lines, and a dashed drag-and-drop file target.`,imports:`import { ProgressBar, ProgressLine, DropZone } from "soulwindow/solid";`,render:()=>[N(J,{title:`Progress bars`,desc:`Leave value out for a busy bar. thin is a 3px line for under a row; error turns it red.`,get code(){return Up(`progress-bars`)},get children(){return N(Zp,{})}}),N(J,{title:`Progress line`,desc:`A short bar with its text beside it, for the body of a list row. sw-clamp-2 keeps a long name to two lines.`,get code(){return Up(`progress-line`)},get children(){return N(Xp,{})}}),N(J,{title:`Drop zone`,desc:`To light up a whole panel while files are over it, put ds-drop-active on the panel. isPointOver() in soulwindow/runtime does the hit test.`,get code(){return Up(`drop-zone`)},get children(){return N(Qp,{})}}),N(Y,{title:`ProgressBarProps`,rows:[[`value`,`number`,``,`0..1, clamped. Undefined: busy.`],[`thin`,`boolean`,`false`,``],[`error`,`boolean`,`false`,``],[`aria-label`,`string`,``,`Give every bar a name.`],[`class / style`,``,``,``]]}),N(Y,{title:`ProgressLineProps`,rows:[[`children`,`JSX.Element`,``,`What runs now.`],[`value / thin / error / aria-label`,``,``,`As ProgressBar.`]]}),N(Y,{title:`DropZoneProps`,rows:[[`children`,`JSX.Element`,``,`The line of text.`],[`icon`,`string`,`"image"`,``],[`active`,`boolean`,`false`,`Files are being dragged over it.`],[`class / style`,``,``,``]]}),N(X,{rows:[[`ds-progress-track (--indeterminate, --thin, --error), ds-progress-fill`,`Progress bar.`],[`ds-progress-col, ds-progress-header, ds-progress-pct`,`A label and percentage over a bar.`],[`sw-progress-line, sw-progress-line-text`,`Bar and text on one line.`],[`ds-drop-zone, ds-drop-icon, ds-drop-active`,`Drop target.`],[`sw-checker`,`Transparency checkerboard behind images.`]]})]},{id:`stat-card`,title:`StatCard and tag pills`,group:`feedback`,icon:`123`,summary:`Compact metric card in five semantic tones, plus colour-coded tag pills.`,imports:`import { StatCard } from "soulwindow/solid";`,render:()=>[N(J,{title:`Stat cards`,get code(){return Up(`stat-cards`)},get children(){return N($p,{})}}),N(J,{title:`Tag pills`,desc:`Plain CSS: .tag-pill plus a kind class.`,get code(){return Up(`tag-pills`)},get children(){return N(em,{})}}),N(Y,{title:`StatCardProps`,rows:[[`value`,`JSX.Element`,``,``],[`label`,`JSX.Element`,``,``],[`variant`,`"primary" | "success" | "warning" | "danger" | "neutral"`,``,`Colour of the value.`]]}),N(X,{rows:[[`ds-stat-card (--primary …), ds-stat-val, ds-stat-lbl`,`Stat card.`],[`tag-pill + tag-character, tag-copyright, tag-meta, tag-artist, tag-pairing, tag-status, tag-rank-3`,`Tag pills.`]]})]},{id:`toast-busy`,title:`Toast and BusyOverlay`,group:`feedback`,icon:`chat-square-text`,summary:`Transient status toasts and blocking progress overlays for long-running operations.`,imports:`import { Toast, ToastStack, BusyOverlay } from "soulwindow/solid";`,render:()=>[N(J,{title:`Toasts and busy overlay`,desc:`Shown inline here; omit inline to float over the viewport.`,get code(){return Up(`toast-busy`)},get children(){return N(Gp,{})}}),N(J,{title:`Several toasts`,desc:`ToastStack keeps them from covering each other.`,get code(){return Up(`toast-busy`)},get children(){return N(Wp,{})}}),N(X,{rows:[[`sw-toast (--inline, --ok, --warn, --err), sw-toast-msg, sw-toast-actions`,`Toast notification.`],[`sw-toast-stack`,`ToastStack: holds several inline toasts at the bottom of the window, the newest last.`],[`sw-busy (--inline), sw-busy-card, sw-busy-title, sw-busy-actions`,`Blocking progress overlay.`]]})]}],nm=`import { For, createSignal } from "solid-js";
import { Button, GroupBox, Icon, IconText, InputField, LayoutSwitch, Modal, ProgressBar, SegmentedSwitch, Switch, useSoulWindow } from "../../../solid";
import { sw } from "../sw";
import { DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./foundations.tsx?raw";

const code = regions(source);

/** A few controls to watch while switching themes, accents and densities. */
function Sample() {
  return (
    <div class="site-row">
      <Button text="Default" />
      <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
      <Switch checked={true} label="On" />
      <InputField placeholder="Input" noClear wrapperStyle={{ width: "120px" }} />
      <a href="#/themes">A link</a>
    </div>
  );
}

// #region theme
function ThemePicker() {
  const s = useSoulWindow(sw);
  return (
    <SegmentedSwitch
      aria-label="Theme"
      value={s.theme()}
      onChange={(id) => sw.setTheme(id)}
      options={Object.entries(sw.themes).map(([id, t]) => ({ value: id, text: t.label }))}
    />
  );
}
// #endregion

// #region accent
function AccentPicker() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-row">
      <span class="site-swatches" role="group" aria-label="Accent colour">
        <For each={sw.kit.PRESETS}>
          {(p) => (
            <button
              class="site-swatch"
              style={{ background: p.hex }}
              title={p.label}
              aria-label={p.label}
              aria-pressed={s.accent() === p.id ? "true" : "false"}
              onClick={() => sw.setAccent(p.id)}
            />
          )}
        </For>
      </span>
      <input
        type="color"
        class="site-color"
        aria-label="Any colour"
        title="Any colour"
        value={sw.kit.resolveHex(s.accent())}
        onInput={(ev) => sw.setAccent(ev.currentTarget.value)}
      />
      <span class="ds-muted">accent: {s.accent()}</span>
    </div>
  );
}
// #endregion

// #region density
function DensityPicker() {
  const s = useSoulWindow(sw);
  return (
    <SegmentedSwitch
      aria-label="Density"
      value={s.density()}
      onChange={(d) => sw.setDensity(d)}
      options={[
        { value: "compact", text: "Compact" },
        { value: "comfortable", text: "Comfortable" },
        { value: "touch", text: "Touch" },
      ]}
    />
  );
}
// #endregion

// #region aero
// main.tsx (and the same options in vite.config.ts, so the boot script agrees)
// import "soulwindow/css";
// import "soulwindow/css/themes/aero.css";
// import { AERO_THEME, DEFAULT_THEMES, createSoulWindow } from "soulwindow/runtime";
// const sw = createSoulWindow({
//   themes: { ...DEFAULT_THEMES, aero: AERO_THEME },
//   themeAliases: { windows7: "aero" }, // optional: an old saved id becomes Aero
// });
function AeroSample() {
  const [open, setOpen] = createSignal(false);
  const [view, setView] = createSignal("grid");
  const [on, setOn] = createSignal(true);
  return (
    <GroupBox title={<IconText icon={<Icon name="window" />}>Aero</IconText>}>
      <div class="site-col">
        <div class="site-row">
          <Button text="Default" />
          <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
          <Button active text="Selected" />
          <Button variant="danger" text="Delete" />
          <Button text="Open dialog" onClick={() => setOpen(true)} />
        </div>
        <div class="site-row">
          <SegmentedSwitch
            aria-label="View"
            value={view()}
            onChange={setView}
            options={[
              { value: "grid", text: "Grid" },
              { value: "list", text: "List" },
            ]}
          />
          <Switch checked={on()} onChange={setOn} label="Glass" />
          <InputField placeholder="Search" wrapperStyle={{ width: "160px" }} />
        </div>
        <ProgressBar value={0.6} aria-label="Download" />
      </div>
      <Modal
        open={open()}
        title={<IconText icon={<Icon name="window" />}>Aero dialog</IconText>}
        width={360}
        onClose={() => setOpen(false)}
        footer={<Button variant="primary" text="OK" onClick={() => setOpen(false)} />}
      >
        Glass header, ruby close button, pale body.
      </Modal>
    </GroupBox>
  );
}
// #endregion

function AeroTry() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-row">
      <Button variant={s.theme() === "aero" ? "default" : "primary"} text={s.theme() === "aero" ? "Back to light" : "Try Aero"} onClick={() => sw.setTheme(s.theme() === "aero" ? "light" : "aero")} />
      <span class="ds-muted">Theme now: {sw.themes[s.theme()]?.label ?? s.theme()}</span>
    </div>
  );
}

const AERO_TINTS = ["--sw-aero-light", "--sw-aero-mid", "--sw-aero-dark", "--sw-aero-hover-1", "--sw-aero-pressed-1", "--sw-aero-glass-1", "--sw-aero-wall-1", "--sw-aero-taskbar-1"];

function AeroTints() {
  const value = useTokenValue();
  return (
    <div class="site-tokens">
      <For each={AERO_TINTS}>
        {(name) => (
          <div class="site-token" title={\`\${name}: \${value(name)}\`}>
            <span class="site-chip" style={{ background: \`var(\${name})\` }} />
            <code>{name}</code>
            <span class="ds-muted site-token-value">{value(name)}</span>
          </div>
        )}
      </For>
    </div>
  );
}

const COLOR_TOKENS: [string, string[]][] = [
  ["Surfaces", ["--sys-control-bg", "--sys-window-bg", "--sys-card-bg", "--sys-menu-bg", "--sys-status-bg", "--sys-hover-bg", "--sys-bg-active"]],
  ["Text", ["--sys-control-text", "--sys-text-secondary", "--sys-text-muted", "--sys-link", "--sys-highlight-text"]],
  ["Lines", ["--sys-border-light", "--sys-border-medium", "--sys-border-dark", "--sys-border-focus", "--sys-button-border"]],
  ["Accent", ["--sys-accent", "--sys-primary", "--sys-highlight-bg", "--sys-button-hover", "--sys-button-active"]],
  ["Status", ["--sw-ok", "--sw-warn", "--sw-err", "--ds-danger-bg", "--ds-status-fresh-bg", "--ds-status-stale-bg"]],
];

const SIZE_TOKENS: [string, string][] = [
  ["--sw-control-h", "Buttons, inputs, selects, segmented switches, sub-tabs"],
  ["--sw-control-h-sm", "Buttons in group-box headers"],
  ["--sw-icon-btn", "Square icon-only buttons"],
  ["--sw-row-action", "Action buttons at the end of a list row"],
  ["--sw-font-base", "Body text"],
  ["--sw-header-h", "Dialog and sheet header"],
  ["--sw-appbar-h", "App bar, without the safe area"],
  ["--sw-bottom-nav-h", "Bottom nav items, without the safe area"],
  ["--sw-gutter", "Side margin of .sw-app-main"],
  ["--sw-row-pad", "List row padding"],
];

const SPACE_TOKENS = ["--sw-space-1", "--sw-space-2", "--sw-space-3", "--sw-space-4", "--sw-space-5", "--sw-space-6"];

/** The computed value of a custom property; re-read whenever the theme, accent, density or layout changes. */
function useTokenValue() {
  const s = useSoulWindow(sw);
  return (name: string) => (s.theme(), s.accent(), s.density(), s.layout(), getComputedStyle(document.documentElement).getPropertyValue(name).trim());
}

function ColorTokens() {
  const value = useTokenValue();
  return (
    <For each={COLOR_TOKENS}>
      {([group, names]) => (
        <>
          <div class="ds-label-sm">{group}</div>
          <div class="site-tokens">
            <For each={names}>
              {(name) => (
                <div class="site-token" title={\`\${name}: \${value(name)}\`}>
                  <span class="site-chip" style={{ background: \`var(\${name})\` }} />
                  <code>{name}</code>
                  <span class="ds-muted site-token-value">{value(name)}</span>
                </div>
              )}
            </For>
          </div>
        </>
      )}
    </For>
  );
}

function SizeTokens() {
  const value = useTokenValue();
  return (
    <DocTable
      aria-label="Size tokens"
      headers={["Token", "Now", "Used for"]}
      rows={SIZE_TOKENS.map(([name, use]) => [<code>{name}</code>, <code>{value(name)}</code>, use])}
    />
  );
}

function SpaceTokens() {
  const value = useTokenValue();
  return (
    <div class="site-col">
      <For each={SPACE_TOKENS}>
        {(name) => (
          <div class="site-row">
            <code class="site-space-name">{name}</code>
            <span class="site-space-bar" style={{ width: \`var(\${name})\` }} />
            <span class="ds-muted">{value(name)}</span>
          </div>
        )}
      </For>
    </div>
  );
}

export const pages: PageDef[] = [
  {
    id: "themes",
    title: "Themes and accents",
    group: "foundations",
    icon: "palette",
    summary: "Light, dark, and high-contrast themes, opt-in Windows 7 Aero, and any accent colour. Themes only override tokens, so components need no per-theme CSS.",
    imports: \`import { createSoulWindow } from "soulwindow/runtime";\`,
    render: () => (
      <>
        <Example title="Theme" desc="Selections are persisted to localStorage. By default, the theme follows the OS light or dark preference." code={code("theme")}>
          <ThemePicker />
          <Sample />
        </Example>
        <Example
          title="Accent colour"
          desc="Pick a preset or any hex value. SoulWindow derives hover, pressed, focus and link shades per theme, and picks black or white button text; when white is the better fit the fill is darkened just enough to keep 4.5:1."
          code={code("accent")}
        >
          <AccentPicker />
          <Sample />
        </Example>
        <PropsTable
          title="Controller API (createSoulWindow)"
          rows={[
            ["theme() / setTheme(id)", "string", "", "Current theme ID; setTheme() persists the choice."],
            ["cycleTheme()", "", "", "Switches to the next theme in the registry."],
            ["isDark()", "boolean", "", "True when the active theme is dark or high-contrast."],
            ["accent() / setAccent(color)", "string", '"default"', 'Preset ID (e.g. "pink"), "default", or any hex colour.'],
            ["themes / kit.PRESETS", "", "", "Theme registry and built-in accent presets."],
            ["kit.accentFill(color)", "{ bg, text }", "", "Any colour as a button fill and its text, at 4.5:1 or more."],
            ["kit.contrastText(hex)", '"#000000" | "#ffffff"', "", "Text for a background you cannot change (a swatch, a user's tag colour)."],
            ["kit.contrastRatio(a, b) / kit.ensureContrast(hex, against, min)", "number / string", "", "WCAG 2 ratio, and a colour moved only as far as the ratio needs."],
            ["subscribe(fn)", "() => void", "", "Runs on every change and returns an unsubscribe function. In Solid, use useSoulWindow(sw)."],
          ]}
        />
        <P>
          To add a custom theme, pass it in <code>themes</code> to <code>createSoulWindow()</code> and the Vite plugin, and define a matching{" "}
          <code>:root[data-theme="id"]</code> block inside <code>@layer themes</code>. Themes can override both colours and skin tokens (such as{" "}
          <code>--sw-button-bg</code>, <code>--sw-modal-header-bg</code>, and <code>--sw-appbar-bg</code>) without touching component CSS. See{" "}
          <a href="#/aero">Aero</a> for a complete example.
        </P>
      </>
    ),
  },
  {
    id: "aero",
    title: "Aero",
    group: "foundations",
    icon: "window",
    summary: "Optional Windows 7-inspired theme with gradient buttons, glass headers, and a taskbar bottom bar. Enabled with one CSS import and one registry entry.",
    imports: \`import "soulwindow/css/themes/aero.css";\\nimport { AERO_THEME, DEFAULT_THEMES } from "soulwindow/runtime";\`,
    render: () => (
      <>
        <Example title="Aero theme" desc="Aero is opt-in so apps that don't use it pay zero CSS overhead. It adapts to every accent colour and density." code={code("aero")}>
          <AeroTry />
          <AeroSample />
        </Example>
        <Example
          title="Accent tints"
          desc="The runtime computes --sw-aero-* tints from the active accent so custom Aero chrome stays in sync."
          code={\`.my-titlebar {\\n  background: var(--sw-aero-glass);\\n  color: var(--sw-aero-glass-text);\\n}\`}
        >
          <AeroTints />
        </Example>
        <DocTable
          aria-label="Aero pieces"
          headers={["Piece", "Role"]}
          rows={[
            [<code>css/themes/aero.css</code>, "Defines colours and skin tokens for :root[data-theme=\\"aero\\"] in @layer themes."],
            [<code>AERO_THEME</code>, "Registry definition with label, boot background, and browser theme-color."],
            [<code>family: "aero"</code>, "Uses light-theme accent rules with slightly darker primaries so white text stays legible on gradients."],
            [<code>--sw-aero-*</code>, "Computed accent tints (light, mid, dark, hover, pressed, glass, wallpaper, taskbar) used by aero.css."],
            [<code>themeAliases</code>, 'Optional migration map for legacy saved theme IDs, e.g. { windows7: "aero" }.'],
          ]}
        />
      </>
    ),
  },
  {
    id: "density-layout",
    title: "Density and layout",
    group: "foundations",
    icon: "aspect-ratio",
    summary: "Density controls sizing scales (compact, comfortable, touch), while Layout switches between desktop and mobile arrangements.",
    imports: \`import { createSoulWindow } from "soulwindow/runtime";\\nimport { LayoutSwitch } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Density" desc='Density is not persisted across sessions; set density: "auto" to pick touch density automatically on coarse-pointer devices.' code={code("density")}>
          <DensityPicker />
          <Sample />
        </Example>
        <DocTable
          aria-label="Densities"
          headers={["Density", "Use case"]}
          rows={[
            [<b>Compact</b>, "Dense editor panels and toolbars (used by the pro layer)."],
            [<b>Comfortable</b>, "Standard desktop applications (24px controls)."],
            [<b>Touch</b>, "WinForms look with larger 32px row actions, scrollable tab rows, stacked settings, and full-screen dialogs."],
          ]}
        />
        <GroupBoxLayout />
      </>
    ),
  },
  {
    id: "tokens",
    title: "Tokens",
    group: "foundations",
    icon: "droplet-half",
    summary: "CSS custom properties for colours, sizes, and spacing—live-updated as you switch themes, accents, and layouts.",
    render: () => (
      <>
        <Example title="Colour tokens" desc="Values follow the theme and accent: switch them in the toolbar and watch." code={\`.my-panel {\\n  background: var(--sys-window-bg);\\n  border: 1px solid var(--sys-border-dark);\\n  color: var(--sys-control-text);\\n}\`}>
          <ColorTokens />
        </Example>
        <Example title="Size tokens" desc="Values follow the density and the layout." code={\`.my-toolbar .win-button {\\n  height: var(--sw-control-h);\\n}\`}>
          <SizeTokens />
        </Example>
        <Example title="Spacing" code={\`.my-row {\\n  display: flex;\\n  gap: var(--sw-space-3);\\n}\`}>
          <SpaceTokens />
        </Example>
        <P>
          Spacing (<code>--sw-space-0</code> to <code>--sw-space-6</code>) and radii (<code>--sw-radius-1</code> to <code>--sw-radius-3</code>: 2, 3
          and 6px) carry the <code>--sw-</code> prefix, and SoulWindow's own CSS reads only those, so a kit that defines its own{" "}
          <code>--space-N</code> or <code>--radius-N</code> (Radix Themes does) cannot change SoulWindow components inside it. The old{" "}
          <code>--space-N</code> and <code>--radius-N</code> names stay as aliases of the <code>--sw-</code> ones.
        </P>
        <P>
          Canvas code reads tokens with <code>readTokens("--tl-")</code> from soulwindow/runtime. z-index values come only from the <code>--z-*</code>{" "}
          tokens, and app CSS goes in <code>@layer app</code>.
        </P>
      </>
    ),
  },
];

function GroupBoxLayout() {
  const s = useSoulWindow(sw);
  return (
    <Example
      title="Layout"
      desc={
        <>
          Auto follows the viewport. Mobile gives phones comfortable 40px–44px touch ergonomics and grouped sections; Mobile dense keeps the desktop
          arrangement with touch sizing. Active layout: <b>{s.layout()}</b>.
        </>
      }
      code={\`// main.tsx and vite.config.ts: opt in with the same options\\nconst sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });\\n\\n// anywhere in the UI\\n<LayoutSwitch sw={sw} />\`}
    >
      <LayoutSwitch sw={sw} />
    </Example>
  );
}
`,rm=t({pages:()=>ih}),im=L(`<div class=site-row><!><!><!><a href=#/themes>A link`),am=L(`<div class=site-row><span class=site-swatches role=group aria-label="Accent colour"></span><input type=color class=site-color aria-label="Any colour"title="Any colour"><span class=ds-muted>accent: `),om=L(`<button class=site-swatch>`),sm=L(`<div class=site-col><div class=site-row><!><!><!><!><!></div><div class=site-row><!><!><!>`),cm=L(`<div class=site-row><span class=ds-muted>Theme now: `),lm=L(`<div class=site-tokens>`),um=L(`<div class=site-token><span class=site-chip></span><code></code><span class="ds-muted site-token-value">`),dm=L(`<div class=ds-label-sm>`),fm=L(`<code>`),pm=L(`<div class=site-col>`),mm=L(`<div class=site-row><code class=site-space-name></code><span class=site-space-bar></span><span class=ds-muted>`),hm=L(`<code>themes`),gm=L(`<code>createSoulWindow()`),_m=L(`<code>:root[data-theme="id"]`),vm=L(`<code>@layer themes`),ym=L(`<code>--sw-button-bg`),bm=L(`<code>--sw-modal-header-bg`),xm=L(`<code>--sw-appbar-bg`),Sm=L(`<a href=#/aero>Aero`),Cm=L(`<code>css/themes/aero.css`),wm=L(`<code>AERO_THEME`),Tm=L(`<code>family: "aero"`),Em=L(`<code>--sw-aero-*`),Dm=L(`<code>themeAliases`),Om=L(`<b>Compact`),km=L(`<b>Comfortable`),Am=L(`<b>Touch`),jm=L(`<code>--sw-space-0`),Mm=L(`<code>--sw-space-6`),Nm=L(`<code>--sw-radius-1`),Pm=L(`<code>--sw-radius-3`),Fm=L(`<code>--sw-`),Im=L(`<code>--space-N`),Lm=L(`<code>--radius-N`),Rm=L(`<code>readTokens("--tl-")`),zm=L(`<code>--z-*`),Bm=L(`<code>@layer app`),Vm=L(`<b>`),Hm=Fd(nm);function Um(){var e=im(),t=e.firstChild,n=t.nextSibling,r=n.nextSibling,i=r.nextSibling;return U(e,N(q,{text:`Default`}),t),U(e,N(q,{variant:`primary`,get icon(){return N(G,{name:`save`})},text:`Primary`}),n),U(e,N(nl,{checked:!0,label:`On`}),r),U(e,N(dl,{placeholder:`Input`,noClear:!0,wrapperStyle:{width:`120px`}}),i),Cs(i),e}function Wm(){let e=zu(W);return N(tl,{"aria-label":`Theme`,get value(){return e.theme()},onChange:e=>W.setTheme(e),get options(){return Object.entries(W.themes).map(([e,t])=>({value:e,text:t.label}))}})}function Gm(){let e=zu(W);var t=am(),n=t.firstChild,r=n.nextSibling,i=r.nextSibling;return U(n,N(P,{get each(){return W.kit.PRESETS},children:t=>(()=>{var n=om();return n._$$click=()=>W.setAccent(t.id),F(()=>({e:t.hex,t:t.label,a:t.label,o:e.accent()===t.id?`true`:`false`}),({e,t,a:r,o:i},a)=>{e!==a?.e&&H(n,`background`,e),t!==a?.t&&z(n,`title`,t),r!==a?.a&&z(n,`aria-label`,r),i!==a?.o&&z(n,`aria-pressed`,i)}),n})()})),r._$$input=e=>W.setAccent(e.currentTarget.value),U(i,()=>e.accent(),null),F(()=>W.kit.resolveHex(e.accent()),e=>{r.value=e??``}),t}function Km(){let e=zu(W);return N(tl,{"aria-label":`Density`,get value(){return e.density()},onChange:e=>W.setDensity(e),options:[{value:`compact`,text:`Compact`},{value:`comfortable`,text:`Comfortable`},{value:`touch`,text:`Touch`}]})}function qm(){let[e,t]=M(!1),[n,r]=M(`grid`),[i,a]=M(!0);return N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`window`})},children:`Aero`})},get children(){return[(()=>{var e=sm(),o=e.firstChild,s=o.firstChild,c=s.nextSibling,l=c.nextSibling,u=l.nextSibling,d=u.nextSibling,f=o.nextSibling,p=f.firstChild,m=p.nextSibling,h=m.nextSibling;return U(o,N(q,{text:`Default`}),s),U(o,N(q,{variant:`primary`,get icon(){return N(G,{name:`save`})},text:`Primary`}),c),U(o,N(q,{active:!0,text:`Selected`}),l),U(o,N(q,{variant:`danger`,text:`Delete`}),u),U(o,N(q,{text:`Open dialog`,onClick:()=>t(!0)}),d),U(f,N(tl,{"aria-label":`View`,get value(){return n()},onChange:r,options:[{value:`grid`,text:`Grid`},{value:`list`,text:`List`}]}),p),U(f,N(nl,{get checked(){return i()},onChange:a,label:`Glass`}),m),U(f,N(dl,{placeholder:`Search`,wrapperStyle:{width:`160px`}}),h),U(e,N(pu,{value:.6,"aria-label":`Download`}),null),e})(),N(Bl,{get open(){return e()},get title(){return N(el,{get icon(){return N(G,{name:`window`})},children:`Aero dialog`})},width:360,onClose:()=>t(!1),get footer(){return N(q,{variant:`primary`,text:`OK`,onClick:()=>t(!1)})},children:`Glass header, ruby close button, pale body.`})]}})}function Jm(){let e=zu(W);var t=cm(),n=t.firstChild;return U(t,N(q,{get variant(){return e.theme()===`aero`?`default`:`primary`},get text(){return e.theme()===`aero`?`Back to light`:`Try Aero`},onClick:()=>W.setTheme(e.theme()===`aero`?`light`:`aero`)}),n),U(n,()=>W.themes[e.theme()]?.label??e.theme(),null),t}var Ym=[`--sw-aero-light`,`--sw-aero-mid`,`--sw-aero-dark`,`--sw-aero-hover-1`,`--sw-aero-pressed-1`,`--sw-aero-glass-1`,`--sw-aero-wall-1`,`--sw-aero-taskbar-1`];function Xm(){let e=eh();var t=lm();return U(t,N(P,{each:Ym,children:t=>(()=>{var n=um(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return H(r,`background`,`var(${t})`),U(i,t),U(a,()=>e(t)),F(()=>`${t}: ${e(t)}`,e=>{z(n,`title`,e)}),n})()})),t}var Zm=[[`Surfaces`,[`--sys-control-bg`,`--sys-window-bg`,`--sys-card-bg`,`--sys-menu-bg`,`--sys-status-bg`,`--sys-hover-bg`,`--sys-bg-active`]],[`Text`,[`--sys-control-text`,`--sys-text-secondary`,`--sys-text-muted`,`--sys-link`,`--sys-highlight-text`]],[`Lines`,[`--sys-border-light`,`--sys-border-medium`,`--sys-border-dark`,`--sys-border-focus`,`--sys-button-border`]],[`Accent`,[`--sys-accent`,`--sys-primary`,`--sys-highlight-bg`,`--sys-button-hover`,`--sys-button-active`]],[`Status`,[`--sw-ok`,`--sw-warn`,`--sw-err`,`--ds-danger-bg`,`--ds-status-fresh-bg`,`--ds-status-stale-bg`]]],Qm=[[`--sw-control-h`,`Buttons, inputs, selects, segmented switches, sub-tabs`],[`--sw-control-h-sm`,`Buttons in group-box headers`],[`--sw-icon-btn`,`Square icon-only buttons`],[`--sw-row-action`,`Action buttons at the end of a list row`],[`--sw-font-base`,`Body text`],[`--sw-header-h`,`Dialog and sheet header`],[`--sw-appbar-h`,`App bar, without the safe area`],[`--sw-bottom-nav-h`,`Bottom nav items, without the safe area`],[`--sw-gutter`,`Side margin of .sw-app-main`],[`--sw-row-pad`,`List row padding`]],$m=[`--sw-space-1`,`--sw-space-2`,`--sw-space-3`,`--sw-space-4`,`--sw-space-5`,`--sw-space-6`];function eh(){let e=zu(W);return t=>(e.theme(),e.accent(),e.density(),e.layout(),getComputedStyle(document.documentElement).getPropertyValue(t).trim())}function th(){let e=eh();return N(P,{each:Zm,children:([t,n])=>[(()=>{var e=dm();return U(e,t),e})(),(()=>{var t=lm();return U(t,N(P,{each:n,children:t=>(()=>{var n=um(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return H(r,`background`,`var(${t})`),U(i,t),U(a,()=>e(t)),F(()=>`${t}: ${e(t)}`,e=>{z(n,`title`,e)}),n})()})),t})()]})}function nh(){let e=eh();return N(Nd,{"aria-label":`Size tokens`,headers:[`Token`,`Now`,`Used for`],get rows(){return Qm.map(([t,n])=>[(()=>{var e=fm();return U(e,t),e})(),(()=>{var n=fm();return U(n,()=>e(t)),n})(),n])}})}function rh(){let e=eh();var t=pm();return U(t,N(P,{each:$m,children:t=>(()=>{var n=mm(),r=n.firstChild,i=r.nextSibling,a=i.nextSibling;return U(r,t),H(i,`width`,`var(${t})`),U(a,()=>e(t)),n})()})),t}var ih=[{id:`themes`,title:`Themes and accents`,group:`foundations`,icon:`palette`,summary:`Light, dark, and high-contrast themes, opt-in Windows 7 Aero, and any accent colour. Themes only override tokens, so components need no per-theme CSS.`,imports:`import { createSoulWindow } from "soulwindow/runtime";`,render:()=>[N(J,{title:`Theme`,desc:`Selections are persisted to localStorage. By default, the theme follows the OS light or dark preference.`,get code(){return Hm(`theme`)},get children(){return[N(Wm,{}),N(Um,{})]}}),N(J,{title:`Accent colour`,desc:`Pick a preset or any hex value. SoulWindow derives hover, pressed, focus and link shades per theme, and picks black or white button text; when white is the better fit the fill is darkened just enough to keep 4.5:1.`,get code(){return Hm(`accent`)},get children(){return[N(Gm,{}),N(Um,{})]}}),N(Y,{title:`Controller API (createSoulWindow)`,rows:[[`theme() / setTheme(id)`,`string`,``,`Current theme ID; setTheme() persists the choice.`],[`cycleTheme()`,``,``,`Switches to the next theme in the registry.`],[`isDark()`,`boolean`,``,`True when the active theme is dark or high-contrast.`],[`accent() / setAccent(color)`,`string`,`"default"`,`Preset ID (e.g. "pink"), "default", or any hex colour.`],[`themes / kit.PRESETS`,``,``,`Theme registry and built-in accent presets.`],[`kit.accentFill(color)`,`{ bg, text }`,``,`Any colour as a button fill and its text, at 4.5:1 or more.`],[`kit.contrastText(hex)`,`"#000000" | "#ffffff"`,``,`Text for a background you cannot change (a swatch, a user's tag colour).`],[`kit.contrastRatio(a, b) / kit.ensureContrast(hex, against, min)`,`number / string`,``,`WCAG 2 ratio, and a colour moved only as far as the ratio needs.`],[`subscribe(fn)`,`() => void`,``,`Runs on every change and returns an unsubscribe function. In Solid, use useSoulWindow(sw).`]]}),N(Z,{get children(){return[`To add a custom theme, pass it in `,hm(),` to `,gm(),` and the Vite plugin, and define a matching`,` `,_m(),` block inside `,vm(),`. Themes can override both colours and skin tokens (such as`,` `,ym(),`, `,bm(),`, and `,xm(),`) without touching component CSS. See`,` `,(()=>{var e=Sm();return Cs(e),e})(),` for a complete example.`]}})]},{id:`aero`,title:`Aero`,group:`foundations`,icon:`window`,summary:`Optional Windows 7-inspired theme with gradient buttons, glass headers, and a taskbar bottom bar. Enabled with one CSS import and one registry entry.`,imports:`import "soulwindow/css/themes/aero.css";
import { AERO_THEME, DEFAULT_THEMES } from "soulwindow/runtime";`,render:()=>[N(J,{title:`Aero theme`,desc:`Aero is opt-in so apps that don't use it pay zero CSS overhead. It adapts to every accent colour and density.`,get code(){return Hm(`aero`)},get children(){return[N(Jm,{}),N(qm,{})]}}),N(J,{title:`Accent tints`,desc:`The runtime computes --sw-aero-* tints from the active accent so custom Aero chrome stays in sync.`,code:`.my-titlebar {
  background: var(--sw-aero-glass);
  color: var(--sw-aero-glass-text);
}`,get children(){return N(Xm,{})}}),N(Nd,{"aria-label":`Aero pieces`,headers:[`Piece`,`Role`],get rows(){return[[Cm(),`Defines colours and skin tokens for :root[data-theme="aero"] in @layer themes.`],[wm(),`Registry definition with label, boot background, and browser theme-color.`],[Tm(),`Uses light-theme accent rules with slightly darker primaries so white text stays legible on gradients.`],[Em(),`Computed accent tints (light, mid, dark, hover, pressed, glass, wallpaper, taskbar) used by aero.css.`],[Dm(),`Optional migration map for legacy saved theme IDs, e.g. { windows7: "aero" }.`]]}})]},{id:`density-layout`,title:`Density and layout`,group:`foundations`,icon:`aspect-ratio`,summary:`Density controls sizing scales (compact, comfortable, touch), while Layout switches between desktop and mobile arrangements.`,imports:`import { createSoulWindow } from "soulwindow/runtime";
import { LayoutSwitch } from "soulwindow/solid";`,render:()=>[N(J,{title:`Density`,desc:`Density is not persisted across sessions; set density: "auto" to pick touch density automatically on coarse-pointer devices.`,get code(){return Hm(`density`)},get children(){return[N(Km,{}),N(Um,{})]}}),N(Nd,{"aria-label":`Densities`,headers:[`Density`,`Use case`],get rows(){return[[Om(),`Dense editor panels and toolbars (used by the pro layer).`],[km(),`Standard desktop applications (24px controls).`],[Am(),`WinForms look with larger 32px row actions, scrollable tab rows, stacked settings, and full-screen dialogs.`]]}}),N(ah,{})]},{id:`tokens`,title:`Tokens`,group:`foundations`,icon:`droplet-half`,summary:`CSS custom properties for colours, sizes, and spacing—live-updated as you switch themes, accents, and layouts.`,render:()=>[N(J,{title:`Colour tokens`,desc:`Values follow the theme and accent: switch them in the toolbar and watch.`,code:`.my-panel {
  background: var(--sys-window-bg);
  border: 1px solid var(--sys-border-dark);
  color: var(--sys-control-text);
}`,get children(){return N(th,{})}}),N(J,{title:`Size tokens`,desc:`Values follow the density and the layout.`,code:`.my-toolbar .win-button {
  height: var(--sw-control-h);
}`,get children(){return N(nh,{})}}),N(J,{title:`Spacing`,code:`.my-row {
  display: flex;
  gap: var(--sw-space-3);
}`,get children(){return N(rh,{})}}),N(Z,{get children(){return[`Spacing (`,jm(),` to `,Mm(),`) and radii (`,Nm(),` to `,Pm(),`: 2, 3 and 6px) carry the `,Fm(),` prefix, and SoulWindow's own CSS reads only those, so a kit that defines its own`,` `,Im(),` or `,Lm(),` (Radix Themes does) cannot change SoulWindow components inside it. The old`,` `,Im(),` and `,Lm(),` names stay as aliases of the `,Fm(),` ones.`]}}),N(Z,{get children(){return[`Canvas code reads tokens with `,Rm(),` from soulwindow/runtime. z-index values come only from the `,zm(),` `,`tokens, and app CSS goes in `,Bm(),`.`]}})]}];function ah(){let e=zu(W);return N(J,{title:`Layout`,get desc(){return[`Auto follows the viewport. Mobile gives phones comfortable 40px–44px touch ergonomics and grouped sections; Mobile dense keeps the desktop arrangement with touch sizing. Active layout: `,(()=>{var t=Vm();return U(t,()=>e.layout()),t})(),`.`]},code:`// main.tsx and vite.config.ts: opt in with the same options
const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });

// anywhere in the UI
<LayoutSwitch sw={sw} />`,get children(){return N(Wu,{sw:W})}})}R([`input`,`click`]);var oh=`import { createSignal, For } from "solid-js";
import { AppBar, BottomNav, Button, Icon, LayoutSwitch, ListItem, Modal, SegmentedSwitch, SettingsToggleRow, useSoulWindow } from "../../../solid";
import { sw } from "../sw";
import { ClassTable, DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./mobile.tsx?raw";

const code = regions(source);

// #region layout-switch
function LayoutSwitchDemo() {
  const s = useSoulWindow(sw);
  return (
    <div class="site-col">
      <LayoutSwitch sw={sw} />
      <LayoutSwitch sw={sw} iconsOnly />
      <span class="ds-muted">
        Choice: {s.layoutPref()} · on screen: {s.layout()}
      </span>
    </div>
  );
}
// #endregion

// #region app-bar
function AppBarDemo() {
  const [screen, setScreen] = createSignal<"list" | "detail">("detail");
  return (
    <div class="site-col">
      <AppBar
        title={screen() === "detail" ? "Chapter 12" : "Library"}
        onBack={screen() === "detail" ? () => setScreen("list") : undefined}
        backText="Library"
        leading={<Button icon={<Icon name="list" />} title="Menu" />}
        actions={
          <>
            <Button icon={<Icon name="search" />} title="Search" />
            <Button icon={<Icon name="three-dots" />} title="More" onClick={() => setScreen("detail")} />
          </>
        }
      />
      <span class="ds-muted">Back goes to the list; the ⋯ button opens the chapter again.</span>
    </div>
  );
}
// #endregion

// #region bottom-nav
function BottomNavDemo() {
  const [tab, setTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  return (
    <BottomNav
      aria-label="Sections"
      value={tab()}
      onChange={setTab}
      items={[
        { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
        { value: "library", icon: <Icon name="collection" />, text: "Library" },
        { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
        { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
      ]}
    />
  );
}
// #endregion

// #region phone-app
function PhoneApp() {
  const [tab, setTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  const [view, setView] = createSignal<"grid" | "list">("list");
  const [sheet, setSheet] = createSignal<string | null>(null);
  const [read, setRead] = createSignal(false);
  return (
    <div class="sw-app site-phone">
      <AppBar
        title="Library"
        actions={
          <>
            <Button icon={<Icon name="search" />} title="Search" />
            <Button icon={<Icon name="three-dots" />} title="More" />
          </>
        }
      />
      <main class="sw-app-main site-phone-main">
        <SegmentedSwitch
          fill
          aria-label="View"
          value={view()}
          onChange={setView}
          options={[
            { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
            { value: "list", icon: <Icon name="list" />, text: "List" },
          ]}
        />
        <For each={["Chapter 12", "Chapter 11", "Chapter 10", "Chapter 9", "Chapter 8"]}>
          {(c) => (
            <ListItem
              title={<div class="ds-item-title">{c}</div>}
              body={<div class="ds-item-meta">Read 2 days ago</div>}
              actions={<Button icon={<Icon name="download" />} title="Download" />}
              onClick={() => setSheet(c)}
            />
          )}
        </For>
      </main>
      <BottomNav
        aria-label="Sections"
        value={tab()}
        onChange={setTab}
        items={[
          { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
          { value: "library", icon: <Icon name="collection" />, text: "Library" },
          { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
          { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
        ]}
      />
      <Modal
        sheet
        open={sheet() !== null}
        title={sheet() ?? ""}
        width={360}
        onClose={() => setSheet(null)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setSheet(null)} />
            <Button variant="primary" text="Read" onClick={() => setSheet(null)} />
          </>
        }
      >
        <SettingsToggleRow label="Mark as read" checked={read()} onChange={setRead} />
      </Modal>
    </div>
  );
}
// #endregion

const LAYOUTS: [string, string][] = [
  ["Auto", "Follows the viewport: phones and narrow touch screens get Mobile, larger screens get Desktop. Recommended default."],
  ["Desktop", "Compact WinForms UI sized for mouse and keyboard."],
  ["Mobile", "Touch-first mobile layout with 40px–44px controls, 44px+ tap targets, 16px gutters, grouped section headers, and bottom sheets."],
  ["Mobile dense", "Desktop UI made tappable with touch density sizing, for users who prefer maximum information on screen."],
];

export const pages: PageDef[] = [
  {
    id: "layout-switch",
    title: "LayoutSwitch",
    group: "mobile",
    icon: "phone",
    summary: "Lets users switch between Auto, Desktop, Mobile, and Mobile dense layouts, persisting their choice to localStorage.",
    imports: \`import { LayoutSwitch } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Layout switch" desc="Connected to the same controller as the site toolbar—try switching to Mobile to preview the full phone layout." code={code("layout-switch")}>
          <LayoutSwitchDemo />
        </Example>
        <DocTable aria-label="Layouts" headers={["Choice", "Behavior"]} rows={LAYOUTS.map(([a, b]) => [<b>{a}</b>, b])} />
        <PropsTable
          title="LayoutSwitchProps"
          rows={[
            ["sw", "SoulWindow", "", "The app's SoulWindow controller from createSoulWindow()."],
            ["fill", "boolean", "false", "Stretch segments to fill the available width equally."],
            ["iconsOnly", "boolean", "false", "Hide text labels and show only icons (labels remain as tooltips)."],
            ["onChange", "(pref: LayoutPref) => void", "", "Callback fired after the layout preference updates."],
            ["id", "string", "", "Base ID; each option receives id-<value>."],
          ]}
        />
        <P>
          To enable layout switching, pass <code>layout: "auto"</code> (or a fixed layout) to both <code>createSoulWindow()</code> and the Vite plugin.
          Without it, SoulWindow never sets <code>data-layout</code> and existing desktop apps remain unchanged.
        </P>
      </>
    ),
  },
  {
    id: "app-bar",
    title: "AppBar",
    group: "mobile",
    icon: "window-dock",
    summary: "Top navigation bar with a screen title, optional back button, leading slot, and trailing actions. Automatically pads for device notches.",
    imports: \`import { AppBar } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="App bar" code={code("app-bar")}>
          <AppBarDemo />
        </Example>
        <PropsTable
          title="AppBarProps"
          rows={[
            ["title", "JSX.Element", "", "Screen title; truncates with an ellipsis if it runs out of space."],
            ["onBack", "(ev: MouseEvent) => void", "", "Renders a back button in place of the leading slot."],
            ["backText", "JSX.Element", '"Back"', "Label shown next to the back chevron (typically the previous screen's name)."],
            ["leading", "JSX.Element", "", "Controls placed before the title when onBack is not provided."],
            ["actions", "JSX.Element", "", "Trailing action buttons. Keep to 2–3 icon buttons on phones."],
            ["id / class", "string", "", "Optional ID and CSS class for the <header> element."],
          ]}
        />
        <ClassTable rows={[["sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back", "The app bar container and its internal slots."]]} />
      </>
    ),
  },
  {
    id: "bottom-nav",
    title: "BottomNav",
    group: "mobile",
    icon: "menu-button-wide",
    summary: "Bottom tab bar for an app's 3–5 top-level sections, with optional notification badges and safe-area padding.",
    imports: \`import { BottomNav } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example title="Bottom nav" code={code("bottom-nav")}>
          <BottomNavDemo />
        </Example>
        <PropsTable
          title="BottomNavProps<T>"
          rows={[
            ["items", "BottomNavItem<T>[]", "", "Array of tabs: { value, icon, text, badge?, disabled?, id? }."],
            ["value", "T | null", "", "Currently active tab value, or null if none is selected."],
            ["onChange", "(value: T) => void", "", "Called when the user taps a tab."],
            ["aria-label", "string", "", "Accessible label for the <nav> landmark."],
            ["id / class", "string", "", "Optional ID and CSS class for the <nav> element."],
          ]}
        />
        <ClassTable rows={[["sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge", "The tab bar and its items."]]} />
      </>
    ),
  },
  {
    id: "app-shell",
    title: "Phone app shell",
    group: "mobile",
    icon: "phone-flip",
    summary: "Full-height app shell combining AppBar, a single scrolling main region, BottomNav, and a pull-to-close bottom sheet.",
    imports: \`import { AppBar, BottomNav, Modal } from "soulwindow/solid";\`,
    render: () => (
      <>
        <Example
          title="Phone app shell"
          desc="Tap any chapter row to open its bottom sheet. In production, .sw-app fills the viewport; here it is framed at 390px. Switch the site layout to Mobile to see full mobile sizing."
          code={code("phone-app")}
        >
          <PhoneApp />
        </Example>
        <ClassTable
          rows={[
            ["sw-app", "Full-height flex column containing the app bar, main content, and bottom nav."],
            ["sw-app-main (--flush)", "Scrollable content area with --sw-gutter and safe-area padding."],
            ["sw-mobile-only / sw-desktop-only", "Responsive visibility helpers for mobile vs. desktop layouts."],
          ]}
        />
        <P>
          Share one shell across desktop and mobile: <code>AppBar</code> stays compact on desktop, and <code>BottomNav</code> can be hidden on
          desktop with <code>sw-mobile-only</code>.
        </P>
      </>
    ),
  },
];
`,sh=t({pages:()=>Eh}),ch=L(`<div class=site-col><!><span class=ds-muted>Choice: <!> · on screen: <!>`),lh=L(`<div class=site-col><span class=ds-muted>Back goes to the list; the ⋯ button opens the chapter again.`),uh=L(`<div class="sw-app site-phone"><main class="sw-app-main site-phone-main"><!><!></main><!><!>`),dh=L(`<div class=ds-item-title>`),fh=L(`<div class=ds-item-meta>Read 2 days ago`),ph=L(`<code>layout: "auto"`),mh=L(`<code>createSoulWindow()`),hh=L(`<code>data-layout`),gh=L(`<b>`),_h=L(`<code>AppBar`),vh=L(`<code>BottomNav`),yh=L(`<code>sw-mobile-only`),bh=Fd(oh);function xh(){let e=zu(W);var t=ch(),n=t.firstChild,r=n.nextSibling,i=r.firstChild.nextSibling,a=i.nextSibling.nextSibling;return U(t,N(Wu,{sw:W}),n),U(t,N(Wu,{sw:W,iconsOnly:!0}),r),U(r,()=>e.layoutPref(),i),U(r,()=>e.layout(),a),t}function Sh(){let[e,t]=M(`detail`);var n=lh(),r=n.firstChild;return U(n,N(Gu,{get title(){return e()===`detail`?`Chapter 12`:`Library`},get onBack(){return e()===`detail`?()=>t(`list`):void 0},backText:`Library`,get leading(){return N(q,{get icon(){return N(G,{name:`list`})},title:`Menu`})},get actions(){return[N(q,{get icon(){return N(G,{name:`search`})},title:`Search`}),N(q,{get icon(){return N(G,{name:`three-dots`})},title:`More`,onClick:()=>t(`detail`)})]}}),r),n}function Ch(){let[e,t]=M(`library`);return N(Ku,{"aria-label":`Sections`,get value(){return e()},onChange:t,get items(){return[{value:`browse`,icon:N(G,{name:`compass`}),text:`Browse`},{value:`library`,icon:N(G,{name:`collection`}),text:`Library`},{value:`downloads`,icon:N(G,{name:`download`}),text:`Downloads`,badge:3},{value:`settings`,icon:N(G,{name:`gear`}),text:`Settings`}]}})}function wh(){let[e,t]=M(`library`),[n,r]=M(`list`),[i,a]=M(null),[o,s]=M(!1);var c=uh(),l=c.firstChild,u=l.firstChild,d=u.nextSibling,f=l.nextSibling,p=f.nextSibling;return U(c,N(Gu,{title:`Library`,get actions(){return[N(q,{get icon(){return N(G,{name:`search`})},title:`Search`}),N(q,{get icon(){return N(G,{name:`three-dots`})},title:`More`})]}}),l),U(l,N(tl,{fill:!0,"aria-label":`View`,get value(){return n()},onChange:r,get options(){return[{value:`grid`,icon:N(G,{name:`grid`}),text:`Grid`},{value:`list`,icon:N(G,{name:`list`}),text:`List`}]}}),u),U(l,N(P,{each:[`Chapter 12`,`Chapter 11`,`Chapter 10`,`Chapter 9`,`Chapter 8`],children:e=>N(Wl,{get title(){var t=dh();return U(t,e),t},get body(){return fh()},get actions(){return N(q,{get icon(){return N(G,{name:`download`})},title:`Download`})},onClick:()=>a(e)})}),d),U(c,N(Ku,{"aria-label":`Sections`,get value(){return e()},onChange:t,get items(){return[{value:`browse`,icon:N(G,{name:`compass`}),text:`Browse`},{value:`library`,icon:N(G,{name:`collection`}),text:`Library`},{value:`downloads`,icon:N(G,{name:`download`}),text:`Downloads`,badge:3},{value:`settings`,icon:N(G,{name:`gear`}),text:`Settings`}]}}),f),U(c,N(Bl,{sheet:!0,get open(){return i()!==null},get title(){return i()??``},width:360,onClose:()=>a(null),get footer(){return[N(q,{text:`Cancel`,onClick:()=>a(null)}),N(q,{variant:`primary`,text:`Read`,onClick:()=>a(null)})]},get children(){return N(Jl,{label:`Mark as read`,get checked(){return o()},onChange:s})}}),p),c}var Th=[[`Auto`,`Follows the viewport: phones and narrow touch screens get Mobile, larger screens get Desktop. Recommended default.`],[`Desktop`,`Compact WinForms UI sized for mouse and keyboard.`],[`Mobile`,`Touch-first mobile layout with 40px–44px controls, 44px+ tap targets, 16px gutters, grouped section headers, and bottom sheets.`],[`Mobile dense`,`Desktop UI made tappable with touch density sizing, for users who prefer maximum information on screen.`]],Eh=[{id:`layout-switch`,title:`LayoutSwitch`,group:`mobile`,icon:`phone`,summary:`Lets users switch between Auto, Desktop, Mobile, and Mobile dense layouts, persisting their choice to localStorage.`,imports:`import { LayoutSwitch } from "soulwindow/solid";`,render:()=>[N(J,{title:`Layout switch`,desc:`Connected to the same controller as the site toolbar—try switching to Mobile to preview the full phone layout.`,get code(){return bh(`layout-switch`)},get children(){return N(xh,{})}}),N(Nd,{"aria-label":`Layouts`,headers:[`Choice`,`Behavior`],get rows(){return Th.map(([e,t])=>[(()=>{var t=gh();return U(t,e),t})(),t])}}),N(Y,{title:`LayoutSwitchProps`,rows:[[`sw`,`SoulWindow`,``,`The app's SoulWindow controller from createSoulWindow().`],[`fill`,`boolean`,`false`,`Stretch segments to fill the available width equally.`],[`iconsOnly`,`boolean`,`false`,`Hide text labels and show only icons (labels remain as tooltips).`],[`onChange`,`(pref: LayoutPref) => void`,``,`Callback fired after the layout preference updates.`],[`id`,`string`,``,`Base ID; each option receives id-<value>.`]]}),N(Z,{get children(){return[`To enable layout switching, pass `,ph(),` (or a fixed layout) to both `,mh(),` and the Vite plugin. Without it, SoulWindow never sets `,hh(),` and existing desktop apps remain unchanged.`]}})]},{id:`app-bar`,title:`AppBar`,group:`mobile`,icon:`window-dock`,summary:`Top navigation bar with a screen title, optional back button, leading slot, and trailing actions. Automatically pads for device notches.`,imports:`import { AppBar } from "soulwindow/solid";`,render:()=>[N(J,{title:`App bar`,get code(){return bh(`app-bar`)},get children(){return N(Sh,{})}}),N(Y,{title:`AppBarProps`,rows:[[`title`,`JSX.Element`,``,`Screen title; truncates with an ellipsis if it runs out of space.`],[`onBack`,`(ev: MouseEvent) => void`,``,`Renders a back button in place of the leading slot.`],[`backText`,`JSX.Element`,`"Back"`,`Label shown next to the back chevron (typically the previous screen's name).`],[`leading`,`JSX.Element`,``,`Controls placed before the title when onBack is not provided.`],[`actions`,`JSX.Element`,``,`Trailing action buttons. Keep to 2–3 icon buttons on phones.`],[`id / class`,`string`,``,`Optional ID and CSS class for the <header> element.`]]}),N(X,{rows:[[`sw-appbar, sw-appbar-leading, sw-appbar-title, sw-appbar-actions, sw-appbar-back`,`The app bar container and its internal slots.`]]})]},{id:`bottom-nav`,title:`BottomNav`,group:`mobile`,icon:`menu-button-wide`,summary:`Bottom tab bar for an app's 3–5 top-level sections, with optional notification badges and safe-area padding.`,imports:`import { BottomNav } from "soulwindow/solid";`,render:()=>[N(J,{title:`Bottom nav`,get code(){return bh(`bottom-nav`)},get children(){return N(Ch,{})}}),N(Y,{title:`BottomNavProps<T>`,rows:[[`items`,`BottomNavItem<T>[]`,``,`Array of tabs: { value, icon, text, badge?, disabled?, id? }.`],[`value`,`T | null`,``,`Currently active tab value, or null if none is selected.`],[`onChange`,`(value: T) => void`,``,`Called when the user taps a tab.`],[`aria-label`,`string`,``,`Accessible label for the <nav> landmark.`],[`id / class`,`string`,``,`Optional ID and CSS class for the <nav> element.`]]}),N(X,{rows:[[`sw-bottom-nav, sw-bottom-nav-item (.active), sw-bottom-nav-icon, sw-bottom-nav-text, sw-bottom-nav-badge`,`The tab bar and its items.`]]})]},{id:`app-shell`,title:`Phone app shell`,group:`mobile`,icon:`phone-flip`,summary:`Full-height app shell combining AppBar, a single scrolling main region, BottomNav, and a pull-to-close bottom sheet.`,imports:`import { AppBar, BottomNav, Modal } from "soulwindow/solid";`,render:()=>[N(J,{title:`Phone app shell`,desc:`Tap any chapter row to open its bottom sheet. In production, .sw-app fills the viewport; here it is framed at 390px. Switch the site layout to Mobile to see full mobile sizing.`,get code(){return bh(`phone-app`)},get children(){return N(wh,{})}}),N(X,{rows:[[`sw-app`,`Full-height flex column containing the app bar, main content, and bottom nav.`],[`sw-app-main (--flush)`,`Scrollable content area with --sw-gutter and safe-area padding.`],[`sw-mobile-only / sw-desktop-only`,`Responsive visibility helpers for mobile vs. desktop layouts.`]]}),N(Z,{get children(){return[`Share one shell across desktop and mobile: `,_h(),` stays compact on desktop, and `,vh(),` can be hidden on desktop with `,yh(),`.`]}})]}],Dh=t({pages:()=>Gh}),Oh=L(`<div class=site-live-grid><div class=site-col><div class=site-row><!><!></div><div class=site-row><span class=site-swatches role=group aria-label="Accent colour"></span></div></div><div class=site-col><div class=site-row><!><!><!></div><!><!><!>`),kh=L(`<button class=site-swatch>`),Ah=L(`<div class=site-categories>`),jh=L(`<b>Solid 2`),Mh=L(`<code>solid-js`),Nh=L(`<code>@solidjs/web`),Ph=L(`<ul class=site-list>`),Fh=L(`<a class="ds-item site-cat-card"role=button><span class=site-index-icon></span><div class=ds-fill><div class=ds-item-title></div><div class=ds-item-meta>`),Ih=L(`<li><b>.</b> `),Lh=`npm install github:FuouM/soulwindow#v1.3.0     # or: bun add github:FuouM/soulwindow#v1.3.0`,Rh=`// vite.config.ts — applies the saved theme before first paint (no white flash in dark mode)
import { soulwindow } from "soulwindow/vite";

export default defineConfig({
  plugins: [solid(), soulwindow({ storagePrefix: "myapp-", layout: "auto" })],
});`,zh=`// main.tsx
import "bootstrap-icons/font/bootstrap-icons.css";
import "soulwindow/css";
import "soulwindow/css/pro/daw.css"; // optional: DAW / NLE editor chrome
import { createSoulWindow } from "soulwindow/runtime";

export const sw = createSoulWindow({ storagePrefix: "myapp-", layout: "auto" });`,Bh=`import { Button, GroupBox, IconText, Icon } from "soulwindow/solid";

<GroupBox title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}>
  <Button variant="primary" text="Save" onClick={save} />
</GroupBox>`,Vh=[{id:`button`,icon:`hand-index`,title:`Controls`,desc:`Buttons, switches, checkboxes, radios, numeric steppers, selects and inputs.`},{id:`group-box`,icon:`bounding-box`,title:`Containers`,desc:`Group boxes, sub-tabs, list items, settings rows and dialogs / bottom sheets.`},{id:`banner`,icon:`chat-square-text`,title:`Feedback`,desc:`Banners, loading spinners, empty/error states, progress bars, drop zones and stats.`},{id:`layout-switch`,icon:`phone`,title:`Mobile layout`,desc:`LayoutSwitch, AppBar, BottomNav and the responsive phone app shell.`},{id:`editor`,icon:`soundwave`,title:`Editor layer (pro)`,desc:`Menu bars, transport with VFD readout, seek bars, knobs, meters and track toggles.`},{id:`themes`,icon:`palette`,title:`Foundations`,desc:`Themes (light, dark, high-contrast, Aero), accent colours, densities and tokens.`},{id:`vanilla`,icon:`code-slash`,title:`Plain DOM helpers`,desc:`Framework-free DOM builders that output the exact same markup and CSS classes.`}],Hh=[[`Import, never copy`,`Use soulwindow/css, /solid, /vanilla and /runtime directly so apps stay in sync.`],[`Use design tokens for colours`,`Never hardcode hex or rgb values in app CSS. Use var(--sys-*) or var(--sw-*), and readTokens() in canvas code.`],[`Use density tokens for sizes`,`Reference var(--sw-control-h) and friends instead of writing per-context !important size overrides.`],[`Scope app CSS to @layer app`,`Keep app rules inside @layer app { … } and only read z-index from --z-* tokens.`],[`Reuse existing primitives`,`Start with .win-button, .group-box, .ds-modal-* and .ds-segmented-switch before building custom widgets.`]];function Uh(){let e=zu(W),[t,n]=M(!0),[r,i]=M(`grid`),[a,o]=M(``);return N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`stars`})},children:`Try it live`})},get children(){var s=Oh(),c=s.firstChild,l=c.firstChild,u=l.firstChild,d=u.nextSibling,f=l.nextSibling.firstChild,p=c.nextSibling,m=p.firstChild,h=m.firstChild,g=h.nextSibling,_=g.nextSibling,v=m.nextSibling,y=v.nextSibling,b=y.nextSibling;return U(l,N(rl,{"aria-label":`Theme`,get value(){return e.themePref()},get options(){return[{value:`system`,label:`System theme`},...Object.entries(W.themes).map(([e,t])=>({value:e,label:t.label}))]},onChange:e=>W.setTheme(e)}),u),U(l,N(Wu,{sw:W,iconsOnly:!0}),d),U(f,N(P,{get each(){return W.kit.PRESETS},children:t=>(()=>{var n=kh();return n._$$click=()=>W.setAccent(t.id),F(()=>({e:t.hex,t:t.label,a:t.label,o:e.accent()===t.id?`true`:`false`}),({e,t,a:r,o:i},a)=>{e!==a?.e&&H(n,`background`,e),t!==a?.t&&z(n,`title`,t),r!==a?.a&&z(n,`aria-label`,r),i!==a?.o&&z(n,`aria-pressed`,i)}),n})()})),U(c,N(Jl,{label:`Live accent preview`,desc:`Every control updates immediately.`,get checked(){return t()},onChange:n}),null),U(m,N(q,{variant:`primary`,get icon(){return N(G,{name:`save`})},text:`Save`}),h),U(m,N(q,{text:`Cancel`}),g),U(m,N(tl,{"aria-label":`View`,get value(){return r()},onChange:i,get options(){return[{value:`grid`,icon:N(G,{name:`grid`}),title:`Grid`},{value:`list`,icon:N(G,{name:`list`}),title:`List`}]}}),_),U(p,N(dl,{placeholder:`Filter items…`,get value(){return a()},onInput:o}),v),U(p,N(fu,{tone:`ok`,icon:`check-circle`,get children(){return[`Theme: `,I(()=>W.themes[e.theme()]?.label??e.theme()),` · Layout: `,I(()=>e.layout())]}}),y),U(p,N(pu,{value:.68,"aria-label":`Example progress`}),b),s}})}function Wh(e){let[t,n]=M(e.defaultCollapsed??W.isMobile());return N(cl,{get title(){return N(el,{get icon(){return N(G,{get name(){return e.icon}})},get children(){return e.title}})},collapsible:!0,get collapsed(){return t()},onToggle:()=>n(!t()),get children(){return e.children}})}var Gh=[{id:``,title:`SoulWindow`,group:`start`,icon:`house`,summary:`A crisp, WinForms-inspired design system shared by DynastyReader, Lyric-Sync, probable-video-editor and Project-Curator.`,render:()=>[N(Z,{children:`SoulWindow brings dense, flat, 1px-bordered desktop controls together with a dedicated mobile layout, four built-in themes, and an optional pro editor layer. Everything shares one set of CSS tokens, one cascade-layer order, and matching Solid 2 and plain-DOM components.`}),N(Uh,{}),N(cl,{get flush(){return W.isMobile()},get title(){return N(el,{get icon(){return N(G,{name:`grid-3x3-gap`})},children:`Browse components`})},get children(){var e=Ah();return U(e,N(P,{each:Vh,children:e=>(()=>{var t=Fh(),n=t.firstChild,r=n.nextSibling.firstChild,i=r.nextSibling,a=ue();return U(n,N(G,{get name(){return e.icon}})),U(r,()=>e.title),U(i,()=>e.desc),U(t,N(G,{name:`chevron-right`,class:`site-index-chevron`}),null),F(()=>vd(e.id),e=>{z(t,`href`,e),Cs(t,a)}),t})()})),e}}),N(Wh,{icon:`box-seam`,title:`Quick start`,defaultCollapsed:!1,get children(){return[N(Md,{code:Lh}),N(Z,{get children(){return[`Solid components target `,jh(),` (`,Mh(),` and `,Nh(),` 2.x) and ship as TypeScript sources. The CSS, runtime, and vanilla DOM helpers have zero framework dependencies.`]}}),N(Md,{code:Rh}),N(Md,{code:zh}),N(Md,{code:Bh})]}}),N(Wh,{icon:`sliders`,title:`Runtime & Vite plugin options`,defaultCollapsed:!0,get children(){return N(Y,{title:`createSoulWindow / soulwindow() options`,rows:[[`storagePrefix`,`string`,`"sw-"`,`Prefix for localStorage keys (theme, accent, layout).`],[`themes`,`Record<string, ThemeDef>`,`DEFAULT_THEMES`,`Registered themes. Add aero: AERO_THEME and import aero.css to enable Windows 7 Aero.`],[`themeAliases`,`Record<string, string>`,`{}`,`Maps legacy saved theme IDs to current ones, e.g. { windows7: "aero" }.`],[`defaultTheme`,`string`,`"system"`,`Initial theme ID, or "system" to follow the OS light/dark preference.`],[`density`,`"compact" | "comfortable" | "touch" | "auto"`,`"comfortable"`,`Controls sizing scale. "auto" selects touch density on coarse pointers.`],[`layout`,`"auto" | "desktop" | "mobile" | "mobile-dense"`,``,`Enables the layout switch and sets data-layout on <html>. Omit to keep desktop-only behavior.`],[`mobileQuery`,`string`,`MOBILE_QUERY`,`Media query used by "auto" layout to detect phone and tablet viewports.`],[`autoMobile`,`"mobile" | "mobile-dense"`,`"mobile"`,`Which mobile layout "auto" chooses when mobileQuery matches.`],[`layoutKey / legacyLayoutKey`,`string`,`"layout" / "ui-mode"`,`localStorage keys for persisting the user's layout preference.`]]})}}),N(Wh,{icon:`journal-check`,title:`Rules for apps`,get children(){var e=Ph();return U(e,()=>Hh.map(([e,t])=>(()=>{var n=Ih(),r=n.firstChild;return U(r,e,r.firstChild),U(n,t,null),n})())),e}})]}];R([`click`]);var Kh=L(`<div role=slider><span class=daw-fader-track><span class=daw-fader-fill></span></span><span class=daw-fader-cap><span class=daw-fader-notch>`),qh=L(`<div><div class=daw-fader-marks aria-hidden=true>`),Jh=L(`<span class=daw-fader-mark>`),Yh=300,Xh=100;function Zh(e){let t=String(e),n=t.indexOf(`e-`);if(n>=0)return Number(t.slice(n+2))+Zh(Number(t.slice(0,n)));let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function Qh(e){let t,[n,r]=M(!1),i=()=>e.min??0,a=()=>e.max??1,o=()=>a()-i(),s=()=>e.orientation===`horizontal`,c=()=>!!e.disabled||!(o()>0),l=()=>e.step!==void 0&&e.step>0?e.step:o()/100,u=e=>Math.min(a(),Math.max(i(),e)),d=e=>o()>0?(u(e)-i())/o():0,f=t=>{let n=e.step;if(n===void 0||!(n>0))return Number(u(t).toPrecision(12));let r=u(i()+Math.round((u(t)-i())/n)*n);return Number(r.toFixed(Math.min(15,Math.max(Zh(n),Zh(i())))))},p,m=0,h=()=>{p===void 0&&(p=e.value,m=e.value)},g=()=>{if(p===void 0)return;let t=p;p=void 0,m!==t&&e.onCommit?.(m)},_=t=>{let n=f(t);m=n,n!==e.value&&e.onChange?.(n)},v=0,y=0,b,x,S=()=>{clearTimeout(x),x=void 0,b=void 0,g()},C=()=>{r(!1),g()};Yr(()=>{let n=t=>{if(c())return;let n=t.deltaY===0?t.deltaX:t.deltaY;if(n===0)return;t.preventDefault();let r=t.deltaMode===1?n*33:t.deltaMode===2?n*300:n;h(),b=u((b??e.value)-r/Xh*l()*(t.shiftKey?.1:1)),_(b),clearTimeout(x),x=setTimeout(S,Yh)};return t.addEventListener(`wheel`,n,{passive:!1}),()=>{t.removeEventListener(`wheel`,n),clearTimeout(x)}});var w=Kh();w.addEventListener(`blur`,()=>{n()||g()}),w._$$keyup=e=>{[`ArrowUp`,`ArrowRight`,`ArrowDown`,`ArrowLeft`,`PageUp`,`PageDown`,`Home`,`End`].includes(e.key)&&g()},w._$$keydown=t=>{if(c())return;let n,r=t.shiftKey?10:1;if(t.key===`ArrowUp`||t.key===`ArrowRight`)n=e.value+l()*r;else if(t.key===`ArrowDown`||t.key===`ArrowLeft`)n=e.value-l()*r;else if(t.key===`PageUp`)n=e.value+l()*10;else if(t.key===`PageDown`)n=e.value-l()*10;else if(t.key===`Home`)n=i();else if(t.key===`End`)n=a();else return;h(),_(n),t.preventDefault(),t.stopPropagation()},w._$$dblclick=()=>{c()||(h(),_(e.defaultValue??i()),g())},w.addEventListener(`lostpointercapture`,C),w.addEventListener(`pointercancel`,C),w._$$pointerup=e=>{t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),C()},w._$$pointermove=e=>{if(c()||!t.hasPointerCapture(e.pointerId))return;let n=t.getBoundingClientRect(),r=Math.max(1,s()?n.width:n.height),i=s()?e.clientX:e.clientY,a=s()?i-y:y-i;y=i,a!==0&&(v=u(v+a/r*o()*(e.shiftKey?.1:1)),_(v))},w._$$pointerdown=n=>{c()||n.button!==0||(t.setPointerCapture(n.pointerId),t.focus(),r(!0),h(),v=u(e.value),y=s()?n.clientX:n.clientY)};var T=t;typeof T==`function`||Array.isArray(T)?Es(()=>T,w):t=w,F(()=>({e:e.id,t:V([`daw-fader`,{"daw-fader--horizontal":s(),"is-dragging":n()},e.marks?.length?void 0:e.class]),a:d(e.value).toFixed(4),o:c()?-1:0,i:zc()?void 0:e.title,n:e[`aria-label`],s:e[`aria-labelledby`],h:s()?`horizontal`:`vertical`,r:i(),d:a(),l:e.value,u:e.format?.(e.value),c:c()?`true`:void 0}),({e,t,a:n,o:r,i,n:a,s:o,h:s,r:c,d:l,l:u,u:d,c:f},p)=>{e!==p?.e&&z(w,`id`,e),B(w,t,p?.t),n!==p?.a&&H(w,`--daw-fader-pos`,n),r!==p?.o&&z(w,`tabindex`,r),i!==p?.i&&z(w,`title`,i),a!==p?.n&&z(w,`aria-label`,a),o!==p?.s&&z(w,`aria-labelledby`,o),s!==p?.h&&z(w,`aria-orientation`,s),c!==p?.r&&z(w,`aria-valuemin`,c),l!==p?.d&&z(w,`aria-valuemax`,l),u!==p?.l&&z(w,`aria-valuenow`,u),d!==p?.u&&z(w,`aria-valuetext`,d),f!==p?.c&&z(w,`aria-disabled`,f)});let E=w;return I(()=>I(()=>!!e.marks?.length)()?(()=>{var t=qh(),n=t.firstChild;return U(t,E,n),U(n,N(P,{get each(){return e.marks},children:e=>(()=>{var t=Jh();return U(t,()=>e.label),F(()=>({e:!!e.unity,t:d(e.value).toFixed(4)}),({e,t:n},r)=>{e!==r?.e&&t.classList.toggle(`daw-fader-mark--unity`,e),n!==r?.t&&H(t,`--daw-fader-mark`,n)}),t})()})),F(()=>V([`daw-fader-wrap`,{"daw-fader-wrap--horizontal":s()},e.class]),(e,n)=>{B(t,e,n)}),t})():E)}R([`pointerdown`,`pointermove`,`pointerup`,`dblclick`,`keydown`,`keyup`]);var $h=L(`<div role=slider><span class=daw-knob-face><span class=daw-knob-pointer>`),eg=new Map([[`ArrowUp`,1],[`ArrowRight`,1],[`ArrowDown`,-1],[`ArrowLeft`,-1],[`PageUp`,10],[`PageDown`,-10]]),tg=300,ng=100;function rg(e){let t=String(e),n=t.indexOf(`e-`);if(n>=0)return Number(t.slice(n+2))+rg(Number(t.slice(0,n)));let r=t.indexOf(`.`);return r<0?0:t.length-r-1}function ig(e){let t,[n,r]=M(!1),i=()=>e.min??0,a=()=>e.max??1,o=()=>a()-i(),s=()=>!!e.disabled||!(o()>0),c=()=>e.step!==void 0&&e.step>0?e.step:o()/100,l=e=>Math.min(a(),Math.max(i(),e)),u=t=>{let n=e.step;if(n===void 0||!(n>0))return Number(l(t).toPrecision(12));let r=l(i()+Math.round((l(t)-i())/n)*n);return Number(r.toFixed(Math.min(15,Math.max(rg(n),rg(i())))))},d=e=>o()>0?-135+270*(l(e)-i())/o():-135,f,p=0,m=()=>{f===void 0&&(f=e.value,p=e.value)},h=()=>{if(f===void 0)return;let t=f;f=void 0,p!==t&&e.onCommit?.(p)},g=t=>{let n=u(t);p=n,n!==e.value&&e.onChange?.(n)},_=0,v=0,y,b,x=()=>{clearTimeout(b),b=void 0,y=void 0,h()},S=()=>{r(!1),h()};Yr(()=>{let n=t=>{if(s())return;let n=t.deltaY===0?t.deltaX:t.deltaY;if(n===0)return;t.preventDefault();let r=t.deltaMode===1?n*33:t.deltaMode===2?n*300:n;m(),y=l((y??e.value)-r/ng*c()*(t.shiftKey?.1:1)),g(y),clearTimeout(b),b=setTimeout(x,tg)};return t.addEventListener(`wheel`,n,{passive:!1}),()=>{t.removeEventListener(`wheel`,n),clearTimeout(b)}});var C=$h();C.addEventListener(`blur`,()=>{n()||h()}),C._$$keyup=e=>{(eg.has(e.key)||e.key===`Home`||e.key===`End`)&&h()},C._$$keydown=t=>{if(s())return;let n=eg.get(t.key);if(n!==void 0)m(),g(e.value+n*c());else if(t.key===`Home`||t.key===`End`)m(),g(t.key===`Home`?i():a());else return;t.preventDefault(),t.stopPropagation()},C._$$dblclick=()=>{s()||(m(),g(e.defaultValue??i()),h())},C.addEventListener(`lostpointercapture`,S),C.addEventListener(`pointercancel`,S),C._$$pointerup=e=>{t.hasPointerCapture(e.pointerId)&&t.releasePointerCapture(e.pointerId),S()},C._$$pointermove=n=>{if(s()||!t.hasPointerCapture(n.pointerId))return;let r=v-n.clientY;v=n.clientY,r!==0&&(_=l(_+r/(e.dragRange??200)*o()*(n.shiftKey?.1:1)),g(_))},C._$$pointerdown=n=>{s()||n.button!==0||(t.setPointerCapture(n.pointerId),t.focus(),r(!0),m(),_=l(e.value),v=n.clientY)};var w=t;return typeof w==`function`||Array.isArray(w)?Es(()=>w,C):t=C,F(()=>({e:e.id,t:V([`daw-knob`,e.class,{"is-dragging":n()}]),a:d(e.value).toFixed(2),o:d(e.origin??i()).toFixed(2),i:s()?-1:0,n:zc()?void 0:e.title,s:e[`aria-label`],h:e[`aria-labelledby`],r:i(),d:a(),l:e.value,u:e.format?.(e.value),c:s()?`true`:void 0}),({e,t,a:n,o:r,i,n:a,s:o,h:s,r:c,d:l,l:u,u:d,c:f},p)=>{e!==p?.e&&z(C,`id`,e),B(C,t,p?.t),n!==p?.a&&H(C,`--daw-knob-angle`,n),r!==p?.o&&H(C,`--daw-knob-origin`,r),i!==p?.i&&z(C,`tabindex`,i),a!==p?.n&&z(C,`title`,a),o!==p?.s&&z(C,`aria-label`,o),s!==p?.h&&z(C,`aria-labelledby`,s),c!==p?.r&&z(C,`aria-valuemin`,c),l!==p?.d&&z(C,`aria-valuemax`,l),u!==p?.l&&z(C,`aria-valuenow`,u),d!==p?.u&&z(C,`aria-valuetext`,d),f!==p?.c&&z(C,`aria-disabled`,f)}),C}R([`pointerdown`,`pointermove`,`pointerup`,`dblclick`,`keydown`,`keyup`]);var ag=L(`<svg class=daw-seg7 viewBox="0 0 12 20"aria-hidden=true>`),og=L(`<svg><polygon></svg>`,2),sg=L(`<svg class="daw-seg7 daw-seg7-narrow"viewBox="0 0 4 20"aria-hidden=true>`),cg=L(`<svg><rect class=daw-seg7-on x=1 width=2 height=2></svg>`,2),lg=L(`<span role=img>`),ug=L(`<span class=daw-seg7-text>`);function dg(e){var t=ag();return U(t,N(P,{each:ac,children:t=>(()=>{var n=og();return F(()=>({e:lc[t],t:!!(oc[e.ch]??``).includes(t)}),({e,t},r)=>{e!==r?.e&&z(n,`points`,e),t!==r?.t&&n.classList.toggle(`daw-seg7-on`,t)}),n})()})),t}function fg(e){var t=sg();return U(t,N(P,{get each(){return e.dots},children:e=>(()=>{var t=cg();return z(t,`y`,e),t})()})),t}function pg(e){var t=lg();return U(t,N(P,{get each(){return[...e.text]},keyed:!1,children:e=>I(()=>I(()=>e()===`:`)()?N(fg,{dots:[5.5,12.5]}):I(()=>e()===`.`)()?N(fg,{dots:[18]}):I(()=>e()in oc)()?N(dg,{get ch(){return e()}}):(()=>{var t=ug();return U(t,e),t})())})),F(()=>({e:`daw-seg7-row${e.class?` ${e.class}`:``}`,t:e.text}),({e,t:n},r)=>{B(t,e,r?.e),n!==r?.t&&z(t,`aria-label`,n)}),t}var mg=L(`<div><span class=daw-meter-clip></span><span class=daw-meter-rail><span class=daw-meter-fill></span></span><!><!>`),hg=L(`<span class=daw-meter-peak>`),gg=L(`<span class=daw-meter-label>`),_g=L(`<span class=daw-meter-readout>`),vg=.7,yg=.9,bg=1;function xg(e,t=-60){return!(t<0)||!(e>t)?0:Math.min(1,1-e/t)}var Sg=e=>e>0?Math.min(1,e):0,Cg=e=>e===void 0?void 0:String(Math.round(e*1e4)/1e4);function wg(e){let t=()=>Sg(e.level),n=()=>{let n=t();if(n>=(e.clipAt??bg))return`is-clip`;if(n>=(e.hotAt??yg))return`is-hot`;if(n>=(e.warnAt??vg))return`is-warn`},r=()=>!e.decorative;var i=mg(),a=i.firstChild,o=a.nextSibling,s=o.nextSibling,c=s.nextSibling;return U(o,(()=>{var t=I(()=>e.peak!==void 0);return()=>t()?hg():void 0})(),null),U(i,(()=>{var t=I(()=>!!e.label);return()=>t()?(()=>{var t=gg();return U(t,()=>e.label),t})():void 0})(),s),U(i,(()=>{var t=I(()=>e.readout!==void 0);return()=>t()?(()=>{var t=_g();return U(t,()=>e.readout),t})():void 0})(),c),F(()=>({e:e.id,t:V([`daw-meter`,e.class,n(),{"daw-meter--horizontal":e.orientation===`horizontal`,"daw-meter--gradient":!!e.gradient}]),a:Cg(t()),o:e.peak===void 0?void 0:Cg(Sg(e.peak)),i:Cg(e.warnAt),n:Cg(e.hotAt),s:Cg(e.clipAt),h:r()?`meter`:void 0,r:r()?void 0:`true`,d:r()?e[`aria-label`]??e.label:void 0,l:r()?0:void 0,u:r()?100:void 0,c:r()?Math.round(t()*100):void 0,w:r()?e.readout:void 0,m:!!e.clipped}),({e,t,a:n,o:r,i:o,n:s,s:c,h:l,r:u,d,l:f,u:p,c:m,w:h,m:g},_)=>{e!==_?.e&&z(i,`id`,e),B(i,t,_?.t),n!==_?.a&&H(i,`--daw-meter-level`,n),r!==_?.o&&H(i,`--daw-meter-peak`,r),o!==_?.i&&H(i,`--daw-meter-warn-at`,o),s!==_?.n&&H(i,`--daw-meter-hot-at`,s),c!==_?.s&&H(i,`--daw-meter-clip-at`,c),l!==_?.h&&z(i,`role`,l),u!==_?.r&&z(i,`aria-hidden`,u),d!==_?.d&&z(i,`aria-label`,d),f!==_?.l&&z(i,`aria-valuemin`,f),p!==_?.u&&z(i,`aria-valuemax`,p),m!==_?.c&&z(i,`aria-valuenow`,m),h!==_?.w&&z(i,`aria-valuetext`,h),g!==_?.m&&a.classList.toggle(`is-clipped`,g)}),i}var Tg=L(`<div class=daw-menubar role=menubar><!><div class=daw-menubar-right>`),Eg=L(`<span class=daw-brand>`),Dg=L(`<div class=daw-menu><button class=daw-menu-btn aria-haspopup=menu>`),Og=L(`<div class=sw-menu-backdrop>`),kg=L(`<div class=daw-menu-pop role=menu>`),Ag=L(`<div class=daw-menu-sep role=separator>`),jg=L(`<button class=daw-menu-item><span class=daw-menu-check></span><span class=daw-menu-label></span><span class=daw-menu-shortcut>`),Mg=L(`<i class="bi bi-check2">`);function Ng(e){let[t,n]=M(null),r,i=[],a=e=>{r.contains(e.target)||n(null)};Yr(()=>(document.addEventListener(`pointerdown`,a),()=>document.removeEventListener(`pointerdown`,a)));let o=()=>Array.from(r.querySelectorAll(`.daw-menu-pop .daw-menu-item:not(:disabled)`)),s=(t,r)=>{let a=e.menus.length,s=(t%a+a)%a;n(s),i[s]?.focus(),r&&queueMicrotask(()=>o()[0]?.focus())},c=e=>{let r=t();if(e.key===`Escape`&&r!==null)e.preventDefault(),n(null),i[r]?.focus();else if(r!==null&&(e.key===`ArrowLeft`||e.key===`ArrowRight`))e.preventDefault(),s(r+(e.key===`ArrowRight`?1:-1),!0);else if(r===null){if(e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;e.preventDefault();let t=i.indexOf(document.activeElement);t>=0&&s(t,!0)}else if(!e.ctrlKey&&!e.altKey&&!e.metaKey){let t=o(),n=t.map(e=>e.querySelector(`.daw-menu-label`)?.textContent??``),r=uc(e.key,n,t.indexOf(document.activeElement));if(r<0)return;e.preventDefault(),t[r]?.focus()}};var l=Tg(),u=l.firstChild,d=u.nextSibling;l._$$keydown=c;var f=r;return typeof f==`function`||Array.isArray(f)?Es(()=>f,l):r=l,U(l,(()=>{var t=I(()=>!!e.brand);return()=>t()?(()=>{var t=Eg();return U(t,()=>e.brand),t})():void 0})(),u),U(l,N(P,{get each(){return e.menus},children:(e,r)=>(()=>{var a=Dg(),o=a.firstChild;return o.addEventListener(`pointerenter`,()=>t()!==null&&n(r())),o._$$click=()=>n(t()===r()?null:r()),Es(()=>e=>i[r()]=e,o),U(o,()=>e.label),U(a,(()=>{var i=I(()=>t()===r());return()=>i()?[(()=>{var e=Og();return e._$$click=()=>n(null),e})(),(()=>{var t=kg();return U(t,N(P,{get each(){return e.items},children:e=>e===`separator`?Ag():(()=>{var t=jg(),r=t.firstChild,i=r.nextSibling,a=i.nextSibling;return t._$$click=()=>{Xr(()=>n(null)),e.action()},U(r,(()=>{var t=I(()=>!!e.checked);return()=>t()?Mg():null})()),U(i,()=>e.label),U(a,()=>e.shortcut??``),F(()=>({e:e.checked===void 0?`menuitem`:e.radio?`menuitemradio`:`menuitemcheckbox`,t:Bc(e.checked),a:e.disabled}),({e,t:n,a:r},i)=>{e!==i?.e&&z(t,`role`,e),n!==i?.t&&z(t,`aria-checked`,n),r!==i?.a&&z(t,`disabled`,r)}),t})()})),F(()=>e.label,e=>{z(t,`aria-label`,e)}),t})()]:void 0})(),null),F(()=>({e:t()===r(),t:Bc(t()===r())}),({e,t},n)=>{e!==n?.e&&o.classList.toggle(`daw-menu-btn--open`,e),t!==n?.t&&z(o,`aria-expanded`,t)}),a})()}),d),U(d,()=>e.children),l}R([`keydown`,`click`]);var Pg=L(`<div role=slider aria-valuemin=0><div class=daw-seek-fill></div><!><!>`),Fg=L(`<div class=daw-seek-mark>`),Ig=L(`<div class=daw-seek-tip>`);function Lg(e){let t,[n,r]=M(null),[i,a]=M(!1),o=t=>Math.min(e.max,Math.max(0,Math.round(t))),s=t=>e.max>0?o(t)/e.max*100:0,c=()=>e.disabled||e.max<=0,l=t=>{let n=o(t);n!==e.value&&e.onInput(n)},u=n=>{let r=t.getBoundingClientRect();return o((n.clientX-r.left)/Math.max(r.width,1)*e.max)},d=n=>{t.hasPointerCapture(n.pointerId)&&(t.releasePointerCapture(n.pointerId),a(!1),e.onScrubEnd?.())};var f=Pg(),p=f.firstChild,m=p.nextSibling,h=m.nextSibling;f._$$keydown=t=>{if(c())return;let n={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10}[t.key];if(n!==void 0)l(e.value+n);else if(t.key===`Home`)l(0);else if(t.key===`End`)l(e.max);else return;t.preventDefault(),t.stopPropagation()},f.addEventListener(`pointercancel`,d),f._$$pointerup=d,f.addEventListener(`pointerleave`,()=>r(null)),f._$$pointermove=e=>{if(c())return;let n=u(e);r(n),t.hasPointerCapture(e.pointerId)&&l(n)},f._$$pointerdown=n=>{c()||n.button!==0||(t.setPointerCapture(n.pointerId),t.focus(),a(!0),e.onScrubStart?.(),l(u(n)))};var g=t;return typeof g==`function`||Array.isArray(g)?Es(()=>g,f):t=f,U(f,N(P,{get each(){return e.marks??[]},children:e=>(()=>{var t=Fg();return F(()=>({e:`${s(e.value)}%`,t:e.title}),({e,t:n},r)=>{e!==r?.e&&H(t,`left`,e),n!==r?.t&&z(t,`title`,n)}),t})()}),m),U(f,(()=>{var t=I(()=>!!(e.format&&(i()?e.value:n())!==null));return()=>t()?(()=>{var t=Ig();return U(t,()=>e.format(i()?e.value:n())),F(()=>`${Math.min(94,Math.max(6,s(i()?e.value:n())))}%`,e=>{H(t,`left`,e)}),t})():void 0})(),h),F(()=>({e:V([`daw-seek`,e.class,{"is-dragging":i()}]),t:c()?-1:0,a:e[`aria-label`],o:e.max,i:e.value,n:e.format?.(e.value),s:c()?`true`:void 0,h:`${s(e.value)}%`}),({e,t,a:n,o:r,i,n:a,s:o,h:s},c)=>{B(f,e,c?.e),t!==c?.t&&z(f,`tabindex`,t),n!==c?.a&&z(f,`aria-label`,n),r!==c?.o&&z(f,`aria-valuemax`,r),i!==c?.i&&z(f,`aria-valuenow`,i),a!==c?.n&&z(f,`aria-valuetext`,a),o!==c?.s&&z(f,`aria-disabled`,o),s!==c?.h&&H(p,`width`,s)}),f}R([`pointerdown`,`pointermove`,`pointerup`,`keydown`]);var Rg=L(`<button type=button>`),zg={mute:[`mute`,`muteShort`],solo:[`solo`,`soloShort`],arm:[`recordArm`,`recordArmShort`],monitor:[`monitor`,`monitorShort`]};function Bg(e){let t=()=>e[`aria-label`]??K(zg[e.kind][0]);var n=Rg();return n._$$click=t=>e.onChange?.(!e.pressed,t),U(n,()=>e.label??K(zg[e.kind][1])),F(()=>({e:e.id,t:V([`win-button`,`daw-toggle`,`daw-toggle--${e.kind}`,e.class]),a:zc()?void 0:e.title??t(),o:t(),i:Bc(e.pressed),n:e.disabled}),({e,t,a:r,o:i,i:a,n:o},s)=>{e!==s?.e&&z(n,`id`,e),B(n,t,s?.t),r!==s?.a&&z(n,`title`,r),i!==s?.o&&z(n,`aria-label`,i),a!==s?.i&&z(n,`aria-pressed`,a),o!==s?.n&&z(n,`disabled`,o)}),n}R([`click`]);var Vg=L(`<div role=group>`),Hg=L(`<button type=button class=daw-key>`),Ug=L(`<span>`),Wg=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`],Gg=e=>`${Wg[(e%12+12)%12]}${Math.floor(e/12)-1}`;function Kg(e){var t=Vg();return U(t,N(P,{get each(){return mc(e.low,e.high)},keyed:e=>e.note,children:t=>{let n=()=>(e.noteName??Gg)(t().note);var r=Hg();return r._$$click=n=>e.onKey?.(t().note,n),U(r,N(Wo,{get when(){return e.keyLabel?.(t().note)},children:e=>(()=>{var t=Ug();return U(t,e),t})()})),F(()=>({e:!!t().black,t:e.root===t().note,a:String(t().x),o:String(t().width),i:n(),n:n(),s:Bc(!!e.pressed?.includes(t().note)),h:e.disabled}),({e,t,a:n,o:i,i:a,n:o,s,h:c},l)=>{e!==l?.e&&r.classList.toggle(`daw-key--black`,e),t!==l?.t&&r.classList.toggle(`daw-key--root`,t),n!==l?.a&&H(r,`--daw-key-x`,n),i!==l?.o&&H(r,`--daw-key-w`,i),a!==l?.i&&z(r,`title`,a),o!==l?.n&&z(r,`aria-label`,o),s!==l?.s&&z(r,`aria-pressed`,s),c!==l?.h&&z(r,`disabled`,c)}),r}})),F(()=>({e:e.id,t:V([`daw-piano`,e.class]),a:e[`aria-label`]}),({e,t:n,a:r},i)=>{e!==i?.e&&z(t,`id`,e),B(t,n,i?.t),r!==i?.a&&z(t,`aria-label`,r)}),t}R([`click`]);var qg=L(`<div role=separator tabindex=0>`);function Jg(e){let[t,n]=M(!1),r=!1,i=0,a=0,o=0,s=0,c=()=>typeof e.max==`function`?e.max():e.max,l=t=>e.vertical?t.clientX:t.clientY,u=()=>{r&&(r=!1,n(!1),s!==a&&e.onCommit?.(s))},d=t=>{t!==e.size&&(e.onInput(t),e.onCommit?.(t))};var f=qg();return f._$$keydown=t=>{if(t.ctrlKey||t.altKey||t.metaKey)return;let n={vertical:e.vertical,before:e.before,size:e.size,min:e.min,max:c()},r=gc(t.key,t.shiftKey,n);r!==void 0&&(t.preventDefault(),t.stopPropagation(),d(r))},f._$$dblclick=()=>e.defaultSize!==void 0&&d(hc(e.defaultSize,e.min,c())),f.addEventListener(`lostpointercapture`,u),f._$$pointerup=u,f._$$pointermove=t=>{if(!r)return;let n=l(t)-i,c=hc(a+(e.before?-n:n),e.min,o);c!==s&&(s=c,e.onInput(c))},f._$$pointerdown=t=>{t.button===0&&(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),i=l(t),a=s=e.size,o=c(),r=!0,n(!0))},F(()=>({e:V([`daw-splitter`,e.class,{"daw-splitter--v":!!e.vertical,"is-dragging":t()}]),t:e.title,a:e[`aria-label`],o:e.vertical?`vertical`:`horizontal`,i:e.min,n:Math.round(Math.max(e.min,e.size,c())),s:Math.round(e.size)}),({e,t,a:n,o:r,i,n:a,s:o},s)=>{B(f,e,s?.e),t!==s?.t&&z(f,`title`,t),n!==s?.a&&z(f,`aria-label`,n),r!==s?.o&&z(f,`aria-orientation`,r),i!==s?.i&&z(f,`aria-valuemin`,i),a!==s?.n&&z(f,`aria-valuemax`,a),o!==s?.s&&z(f,`aria-valuenow`,o)}),f}R([`pointerdown`,`pointermove`,`pointerup`,`dblclick`,`keydown`]);var Yg={close:`Close`,dismiss:`Dismiss`,delete:`Delete`,increase:`Increase`,decrease:`Decrease`,mute:`Mute`,muteShort:`M`,solo:`Solo`,soloShort:`S`,recordArm:`Record arm`,recordArmShort:`R`,monitor:`Input monitoring`,monitorShort:`I`};function Xg(){var e=document.documentElement;return e.getAttribute(`data-density`)===`touch`||(e.getAttribute(`data-layout`)||``).indexOf(`mobile`)===0}var Zg=0;function Qg(){return`sw-v`+ ++Zg}function Q(e,t,n){var r=document.createElement(e);if(t&&(r.className=t),n)for(var i in n)n[i]!=null&&n[i]!==!1&&r.setAttribute(i,n[i]===!0?``:n[i]);return r}function $(e,t){t!=null&&(typeof t==`string`?e.appendChild(document.createTextNode(t)):e.appendChild(t))}function $g(e){return Q(`i`,`bi bi-`+e,{"aria-hidden":`true`})}function e_(e){var t=e.text!=null&&e.text!==``,n=`win-button ds-btn-`+(e.size||(e.icon&&!t?`icon`:`compact`));e.variant===`primary`&&(n+=` primary`),e.variant===`danger`&&(n+=` ds-btn-danger`),e.active&&(n+=` active`),e.class&&(n+=` `+e.class);var r=Q(`button`,n,{type:`button`,title:e.title,"aria-label":e.ariaLabel||(t?null:e.title)});if(r.disabled=!!e.disabled,e.icon){var i=Q(`span`,`ds-btn-icon-wrap`);$(i,typeof e.icon==`string`?$g(e.icon):e.icon),r.appendChild(i)}if(t){var a=Q(`span`,`ds-btn-text`);$(a,e.text),r.appendChild(a)}return e.onClick&&r.addEventListener(`click`,e.onClick),r}function t_(e,t){var n=Q(`span`,`ds-icon-text`),r=Q(`span`,`ds-icon-inline`);r.appendChild($g(e)),n.appendChild(r);var i=Q(`span`);return $(i,t),n.appendChild(i),n}function n_(e){var t=Q(`div`,`group-box`+(e.flush?` group-box--flush`:``)+(e.class?` `+e.class:``)),n=Q(`div`,`group-box-title`);if($(n,e.icon?t_(e.icon,e.title):e.title),t.appendChild(n),e.actions&&e.actions.length){var r=Q(`div`,`group-box-actions`);e.actions.forEach(function(e){r.appendChild(e)}),t.appendChild(r),t.classList.add(`group-box--has-actions`)}var i=Q(`div`,`group-box-body`);return t.appendChild(i),{root:t,body:i}}function r_(e){var t=Q(`button`,`ds-switch`,{type:`button`,role:`switch`,"aria-label":e.ariaLabel,title:e.title}),n=Q(`span`,`ds-switch-track`);if(n.appendChild(Q(`span`,`ds-switch-thumb`)),t.appendChild(n),e.label){var r=Q(`span`,`ds-switch-label`);$(r,e.label),t.appendChild(r)}var i=!!e.checked,a=function(e){i=!!e,t.classList.toggle(`checked`,i),t.setAttribute(`aria-checked`,String(i))};return a(i),t.disabled=!!e.disabled,t.addEventListener(`click`,function(){a(!i),e.onChange&&e.onChange(i)}),t.set=a,t}function i_(e){var t=Q(`div`,`ds-segmented-switch`+(e.fill?` ds-segmented-switch--fill`:``),{role:`radiogroup`,"aria-label":e.ariaLabel}),n=e.value,r=e.options.map(function(n){var r=e_({icon:n.icon,text:n.text,title:n.title,class:`ds-segmented-btn`,onClick:function(){i(n.value),e.onChange&&e.onChange(n.value)}});return r.className=r.className.replace(/ ds-btn-\S+/,``),r.setAttribute(`role`,`radio`),r.dataset.value=n.value,t.appendChild(r),r}),i=function(e){n=e,r.forEach(function(t){var n=t.dataset.value===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-checked`,String(n))})};return i(n),t.set=i,t}function a_(e){var t=Q(`div`,`ds-banner`+(e.tone&&e.tone!==`info`?` ds-banner--`+e.tone:``),{role:e.tone===`error`?`alert`:`status`});e.icon&&t.appendChild($g(e.icon));var n=Q(`span`);if($(n,e.text),t.appendChild(n),e.actions&&e.actions.length){var r=Q(`span`,`ds-banner-actions`);e.actions.forEach(function(e){r.appendChild(e)}),t.appendChild(r)}return t}function o_(e){e||={};var t=Q(`div`,`ds-progress-track`+(e.thin?` ds-progress-track--thin`:``)+(e.error?` ds-progress-track--error`:``)+(e.class?` `+e.class:``),{role:`progressbar`,"aria-label":e.ariaLabel,"aria-valuemin":`0`,"aria-valuemax":`100`}),n=Q(`div`,`ds-progress-fill`);t.appendChild(n);var r=function(e){var r=e==null;if(t.classList.toggle(`ds-progress-track--indeterminate`,r),r)t.removeAttribute(`aria-valuenow`),n.style.removeProperty(`width`);else{var i=Math.min(100,Math.max(0,e*100));t.setAttribute(`aria-valuenow`,String(Math.round(i))),n.style.width=i+`%`}};return r(e.value),t.set=r,t}function s_(e){e||={};var t=Q(`div`,`ds-drop-zone`+(e.class?` `+e.class:``)),n=Q(`div`,`ds-drop-icon`);n.appendChild($g(e.icon||`image`)),t.appendChild(n);var r=Q(`span`);return $(r,e.text),t.appendChild(r),t.setActive=function(e){t.classList.toggle(`ds-drop-active`,!!e)},t.setActive(e.active),t}function c_(e){var t=0,n=0,r=[],i=!!e.disabled,a=null,o=!1,s=Q(`div`,`daw-seek`+(e.class?` `+e.class:``),{role:`slider`,"aria-label":e.ariaLabel,"aria-valuemin":`0`}),c=Q(`div`,`daw-seek-fill`),l=Q(`div`,`daw-seek-tip`),u=[];s.appendChild(c);var d=function(e){return Math.min(n,Math.max(0,Math.round(e)))},f=function(e){return n>0?d(e)/n*100:0},p=function(){return i||n<=0},m=function(){var n=o?t:a;!e.format||n===null?l.parentNode&&l.parentNode.removeChild(l):(l.style.left=Math.min(94,Math.max(6,f(n)))+`%`,l.textContent=e.format(n),l.parentNode||s.appendChild(l))},h=function(){var i=p();s.tabIndex=i?-1:0,s.setAttribute(`aria-valuemax`,String(n)),s.setAttribute(`aria-valuenow`,String(t)),e.format&&s.setAttribute(`aria-valuetext`,e.format(t)),i?s.setAttribute(`aria-disabled`,`true`):s.removeAttribute(`aria-disabled`),s.classList.toggle(`is-dragging`,o),c.style.width=f(t)+`%`;for(var a=0;a<u.length;a++)u[a].style.left=f(r[a].value)+`%`;m()},g=function(){for(var e=0;e<u.length;e++)s.removeChild(u[e]);u=[];for(var t=0;t<r.length;t++){var n=Q(`div`,`daw-seek-mark`,{title:r[t].title});s.insertBefore(n,l.parentNode?l:null),u.push(n)}},_=function(n){var r=d(n);r!==t&&(t=r,h(),e.onInput(r))},v=function(e){var t=s.getBoundingClientRect();return d((e.clientX-t.left)/Math.max(t.width,1)*n)},y=function(t){s.hasPointerCapture(t.pointerId)&&(s.releasePointerCapture(t.pointerId),o=!1,h(),e.onScrubEnd&&e.onScrubEnd())};return s.addEventListener(`pointerdown`,function(t){p()||t.button!==0||(s.setPointerCapture(t.pointerId),s.focus(),o=!0,h(),e.onScrubStart&&e.onScrubStart(),_(v(t)))}),s.addEventListener(`pointermove`,function(e){if(!p()){var t=v(e);a=t,m(),s.hasPointerCapture(e.pointerId)&&_(t)}}),s.addEventListener(`pointerleave`,function(){a=null,m()}),s.addEventListener(`pointerup`,y),s.addEventListener(`pointercancel`,y),s.addEventListener(`keydown`,function(e){if(!p()){var r={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1,PageDown:-10,PageUp:10}[e.key];if(r!==void 0)_(t+r);else if(e.key===`Home`)_(0);else if(e.key===`End`)_(n);else return;e.preventDefault(),e.stopPropagation()}}),s.set=function(e){t=d(e),h()},s.setMax=function(e){n=Math.max(0,Math.round(e)),t=d(t),h()},s.setMarks=function(e){r=e?e.slice():[],g(),h()},s.setDisabled=function(e){i=!!e,h()},n=Math.max(0,Math.round(e.max)),t=d(e.value||0),s.setMarks(e.marks),s}var l_=10;function u_(e){var t=[],n=-1,r=c_({max:0,class:e.class,ariaLabel:e.ariaLabel,format:function(e){var n=e/l_,r=yc(t,n);return r?vc(n)+`  `+r.name:vc(n)},onInput:function(t){n=t,e.onSeek(t/l_)},onScrubStart:e.onScrubStart,onScrubEnd:function(){r.blur(),e.onScrubEnd&&e.onScrubEnd()}});return e.id&&(r.id=e.id),r.setSong=function(e,i){t=i||[],n=-1,r.setMax(Math.max(0,Math.floor(e*l_))),r.setMarks(t.slice(1).map(function(e){return{value:Math.round(e.start*l_),title:e.name}}))},r.setTime=function(e){var t=Math.floor(e*l_+1e-6);t!==n&&(n=t,r.set(t))},r}function d_(e,t){t||={};var n=t.labels||{},r=function(e,r){return t.iconsOnly?void 0:n[e]||r},i=i_({value:e.layoutPref(),fill:t.fill,ariaLabel:n.layout||`Layout`,options:[{value:`auto`,icon:`display`,text:r(`auto`,`Auto`),title:n.auto||`Auto`},{value:`desktop`,icon:`pc-display`,text:r(`desktop`,`Desktop`),title:n.desktop||`Desktop`},{value:`mobile`,icon:`phone`,text:r(`mobile`,`Mobile`),title:n.mobile||`Mobile`},{value:`mobile-dense`,icon:`grid-3x3-gap`,text:r(`mobileDense`,`Mobile dense`),title:n.mobileDense||`Mobile dense`}],onChange:function(n){e.setLayout(n),t.onChange&&t.onChange(n)}});return i.destroy=e.subscribe(function(e){i.set(e.layoutPref)}),i}function f_(e){var t=Q(`header`,`sw-appbar`+(e.class?` `+e.class:``)),n=Q(`div`,`sw-appbar-leading`);e.onBack?n.appendChild(e_({icon:`chevron-left`,text:e.backText||`Back`,size:`sm`,class:`sw-appbar-back`,onClick:e.onBack})):e.leading&&e.leading.forEach(function(e){n.appendChild(e)});var r=Q(`h1`,`sw-appbar-title`);$(r,e.title);var i=Q(`div`,`sw-appbar-actions`);return(e.actions||[]).forEach(function(e){i.appendChild(e)}),t.append(n,r,i),t.setTitle=function(e){r.textContent=``,$(r,e)},t}function p_(e){var t=Q(`nav`,`sw-bottom-nav`+(e.class?` `+e.class:``),{"aria-label":e.ariaLabel}),n=e.items.map(function(n){var r=Q(`button`,`sw-bottom-nav-item`,{type:`button`,id:n.id});r.disabled=!!n.disabled,r.dataset.value=n.value;var i=Q(`span`,`sw-bottom-nav-icon`);$(i,typeof n.icon==`string`?$g(n.icon):n.icon);var a=Q(`span`,`sw-bottom-nav-badge`);i.appendChild(a);var o=Q(`span`,`sw-bottom-nav-text`);return $(o,n.text),r.append(i,o),r.addEventListener(`click`,function(){e.onChange&&e.onChange(n.value)}),t.appendChild(r),{value:n.value,btn:r,badge:a}});return t.set=function(e){n.forEach(function(t){var n=t.value===e;t.btn.classList.toggle(`active`,n),n?t.btn.setAttribute(`aria-current`,`page`):t.btn.removeAttribute(`aria-current`)})},t.setBadge=function(e,t){n.forEach(function(n){if(n.value===e){var r=t!=null&&t!==0&&t!==``;n.badge.textContent=r?String(t):``,n.badge.hidden=!r}})},e.items.forEach(function(e){t.setBadge(e.value,e.badge)}),t.set(e.value==null?null:e.value),t}function m_(e){var t=Q(`label`,`sw-check`+(e.class?` `+e.class:``),{title:e.title}),n=Q(`input`,`sw-check-input`,{type:`checkbox`,id:e.id,"aria-label":e.ariaLabel});if(t.appendChild(n),e.text!=null){var r=Q(`span`,`sw-check-text`);$(r,e.text),t.appendChild(r)}return n.addEventListener(`change`,function(){e.onChange&&e.onChange(n.checked)}),t.input=n,t.set=function(e,t){n.checked=!!e,n.indeterminate=!!t},t.setDisabled=function(e){n.disabled=!!e,t.classList.toggle(`is-disabled`,!!e)},t.set(e.checked,e.indeterminate),t.setDisabled(e.disabled),t}function h_(e){var t=Q(`select`,`input-field ds-select`+(e.class?` `+e.class:``),{id:e.id,title:e.title,"aria-label":e.ariaLabel});return t.setOptions=function(e){var n=t.value;t.textContent=``,e.forEach(function(e){var r=Q(`option`,``,{value:e.value});r.textContent=e.label,t.appendChild(r),e.value===n&&(t.value=n)})},t.setOptions(e.options),e.value!=null&&(t.value=e.value),t.disabled=!!e.disabled,t.addEventListener(`change`,function(){e.onChange&&e.onChange(t.value)}),t}function g_(e){var t=String(e),n=t.indexOf(`e-`);if(n>=0)return Number(t.slice(n+2))+g_(Number(t.slice(0,n)));var r=t.indexOf(`.`);return r<0?0:t.length-r-1}function __(e){var t=e.step>0?e.step:1,n=Math.max(0,e.decimals||0),r=-1/0,i=1/0,a=e.value,o=!1,s=Q(`div`,`sw-spin`+(e.class?` `+e.class:``),{title:e.title}),c=Q(`input`,`input-field sw-spin-input`,{id:e.id,type:`text`,inputmode:`decimal`,autocomplete:`off`,role:`spinbutton`,"aria-label":e.ariaLabel}),l=function(e){return e.toFixed(n)},u=function(){return c.value!==l(a)},d=function(){var e=c.value.trim().replace(`,`,`.`),t=e===``?NaN:Number(e);return isFinite(t)?t:void 0},f=function(a){var o=isFinite(r)?r:0,s=Math.min(i,Math.max(r,e.snap===!1?a:o+Math.round((a-o)/t)*t));return Number(s.toFixed(Math.min(15,Math.max(n,g_(t),isFinite(r)?g_(r):0))))},p=function(){c.value=l(a),c.setAttribute(`aria-valuenow`,String(a))},m=function(t){var n=t!==a;a=t,p(),n&&e.onChange&&e.onChange(t)},h=function(){if(u()){var e=d();e===void 0?p():m(f(e))}},g=function(e){if(o)return!1;var n=u()?d():void 0,r=n===void 0?a:n,i=f(r+e*t);return m(i),i!==r},_,v,y=function(){clearTimeout(_),clearInterval(v),[`pointerup`,`pointercancel`,`blur`].forEach(function(e){window.removeEventListener(e,y)})},b=function(e){var t=Q(`button`,`sw-spin-btn `+(e>0?`sw-spin-up`:`sw-spin-down`),{type:`button`,"aria-label":e>0?Yg.increase:Yg.decrease});return t.tabIndex=-1,t.addEventListener(`pointerdown`,function(t){t.button!==0||o||(t.preventDefault(),y(),g(e)&&([`pointerup`,`pointercancel`,`blur`].forEach(function(e){window.addEventListener(e,y)}),_=setTimeout(function(){v=setInterval(function(){s.isConnected&&g(e)||y()},60)},400)))}),t.addEventListener(`pointerleave`,y),t.addEventListener(`mousedown`,function(e){e.preventDefault()}),t.addEventListener(`click`,function(t){t.detail===0&&g(e)}),t};c.addEventListener(`blur`,h),c.addEventListener(`keydown`,function(e){if(!e.isComposing){var t={ArrowUp:1,ArrowDown:-1,PageUp:10,PageDown:-10}[e.key];t?(e.preventDefault(),g(t)):e.key===`Enter`?(u()&&e.preventDefault(),h()):e.key===`Escape`&&u()&&(e.preventDefault(),e.stopPropagation(),p())}});var x=Q(`span`,`sw-spin-btns`),S=b(1),C=b(-1);return x.appendChild(S),x.appendChild(C),s.appendChild(c),s.appendChild(x),s.input=c,s.set=function(e){a=e,p()},s.setRange=function(e,t){r=e??-1/0,i=t??1/0,[[`aria-valuemin`,e],[`aria-valuemax`,t]].forEach(function(e){e[1]==null?c.removeAttribute(e[0]):c.setAttribute(e[0],String(e[1]))})},s.setDisabled=function(e){o=c.disabled=S.disabled=C.disabled=!!e,e&&y(),s.classList.toggle(`is-disabled`,o)},Object.defineProperty(s,"value",{get:function(){return a}}),s.setRange(e.min,e.max),s.setDisabled(e.disabled),p(),s}function v_(e){var t=Q(`div`,`sw-field`+(e.inline?` sw-field--inline`:``)+(e.class?` `+e.class:``),{title:e.title}),n=Q(`label`,`sw-field-label`,{for:e.for});$(n,e.label),t.appendChild(n),$(t,e.control);var r=null;t.setValue=function(n){r||(r=Q(`output`,`sw-field-value`,{for:e.for}),t.insertBefore(r,i)),r.textContent=n};var i=null;return e.hint!=null&&(i=Q(`span`,`sw-field-hint`),$(i,e.hint),t.appendChild(i)),e.value!=null&&t.setValue(e.value),t}function y_(e){var t=Q(`kbd`,`sw-kbd`+(e.conflict?` sw-kbd--conflict`:``)+(e.class?` `+e.class:``),{title:e.title});if($(t,e.keys),e.onRemove){var n=Q(`button`,`sw-kbd-remove`,{type:`button`,"aria-label":Yg.delete+` `+e.keys});n.appendChild($g(`x-lg`)),n.addEventListener(`click`,e.onRemove),t.appendChild(n)}return t}function b_(e){var t=Qg(),n=[],r=[],i=e.value==null?null:e.value,a=Q(`div`,`sw-list`+(e.plain?` sw-list--plain`:``)+(e.class?` `+e.class:``),{id:e.id,role:`listbox`,"aria-label":e.ariaLabel});a.tabIndex=0;var o=function(){for(var e=0;e<n.length;e++)if(n[e].value===i)return e;return-1},s=function(e){var t=e.offsetTop,n=t+e.offsetHeight;t<a.scrollTop?a.scrollTop=t:n>a.scrollTop+a.clientHeight&&(a.scrollTop=n-a.clientHeight)},c=function(){var e=o();if(r.forEach(function(t,n){t.classList.toggle(`is-selected`,n===e),t.setAttribute(`aria-selected`,String(n===e))}),e<0)return a.removeAttribute(`aria-activedescendant`);a.setAttribute(`aria-activedescendant`,r[e].id),s(r[e])},l=function(t){t<0||n[t].value===i||(i=n[t].value,c(),e.onSelect&&e.onSelect(i))},u=function(e){var t=e.target.closest?e.target.closest(`.sw-list-item`):null,i=r.indexOf(t);return i>=0&&!n[i].disabled?i:-1};return a.addEventListener(`click`,function(e){l(u(e))}),a.addEventListener(`dblclick`,function(t){var r=u(t);r>=0&&e.onActivate&&e.onActivate(n[r].value)}),a.addEventListener(`contextmenu`,function(t){var r=t.target===a?o():u(t);r>=0&&e.onContextMenu&&e.onContextMenu(n[r].value,t)}),a.addEventListener(`keydown`,function(t){if(!(t.ctrlKey||t.altKey||t.metaKey)){var s=o();if(t.key===`Enter`)return s<0||n[s].disabled||!e.onActivate?void 0:(t.preventDefault(),e.onActivate(i));var c=r.length?Math.max(1,Math.floor(a.clientHeight/(r[0].offsetHeight||1))-1):1,u=dc(t.key,n,s,c);u!==void 0&&(t.preventDefault(),l(u))}}),a.set=function(e){e!==i&&(i=e??null,c())},a.setItems=function(i){if(n=i.slice(),a.textContent=``,r=n.map(function(e,n){var r=Q(`div`,`sw-list-item`+(e.dim?` is-dim`:``),{id:t+`-`+n,role:`option`,"aria-disabled":e.disabled?`true`:null});return[[`sw-list-index`,e.index],[`sw-list-label`,e.label],[`sw-list-meta`,e.meta]].forEach(function(e){if(e[1]!=null){var t=Q(`span`,e[0]);t.textContent=e[1],r.appendChild(t)}}),a.appendChild(r),r}),!r.length&&e.empty!=null){var o=Q(`div`,`sw-list-empty`);$(o,e.empty),a.appendChild(o)}c()},a.setItems(e.items||[]),a}function x_(e){var t=Q(`div`,`ds-subtabs`+(e.class?` `+e.class:``)),n=Q(`div`,`ds-subtabs-left`,{role:`tablist`,"aria-label":e.ariaLabel}),r=e.tabs.map(function(r){var i=e_({text:r.label,icon:r.icon,title:r.title,class:`ds-subtab`,onClick:function(){t.set(r.id),e.onSwitch(r.id)}});if(r.count!=null){var a=Q(`span`,`ds-subtab-count`);a.textContent=String(r.count),i.appendChild(a)}return i.setAttribute(`role`,`tab`),n.appendChild(i),i});if(n.addEventListener(`keydown`,function(e){var t=r.indexOf(document.activeElement),n={ArrowLeft:t-1,ArrowRight:t+1,Home:0,End:r.length-1}[e.key];if(!(t<0||n===void 0)){e.preventDefault();var i=r[(n+r.length)%r.length];i.focus(),i.click()}}),n.addEventListener(`wheel`,function(e){n.scrollWidth<=n.clientWidth||Math.abs(e.deltaY)<=Math.abs(e.deltaX)||(e.preventDefault(),n.scrollLeft+=e.deltaY)},{passive:!1}),t.appendChild(n),e.right&&e.right.length){var i=Q(`div`,`ds-subtabs-right`);e.right.forEach(function(e){i.appendChild(e)}),t.appendChild(i)}return t.set=function(t){e.tabs.forEach(function(e,n){var i=e.id===t,a=r[n];a.classList.toggle(`active`,i),a.setAttribute(`aria-selected`,String(i)),a.tabIndex=i?0:-1,i&&a.isConnected&&a.scrollIntoView({block:`nearest`,inline:`nearest`})})},t.set(e.activeTab),t}var S_=`<svg width="1em" height="1em" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0"/></svg>`;function C_(e,t,n,r){t.forEach(function(t){if((t===`separator`||t.separator)&&e.appendChild(Q(`div`,n+`-sep`,{role:`separator`})),t!==`separator`){var i=Q(`button`,n+`-item`+(t.danger?` sw-menu-item--danger`:``),{type:`button`,role:t.checked===void 0?`menuitem`:t.radio?`menuitemradio`:`menuitemcheckbox`,"aria-checked":t.checked===void 0?null:String(!!t.checked)});i.disabled=!!t.disabled;var a=Q(`span`,n+`-check`),o=Q(`span`,n+`-label`),s=Q(`span`,n+`-shortcut`);t.checked?a.innerHTML=S_:t.icon&&a.appendChild($g(t.icon)),o.textContent=t.label,s.textContent=t.shortcut||``,i.append(a,o,s),i.addEventListener(`click`,function(){r(!0),t.action()}),e.appendChild(i)}})}function w_(e,t){if(t.ctrlKey||t.altKey||t.metaKey)return!1;var n=Array.prototype.slice.call(e.querySelectorAll(`button:not(:disabled)`)),r=uc(t.key,n.map(function(e){return e.children[1].textContent}),n.indexOf(document.activeElement));return r<0?!1:(n[r].focus(),!0)}var T_=null;function E_(e){T_&&T_.close();var t=document.activeElement,n=t&&t.closest&&t.closest(`.ds-modal-backdrop`)||document.body,r=Q(`div`,`sw-menu-backdrop`),i=Q(`div`,`sw-menu`+(e.class?` `+e.class:``),{role:`menu`,"aria-label":e.ariaLabel});i.tabIndex=-1;var a=function(n){if(T_===i){T_=null,document.removeEventListener(`pointerdown`,s,!0),window.removeEventListener(`blur`,o);var a=i.contains(document.activeElement)||document.activeElement===document.body;i.remove(),r.remove(),n&&a&&t&&t.isConnected&&t.focus({preventScroll:!0}),e.onClose&&e.onClose()}},o=function(){a(!1)},s=function(t){i.contains(t.target)||t.target===r||(a(!0),e.anchor&&e.anchor.contains(t.target)&&e.anchor.addEventListener(`click`,function(e){e.stopImmediatePropagation()},{capture:!0,once:!0}))};C_(i,e.items,`sw-menu`,a),r.addEventListener(`click`,function(){a(!0)}),i.addEventListener(`contextmenu`,function(e){e.preventDefault()}),i.addEventListener(`keydown`,function(e){if(e.key===`Escape`||e.key===`Tab`)a(!0);else if(!w_(i,e))return e.stopPropagation();e.preventDefault(),e.stopPropagation()}),n.append(r,i);var c=e.anchor?e.anchor.getBoundingClientRect():{left:e.x,bottom:e.y,top:e.y},l=i.offsetWidth,u=i.offsetHeight,d=c.bottom+u+5>window.innerHeight&&c.top-u>=5?c.top-u:c.bottom;return i.style.left=Math.max(5,Math.min(window.innerWidth-l-5,c.left))+`px`,i.style.top=Math.max(5,Math.min(window.innerHeight-u-5,d))+`px`,T_=i,document.addEventListener(`pointerdown`,s,!0),window.addEventListener(`blur`,o),(i.querySelector(`button:not(:disabled)`)||i).focus({preventScroll:!0}),i.close=function(){a(!0)},i}function D_(e){var t=Q(`div`,`daw-menubar`+(e.class?` `+e.class:``),{role:`menubar`,"aria-label":e.ariaLabel}),n=-1,r=null,i=null,a=null;if(e.brand!=null){var o=Q(`span`,`daw-brand`);$(o,e.brand),t.appendChild(o)}var s=function(t,a){if(r&&=(r.remove(),i.remove(),i=null),n=t,l.forEach(function(e,n){e.classList.toggle(`daw-menu-btn--open`,n===t),e.setAttribute(`aria-expanded`,String(n===t))}),!(t<0)){var o=e.menus[t];r=Q(`div`,`daw-menu-pop`,{role:`menu`,"aria-label":o.label}),i=Q(`div`,`sw-menu-backdrop`),i.addEventListener(`click`,function(){c(!0)}),C_(r,typeof o.items==`function`?o.items():o.items,`daw-menu`,c),l[t].parentNode.append(i,r),l[t].focus();var s=a&&r.querySelector(`button:not(:disabled)`);s&&s.focus()}},c=function(e){if(!(n<0)){var t=l[n];s(-1),e&&(a&&a.isConnected?a:t).focus({preventScroll:!0})}},l=e.menus.map(function(e,r){var i=Q(`div`,`daw-menu`),a=Q(`button`,`daw-menu-btn`,{type:`button`,role:`menuitem`,"aria-haspopup":`menu`,"aria-expanded":`false`});return a.textContent=e.label,a.addEventListener(`click`,function(){n===r?c(!0):s(r)}),a.addEventListener(`pointerenter`,function(e){n>=0&&n!==r&&e.pointerType!==`touch`&&s(r)}),i.appendChild(a),t.appendChild(i),a});if(t.addEventListener(`focusin`,function(e){e.relatedTarget&&!t.contains(e.relatedTarget)&&(a=e.relatedTarget)}),document.addEventListener(`pointerdown`,function(e){n>=0&&!t.contains(e.target)&&s(-1)}),t.addEventListener(`keydown`,function(e){var t=l.length,i=l.indexOf(document.activeElement);if(e.key===`Escape`&&(n>=0||i>=0))n>=0?c(!0):a&&a.isConnected&&a.focus({preventScroll:!0});else if(e.key===`Tab`){s(-1);return}else if(e.key===`ArrowLeft`||e.key===`ArrowRight`){var o=n>=0?n:i;if(o<0)return;var u=(o+(e.key===`ArrowRight`?1:-1)+t)%t;n>=0?s(u,!0):l[u].focus()}else if(n<0){if(i<0||e.key!==`ArrowDown`&&e.key!==`ArrowUp`)return;s(i,!0)}else if(!w_(r,e))return;e.preventDefault(),e.stopPropagation()}),e.right&&e.right.length){var u=Q(`div`,`daw-menubar-right`);e.right.forEach(function(e){u.appendChild(e)}),t.appendChild(u)}return t.close=function(){c(!0)},t}function O_(e){var t=Q(`div`,`daw-menu`+(e.class?` `+e.class:``)),n=Q(`button`,`daw-menu-btn`,{type:`button`,title:e.title,"aria-haspopup":`menu`,"aria-expanded":`false`}),r=null,i=null,a=null;n.textContent=e.label,n.disabled=!!e.disabled,t.appendChild(n);var o=function(){return Array.prototype.slice.call(r.querySelectorAll(`button:not(:disabled)`))},s=function(){if(r){var t=o().indexOf(document.activeElement);r.replaceChildren(),C_(r,typeof e.items==`function`?e.items():e.items,`daw-menu`,e.keepOpen?function(){queueMicrotask(s)}:c);var n=t>=0&&o()[t];n&&n.focus()}},c=function(e){r&&(r.remove(),i.remove(),r=i=null,n.classList.remove(`daw-menu-btn--open`),n.setAttribute(`aria-expanded`,`false`),document.removeEventListener(`pointerdown`,u,!0),document.removeEventListener(`keydown`,d,!0),e&&a&&a!==document.body&&a.isConnected&&a.focus({preventScroll:!0}))},l=function(e){a=document.activeElement,r=Q(`div`,`daw-menu-pop`,{role:`menu`,"aria-label":n.textContent}),i=Q(`div`,`sw-menu-backdrop`),i.addEventListener(`click`,function(){c(!0)}),s(),t.append(i,r),n.classList.add(`daw-menu-btn--open`),n.setAttribute(`aria-expanded`,`true`),document.addEventListener(`pointerdown`,u,!0),document.addEventListener(`keydown`,d,!0),e&&o()[0]&&o()[0].focus()},u=function(e){t.contains(e.target)||c()},d=function(e){if(e.key===`Escape`)c(!0);else if(e.key===`Tab`)return c();else if(e.key===` `||e.key===`Enter`){t.contains(e.target)&&e.stopPropagation();return}else if(!w_(r,e))return;e.preventDefault(),e.stopPropagation()};return n.addEventListener(`click`,function(){r?c(!0):l()}),n.addEventListener(`keydown`,function(e){r||e.key!==`ArrowDown`||(l(!0),e.preventDefault(),e.stopPropagation())}),t.button=n,t.isOpen=function(){return!!r},t.refresh=s,t.close=function(){c(!0)},t}var k_=`button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`,A_=[];function j_(e){var t=document.activeElement,n=Qg(),r=!0,i=Q(`div`,`ds-modal-backdrop`+(e.floating?` ds-modal--floating`:``)+(e.sheet?` ds-modal--sheet`:``)+(e.class?` `+e.class:``),{id:e.id}),a=Q(`div`,`ds-modal-window`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":e.title==null?null:n,"aria-label":e.ariaLabel});a.tabIndex=-1,e.width&&(a.style.width=e.width+`px`);var o=function(){(!e.canClose||e.canClose())&&l()},s=function(){return A_[A_.length-1]===i},c=function(){return Array.prototype.filter.call(a.querySelectorAll(k_),function(e){return e.getClientRects().length>0})},l=function(){if(r){r=!1;var n=s();A_.splice(A_.indexOf(i),1),window.removeEventListener(`keydown`,d,!0),document.removeEventListener(`focusin`,f),T_&&i.contains(T_)&&T_.close(),i.remove(),n&&t&&t.isConnected&&t.focus({preventScroll:!0}),e.onClose&&e.onClose()}},u=function(e){if(e.stopPropagation(),e.key===`Escape`&&!e.defaultPrevented)e.preventDefault(),o();else if(e.key===`Tab`){var t=c(),n=t[0],r=t[t.length-1],i=document.activeElement;if(!n)a.focus();else if(e.shiftKey&&(i===n||i===a))r.focus();else if(!e.shiftKey&&i===r)n.focus();else return;e.preventDefault()}},d=function(e){s()&&!i.contains(e.target)&&(a.focus(),u(e))},f=function(e){s()&&!i.contains(e.target)&&(c()[0]||a).focus()};if(e.title!=null){var p=Q(`div`,`ds-modal-header`),m=Q(`span`,`ds-modal-title`,{id:n});$(m,e.title),p.append(m,e_({icon:`x-lg`,title:Yg.close+` (Esc)`,class:`ds-modal-close`,onClick:o})),e.sheet&&M_(p,a,i,o),a.appendChild(p)}var h=function(e,t){var n=Q(`div`,e);return[].concat(t??[]).forEach(function(e){$(n,e)}),n},g=h(`ds-modal-body`,e.body),_=h(`ds-modal-footer`,e.footer);a.appendChild(g),_.childNodes.length&&a.appendChild(_),i.appendChild(a),i.addEventListener(`keydown`,u);var v=!1;return i.addEventListener(`pointerdown`,function(e){v=e.target===i}),i.addEventListener(`click`,function(e){e.target===i&&v&&o()}),window.addEventListener(`keydown`,d,!0),document.addEventListener(`focusin`,f),A_.push(i),document.body.appendChild(i),(a.querySelector(`[autofocus]`)||g.querySelector(k_)||_.querySelector(`.primary`)||c()[0]||a).focus(),{root:i,window:a,body:g,footer:_,close:l}}function M_(e,t,n,r){e.addEventListener(`pointerdown`,function(i){if(Xg()&&i.button===0&&!i.target.closest(`button`)){var a=i.clientY,o=i.timeStamp,s=0;e.setPointerCapture(i.pointerId),t.classList.add(`sw-dragging`);var c=function(e){s=Math.max(0,e.clientY-a),t.style.transform=s?`translateY(`+s+`px)`:``,n.style.opacity=s?String(Math.max(.25,1-s/320)):``},l=function(i){e.removeEventListener(`pointermove`,c),e.removeEventListener(`pointerup`,l),e.removeEventListener(`pointercancel`,l),t.classList.remove(`sw-dragging`),t.style.transform=n.style.opacity=``,i.type===`pointerup`&&(s>80||s>24&&s/Math.max(1,i.timeStamp-o)>.6)&&r()};e.addEventListener(`pointermove`,c),e.addEventListener(`pointerup`,l),e.addEventListener(`pointercancel`,l)}})}var N_=4;function P_(e){var t=document.querySelector(`body > .sw-toast-stack`);t||document.body.appendChild(t=Q(`div`,`sw-toast-stack`));var n=e.tone||`info`,r=Q(`div`,`sw-toast sw-toast--inline`+(n===`info`?``:` sw-toast--`+(n===`error`?`err`:n)),{role:n===`error`?`alert`:`status`});r.appendChild($g(e.icon||{error:`exclamation-circle`,ok:`check-circle`,warn:`exclamation-triangle`}[n]||`info-circle`));var i=Q(`span`,`sw-toast-msg`),a=Q(`span`,`sw-toast-actions`);for($(i,e.text),(e.actions||[]).forEach(function(e){a.appendChild(e)}),r.dismiss=function(){r.parentNode&&(clearTimeout(s),r.remove(),e.onDismiss&&e.onDismiss())},a.appendChild(e_({icon:`x-lg`,size:`icon-sm`,title:Yg.dismiss,onClick:r.dismiss})),r.append(i,a);t.children.length>=N_;)t.children[0].dismiss();t.appendChild(r);var o=e.timeout==null?n===`error`?9e3:4e3:e.timeout,s=o>0?setTimeout(r.dismiss,o):void 0;return r}function F_(e){e||={};var t={warn:e.warnAt==null?.7:e.warnAt,hot:e.hotAt==null?.9:e.hotAt,clip:e.clipAt==null?1:e.clipAt},n=Q(`div`,`daw-meter`+(e.orientation===`horizontal`?` daw-meter--horizontal`:``)+(e.gradient?` daw-meter--gradient`:``)+(e.class?` `+e.class:``),e.decorative?{"aria-hidden":`true`}:{role:`meter`,"aria-label":e.ariaLabel||e.label,"aria-valuemin":`0`,"aria-valuemax":`100`});for(var r in t)n.style.setProperty(`--daw-meter-`+r+`-at`,String(t[r]));var i=Q(`span`,`daw-meter-clip`),a=Q(`span`,`daw-meter-rail`),o=null,s=null;if(a.appendChild(Q(`span`,`daw-meter-fill`)),n.append(i,a),e.label){var c=Q(`span`,`daw-meter-label`);c.textContent=e.label,n.appendChild(c)}var l=function(e){return e>0?Math.min(1,e):0},u={};return n.set=function(r){if(r.level!==void 0){var c=Math.round(l(r.level)*1e4)/1e4,d=c>=t.clip?`is-clip`:c>=t.hot?`is-hot`:c>=t.warn?`is-warn`:``;c!==u.level&&(u.level=c,n.style.setProperty(`--daw-meter-level`,String(c)),e.decorative||n.setAttribute(`aria-valuenow`,String(Math.round(c*100)))),d!==u.zone&&(u.zone=d,[`is-warn`,`is-hot`,`is-clip`].forEach(function(e){n.classList.toggle(e,e===d)}))}r.peak!==void 0&&(o||a.appendChild(o=Q(`span`,`daw-meter-peak`)),n.style.setProperty(`--daw-meter-peak`,String(Math.round(l(r.peak)*1e4)/1e4))),r.clipped!==void 0&&i.classList.toggle(`is-clipped`,!!r.clipped),r.readout!==void 0&&(s||n.appendChild(s=Q(`span`,`daw-meter-readout`)),s.textContent=r.readout,e.decorative||n.setAttribute(`aria-valuetext`,r.readout))},n.set({level:e.level||0,peak:e.peak,clipped:e.clipped,readout:e.readout}),n}function I_(e){var t={mute:[`mute`,`muteShort`],solo:[`solo`,`soloShort`],arm:[`recordArm`,`recordArmShort`],monitor:[`monitor`,`monitorShort`]}[e.kind],n=e.ariaLabel||Yg[t[0]],r=!1,i=Q(`button`,`win-button daw-toggle daw-toggle--`+e.kind+(e.class?` `+e.class:``),{type:`button`,id:e.id,title:e.title||n,"aria-label":n});return i.textContent=e.label||Yg[t[1]],i.disabled=!!e.disabled,i.set=function(e){r=!!e,i.setAttribute(`aria-pressed`,String(r))},i.set(e.pressed),i.addEventListener(`click`,function(t){i.set(!r),e.onChange&&e.onChange(r,t)}),i}var L_=[`C`,`C#`,`D`,`D#`,`E`,`F`,`F#`,`G`,`G#`,`A`,`A#`,`B`];function R_(e){var t=Q(`div`,`daw-piano`+(e.class?` `+e.class:``),{id:e.id,role:`group`,"aria-label":e.ariaLabel}),n=e.noteName||function(e){return L_[(e%12+12)%12]+(Math.floor(e/12)-1)},r=mc(e.low,e.high).map(function(r){var i=n(r.note),a=e.keyLabel&&e.keyLabel(r.note),o=Q(`button`,`daw-key`+(r.black?` daw-key--black`:``),{type:`button`,title:i,"aria-label":i});if(o.style.setProperty(`--daw-key-x`,String(r.x)),o.style.setProperty(`--daw-key-w`,String(r.width)),o.disabled=!!e.disabled,a){var s=Q(`span`);s.textContent=a,o.appendChild(s)}return o.addEventListener(`click`,function(t){e.onKey&&e.onKey(r.note,t)}),t.appendChild(o),{note:r.note,btn:o}});return t.set=function(e){r.forEach(function(t){e.pressed&&t.btn.setAttribute(`aria-pressed`,String(e.pressed.indexOf(t.note)>=0)),e.root!==void 0&&t.btn.classList.toggle(`daw-key--root`,e.root===t.note)})},t.set({pressed:e.pressed||[],root:e.root===void 0?null:e.root}),t}function z_(e){e||={};var t=Q(`dl`,`sw-facts`+(e.class?` `+e.class:``),{id:e.id,"aria-label":e.ariaLabel});return t.setItems=function(e){t.replaceChildren(),e.forEach(function(e){var n=Q(`dt`),r=Q(`dd`);$(n,e[0]),$(r,e[1]),t.append(n,r)})},t.setItems(e.items||[]),t}function B_(e){var t=Q(`div`,`daw-splitter`+(e.vertical?` daw-splitter--v`:``)+(e.class?` `+e.class:``),{role:`separator`,tabindex:`0`,title:e.title,"aria-label":e.ariaLabel,"aria-orientation":e.vertical?`vertical`:`horizontal`}),n=!1,r=0,i=0,a=0,o=0,s=function(t){return e.vertical?t.clientX:t.clientY},c=function(){return typeof e.max==`function`?e.max():e.max},l=function(n){t.setAttribute(`aria-valuemin`,String(e.min)),t.setAttribute(`aria-valuemax`,String(Math.round(Math.max(e.min,n,c())))),t.setAttribute(`aria-valuenow`,String(Math.round(n)))},u=function(t){t!==Math.round(e.size())&&(e.onInput(t),l(t),e.onCommit&&e.onCommit(t))},d=function(){n&&(n=!1,t.classList.remove(`is-dragging`),a!==i&&(l(a),e.onCommit&&e.onCommit(a)))};return t.addEventListener(`focus`,function(){l(e.size())}),t.addEventListener(`pointerdown`,function(l){l.button===0&&(l.preventDefault(),t.setPointerCapture(l.pointerId),r=s(l),i=a=e.size(),o=c(),n=!0,t.classList.add(`is-dragging`))}),t.addEventListener(`pointermove`,function(t){if(n){var c=s(t)-r,l=hc(i+(e.before?-c:c),e.min,o);l!==a&&(a=l,e.onInput(l))}}),t.addEventListener(`pointerup`,d),t.addEventListener(`lostpointercapture`,d),t.addEventListener(`dblclick`,function(){e.defaultSize!==void 0&&u(hc(e.defaultSize,e.min,c()))}),t.addEventListener(`keydown`,function(t){if(!(t.ctrlKey||t.altKey||t.metaKey)){var n=gc(t.key,t.shiftKey,{vertical:e.vertical,before:e.before,size:e.size(),min:e.min,max:c()});n!==void 0&&(t.preventDefault(),t.stopPropagation(),u(n))}}),t}var V_=L(`<canvas style=width:100%;height:100%;display:block>`),H_=L(`<span class=daw-doc-title><span class=daw-dirty-dot></span> song.json <span class=daw-doc-path>~/songs/demo`),U_=L(`<div class="daw-app sc-daw"data-density=compact><div class=daw-transport><div class=daw-transport-group><button class=daw-tbtn title="To start"></button><button class=daw-tbtn title="Previous frame (Left)"></button><button class="daw-tbtn daw-tbtn-play"title=Play></button><button class=daw-tbtn title="Next frame (Right)"></button><button class=daw-tbtn title=Loop></button></div><div class=daw-lcd><div class=daw-lcd-glass><span class="daw-lcd-ann daw-lcd-ann--on"></span><span class=daw-lcd-main></span><span class=daw-lcd-sub><span class=daw-lcd-label>BAR</span><span class=daw-lcd-label>BPM</span><span class=daw-lcd-amber></span></span></div></div><div class=daw-transport-spacer></div><div class=daw-transport-group><span class="daw-chip daw-chip--ok">GPU</span><span class="daw-chip daw-chip--warn">UNSAVED</span><button class="daw-tbtn daw-tbtn--accent"> Solve</button></div></div><div class=sc-seek></div><div class=daw-upper><div class=daw-dock><div class=daw-tabs><span class="daw-tab daw-tab--active">Project <span class=daw-tab-count>12</span></span><span class=daw-tab>Lyrics</span></div><div class=daw-panel-body><!><!></div></div><div class=daw-center><div class=daw-panel-title>Program monitor<span class=daw-panel-title-actions></span></div><div class=daw-panel-body style=display:grid;place-items:center></div></div><div class=daw-dock style=width:220px><div class=daw-panel-title>Inspector</div><div class=daw-panel-body><!><!></div></div></div><div class=daw-timeline-panel><div class=daw-timeline></div></div><div class=daw-statusbar><span class=daw-status-cell><span class=daw-status-dot></span> Ready</span><span class="daw-status-cell daw-status-cell--grow"><span class=daw-status-msg>Solved 128 syllables in 1.4 s</span></span><span class=daw-status-cell>48 kHz`),W_=L(`<div class=ds-item-title>Verse 1`),G_=L(`<div class=ds-item-meta>00:12 – 00:41`),K_=L(`<div class=ds-item-title>Chorus`),q_=L(`<div class=ds-item-meta>00:41 – 01:05`);function J_(e){let t,n=()=>{let e=ic(`--tl-`),n=window.devicePixelRatio||1,r=t.clientWidth,i=t.clientHeight;t.width=r*n,t.height=i*n;let a=t.getContext(`2d`);a.scale(n,n),a.fillStyle=e.bg,a.fillRect(0,0,r,i),a.fillStyle=e.ruler,a.fillRect(0,0,r,18);for(let t=0,n=0;t<r;t+=24,n++)a.fillStyle=n%4==0?e.downbeat:e.beat,a.fillRect(t,18,1,i-18),n%4==0&&(a.fillStyle=e.rulerText,a.font=`10px sans-serif`,a.fillText(String(n/4+1),t+3,12));a.strokeStyle=e.laneBorder,a.beginPath(),a.moveTo(0,60.5),a.lineTo(r,60.5),a.stroke(),a.fillStyle=e.waveVocal;for(let e=0;e<r;e+=2){let t=14*Math.abs(Math.sin(e/17)*Math.cos(e/41));a.fillRect(e,40-t,1,t*2)}let o=[[30,90,e.clip,e.clipHead,`shi`],[130,70,e.clipPinned,e.clipPinnedHead,`ra`],[210,110,e.clipSelected,e.clipSelected,`nai`],[330,80,e.clip,e.clipHead,`yo`]];for(let[t,n,r,i,s]of o)a.fillStyle=r,a.fillRect(t,66,n,26),a.fillStyle=i,a.fillRect(t,66,n,4),a.fillStyle=e.clipText,a.font=`11px sans-serif`,a.fillText(s,t+5,85);a.fillStyle=e.playhead,a.fillRect(250,0,2,i)};Yr(()=>{n();let e=new ResizeObserver(n);return e.observe(t),()=>e.disconnect()}),Bo(()=>e.tick,()=>{let e=requestAnimationFrame(n);return()=>cancelAnimationFrame(e)},{defer:!0});var r=V_(),i=t;return typeof i==`function`||Array.isArray(i)?Es(()=>i,r):t=r,r}function Y_(e){let[t,n]=M(!1),[r,i]=M(!0),[a,o]=M(40),[s,c]=M(100);var l=U_(),u=l.firstChild,d=u.firstChild,f=d.firstChild,p=f.nextSibling,m=p.nextSibling,h=m.nextSibling,g=h.nextSibling,_=d.nextSibling,v=_.firstChild.firstChild,y=v.nextSibling,b=y.nextSibling,x=b.firstChild.nextSibling,S=x.nextSibling,C=_.nextSibling.nextSibling.firstChild.nextSibling.nextSibling,w=C.firstChild,T=u.nextSibling,E=T.nextSibling,ee=E.firstChild,te=ee.firstChild.nextSibling,ne=te.firstChild,re=ne.nextSibling,ie=ee.nextSibling,ae=ie.firstChild,oe=ae.firstChild.nextSibling,se=ae.nextSibling,ce=ie.nextSibling.firstChild.nextSibling,le=ce.firstChild,ue=le.nextSibling,de=E.nextSibling,fe=de.firstChild;return U(l,N(Ng,{get brand(){return[N(G,{name:`soundwave`}),` editor`]},get menus(){return[{label:`File`,items:[{label:`Open folder…`,shortcut:`Ctrl+O`,action:()=>{}},{label:`Save`,shortcut:`Ctrl+S`,action:()=>{}},`separator`,{label:`Export…`,action:()=>{},disabled:!0}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`Ctrl+Z`,action:()=>{}},{label:`Redo`,shortcut:`Ctrl+Y`,action:()=>{}}]},{label:`View`,items:[{label:`Loop playback`,checked:r(),action:()=>i(!r())},{label:`Snap to beats`,checked:!0,action:()=>{}}]}]},get children(){return H_()}}),u),U(f,N(G,{name:`skip-start-fill`})),p._$$click=()=>o(Math.max(0,a()-1)),U(p,N(G,{name:`caret-left-fill`})),m._$$click=()=>n(!t()),U(m,N(G,{get name(){return t()?`pause-fill`:`play-fill`}})),h._$$click=()=>o(Math.min(239,a()+1)),U(h,N(G,{name:`caret-right-fill`})),g._$$click=()=>i(!r()),U(g,N(G,{name:`repeat`})),U(v,()=>t()?`PLAY`:`STOP`),U(y,N(pg,{text:`01:23.45`})),U(b,N(pg,{text:`012.3`}),x),U(S,N(pg,{text:`128.0`})),U(C,N(G,{name:`magic`}),w),U(T,N(Lg,{"aria-label":`Seek`,get value(){return a()},max:239,marks:[{value:96,title:`Key frame 96`}],format:e=>`Frame ${e} · 0:${String(Math.floor(e/24)).padStart(2,`0`)}`,onInput:o})),U(te,N(Wl,{selected:!0,get title(){return W_()},get body(){return G_()},onClick:()=>{}}),ne),U(te,N(Wl,{get title(){return K_()},get body(){return q_()},onClick:()=>{}}),re),U(oe,N(q,{size:`icon-sm`,get icon(){return N(G,{name:`fullscreen`})},title:`Fullscreen`})),U(se,N(lu,{inline:!0,message:`Extracting pitch contour`})),U(ce,N(Jl,{label:`Pinned`,checked:!0,onChange:()=>{}}),le),U(ce,N(ql,{label:`Offset`,stacked:!0,get children(){return N(dl,{value:`0.120`,noClear:!0})}}),ue),U(l,N(Jg,{before:!0,get size(){return s()},min:60,max:200,defaultSize:100,onInput:c,"aria-label":`Timeline height`}),de),U(fe,N(J_,{get tick(){return e.tick}})),F(()=>({e:!!t(),t:!!r(),a:`${s()}px`}),({e,t,a:n},r)=>{e!==r?.e&&m.classList.toggle(`daw-on`,e),t!==r?.t&&g.classList.toggle(`daw-on`,t),n!==r?.a&&H(de,`height`,n)}),l}R([`click`]);var X_=`import { createEffect, createSignal, createStore, For, onCleanup, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import type { SoulWindow } from "../../runtime/soulwindow";
import { readTokens } from "../../runtime/index.js";
import * as v from "../../vanilla/index.js";
import {
  AppBar,
  Banner,
  BottomNav,
  Button,
  Checkbox,
  ConfirmDeleteButton,
  DropZone,
  EmptyState,
  ErrorRetryRow,
  FactList,
  FieldRow,
  GroupBox,
  Icon,
  IconText,
  InputField,
  Inspector,
  Kbd,
  label,
  LayoutSwitch,
  ListBox,
  ListItem,
  Loading,
  Modal,
  NumericUpDown,
  PathField,
  ProgressBar,
  ProgressLine,
  RadioGroup,
  SegmentedSwitch,
  Select,
  SettingsRow,
  SettingsToggleRow,
  StatCard,
  SubTabs,
  Switch,
  useSoulWindow,
} from "../../solid";
import { dbToLevel, Knob, LcdDigits, LevelMeter, MenuBar, PianoKeys, SeekBar, Splitter, TrackToggle } from "../../solid/pro";
import type { TrackToggleKind } from "../../solid/pro";

const TOKEN_GROUPS: [string, string[]][] = [
  ["Surfaces", ["--sys-control-bg", "--sys-window-bg", "--sys-card-bg", "--sys-menu-bg", "--sys-status-bg", "--sys-hover-bg", "--sys-bg-active"]],
  ["Text", ["--sys-control-text", "--sys-text-secondary", "--sys-text-muted", "--sys-link", "--sys-highlight-text"]],
  ["Lines", ["--sys-border-light", "--sys-border-medium", "--sys-border-dark", "--sys-border-focus", "--sys-button-border"]],
  ["Accent", ["--sys-accent", "--sys-primary", "--sys-highlight-bg", "--sys-button-hover", "--sys-button-active"]],
  ["Status", ["--sw-ok", "--sw-warn", "--sw-err", "--ds-danger-bg", "--ds-status-fresh-bg", "--ds-status-stale-bg"]],
];

function Swatch(props: { name: string; tick: number }) {
  const value = () => (props.tick, getComputedStyle(document.documentElement).getPropertyValue(props.name).trim());
  return (
    <div class="sc-token" title={\`\${props.name}: \${value()}\`}>
      <span class="sc-chip" style={{ background: \`var(\${props.name})\` }} />
      <span>{props.name.replace(/^--(sys|sw|ds)-/, "")}</span>
    </div>
  );
}

// #region daw (the components site shows this as the source of its editor example)
function Timeline(props: { tick: number }) {
  let canvas!: HTMLCanvasElement;
  const paint = () => {
    const c = readTokens("--tl-");
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext("2d")!;
    ctx.scale(dpr, dpr);
    ctx.fillStyle = c.bg!;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = c.ruler!;
    ctx.fillRect(0, 0, w, 18);
    for (let x = 0, i = 0; x < w; x += 24, i++) {
      ctx.fillStyle = i % 4 === 0 ? c.downbeat! : c.beat!;
      ctx.fillRect(x, 18, 1, h - 18);
      if (i % 4 === 0) {
        ctx.fillStyle = c.rulerText!;
        ctx.font = "10px sans-serif";
        ctx.fillText(String(i / 4 + 1), x + 3, 12);
      }
    }
    ctx.strokeStyle = c.laneBorder!;
    ctx.beginPath();
    ctx.moveTo(0, 60.5);
    ctx.lineTo(w, 60.5);
    ctx.stroke();
    ctx.fillStyle = c.waveVocal!;
    for (let x = 0; x < w; x += 2) {
      const a = 14 * Math.abs(Math.sin(x / 17) * Math.cos(x / 41));
      ctx.fillRect(x, 40 - a, 1, a * 2);
    }
    const clips: [number, number, string, string, string][] = [
      [30, 90, c.clip!, c.clipHead!, "shi"],
      [130, 70, c.clipPinned!, c.clipPinnedHead!, "ra"],
      [210, 110, c.clipSelected!, c.clipSelected!, "nai"],
      [330, 80, c.clip!, c.clipHead!, "yo"],
    ];
    for (const [x, cw, fill, head, text] of clips) {
      ctx.fillStyle = fill;
      ctx.fillRect(x, 66, cw, 26);
      ctx.fillStyle = head;
      ctx.fillRect(x, 66, cw, 4);
      ctx.fillStyle = c.clipText!;
      ctx.font = "11px sans-serif";
      ctx.fillText(text, x + 5, 85);
    }
    ctx.fillStyle = c.playhead!;
    ctx.fillRect(250, 0, 2, h);
  };
  onSettled(() => {
    paint();
    const ro = new ResizeObserver(paint);
    ro.observe(canvas);
    return () => ro.disconnect();
  });
  // Repaint when the theme or accent changes.
  createEffect(
    () => props.tick,
    () => {
      const frame = requestAnimationFrame(paint);
      return () => cancelAnimationFrame(frame);
    },
    { defer: true },
  );
  return <canvas ref={canvas} style={{ width: "100%", height: "100%", display: "block" }} />;
}

export function Daw(props: { tick: number }) {
  const [playing, setPlaying] = createSignal(false);
  const [loop, setLoop] = createSignal(true);
  const [frame, setFrame] = createSignal(40);
  const [timeline, setTimeline] = createSignal(100);
  return (
    <div class="daw-app sc-daw" data-density="compact">
      <MenuBar
        brand={
          <>
            <Icon name="soundwave" /> editor
          </>
        }
        menus={[
          { label: "File", items: [{ label: "Open folder…", shortcut: "Ctrl+O", action: () => {} }, { label: "Save", shortcut: "Ctrl+S", action: () => {} }, "separator", { label: "Export…", action: () => {}, disabled: true }] },
          { label: "Edit", items: [{ label: "Undo", shortcut: "Ctrl+Z", action: () => {} }, { label: "Redo", shortcut: "Ctrl+Y", action: () => {} }] },
          { label: "View", items: [{ label: "Loop playback", checked: loop(), action: () => setLoop(!loop()) }, { label: "Snap to beats", checked: true, action: () => {} }] },
        ]}
      >
        <span class="daw-doc-title">
          <span class="daw-dirty-dot" /> song.json <span class="daw-doc-path">~/songs/demo</span>
        </span>
      </MenuBar>
      <div class="daw-transport">
        <div class="daw-transport-group">
          <button class="daw-tbtn" title="To start">
            <Icon name="skip-start-fill" />
          </button>
          <button class="daw-tbtn" title="Previous frame (Left)" onClick={() => setFrame(Math.max(0, frame() - 1))}>
            <Icon name="caret-left-fill" />
          </button>
          <button class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]} onClick={() => setPlaying(!playing())} title="Play">
            <Icon name={playing() ? "pause-fill" : "play-fill"} />
          </button>
          <button class="daw-tbtn" title="Next frame (Right)" onClick={() => setFrame(Math.min(239, frame() + 1))}>
            <Icon name="caret-right-fill" />
          </button>
          <button class={["daw-tbtn", { "daw-on": loop() }]} onClick={() => setLoop(!loop())} title="Loop">
            <Icon name="repeat" />
          </button>
        </div>
        <div class="daw-lcd">
          <div class="daw-lcd-glass">
            <span class="daw-lcd-ann daw-lcd-ann--on">{playing() ? "PLAY" : "STOP"}</span>
            <span class="daw-lcd-main">
              <LcdDigits text="01:23.45" />
            </span>
            <span class="daw-lcd-sub">
              <span class="daw-lcd-label">BAR</span>
              <LcdDigits text="012.3" />
              <span class="daw-lcd-label">BPM</span>
              <span class="daw-lcd-amber">
                <LcdDigits text="128.0" />
              </span>
            </span>
          </div>
        </div>
        <div class="daw-transport-spacer" />
        <div class="daw-transport-group">
          <span class="daw-chip daw-chip--ok">GPU</span>
          <span class="daw-chip daw-chip--warn">UNSAVED</span>
          <button class="daw-tbtn daw-tbtn--accent">
            <Icon name="magic" /> Solve
          </button>
        </div>
      </div>
      <div class="sc-seek">
        <SeekBar
          aria-label="Seek"
          value={frame()}
          max={239}
          marks={[{ value: 96, title: "Key frame 96" }]}
          format={(f) => \`Frame \${f} · 0:\${String(Math.floor(f / 24)).padStart(2, "0")}\`}
          onInput={setFrame}
        />
      </div>
      <div class="daw-upper">
        <div class="daw-dock">
          <div class="daw-tabs">
            <span class="daw-tab daw-tab--active">
              Project <span class="daw-tab-count">12</span>
            </span>
            <span class="daw-tab">Lyrics</span>
          </div>
          <div class="daw-panel-body">
            <ListItem selected title={<div class="ds-item-title">Verse 1</div>} body={<div class="ds-item-meta">00:12 – 00:41</div>} onClick={() => {}} />
            <ListItem title={<div class="ds-item-title">Chorus</div>} body={<div class="ds-item-meta">00:41 – 01:05</div>} onClick={() => {}} />
          </div>
        </div>
        <div class="daw-center">
          <div class="daw-panel-title">
            Program monitor
            <span class="daw-panel-title-actions">
              <Button size="icon-sm" icon={<Icon name="fullscreen" />} title="Fullscreen" />
            </span>
          </div>
          <div class="daw-panel-body" style={{ display: "grid", "place-items": "center" }}>
            <Loading inline message="Extracting pitch contour" />
          </div>
        </div>
        <div class="daw-dock" style={{ width: "220px" }}>
          <div class="daw-panel-title">Inspector</div>
          <div class="daw-panel-body">
            <SettingsToggleRow label="Pinned" checked={true} onChange={() => {}} />
            <SettingsRow label="Offset" stacked>
              <InputField value="0.120" noClear />
            </SettingsRow>
          </div>
        </div>
      </div>
      <Splitter before size={timeline()} min={60} max={200} defaultSize={100} onInput={setTimeline} aria-label="Timeline height" />
      <div class="daw-timeline-panel" style={{ height: \`\${timeline()}px\` }}>
        <div class="daw-timeline">
          <Timeline tick={props.tick} />
        </div>
      </div>
      <div class="daw-statusbar">
        <span class="daw-status-cell">
          <span class="daw-status-dot" /> Ready
        </span>
        <span class="daw-status-cell daw-status-cell--grow">
          <span class="daw-status-msg">Solved 128 syllables in 1.4 s</span>
        </span>
        <span class="daw-status-cell">48 kHz</span>
      </div>
    </div>
  );
}

// #endregion

/** The smaller pro primitives: tone buttons, beat dots, range, a CodeMirror host mock, vanilla seekBar(). */
function EditorParts() {
  const [beat, setBeat] = createSignal(0);
  const timer = setInterval(() => setBeat((b) => (b + 1) % 4), 500);
  onCleanup(() => clearInterval(timer));
  let seekHost!: HTMLDivElement;
  onSettled(() => {
    const label = document.createElement("span");
    label.className = "ds-mono";
    const bar = v.seekBar({
      max: 239,
      value: 120,
      marks: [{ value: 48, title: "In" }, { value: 200, title: "Out" }],
      format: (f) => \`Frame \${f}\`,
      onInput: (f) => (label.textContent = \`vanilla seekBar(): \${f}\`),
      ariaLabel: "Vanilla seek",
    });
    label.textContent = "vanilla seekBar(): 120";
    seekHost.append(bar, label);
  });
  return (
    <div class="sc-parts" data-density="compact">
      <div class="sc-row">
        <button class="win-button ds-btn-compact daw-btn-err">
          <Icon name="record-circle" /> Render
        </button>
        <button class="win-button ds-btn-compact daw-btn-ok">
          <Icon name="film" /> Encode
        </button>
        <button class="win-button ds-btn-compact daw-btn-warn">Re-solve</button>
        <button class="win-button ds-btn-compact daw-btn-err daw-btn-ghost">
          <Icon name="trash" /> Remove
        </button>
        <button class="win-button ds-btn-compact daw-btn-ghost">Ghost</button>
        <button class="win-button ds-btn-compact daw-btn-ok" disabled>
          Disabled
        </button>
        <button class="daw-tbtn daw-btn-err" title="Stop render">
          <Icon name="stop-fill" />
        </button>
        <button class="daw-tbtn daw-btn-ok" title="Pinned">
          <Icon name="pin-angle-fill" />
        </button>
      </div>
      <div class="sc-row">
        <span class="sc-row" role="img" aria-label="Beat indicator">
          <For each={[0, 1, 2, 3]}>{(i) => <span class={["daw-beat-dot", { "daw-beat-dot--on": beat() === i, "daw-beat-dot--down": i === 0 }]} />}</For>
        </span>
        <input class="daw-range sc-range" type="range" min="0" max="100" value="70" aria-label="Volume" />
        <input class="daw-range sc-range" type="range" min="0" max="100" value="30" aria-label="Gain (disabled)" disabled />
      </div>
      <div ref={seekHost} class="sc-seek-vanilla" />
      <div class="sc-cm">
        <div class="daw-cm-host">
          <div class="cm-editor cm-focused">
            <div class="cm-scroller">
              <div class="cm-gutters">
                <div class="cm-gutter cm-lineNumbers">
                  <For each={[1, 2, 3, 4]}>{(n) => <div class={["cm-gutterElement", { "cm-activeLineGutter": n === 2 }]}>{n}</div>}</For>
                </div>
              </div>
              <div class="cm-content">
                <div class="cm-line">[verse 1]</div>
                <div class="cm-line cm-activeLine">iwashi ga tsuchi kara</div>
                <div class="cm-line">haete kurunda</div>
                <div class="cm-line">
                  <span class="sc-cm-sel">selected text</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Knobs, level meters and track toggles: a small mixer fed by a made-up signal. Follows the page's density. */
interface ShowcaseTrack {
  name: string;
  mute: boolean;
  solo: boolean;
  arm: boolean;
  monitor: boolean;
}
interface ShowcaseChannel {
  db: number;
  peak: number;
  held: number;
  clipped: boolean;
}
const TOGGLE_KINDS: TrackToggleKind[] = ["mute", "solo", "arm", "monitor"];
const PEAK_HOLD_TICKS = 20; // 1 s at 50 ms a tick

function DawControls() {
  const [gain, setGain] = createSignal(0);
  const [pan, setPan] = createSignal(0);
  const [mix, setMix] = createSignal(0.8);
  const [committed, setCommitted] = createSignal("–");
  const [tracks, setTracks] = createStore<ShowcaseTrack[]>([
    { name: "Vocals", mute: false, solo: false, arm: true, monitor: false },
    { name: "Guitar", mute: false, solo: false, arm: false, monitor: true },
  ]);
  // Channels: master L, master R, then one per track.
  const [meters, setMeters] = createStore<ShowcaseChannel[]>(
    [0, 1, 2, 3].map(() => ({ db: -Infinity, peak: 0, held: 0, clipped: false })),
  );
  const audible = (i: number) => {
    const t = tracks[i]!;
    return !t.mute && (t.solo || !tracks.some((x) => x.solo));
  };
  const setToggle = (i: number, kind: TrackToggleKind, on: boolean, ev: MouseEvent) =>
    setTracks((list) => {
      // Ctrl / Cmd + click on a solo solos that track alone.
      if (kind === "solo" && on && (ev.ctrlKey || ev.metaKey)) list.forEach((t) => (t.solo = false));
      list[i]![kind] = on;
    });
  const readout = (db: number) => (db > -100 ? db.toFixed(1) : "-inf");

  onSettled(() => {
    let t = 0;
    const timer = setInterval(() => {
      t += 0.05;
      const g = gain();
      const live = [audible(0), audible(1)];
      setMeters((list) => {
        list.forEach((ch, i) => {
          const track = i < 2 ? -1 : i - 2;
          const on = track < 0 ? live.some(Boolean) : live[track];
          const wave = -16 + 7 * Math.sin(t * 1.7 + i) + 3 * Math.sin(t * 5.3 + 2 * i) + Math.random() * 3;
          const spike = Math.random() < 0.01 ? 14 : 0;
          const panGain = i === 0 ? -3 * pan() : i === 1 ? 3 * pan() : 0;
          ch.db = on ? wave + spike + g + panGain : -Infinity;
          const level = dbToLevel(ch.db);
          if (level >= ch.peak || ch.held >= PEAK_HOLD_TICKS) {
            ch.peak = Math.max(level, ch.peak - 0.02);
            if (level >= ch.peak) ch.held = 0;
          } else ch.held++;
          if (ch.db >= 0) ch.clipped = true;
        });
      });
    }, 50);
    return () => clearInterval(timer);
  });

  return (
    <div class="sc-parts">
      <div class="sc-row sc-knobs">
        <div class="sc-knob">
          <Knob
            aria-label="Gain"
            value={gain()}
            min={-24}
            max={12}
            step={0.1}
            defaultValue={0}
            origin={0}
            format={(v) => \`\${v.toFixed(1)} dB\`}
            onChange={setGain}
            onCommit={(v) => setCommitted(\`Gain \${v.toFixed(1)} dB\`)}
          />
          <span class="ds-label-sm">Gain</span>
          <span class="ds-mono">{gain().toFixed(1)} dB</span>
        </div>
        <div class="sc-knob">
          <Knob
            aria-label="Pan"
            value={pan()}
            min={-1}
            max={1}
            step={0.01}
            defaultValue={0}
            origin={0}
            format={(v) => (v === 0 ? "Centre" : \`\${Math.round(Math.abs(v) * 100)}% \${v < 0 ? "left" : "right"}\`)}
            onChange={setPan}
            onCommit={(v) => setCommitted(\`Pan \${v.toFixed(2)}\`)}
          />
          <span class="ds-label-sm">Pan</span>
          <span class="ds-mono">{pan() === 0 ? "C" : \`\${Math.round(Math.abs(pan()) * 100)}\${pan() < 0 ? "L" : "R"}\`}</span>
        </div>
        <div class="sc-knob">
          <Knob aria-label="Mix" value={mix()} defaultValue={1} format={(v) => \`\${Math.round(v * 100)}%\`} onChange={setMix} onCommit={(v) => setCommitted(\`Mix \${Math.round(v * 100)}%\`)} />
          <span class="ds-label-sm">Mix</span>
          <span class="ds-mono">{Math.round(mix() * 100)}%</span>
        </div>
        <div class="sc-knob">
          <Knob aria-label="Drive (disabled)" value={0.3} disabled />
          <span class="ds-label-sm">Disabled</span>
        </div>
        <span class="ds-muted">Drag up or down (Shift: fine), wheel, arrow keys; double-click resets. Last commit: {committed()}</span>
      </div>
      <div class="sc-mixer">
        <div class="daw-meter-pair" role="group" aria-label="Master level">
          <LevelMeter level={dbToLevel(meters[0]!.db)} peak={meters[0]!.peak} clipped={meters[0]!.clipped} label="L" readout={readout(meters[0]!.db)} aria-label="Master left" />
          <LevelMeter level={dbToLevel(meters[1]!.db)} peak={meters[1]!.peak} clipped={meters[1]!.clipped} label="R" readout={readout(meters[1]!.db)} aria-label="Master right" />
        </div>
        <LevelMeter gradient level={dbToLevel(meters[0]!.db)} peak={meters[0]!.peak} clipped={meters[0]!.clipped} label="G" aria-label="Master left, zone gradient" />
        <div class="sc-tracks">
          <For each={[0, 1]}>
            {(i) => (
              <div class="sc-track">
                <span class="sc-track-name">{tracks[i]!.name}</span>
                <span class="sc-row sc-track-toggles">
                  <For each={TOGGLE_KINDS}>
                    {(kind) => (
                      <TrackToggle
                        kind={kind}
                        pressed={tracks[i]![kind]}
                        aria-label={\`\${label(kind === "arm" ? "recordArm" : kind)} \${tracks[i]!.name}\`}
                        onChange={(on, ev) => setToggle(i, kind, on, ev)}
                      />
                    )}
                  </For>
                </span>
                <LevelMeter
                  orientation="horizontal"
                  level={dbToLevel(meters[i + 2]!.db)}
                  peak={meters[i + 2]!.peak}
                  clipped={meters[i + 2]!.clipped}
                  readout={readout(meters[i + 2]!.db)}
                  aria-label={\`\${tracks[i]!.name} level\`}
                />
              </div>
            )}
          </For>
          <div class="sc-row">
            <Button size="xs" text="Reset clip" onClick={() => setMeters((list) => list.forEach((ch) => (ch.clipped = false)))} />
            <TrackToggle kind="arm" pressed disabled aria-label="Record arm (disabled)" />
            <span class="ds-muted">Mute silences a track, solo plays only soloed tracks; Ctrl+click a solo to solo it alone.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function VanillaDemo() {
  let host!: HTMLDivElement;
  onSettled(() => {
    const box = v.groupBox({ title: "Built with soulwindow/vanilla", icon: "code-slash", actions: [v.button({ text: "Action" })] });
    const row = document.createElement("div");
    row.className = "sc-row";
    row.append(
      v.button({ text: "Save", icon: "save", variant: "primary" }),
      v.button({ icon: "gear", title: "Settings" }),
      v.toggle({ checked: true, label: "Enabled" }),
      v.segmented({ value: "grid", options: [{ value: "grid", icon: "grid" }, { value: "list", icon: "list" }], ariaLabel: "Layout" }),
    );
    const drop = v.dropZone({ text: "Drop files here", icon: "file-earmark-arrow-down", active: true });
    box.body.append(
      row,
      v.banner({ text: "Same markup as the Solid components.", tone: "ok", icon: "check-circle" }),
      v.progressBar({ value: 0.7, ariaLabel: "Vanilla progress" }),
      v.progressBar({ ariaLabel: "Vanilla busy" }),
      drop,
    );
    host.append(box.root);
  });
  return <div ref={host} />;
}

export function App(props: { sw: SoulWindow }): JSX.Element {
  const s = useSoulWindow(props.sw);
  const [tab, setTab] = createSignal<"all" | "reading" | "done">("all");
  const [view, setView] = createSignal<"grid" | "list">("grid");
  const [toggle, setToggle] = createSignal(true);
  const [collapsed, setCollapsed] = createSignal(false);
  const [modal, setModal] = createSignal(false);
  const [query, setQuery] = createSignal("");
  const [slot, setSlot] = createSignal<string | null>("2");
  const [dropping, setDropping] = createSignal(false);
  const [navTab, setNavTab] = createSignal<"browse" | "library" | "downloads" | "settings">("library");
  const [sheet, setSheet] = createSignal(false);
  const [checks, setChecks] = createSignal({ subs: true, raw: false });
  const [quality, setQuality] = createSignal("high");
  const [count, setCount] = createSignal(4);
  const [gain, setGain] = createSignal(-1.5);
  const tick = () => \`\${s.theme()}|\${s.accent()}|\${s.density()}\`.length + Math.random();

  return (
    <>
      <div class="sc-toolbar">
        <span class="sc-brand">SoulWindow</span>
        <Select
          aria-label="Theme"
          value={s.theme()}
          options={Object.entries(props.sw.themes).map(([id, t]) => ({ value: id, label: t.label }))}
          onChange={(id) => props.sw.setTheme(id)}
        />
        <SegmentedSwitch
          aria-label="Density"
          value={s.density()}
          onChange={(d) => props.sw.setDensity(d)}
          options={[
            { value: "compact", text: "Compact" },
            { value: "comfortable", text: "Desktop" },
            { value: "touch", text: "Touch" },
          ]}
        />
        <LayoutSwitch sw={props.sw} id="sc-layout" />
        <span class="sc-swatches" role="group" aria-label="Accent colour">
          <For each={props.sw.kit.PRESETS}>
            {(p) => (
              <button
                class="sc-swatch"
                style={{ background: p.hex }}
                title={p.label}
                aria-label={p.label}
                aria-pressed={s.accent() === p.id ? "true" : "false"}
                onClick={() => props.sw.setAccent(p.id)}
              />
            )}
          </For>
        </span>
      </div>

      <div class="sc-page">
        <SubTabs
          tabs={[
            { id: "all", label: "All", icon: "bi-collection", count: 128 },
            { id: "reading", label: "Reading", icon: "bi-book", count: 7 },
            { id: "done", label: "Finished", icon: "bi-check2-all", count: 42 },
          ]}
          activeTab={tab()}
          onSwitch={setTab}
          right={
            <>
              <InputField placeholder="Search" value={query()} onInput={setQuery} wrapperClass="sc-search" />
              <SegmentedSwitch
                aria-label="Layout"
                value={view()}
                onChange={setView}
                options={[
                  { value: "grid", icon: <Icon name="grid" />, title: "Grid" },
                  { value: "list", icon: <Icon name="list" />, title: "List" },
                ]}
              />
            </>
          }
        />

        <div class="sc-grid">
          <GroupBox title={<IconText icon={<Icon name="hand-index" />}>Buttons</IconText>}>
            <div class="sc-row">
              <Button text="Default" />
              <Button variant="primary" icon={<Icon name="save" />} text="Primary" />
              <Button active text="Active" />
              <Button disabled text="Disabled" />
              <Button loading text="Loading" />
              <Button icon={<Icon name="arrow-clockwise" spin />} text="Checking" />
            </div>
            <div class="sc-row">
              <Button size="sm" text="Small" />
              <Button size="xs" text="Extra small" />
              <Button icon={<Icon name="gear" />} title="Icon button" />
              <Button size="icon-sm" icon={<Icon name="x-lg" />} title="Small icon" />
              <ConfirmDeleteButton icon={<Icon name="trash" />} text="Delete" onConfirm={() => {}} />
            </div>
          </GroupBox>

          <GroupBox
            title={<IconText icon={<Icon name="input-cursor-text" />}>Inputs</IconText>}
            actions={<Button size="xs" text="Reset" onClick={() => setQuery("")} />}
          >
            <InputField placeholder="Type to see the clear button" value={query()} onInput={setQuery} />
            <div class="sc-row">
              <Select
                value="en"
                aria-label="Language"
                options={[
                  { value: "en", label: "English" },
                  { value: "ja", label: "日本語" },
                ]}
              />
              <Switch checked={toggle()} onChange={setToggle} label="Toggle" />
              <Switch checked={false} disabled label="Disabled" />
            </div>
            <SegmentedSwitch
              fill
              value={view()}
              onChange={setView}
              options={[
                { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
                { value: "list", icon: <Icon name="list" />, text: "List" },
              ]}
            />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="ui-checks" />}>Check boxes, radio buttons, NumericUpDown</IconText>}>
            <div class="sc-row">
              <Checkbox
                text="All"
                checked={checks().subs && checks().raw}
                indeterminate={checks().subs !== checks().raw}
                onChange={(on) => setChecks({ subs: on, raw: on })}
              />
              <Checkbox text="Subtitles" checked={checks().subs} onChange={(on) => setChecks({ ...checks(), subs: on })} />
              <Checkbox text="Raw" checked={checks().raw} onChange={(on) => setChecks({ ...checks(), raw: on })} />
              <Checkbox text="Disabled" checked disabled />
              <Checkbox aria-label="No text" checked={false} />
            </div>
            <RadioGroup
              row
              aria-label="Quality"
              value={quality()}
              onChange={setQuality}
              options={[
                { value: "low", text: "Low" },
                { value: "high", text: "High" },
                { value: "lossless", text: "Lossless" },
                { value: "raw", text: "Raw (disabled)", disabled: true },
              ]}
            />
            <div class="sc-row">
              <NumericUpDown aria-label="Copies" value={count()} min={1} max={99} onChange={setCount} />
              <NumericUpDown aria-label="Gain (dB)" value={gain()} min={-24} max={24} step={0.5} decimals={1} onChange={setGain} />
              <NumericUpDown aria-label="Disabled" value={3} disabled />
            </div>
          </GroupBox>

          <GroupBox
            title={<IconText icon={<Icon name="sliders" />}>Settings rows</IconText>}
            collapsible
            collapsed={collapsed()}
            onToggle={() => setCollapsed(!collapsed())}
          >
            <SettingsToggleRow label="Open chapters in the reader" desc="Otherwise they open in the browser." checked={toggle()} onChange={setToggle} />
            <SettingsRow label="Reading direction" desc="Right to left for manga." divider>
              <SegmentedSwitch
                value="rtl"
                options={[
                  { value: "ltr", text: "LTR" },
                  { value: "rtl", text: "RTL" },
                  { value: "ttb", text: "Vertical" },
                ]}
              />
            </SettingsRow>
          </GroupBox>

          <Inspector>
            <GroupBox title={<IconText icon={<Icon name="file-earmark-music" />}>Inspector</IconText>}>
              <SettingsRow label="Format" title="One-line rows: label left, control right.">
                <Select value="wav" options={[{ value: "wav", label: "WAV, 24-bit" }, { value: "flac", label: "FLAC" }]} aria-label="Format" />
              </SettingsRow>
              <PathField path="/music/stems/2026" onBrowse={() => {}} />
            </GroupBox>
            <GroupBox title={<IconText icon={<Icon name="card-list" />}>Facts</IconText>}>
              <FactList items={[["Source", "vocals_take_3.wav"], ["Length", "3:41, 48 kHz"]]} aria-label="Clip" />
            </GroupBox>
          </Inspector>

          <GroupBox title={<IconText icon={<Icon name="list-ul" />}>List items</IconText>}>
            <ListItem
              followed
              followedTitle="Followed"
              leading={<div class="sc-cover" />}
              title={<div class="ds-item-title">A followed series</div>}
              body={
                <div class="sc-row" style={{ "margin-top": "4px" }}>
                  <span class="tag-pill tag-character">character</span>
                  <span class="tag-pill tag-artist">artist</span>
                  <span class="tag-pill tag-status">ongoing</span>
                </div>
              }
              actions={
                <>
                  <Button icon={<Icon name="bookmark" />} title="Bookmark" />
                  <Button icon={<Icon name="download" />} text="Get" />
                </>
              }
              onClick={() => {}}
            />
            <ListItem read leading={<div class="sc-cover" />} title={<div class="ds-item-title">A read chapter</div>} body={<div class="ds-item-meta">Read 2 days ago</div>} onClick={() => {}} />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="input-cursor-text" />}>Fields, list box, key caps, table</IconText>}>
            <FieldRow label="Title" for="sc-title">
              <input id="sc-title" class="input-field" value="Untitled" />
            </FieldRow>
            <FieldRow label="Volume" for="sc-volume" value="48 / 64">
              <input id="sc-volume" type="range" class="daw-range" min="0" max="64" value="48" />
            </FieldRow>
            <ListBox
              aria-label="Samples"
              items={[
                { value: "1", index: "01", label: "Kick", meta: "0:00.4" },
                { value: "2", index: "02", label: "Snare", meta: "0:00.6" },
                { value: "3", index: "03", label: "(empty)", dim: true },
              ]}
              value={slot()}
              onSelect={setSlot}
            />
            <div class="sc-row">
              <Kbd keys="Ctrl+S" />
              <Kbd keys="F2" onRemove={() => {}} />
              <Kbd keys="Space" conflict />
              <input type="color" class="sw-color" value="#0078d4" aria-label="Colour" />
            </div>
            <div class="sw-table-wrap">
              <table class="sw-table sw-table--fill">
                <thead><tr><th>Channel</th><th>Name</th></tr></thead>
                <tbody><tr><th scope="row">1</th><td>Drums</td></tr><tr><th scope="row">2</th><td>Bass</td></tr></tbody>
              </table>
            </div>
            <PianoKeys low={60} high={83} pressed={[60, 64, 67]} root={60} aria-label="Chord" />
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="chat-square-text" />}>Feedback</IconText>}>
            <Banner tone="warn" icon="exclamation-triangle" actions={<Button size="xs" text="Details" />}>
              WebGPU is not available; prepare runs on the CPU.
            </Banner>
            <Banner tone="error" icon="x-octagon">
              Access to the library was lost. Reopen it.
            </Banner>
            <Banner tone="ok" icon="check-circle">
              Saved.
            </Banner>
            <ErrorRetryRow message="The server did not answer." onRetry={() => {}} />
            <Loading inline message="Downloading model" />
          </GroupBox>

          <GroupBox
            class={dropping() ? "ds-drop-active" : undefined}
            title={<IconText icon={<Icon name="image" />}>Media</IconText>}
            actions={<Button size="xs" active={dropping()} text="Simulate drag" onClick={() => setDropping(!dropping())} />}
          >
            <div class="sc-media sw-checker">
              <div class="sc-media-shape" />
            </div>
            <div class="ds-progress-col">
              <div class="ds-progress-header">
                <span>Exporting matte</span>
                <span class="ds-progress-pct">42%</span>
              </div>
              <ProgressBar value={0.42} aria-label="Export progress" />
            </div>
            <ProgressBar aria-label="Loading model" />
            <ProgressBar thin value={0.7} aria-label="Download progress" />
            <ProgressBar thin error value={0.35} aria-label="Failed download" />
            <ProgressLine thin value={0.25}>Separating 3/12</ProgressLine>
            <DropZone>Drop an image here</DropZone>
          </GroupBox>

          <GroupBox title={<IconText icon={<Icon name="bar-chart" />}>Stats, tags, dialogs</IconText>}>
            <div class="sc-row">
              <StatCard value="1,284" label="Chapters" />
              <StatCard value="96%" label="Cached" variant="success" />
              <StatCard value="3" label="Failed" variant="danger" />
            </div>
            <div class="sc-row">
              <For each={["character", "copyright", "meta", "artist", "pairing", "status", "rank-3"]}>
                {(t) => <span class={\`tag-pill tag-\${t}\`}>{t}</span>}
              </For>
            </div>
            <div class="sc-row">
              <Button variant="primary" text="Open dialog" onClick={() => setModal(true)} />
              <span class="ds-muted">Escape or the backdrop closes it.</span>
            </div>
          </GroupBox>
        </div>

        <GroupBox
          title={<IconText icon={<Icon name="phone" />}>Mobile layout: app bar, bottom nav, sheet ({s.layout()} now)</IconText>}
        >
          <p class="ds-muted sc-note">
            The layout switch in the toolbar sets <code>data-layout</code> on the page. Auto follows the screen. Mobile keeps the WinForms
            chrome and applies Apple HIG sizes: 44px targets, 17px titles, 16px gutters, a tab bar and bottom sheets. Mobile dense is the
            desktop UI made tappable (touch density), for those who want more on screen.
          </p>
          <div class="sc-phone">
            <AppBar
              title="Library"
              onBack={() => setNavTab("browse")}
              backText="Browse"
              actions={
                <>
                  <Button icon={<Icon name="search" />} title="Search" />
                  <Button icon={<Icon name="three-dots" />} title="More" onClick={() => setSheet(true)} />
                </>
              }
            />
            <div class="sw-app-main sc-phone-main">
              <SegmentedSwitch
                fill
                value={view()}
                onChange={setView}
                options={[
                  { value: "grid", icon: <Icon name="grid" />, text: "Grid" },
                  { value: "list", icon: <Icon name="list" />, text: "List" },
                ]}
              />
              <For each={["Chapter 12", "Chapter 11", "Chapter 10", "Chapter 9"]}>
                {(c) => (
                  <ListItem
                    title={<div class="ds-item-title">{c}</div>}
                    body={<div class="ds-item-meta">Read 2 days ago</div>}
                    onClick={() => setSheet(true)}
                    actions={<Button icon={<Icon name="download" />} title="Download" />}
                  />
                )}
              </For>
              <Button variant="primary" text="Open sheet" onClick={() => setSheet(true)} />
            </div>
            <BottomNav
              aria-label="Sections"
              value={navTab()}
              onChange={setNavTab}
              items={[
                { value: "browse", icon: <Icon name="compass" />, text: "Browse" },
                { value: "library", icon: <Icon name="collection" />, text: "Library" },
                { value: "downloads", icon: <Icon name="download" />, text: "Downloads", badge: 3 },
                { value: "settings", icon: <Icon name="gear" />, text: "Settings" },
              ]}
            />
          </div>
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="soundwave" />}>Pro layer (DAW / NLE), compact density</IconText>}>
          <Daw tick={tick()} />
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="sliders2" />}>Pro parts: tone buttons, beat dots, range, seekBar(), CodeMirror host</IconText>}>
          <EditorParts />
        </GroupBox>

        <GroupBox title={<IconText icon={<Icon name="speaker" />}>Pro controls: knobs, level meters, track toggles (page density)</IconText>}>
          <DawControls />
        </GroupBox>

        <div class="sc-grid">
          <VanillaDemo />
          <GroupBox title={<IconText icon={<Icon name="palette" />}>Tokens</IconText>}>
            <For each={TOKEN_GROUPS}>
              {([name, list]) => (
                <>
                  <div class="ds-label-sm">{name}</div>
                  <div class="sc-tokens">
                    <For each={list}>{(t) => <Swatch name={t} tick={tick()} />}</For>
                  </div>
                </>
              )}
            </For>
          </GroupBox>
        </div>

        <EmptyState icon="inbox">Nothing here yet.</EmptyState>
      </div>

      <Modal
        open={modal()}
        title={<IconText icon={<Icon name="gear" />}>Settings</IconText>}
        width={420}
        onClose={() => setModal(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setModal(false)} />
            <Button variant="primary" text="OK" onClick={() => setModal(false)} />
          </>
        }
      >
        <SettingsToggleRow label="Example setting" desc="Dialogs become full-screen sheets in touch density." checked={toggle()} onChange={setToggle} />
        <SettingsRow label="Name" divider stacked>
          <InputField placeholder="Name" autofocus />
        </SettingsRow>
      </Modal>

      <Modal
        sheet
        open={sheet()}
        title="Chapter 12"
        width={360}
        onClose={() => setSheet(false)}
        footer={
          <>
            <Button text="Cancel" onClick={() => setSheet(false)} />
            <Button variant="primary" text="Read" onClick={() => setSheet(false)} />
          </>
        }
      >
        <SettingsToggleRow label="Mark as read" desc="On a phone this is a bottom sheet: pull the header down to close it." checked={toggle()} onChange={setToggle} />
        <SettingsRow label="Layout" divider stacked>
          <LayoutSwitch sw={props.sw} fill />
        </SettingsRow>
      </Modal>
    </>
  );
}
`,Z_=`import { createSignal, For, onSettled } from "solid-js";
import type { JSX } from "@solidjs/web";
import { Button, GroupBox, Icon, label, useSoulWindow, type IconNode } from "../../../solid";
import { dbToLevel, Fader, Knob, LcdDigits, LevelMeter, MenuBar, PianoKeys, SeekBar, Splitter, TrackToggle, type TrackToggleKind } from "../../../solid/pro";
import { Daw } from "../../../showcase/src/App";
import "../../../showcase/src/showcase.css";
import showcaseSource from "../../../showcase/src/App.tsx?raw";
import { attachPlayer, formatTime, readTokens, sectionAt, themeMenuItems, TRANSPORT_ICONS, type PlayerFrame } from "../../../runtime/index.js";
import { sw } from "../sw";
import { ClassTable, CodeBlock, DocTable, Example, P, PropsTable, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./pro.tsx?raw";

const code = regions(source);
const showcaseCode = regions(showcaseSource);

// #region menu-bar
function MenuBarDemo() {
  const s = useSoulWindow(sw);
  const [loop, setLoop] = createSignal(true);
  const [last, setLast] = createSignal("–");
  return (
    <div class="daw-app site-daw-frame" data-density="compact">
      <MenuBar
        brand={
          <>
            <Icon name="soundwave" /> editor
          </>
        }
        menus={[
          {
            label: "File",
            items: [
              { label: "Open folder…", shortcut: "Ctrl+O", action: () => setLast("Open folder") },
              { label: "Save", shortcut: "Ctrl+S", action: () => setLast("Save") },
              "separator",
              { label: "Export…", action: () => {}, disabled: true },
            ],
          },
          {
            label: "Edit",
            items: [
              { label: "Undo", shortcut: "Ctrl+Z", action: () => setLast("Undo") },
              { label: "Redo", shortcut: "Ctrl+Y", action: () => setLast("Redo") },
            ],
          },
          { label: "View", items: [{ label: "Loop playback", checked: loop(), action: () => setLoop(!loop()) }] },
          // One item per theme and the layout choices; reading them from the signals keeps the marks current.
          { label: "Theme", items: themeMenuItems(sw, { state: s, layouts: [{ pref: "auto", label: "Layout: Auto" }, { pref: "mobile", label: "Layout: Mobile" }] }) },
        ]}
      >
        <span class="daw-doc-title">
          <span class="daw-dirty-dot" /> song.json <span class="daw-doc-path">last: {last()}</span>
        </span>
      </MenuBar>
    </div>
  );
}
// #endregion

// #region splitter
function SplitterDemo() {
  const [width, setWidth] = createSignal(160);
  const [height, setHeight] = createSignal(60);
  return (
    <div class="daw-app site-daw-frame" data-density="compact" style={{ height: "180px" }}>
      <div class="daw-upper">
        <div class="daw-dock" style={{ width: \`\${width()}px\` }}>
          <div class="daw-panel-title">Library</div>
        </div>
        <Splitter vertical size={width()} min={80} max={300} defaultSize={160} onInput={setWidth} aria-label="Library width" title="Drag to resize; double-click to reset" />
        <div class="daw-center">
          <div class="daw-panel-title">Monitor</div>
        </div>
      </div>
      <Splitter before size={height()} min={30} max={100} defaultSize={60} onInput={setHeight} aria-label="Timeline height" />
      <div class="daw-timeline-panel" style={{ height: \`\${height()}px\` }} />
    </div>
  );
}
// #endregion

// #region piano-keys
function PianoDemo() {
  const [chord, setChord] = createSignal([60, 64, 67]);
  const toggle = (note: number) => setChord(chord().includes(note) ? chord().filter((n) => n !== note) : [...chord(), note].sort((a, b) => a - b));
  return <PianoKeys low={60} high={83} pressed={chord()} root={chord()[0]} onKey={toggle} keyLabel={(n) => (n % 12 ? undefined : \`C\${n / 12 - 1}\`)} aria-label="Chord" />;
}
// #endregion

// #region pattern-grid
const ROWS = ["C-5 01 v64 A06", "··· ·· ··· ···", "D#5 01 p32 ···", "··· ·· ··· E08", "G-5 02 ··· T7D", "=== ·· ··· ···", "··· ·· v20 ···", "C-6 02 ··· S91"];
const PARTS = [["note", 0, 3], ["instr", 4, 6], ["volume", 7, 10], ["pitch", 11, 14]] as const;

function PatternGrid() {
  let canvas!: HTMLCanvasElement;
  const paint = () => {
    const c = readTokens("--trk-");
    const g = canvas.getContext("2d")!;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = 240 * ratio;
    canvas.height = ROWS.length * 18 * ratio;
    g.scale(ratio, ratio);
    g.font = "13px monospace";
    g.textBaseline = "middle";
    const w = g.measureText("0").width;
    ROWS.forEach((text, row) => {
      g.fillStyle = (row === 2 ? c.cursorRow : row === 5 ? c.playRow : row % 4 ? c.bg : c.measure)!;
      g.fillRect(0, row * 18, 240, 18);
      g.fillStyle = c.gutter!;
      g.fillRect(0, row * 18, 30, 18);
      g.fillStyle = (row % 4 ? c.dim : c.text)!;
      g.fillText(String(row).padStart(2), 6, row * 18 + 9);
      for (const [kind, from, to] of PARTS) {
        const part = text.slice(from, to);
        g.fillStyle = (part.startsWith("·") ? c.dim : c[part === "===" ? "special" : kind])!;
        g.fillText(part, 40 + from * w, row * 18 + 9);
      }
    });
  };
  onSettled(() => {
    paint();
    return sw.subscribe(paint);
  });
  return <canvas ref={canvas} style={{ width: "240px", height: \`\${ROWS.length * 18}px\` }} role="img" aria-label="Part of a tracker pattern" />;
}
// #endregion

// #region transport
function Transport() {
  const [playing, setPlaying] = createSignal(false);
  const [loop, setLoop] = createSignal(true);
  const [seconds, setSeconds] = createSignal(83.45);
  onSettled(() => {
    const timer = setInterval(() => {
      if (playing()) setSeconds((s) => Math.round((s + 0.05) * 100) / 100);
    }, 50);
    return () => clearInterval(timer);
  });
  const clock = () => {
    const s = seconds();
    return \`\${String(Math.floor(s / 60)).padStart(2, "0")}:\${(s % 60).toFixed(2).padStart(5, "0")}\`;
  };
  return (
    <div class="daw-app site-daw-frame" data-density="compact">
      <div class="daw-transport">
        <div class="daw-transport-group">
          <button class="daw-tbtn" title="To start" onClick={() => setSeconds(0)}>
            <Icon name="skip-start-fill" />
          </button>
          <button class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]} title="Play" onClick={() => setPlaying(!playing())}>
            <Icon name={playing() ? "pause-fill" : "play-fill"} />
          </button>
          <button class={["daw-tbtn", { "daw-on": loop() }]} title="Loop" onClick={() => setLoop(!loop())}>
            <Icon name="repeat" />
          </button>
        </div>
        <div class="daw-lcd">
          <div class="daw-lcd-glass">
            <span class={["daw-lcd-ann", { "daw-lcd-ann--on": playing() }]}>{playing() ? "PLAY" : "STOP"}</span>
            <span class="daw-lcd-main">
              <LcdDigits text={clock()} />
            </span>
            <span class="daw-lcd-sub">
              <span class="daw-lcd-label">BPM</span>
              <span class="daw-lcd-amber">
                <LcdDigits text="128.0" />
              </span>
            </span>
          </div>
        </div>
        <div class="daw-transport-spacer" />
        <div class="daw-transport-group">
          <span class="daw-chip daw-chip--ok">GPU</span>
          <span class="daw-chip daw-chip--warn">UNSAVED</span>
        </div>
      </div>
    </div>
  );
}
// #endregion

// #region seek-bar
function SeekBarDemo() {
  const [frame, setFrame] = createSignal(40);
  return (
    <div class="site-col" data-density="compact">
      <SeekBar
        aria-label="Seek"
        value={frame()}
        max={239}
        marks={[
          { value: 96, title: "Key frame 96" },
          { value: 180, title: "Key frame 180" },
        ]}
        format={(f) => \`Frame \${f} · 0:\${String(Math.floor(f / 24)).padStart(2, "0")}\`}
        onInput={setFrame}
      />
      <span class="ds-muted">Frame {frame()}: drag, click, or use the arrow keys.</span>
    </div>
  );
}
// #endregion

// #region player
const SONG = [{ name: "Intro", start: 0 }, { name: "Verse", start: 14 }, { name: "Chorus", start: 41 }, { name: "Outro", start: 78 }];
function PlayerDemo() {
  let frame!: HTMLDivElement;
  let fullButton!: HTMLButtonElement;
  let player: PlayerFrame | undefined;
  const s = useSoulWindow(sw);
  const [playing, setPlaying] = createSignal(false);
  const [time, setTime] = createSignal(22);
  const toggle = () => {
    const next = !playing();
    setPlaying(next);
    player?.setPlaying(next);
  };
  onSettled(() => {
    const attached = (player = attachPlayer(frame, { fullButton, onToggle: toggle }));
    const timer = setInterval(() => playing() && setTime((t) => (t + 0.1) % 95), 100);
    return () => {
      clearInterval(timer);
      attached.destroy();
    };
  });
  return (
    <div class="daw-app site-daw-frame" data-density={s.isMobile() ? undefined : "compact"} style={{ height: s.isMobile() ? "auto" : "260px" }}>
      <div class="daw-player" ref={frame}>
        <div class="daw-player-view" />
        <div class="daw-player-controls">
          <SeekBar
            aria-label="Seek"
            value={Math.round(time() * 10)}
            max={950}
            marks={SONG.slice(1).map((x) => ({ value: x.start * 10, title: x.name }))}
            format={(v) => \`\${formatTime(v / 10)}  \${sectionAt(SONG, v / 10)?.name ?? ""}\`}
            onInput={(v) => setTime(v / 10)}
          />
          <div class="daw-transport">
            <div class="daw-transport-group daw-player-main">
              <button class="daw-tbtn" title="To start" aria-label="To start" innerHTML={TRANSPORT_ICONS.start} onClick={() => setTime(0)} />
              <button
                class={["daw-tbtn daw-tbtn-play", { "daw-on": playing() }]}
                title="Play"
                aria-label={playing() ? "Pause" : "Play"}
                innerHTML={playing() ? TRANSPORT_ICONS.pause : TRANSPORT_ICONS.play}
                onClick={toggle}
              />
            </div>
            <span class="daw-player-time">
              {formatTime(time())} <span class="sw-muted">/ {formatTime(95)}</span>
            </span>
            <span class="daw-player-stat">1920×1080 · 60 FPS</span>
            <div class="daw-transport-spacer" />
            <input class="daw-range daw-player-vol" type="range" min="0" max="1" step="0.05" value="0.8" aria-label="Volume" />
            {/* In the mobile layout a sheet that the next button opens. */}
            <div class="daw-player-more">
              <label class="daw-player-field">
                <span class="sw-muted">SPEED:</span>
                <select class="input-field ds-select" aria-label="Playback speed">
                  <option>1×</option>
                  <option>2×</option>
                </select>
              </label>
            </div>
            <div class="daw-transport-group">
              <button class="daw-tbtn daw-player-more-btn" title="Settings" />
              <button class="daw-tbtn" ref={fullButton} title="Fullscreen" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
// #endregion

// #region tone-parts
function ToneParts() {
  const [beat, setBeat] = createSignal(0);
  onSettled(() => {
    const timer = setInterval(() => setBeat((b) => (b + 1) % 4), 500);
    return () => clearInterval(timer);
  });
  return (
    <div class="site-col" data-density="compact">
      <div class="site-row">
        <button class="win-button ds-btn-compact daw-btn-err">
          <Icon name="record-circle" /> Render
        </button>
        <button class="win-button ds-btn-compact daw-btn-ok">
          <Icon name="film" /> Encode
        </button>
        <button class="win-button ds-btn-compact daw-btn-warn">Re-solve</button>
        <button class="win-button ds-btn-compact daw-btn-err daw-btn-ghost">
          <Icon name="trash" /> Remove
        </button>
        <Button class="ds-btn-compact daw-btn-ghost" text="Ghost" />
      </div>
      <div class="site-row">
        <span class="site-row" role="img" aria-label="Beat indicator">
          <For each={[0, 1, 2, 3]}>{(i) => <span class={["daw-beat-dot", { "daw-beat-dot--on": beat() === i, "daw-beat-dot--down": i === 0 }]} />}</For>
        </span>
        <input class="daw-range site-range" type="range" min="0" max="100" value="70" aria-label="Volume" />
      </div>
    </div>
  );
}
// #endregion

// #region knob
function KnobDemo() {
  const [gain, setGain] = createSignal(-6);
  const [pan, setPan] = createSignal(0);
  const [undo, setUndo] = createSignal<string[]>([]);
  // onCommit fires once per gesture: one undo step for a whole drag.
  const pushUndo = (step: string) => setUndo([...undo(), step].slice(-3));
  return (
    <div class="site-row">
      <Knob
        aria-label="Gain"
        value={gain()}
        min={-60}
        max={12}
        step={0.5}
        defaultValue={0}
        format={(v) => \`\${v.toFixed(1)} dB\`}
        onChange={setGain}
        onCommit={(v) => pushUndo(\`gain \${v.toFixed(1)} dB\`)}
      />
      <span class="ds-mono">{gain().toFixed(1)} dB</span>
      <Knob
        aria-label="Pan"
        value={pan()}
        min={-1}
        max={1}
        step={0.01}
        origin={0}
        defaultValue={0}
        format={(v) => (v === 0 ? "Centre" : \`\${Math.round(Math.abs(v) * 100)}% \${v < 0 ? "left" : "right"}\`)}
        onChange={setPan}
        onCommit={(v) => pushUndo(\`pan \${v.toFixed(2)}\`)}
      />
      <span class="ds-mono">{pan().toFixed(2)}</span>
      <Knob aria-label="Drive" value={0.4} disabled />
      <span class="ds-muted">Undo steps: {undo().join(", ") || "none yet"}</span>
    </div>
  );
}
// #endregion

// #region level-meter
function LevelMeterDemo() {
  const [db, setDb] = createSignal([-Infinity, -Infinity]);
  const [peak, setPeak] = createSignal([0, 0]);
  const [clipped, setClipped] = createSignal(false);
  onSettled(() => {
    let t = 0;
    const timer = setInterval(() => {
      t += 0.05;
      // A made-up signal in dBFS, with the odd spike over 0 dB.
      const next = [0, 1].map((ch) => -18 + 8 * Math.sin(t * 1.6 + ch) + Math.random() * 4 + (Math.random() < 0.01 ? 16 : 0));
      setDb(next);
      // Peak hold without a timer: the line falls slowly towards the level.
      setPeak(peak().map((p, ch) => Math.max(dbToLevel(next[ch]!), p - 0.005)));
      if (next.some((v) => v >= 0)) setClipped(true);
    }, 50);
    return () => clearInterval(timer);
  });
  const text = (v: number) => (v > -100 ? v.toFixed(1) : "-inf");
  return (
    <div class="site-row">
      <div class="daw-meter-pair" role="group" aria-label="Master level">
        <LevelMeter level={dbToLevel(db()[0]!)} peak={peak()[0]} clipped={clipped()} label="L" readout={text(db()[0]!)} aria-label="Left" />
        <LevelMeter level={dbToLevel(db()[1]!)} peak={peak()[1]} clipped={clipped()} label="R" readout={text(db()[1]!)} aria-label="Right" />
      </div>
      <LevelMeter gradient level={dbToLevel(db()[0]!)} peak={peak()[0]} label="Zones" aria-label="Left, zone gradient" />
      <div class="site-col site-meter-col">
        <LevelMeter orientation="horizontal" level={dbToLevel(db()[0]!)} peak={peak()[0]} clipped={clipped()} readout={text(db()[0]!)} aria-label="Left" />
        <LevelMeter orientation="horizontal" gradient level={dbToLevel(db()[1]!)} peak={peak()[1]} clipped={clipped()} readout={text(db()[1]!)} aria-label="Right" />
        <div class="site-row">
          <Button size="xs" text="Reset clip" onClick={() => setClipped(false)} />
        </div>
      </div>
    </div>
  );
}
// #endregion

// #region fader
function FaderDemo() {
  const [gain, setGain] = createSignal(0);
  const [mute, setMute] = createSignal(false);
  const [solo, setSolo] = createSignal(false);
  const level = () => (mute() ? 0 : Math.max(0, Math.min(1, (gain() + 60) / 72)));
  return (
    <div class="site-row">
      <div class="daw-channel" role="group" aria-label="Lead Vocal channel">
        <button type="button" class="daw-channel-header" aria-pressed="true">
          <span class="daw-channel-index">01</span>
          <span class="daw-channel-name">Lead</span>
        </button>
        <div class="daw-channel-toggles">
          <TrackToggle kind="mute" pressed={mute()} onChange={setMute} aria-label="Mute Lead" />
          <TrackToggle kind="solo" pressed={solo()} onChange={setSolo} aria-label="Solo Lead" />
        </div>
        <div class="daw-channel-slot">
          <Fader
            aria-label="Lead gain"
            value={gain()}
            min={-60}
            max={12}
            step={0.5}
            defaultValue={0}
            marks={[
              { value: 12, label: "+12" },
              { value: 0, label: "0", unity: true },
              { value: -12, label: "-12" },
              { value: -24, label: "-24" },
              { value: -48, label: "-48" },
            ]}
            format={(v) => \`\${v.toFixed(1)} dB\`}
            onChange={setGain}
          />
          <LevelMeter level={level()} gradient aria-label="Lead peak" />
        </div>
        <div class="daw-channel-readout">
          <span>{gain().toFixed(1)} dB</span>
        </div>
      </div>
      <div class="site-col site-meter-col">
        <Fader
          orientation="horizontal"
          aria-label="Send level"
          value={gain()}
          min={-60}
          max={12}
          step={0.5}
          defaultValue={0}
          onChange={setGain}
        />
        <span class="ds-muted">Drag, use wheel or arrow keys, double-click to reset to 0 dB.</span>
      </div>
    </div>
  );
}
// #endregion

// #region musical-icons
const ICON_VOCALS: IconNode = [
  ["path", { d: "m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12" }],
  ["circle", { cx: "16", cy: "7", r: "5" }],
];
const ICON_DRUMS: IconNode = [
  ["path", { d: "m2 2 8 8" }],
  ["path", { d: "m22 2-8 8" }],
  ["ellipse", { cx: "12", cy: "9", rx: "10", ry: "5" }],
  ["path", { d: "M7 13.4v7.9" }],
  ["path", { d: "M12 14v8" }],
  ["path", { d: "M17 13.4v7.9" }],
  ["path", { d: "M2 9v8a10 5 0 0 0 20 0V9" }],
];
const ICON_WAVE: IconNode = [
  ["path", { d: "M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2" }],
];

function MusicalIconsDemo() {
  return (
    <div class="site-row">
      <span class="daw-chip"><Icon node={ICON_VOCALS} size={13} /> Vocals</span>
      <span class="daw-chip"><Icon node={ICON_DRUMS} size={13} /> Drums</span>
      <span class="daw-chip"><Icon node={ICON_DRUMS} size={13} struck /> No Drums</span>
      <span class="daw-chip"><Icon node={ICON_WAVE} size={13} /> Waveform</span>
    </div>
  );
}
// #endregion

// #region track-toggles
const KINDS: TrackToggleKind[] = ["mute", "solo", "arm", "monitor"];

function TrackTogglesDemo() {
  const [state, setState] = createSignal<Record<TrackToggleKind, boolean>>({ mute: false, solo: true, arm: true, monitor: false });
  return (
    <div class="site-row">
      <span class="ds-label-sm">Vocals</span>
      <span class="site-row site-toggle-row">
        <For each={KINDS}>
          {(kind) => (
            <TrackToggle
              kind={kind}
              pressed={state()[kind]}
              aria-label={\`\${label(kind === "arm" ? "recordArm" : kind)} Vocals\`}
              onChange={(on) => setState({ ...state(), [kind]: on })}
            />
          )}
        </For>
        <TrackToggle kind="mute" pressed={false} disabled />
      </span>
    </div>
  );
}
// #endregion

/** Tokens a component reads, with what each sets. */
function TokenTable(props: { title?: string; rows: [token: string, desc: JSX.Element][] }) {
  return (
    <GroupBox class="site-props" title={props.title ?? "Tokens"}>
      <DocTable aria-label={props.title ?? "Tokens"} headers={["Token", "What it sets"]} rows={props.rows.map(([t, d]) => [<code>{t}</code>, d])} />
    </GroupBox>
  );
}

const KNOB_MARKUP = \`<div class="daw-knob" role="slider" tabindex="0" aria-label="Gain"
     aria-valuemin="-60" aria-valuemax="12" aria-valuenow="-6"
     style="--daw-knob-angle: 67.5; --daw-knob-origin: -135">
  <span class="daw-knob-face"><span class="daw-knob-pointer"></span></span>
</div>\`;

const METER_MARKUP = \`<div class="daw-meter is-warn" role="meter" aria-label="Left"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="74" aria-valuetext="-15.6"
     style="--daw-meter-level: 0.74; --daw-meter-peak: 0.81">
  <span class="daw-meter-clip"></span>
  <span class="daw-meter-rail">
    <span class="daw-meter-fill"></span>
    <span class="daw-meter-peak"></span>
  </span>
  <span class="daw-meter-label">L</span>
  <span class="daw-meter-readout">-15.6</span>
</div>\`;

const TOGGLE_MARKUP = \`<button type="button" class="win-button daw-toggle daw-toggle--solo"
        aria-pressed="true" aria-label="Solo" title="Solo">S</button>\`;

function EditorExample() {
  const s = useSoulWindow(sw);
  // Repaints the timeline canvas when the colours change.
  const tick = () => \`\${s.theme()}|\${s.accent()}|\${s.density()}\`.length + Math.random();
  return <Daw tick={tick()} />;
}

export const pages: PageDef[] = [
  {
    id: "editor",
    title: "Editor layout",
    group: "pro",
    icon: "soundwave",
    summary: "DAW and NLE editor chrome shared by Lyric-Sync and probable-video-editor: menu bar, transport, docks, timeline, and status bar.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { MenuBar, LcdDigits, SeekBar } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <P>
          The editor layer is opt-in: import <code>soulwindow/css/pro/daw.css</code>. Editors use compact density. Timeline canvases read their colours
          from the <code>--tl-*</code> tokens with <code>readTokens("--tl-")</code>, so they follow the theme and accent.
        </P>
        <Example title="A whole editor" desc="The same layout as the showcase page (showcase/src/App.tsx)." code={showcaseCode("daw")}>
          <EditorExample />
        </Example>
        <ClassTable
          rows={[
            ["daw-app", "The editor's root: full-height column, compact text."],
            ["daw-menubar …", "Menu bar (use MenuBar)."],
            ["daw-transport, daw-transport-group, daw-tbtn (.daw-on, .daw-tbtn-play)", "Transport bar and its buttons."],
            ["daw-upper, daw-dock, daw-center, daw-panel-title, daw-panel-body", "Docks and panels."],
            ["daw-tabs, daw-tab (--active), daw-tab-count", "Dock tabs."],
            ["daw-splitter (--v)", "Resize handle (use Splitter)."],
            ["daw-timeline-panel, daw-timeline, daw-track-header(s)", "Timeline frame around a canvas."],
            ["daw-statusbar, daw-status-cell (--grow), daw-status-dot", "Status bar."],
            ["daw-cm-host", "Host for CodeMirror 6, with its autocomplete popup."],
          ]}
        />
      </>
    ),
  },
  {
    id: "menu-bar",
    title: "MenuBar",
    group: "pro",
    icon: "menu-app",
    summary: "Desktop-style File / Edit / View menu bar with shortcut hints, checkmarks, and full arrow-key navigation.",
    imports: \`import { MenuBar } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Menu bar" desc="Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus." code={code("menu-bar")}>
          <MenuBarDemo />
        </Example>
        <PropsTable
          title="MenuBarProps"
          rows={[
            ["menus", "MenuDef[]", "", "{ label, items }; an item is { label, action, shortcut?, disabled?, checked?, radio? } or \\"separator\\"."],
            ["brand", "JSX.Element", "", "App icon and name on the left."],
            ["children", "JSX.Element", "", "Right side: document title, status."],
          ]}
        />
        <P>
          <code>themeMenuItems(sw, opts)</code> in soulwindow/runtime builds the items of a Theme menu. For one drop-down in a bar the page already has, see <code>barMenu()</code> in soulwindow/vanilla.
        </P>
      </>
    ),
  },
  {
    id: "splitter",
    title: "Splitter",
    group: "pro",
    icon: "layout-split",
    summary: "Resize handle between two panes, for the pointer and the keyboard. The app keeps the size.",
    imports: \`import { Splitter } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example
          title="Splitters"
          desc="Drag, or focus a bar and use the arrow keys (Shift for bigger steps), Home and End. A double click restores the default size."
          code={code("splitter")}
        >
          <SplitterDemo />
        </Example>
        <PropsTable
          title="SplitterProps"
          rows={[
            ["size", "number", "", "The pane's size now, px."],
            ["min", "number", "", ""],
            ["max", "number | (() => number)", "", "A function is read when a drag starts, for a limit that depends on the window."],
            ["vertical", "boolean", "false", "A vertical bar, which resizes a width."],
            ["before", "boolean", "false", "The pane is after the bar (right of it, below it)."],
            ["defaultSize", "number", "", "Restored by a double click."],
            ["onInput", "(size: number) => void", "", "Follows the pointer, clamped."],
            ["onCommit", "(size: number) => void", "", "The final size, once: save it here."],
            ["title / class / aria-label", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["daw-splitter (--v, .is-dragging)", "Same markup as splitter() in soulwindow/vanilla."]]} />
      </>
    ),
  },
  {
    id: "transport",
    title: "Transport and VFD readout",
    group: "pro",
    icon: "play-btn",
    summary: "Transport buttons, seven-segment VFD clock (LcdDigits), and status chips.",
    imports: \`import { LcdDigits } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Transport" code={code("transport")}>
          <Transport />
        </Example>
        <PropsTable
          title="LcdDigits"
          rows={[
            ["text", "string", "", "Digits, colon, dot, minus and space. Updates in place, one glow per row."],
            ["class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-lcd, daw-lcd-glass", "The always-dark glass."],
            ["daw-lcd-main, daw-lcd-sub, daw-lcd-label, daw-lcd-amber", "Big clock, second row, labels, amber digits."],
            ["daw-lcd-ann (--on)", "Annunciator (PLAY / STOP)."],
            ["daw-chip (--ok, --warn, --err)", "Status chips."],
          ]}
        />
        <P>
          Without Solid, <code>seg7Html()</code> and <code>seg7Set()</code> in soulwindow/runtime render and update the same digits.
        </P>
      </>
    ),
  },
  {
    id: "seek-bar",
    title: "SeekBar",
    group: "pro",
    icon: "skip-forward",
    summary: "Scrubbable frame seek bar with drag, click, arrow-key stepping, keyframe marks, and hover tooltip.",
    imports: \`import { SeekBar } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Seek bar" code={code("seek-bar")}>
          <SeekBarDemo />
        </Example>
        <PropsTable
          title="SeekBarProps"
          rows={[
            ["value", "number", "", "0..max."],
            ["max", "number", "", "Last position (frame count − 1); 0 makes the bar inert."],
            ["onInput", "(value: number) => void", "", "Every change while dragging or stepping."],
            ["onScrubStart / onScrubEnd", "() => void", "", "Pause playback while scrubbing, resume after."],
            ["marks", "{ value: number; title?: string }[]", "", "Ticks on the track."],
            ["format", "(value: number) => string", "", "Hover tip and screen-reader value."],
            ["disabled", "boolean", "false", ""],
            ["aria-label / class", "string", "", ""],
          ]}
        />
        <ClassTable rows={[["daw-seek …", "Same markup as seekBar() in soulwindow/vanilla."]]} />
      </>
    ),
  },
  {
    id: "player",
    title: "Media player",
    group: "pro",
    icon: "collection-play",
    summary: "Frame of a film or movie player: picture, seek bar and transport, with controls that float over the picture in fullscreen.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { SeekBar } from "soulwindow/solid/pro";\\nimport { attachPlayer, formatTime, sectionAt, TRANSPORT_ICONS } from "soulwindow/runtime";\`,
    render: () => (
      <>
        <Example title="Player" desc="The app draws the picture and keeps the time; attachPlayer does the clicks, taps and fullscreen. In fullscreen the controls hide until the pointer reaches the foot of the screen, or a tap shows them. In the mobile layout the settings are a bottom sheet." code={code("player")}>
          <PlayerDemo />
        </Example>
        <ClassTable
          rows={[
            ["daw-player", "The frame. .is-full covers the window where the browser has no element fullscreen (iPhone). --sw-player-aspect is the shape of the picture in the mobile layout (16 / 9)."],
            ["daw-player--overlay", "Only the floating controls: for a frame that has its own layout, and its own transport outside fullscreen."],
            ["daw-player-view", "The picture: a canvas or video in it is fitted whole, on --sw-picture-bg."],
            ["daw-player-controls (.is-active, .is-shown)", "Seek bar and .daw-transport. In fullscreen shown while hovered or focused, or with one of these classes."],
            ["daw-player-main", "The .daw-transport-group with the buttons that move and play: a wide row of its own on a phone held upright."],
            ["daw-player-more, daw-player-more-btn", "The settings: part of the bar on desktop, a bottom sheet that the button opens in the mobile layout."],
            ["daw-player-time, daw-player-field, daw-player-vol", "Time text, a labelled select, the width of a .daw-range volume."],
            ["daw-player-stat", "Live numbers, shown only in fullscreen."],
          ]}
        />
        <DocTable
          aria-label="soulwindow/runtime"
          headers={["In soulwindow/runtime", "What it does"]}
          rows={[
            [<code>attachPlayer(frame, opts)</code>, "Clicks and taps on the picture, fullscreen, the phone turned sideways, the settings sheet, and a screen that stays on while it plays. Call setPlaying() when the player starts or stops."],
            [<code>formatTime(seconds)</code>, "1:23; minutes go on past the hour"],
            [<code>sectionAt(sections, t)</code>, "The last section that starts at or before t"],
            [<code>TRANSPORT_ICONS</code>, "SVG text for .daw-tbtn: start, prev, next, frameBack, frameFwd, play, pause, loop, vol, mute, more, fsOn, fsOff"],
          ]}
        />
        <P>
          Without Solid, <code>timeSeek()</code> in soulwindow/vanilla is the seek bar over a song in seconds, with a mark for each section.
        </P>
      </>
    ),
  },
  {
    id: "editor-parts",
    title: "Tone buttons, beat dots, range",
    group: "pro",
    icon: "sliders2-vertical",
    summary: "Compact editor utilities: semantic tone button modifiers, beat indicator dots, and a flat range slider.",
    imports: \`import "soulwindow/css/pro/daw.css";\`,
    render: () => (
      <>
        <Example title="Parts" code={code("tone-parts")}>
          <ToneParts />
        </Example>
        <ClassTable
          rows={[
            ["daw-btn-ok, daw-btn-warn, daw-btn-err", "Tone modifiers on .win-button and .daw-tbtn."],
            ["daw-btn-ghost", "No fill until hover."],
            ["daw-beat-dot (--on, --down)", "Beat indicator; --down marks the downbeat."],
            ["daw-range", "Flat input[type=range]."],
          ]}
        />
      </>
    ),
  },
  {
    id: "knob",
    title: "Knob",
    group: "pro",
    icon: "record-circle",
    summary: "Rotary knob supporting vertical drag, mouse wheel, keyboard stepping, double-click reset, and centre-origin pan arcs.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { Knob } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example
          title="Knobs"
          desc="Drag up or down (hold Shift for fine steps), turn the wheel over a knob, or focus it and use the arrows, Page Up / Page Down, Home and End. Double-click puts it back to its default. The pan knob's arc starts at the centre."
          code={code("knob")}
        >
          <KnobDemo />
        </Example>
        <PropsTable
          title="KnobProps"
          rows={[
            ["value", "number", "", "min..max."],
            ["min / max", "number", "0 / 1", ""],
            ["step", "number", "", "Values snap to it, counted from min. Without it a drag is continuous and keys and the wheel move 1/100 of the range."],
            ["defaultValue", "number", "min", "Where a double-click puts it."],
            ["origin", "number", "min", "Where the arc starts; 0 for a pan knob, so it fills both ways."],
            ["dragRange", "number", "200", "Pixels of vertical drag for the whole range. Shift makes it ten times finer."],
            ["onChange", "(value: number) => void", "", "Every change while dragging, stepping or turning the wheel."],
            ["onCommit", "(value: number) => void", "", "Once per gesture, with the value it ended on: pointer released, key released, wheel at rest (300 ms), double-click. For undo."],
            ["format", "(value: number) => string", "", "aria-valuetext, e.g. \\"-6.0 dB\\"."],
            ["disabled", "boolean", "false", ""],
            ["aria-label / aria-labelledby / title / id / class", "string", "", "Name it; it is a role=\\"slider\\"."],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-knob", "The control (role=\\"slider\\"). Set --daw-knob-angle inline: unitless degrees, -135 at min to 135 at max, 0 straight up. --daw-knob-origin (same units, default -135) is where the arc starts."],
            ["daw-knob-face", "The raised round face inside the arc."],
            ["daw-knob-pointer", "The indicator line. It turns about the knob's centre with one transform; do not set transform on it."],
            ["is-dragging", "On .daw-knob while dragged (the pressed look; :active works too)."],
            ["[aria-disabled=\\"true\\"]", "Dimmed, no drag cursor."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-knob-size", "Diameter, arc included (density: 26px compact, 32px desktop, 36px touch, 40px mobile with a 44px touch area)."],
            ["--sw-knob-ring", "Width of the value arc (3px, 4px in the mobile layout)."],
            ["--sw-knob-arc / --sw-knob-track", "The value part of the arc (the accent) and the rest of it."],
            ["--sw-knob-pointer", "The pointer line."],
            ["--sw-knob-bevel-hi / --sw-knob-bevel-lo", "The light and dark edges of the raised face (flat in high contrast)."],
          ]}
        />
        <P>Without Solid, write the markup and set the angle from your value: angle = -135 + 270 × (value − min) / (max − min).</P>
        <CodeBlock code={KNOB_MARKUP} />
      </>
    ),
  },
  {
    id: "level-meter",
    title: "LevelMeter",
    group: "pro",
    icon: "bar-chart-steps",
    summary: "Vertical or horizontal audio level meter with colour zones, peak-hold line, clip LED, and numeric readout.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { LevelMeter, dbToLevel } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example
          title="Meters"
          desc="A stereo pair, a meter with the zone gradient and two horizontal meters, fed by a made-up signal. The clip LEDs stay lit until reset."
          code={code("level-meter")}
        >
          <LevelMeterDemo />
        </Example>
        <P>
          The meter only draws. The app measures the audio, keeps the peak and latches the clip, and passes positions from 0 to 1 on its own scale.{" "}
          <code>dbToLevel(db, floorDb = -60)</code> maps dBFS linearly from the floor (0) to 0 dBFS (1); on that scale the default zones start at -18 dB
          (warn, 0.7), -6 dB (hot, 0.9) and 0 dB (clip, 1). By default the fill has the colour of the zone the level is in; <code>gradient</code> paints
          every zone up to the level instead.
        </P>
        <P>
          Accessibility: a meter is <code>role="meter"</code> with <code>aria-valuenow</code> in percent and the readout as its value text. Screen
          readers read it when the user reaches it and do not announce every change. Give it a name. When the same value can be read elsewhere, or for a
          meter inside a named group that says enough, pass <code>decorative</code> to hide it (<code>aria-hidden</code>).
        </P>
        <PropsTable
          title="LevelMeterProps"
          rows={[
            ["level", "number", "", "0..1, clamped."],
            ["peak", "number", "", "Peak-hold line, 0..1; none when left out."],
            ["clipped", "boolean", "false", "Lights the clip LED."],
            ["orientation", "\\"vertical\\" | \\"horizontal\\"", "\\"vertical\\"", ""],
            ["warnAt / hotAt / clipAt", "number", "0.7 / 0.9 / 1", "Zone edges, 0..1."],
            ["gradient", "boolean", "false", "Show every zone up to the level."],
            ["label", "string", "", "Short visible label (L, R); also the name when there is no aria-label."],
            ["readout", "string", "", "Visible value text, also aria-valuetext."],
            ["decorative", "boolean", "false", "aria-hidden instead of role=\\"meter\\"."],
            ["aria-label / id / class", "string", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-meter", "Vertical meter, 120px tall (set the height in your layout). Set --daw-meter-level (0..1) inline, and --daw-meter-peak for the peak line."],
            ["daw-meter--horizontal", "Horizontal; fills the width."],
            ["is-warn, is-hot, is-clip", "On .daw-meter: the zone the level is in, which colours the fill. None means ok."],
            ["daw-meter--gradient", "Paints every zone up to the level; zone edges from --daw-meter-warn-at / --daw-meter-hot-at / --daw-meter-clip-at (0.7, 0.9, 1)."],
            ["daw-meter-rail, daw-meter-fill, daw-meter-peak", "The sunken well, the fill (a clip, so it never lays out the page) and the peak-hold line."],
            ["daw-meter-clip (.is-clipped)", "The clip LED."],
            ["daw-meter-label, daw-meter-readout", "Label and value text (tabular figures)."],
            ["daw-meter-pair (--horizontal)", "Two meters side by side (stacked for horizontal ones)."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-meter-w", "Rail thickness (density: 6px compact, 8px desktop, 10px touch and mobile)."],
            ["--sw-meter-well", "Inside of the rail."],
            ["--sw-meter-ok / -warn / -hot / -clip", "Zone colours, set per theme."],
            ["--sw-meter-peak", "Peak-hold line."],
            ["--sw-meter-led-off / --sw-meter-clip-glow", "The unlit LED and the glow of a lit one (none in high contrast)."],
          ]}
        />
        <P>Without Solid, write the markup, set the custom properties and swap the zone class as the level moves:</P>
        <CodeBlock code={METER_MARKUP} />
      </>
    ),
  },
  {
    id: "fader",
    title: "Fader and channel strip",
    group: "pro",
    icon: "sliders",
    summary: "Linear mixer fader with dB scale marks, shift-fine drag, wheel/keyboard stepping, and channel strip chrome.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { Fader, LevelMeter, TrackToggle } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Channel strip & fader" desc="Vertical fader with unity mark inside a .daw-channel, plus a horizontal fader." code={code("fader")}>
          <FaderDemo />
        </Example>
        <PropsTable
          title="FaderProps"
          rows={[
            ["value", "number", "", "min..max."],
            ["min / max / step", "number", "0 / 1 / range/100", ""],
            ["defaultValue", "number", "min", "Double-click reset value."],
            ["orientation", "\\"vertical\\" | \\"horizontal\\"", "\\"vertical\\"", ""],
            ["marks", "FaderMark[]", "", "Optional scale ticks { value, label, unity? }."],
            ["onChange / onCommit", "(value: number) => void", "", "Live value and once-per-gesture commit."],
            ["format", "(value: number) => string", "", "aria-valuetext."],
            ["disabled", "boolean", "false", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["daw-fader (--horizontal), daw-fader-track, daw-fader-fill, daw-fader-cap, daw-fader-notch", "Fader geometry; set --daw-fader-pos (0..1)."],
            ["daw-fader-wrap, daw-fader-marks, daw-fader-mark (--unity)", "Scale marks beside a fader."],
            ["daw-channel (--selected, --master), daw-channel-*", "Mixer channel strip container."],
            ["daw-doc-tabs, daw-doc-tab (--active), daw-doc-tab-btn, daw-doc-tab-close", "Closeable document tab strip."],
          ]}
        />
      </>
    ),
  },
  {
    id: "track-toggles",
    title: "TrackToggle",
    group: "pro",
    icon: "toggles",
    summary: "Compact mute, solo, record-arm, and input-monitoring buttons for track headers and mixer strips.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { TrackToggle } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Track toggles" desc="Click to toggle. Pressed, each kind has its own colour; the last one is disabled." code={code("track-toggles")}>
          <TrackTogglesDemo />
        </Example>
        <PropsTable
          title="TrackToggleProps"
          rows={[
            ["kind", "\\"mute\\" | \\"solo\\" | \\"arm\\" | \\"monitor\\"", "", "Picks the colours and the default text."],
            ["pressed", "boolean", "", "aria-pressed."],
            ["onChange", "(pressed: boolean, ev: MouseEvent) => void", "", "The new state; the event carries modifiers (Ctrl+click for exclusive solo)."],
            ["label", "string", "M / S / R / I", "Text on the face. The defaults come from label(\\"muteShort\\") …, so setLabels() translates them."],
            ["aria-label", "string", "Mute / Solo / Record arm / Input monitoring", "Accessible name and tooltip; name the track in a list (\\"Mute Vocals\\")."],
            ["title / disabled / id / class", "", "", ""],
          ]}
        />
        <ClassTable
          rows={[
            ["win-button daw-toggle", "A square .win-button of --sw-toggle-size with a bold letter."],
            ["daw-toggle--mute, --solo, --arm, --monitor", "The kind."],
            ["[aria-pressed=\\"true\\"] or .active", "Pressed: the kind's colours."],
          ]}
        />
        <TokenTable
          rows={[
            ["--sw-toggle-size", "The square (density: 18px compact, 20px desktop, 24px touch, 28px mobile with a 44px touch area)."],
            ["--sw-toggle-mute-bg / -text / -border", "Pressed mute (coral)."],
            ["--sw-toggle-solo-bg / -text / -border", "Pressed solo (amber)."],
            ["--sw-toggle-arm-bg / -text / -border", "Pressed record arm (red)."],
            ["--sw-toggle-monitor-bg / -text / -border", "Pressed input monitoring (the accent)."],
          ]}
        />
        <P>Without Solid:</P>
        <CodeBlock code={TOGGLE_MARKUP} />
      </>
    ),
  },
  {
    id: "musical-icons",
    title: "Musical icons (Lucide)",
    group: "pro",
    icon: "music-note-beamed",
    summary: "Render Lucide IconNode SVG tuples via <Icon node={...} /> or svgIcon(), with optional diagonal strike-through for negated stems.",
    imports: \`import { Icon } from "soulwindow/solid";\\nimport { Drum, Guitar, MicVocal, Piano } from "lucide";\`,
    render: () => (
      <>
        <Example title="Stem icons" desc="Bootstrap Icons handle standard UI chrome; pass optional Lucide IconNode tuples to <Icon node={...} /> for musical/DAW symbols." code={code("musical-icons")}>
          <MusicalIconsDemo />
        </Example>
        <P>
          <code>lucide</code> is an optional peer dependency matching the pattern used in Sabitori. Pass <code>struck</code> for negated stems such as &ldquo;No Drums&rdquo;.
        </P>
        <ClassTable
          rows={[
            ["sw-icon-svg", "Inline SVG wrapper with currentColor stroke styling and 1em sizing."],
            ["sw-icon-svg--struck", "Adds a diagonal strike-through line (e.g. No Drums)."],
          ]}
        />
      </>
    ),
  },
  {
    id: "piano-keys",
    title: "PianoKeys",
    group: "pro",
    icon: "music-note-list",
    summary: "A piano keyboard that shows and picks notes: chord editors, key and range pickers.",
    imports: \`import "soulwindow/css/pro/daw.css";\\nimport { PianoKeys } from "soulwindow/solid/pro";\`,
    render: () => (
      <>
        <Example title="Chord" desc="Click keys to change the chord. The ring marks the root." code={code("piano-keys")}>
          <PianoDemo />
        </Example>
        <PropsTable
          title="PianoKeysProps"
          rows={[
            ["low / high", "number", "", "First and last note (MIDI, 60 is middle C). A black key at an end is widened to the white one beside it."],
            ["pressed", "number[]", "[]", "Notes shown as pressed."],
            ["root", "number", "", "Note with a ring."],
            ["onKey", "(note: number, ev: MouseEvent) => void", "", ""],
            ["noteName", "(note: number) => string", "C4 for 60", "Tooltip and accessible name."],
            ["keyLabel", "(note: number) => string | undefined", "", "Text on a key."],
            ["disabled", "boolean", "false", ""],
          ]}
        />
        <P>
          Two octaves are about as much as fits a phone; <code>pianoLayout()</code> in soulwindow/runtime has the key positions for drawing a keyboard on a canvas.
        </P>
        <ClassTable rows={[["daw-piano, daw-key (--black, --root)", "The keyboard and its keys; pressed keys have aria-pressed=\\"true\\"."]]} />
        <TokenTable
          rows={[
            ["--sw-piano-h", "Height (density: 72px compact, 84px desktop, 96px touch, 120px mobile)."],
            ["--sw-key-white / -black / -border / -label / -root", "The keys; the same in every theme."],
          ]}
        />
      </>
    ),
  },
  {
    id: "canvas-tokens",
    title: "Canvas tokens: waves and patterns",
    group: "pro",
    icon: "grid-3x3",
    summary: "Theme colours for sample, envelope and tracker pattern editors drawn on a canvas.",
    imports: \`import { readTokens } from "soulwindow/runtime";\`,
    render: () => (
      <>
        <Example title="Tracker pattern" desc="Read the tokens again in subscribe(), as here, and the canvas follows the theme." code={code("pattern-grid")}>
          <PatternGrid />
        </Example>
        <TokenTable
          title="Tracker pattern (--trk-)"
          rows={[
            ["--trk-bg / -beat / -measure / -line / -gutter", "Rows, first row of a beat and of a measure, lines between channels, row numbers."],
            ["--trk-text / -dim", "Row numbers and other text; empty cells."],
            ["--trk-note / -instr / -special", "Notes, instrument numbers, note off and cut."],
            ["--trk-volume / -panning / -pitch / -global / -normal", "Volume column and effects, by what they change."],
            ["--trk-selection / -cursor / -cursor-text / -cursor-row / -cursor-row-record / -play-row", "Selection, cursor and highlighted rows."],
            ["--trk-vu", "Channel meters."],
          ]}
        />
        <TokenTable
          title="Waves and envelopes (--tl-)"
          rows={[
            ["--tl-bg / -wave-mix / -wave-centre", "Background, wave, zero line."],
            ["--tl-selection / -playhead", "Selected range, playback position."],
            ["--tl-loop / -sustain", "Loop points and sustain loop points."],
          ]}
        />
      </>
    ),
  },
];
`,Q_=t({pages:()=>c0}),$_=L(`<span class=daw-doc-title><span class=daw-dirty-dot></span> song.json <span class=daw-doc-path>last: `),e1=L(`<div class="daw-app site-daw-frame"data-density=compact>`),t1=L(`<div class="daw-app site-daw-frame"data-density=compact style=height:180px><div class=daw-upper><div class=daw-dock><div class=daw-panel-title>Library</div></div><div class=daw-center><div class=daw-panel-title>Monitor</div></div></div><div class=daw-timeline-panel>`),n1=L(`<canvas role=img aria-label="Part of a tracker pattern"style=width:240px>`),r1=L(`<div class="daw-app site-daw-frame"data-density=compact><div class=daw-transport><div class=daw-transport-group><button class=daw-tbtn title="To start"></button><button class="daw-tbtn daw-tbtn-play"title=Play></button><button class=daw-tbtn title=Loop></button></div><div class=daw-lcd><div class=daw-lcd-glass><span class=daw-lcd-ann></span><span class=daw-lcd-main></span><span class=daw-lcd-sub><span class=daw-lcd-label>BPM</span><span class=daw-lcd-amber></span></span></div></div><div class=daw-transport-spacer></div><div class=daw-transport-group><span class="daw-chip daw-chip--ok">GPU</span><span class="daw-chip daw-chip--warn">UNSAVED`),i1=L(`<div class=site-col data-density=compact><span class=ds-muted>Frame <!>: drag, click, or use the arrow keys.`),a1=L(`<div class="daw-app site-daw-frame"><div class=daw-player><div class=daw-player-view></div><div class=daw-player-controls><div class=daw-transport><div class="daw-transport-group daw-player-main"><button class=daw-tbtn title="To start"aria-label="To start"></button><button class="daw-tbtn daw-tbtn-play"title=Play></button></div><span class=daw-player-time> <span class=sw-muted>/ </span></span><span class=daw-player-stat>1920×1080 · 60 FPS</span><div class=daw-transport-spacer></div><input class="daw-range daw-player-vol"type=range min=0 max=1 step=0.05 value=0.8 aria-label=Volume><div class=daw-player-more><label class=daw-player-field><span class=sw-muted>SPEED:</span><select class="input-field ds-select"aria-label="Playback speed"><option>1×</option><option>2×</option></select></label></div><div class=daw-transport-group><button class="daw-tbtn daw-player-more-btn"title=Settings></button><button class=daw-tbtn title=Fullscreen>`),o1=L(`<div class=site-col data-density=compact><div class=site-row><button class="win-button ds-btn-compact daw-btn-err"> Render</button><button class="win-button ds-btn-compact daw-btn-ok"> Encode</button><button class="win-button ds-btn-compact daw-btn-warn">Re-solve</button><button class="win-button ds-btn-compact daw-btn-err daw-btn-ghost"> Remove</button></div><div class=site-row><span class=site-row role=img aria-label="Beat indicator"></span><input class="daw-range site-range"type=range min=0 max=100 value=70 aria-label=Volume>`),s1=L(`<span class=daw-beat-dot>`),c1=L(`<div class=site-row><span class=ds-mono> dB</span><span class=ds-mono></span><span class=ds-muted>Undo steps: `),l1=L(`<div class=site-row><div class=daw-meter-pair role=group aria-label="Master level"><!><!></div><div class="site-col site-meter-col"><!><div class=site-row>`),u1=L(`<div class=site-row><div class=daw-channel role=group aria-label="Lead Vocal channel"><button type=button class=daw-channel-header aria-pressed=true><span class=daw-channel-index>01</span><span class=daw-channel-name>Lead</span></button><div class=daw-channel-toggles><!><!></div><div class=daw-channel-slot><!><!></div><div class=daw-channel-readout><span> dB</span></div></div><div class="site-col site-meter-col"><span class=ds-muted>Drag, use wheel or arrow keys, double-click to reset to 0 dB.`),d1=L(`<div class=site-row><span class=daw-chip> Vocals</span><span class=daw-chip> Drums</span><span class=daw-chip> No Drums</span><span class=daw-chip> Waveform`),f1=L(`<div class=site-row><span class=ds-label-sm>Vocals</span><span class="site-row site-toggle-row"><!><!>`),p1=L(`<code>`),m1=L(`<code>soulwindow/css/pro/daw.css`),h1=L(`<code>--tl-*`),g1=L(`<code>readTokens("--tl-")`),_1=L(`<code>themeMenuItems(sw, opts)`),v1=L(`<code>barMenu()`),y1=L(`<code>seg7Html()`),b1=L(`<code>seg7Set()`),x1=L(`<code>timeSeek()`),S1=L(`<code>attachPlayer(frame, opts)`),C1=L(`<code>formatTime(seconds)`),w1=L(`<code>sectionAt(sections, t)`),T1=L(`<code>TRANSPORT_ICONS`),E1=L(`<code>dbToLevel(db, floorDb = -60)`),D1=L(`<code>gradient`),O1=L(`<code>role="meter"`),k1=L(`<code>aria-valuenow`),A1=L(`<code>decorative`),j1=L(`<code>aria-hidden`),M1=L(`<code>lucide`),N1=L(`<code>struck`),P1=L(`<code>pianoLayout()`),F1=Fd(Z_),I1=Fd(X_);function L1(){let e=zu(W),[t,n]=M(!0),[r,i]=M(`–`);var a=e1();return U(a,N(Ng,{get brand(){return[N(G,{name:`soundwave`}),` editor`]},get menus(){return[{label:`File`,items:[{label:`Open folder…`,shortcut:`Ctrl+O`,action:()=>i(`Open folder`)},{label:`Save`,shortcut:`Ctrl+S`,action:()=>i(`Save`)},`separator`,{label:`Export…`,action:()=>{},disabled:!0}]},{label:`Edit`,items:[{label:`Undo`,shortcut:`Ctrl+Z`,action:()=>i(`Undo`)},{label:`Redo`,shortcut:`Ctrl+Y`,action:()=>i(`Redo`)}]},{label:`View`,items:[{label:`Loop playback`,checked:t(),action:()=>n(!t())}]},{label:`Theme`,items:_c(W,{state:e,layouts:[{pref:`auto`,label:`Layout: Auto`},{pref:`mobile`,label:`Layout: Mobile`}]})}]},get children(){var e=$_();return U(e.firstChild.nextSibling.nextSibling,r,null),e}})),a}function R1(){let[e,t]=M(160),[n,r]=M(60);var i=t1(),a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=a.nextSibling;return U(a,N(Jg,{vertical:!0,get size(){return e()},min:80,max:300,defaultSize:160,onInput:t,"aria-label":`Library width`,title:`Drag to resize; double-click to reset`}),s),U(i,N(Jg,{before:!0,get size(){return n()},min:30,max:100,defaultSize:60,onInput:r,"aria-label":`Timeline height`}),c),F(()=>({e:`${e()}px`,t:`${n()}px`}),({e,t},n)=>{e!==n?.e&&H(o,`width`,e),t!==n?.t&&H(c,`height`,t)}),i}function z1(){let[e,t]=M([60,64,67]);return N(Kg,{low:60,high:83,get pressed(){return e()},get root(){return e()[0]},onKey:n=>t(e().includes(n)?e().filter(e=>e!==n):[...e(),n].sort((e,t)=>e-t)),keyLabel:e=>e%12?void 0:`C${e/12-1}`,"aria-label":`Chord`})}var B1=[`C-5 01 v64 A06`,`··· ·· ··· ···`,`D#5 01 p32 ···`,`··· ·· ··· E08`,`G-5 02 ··· T7D`,`=== ·· ··· ···`,`··· ·· v20 ···`,`C-6 02 ··· S91`],V1=[[`note`,0,3],[`instr`,4,6],[`volume`,7,10],[`pitch`,11,14]];function H1(){let e,t=()=>{let t=ic(`--trk-`),n=e.getContext(`2d`),r=window.devicePixelRatio||1;e.width=240*r,e.height=B1.length*18*r,n.scale(r,r),n.font=`13px monospace`,n.textBaseline=`middle`;let i=n.measureText(`0`).width;B1.forEach((e,r)=>{n.fillStyle=r===2?t.cursorRow:r===5?t.playRow:r%4?t.bg:t.measure,n.fillRect(0,r*18,240,18),n.fillStyle=t.gutter,n.fillRect(0,r*18,30,18),n.fillStyle=r%4?t.dim:t.text,n.fillText(String(r).padStart(2),6,r*18+9);for(let[a,o,s]of V1){let c=e.slice(o,s);n.fillStyle=c.startsWith(`·`)?t.dim:t[c===`===`?`special`:a],n.fillText(c,40+o*i,r*18+9)}})};Yr(()=>(t(),W.subscribe(t)));var n=n1(),r=e;return typeof r==`function`||Array.isArray(r)?Es(()=>r,n):e=n,F(()=>`${B1.length*18}px`,e=>{H(n,`height`,e)}),n}function U1(){let[e,t]=M(!1),[n,r]=M(!0),[i,a]=M(83.45);Yr(()=>{let t=setInterval(()=>{e()&&a(e=>Math.round((e+.05)*100)/100)},50);return()=>clearInterval(t)});let o=()=>{let e=i();return`${String(Math.floor(e/60)).padStart(2,`0`)}:${(e%60).toFixed(2).padStart(5,`0`)}`};var s=r1(),c=s.firstChild.firstChild,l=c.firstChild,u=l.nextSibling,d=u.nextSibling,f=c.nextSibling.firstChild.firstChild,p=f.nextSibling,m=p.nextSibling.firstChild.nextSibling;return l._$$click=()=>a(0),U(l,N(G,{name:`skip-start-fill`})),u._$$click=()=>t(!e()),U(u,N(G,{get name(){return e()?`pause-fill`:`play-fill`}})),d._$$click=()=>r(!n()),U(d,N(G,{name:`repeat`})),U(f,()=>e()?`PLAY`:`STOP`),U(p,N(pg,{get text(){return o()}})),U(m,N(pg,{text:`128.0`})),F(()=>({e:!!e(),t:!!n(),a:!!e()}),({e,t,a:n},r)=>{e!==r?.e&&u.classList.toggle(`daw-on`,e),t!==r?.t&&d.classList.toggle(`daw-on`,t),n!==r?.a&&f.classList.toggle(`daw-lcd-ann--on`,n)}),s}function W1(){let[e,t]=M(40);var n=i1(),r=n.firstChild,i=r.firstChild.nextSibling;return U(n,N(Lg,{"aria-label":`Seek`,get value(){return e()},max:239,marks:[{value:96,title:`Key frame 96`},{value:180,title:`Key frame 180`}],format:e=>`Frame ${e} · 0:${String(Math.floor(e/24)).padStart(2,`0`)}`,onInput:t}),r),U(r,e,i),n}var G1=[{name:`Intro`,start:0},{name:`Verse`,start:14},{name:`Chorus`,start:41},{name:`Outro`,start:78}];function K1(){let e,t,n,r=zu(W),[i,a]=M(!1),[o,s]=M(22),c=()=>{let e=!i();a(e),n?.setPlaying(e)};Yr(()=>{let r=n=Dc(e,{fullButton:t,onToggle:c}),a=setInterval(()=>i()&&s(e=>(e+.1)%95),100);return()=>{clearInterval(a),r.destroy()}});var l=a1(),u=l.firstChild,d=u.firstChild.nextSibling,f=d.firstChild,p=f.firstChild,m=p.firstChild,h=m.nextSibling,g=p.nextSibling,_=g.firstChild,v=_.nextSibling,y=g.nextSibling.nextSibling.nextSibling.nextSibling.nextSibling.firstChild.nextSibling,b=e;typeof b==`function`||Array.isArray(b)?Es(()=>b,u):e=u,U(d,N(Lg,{"aria-label":`Seek`,get value(){return Math.round(o()*10)},max:950,get marks(){return G1.slice(1).map(e=>({value:e.start*10,title:e.name}))},format:e=>`${vc(e/10)}  ${yc(G1,e/10)?.name??``}`,onInput:e=>s(e/10)}),f),m._$$click=()=>s(0),h._$$click=c,U(g,()=>vc(o()),_),U(v,()=>vc(95),null);var x=t;return typeof x==`function`||Array.isArray(x)?Es(()=>x,y):t=y,F(()=>({e:r.isMobile()?void 0:`compact`,t:r.isMobile()?`auto`:`260px`,a:Cc.start,o:!!i(),i:i()?`Pause`:`Play`,n:i()?Cc.pause:Cc.play}),({e,t,a:n,o:r,i,n:a},o)=>{e!==o?.e&&z(l,`data-density`,e),t!==o?.t&&H(l,`height`,t),n!==o?.a&&(m.innerHTML=n),r!==o?.o&&h.classList.toggle(`daw-on`,r),i!==o?.i&&z(h,`aria-label`,i),a!==o?.n&&(h.innerHTML=a)}),l}function q1(){let[e,t]=M(0);Yr(()=>{let e=setInterval(()=>t(e=>(e+1)%4),500);return()=>clearInterval(e)});var n=o1(),r=n.firstChild,i=r.firstChild,a=i.firstChild,o=i.nextSibling,s=o.firstChild,c=o.nextSibling.nextSibling,l=c.firstChild,u=r.nextSibling.firstChild;return U(i,N(G,{name:`record-circle`}),a),U(o,N(G,{name:`film`}),s),U(c,N(G,{name:`trash`}),l),U(r,N(q,{class:`ds-btn-compact daw-btn-ghost`,text:`Ghost`}),null),U(u,N(P,{each:[0,1,2,3],children:t=>(()=>{var n=s1();return n.classList.toggle(`daw-beat-dot--down`,t===0),F(()=>e()===t,e=>{n.classList.toggle(`daw-beat-dot--on`,e)}),n})()})),n}function J1(){let[e,t]=M(-6),[n,r]=M(0),[i,a]=M([]),o=e=>a([...i(),e].slice(-3));var s=c1(),c=s.firstChild,l=c.firstChild,u=c.nextSibling,d=u.nextSibling;return U(s,N(ig,{"aria-label":`Gain`,get value(){return e()},min:-60,max:12,step:.5,defaultValue:0,format:e=>`${e.toFixed(1)} dB`,onChange:t,onCommit:e=>o(`gain ${e.toFixed(1)} dB`)}),c),U(c,()=>e().toFixed(1),l),U(s,N(ig,{"aria-label":`Pan`,get value(){return n()},min:-1,max:1,step:.01,origin:0,defaultValue:0,format:e=>e===0?`Centre`:`${Math.round(Math.abs(e)*100)}% ${e<0?`left`:`right`}`,onChange:r,onCommit:e=>o(`pan ${e.toFixed(2)}`)}),u),U(u,()=>n().toFixed(2)),U(s,N(ig,{"aria-label":`Drive`,value:.4,disabled:!0}),d),U(d,()=>i().join(`, `)||`none yet`,null),s}function Y1(){let[e,t]=M([-1/0,-1/0]),[n,r]=M([0,0]),[i,a]=M(!1);Yr(()=>{let e=0,i=setInterval(()=>{e+=.05;let i=[0,1].map(t=>-18+8*Math.sin(e*1.6+t)+Math.random()*4+(Math.random()<.01?16:0));t(i),r(n().map((e,t)=>Math.max(xg(i[t]),e-.005))),i.some(e=>e>=0)&&a(!0)},50);return()=>clearInterval(i)});let o=e=>e>-100?e.toFixed(1):`-inf`;var s=l1(),c=s.firstChild,l=c.firstChild,u=l.nextSibling,d=c.nextSibling,f=d.firstChild,p=f.nextSibling;return U(c,N(wg,{get level(){return xg(e()[0])},get peak(){return n()[0]},get clipped(){return i()},label:`L`,get readout(){return o(e()[0])},"aria-label":`Left`}),l),U(c,N(wg,{get level(){return xg(e()[1])},get peak(){return n()[1]},get clipped(){return i()},label:`R`,get readout(){return o(e()[1])},"aria-label":`Right`}),u),U(s,N(wg,{gradient:!0,get level(){return xg(e()[0])},get peak(){return n()[0]},label:`Zones`,"aria-label":`Left, zone gradient`}),d),U(d,N(wg,{orientation:`horizontal`,get level(){return xg(e()[0])},get peak(){return n()[0]},get clipped(){return i()},get readout(){return o(e()[0])},"aria-label":`Left`}),f),U(d,N(wg,{orientation:`horizontal`,gradient:!0,get level(){return xg(e()[1])},get peak(){return n()[1]},get clipped(){return i()},get readout(){return o(e()[1])},"aria-label":`Right`}),p),U(p,N(q,{size:`xs`,text:`Reset clip`,onClick:()=>a(!1)})),s}function X1(){let[e,t]=M(0),[n,r]=M(!1),[i,a]=M(!1),o=()=>n()?0:Math.max(0,Math.min(1,(e()+60)/72));var s=u1(),c=s.firstChild,l=c.firstChild.nextSibling,u=l.firstChild,d=u.nextSibling,f=l.nextSibling,p=f.firstChild,m=p.nextSibling,h=f.nextSibling.firstChild,g=h.firstChild,_=c.nextSibling,v=_.firstChild;return U(l,N(Bg,{kind:`mute`,get pressed(){return n()},onChange:r,"aria-label":`Mute Lead`}),u),U(l,N(Bg,{kind:`solo`,get pressed(){return i()},onChange:a,"aria-label":`Solo Lead`}),d),U(f,N(Qh,{"aria-label":`Lead gain`,get value(){return e()},min:-60,max:12,step:.5,defaultValue:0,marks:[{value:12,label:`+12`},{value:0,label:`0`,unity:!0},{value:-12,label:`-12`},{value:-24,label:`-24`},{value:-48,label:`-48`}],format:e=>`${e.toFixed(1)} dB`,onChange:t}),p),U(f,N(wg,{get level(){return o()},gradient:!0,"aria-label":`Lead peak`}),m),U(h,()=>e().toFixed(1),g),U(_,N(Qh,{orientation:`horizontal`,"aria-label":`Send level`,get value(){return e()},min:-60,max:12,step:.5,defaultValue:0,onChange:t}),v),s}var Z1=[[`path`,{d:`m11 7.601-5.994 8.19a1 1 0 0 0 .1 1.298l.817.818a1 1 0 0 0 1.314.087L15.09 12`}],[`circle`,{cx:`16`,cy:`7`,r:`5`}]],Q1=[[`path`,{d:`m2 2 8 8`}],[`path`,{d:`m22 2-8 8`}],[`ellipse`,{cx:`12`,cy:`9`,rx:`10`,ry:`5`}],[`path`,{d:`M7 13.4v7.9`}],[`path`,{d:`M12 14v8`}],[`path`,{d:`M17 13.4v7.9`}],[`path`,{d:`M2 9v8a10 5 0 0 0 20 0V9`}]],$1=[[`path`,{d:`M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2`}]];function e0(){var e=d1(),t=e.firstChild,n=t.firstChild,r=t.nextSibling,i=r.firstChild,a=r.nextSibling,o=a.firstChild,s=a.nextSibling,c=s.firstChild;return U(t,N(G,{node:Z1,size:13}),n),U(r,N(G,{node:Q1,size:13}),i),U(a,N(G,{node:Q1,size:13,struck:!0}),o),U(s,N(G,{node:$1,size:13}),c),e}var t0=[`mute`,`solo`,`arm`,`monitor`];function n0(){let[e,t]=M({mute:!1,solo:!0,arm:!0,monitor:!1});var n=f1(),r=n.firstChild.nextSibling,i=r.firstChild,a=i.nextSibling;return U(r,N(P,{each:t0,children:n=>N(Bg,{kind:n,get pressed(){return e()[n]},get"aria-label"(){return`${K(n===`arm`?`recordArm`:n)} Vocals`},onChange:r=>t({...e(),[n]:r})})}),i),U(r,N(Bg,{kind:`mute`,pressed:!1,disabled:!0}),a),n}function r0(e){return N(cl,{class:`site-props`,get title(){return e.title??`Tokens`},get children(){return N(Nd,{get"aria-label"(){return e.title??`Tokens`},headers:[`Token`,`What it sets`],get rows(){return e.rows.map(([e,t])=>[(()=>{var t=p1();return U(t,e),t})(),t])}})}})}var i0=`<div class="daw-knob" role="slider" tabindex="0" aria-label="Gain"
     aria-valuemin="-60" aria-valuemax="12" aria-valuenow="-6"
     style="--daw-knob-angle: 67.5; --daw-knob-origin: -135">
  <span class="daw-knob-face"><span class="daw-knob-pointer"></span></span>
</div>`,a0=`<div class="daw-meter is-warn" role="meter" aria-label="Left"
     aria-valuemin="0" aria-valuemax="100" aria-valuenow="74" aria-valuetext="-15.6"
     style="--daw-meter-level: 0.74; --daw-meter-peak: 0.81">
  <span class="daw-meter-clip"></span>
  <span class="daw-meter-rail">
    <span class="daw-meter-fill"></span>
    <span class="daw-meter-peak"></span>
  </span>
  <span class="daw-meter-label">L</span>
  <span class="daw-meter-readout">-15.6</span>
</div>`,o0=`<button type="button" class="win-button daw-toggle daw-toggle--solo"
        aria-pressed="true" aria-label="Solo" title="Solo">S</button>`;function s0(){let e=zu(W),t=()=>`${e.theme()}|${e.accent()}|${e.density()}`.length+Math.random();return N(Y_,{get tick(){return t()}})}var c0=[{id:`editor`,title:`Editor layout`,group:`pro`,icon:`soundwave`,summary:`DAW and NLE editor chrome shared by Lyric-Sync and probable-video-editor: menu bar, transport, docks, timeline, and status bar.`,imports:`import "soulwindow/css/pro/daw.css";
import { MenuBar, LcdDigits, SeekBar } from "soulwindow/solid/pro";`,render:()=>[N(Z,{get children(){return[`The editor layer is opt-in: import `,m1(),`. Editors use compact density. Timeline canvases read their colours from the `,h1(),` tokens with `,g1(),`, so they follow the theme and accent.`]}}),N(J,{title:`A whole editor`,desc:`The same layout as the showcase page (showcase/src/App.tsx).`,get code(){return I1(`daw`)},get children(){return N(s0,{})}}),N(X,{rows:[[`daw-app`,`The editor's root: full-height column, compact text.`],[`daw-menubar …`,`Menu bar (use MenuBar).`],[`daw-transport, daw-transport-group, daw-tbtn (.daw-on, .daw-tbtn-play)`,`Transport bar and its buttons.`],[`daw-upper, daw-dock, daw-center, daw-panel-title, daw-panel-body`,`Docks and panels.`],[`daw-tabs, daw-tab (--active), daw-tab-count`,`Dock tabs.`],[`daw-splitter (--v)`,`Resize handle (use Splitter).`],[`daw-timeline-panel, daw-timeline, daw-track-header(s)`,`Timeline frame around a canvas.`],[`daw-statusbar, daw-status-cell (--grow), daw-status-dot`,`Status bar.`],[`daw-cm-host`,`Host for CodeMirror 6, with its autocomplete popup.`]]})]},{id:`menu-bar`,title:`MenuBar`,group:`pro`,icon:`menu-app`,summary:`Desktop-style File / Edit / View menu bar with shortcut hints, checkmarks, and full arrow-key navigation.`,imports:`import { MenuBar } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Menu bar`,desc:`Click a menu; while one is open, hovering another switches to it. Escape closes it; the arrow keys move between items and menus.`,get code(){return F1(`menu-bar`)},get children(){return N(L1,{})}}),N(Y,{title:`MenuBarProps`,rows:[[`menus`,`MenuDef[]`,``,`{ label, items }; an item is { label, action, shortcut?, disabled?, checked?, radio? } or "separator".`],[`brand`,`JSX.Element`,``,`App icon and name on the left.`],[`children`,`JSX.Element`,``,`Right side: document title, status.`]]}),N(Z,{get children(){return[_1(),` in soulwindow/runtime builds the items of a Theme menu. For one drop-down in a bar the page already has, see `,v1(),` in soulwindow/vanilla.`]}})]},{id:`splitter`,title:`Splitter`,group:`pro`,icon:`layout-split`,summary:`Resize handle between two panes, for the pointer and the keyboard. The app keeps the size.`,imports:`import { Splitter } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Splitters`,desc:`Drag, or focus a bar and use the arrow keys (Shift for bigger steps), Home and End. A double click restores the default size.`,get code(){return F1(`splitter`)},get children(){return N(R1,{})}}),N(Y,{title:`SplitterProps`,rows:[[`size`,`number`,``,`The pane's size now, px.`],[`min`,`number`,``,``],[`max`,`number | (() => number)`,``,`A function is read when a drag starts, for a limit that depends on the window.`],[`vertical`,`boolean`,`false`,`A vertical bar, which resizes a width.`],[`before`,`boolean`,`false`,`The pane is after the bar (right of it, below it).`],[`defaultSize`,`number`,``,`Restored by a double click.`],[`onInput`,`(size: number) => void`,``,`Follows the pointer, clamped.`],[`onCommit`,`(size: number) => void`,``,`The final size, once: save it here.`],[`title / class / aria-label`,`string`,``,``]]}),N(X,{rows:[[`daw-splitter (--v, .is-dragging)`,`Same markup as splitter() in soulwindow/vanilla.`]]})]},{id:`transport`,title:`Transport and VFD readout`,group:`pro`,icon:`play-btn`,summary:`Transport buttons, seven-segment VFD clock (LcdDigits), and status chips.`,imports:`import { LcdDigits } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Transport`,get code(){return F1(`transport`)},get children(){return N(U1,{})}}),N(Y,{title:`LcdDigits`,rows:[[`text`,`string`,``,`Digits, colon, dot, minus and space. Updates in place, one glow per row.`],[`class`,`string`,``,``]]}),N(X,{rows:[[`daw-lcd, daw-lcd-glass`,`The always-dark glass.`],[`daw-lcd-main, daw-lcd-sub, daw-lcd-label, daw-lcd-amber`,`Big clock, second row, labels, amber digits.`],[`daw-lcd-ann (--on)`,`Annunciator (PLAY / STOP).`],[`daw-chip (--ok, --warn, --err)`,`Status chips.`]]}),N(Z,{get children(){return[`Without Solid, `,y1(),` and `,b1(),` in soulwindow/runtime render and update the same digits.`]}})]},{id:`seek-bar`,title:`SeekBar`,group:`pro`,icon:`skip-forward`,summary:`Scrubbable frame seek bar with drag, click, arrow-key stepping, keyframe marks, and hover tooltip.`,imports:`import { SeekBar } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Seek bar`,get code(){return F1(`seek-bar`)},get children(){return N(W1,{})}}),N(Y,{title:`SeekBarProps`,rows:[[`value`,`number`,``,`0..max.`],[`max`,`number`,``,`Last position (frame count − 1); 0 makes the bar inert.`],[`onInput`,`(value: number) => void`,``,`Every change while dragging or stepping.`],[`onScrubStart / onScrubEnd`,`() => void`,``,`Pause playback while scrubbing, resume after.`],[`marks`,`{ value: number; title?: string }[]`,``,`Ticks on the track.`],[`format`,`(value: number) => string`,``,`Hover tip and screen-reader value.`],[`disabled`,`boolean`,`false`,``],[`aria-label / class`,`string`,``,``]]}),N(X,{rows:[[`daw-seek …`,`Same markup as seekBar() in soulwindow/vanilla.`]]})]},{id:`player`,title:`Media player`,group:`pro`,icon:`collection-play`,summary:`Frame of a film or movie player: picture, seek bar and transport, with controls that float over the picture in fullscreen.`,imports:`import "soulwindow/css/pro/daw.css";
import { SeekBar } from "soulwindow/solid/pro";
import { attachPlayer, formatTime, sectionAt, TRANSPORT_ICONS } from "soulwindow/runtime";`,render:()=>[N(J,{title:`Player`,desc:`The app draws the picture and keeps the time; attachPlayer does the clicks, taps and fullscreen. In fullscreen the controls hide until the pointer reaches the foot of the screen, or a tap shows them. In the mobile layout the settings are a bottom sheet.`,get code(){return F1(`player`)},get children(){return N(K1,{})}}),N(X,{rows:[[`daw-player`,`The frame. .is-full covers the window where the browser has no element fullscreen (iPhone). --sw-player-aspect is the shape of the picture in the mobile layout (16 / 9).`],[`daw-player--overlay`,`Only the floating controls: for a frame that has its own layout, and its own transport outside fullscreen.`],[`daw-player-view`,`The picture: a canvas or video in it is fitted whole, on --sw-picture-bg.`],[`daw-player-controls (.is-active, .is-shown)`,`Seek bar and .daw-transport. In fullscreen shown while hovered or focused, or with one of these classes.`],[`daw-player-main`,`The .daw-transport-group with the buttons that move and play: a wide row of its own on a phone held upright.`],[`daw-player-more, daw-player-more-btn`,`The settings: part of the bar on desktop, a bottom sheet that the button opens in the mobile layout.`],[`daw-player-time, daw-player-field, daw-player-vol`,`Time text, a labelled select, the width of a .daw-range volume.`],[`daw-player-stat`,`Live numbers, shown only in fullscreen.`]]}),N(Nd,{"aria-label":`soulwindow/runtime`,headers:[`In soulwindow/runtime`,`What it does`],get rows(){return[[S1(),`Clicks and taps on the picture, fullscreen, the phone turned sideways, the settings sheet, and a screen that stays on while it plays. Call setPlaying() when the player starts or stops.`],[C1(),`1:23; minutes go on past the hour`],[w1(),`The last section that starts at or before t`],[T1(),`SVG text for .daw-tbtn: start, prev, next, frameBack, frameFwd, play, pause, loop, vol, mute, more, fsOn, fsOff`]]}}),N(Z,{get children(){return[`Without Solid, `,x1(),` in soulwindow/vanilla is the seek bar over a song in seconds, with a mark for each section.`]}})]},{id:`editor-parts`,title:`Tone buttons, beat dots, range`,group:`pro`,icon:`sliders2-vertical`,summary:`Compact editor utilities: semantic tone button modifiers, beat indicator dots, and a flat range slider.`,imports:`import "soulwindow/css/pro/daw.css";`,render:()=>[N(J,{title:`Parts`,get code(){return F1(`tone-parts`)},get children(){return N(q1,{})}}),N(X,{rows:[[`daw-btn-ok, daw-btn-warn, daw-btn-err`,`Tone modifiers on .win-button and .daw-tbtn.`],[`daw-btn-ghost`,`No fill until hover.`],[`daw-beat-dot (--on, --down)`,`Beat indicator; --down marks the downbeat.`],[`daw-range`,`Flat input[type=range].`]]})]},{id:`knob`,title:`Knob`,group:`pro`,icon:`record-circle`,summary:`Rotary knob supporting vertical drag, mouse wheel, keyboard stepping, double-click reset, and centre-origin pan arcs.`,imports:`import "soulwindow/css/pro/daw.css";
import { Knob } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Knobs`,desc:`Drag up or down (hold Shift for fine steps), turn the wheel over a knob, or focus it and use the arrows, Page Up / Page Down, Home and End. Double-click puts it back to its default. The pan knob's arc starts at the centre.`,get code(){return F1(`knob`)},get children(){return N(J1,{})}}),N(Y,{title:`KnobProps`,rows:[[`value`,`number`,``,`min..max.`],[`min / max`,`number`,`0 / 1`,``],[`step`,`number`,``,`Values snap to it, counted from min. Without it a drag is continuous and keys and the wheel move 1/100 of the range.`],[`defaultValue`,`number`,`min`,`Where a double-click puts it.`],[`origin`,`number`,`min`,`Where the arc starts; 0 for a pan knob, so it fills both ways.`],[`dragRange`,`number`,`200`,`Pixels of vertical drag for the whole range. Shift makes it ten times finer.`],[`onChange`,`(value: number) => void`,``,`Every change while dragging, stepping or turning the wheel.`],[`onCommit`,`(value: number) => void`,``,`Once per gesture, with the value it ended on: pointer released, key released, wheel at rest (300 ms), double-click. For undo.`],[`format`,`(value: number) => string`,``,`aria-valuetext, e.g. "-6.0 dB".`],[`disabled`,`boolean`,`false`,``],[`aria-label / aria-labelledby / title / id / class`,`string`,``,`Name it; it is a role="slider".`]]}),N(X,{rows:[[`daw-knob`,`The control (role="slider"). Set --daw-knob-angle inline: unitless degrees, -135 at min to 135 at max, 0 straight up. --daw-knob-origin (same units, default -135) is where the arc starts.`],[`daw-knob-face`,`The raised round face inside the arc.`],[`daw-knob-pointer`,`The indicator line. It turns about the knob's centre with one transform; do not set transform on it.`],[`is-dragging`,`On .daw-knob while dragged (the pressed look; :active works too).`],[`[aria-disabled="true"]`,`Dimmed, no drag cursor.`]]}),N(r0,{rows:[[`--sw-knob-size`,`Diameter, arc included (density: 26px compact, 32px desktop, 36px touch, 40px mobile with a 44px touch area).`],[`--sw-knob-ring`,`Width of the value arc (3px, 4px in the mobile layout).`],[`--sw-knob-arc / --sw-knob-track`,`The value part of the arc (the accent) and the rest of it.`],[`--sw-knob-pointer`,`The pointer line.`],[`--sw-knob-bevel-hi / --sw-knob-bevel-lo`,`The light and dark edges of the raised face (flat in high contrast).`]]}),N(Z,{children:`Without Solid, write the markup and set the angle from your value: angle = -135 + 270 × (value − min) / (max − min).`}),N(Md,{code:i0})]},{id:`level-meter`,title:`LevelMeter`,group:`pro`,icon:`bar-chart-steps`,summary:`Vertical or horizontal audio level meter with colour zones, peak-hold line, clip LED, and numeric readout.`,imports:`import "soulwindow/css/pro/daw.css";
import { LevelMeter, dbToLevel } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Meters`,desc:`A stereo pair, a meter with the zone gradient and two horizontal meters, fed by a made-up signal. The clip LEDs stay lit until reset.`,get code(){return F1(`level-meter`)},get children(){return N(Y1,{})}}),N(Z,{get children(){return[`The meter only draws. The app measures the audio, keeps the peak and latches the clip, and passes positions from 0 to 1 on its own scale.`,` `,E1(),` maps dBFS linearly from the floor (0) to 0 dBFS (1); on that scale the default zones start at -18 dB (warn, 0.7), -6 dB (hot, 0.9) and 0 dB (clip, 1). By default the fill has the colour of the zone the level is in; `,D1(),` paints every zone up to the level instead.`]}}),N(Z,{get children(){return[`Accessibility: a meter is `,O1(),` with `,k1(),` in percent and the readout as its value text. Screen readers read it when the user reaches it and do not announce every change. Give it a name. When the same value can be read elsewhere, or for a meter inside a named group that says enough, pass `,A1(),` to hide it (`,j1(),`).`]}}),N(Y,{title:`LevelMeterProps`,rows:[[`level`,`number`,``,`0..1, clamped.`],[`peak`,`number`,``,`Peak-hold line, 0..1; none when left out.`],[`clipped`,`boolean`,`false`,`Lights the clip LED.`],[`orientation`,`"vertical" | "horizontal"`,`"vertical"`,``],[`warnAt / hotAt / clipAt`,`number`,`0.7 / 0.9 / 1`,`Zone edges, 0..1.`],[`gradient`,`boolean`,`false`,`Show every zone up to the level.`],[`label`,`string`,``,`Short visible label (L, R); also the name when there is no aria-label.`],[`readout`,`string`,``,`Visible value text, also aria-valuetext.`],[`decorative`,`boolean`,`false`,`aria-hidden instead of role="meter".`],[`aria-label / id / class`,`string`,``,``]]}),N(X,{rows:[[`daw-meter`,`Vertical meter, 120px tall (set the height in your layout). Set --daw-meter-level (0..1) inline, and --daw-meter-peak for the peak line.`],[`daw-meter--horizontal`,`Horizontal; fills the width.`],[`is-warn, is-hot, is-clip`,`On .daw-meter: the zone the level is in, which colours the fill. None means ok.`],[`daw-meter--gradient`,`Paints every zone up to the level; zone edges from --daw-meter-warn-at / --daw-meter-hot-at / --daw-meter-clip-at (0.7, 0.9, 1).`],[`daw-meter-rail, daw-meter-fill, daw-meter-peak`,`The sunken well, the fill (a clip, so it never lays out the page) and the peak-hold line.`],[`daw-meter-clip (.is-clipped)`,`The clip LED.`],[`daw-meter-label, daw-meter-readout`,`Label and value text (tabular figures).`],[`daw-meter-pair (--horizontal)`,`Two meters side by side (stacked for horizontal ones).`]]}),N(r0,{rows:[[`--sw-meter-w`,`Rail thickness (density: 6px compact, 8px desktop, 10px touch and mobile).`],[`--sw-meter-well`,`Inside of the rail.`],[`--sw-meter-ok / -warn / -hot / -clip`,`Zone colours, set per theme.`],[`--sw-meter-peak`,`Peak-hold line.`],[`--sw-meter-led-off / --sw-meter-clip-glow`,`The unlit LED and the glow of a lit one (none in high contrast).`]]}),N(Z,{children:`Without Solid, write the markup, set the custom properties and swap the zone class as the level moves:`}),N(Md,{code:a0})]},{id:`fader`,title:`Fader and channel strip`,group:`pro`,icon:`sliders`,summary:`Linear mixer fader with dB scale marks, shift-fine drag, wheel/keyboard stepping, and channel strip chrome.`,imports:`import "soulwindow/css/pro/daw.css";
import { Fader, LevelMeter, TrackToggle } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Channel strip & fader`,desc:`Vertical fader with unity mark inside a .daw-channel, plus a horizontal fader.`,get code(){return F1(`fader`)},get children(){return N(X1,{})}}),N(Y,{title:`FaderProps`,rows:[[`value`,`number`,``,`min..max.`],[`min / max / step`,`number`,`0 / 1 / range/100`,``],[`defaultValue`,`number`,`min`,`Double-click reset value.`],[`orientation`,`"vertical" | "horizontal"`,`"vertical"`,``],[`marks`,`FaderMark[]`,``,`Optional scale ticks { value, label, unity? }.`],[`onChange / onCommit`,`(value: number) => void`,``,`Live value and once-per-gesture commit.`],[`format`,`(value: number) => string`,``,`aria-valuetext.`],[`disabled`,`boolean`,`false`,``]]}),N(X,{rows:[[`daw-fader (--horizontal), daw-fader-track, daw-fader-fill, daw-fader-cap, daw-fader-notch`,`Fader geometry; set --daw-fader-pos (0..1).`],[`daw-fader-wrap, daw-fader-marks, daw-fader-mark (--unity)`,`Scale marks beside a fader.`],[`daw-channel (--selected, --master), daw-channel-*`,`Mixer channel strip container.`],[`daw-doc-tabs, daw-doc-tab (--active), daw-doc-tab-btn, daw-doc-tab-close`,`Closeable document tab strip.`]]})]},{id:`track-toggles`,title:`TrackToggle`,group:`pro`,icon:`toggles`,summary:`Compact mute, solo, record-arm, and input-monitoring buttons for track headers and mixer strips.`,imports:`import "soulwindow/css/pro/daw.css";
import { TrackToggle } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Track toggles`,desc:`Click to toggle. Pressed, each kind has its own colour; the last one is disabled.`,get code(){return F1(`track-toggles`)},get children(){return N(n0,{})}}),N(Y,{title:`TrackToggleProps`,rows:[[`kind`,`"mute" | "solo" | "arm" | "monitor"`,``,`Picks the colours and the default text.`],[`pressed`,`boolean`,``,`aria-pressed.`],[`onChange`,`(pressed: boolean, ev: MouseEvent) => void`,``,`The new state; the event carries modifiers (Ctrl+click for exclusive solo).`],[`label`,`string`,`M / S / R / I`,`Text on the face. The defaults come from label("muteShort") …, so setLabels() translates them.`],[`aria-label`,`string`,`Mute / Solo / Record arm / Input monitoring`,`Accessible name and tooltip; name the track in a list ("Mute Vocals").`],[`title / disabled / id / class`,``,``,``]]}),N(X,{rows:[[`win-button daw-toggle`,`A square .win-button of --sw-toggle-size with a bold letter.`],[`daw-toggle--mute, --solo, --arm, --monitor`,`The kind.`],[`[aria-pressed="true"] or .active`,`Pressed: the kind's colours.`]]}),N(r0,{rows:[[`--sw-toggle-size`,`The square (density: 18px compact, 20px desktop, 24px touch, 28px mobile with a 44px touch area).`],[`--sw-toggle-mute-bg / -text / -border`,`Pressed mute (coral).`],[`--sw-toggle-solo-bg / -text / -border`,`Pressed solo (amber).`],[`--sw-toggle-arm-bg / -text / -border`,`Pressed record arm (red).`],[`--sw-toggle-monitor-bg / -text / -border`,`Pressed input monitoring (the accent).`]]}),N(Z,{children:`Without Solid:`}),N(Md,{code:o0})]},{id:`musical-icons`,title:`Musical icons (Lucide)`,group:`pro`,icon:`music-note-beamed`,summary:`Render Lucide IconNode SVG tuples via <Icon node={...} /> or svgIcon(), with optional diagonal strike-through for negated stems.`,imports:`import { Icon } from "soulwindow/solid";
import { Drum, Guitar, MicVocal, Piano } from "lucide";`,render:()=>[N(J,{title:`Stem icons`,desc:`Bootstrap Icons handle standard UI chrome; pass optional Lucide IconNode tuples to <Icon node={...} /> for musical/DAW symbols.`,get code(){return F1(`musical-icons`)},get children(){return N(e0,{})}}),N(Z,{get children(){return[M1(),` is an optional peer dependency matching the pattern used in Sabitori. Pass `,N1(),` for negated stems such as “No Drums”.`]}}),N(X,{rows:[[`sw-icon-svg`,`Inline SVG wrapper with currentColor stroke styling and 1em sizing.`],[`sw-icon-svg--struck`,`Adds a diagonal strike-through line (e.g. No Drums).`]]})]},{id:`piano-keys`,title:`PianoKeys`,group:`pro`,icon:`music-note-list`,summary:`A piano keyboard that shows and picks notes: chord editors, key and range pickers.`,imports:`import "soulwindow/css/pro/daw.css";
import { PianoKeys } from "soulwindow/solid/pro";`,render:()=>[N(J,{title:`Chord`,desc:`Click keys to change the chord. The ring marks the root.`,get code(){return F1(`piano-keys`)},get children(){return N(z1,{})}}),N(Y,{title:`PianoKeysProps`,rows:[[`low / high`,`number`,``,`First and last note (MIDI, 60 is middle C). A black key at an end is widened to the white one beside it.`],[`pressed`,`number[]`,`[]`,`Notes shown as pressed.`],[`root`,`number`,``,`Note with a ring.`],[`onKey`,`(note: number, ev: MouseEvent) => void`,``,``],[`noteName`,`(note: number) => string`,`C4 for 60`,`Tooltip and accessible name.`],[`keyLabel`,`(note: number) => string | undefined`,``,`Text on a key.`],[`disabled`,`boolean`,`false`,``]]}),N(Z,{get children(){return[`Two octaves are about as much as fits a phone; `,P1(),` in soulwindow/runtime has the key positions for drawing a keyboard on a canvas.`]}}),N(X,{rows:[[`daw-piano, daw-key (--black, --root)`,`The keyboard and its keys; pressed keys have aria-pressed="true".`]]}),N(r0,{rows:[[`--sw-piano-h`,`Height (density: 72px compact, 84px desktop, 96px touch, 120px mobile).`],[`--sw-key-white / -black / -border / -label / -root`,`The keys; the same in every theme.`]]})]},{id:`canvas-tokens`,title:`Canvas tokens: waves and patterns`,group:`pro`,icon:`grid-3x3`,summary:`Theme colours for sample, envelope and tracker pattern editors drawn on a canvas.`,imports:`import { readTokens } from "soulwindow/runtime";`,render:()=>[N(J,{title:`Tracker pattern`,desc:`Read the tokens again in subscribe(), as here, and the canvas follows the theme.`,get code(){return F1(`pattern-grid`)},get children(){return N(H1,{})}}),N(r0,{title:`Tracker pattern (--trk-)`,rows:[[`--trk-bg / -beat / -measure / -line / -gutter`,`Rows, first row of a beat and of a measure, lines between channels, row numbers.`],[`--trk-text / -dim`,`Row numbers and other text; empty cells.`],[`--trk-note / -instr / -special`,`Notes, instrument numbers, note off and cut.`],[`--trk-volume / -panning / -pitch / -global / -normal`,`Volume column and effects, by what they change.`],[`--trk-selection / -cursor / -cursor-text / -cursor-row / -cursor-row-record / -play-row`,`Selection, cursor and highlighted rows.`],[`--trk-vu`,`Channel meters.`]]}),N(r0,{title:`Waves and envelopes (--tl-)`,rows:[[`--tl-bg / -wave-mix / -wave-centre`,`Background, wave, zero line.`],[`--tl-selection / -playhead`,`Selected range, playback position.`],[`--tl-loop / -sustain`,`Loop points and sustain loop points.`]]})]}];R([`click`]);var l0=`import { onSettled } from "solid-js";
import * as v from "../../../vanilla/index.js";
import { themeMenuItems } from "../../../runtime/index.js";
import { sw } from "../sw";
import { DocTable, Example, P, type PageDef } from "../ui";
import { regions } from "../snippet";
import source from "./vanilla.tsx?raw";

const code = regions(source);

/** Runs a plain-DOM builder once and mounts what it returns. */
function Host(props: { build: (host: HTMLDivElement) => void | (() => void) }) {
  let host!: HTMLDivElement;
  onSettled(() => props.build(host));
  return <div ref={host} class="site-col" />;
}

// #region vanilla-controls
function buildControls(host: HTMLElement) {
  const status = document.createElement("span");
  status.className = "ds-muted";
  status.textContent = "view: grid";

  const row = document.createElement("div");
  row.className = "sw-row sw-wrap";
  row.append(
    v.button({ text: "Save", icon: "save", variant: "primary", onClick: () => (status.textContent = "saved") }),
    v.button({ icon: "gear", title: "Settings" }),
    v.toggle({ checked: true, label: "Enabled", onChange: (on) => (status.textContent = \`enabled: \${on}\`) }),
    v.segmented({
      value: "grid",
      ariaLabel: "View",
      options: [
        { value: "grid", icon: "grid", title: "Grid" },
        { value: "list", icon: "list", title: "List" },
      ],
      onChange: (view) => (status.textContent = \`view: \${view}\`),
    }),
  );
  host.append(row, status);
}
// #endregion

// #region vanilla-box
function buildBox(host: HTMLElement) {
  const bar = v.progressBar({ value: 0.2, ariaLabel: "Import progress" });
  const drop = v.dropZone({ text: "Drop files here", icon: "file-earmark-arrow-down" });
  const box = v.groupBox({
    title: "Import",
    icon: "box-arrow-in-down",
    actions: [v.button({ text: "Drag", size: "xs", onClick: () => drop.setActive(!drop.classList.contains("ds-drop-active")) })],
  });
  box.body.append(
    v.banner({ text: "Same markup as the Solid components.", tone: "ok", icon: "check-circle" }),
    bar,
    v.progressBar({ ariaLabel: "Busy" }),
    drop,
  );
  host.append(box.root);
  let value = 0.2;
  const timer = setInterval(() => bar.set((value = value >= 1 ? 0 : value + 0.05)), 300);
  return () => clearInterval(timer);
}
// #endregion

// #region vanilla-mobile
function buildMobile(host: HTMLElement) {
  const bar = v.appBar({ title: "Library", actions: [v.button({ icon: "search", title: "Search" })] });
  const nav = v.bottomNav({
    value: "library",
    ariaLabel: "Sections",
    items: [
      { value: "browse", icon: "compass", text: "Browse" },
      { value: "library", icon: "collection", text: "Library" },
      { value: "downloads", icon: "download", text: "Downloads", badge: 2 },
    ],
    onChange: (section) => {
      nav.set(section);
      bar.setTitle(section[0]!.toUpperCase() + section.slice(1));
    },
  });
  const layout = v.layoutSwitch(sw, { iconsOnly: true });
  host.append(bar, nav, layout);
  return () => layout.destroy();
}
// #endregion

// #region vanilla-forms
function buildForms(host: HTMLElement) {
  const volume = document.createElement("input");
  Object.assign(volume, { type: "range", id: "van-volume", className: "daw-range", min: "0", max: "64", value: "48" });
  const row = v.fieldRow({ label: "Volume", for: "van-volume", control: volume, value: "48" });
  volume.addEventListener("input", () => row.setValue(volume.value));
  const list = v.listBox({
    ariaLabel: "Samples",
    value: "1",
    items: [
      { value: "1", index: "01", label: "Kick" },
      { value: "2", index: "02", label: "Snare" },
      { value: "3", index: "03", label: "(empty)", dim: true },
    ],
    onActivate: (value) => v.toast({ text: \`Played sample \${value}.\` }),
  });
  const tabs = v.subTabs({
    ariaLabel: "Pages",
    activeTab: "patterns",
    tabs: [{ id: "patterns", label: "Patterns" }, { id: "samples", label: "Samples", count: 3 }],
    onSwitch: () => {},
  });
  host.append(
    tabs,
    v.fieldRow({ label: "Format", for: "van-format", control: v.select({ id: "van-format", options: [{ value: "it", label: "Impulse Tracker" }, { value: "xm", label: "FastTracker 2" }] }) }),
    v.fieldRow({ label: "Channels", for: "van-channels", control: v.numericUpDown({ id: "van-channels", value: 16, min: 1, max: 64 }) }),
    row,
    v.checkbox({ text: "Surround", checked: true }),
    list,
    v.factList({ ariaLabel: "Sample", items: [["Length", "0:00.4"], ["Rate", "44.1 kHz"]] }),
  );
}
// #endregion

// #region vanilla-windows
function buildWindows(host: HTMLElement) {
  const row = document.createElement("div");
  row.className = "sw-row sw-wrap";
  const ask = () => {
    const dialog = v.modal({
      title: "Close song",
      width: 360,
      sheet: true,
      body: "Save the changes to “Untitled” first?",
      footer: [
        v.button({ text: "Discard", variant: "danger", onClick: () => dialog.close() }),
        v.button({ text: "Save", variant: "primary", onClick: () => { dialog.close(); v.toast({ text: "Saved.", tone: "ok" }); } }),
      ],
    });
  };
  const menu = v.button({ text: "Menu", icon: "list", onClick: () => v.contextMenu({
    anchor: menu,
    items: [{ label: "Rename…", shortcut: "F2", action: () => {} }, { label: "Delete", danger: true, separator: true, action: () => {} }],
  }) });
  row.append(v.button({ text: "Dialog", onClick: ask }), menu, v.button({ text: "Toast", onClick: () => v.toast({ text: "Exported." }) }), v.kbd({ keys: "Ctrl+S" }));
  host.append(row);
}
// #endregion

// #region vanilla-pro
function buildPro(host: HTMLElement) {
  const app = document.createElement("div");
  app.className = "daw-app site-daw-frame";
  app.dataset.density = "compact";
  let loop = true;
  const bar = v.menuBar({
    ariaLabel: "Main menu",
    menus: [
      { label: "File", items: [{ label: "Open…", shortcut: "Ctrl+O", action: () => {} }, "separator", { label: "Export…", action: () => {}, disabled: true }] },
      // A function is called each time the menu opens, so check marks are current.
      { label: "Play", items: () => [{ label: "Loop", checked: loop, action: () => (loop = !loop) }] },
    ],
  });
  // One drop-down for a menu bar that is already in the page; here it goes to the right end.
  const right = document.createElement("div");
  right.className = "daw-menubar-right";
  right.append(v.barMenu({ label: "Theme", items: () => themeMenuItems(sw) }));
  bar.append(right);
  app.append(bar);
  const meter = v.levelMeter({ orientation: "horizontal", gradient: true, ariaLabel: "Level", peak: 0.8 });
  const chord = new Set([60, 64, 67]);
  const piano = v.pianoKeys({ low: 60, high: 83, pressed: [...chord], root: 60, ariaLabel: "Chord", onKey: (note) => {
    if (!chord.delete(note)) chord.add(note);
    piano.set({ pressed: [...chord], root: Math.min(...chord) });
  } });
  // Two panes and the bar between them.
  const left = document.createElement("div"), panes = document.createElement("div"), center = document.createElement("div");
  panes.className = "daw-upper";
  // .daw-upper fills a full-height app; this frame has no height of its own, so give the panes theirs.
  panes.style.flex = "none";
  panes.style.height = "60px";
  left.className = "daw-dock";
  left.style.width = "120px";
  center.className = "daw-center";
  panes.append(
    left,
    v.splitter({ vertical: true, size: () => left.offsetWidth, min: 60, max: () => panes.offsetWidth / 2, onInput: (w) => (left.style.width = \`\${w}px\`), ariaLabel: "Library width" }),
    center,
  );
  const seek = v.timeSeek({ ariaLabel: "Seek", onSeek: () => {} });
  seek.setSong(95, [{ name: "Intro", start: 0 }, { name: "Verse", start: 14 }, { name: "Chorus", start: 41 }]);
  seek.setTime(22);
  app.append(panes, seek);
  host.append(app, meter, v.trackToggle({ kind: "mute" }), piano);
  let t = 0;
  const timer = setInterval(() => meter.set({ level: 0.6 + 0.25 * Math.sin((t += 0.3)) }), 60);
  return () => clearInterval(timer);
}
// #endregion

export const pages: PageDef[] = [
  {
    id: "vanilla",
    title: "Plain DOM helpers",
    group: "vanilla",
    icon: "code-slash",
    summary: "Framework-free DOM builders in soulwindow/vanilla that produce the exact same markup and styles as the Solid components.",
    imports: \`import "soulwindow/css";\\nimport * as v from "soulwindow/vanilla";\`,
    render: () => (
      <>
        <P>Every helper returns a real element (some with set… methods), so it works in any app, framework or not. CSS is the same file.</P>
        <Example title="Controls" code={code("vanilla-controls")}>
          <Host build={buildControls} />
        </Example>
        <Example title="Group box, banner, progress, drop zone" code={code("vanilla-box")}>
          <Host build={buildBox} />
        </Example>
        <Example title="App bar, bottom nav, layout switch" code={code("vanilla-mobile")}>
          <Host build={buildMobile} />
        </Example>
        <Example title="Fields, list box, tabs" code={code("vanilla-forms")}>
          <Host build={buildForms} />
        </Example>
        <Example title="Dialog, menu, toast" desc="They open by themselves: no markup to place. A dialog traps the focus and keeps its keys from the page's shortcuts." code={code("vanilla-windows")}>
          <Host build={buildWindows} />
        </Example>
        <Example title="Editor layer: menu bar, meter, toggle, piano" code={code("vanilla-pro")}>
          <Host build={buildPro} />
        </Example>
        <DocTable
          aria-label="Vanilla helpers"
          headers={["Helper", "Returns"]}
          rows={[
            [<code>button(opts)</code>, "<button class=\\"win-button\\">"],
            [<code>icon(name) / iconText(icon, text)</code>, "Bootstrap icon, icon with text"],
            [<code>groupBox(opts)</code>, "{ root, body }"],
            [<code>toggle(opts)</code>, "Switch with set(checked)"],
            [<code>segmented(opts)</code>, "Segmented switch with set(value)"],
            [<code>banner(opts) / loading(msg, inline)</code>, "Banner, loading row"],
            [<code>progressBar(opts)</code>, "Bar with set(value)"],
            [<code>dropZone(opts)</code>, "Drop zone with setActive(on)"],
            [<code>seekBar(opts)</code>, "Pro seek bar with set, setMax, setMarks, setDisabled"],
            [<code>layoutSwitch(sw, opts)</code>, "Layout switch with set(pref) and destroy()"],
            [<code>checkbox(opts)</code>, "Check box with set and setDisabled"],
            [<code>select(opts)</code>, "<select> with setOptions"],
            [<code>numericUpDown(opts)</code>, "Number box with value, set, setRange, setDisabled"],
            [<code>fieldRow(opts)</code>, "Label, control and value on a line; setValue(text)"],
            [<code>fold(opts)</code>, "{ root, body, isOpen, set }: collapsible section"],
            [<code>kbd(opts)</code>, "Key cap"],
            [<code>listBox(opts)</code>, "List box with set(value) and setItems(items)"],
            [<code>subTabs(opts)</code>, "Tab row with set(id)"],
            [<code>contextMenu(opts)</code>, "Opens a menu at a point or under an element; close()"],
            [<code>modal(opts)</code>, "Opens a dialog; { root, window, body, footer, close }"],
            [<code>toast(opts)</code>, "Shows a message in the toast stack; dismiss()"],
            [<code>menuBar(opts)</code>, "Pro menu bar; menus can be built when they open"],
            [<code>barMenu(opts)</code>, "One pro drop-down for a menu bar the page already has; keepOpen for check items"],
            [<code>timeSeek(opts)</code>, "Pro seek bar over a song in seconds with setSong(duration, sections) and setTime(t)"],
            [<code>levelMeter(opts) / trackToggle(opts)</code>, "Pro meter with set({ level, … }); mute / solo / arm / monitor button with set(pressed)"],
            [<code>pianoKeys(opts)</code>, "Pro piano keyboard with set({ pressed, root })"],
            [<code>factList(opts)</code>, "<dl> of names and values with setItems(items)"],
            [<code>splitter(opts)</code>, "Pro resize handle; the app keeps the size"],
            [<code>setLabels(labels)</code>, "Translates the few words the helpers say"],
            [<code>appBar(opts) / bottomNav(opts)</code>, "App bar with setTitle; tab bar with set and setBadge"],
          ]}
        />
      </>
    ),
  },
];
`,u0=t({pages:()=>X0}),d0=L(`<div class=site-col>`),f0=L(`<code>button(opts)`),p0=L(`<code>icon(name) / iconText(icon, text)`),m0=L(`<code>groupBox(opts)`),h0=L(`<code>toggle(opts)`),g0=L(`<code>segmented(opts)`),_0=L(`<code>banner(opts) / loading(msg, inline)`),v0=L(`<code>progressBar(opts)`),y0=L(`<code>dropZone(opts)`),b0=L(`<code>seekBar(opts)`),x0=L(`<code>layoutSwitch(sw, opts)`),S0=L(`<code>checkbox(opts)`),C0=L(`<code>select(opts)`),w0=L(`<code>numericUpDown(opts)`),T0=L(`<code>fieldRow(opts)`),E0=L(`<code>fold(opts)`),D0=L(`<code>kbd(opts)`),O0=L(`<code>listBox(opts)`),k0=L(`<code>subTabs(opts)`),A0=L(`<code>contextMenu(opts)`),j0=L(`<code>modal(opts)`),M0=L(`<code>toast(opts)`),N0=L(`<code>menuBar(opts)`),P0=L(`<code>barMenu(opts)`),F0=L(`<code>timeSeek(opts)`),I0=L(`<code>levelMeter(opts) / trackToggle(opts)`),L0=L(`<code>pianoKeys(opts)`),R0=L(`<code>factList(opts)`),z0=L(`<code>splitter(opts)`),B0=L(`<code>setLabels(labels)`),V0=L(`<code>appBar(opts) / bottomNav(opts)`),H0=Fd(l0);function U0(e){let t;Yr(()=>e.build(t));var n=d0(),r=t;return typeof r==`function`||Array.isArray(r)?Es(()=>r,n):t=n,n}function W0(e){let t=document.createElement(`span`);t.className=`ds-muted`,t.textContent=`view: grid`;let n=document.createElement(`div`);n.className=`sw-row sw-wrap`,n.append(e_({text:`Save`,icon:`save`,variant:`primary`,onClick:()=>t.textContent=`saved`}),e_({icon:`gear`,title:`Settings`}),r_({checked:!0,label:`Enabled`,onChange:e=>t.textContent=`enabled: ${e}`}),i_({value:`grid`,ariaLabel:`View`,options:[{value:`grid`,icon:`grid`,title:`Grid`},{value:`list`,icon:`list`,title:`List`}],onChange:e=>t.textContent=`view: ${e}`})),e.append(n,t)}function G0(e){let t=o_({value:.2,ariaLabel:`Import progress`}),n=s_({text:`Drop files here`,icon:`file-earmark-arrow-down`}),r=n_({title:`Import`,icon:`box-arrow-in-down`,actions:[e_({text:`Drag`,size:`xs`,onClick:()=>n.setActive(!n.classList.contains(`ds-drop-active`))})]});r.body.append(a_({text:`Same markup as the Solid components.`,tone:`ok`,icon:`check-circle`}),t,o_({ariaLabel:`Busy`}),n),e.append(r.root);let i=.2,a=setInterval(()=>t.set(i=i>=1?0:i+.05),300);return()=>clearInterval(a)}function K0(e){let t=f_({title:`Library`,actions:[e_({icon:`search`,title:`Search`})]}),n=p_({value:`library`,ariaLabel:`Sections`,items:[{value:`browse`,icon:`compass`,text:`Browse`},{value:`library`,icon:`collection`,text:`Library`},{value:`downloads`,icon:`download`,text:`Downloads`,badge:2}],onChange:e=>{n.set(e),t.setTitle(e[0].toUpperCase()+e.slice(1))}}),r=d_(W,{iconsOnly:!0});return e.append(t,n,r),()=>r.destroy()}function q0(e){let t=document.createElement(`input`);Object.assign(t,{type:`range`,id:`van-volume`,className:`daw-range`,min:`0`,max:`64`,value:`48`});let n=v_({label:`Volume`,for:`van-volume`,control:t,value:`48`});t.addEventListener(`input`,()=>n.setValue(t.value));let r=b_({ariaLabel:`Samples`,value:`1`,items:[{value:`1`,index:`01`,label:`Kick`},{value:`2`,index:`02`,label:`Snare`},{value:`3`,index:`03`,label:`(empty)`,dim:!0}],onActivate:e=>P_({text:`Played sample ${e}.`})}),i=x_({ariaLabel:`Pages`,activeTab:`patterns`,tabs:[{id:`patterns`,label:`Patterns`},{id:`samples`,label:`Samples`,count:3}],onSwitch:()=>{}});e.append(i,v_({label:`Format`,for:`van-format`,control:h_({id:`van-format`,options:[{value:`it`,label:`Impulse Tracker`},{value:`xm`,label:`FastTracker 2`}]})}),v_({label:`Channels`,for:`van-channels`,control:__({id:`van-channels`,value:16,min:1,max:64})}),n,m_({text:`Surround`,checked:!0}),r,z_({ariaLabel:`Sample`,items:[[`Length`,`0:00.4`],[`Rate`,`44.1 kHz`]]}))}function J0(e){let t=document.createElement(`div`);t.className=`sw-row sw-wrap`;let n=()=>{let e=j_({title:`Close song`,width:360,sheet:!0,body:`Save the changes to “Untitled” first?`,footer:[e_({text:`Discard`,variant:`danger`,onClick:()=>e.close()}),e_({text:`Save`,variant:`primary`,onClick:()=>{e.close(),P_({text:`Saved.`,tone:`ok`})}})]})},r=e_({text:`Menu`,icon:`list`,onClick:()=>E_({anchor:r,items:[{label:`Rename…`,shortcut:`F2`,action:()=>{}},{label:`Delete`,danger:!0,separator:!0,action:()=>{}}]})});t.append(e_({text:`Dialog`,onClick:n}),r,e_({text:`Toast`,onClick:()=>P_({text:`Exported.`})}),y_({keys:`Ctrl+S`})),e.append(t)}function Y0(e){let t=document.createElement(`div`);t.className=`daw-app site-daw-frame`,t.dataset.density=`compact`;let n=!0,r=D_({ariaLabel:`Main menu`,menus:[{label:`File`,items:[{label:`Open…`,shortcut:`Ctrl+O`,action:()=>{}},`separator`,{label:`Export…`,action:()=>{},disabled:!0}]},{label:`Play`,items:()=>[{label:`Loop`,checked:n,action:()=>n=!n}]}]}),i=document.createElement(`div`);i.className=`daw-menubar-right`,i.append(O_({label:`Theme`,items:()=>_c(W)})),r.append(i),t.append(r);let a=F_({orientation:`horizontal`,gradient:!0,ariaLabel:`Level`,peak:.8}),o=new Set([60,64,67]),s=R_({low:60,high:83,pressed:[...o],root:60,ariaLabel:`Chord`,onKey:e=>{o.delete(e)||o.add(e),s.set({pressed:[...o],root:Math.min(...o)})}}),c=document.createElement(`div`),l=document.createElement(`div`),u=document.createElement(`div`);l.className=`daw-upper`,l.style.flex=`none`,l.style.height=`60px`,c.className=`daw-dock`,c.style.width=`120px`,u.className=`daw-center`,l.append(c,B_({vertical:!0,size:()=>c.offsetWidth,min:60,max:()=>l.offsetWidth/2,onInput:e=>c.style.width=`${e}px`,ariaLabel:`Library width`}),u);let d=u_({ariaLabel:`Seek`,onSeek:()=>{}});d.setSong(95,[{name:`Intro`,start:0},{name:`Verse`,start:14},{name:`Chorus`,start:41}]),d.setTime(22),t.append(l,d),e.append(t,a,I_({kind:`mute`}),s);let f=0,p=setInterval(()=>a.set({level:.6+.25*Math.sin(f+=.3)}),60);return()=>clearInterval(p)}var X0=[{id:`vanilla`,title:`Plain DOM helpers`,group:`vanilla`,icon:`code-slash`,summary:`Framework-free DOM builders in soulwindow/vanilla that produce the exact same markup and styles as the Solid components.`,imports:`import "soulwindow/css";
import * as v from "soulwindow/vanilla";`,render:()=>[N(Z,{children:`Every helper returns a real element (some with set… methods), so it works in any app, framework or not. CSS is the same file.`}),N(J,{title:`Controls`,get code(){return H0(`vanilla-controls`)},get children(){return N(U0,{build:W0})}}),N(J,{title:`Group box, banner, progress, drop zone`,get code(){return H0(`vanilla-box`)},get children(){return N(U0,{build:G0})}}),N(J,{title:`App bar, bottom nav, layout switch`,get code(){return H0(`vanilla-mobile`)},get children(){return N(U0,{build:K0})}}),N(J,{title:`Fields, list box, tabs`,get code(){return H0(`vanilla-forms`)},get children(){return N(U0,{build:q0})}}),N(J,{title:`Dialog, menu, toast`,desc:`They open by themselves: no markup to place. A dialog traps the focus and keeps its keys from the page's shortcuts.`,get code(){return H0(`vanilla-windows`)},get children(){return N(U0,{build:J0})}}),N(J,{title:`Editor layer: menu bar, meter, toggle, piano`,get code(){return H0(`vanilla-pro`)},get children(){return N(U0,{build:Y0})}}),N(Nd,{"aria-label":`Vanilla helpers`,headers:[`Helper`,`Returns`],get rows(){return[[f0(),`<button class="win-button">`],[p0(),`Bootstrap icon, icon with text`],[m0(),`{ root, body }`],[h0(),`Switch with set(checked)`],[g0(),`Segmented switch with set(value)`],[_0(),`Banner, loading row`],[v0(),`Bar with set(value)`],[y0(),`Drop zone with setActive(on)`],[b0(),`Pro seek bar with set, setMax, setMarks, setDisabled`],[x0(),`Layout switch with set(pref) and destroy()`],[S0(),`Check box with set and setDisabled`],[C0(),`<select> with setOptions`],[w0(),`Number box with value, set, setRange, setDisabled`],[T0(),`Label, control and value on a line; setValue(text)`],[E0(),`{ root, body, isOpen, set }: collapsible section`],[D0(),`Key cap`],[O0(),`List box with set(value) and setItems(items)`],[k0(),`Tab row with set(id)`],[A0(),`Opens a menu at a point or under an element; close()`],[j0(),`Opens a dialog; { root, window, body, footer, close }`],[M0(),`Shows a message in the toast stack; dismiss()`],[N0(),`Pro menu bar; menus can be built when they open`],[P0(),`One pro drop-down for a menu bar the page already has; keepOpen for check items`],[F0(),`Pro seek bar over a song in seconds with setSong(duration, sections) and setTime(t)`],[I0(),`Pro meter with set({ level, … }); mute / solo / arm / monitor button with set(pressed)`],[L0(),`Pro piano keyboard with set({ pressed, root })`],[R0(),`<dl> of names and values with setItems(items)`],[z0(),`Pro resize handle; the app keeps the size`],[B0(),`Translates the few words the helpers say`],[V0(),`App bar with setTitle; tab bar with set and setBadge`]]}})]}],Z0=Object.values(Object.assign({"./pages/containers.tsx":Rd,"./pages/controls.tsx":Ff,"./pages/feedback.tsx":Ap,"./pages/foundations.tsx":rm,"./pages/mobile.tsx":sh,"./pages/overview.tsx":Dh,"./pages/pro.tsx":Q_,"./pages/vanilla.tsx":u0})).flatMap(e=>e.pages),Q0=jd.flatMap(e=>Z0.filter(t=>t.group===e.id)),$0=new Map(Q0.map(e=>[e.id,e]));if($0.size!==Q0.length)throw Error(`Two site pages share an id`);Object.assign(window,{__SITE_PAGES__:Q0.map(e=>e.id)});var ev=L(`<span class=site-swatches role=group aria-label="Accent colour"><input type=color class=site-color aria-label="Any colour"title="Any colour">`),tv=L(`<button class=site-swatch>`),nv=L(`<p class=site-p>SoulWindow <!>. Source, issues and releases are on <a href=https://github.com/FuouM/soulwindow>GitHub</a>.`),rv=L(`<div class=site-page><!><!>`),iv=L(`<div class=site-page><header class="site-head site-head--title-only"><h1 class=site-title></h1></header><div class=site-index></div><!>`),av=L(`<div class=site-index-search>`),ov=L(`<span class=site-index-icon>`),sv=L(`<div class=ds-item-title>`),cv=L(`<div class=ds-item-meta>`),lv=L(`<article class=site-page><header class=site-head><div class=site-crumb></div><h1 class=site-title> <!></h1><p class=site-summary></p></header><nav class=site-pager aria-label="Previous and next page"><span class=sw-grow></span><!>`),uv=L(`<a class="win-button ds-btn-compact"> <span class=ds-btn-text>`),dv=L(`<a class="win-button ds-btn-compact"><span class=ds-btn-text></span> `),fv=L(`<a>Go to the overview`),pv=L(`<div class=site-page>`),mv=L(`<a class=site-nav-link><span class=sw-truncate>`),hv=L(`<nav class=site-nav aria-label=Pages><div class=site-nav-search></div><div class=site-nav-list><!><!>`),gv=L(`<div class="site-nav-group ds-label-sm">`),_v=L(`<div class="sw-app site-app"><header class=site-toolbar><a class=site-brand> SoulWindow <span class="ds-muted site-version"></span></a><span class=site-toolbar-sep aria-hidden=true></span><!><span class=site-toolbar-sep aria-hidden=true></span><!><span class=sw-grow></span><a class="win-button ds-btn-compact"href=https://github.com/FuouM/soulwindow title="SoulWindow on GitHub"> <span class=ds-btn-text>Source</span></a></header><div class=site-body><main class=site-main></main></div><footer class=site-status><span class=site-status-cell> pages</span><span class=site-status-cell>Theme: </span><span class=site-status-cell>Density: </span><span class=site-status-cell>Layout: <!><!></span><span class="site-status-cell sw-grow"></span><span class=site-status-cell>v`),vv=L(`<div class="sw-app site-app"><main class="sw-app-main site-mobile-main"></main><!>`),yv=[`controls`,`containers`,`feedback`,`mobile`,`pro`,`vanilla`],bv=[`start`,`foundations`],xv=e=>jd.find(t=>t.id===e)?.label??``,Sv={components:{title:`Components`,groups:yv},foundations:{title:`Foundations`,groups:bv}};function Cv(e){return e===`settings`?`Appearance`:Sv[e]?.title??$0.get(e)?.title}function wv(){let e=zu(W);return N(rl,{"aria-label":`Theme`,get value(){return e.themePref()},get options(){return[{value:`system`,label:`System`},...Object.entries(W.themes).map(([e,t])=>({value:e,label:t.label}))]},onChange:e=>W.setTheme(e)})}function Tv(e){let t=zu(W);return N(tl,{"aria-label":`Density`,get fill(){return e.fill},get value(){return t.density()},onChange:e=>W.setDensity(e),options:[{value:`compact`,text:`Compact`},{value:`comfortable`,text:`Comfortable`},{value:`touch`,text:`Touch`}]})}function Ev(){let e=zu(W);var t=ev(),n=t.firstChild;return U(t,N(P,{get each(){return W.kit.PRESETS},children:t=>(()=>{var n=tv();return n._$$click=()=>W.setAccent(t.id),F(()=>({e:t.hex,t:t.label,a:t.label,o:e.accent()===t.id?`true`:`false`}),({e,t,a:r,o:i},a)=>{e!==a?.e&&H(n,`background`,e),t!==a?.t&&z(n,`title`,t),r!==a?.a&&z(n,`aria-label`,r),i!==a?.o&&z(n,`aria-pressed`,i)}),n})()}),n),n._$$input=e=>W.setAccent(e.currentTarget.value),F(()=>W.kit.resolveHex(e.accent()),e=>{n.value=e??``}),t}function Dv(){var e=rv(),t=e.firstChild,n=t.nextSibling;return U(e,N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`palette`})},children:`Appearance`})},get children(){return[N(ql,{label:`Theme`,get children(){return N(wv,{})}}),N(ql,{label:`Accent colour`,divider:!0,stacked:!0,get children(){return N(Ev,{})}}),N(ql,{label:`Density`,desc:`Sizes only; not saved.`,divider:!0,stacked:!0,get children(){return N(Tv,{fill:!0})}}),N(ql,{label:`Layout`,desc:`Auto follows the screen.`,divider:!0,stacked:!0,get children(){return N(Wu,{sw:W,fill:!0})}}),N(ql,{label:`Reset`,desc:`System theme, default accent, comfortable density, automatic layout.`,divider:!0,get children(){return N(q,{onClick:()=>{W.setTheme(`system`),W.setAccent(`default`),W.setDensity(`comfortable`),W.setLayout(`auto`)},children:`Reset to defaults`})}})]}}),t),U(e,N(cl,{get title(){return N(el,{get icon(){return N(G,{name:`info-circle`})},children:`About`})},get children(){var e=nv(),t=e.firstChild.nextSibling,n=t.nextSibling.nextSibling;return U(e,`1.3.0`,t),Cs(n),e}}),n),e}function Ov(e){let[t,n]=M(``),r=()=>e.groups.length>2,i=e=>{let n=t().trim().toLowerCase();return!n||`${e.title} ${e.summary}`.toLowerCase().includes(n)};var a=iv(),o=a.firstChild,s=o.firstChild,c=o.nextSibling,l=c.nextSibling;return U(s,()=>e.title),U(a,(()=>{var e=I(()=>!!r());return()=>e()?(()=>{var e=av();return U(e,N(dl,{placeholder:`Filter components`,get value(){return t()},onInput:n,enterkeyhint:`search`})),e})():void 0})(),c),U(c,N(P,{get each(){return e.groups},children:e=>{let t=()=>Q0.filter(t=>t.group===e&&i(t));return I(()=>I(()=>t().length>0)()?N(cl,{flush:!0,get title(){return xv(e)},get children(){return N(P,{get each(){return t()},children:e=>N(Wl,{class:`site-index-row`,get leading(){var t=ov();return U(t,N(G,{get name(){return e.icon}})),t},get title(){var t=sv();return U(t,(()=>{var t=I(()=>!!e.id);return()=>t()?e.title:`Overview`})()),t},get body(){var t=cv();return U(t,()=>e.summary),t},get actions(){return N(G,{name:`chevron-right`,class:`site-index-chevron`})},onClick:()=>yd(e.id)})})}}):void 0)}})),U(a,(()=>{var n=I(()=>!Q0.some(t=>e.groups.includes(t.group)&&i(t)));return()=>n()?N(uu,{icon:`search`,get children(){return[`Nothing matches “`,I(()=>t()),`”.`]}}):void 0})(),l),a}function kv(e){let t=()=>Q0.indexOf(e.page),n=()=>Q0[t()-1],r=()=>Q0[t()+1];var i=lv(),a=i.firstChild,o=a.firstChild,s=o.nextSibling,c=s.firstChild,l=c.nextSibling,u=s.nextSibling,d=a.nextSibling,f=d.firstChild,p=f.nextSibling;return U(o,()=>xv(e.page.group)),U(s,N(G,{get name(){return e.page.icon}}),c),U(s,()=>e.page.title,l),U(u,()=>e.page.summary),U(a,N(Wo,{get when(){return e.page.imports},children:e=>N(Md,{class:`site-imports`,get code(){return e()}})}),null),U(i,()=>e.page.render(),d),U(d,N(Wo,{get when(){return n()},children:e=>(()=>{var t=uv(),n=t.firstChild,r=n.nextSibling,i=ue();return U(t,N(G,{name:`chevron-left`}),n),U(r,(()=>{var t=I(()=>!!e().id);return()=>t()?e().title:`Overview`})()),F(()=>vd(e().id),e=>{z(t,`href`,e),Cs(t,i)}),t})()}),f),U(d,N(Wo,{get when(){return r()},children:e=>(()=>{var t=dv(),n=t.firstChild,r=ue();return U(n,()=>e().title),U(t,N(G,{name:`chevron-right`}),null),F(()=>vd(e().id),e=>{z(t,`href`,e),Cs(t,r)}),t})()}),p),i}function Av(){var e=pv();return U(e,N(uu,{icon:`question-square`,get children(){return[`No page called “`,I(()=>gd()),`”. `,(()=>{var e=fv(),t=ue();return F(()=>vd(``),n=>{z(e,`href`,n),Cs(e,t)}),e})(),`.`]}})),e}function jv(){let e=Io(()=>$0.get(gd()));return N(Go,{get fallback(){return N(Av,{})},get children(){return[N(Ko,{get when(){return gd()===`settings`},get children(){return N(Dv,{})}}),N(Ko,{get when(){return Sv[gd()]},keyed:!0,children:e=>N(Ov,{get title(){return e.title},get groups(){return e.groups}})}),N(Ko,{get when(){return e()},keyed:!0,children:e=>N(kv,{page:e})})]}})}function Mv(){let[e,t]=M(``),n=t=>{let n=e().trim().toLowerCase();return!n||`${t.title} ${t.summary}`.toLowerCase().includes(n)},r=(e,t,n)=>(()=>{var r=mv(),i=r.firstChild,a=ue();return U(r,N(G,{name:t}),i),U(i,n),F(()=>({e:vd(e),t:gd()===e?`page`:void 0}),({e,t},n)=>{e!==n?.e&&z(r,`href`,e),t!==n?.t&&z(r,`aria-current`,t),Cs(r,a)}),r})();var i=hv(),a=i.firstChild,o=a.nextSibling,s=o.firstChild,c=s.nextSibling;return U(a,N(dl,{placeholder:`Filter pages`,get value(){return e()},onInput:t,enterkeyhint:`search`})),U(o,N(Wo,{get when(){return!e()},get children(){return r(`components`,`grid-3x3-gap`,`All components`)}}),s),U(o,N(P,{each:jd,children:e=>I(()=>I(()=>!!Q0.some(t=>t.group===e.id&&n(t)))()?[(()=>{var t=gv();return U(t,()=>e.label),t})(),N(P,{get each(){return Q0.filter(t=>t.group===e.id)},children:e=>N(Wo,{get when(){return n(e)},get children(){return r(e.id,e.icon,e.id?e.title:`Overview`)}})})]:void 0)}),c),i}var Nv=[{value:`components`,label:`All components`},...Q0.map(e=>({value:e.id||`overview`,label:e.id?e.title:`Overview`})),{value:`settings`,label:`Appearance`}],Pv=()=>{let e=gd();return e===``||!Nv.some(t=>t.value===e)?`overview`:e};function Fv(e){let t=zu(W);var n=_v(),r=n.firstChild,i=r.firstChild,a=i.firstChild,o=a.nextSibling,s=i.nextSibling,c=s.nextSibling,l=c.nextSibling,u=l.nextSibling,d=u.nextSibling,f=d.nextSibling,p=f.firstChild,m=r.nextSibling,h=m.firstChild,g=m.nextSibling.firstChild,_=g.firstChild,v=g.nextSibling,y=v.nextSibling,b=y.nextSibling,x=b.firstChild.nextSibling,S=x.nextSibling,C=b.nextSibling.nextSibling,w=ue();U(i,N(G,{name:`window`}),a),U(o,`1.3.0`),U(r,N(rl,{class:`site-page-select`,"aria-label":`Page`,get value(){return Pv()},options:Nv,onChange:e=>yd(e===`overview`?``:e)}),s),U(r,N(wv,{}),c),U(r,N(Ev,{}),l),U(r,N(Tv,{}),u),U(r,N(Wu,{sw:W,iconsOnly:!0,id:`site-layout`}),d),Cs(f),U(f,N(G,{name:`github`}),p),U(m,N(Mv,{}),h);var T=e.scroller;return typeof T==`function`||Array.isArray(T)?Es(()=>T,h):e.scroller=h,U(h,N(jv,{})),U(g,()=>Q0.length,_),U(v,()=>W.themes[t.theme()]?.label??t.theme(),null),U(y,()=>t.density(),null),U(b,()=>t.layout(),x),U(b,()=>t.layoutPref()===`auto`?` (auto)`:``,S),U(C,`1.3.0`,null),F(()=>vd(``),e=>{z(i,`href`,e),Cs(i,w)}),n}var Iv={home:``,components:`components`,foundations:`foundations`,settings:`settings`};function Lv(e){let t=Io(()=>{let e=$0.get(gd());return!e||e.id===``?null:bv.includes(e.group)?`foundations`:`components`}),n=Io(()=>{let e=gd();return e===``?`home`:e===`settings`?`settings`:e===`foundations`||t()===`foundations`?`foundations`:`components`});var r=vv(),i=r.firstChild,a=i.nextSibling;U(r,N(Gu,{get title(){return I(()=>gd()===``)()?`SoulWindow`:Cv(gd())??`Not found`},get onBack(){return t()?()=>yd(t()):void 0},get backText(){return I(()=>!!t())()?Sv[t()].title:void 0},get actions(){return N(Wo,{get when(){return gd()!==`settings`},get children(){return N(q,{get icon(){return N(G,{name:`sliders`})},title:`Appearance`,onClick:()=>yd(`settings`)})}})}}),i);var o=e.scroller;return typeof o==`function`||Array.isArray(o)?Es(()=>o,i):e.scroller=i,U(i,N(jv,{})),U(r,N(Ku,{"aria-label":`Sections`,get value(){return n()},onChange:e=>{gd()===Iv[e]?document.querySelector(`.site-mobile-main`)?.scrollTo({top:0,behavior:`smooth`}):yd(Iv[e])},get items(){return[{value:`home`,icon:N(G,{name:`house`}),text:`Home`},{value:`components`,icon:N(G,{name:`grid-3x3-gap`}),text:`Components`},{value:`foundations`,icon:N(G,{name:`palette`}),text:`Foundations`},{value:`settings`,icon:N(G,{name:`sliders`}),text:`Appearance`}]}}),a),r}function Rv(){let e=zu(W),t,n=e=>t=e,r=new Map;return Bo(()=>gd(),e=>{t?.scrollTo(0,r.get(e)??0);let n=t,i=()=>{e in Sv&&gd()===e&&r.set(e,t?.scrollTop??0)};return n?.addEventListener(`scroll`,i,{passive:!0}),()=>n?.removeEventListener(`scroll`,i)}),Bo(()=>Cv(gd()),e=>{document.title=e&&e!==`SoulWindow`?`${e} · SoulWindow components`:`SoulWindow components`}),I(()=>I(()=>!!e.isMobile())()?N(Lv,{scroller:n}):N(Fv,{scroller:n}))}R([`input`,`click`]),ss(()=>N(Rv,{}),document.getElementById(`app`));